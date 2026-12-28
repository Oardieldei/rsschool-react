import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('e2e-initialized')) {
      localStorage.clear();
      sessionStorage.setItem('e2e-initialized', 'true');
    }
  });
});

test('Add to cart', async ({ page }) => {
  await page.goto('/');

  const firstProduct = page.locator('.catalog__item').first();

  await firstProduct.waitFor();

  const productPrice = Number(
    (await firstProduct.locator('.catalog__item_title-info__price').innerText()).replace('$', ''),
  );

  await firstProduct.getByRole('button', { name: 'Buy now' }).click();

  await expect(page.locator('.cart-sum_total_items')).toHaveText('1');
  await expect(page.locator('.cart-sum_total_price')).toHaveText(`$${productPrice.toFixed(2)}`);
});
