class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.returningCustomerHeading = page.getByRole('heading', { name: 'Returning Customer' });
    this.guestCheckoutHeading = page.getByRole('heading', { name: 'Guest Checkout' });

    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.showPasswordToggle = page.getByText('Show', { exact: true });
    this.rememberMeCheckbox = page.getByRole('checkbox', { name: /remember me on this device/i });
    this.signInToCheckoutButton = page.getByRole('button', { name: 'Sign In To Checkout' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot Your Password?' });

    this.continueAsGuestButton = page.getByRole('button', { name: 'Continue As Guest' });


   
    this.shippingSectionHeading = page.getByRole('heading', { name: '1. Shipping' });

    
    this.firstNameInput = page.getByPlaceholder('First Name*');
    this.lastNameInput = page.getByPlaceholder('Last Name*');
    this.streetAddressInput = page.getByPlaceholder('Street Address*');
    this.moreFieldsLink = page.getByText('+ More fields');
    this.addressLine2Input = page.getByPlaceholder(/apt|suite|address line 2/i);
    this.cityInput = page.getByPlaceholder('City*');
    this.stateSelect = page.getByLabel(/state/i);
    this.zipCodeInput = page.getByPlaceholder('ZIP Code*');
    this.phoneInput = page.getByPlaceholder('Phone*');
    this.phoneInfoIcon = page.locator('button[aria-label*="phone" i], [class*="phone"] [class*="info"]');

    this.useAddressForBillingCheckbox = page.getByText('Use this address for billing').locator('..').locator('input[type="checkbox"]');
    this.smsSignupCheckbox = page.getByText('Sign up for Garnet Hill text messages').locator('..').locator('input[type="checkbox"]');
    this.continueToDeliveryButton = page.getByRole('button', { name: 'Continue To Delivery Method' });

   

 
}
}

module.exports = { CheckoutPage };