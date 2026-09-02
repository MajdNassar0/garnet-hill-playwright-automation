const base = require('@playwright/test');
const { HomePage } = require('../Pages/HomePage');
const { Account } = require('../Pages/Account');
const { PLPPage } = require('../Pages/PLP.js');
const { PDPPage } = require('../Pages/PDP.js');
const { CartPage } = require('../Pages/CartPage.js');
const { CheckoutPage } = require('../Pages/Checkout.js');




const test = base.test.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage); 
  },
  account: async({page},use)=>{
    const account =new Account(page);
    await use(account);
  },
  plp: async ({ page }, use) => {
  await use(new PLPPage(page));
},
  pdp: async ({ page }, use) => {
  await use(new PDPPage(page));
},
cart: async ({ page }, use) => {
  await use(new CartPage(page));
},
checkout: async ({ page }, use) => {
  await use(new CheckoutPage(page));
}


});

module.exports = { test, expect: base.expect };