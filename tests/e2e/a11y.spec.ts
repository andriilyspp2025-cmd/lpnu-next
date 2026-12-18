import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const TRANSPARENT_TILE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"/>';

const ROUTES = [
  '/',
  '/en',
  '/institutes/ikni',
  '/admissions',
  '/students',
  '/search',
  '/accessibility',
  '/transparency'
];

for (const route of ROUTES) {
  test(`axe-core WCAG 2.1 AA audit: ${route}`, async ({ page }) => {
    if (route === '/students') {
      await page.route('https://tile.openstreetmap.org/**', (r) =>
        r.fulfill({ status: 200, contentType: 'image/svg+xml', body: TRANSPARENT_TILE_SVG })
      );
    }

    await page.goto(route, { waitUntil: 'domcontentloaded' });
    if (route === '/students') {
      await page.locator('#campus-map').scrollIntoViewIfNeeded();
      await page.locator('.leaflet-container').waitFor({ state: 'visible', timeout: 10_000 });
    }
    await page.waitForTimeout(300);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const blocking = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );

    if (blocking.length > 0) {
      const summary = blocking.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.map((n) => n.target.join(' ')).slice(0, 5)
      }));
      console.error(`axe violations on ${route}:`, JSON.stringify(summary, null, 2));
    }

    expect(blocking, `Expected 0 critical/serious axe violations on ${route}`).toEqual([]);
  });
}
