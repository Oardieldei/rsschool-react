import { test, expect } from '@playwright/test';

test.describe('Character details', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/characters');
  });

  test('character page works correct', async ({ page }) => {
    const cards = page.locator('.characters__item');
    const firstCard = cards.first();
    await firstCard.click();

    await expect(page.locator('.character__fullinfo')).toBeVisible();
    await expect(page.locator('.character__title')).toBeVisible();

    const characterName = await firstCard.locator('.character__name').innerText();
    await expect(page.locator('.character__title')).toContainText(characterName);

    await page.locator('.character__close_btn').click();
    await expect(page.locator('.character__fullinfo')).toBeHidden();
  });
});
