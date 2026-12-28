import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('e2e-initialized')) {
      localStorage.clear();
      sessionStorage.setItem('e2e-initialized', 'true');
    }
  });
});

test('Cart persists across navigation', async ({ page }) => {
  await page.goto('/');

  const firstProduct = page.locator('.catalog__item').first();

  await firstProduct.waitFor();

  const productTitle = await firstProduct.locator('.catalog__item_title-info__title').innerText();

  await firstProduct.getByRole('button', { name: 'Buy now' }).click();

  await page.getByRole('button', { name: 'Cart' }).click();

  await expect(page.locator('.cart_item__wrapper')).toHaveCount(1);
  await expect(page.locator('.cart__item__content__top_title')).toHaveText(productTitle);

  await page.getByRole('button', { name: '← Back to Catalog' }).click();

  await expect(page.locator('.catalog__item').first()).toBeVisible();
  await expect(page.locator('.cart-sum_total_items')).toHaveText('1');

  await page.getByRole('button', { name: 'Cart' }).click();

  await expect(page.locator('.cart_item__wrapper')).toHaveCount(1);
  await expect(page.locator('.cart__item__content__top_title')).toHaveText(productTitle);
});
