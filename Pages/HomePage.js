class HomePage {
  constructor(page) {
    this.page = page;
 
    this.logo = page.getByRole('button', { name: 'Garnet hill logo' });
    this.searchInput = page.getByPlaceholder('What can we help you find?');
    this.heroShopDressesLink = page.getByRole('link', { name: /ease comes naturally/i });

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