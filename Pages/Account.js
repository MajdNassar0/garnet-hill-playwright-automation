class Account {
  constructor(page) {
    this.page = page;

    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.rememberMeCheckbox = page.locator('#rememberMe');
    this.signInButton = page.locator('#signin-form button[type="submit"]');
    this.forgotPasswordLink = page.locator('.c-login__forgot-password a');
    this.showPasswordToggle = page.locator('a[data-analytics-name="toggle_password_text"]');
    this.loginErrorMessage = page.getByText(/email\/password you entered is not correct/i);
    this.signUpLink = page.getByRole('button', { name: 'Create an Account' });
     this.signUpEmailInput = page.locator('#logonId');
    this.signUpVerifyEmailInput = page.locator('#verifyLogonId');
    this.signUpPasswordInput = page.locator('#logonPassword');
    this.signUpVerifyPasswordInput = page.locator('#logonPasswordVerify');
    this.signUpEmailOptInCheckbox = page.locator('#field-FHRTBSSKWK6Q812OIXUCJ7UIU2V0DGYWDE0K');
    this.signUpContinueButton = page.getByRole('button', { name: 'Continue' });
  }

 async goto() {
  const base = process.env.BASE_URL || 'https://certwcs.garnethill.com/';
  const baseUrl = new URL(base);

  const targetUrl = new URL('/UserLogonView', baseUrl.origin);
  targetUrl.search = baseUrl.search; // نحافظ على ?aka_bypass=...

  await this.page.goto(targetUrl.toString());
  await this.emailInput.waitFor({ state: 'visible' });
}

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}

module.exports = { Account };