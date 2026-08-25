class PLPPage {
  constructor(page) {
    this.page = page;

    // ---- Product grid ----
    this.productGrid = page.locator('.c-list.c-product-list-products');
    this.productCards = page.locator('.c-product-list-products__product-card');
    this.productCardTitles = page.locator('.c-product-item-title-link');
    this.productCardImages = page.locator('.c-product-item-img');

    // ---- Header / count ----
    this.pageTitle = page.locator('#mainContentTitle'); // e.g. "Dresses"
    this.totalItemsText = page.locator('.total-number-of-products'); // e.g. "100 Items"

    // ---- Filter & Sort ----
    // مهم: مفيش أزرار Size/Color/Price منفصلة — في زر واحد بس بيفتح لوحة فيها كل الفلاتر
    this.filterSortButton = page.locator('.unbxd-filter-button');
    // TODO: هاد الجزء يحتاج HTML للوحة الفلاتر وهي مفتوحة (بعد الضغط على FILTER & SORT)
    // لسه ما عندي شكلها الحقيقي، فالـ locators هون تخمين مبدئي لحد ما توصلني
    this.filterPanel = page.locator('[class*="filter-panel"], [role="dialog"]');
    this.sizeFilterSection = this.filterPanel.getByText(/^size$/i);
    this.colorFilterSection = this.filterPanel.getByText(/^color$/i);
    this.priceFilterSection = this.filterPanel.getByText(/^price$/i);
    this.specialSizeFilterSection = this.filterPanel.getByText(/special size/i);
    this.petiteOption = this.filterPanel.getByRole('checkbox', { name: /petite/i })
      .or(this.filterPanel.getByText('Petite', { exact: true }));
    this.clearAllButton = this.filterPanel.getByRole('button', { name: /clear all/i });
    this.applyFiltersButton = this.filterPanel.getByRole('button', { name: /apply|show results|view results/i });

    // ---- Sort ----
    this.sortWrapper = page.locator('.t-product-list__sort-wrapper');

    // ---- Pagination ----
    this.paginationNav = page.locator('nav.c-pagination');
    this.currentPageMessage = page.locator('.c-pagination__current-page-message'); // "Page 1 of 3"
    this.previousPageButton = page.locator('.c-pagination__button[aria-label="Previous page"]');
    this.nextPageButton = page.locator('.c-pagination__button[aria-label="Next page"]');
    this.pageButton = (n) => page.locator(`button[data-analytics-content="page ${n}"]`);

    // ---- Misc ----
    this.showMoreButton = page.getByRole('button', { name: /show more/i });
    this.breadcrumb = page.locator('#breadcrumbs');
  }

  async goto(categoryPath = '/clothing/categories/dresses/') {
    const base = process.env.BASE_URL || 'https://certwcs.garnethill.com/';
    const baseUrl = new URL(base);

    const targetUrl = new URL(categoryPath, baseUrl.origin);
    targetUrl.search = baseUrl.search; // نحافظ على ?aka_bypass=...

    await this.page.goto(targetUrl.toString(), { waitUntil: 'domcontentloaded' });
    await this.productGrid.waitFor({ state: 'visible' });
  }

  async openFilterSort() {
    await this.filterSortButton.click();
  }

  async goToPage(n) {
    await this.pageButton(n).click();
  }
}

module.exports = { PLPPage };