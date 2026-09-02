const { test, expect } = require('../fixtures/fixtures');

test.describe('Cart Suite', () => {

  test('TC-CART-01 — Added product appears in cart with correct details', async ({ pdp, cart }) => {
    await pdp.goto('/weekender-v-neck-short-sleeve-tee/clothing/categories/554319?uniqueId=554319');

    const expectedTitle = await pdp.productTitle.textContent();

    await pdp.selectFirstColor();
    await pdp.selectFirstAvailableSize();
    await pdp.addToBagButton.click();

    await cart.goto();

    await expect(cart.lineItemContainer).toBeVisible();
    await expect(cart.productTitle).toHaveText(expectedTitle.trim());
    await expect(cart.productPriceSrOnly).toBeVisible();
    await expect(cart.quantityValue).toHaveText('1');
  });

  test('TC-CART-02 — Increasing quantity updates totals', async ({ pdp, cart }) => {
    await pdp.goto('/weekender-v-neck-short-sleeve-tee/clothing/categories/554319?uniqueId=554319');
    await pdp.selectFirstColor();
    await pdp.selectFirstAvailableSize();
    await pdp.addToBagButton.click();

    await cart.goto();

    const subtotalBefore = await cart.getSubtotal();

    await cart.incrementBtn.click();
    await expect(cart.quantityValue).toHaveText('2');

    const subtotalAfter = await cart.getSubtotal();
    expect(subtotalAfter).toBeGreaterThan(subtotalBefore);
  });

  test('TC-CART-03 — Decreasing quantity updates totals', async ({ pdp, cart }) => {
    await pdp.goto('/weekender-v-neck-short-sleeve-tee/clothing/categories/554319?uniqueId=554319');
    await pdp.selectFirstColor();
    await pdp.selectFirstAvailableSize();
    await pdp.addToBagButton.click();

    await cart.goto();

    await cart.incrementBtn.click();
    await expect(cart.quantityValue).toHaveText('2');

    const subtotalBefore = await cart.getSubtotal();

    await cart.decrementBtn.click();
    await expect(cart.quantityValue).toHaveText('1');

    const subtotalAfter = await cart.getSubtotal();
    expect(subtotalAfter).toBeLessThan(subtotalBefore);
  });

  test('TC-CART-07 — "Continue Shopping" link works', async ({ pdp, cart, page }) => {
    await pdp.goto('/weekender-v-neck-short-sleeve-tee/clothing/categories/554319?uniqueId=554319');
    await pdp.selectFirstColor();
    await pdp.selectFirstAvailableSize();
    await pdp.addToBagButton.click();

    await cart.goto();

    await cart.continueShoppingButton.click();

    await expect(page).not.toHaveURL(/ShoppingCartView/i);
  });

  test('TC-CART-08 — Proceed to checkout navigates correctly', async ({ pdp, cart, page }) => {
    await pdp.goto('/weekender-v-neck-short-sleeve-tee/clothing/categories/554319?uniqueId=554319');
    await pdp.selectFirstColor();
    await pdp.selectFirstAvailableSize();
    await pdp.addToBagButton.click();

    await cart.goto();

    await cart.checkoutNowButton.click();

    await expect(page).not.toHaveURL(/ShoppingCartView/i);
    await expect(page).toHaveURL(/checkout/i); // TODO: تأكيد الـ URL الحقيقي
  });

});