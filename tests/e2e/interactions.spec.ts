import { expect, test } from '@playwright/test';

const TRANSPARENT_TILE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"/>';

test('Ctrl+K search handles typos and /search filters facets', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });
  await page.waitForTimeout(250);
  await page.keyboard.press('Control+k');
  const dialog = page.locator('dialog[open]');
  await expect(dialog).toBeVisible();

  const searchInput = dialog.locator('input[type="search"]');
  await searchInput.fill('інжинерія');
  await expect(dialog.locator('a').first()).toContainText(/інженер/i, { timeout: 10_000 });
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  await page.goto('/search?q=' + encodeURIComponent('інженерія'), { waitUntil: 'domcontentloaded' });
  await page.getByRole('tab', { name: /Кампус/i }).click();
  await expect(page).toHaveURL(/type=campus/);
  await expect(page.getByRole('tab', { name: /Кампус/i })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tab', { name: /Усі/i }).click();
  await expect(page).not.toHaveURL(/type=campus/);
});

test('NMT calculator recalculates k4 and score on 4th subject change', async ({ page }) => {
  await page.goto('/admissions', { waitUntil: 'domcontentloaded' });
  await page.locator('#nmt-preset').waitFor({ state: 'visible' });
  await page.locator('#nmt-fourth').waitFor({ state: 'visible' });

  const initialK4 = (await page.locator('#nmt-k4-badge').innerText()).trim();
  const initialScore = Number((await page.locator('#nmt-result').innerText()).trim());

  await page.locator('#nmt-fourth').selectOption('ukrlit');
  await expect(page.locator('#nmt-k4-badge')).not.toHaveText(initialK4);
  const updatedScore = Number((await page.locator('#nmt-result').innerText()).trim());
  expect(Number.isFinite(updatedScore)).toBe(true);
  expect(updatedScore).not.toBe(initialScore);
});

test('CampusMap filters dormitories, flies to Briukhovychi, and toggles shelter filter', async ({ page }) => {
  await page.route('https://tile.openstreetmap.org/**', (r) =>
    r.fulfill({ status: 200, contentType: 'image/svg+xml', body: TRANSPARENT_TILE_SVG })
  );
  await page.goto('/students', { waitUntil: 'domcontentloaded' });
  await page.locator('#campus-map').scrollIntoViewIfNeeded();
  await page.locator('.leaflet-container').waitFor({ state: 'visible', timeout: 10_000 });

  await expect(page.locator('#campus-map')).toContainText('66 / 66');
  await page.getByRole('tab', { name: 'Гуртожитки' }).click();
  await expect(page.locator('#campus-map')).toContainText('19 / 66');

  await page.locator('#campus-map button', { hasText: 'Гуртожиток № 19' }).click();
  await expect(page.locator('#campus-map')).toContainText('смт Брюховичі, вул. Василя Сухомлинського, 18');

  const shelterBtn = page.getByRole('button', { name: 'Укриття' });
  await shelterBtn.click();
  await expect(shelterBtn).toHaveAttribute('aria-pressed', 'true');
});

test('RankingsTable sorts ascending and descending by Ukraine rank', async ({ page }) => {
  await page.goto('/rankings', { waitUntil: 'domcontentloaded' });
  const sortBtn = page.getByRole('button', { name: /Позиція в Україні/i });
  await sortBtn.click();

  const headerCell = sortBtn.locator('xpath=ancestor::th');
  await expect(headerCell).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.locator('tbody tr').first()).toContainText('#1 в Україні');

  await sortBtn.click();
  await expect(headerCell).toHaveAttribute('aria-sort', 'descending');
  await expect(page.locator('tbody tr').first()).not.toContainText('#1 в Україні');
});

test('Accessibility popover applies 200% font scale and persists High Contrast', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Доступність' }).click();

  await page.getByRole('button', { name: '200%' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-fontsize', '200');

  const headerCheck = await page.evaluate(() => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const header = document.querySelector('header');
    const items = header
      ? [...header.querySelectorAll('a, button')].filter((el) => {
          if (el.closest('#lpnu-a11y-popover')) return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        })
      : [];
    let overlaps = 0;
    for (let i = 0; i < items.length; i += 1) {
      for (let j = i + 1; j < items.length; j += 1) {
        if (items[i].contains(items[j]) || items[j].contains(items[i])) continue;
        const a = items[i].getBoundingClientRect();
        const b = items[j].getBoundingClientRect();
        const hit =
          a.left < b.right - 2 &&
          a.right > b.left + 2 &&
          a.top < b.bottom - 2 &&
          a.bottom > b.top + 2;
        if (hit) overlaps += 1;
      }
    }
    return { overflow, overlaps };
  });
  expect(headerCheck.overflow, 'No horizontal overflow at 200% scale').toBe(false);
  expect(headerCheck.overlaps, 'No overlapping header controls at 200% scale').toBe(0);

  const hcSwitch = page.getByRole('switch', { name: /Висока контрастність/i });
  await hcSwitch.click();
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high');
  await expect(hcSwitch).toHaveAttribute('aria-checked', 'true');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high');
});
