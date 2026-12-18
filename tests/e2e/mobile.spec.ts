import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/en',
  '/institutes/ikni',
  '/admissions',
  '/students',
  '/search',
  '/rankings',
  '/accessibility'
];

test.use({ viewport: { width: 390, height: 844 } });

for (const route of ROUTES) {
  test(`mobile 390x844 has 0px overflow and 1 h1: ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(200);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      h1Count: document.querySelectorAll('main h1').length
    }));

    expect(metrics.scrollWidth, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(metrics.innerWidth);
    expect(metrics.h1Count, `Expected exactly 1 <h1> in <main> on ${route}`).toBe(1);
  });
}
