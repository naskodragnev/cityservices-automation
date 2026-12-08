import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  
  test('load home page', async ({ page }) => {
    await page.goto('/login');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle('City Services Portal');
});

  test('login page shows all its fields', async ({ page }) => {
    await page.goto('/login');

    // Expect all login elements to be visible.
    await expect (page.getByTestId('cs-login-email')).toBeVisible();
    await expect (page.getByTestId('cs-login-password')).toBeVisible();
    await expect (page.getByTestId('cs-login-submit')).toBeVisible();
  
});

  test('invalid login shows an error', async ({ page }) => {
    await page.goto('/login');

    // Expect an error to be seen for wrong data input.
    await (page.getByTestId('cs-login-email').getByRole('textbox').fill("john@example.com"));
    await (page.getByTestId('cs-login-password').getByRole('textbox').fill('incorrectpassword'));
    await (page.getByTestId('cs-login-submit').click());
    await expect (page.getByTestId('cs-login-error')).toBeVisible();
});
})

