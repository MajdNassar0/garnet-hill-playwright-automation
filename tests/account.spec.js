const { test, expect } = require('../fixtures/fixtures');

const QA_EMAIL = process.env.QA_EXISTING_EMAIL || '';
const QA_PASSWORD = process.env.QA_EXISTING_PASSWORD || '';

function uniqueEmail() {
  return `qa.autotest+${Date.now()}@example.com`;
}

test.describe('Account — Sign Up', () => {


  test('TC-ACC-04 — Sign up with empty fields shows validation errors', async ({ account }) => {
    await account.goto();
    await account.openSignUp();
    await account.signUpContinueButton.click();

    await expect(account.requiredFieldError.first()).toBeVisible();
  });
});

test.describe('Account — Sign In', () => {
  test('TC-ACC-05 — Login with valid credentials succeeds', async ({ account, page }) => {
    test.skip(!QA_EMAIL || !QA_PASSWORD, 'Set QA_EXISTING_EMAIL / QA_EXISTING_PASSWORD in .env');
    await account.goto();
    await account.login(QA_EMAIL, QA_PASSWORD);
    await expect(page).not.toHaveURL(/UserLogonView/);
  });

  test('TC-ACC-06 — Login with wrong password shows an error', async ({ account }) => {
    test.skip(!QA_EMAIL, 'Set QA_EXISTING_EMAIL in .env');
    await account.goto();
    await account.login(QA_EMAIL, 'WrongPassword123!');

    await expect(account.loginErrorMessage.first()).toBeVisible();
  });

  test('TC-ACC-07 — Login with non-existent email shows an error', async ({ account }) => {
    await account.goto();
    await account.login('invalid-user@example.com', 'WrongPassword123!');

    await expect(account.loginErrorMessage.first()).toBeVisible();
  });
});

test.describe('Account — Forgot / Reset Password', () => {
  test.fixme('TC-ACC-08 — Forgot Password sends a reset email', async ({ account }) => {
    test.skip(!QA_EMAIL, 'Set QA_EXISTING_EMAIL in .env');
    await account.goto();
    await account.requestPasswordReset(QA_EMAIL);
    await expect(account.resetEmailSentConfirmation.first()).toBeVisible();
  });

  test.fixme('TC-ACC-09 — Password reset link allows setting a new password', async ({ page, account }) => {
    
  });

  test.fixme('TC-ACC-10 — Login with old password fails after reset', async ({ account }) => {
    test.skip(!QA_EMAIL || !QA_PASSWORD, 'Set QA_EXISTING_EMAIL / QA_EXISTING_PASSWORD in .env');
    await account.goto();
    await account.login(QA_EMAIL, QA_PASSWORD); 
    await expect(account.loginErrorMessage.first()).toBeVisible();
  });
});