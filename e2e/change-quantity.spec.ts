import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('e2e-initialized')) {
      localStorage.clear();
      sessionStorage.setItem('e2e-initialized', 'true');
    }
  });
});

test('Change quantity', async ({ page }) => {
  await page.goto('/');

  const firstProduct = page.locator('.catalog__item').first();

  await firstProduct.waitFor();

  const productPrice = Number(
    (await firstProduct.locator('.catalog__item_title-info__price').innerText()).replace('$', ''),
  );

  await firstProduct.getByRole('button', { name: 'Buy now' }).click();

  await page.getByRole('button', { name: 'Cart' }).click();

  const cartItem = page.locator('.cart_item__wrapper').first();
  const quantity = cartItem.locator('.cart_item__content__buttons__quantity');

  await expect(quantity).toHaveText('1');

  await cartItem.locator('.cart_item__content__buttons__increase').click();

  await expect(quantity).toHaveText('2');
  await expect(cartItem.locator('.cart__item__content__top_price')).toHaveText(
    `$${(productPrice * 2).toFixed(2)}`,
  );

  await expect(page.locator('.cart-sum_total_items')).toHaveText('2');
  await expect(page.locator('.cart-sum_total_price')).toHaveText(
    `$${(productPrice * 2).toFixed(2)}`,
  );

  await cartItem.locator('.cart_item__content__buttons__decrease').click();

  await expect(quantity).toHaveText('1');

  await expect(page.locator('.cart-sum_total_items')).toHaveText('1');
  await expect(page.locator('.cart-sum_total_price')).toHaveText(`$${productPrice.toFixed(2)}`);
});
