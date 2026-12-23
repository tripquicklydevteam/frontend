import { test, expect } from '@playwright/test';

test('home page loads and the search opens the packages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'TOP 10 DESTINATIONS' })).toBeVisible();
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/\/packages\?.*to=Goa/);
});

// Answers of the customer API: no real SMS is sent and no account is made
async function mockLogin(page) {
  const sms = { otpRequired: true, codeLength: 6, resendIn: 60 };
  const customer = { phone: '+91 98765 43210', firstName: 'Ravi' };
  const answers = {
    'login/otp': sms,
    register: sms,
    'login/verify': { accessToken: 'a', refreshToken: 'r', customer },
    'me/get': customer,
    logout: { ok: true },
  };
  await page.route('**/api/v1/customer/**', (route) =>
    route.fulfill({
      json: { data: answers[route.request().url().split('/customer/')[1]] },
    }),
  );
}

test('account pages ask for a login and open after it', async ({ page }) => {
  await mockLogin(page);
  await page.goto('/my-account/trips');
  await page.getByPlaceholder('10-digit mobile number').last().fill('9876543210');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('OTP digit 1 of 6').fill('123456');
  await page.getByRole('button', { name: 'Verify & Continue' }).click();
  await expect(page.getByRole('heading', { name: 'My Trips' })).toBeVisible();
});
