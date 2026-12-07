import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('City Services Portal');
});

test('login form is visible', async ({ page }) => {
  await page.goto('/login');

  // Expect all login elements to be visible.
  await expect (page.getByTestId('cs-login-email')).toBeVisible();
  await expect (page.getByTestId('cs-login-password')).toBeVisible();
  await expect (page.getByTestId('cs-login-submit')).toBeVisible();
  
});
