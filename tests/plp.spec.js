import { test, expect } from '../fixtures/fixtures';

test.describe('PLP', () => {

  test('TC-PLP-01 — PLP loads with product grid', async ({ plp }) => {
    await plp.goto();
    await expect(plp.productGrid).toBeVisible();
    const count = await plp.productCards.count();
    expect(count).toBeGreaterThan(0);
    await expect(plp.productCards.first().locator('img').first()).toBeVisible();
  });
  
  test('TC-PLP-02 Filter by size', async ({ plp }) => {
    await plp.goto();
    const count0 = await plp.productCards.count();
    await plp.applyFilter('M');

    const checkbox = plp.page.getByRole('checkbox', { name: /^M\s/ });
    await expect(checkbox).toBeChecked();

    const count = await plp.productCards.count();
    expect(count).toBeLessThanOrEqual(count0);
  });

  test('TC-PLP-03 Filter by color', async ({ plp }) => {
    await plp.goto();
    const count0 = await plp.productCards.count();
    await plp.applyFilter('Black');

    const checkbox = plp.page.getByRole('checkbox', { name: /^Black\s/ });
    await expect(checkbox).toBeChecked();

    const count = await plp.productCards.count();
    expect(count).toBeLessThanOrEqual(count0);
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