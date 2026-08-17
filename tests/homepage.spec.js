// @ts-check
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../Pages/HomePage');


test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
  });



  test('TC-HP-01: Homepage loads successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    await expect(homePage.logo).toBeVisible();
  });

  test('TC-HP-02: Logo is displayed and clicking it navigates home', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.clickLogo();
    await expect(page).toHaveURL('https://certwcs.garnethill.com/');
  });


  test('TC-HP-04: Search returns relevant results for a valid keyword', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.search('dress');
    const results = page.locator('.c-product-item');
    await expect(results.first()).toBeVisible();
  });

  test('TC-HP-05: Search with no matching results shows a graceful message ', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.search('------');

    
    const noResultsMessage = page.getByText(/no results found/i);
    await expect(noResultsMessage).toBeVisible();
  });


  test('TC-HP-08: Hero section image and content load correctly', async ({ page }) => {
    const heroLink = page.getByRole('link', { name: /ease comes naturally/i });
    await expect(heroLink).toBeVisible();
  });

  test('TC-HP-09: "Shop Dresses" hero CTA navigates to the Dresses page', async ({ page }) => {
    const heroLink = page.getByRole('link', { name: /ease comes naturally/i });
    await heroLink.click();
    await expect(page).toHaveURL(/dresses/i);
  });

  test('TC-HP-10: "Shop by Category" tiles display and link to the correct category page', async ({ page }) => {
    const dressesTile = page.getByRole('link', { name: /Our Archive Inspired piece the Starlet Dress/i });

    await expect(dressesTile).toBeVisible();
    await dressesTile.click();
    await expect(page).toHaveURL(/dresses/i);
  });

  test('TC-HP-11: "The Dorm Shop" section displays ', async ({ page }) => {
    const dormShopLink = page.getByRole('link', { name: /Shop Dorm Essentials/i });

    await expect(dormShopLink).toBeVisible();
    await dormShopLink.click();
    await expect(page).toHaveURL(/dorm-shop/i);
  });

  test('TC-HP-12: "Just For You" section displays and its links navigate correctly', async ({ page }) => {
    const justForYouHeading = page.getByRole('heading', { name: 'Just For You', level: 2 });
    await expect(justForYouHeading).toBeVisible();

    const firstSuggestedProduct = page.getByRole('link', { name: /dream sham/i });
    await expect(firstSuggestedProduct).toBeVisible();

    await firstSuggestedProduct.click();
    await expect(page).not.toHaveURL(/error|404/i);
  });

  test('TC-HP-13: Promotional content blocks display and "SHOP" links navigate correctly', async ({ page }) => {
    const eileenFisherPromo = page.getByRole('link', { name: /NEW from EILEEN FISHER/i });

    await expect(eileenFisherPromo).toBeVisible();
    await eileenFisherPromo.click();
    await expect(page).toHaveURL(/eileen-fisher/i);
  });

  test('TC-HP-14: Secondary category tile grid displays all tiles correctly', async ({ page }) => {
    const categoryHeading = page.getByRole('heading', { name: 'Shop by Category', level: 4 });
    await expect(categoryHeading).toBeVisible();

  });

  test('TC-HP-15: Footer links navigate correctly', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    const aboutUsLink = footer.getByRole('link', { name: 'About Us' });

    await expect(aboutUsLink).toBeVisible();
    await aboutUsLink.click();
    await expect(page).toHaveURL(/about-us/i);
  });


});