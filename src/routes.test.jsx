import { act, render, screen, within } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SiteAnalytics } from './components/SiteAnalytics';
import { featuredProject, projectPath, projects, sectionPath } from './data/projects';
import { resume } from './data/resume';
import { site } from './data/site';
import { RootLayout } from './layouts/RootLayout';
import { ErrorPage } from './pages/ErrorPage';
import { render as prerender } from './entry-server';
import { collectPaths, notFoundPath, routes } from './routes';

const pagePaths = collectPaths(routes);

function renderAt(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

describe('route tree', () => {
  it('collects every concrete page path', () => {
    expect(pagePaths).toEqual([
      '/',
      '/portfolio',
      '/portfolio/dr-meow-meow',
      '/portfolio/dr-meow-meow/requirements',
      '/portfolio/dr-meow-meow/database',
      '/portfolio/pentails',
      '/portfolio/pentails/database',
      '/resume',
    ]);
  });

  it.each(pagePaths)('%s renders exactly one h1 inside main', (path) => {
    renderAt(path);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { level: 1 }));
  });

  it('renders the not-found page for unknown URLs', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });

  it('marks the current main-nav link', () => {
    renderAt('/resume');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('Resume');
  });

  it('labels the footer contact links, including email once running in the browser', () => {
    renderAt('/');
    const contact = within(screen.getByRole('contentinfo')).getByRole('list', { name: 'Contact' });
    // jsdom drops the space before "(opens…"; real browsers keep it (checked in e2e).
    for (const label of ['GitHub', 'LinkedIn']) {
      const name = new RegExp(`^${label} ?\\(opens in new tab\\)$`);
      expect(within(contact).getByRole('link', { name })).toBeInTheDocument();
    }
    expect(within(contact).getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    );
  });
});

describe('page content', () => {
  it('lists every project on the portfolio page exactly once', () => {
    renderAt('/portfolio');
    const names = new Set([...projects, ...resume.projects].map(({ name }) => name));
    for (const name of names) {
      const startsWithName = (text) => text.startsWith(name);
      expect(screen.getAllByRole('heading', { name: startsWithName })).toHaveLength(1);
    }
  });

  it.each(projects)('links the $name card title to its site', (project) => {
    renderAt('/portfolio');
    const card = within(screen.getByRole('article', { name: project.name }));
    const title = within(card.getByRole('heading', { level: 2 })).getByRole('link');
    expect(title).toHaveAttribute('href', project.liveUrl);
  });

  it('marks only the project on the home page as featured', () => {
    renderAt('/portfolio');
    const badge = screen.getByText('Featured Case Study');
    expect(badge.closest('article')).toHaveAccessibleName(featuredProject.name);
  });

  it('points every resume jump link at a section heading', () => {
    renderAt('/resume');
    const nav = screen.getByRole('navigation', { name: 'Resume sections' });
    const targets = [...nav.querySelectorAll('a')].map((a) => a.hash.slice(1));
    const headings = screen.getAllByRole('heading', { level: 2 }).map(({ id }) => id);
    expect(targets).toEqual(headings);
  });
});

describe('ways forward', () => {
  it.each(
    projects.flatMap((project) =>
      project.caseStudy.map((section) => [project.name, section.label, project, section]),
    ),
  )('ends the %s %s section with a link to what comes next', (_name, _label, project, section) => {
    renderAt(sectionPath(project, section));
    const pager = screen.getByRole('navigation', { name: 'Continue reading' });
    const next = within(pager).getByRole('link', { name: /^Next:/ });
    const index = project.caseStudy.indexOf(section);
    const following = project.caseStudy[index + 1];
    expect(next).toHaveAttribute(
      'href',
      following ? sectionPath(project, following) : '/portfolio',
    );
  });

  it.each(projects)('$name links to its site, and to a demo only if it has one', (project) => {
    renderAt(projectPath(project));
    const main = within(screen.getByRole('main'));
    const liveName = new RegExp(`^${project.liveLabel ?? 'Live app'}`);
    expect(main.getAllByRole('link', { name: liveName })[0]).toHaveAttribute(
      'href',
      project.liveUrl,
    );
    expect(main.queryAllByRole('link', { name: /^Try the demo/ }).length > 0).toBe(
      Boolean(project.demoUrl),
    );
  });

  it('offers a retry and a way home when a page fails', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = () => {
      throw new Error('boom');
    };
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <RootLayout />,
          children: [
            { errorElement: <ErrorPage />, children: [{ index: true, element: <Broken /> }] },
          ],
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    vi.restoreAllMocks();
  });
});

describe('analytics', () => {
  const pageViews = () =>
    (window.vaq ?? []).filter(([type]) => type === 'pageview').map(([, view]) => view.path);

  afterEach(() => {
    delete window.va;
    delete window.vaq;
    document.head.querySelectorAll('script').forEach((script) => script.remove());
  });

  it('does not load anywhere but the live site', () => {
    renderAt('/');
    expect(document.head.querySelector('script')).toBeNull();
    expect(pageViews()).toEqual([]);
  });

  it('counts each page view, including moves within the site', async () => {
    const router = createMemoryRouter(
      [{ path: '*', element: <SiteAnalytics liveHost={window.location.hostname} /> }],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);
    await act(() => router.navigate('/resume'));
    await act(() => router.navigate('/resume#skills'));
    expect(pageViews()).toEqual(['/', '/resume']);
  });
});

describe('pre-rendering', () => {
  it.each(pagePaths)('%s gets its own title and canonical URL', async (path) => {
    const { head } = await prerender(path);
    expect(head).toMatch(/<title>.+ \| Alice Barnes<\/title>/);
    expect(head).toContain(
      `<link rel="canonical" href="https://alicebarnes.vercel.app${path === '/' ? '/' : path}" />`,
    );
  });

  it('marks the 404 page noindex', async () => {
    const { head, html } = await prerender(notFoundPath);
    expect(head).toContain('<meta name="robots" content="noindex" />');
    expect(html).toContain('Page not found');
  });

  it.each([...pagePaths, notFoundPath])(
    '%s never puts an email address in static HTML',
    async (path) => {
      const { html, head } = await prerender(path);
      expect(html + head).not.toMatch(/@gmail\.com|mailto:/);
    },
  );

  it('renders the home page JSON-LD', async () => {
    const { head } = await prerender('/');
    expect(head).toContain('<script type="application/ld+json">');
    expect(head).toContain('"@type":"Person"');
  });

  it('is stable for hydration (same markup twice)', () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/'] });
    const markup = () => renderToString(<RouterProvider router={router} />);
    expect(markup()).toBe(markup());
  });
});
