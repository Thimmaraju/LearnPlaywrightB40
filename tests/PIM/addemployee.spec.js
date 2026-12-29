import { test, expect } from '@playwright/test';

import { loginAsAdmin } from '../../utilities/auth.js';
import { createEmployeeData } from '../../utilities/test-data.js';

test('Verify add employee with basic details', async ({ page }) => {
  await loginAsAdmin(page);

  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'PIM' }).click();

  for (let i = 1; i <= 5; i++) {
    const employee = createEmployeeData();

    await page.getByRole('link', { name: 'Add Employee' }).click();

    await page.getByRole('textbox', { name: 'First Name' }).fill(employee.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(employee.lastName);

    await page.getByRole('button', { name: 'Save' }).click();

  }
  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
});