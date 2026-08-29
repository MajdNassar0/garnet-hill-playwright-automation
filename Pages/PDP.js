class PDPPage {
  constructor(page) {
    this.page = page;


    this.productTitle = page.locator('#mainContentTitle');
    this.price = page.locator('.c-universal-price').first();
    this.mainImage = page.locator('.c-universal-product-details-media-stack__media-card.is--active img').first();

    // خيارات اللون والمقاس
    this.optionButtons = page.locator('.c-universal-options__option-swatch');
    this.addToBagButton = page.locator('[data-cs-override-id="pdp_add_to_cart"]');

    this.quantityValue = page.locator('.c-universal-product-details__quantity-value');
    this.incrementBtn = page.locator('[data-cs-override-id="pdp_increment_quantity"]');
    this.decrementBtn = page.locator('[data-cs-override-id="pdp_decrement_quantity"]');
  }

  async goto(path = '') {
    const baseUrl = new URL(process.env.BASE_URL);
    const targetUrl = new URL(path, baseUrl.origin);

    targetUrl.search = baseUrl.search;

    await this.page.goto(targetUrl.toString());
    await this.productTitle.waitFor({ state: 'attached' });
  }

  async selectOptionByText(text) {
    await this.optionButtons.filter({ hasText: text }).click();
  }

  async selectFirstColor() {
    await this.optionButtons.first().click();
  }
}

module.exports = { PDPPage };