import { test, expect } from '@playwright/test';

import { faker } from '@faker-js/faker';
test('Verify add employee with basic details', async ({ page }) => {

  const employeedetails = ["Arun", "Kumar"]


  await page.goto('/web/index.php/auth/login');

  await page.getByRole("textbox", { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);

  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'PIM' }).click();

  for (let i = 1; i <= 5; i++) {

    await page.getByRole('link', { name: 'Add Employee' }).click();

    await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(employeedetails[0]);

    await page.getByRole('textbox', { name: 'Last Name' }).click();
    await page.getByRole('textbox', { name: 'Last Name' }).fill(employeedetails[1]);

    await page.getByRole('button', { name: 'Save' }).click();

  }
  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
});