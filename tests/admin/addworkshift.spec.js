import { test, expect } from '@playwright/test';

import workShiftData from '../../testdata/admin/addworkshift.json';

test('Verify admin can add a work shift', async ({ page }) => {
  const username = process.env.APP_USERNAME;
  const password = process.env.APP_PASSWORD;
  if (!username || !password) {
    throw new Error('Set APP_USERNAME and APP_PASSWORD to run this test.');
  }

  const shiftName = `${workShiftData.namePrefix} ${Date.now()}`;

  await page.goto('/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('My Actions')).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Work Shifts' }).click();
  await page.getByRole('button', { name: /Add/ }).click();

  await page.locator('form').getByRole('textbox').first().fill(shiftName);
  const timeFields = page.getByRole('textbox', { name: 'hh:mm' });
  await timeFields.nth(0).fill(workShiftData.from);
  await timeFields.nth(1).fill(workShiftData.to);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Successfully Saved')).toBeVisible();

  await page.goto('/web/index.php/admin/workShift');
  const shiftRow = page.getByRole('row').filter({ hasText: shiftName });
  await expect(shiftRow).toContainText(workShiftData.from);
  await expect(shiftRow).toContainText(workShiftData.to);
  await expect(shiftRow).toContainText(workShiftData.durationPerDay);
});
