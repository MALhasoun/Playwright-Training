import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com');
    });
    test('Scenario 1 - Verify page elements', async ({ page }) => {

  await expect(
    page.getByPlaceholder('Username')
  ).toBeVisible();

  await expect(
    page.getByPlaceholder('Password')
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Login' })
  ).toBeVisible();

  await expect(
    page.getByText('Swag Labs')
  ).toBeVisible();

});

test('Scenario 2 - Invalid Login', async ({ page }) => {

  
  await page.getByPlaceholder('Username').fill('standard_user');

  
  await page.getByPlaceholder('Password').fill('wrong_password');


  await page.getByRole('button', { name: 'Login' }).click();

  
  const errorMessage = page.getByText(
    'Epic sadface: Username and password do not match any user in this service'
  );

  
  await expect(errorMessage).toBeVisible();

  
  await expect(errorMessage).toContainText(
    'Username and password do not match any user in this service'
  );

});
test('Scenario 3 - Verify Empty Fields', async ({ page }) => {

  await expect(
    page.getByPlaceholder('Username')
  ).toBeEmpty();

  await expect(
    page.getByPlaceholder('Password')
  ).toBeEmpty();

});

});  