import { test, expect } from '@playwright/test';

test('home page loads and the search opens the packages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'TOP 10 DESTINATIONS' })).toBeVisible();
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/\/packages\?.*to=Goa/);
});

test('account pages ask for a login and open after it', async ({ page }) => {
  await page.goto('/my-account/trips');
  await page.getByPlaceholder('10-digit mobile number').last().fill('9876543210');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('OTP digit 1 of 4').fill('1234');
  await page.getByRole('button', { name: 'Verify & Continue' }).click();
  await expect(page.getByRole('heading', { name: 'My Trips' })).toBeVisible();
});
