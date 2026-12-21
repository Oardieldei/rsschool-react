import { test, expect } from '@playwright/test';

test.describe('Pagination', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/characters');
  });

  test('adds page=1 ti url', async ({ page }) => {
    await expect(page).toHaveURL(/page=1/u);
  });

  test('shows the catalog', async ({ page }) => {
    await expect(page.getByText('Digimons')).toBeVisible();
    const cards = page.locator('.characters__item');
    await expect(cards.first()).toBeVisible();
  });

  test('shows the pagination', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Prev' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Prev' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Next' })).toBeEnabled();
  });

  test('button next works correct', async ({ page }) => {
    const cards = page.locator('.characters__item');

    await expect(cards.first()).toBeVisible();

    const firstCardBefore = await cards.first().innerText();

    await page.getByRole('button', { name: 'Next' }).click();

    await expect
      .poll(async () => {
        const currentCards = await cards.allTextContents();

        return currentCards.length > 0 && currentCards[0] !== firstCardBefore;
      })
      .toBe(true);

    await expect(page).toHaveURL(/page=2/u);

    await expect(page.locator('.pagintaion__wrapper span')).toHaveText('2');
  });

  test('button prev works correct', async ({ page }) => {
    const cards = page.locator('.characters__item');

    await expect(cards.first()).toBeVisible();
    const firstPageCard = await cards.first().innerText();

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page).toHaveURL(/page=2/u);
    await expect(page.locator('.pagintaion__wrapper span')).toHaveText('2');
    await expect(cards.first()).not.toHaveText(firstPageCard);

    await page.getByRole('button', { name: 'Prev' }).click();

    await expect(page).toHaveURL(/page=1/u);
    await expect(page.locator('.pagintaion__wrapper span')).toHaveText('1');
    await expect(cards.first()).toHaveText(firstPageCard);
  });
});
