import { AxeBuilder } from '@axe-core/playwright';
import { expect, pages, test, waitForHydration } from './fixtures';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const { path, title, h1 } of pages) {
  test.describe(`page ${path}`, () => {
    test('loads directly (deep link) with correct metadata', async ({ page }) => {
      const response = await page.goto(path);
      expect(response.status()).toBe(200);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        'https://alicebarnes.vercel.app/og-image.jpg',
      );
      await waitForHydration(page);
    });

    test('has no detectable accessibility violations', async ({ page }) => {
      await page.goto(path);
      await waitForHydration(page);
      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(results.violations).toEqual([]);
    });

    test('does not scroll horizontally on a 320px-wide screen', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      await waitForHydration(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('shows the full focus ring on every link and button', async ({ page, browserName }) => {
      test.skip(browserName === 'webkit', 'WebKit skips links on Tab unless the OS setting is on');
      // Without this the ring is still fading in when its style is read.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await waitForHydration(page);

      const total = await page.locator('a, button').count();
      const missing = [];
      for (let i = 0; i < total; i += 1) {
        await page.keyboard.press('Tab');
        const { name, outline, shadow } = await page.evaluate(() => {
          const style = getComputedStyle(document.activeElement);
          return {
            name: document.activeElement.textContent,
            outline: `${style.outlineStyle} ${style.outlineWidth}`,
            shadow: style.boxShadow,
          };
        });
        if (outline !== 'solid 3px' || !shadow.endsWith('0px 0px 0px 6px')) missing.push(name);
      }
      expect(missing).toEqual([]);
    });

    test('has standalone links and buttons at least 44px tall', async ({ page }) => {
      await page.goto(path);
      await waitForHydration(page);
      const tooSmall = await page.locator('a, button').evaluateAll((elements) =>
        elements
          .filter((el) => getComputedStyle(el).display !== 'inline') // links in text are exempt
          .filter((el) => el.getBoundingClientRect().height < 44)
          .map((el) => el.textContent),
      );
      expect(tooSmall).toEqual([]);
    });

    test('loads every image', async ({ page }) => {
      await page.goto(path);
      await waitForHydration(page);
      for (const img of await page.locator('img').all()) {
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0))
          .toBe(true);
      }
    });
  });
}
