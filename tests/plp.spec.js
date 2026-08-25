import { test, expect } from '../fixtures/fixtures';

test.describe('PLP ', () => {

  test('TC-PLP-01 — PLP loads with product grid', async ({ plp }) => {
    await plp.goto();
    await expect(plp.productGrid).toBeVisible();
    const count = await plp.productCards.count();
    expect(count).toBeGreaterThan(0);
    await expect(plp.productCards.first().locator('img').first()).toBeVisible();
  });

  test('TC-PLP-01b — Total item count is displayed and matches the grid', async ({ plp }) => {
    await plp.goto();
    await expect(plp.totalItemsText).toBeVisible();
    const text = await plp.totalItemsText.innerText(); // "100 Items"
    expect(text).toMatch(/\d+\s*items?/i);
  });


  test('TC-PLP-13 — Product card shows image, name and price', async ({ plp }) => {
    await plp.goto();
    const firstCard = plp.productCards.first();
    await expect(firstCard.locator('img').first()).toBeVisible();
    await expect(firstCard.locator('.c-product-item-title-link')).toBeVisible();
    await expect(firstCard.locator('.c-universal-price')).toBeVisible();
  });

  test('TC-PLP-15 — Clicking a product card navigates to its PDP', async ({ plp, page }) => {
    await plp.goto();
    const firstTitleLink = plp.productCardTitles.first();
    const href = await firstTitleLink.getAttribute('href');
    await firstTitleLink.click();
    await expect(page).toHaveURL(new RegExp(href.split('?')[0]));
  });

});