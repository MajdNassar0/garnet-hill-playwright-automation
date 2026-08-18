const base = require('@playwright/test');
const { HomePage } = require('../Pages/HomePage');

// هون عم "نمدد" الـ test الأساسي ونضيفله homePage كـ fixture جديد
const test = base.test.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage); // هيك منعطي الـ homePage جاهز لأي test بيستخدمه
  },
});

module.exports = { test, expect: base.expect };