import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, waitForHydration } from './fixtures';

test.describe('routing', () => {
  test('unknown URLs get a real 404 with the site layout', async ({ page }) => {
    // The 404 document itself is expected to log a failed-resource console error in some
    // browsers, so check status and content without the console fixture's strictness.
    const response = await page.request.get('/this/does/not/exist');
    expect(response.status()).toBe(404);
    expect(await response.text()).toContain('Page not found');
    expect(await response.text()).toContain('<meta name="robots" content="noindex" />');
  });

  test('legacy URLs redirect permanently to their new location', async ({ request }) => {
    for (const [from, to] of [
      ['/portfolio/meowReqInfo', '/portfolio/dr-meow-meow/requirements'],
      ['/portfolio/meowDbArch', '/portfolio/dr-meow-meow/database'],
    ]) {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(301);
      expect(response.headers().location).toBe(to);
    }
  });

  test('client-side navigation resets scroll, moves focus and updates the title', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 500 });
    await page.goto('/');
    await waitForHydration(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByRole('main').getByRole('link', { name: 'Resume' }).click();

    await expect(page).toHaveURL('/resume');
    await expect(page).toHaveTitle('Resume | Alice Barnes');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://alicebarnes.vercel.app/resume',
    );
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.getByRole('main')).toBeFocused();
  });

  test('case-study tabs mark the current section', async ({ page }) => {
    await page.goto('/portfolio/dr-meow-meow');
    await waitForHydration(page);
    const tabs = page.getByRole('navigation', { name: 'Dr. Meow Meow case study' });
    await tabs.getByRole('link', { name: 'DB Architecture' }).click();
    await expect(page).toHaveURL('/portfolio/dr-meow-meow/database');
    await expect(tabs.getByRole('link', { name: 'DB Architecture' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(page.getByRole('heading', { level: 2 })).toHaveText('Database Architecture');
  });
});

test.describe('keyboard and assistive tech', () => {
  test('skip link is the first tab stop and jumps to main content', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName === 'webkit', 'WebKit skips links on Tab unless the OS setting is on');
    await page.goto('/');
    await waitForHydration(page);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
  });

  test('focused links show a visible focus indicator', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit skips links on Tab unless the OS setting is on');
    await page.goto('/');
    await waitForHydration(page);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const style = getComputedStyle(document.activeElement);
      return { width: style.outlineWidth, style: style.outlineStyle };
    });
    expect(outline).toEqual({ width: '3px', style: 'solid' });
  });

  test('social icon links have accessible names', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'GitHub (opens in new tab)' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'LinkedIn (opens in new tab)' })).toBeVisible();
  });

  test('404 page is accessible', async ({ page }) => {
    await page.goto('/404');
    await waitForHydration(page);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('resume', () => {
  test('email address is only available after hydration', async ({ page, request }) => {
    const html = await (await request.get('/resume')).text();
    expect(html).not.toContain('@gmail.com');

    await page.goto('/resume');
    await waitForHydration(page);
    await expect(page.getByRole('link', { name: /Email me/ })).toHaveAttribute(
      'href',
      /^mailto:.+@.+/,
    );
    await expect(page.getByRole('button', { name: 'Print this page' })).toBeVisible();
  });

  test('PDF resume is not linked from the static HTML', async ({ request }) => {
    const html = await (await request.get('/resume')).text();
    expect(html).not.toContain('.pdf');
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Disallow: /*.pdf$');
  });

  test('PDF resume is linked and downloadable after hydration', async ({ page, request }) => {
    await page.goto('/resume');
    await waitForHydration(page);
    const link = page.getByRole('link', { name: 'Download PDF resume' });
    await expect(link).toHaveAttribute('download', 'Alice-Barnes-Resume.pdf');
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^\/assets\/Alice-Barnes-Resume-[\w-]+\.pdf$/);
    const response = await request.get(href);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe('application/pdf');
    expect(response.headers()['x-robots-tag']).toBe('noindex, nofollow, noarchive');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('print layout hides site chrome', async ({ page }) => {
    await page.goto('/resume');
    await waitForHydration(page);
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('header.surface-chrome')).toBeHidden();
    await expect(page.locator('footer.surface-chrome')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Print this page' })).toBeHidden();
  });
});

test.describe('security', () => {
  test('responses carry the security headers from vercel.json', async ({ request }) => {
    const headers = (await request.get('/')).headers();
    expect(headers['content-security-policy']).toContain("script-src 'self'");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  });

  test('external links cannot access window.opener', async ({ page }) => {
    await page.goto('/portfolio');
    for (const link of await page.locator('a[target="_blank"]').all()) {
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });

  test('no third-party requests are made', async ({ page }) => {
    const origins = new Set();
    page.on('request', (req) => origins.add(new URL(req.url()).origin));
    await page.goto('/');
    await waitForHydration(page);
    expect([...origins]).toEqual(['http://localhost:4173']);
  });
});
