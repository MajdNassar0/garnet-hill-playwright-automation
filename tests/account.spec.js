const { test, expect } = require('../fixtures/fixtures');

// خزّني بيانات حساب QA موجود بالـ .env، مش بالكود مباشرة
const QA_EMAIL = process.env.QA_EXISTING_EMAIL || '';
const QA_PASSWORD = process.env.QA_EXISTING_PASSWORD || '';

test.describe('Account — Sign In / Sign Up ', () => {
  test.fixme('TC-ACC-01 — Sign up with valid information creates a new account', async ({ account }) => {
    // TODO: نفعّله لما توصلني HTML صفحة/فورم إنشاء الحساب (F12 → نسخ العنصر)
  });
  test('TC-ACC-02 — Login with valid credentials succeeds', async ({ account, page }) => {
    test.skip(!QA_EMAIL || !QA_PASSWORD, 'Set QA_EXISTING_EMAIL / QA_EXISTING_PASSWORD in .env');
    await account.goto();
    await account.login(QA_EMAIL, QA_PASSWORD);
    await expect(page).not.toHaveURL(/UserLogonView/);
  });

  test('TC-ACC-03 — Login with invalid credentials shows an error', async ({ account }) => {
    await account.goto();
    await account.login('invalid-user@example.com', 'WrongPassword123!');

    await expect(account.loginErrorMessage.first()).toBeVisible();
  });

  test('TC-ACC-06 — Sign up with empty fields shows validation errors', async ({ account, page }) => {
  await account.goto();
  await account.signUpLink.click(); 
  await account.signUpContinueButton.click();
  const validationError = page.getByText(/required|please enter/i);
  await expect(validationError.first()).toBeVisible();
});

});