import { test, expect } from '@playwright/test';

test.describe('404 error', () => {
  test('search works correct', async ({ page }) => {
    await page.goto('/ohwow');

    await expect(page.locator('.page_404__title')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Go Back' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Go to Catalog' })).toBeVisible();

    await page.getByRole('button', { name: 'Go to Catalog' }).click();

    await expect(page).toHaveURL(
      (url) => url.pathname === '/characters' && url.searchParams.get('page') === '1',
    );

    await page.goto('/about');
    await page.goto('/ohwow');

    await page.getByRole('button', { name: 'Go Back' }).click();

    await expect(page).toHaveURL('/about');
  });
});
