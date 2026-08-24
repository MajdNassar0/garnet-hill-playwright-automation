const base = require('@playwright/test');
const { HomePage } = require('../Pages/HomePage');
const { Account } = require('../Pages/Account');

const test = base.test.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage); 
  },
  account: async({page},use)=>{
    const account =new Account(page);
    await use(account);
  }

});

module.exports = { test, expect: base.expect };