class CartPage {
  constructor(page) {
    this.page = page;

    // ---- Mini-cart drawer ("In Your Bag") ----
    this.viewBagButton = page.getByRole('button', { name: /view bag/i });

    // ---- Full Cart page: Line items ----
    this.lineItemContainer = page.locator('.order-product-item-container').first();
    this.allLineItems = page.locator('.order-product-item-container');

    this.productTitle = this.lineItemContainer.locator('.c-product-card__title');
    this.productPriceSrOnly = this.lineItemContainer.locator('.c-product-card-price .price .sr-only');

    this.quantityValue = this.lineItemContainer.locator('.c-universal-product-details__quantity-value span[aria-hidden="true"]');
    this.incrementBtn = this.lineItemContainer.locator('[data-analytics-name="increment_quantity"]');
    this.decrementBtn = this.lineItemContainer.locator('[data-analytics-name="decrement_quantity"]');

    this.removeLink = this.lineItemContainer.getByText(/^remove$/i);
    this.saveForLaterLink = this.lineItemContainer.getByText(/save for later/i);
    this.editLink = this.lineItemContainer.getByText(/^edit$/i);

    // ---- Order Summary panel ----
    this.subtotalContainer = page.locator('.c-order-summary__subtotal');
    this.subtotalAmount = this.subtotalContainer.locator('> span').last();

    this.estimatedTotalContainer = page.locator('.c-order-summary__estimated-total');
    this.estimatedTotalAmount = this.estimatedTotalContainer.locator('> span').last();

    this.promoCodeInput = page.locator('#offerCodeValue');
    this.applyPromoButton = page.locator('[data-analytics-name="calculate_tax"]');

    this.checkoutNowButton = page.getByRole('button', { name: /checkout now/i });
    this.continueShoppingButton = page.getByRole('button', { name: /^continue shopping$/i });
  }

  async goto() {
    await this.viewBagButton.click();
    await this.lineItemContainer.waitFor({ state: 'visible' });
  }

  async _parsePrice(locator) {
    const text = await locator.textContent();
    const match = text.match(/[\d,]+\.\d{2}/);
    return match ? parseFloat(match[0].replace(/,/g, '')) : null;
  }

  async getSubtotal() {
    return this._parsePrice(this.subtotalAmount);
  }

  async getEstimatedTotal() {
    return this._parsePrice(this.estimatedTotalAmount);
  }
}

module.exports = { CartPage };