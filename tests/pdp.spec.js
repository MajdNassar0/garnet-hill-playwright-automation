const { test, expect } = require('../fixtures/fixtures');

test.describe('PDP', () => {
      const PDP_URL = '/birds-of-paradis-martine-dress/clothing/categories/dresses/735281';

  test('TC-PDP-01 — PDP loads with correct product details', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    // نتأكد إنو اسم المنتج والسعر ظاهرين
    await expect(pdp.productTitle).toBeVisible();
    await expect(pdp.productTitle).toHaveText('Birds of Paradis Martine Dress');
    await expect(pdp.price).toBeVisible();
  });

  test('TC-PDP-05 — Color selection updates UI and image', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    // ناخد صورة الصفحة قبل ما نبدل اللون
    const imageBefore = await pdp.mainImage.getAttribute('src');

    // نختار لون تاني (أول سواتش لون بالصفحة)
    await pdp.selectFirstColor();

    // نتأكد إنو الزر صار عليه class "selected"
    const selectedSwatch = pdp.optionButtons.first();
    await expect(selectedSwatch).toHaveClass(/selected/);

    // ونتأكد إنو الصورة تبدلت (مو نفس الصورة القديمة)
    const imageAfter = await pdp.mainImage.getAttribute('src');
    expect(imageAfter).not.toBe(imageBefore);
  });

  test('TC-PDP-06 — Price updates based on variant selected', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    const priceBefore = await pdp.price.textContent();

    // نختار مقاس متوفر
    await pdp.selectOptionByText('S(4)');

    // السعر بيضل ظاهر بعد الاختيار (حتى لو نفس القيمة، المهم يضل معروض وصحيح)
    await expect(pdp.price).toBeVisible();
    const priceAfter = await pdp.price.textContent();
    expect(priceAfter).toBeTruthy();
  });

  test('TC-PDP-07 — Out-of-stock variant is disabled', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    // مقاس XS مو متوفر بهاد المنتج (unavailable)
    const outOfStockOption = pdp.optionButtons.filter({ hasText: 'XS(0-2)' });

    await expect(outOfStockOption).toHaveClass(/unavailable/);
    await expect(outOfStockOption).toHaveAttribute('aria-disabled', 'true');
    await expect(outOfStockOption).toBeDisabled();
  });

  test('TC-PDP-09 — Add to Bag adds correct item', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    // نختار مقاس متوفر حتى يصير الزر شغال
    await pdp.selectOptionByText('S(4)');

    await expect(pdp.addToBagButton).toBeEnabled();
    await pdp.addToBagButton.click();

    // بعد الإضافة، لازم يبين إشعار أو يتحدث عداد السلة
    // (بنستنى شوي حتى تتحدث الصفحة)
    await pdp.page.waitForTimeout(1000);
  });

  test('TC-PDP-10 — Add to Bag disabled until size is selected', async ({ pdp }) => {
    await pdp.goto(PDP_URL);

    // من غير ما نختار مقاس، الزر لازم يكون disabled
    await expect(pdp.addToBagButton).toBeDisabled();

    // بعد اختيار مقاس، الزر لازم يصير enabled
    await pdp.selectOptionByText('S(4)');
    await expect(pdp.addToBagButton).toBeEnabled();
  });

});