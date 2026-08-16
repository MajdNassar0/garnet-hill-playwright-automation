class HomePage {
  constructor(page) {
    this.page = page;
 
    this.logo = page.locator('#Layer_2');
    this.searchInput = page.getByPlaceholder('What can we help you find?');
   // this.heroShopDressesButton = page.getByRole('link', { name: 'Shop Dresses' });
  }
 
async goto() {
  const url = process.env.BASE_URL || 'https://certwcs.garnethill.com/';
  await this.page.goto(url);
}
 
  async clickLogo() {
    await this.logo.click();
  }
 
  async search(term) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.page.keyboard.press('Enter');
  }
 

}
 
module.exports = { HomePage };