class CartPage {
  constructor(page) {
    this.page = page;

    this.viewBagButton = page.getByRole('button', { name: /view bag/i });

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

    this.orderSummaryPanel = page.getByText('Order Summary').locator('xpath=ancestor::*[3]'); 
    this.subtotalLabel = page.getByText(/^subtotal:?$/i);
    this.estimatedTotalLabel = page.getByText(/estimated total/i);
    this.promoCodeInput = page.getByPlaceholder(/enter promo code/i);
    this.applyPromoButton = page.getByRole('button', { name: /apply/i });
    this.checkoutNowButton = page.getByRole('button', { name: /checkout now/i });
    this.continueShoppingButton = page.getByRole('button', { name: /^continue shopping$/i });
  }

  async goto() {
    await this.viewBagButton.click();
    await this.lineItemContainer.waitFor({ state: 'visible' });
  }

  async getAmountNextTo(labelLocator) {
    const row = labelLocator.locator('xpath=..');
    const text = await row.textContent();
    const match = text.match(/\$[\d,]+\.\d{2}/);
    return match ? parseFloat(match[0].replace(/[$,]/g, '')) : null;
  }

  async getSubtotal() {
    return this.getAmountNextTo(this.subtotalLabel);
  }
}

module.exports = { CartPage };