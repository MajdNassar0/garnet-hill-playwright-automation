class PDPPage {
  constructor(page) {
    this.page = page;

    this.productTitle = page.getByRole('heading', { level: 1 });
    this.price = page.locator('.c-universal-price, [class*="price"]').first();
    this.mainImage = page.locator('img[alt*="main image"]').first();

    this.colorOptions = page.locator('.c-universal-options__option:not(.text-item) [role="radio"]');
    this.sizeOptions = page.locator('.c-universal-options__option.text-item [role="radio"]');
    // مقاسات متاحة فقط (مش unavailable/disabled)
    this.availableSizeOptions = page.locator(
      '.c-universal-options__option.text-item [role="radio"]:not([aria-disabled="true"]):not(.unavailable)'
    );
    this.sizeChartButton = page.getByRole('button', { name: 'Size Chart' });

    this.addToBagButton = page.getByRole('button', { name: 'Add to Bag' });

    this.quantityValue = page.locator('.c-universal-product-details__quantity-value span[aria-hidden="true"]');
    this.incrementBtn = page.getByRole('button', { name: 'Increment Quantity' });
    this.decrementBtn = page.getByRole('button', { name: 'Decrement Quantity' });
  }

  async goto(path) {
    if (!process.env.BASE_URL) {
      throw new Error('BASE_URL is not set in .env — cannot build PDP URL.');
    }
    const baseUrl = new URL(process.env.BASE_URL);
    const targetUrl = new URL(path, baseUrl.origin);
    targetUrl.search = baseUrl.search;

    await this.page.goto(targetUrl.toString());
    await this.productTitle.waitFor({ state: 'visible' });
  }

  async selectFirstColor() {
    const count = await this.colorOptions.count();
    if (count === 0) {
      throw new Error('No color options found on this PDP.');
    }
    await this.colorOptions.first().click();
  }

  async selectFirstAvailableSize() {
    // ننتظر ظهور خيارات المقاس (ممكن تتحدث async بعد اختيار اللون)
    await this.sizeOptions.first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});

    const totalCount = await this.sizeOptions.count();
    if (totalCount === 0) {
      throw new Error('No size options found on this PDP.');
    }

    const availableCount = await this.availableSizeOptions.count();
    if (availableCount === 0) {
      throw new Error('All size options are out of stock on this PDP.');
    }

    await this.availableSizeOptions.first().click();
  }
}

module.exports = { PDPPage };