const { test, expect } = require('../fixtures/fixtures');

// بيانات شحن تجريبية — مطابقة للحقول الفعلية بفورم الـ Shipping (Screenshot)
const TEST_SHIPPING = {
  email: `qa.automation+${Date.now()}@example.com`,
  firstName: 'QA',
  lastName: 'Automation',
  streetAddress: '123 Test Street',
  zipCode: '03801',
  phone: '6035551234',
};

const TEST_PAYMENT = {
  cardNumber: '4000060000000006',
  expiry: '03/2030',
  cvv: '7373',
};

const PDP_URL = '/weekender-v-neck-short-sleeve-tee/clothing/categories/554319?uniqueId=554319';

test.describe('Checkout Suite', () => {


});