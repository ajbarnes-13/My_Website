import { test as base, expect } from '@playwright/test';

export const pages = [
  { path: '/', title: 'About | Alice Barnes', h1: 'About Me' },
  { path: '/portfolio', title: 'Portfolio | Alice Barnes', h1: 'Portfolio' },
  {
    path: '/portfolio/dr-meow-meow',
    title: 'Dr. Meow Meow Case Study | Alice Barnes',
    h1: 'Dr. Meow Meow',
  },
  {
    path: '/portfolio/dr-meow-meow/requirements',
    title: 'Dr. Meow Meow: Requirements & Information Architecture | Alice Barnes',
    h1: 'Dr. Meow Meow',
  },
  {
    path: '/portfolio/dr-meow-meow/database',
    title: 'Dr. Meow Meow: Database Architecture | Alice Barnes',
    h1: 'Dr. Meow Meow',
  },
  {
    path: '/portfolio/pentails',
    title: 'Pentails Case Study | Alice Barnes',
    h1: 'Pentails',
  },
  {
    path: '/portfolio/pentails/database',
    title: 'Pentails: Database Architecture | Alice Barnes',
    h1: 'Pentails',
  },
  { path: '/resume', title: 'Resume | Alice Barnes', h1: 'Alice Barnes' },
];

/**
 * Fails any test whose page logs a console error or throws: this catches
 * CSP violations, hydration mismatches, 404ed assets and runtime errors.
 */
export const test = base.extend({
  page: async ({ page }, runTest) => {
    const problems = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') problems.push(`console.error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
    await runTest(page);
    expect(problems, 'browser console should be clean').toEqual([]);
  },
});

export { expect };

/** Waits until React has hydrated the pre-rendered page. */
export async function waitForHydration(page) {
  await page.locator('[data-hydrated]').waitFor({ state: 'attached' });
}
