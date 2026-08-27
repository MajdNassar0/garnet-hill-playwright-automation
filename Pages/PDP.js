class PDPPage {
  constructor(page) {
    this.page = page;

    // عناصر أساسية بالصفحة
    this.productTitle = page.locator('#mainContentTitle');
    this.price = page.locator('.c-universal-price').first();

    // الصورة الرئيسية المفعّلة حالياً
    this.mainImage = page.locator('.c-universal-product-details-media-stack__media-card.is--active img').first();

    // خيارات اللون والمقاس (كلهم نفس الكلاس، بس بيختلفوا بالنص جوا الزر)
    this.optionButtons = page.locator('.c-universal-options__option-swatch');

    // زر إضافة للسلة
    this.addToBagButton = page.locator('[data-cs-override-id="pdp_add_to_cart"]');

    // الكمية
    this.quantityValue = page.locator('.c-universal-product-details__quantity-value');
    this.incrementBtn = page.locator('[data-cs-override-id="pdp_increment_quantity"]');
    this.decrementBtn = page.locator('[data-cs-override-id="pdp_decrement_quantity"]');
  }

async goto(path = '') {
  const baseUrl = new URL(process.env.BASE_URL || 'https://certwcs.garnethill.com/');
  const targetUrl = new URL(path, baseUrl.origin);

  targetUrl.search = baseUrl.search;
  targetUrl.searchParams.set('aka_bypass', '5C73514EE7A609054D81DE61DD9CA3D6');

  await this.page.goto(targetUrl.toString());
  await this.productTitle.waitFor({ state: 'attached' });
}

  // يدوس على مقاس أو لون معين حسب النص المكتوب جواه (متلاً "S(4)")
  async selectOptionByText(text) {
    await this.optionButtons.filter({ hasText: text }).click();
  }

  // يدوس على أول لون متوفر (سواتش)
  async selectFirstColor() {
    await this.optionButtons.first().click();
  }
}

module.exports = { PDPPage };