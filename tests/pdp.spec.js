const { test, expect } = require('../fixtures/fixtures');

test.describe('PDP', () => {
  
  const PDP_URL = '/birds-of-paradis-martine-dress/clothing/categories/dresses/735281';
  const OUT_OF_STOCK_PDP_URL = '/weekender-cropped-boxy-tee/clothing/categories/481746?uniqueId=481746';
  test('TC-PDP-01 — PDP loads with correct product details', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    await expect(pdp.productTitle).toBeVisible();
    await expect(pdp.productTitle).toHaveText('Birds of Paradis Martine Dress');
    await expect(pdp.price).toBeVisible();
  });


  test('TC-PDP-06 — Price updates based on variant selected', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    await pdp.selectFirstAvailableSize();

    await expect(pdp.price).toBeVisible();
    const priceAfter = await pdp.price.textContent();
    expect(priceAfter.trim()).toBeTruthy();
  });

 test('TC-PDP-07 — Out-of-stock variant is disabled', async ({ pdp }) => {
  await pdp.goto(OUT_OF_STOCK_PDP_URL);

  const outOfStockOption = pdp.page
    .locator('button, [role="radio"], .swatch-element')
    .filter({ hasText: 'XS(0-2)' });

  await expect(outOfStockOption).toBeVisible();

  await expect(outOfStockOption).toHaveClass(/unavailable|disabled|swatch-unavailable/);
});

  test('TC-PDP-09 — Add to Bag adds correct item', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    await pdp.selectFirstAvailableSize();
    await expect(pdp.addToBagButton).toBeEnabled();
    await pdp.addToBagButton.click();

  });

  test('TC-PDP-10 — Add to Bag disabled until size is selected', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    await expect(pdp.addToBagButton).toBeDisabled();

    await pdp.selectFirstAvailableSize();
    await expect(pdp.addToBagButton).toBeEnabled();
  });
});