class PLPPage {
  constructor(page) {
    this.page = page;

    // ---- Product grid ----
    this.productGrid = page.locator('.c-list.c-product-list-products');
    this.productCards = page.locator('.c-product-list-products__product-card');
    this.productCardTitles = page.locator('.c-product-item-title-link');
    this.productCardImages = page.locator('.c-product-item-img');

    // ---- Header / count ----
    this.pageTitle = page.locator('#mainContentTitle'); 
    this.totalItemsText = page.locator('.total-number-of-products');

    // ---- Filter ----

    
  }

  async goto(categoryPath = '/clothing/categories/dresses/') {
    const baseUrl = new URL(process.env.BASE_URL );
    const targetUrl = new URL(categoryPath, baseUrl.origin);
    targetUrl.search = baseUrl.search; 

    await this.page.goto(targetUrl.toString(), { waitUntil: 'domcontentloaded' });
    await this.productGrid.waitFor({ state: 'visible' });
  }

  async applySizeFilter(size) {
  const checkbox = this.page.getByRole('checkbox', { 
    name: new RegExp(`^${size}\\s`) 
  });
  await checkbox.check();
}

  async applyColorFilter(color){
  const checkbox = this.page.getByRole('checkbox', { 
    name: new RegExp(`^${color}\\s`)
  });
  await checkbox.check();
}

  async applyMatarialFilter(Material){
    const checkbox = this.page.getByRole('checkbox', { 
    name: new RegExp(`^${Material}\\s`)
  });
  await checkbox.check();
  }



 
}

module.exports = { PLPPage };