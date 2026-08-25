class Account {
  constructor(page) {
    this.page = page;

    // ---- Login form ----
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.rememberMeCheckbox = page.locator('#rememberMe');
    this.signInButton = page.locator('#signin-form button[type="submit"]');
    this.forgotPasswordLink = page.locator('.c-login__forgot-password a');
    this.showPasswordToggle = page.locator('a[data-analytics-name="toggle_password_text"]');
    this.loginErrorMessage = page.getByText(/email\/password you entered is not correct/i);
    // TC-ACC-06 / TC-ACC-07: رسائل أدق حسب نوع الخطأ (تأكدي من النص الحقيقي أول تشغيل)
    this.invalidPasswordError = page.getByText(/please enter current password/i);
    this.invalidEmailFormatError = page.getByText(/please enter email address in a valid format/i);

    // ---- Sign Up form ----
    this.signUpLink = page.getByRole('button', { name: 'Create an Account' });
    this.signUpEmailInput = page.locator('#logonId');
    this.signUpPasswordInput = page.locator('#logonPassword');
    this.signUpVerifyPasswordInput = page.locator('#logonPasswordVerify');
    this.signUpEmailOptInCheckbox = page.locator('#field-FHRTBSSKWK6Q812OIXUCJ7UIU2V0DGYWDE0K');
    this.signUpContinueButton = page.getByRole('button', { name: 'Continue' });

    // TC-ACC-02: إيميل مسجّل مسبقاً
    this.emailAlreadyExistsError = page.getByText(/already registered|already exists|already have an account/i);
    // TC-ACC-03: باسورد ضعيف — TODO: أكدي النص الحقيقي من الموقع، هاد تخمين معقول بالانجليزي
    this.weakPasswordError = page.getByText(/password must|password requirements|at least \d+ characters/i);
    // TC-ACC-04: حقول فاضية (fallback عام لأي رسالة required)
    this.requiredFieldError = page.getByText(/required|please enter/i);

    // ---- Forgot Password flow ----
    // TODO: هاي التخمينات لسه ما تأكدت — بدنا HTML صفحة Forgot Password الحقيقية
    this.forgotPasswordEmailInput = page.locator('#logonId, #email');
    this.forgotPasswordSubmitButton = page.getByRole('button', { name: /submit|send|continue/i });
    this.resetEmailSentConfirmation = page.getByText(/email has been sent|check your email|reset link/i);

    // ---- Reset Password flow (from emailed link) ----
    // TODO: نفس الشي، بتحتاج HTML صفحة "Set New Password" الحقيقية
    this.newPasswordInput = page.locator('#logonPassword');
    this.confirmNewPasswordInput = page.locator('#logonPasswordVerify');
    this.resetPasswordSubmitButton = page.getByRole('button', { name: /submit|save|continue/i });
    this.passwordUpdatedConfirmation = page.getByText(/password.*updated|password.*changed|success/i);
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

  async openSignUp() {
    await this.signUpLink.click();
  }

  async signUp({ email, password, optIn = false }) {
    await this.signUpEmailInput.fill(email);
    await this.signUpPasswordInput.fill(password);
    await this.signUpVerifyPasswordInput.fill(password);
    if (optIn) {
      await this.signUpEmailOptInCheckbox.check();
    }
    await this.signUpContinueButton.click();
  }

  async requestPasswordReset(email) {
    await this.forgotPasswordLink.click();
    await this.forgotPasswordEmailInput.fill(email);
    await this.forgotPasswordSubmitButton.click();
  }
}

module.exports = { Account };