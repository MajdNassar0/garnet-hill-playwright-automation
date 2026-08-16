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

  test('TC-HP-04: Search returns relevant results for a valid keyword ', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.search('dress');

  const results = page.locator('.c-product-item');
  await expect(results.first()).toBeVisible();
});

 



 
});