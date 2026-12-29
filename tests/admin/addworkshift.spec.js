import { test, expect } from '@playwright/test';

import workShiftData from '../../testdata/admin/addworkshift.json';
import { loginAsAdmin } from '../../utilities/auth.js';
import { createUniqueName } from '../../utilities/test-data.js';

test('Verify admin can add a work shift', async ({ page }) => {
  const shiftName = createUniqueName(workShiftData.namePrefix);

  await loginAsAdmin(page);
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
