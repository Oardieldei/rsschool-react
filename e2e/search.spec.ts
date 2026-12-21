import { test, expect } from '@playwright/test';

test.describe('Search', () => {
  test('search works correct', async ({ page }) => {
    await page.goto('/');

    const searchElem = page.getByPlaceholder('Search something...');

    await searchElem.fill('a');
    await searchElem.press('Enter');

    await expect(page).toHaveURL(
      (url) => url.pathname === '/characters' && url.searchParams.get('page') === '1',
    );

    await expect(page.getByText('Digimons')).toBeVisible();
    const cards = page.locator('.characters__item');

    const firstCard = cards.first();
    await expect(firstCard).toBeVisible();

    await expect(firstCard.locator('.character__name')).toHaveText(/^a/i);

    await page.getByRole('button', { name: 'Next' }).click();

    await searchElem.fill('b');
    await searchElem.press('Enter');

    await expect(page).toHaveURL(
      (url) => url.pathname === '/characters' && url.searchParams.get('page') === '1',
    );
  });
});
