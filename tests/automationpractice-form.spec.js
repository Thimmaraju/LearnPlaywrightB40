import { test, expect } from '@playwright/test';
import formData from '../testdata/automationpractice/form.json';

test('Fill the Automation Testing Practice data entry form', async ({ page }) => {
  await page.goto(formData.url);

  await page.getByPlaceholder('Enter Name').fill(formData.name);
  await page.getByPlaceholder('Enter EMail').fill(formData.email);
  await page.getByPlaceholder('Enter Phone').fill(formData.phone);
  await page.getByLabel('Address:').fill(formData.address);

  await page.getByLabel(formData.gender).check();
  for (const day of formData.days) {
    await page.getByLabel(day).check();
  }

  await page.getByLabel('Country:').selectOption({ label: formData.country });
  await page.getByLabel('Colors:').selectOption({ label: formData.color });
  await page.getByLabel('Sorted List:').selectOption({ label: formData.sortedList });

  await page.locator('#datepicker').fill(formData.datePicker1);

  await page.locator('#txtDate').click();
  await page.getByLabel('Select month').selectOption({ label: formData.datePicker2.month });
  await page.getByLabel('Select year').selectOption({ label: formData.datePicker2.year });
  await page.getByRole('link', { name: formData.datePicker2.day, exact: true }).click();

  await page.getByPlaceholder('Start Date').fill(formData.dateRange.start);
  await page.getByPlaceholder('End Date').fill(formData.dateRange.end);

  await expect(page.getByPlaceholder('Enter Name')).toHaveValue(formData.name);
  await expect(page.getByPlaceholder('Enter EMail')).toHaveValue(formData.email);
  await expect(page.getByPlaceholder('Enter Phone')).toHaveValue(formData.phone);
  await expect(page.getByLabel('Address:')).toHaveValue(formData.address);
  await expect(page.getByLabel(formData.gender)).toBeChecked();
  for (const day of formData.days) {
    await expect(page.getByLabel(day)).toBeChecked();
  }
  await expect(page.getByLabel('Country:')).toHaveValue(formData.country);
  await expect(page.locator('#datepicker')).toHaveValue(formData.datePicker1);
  await expect(page.locator('#txtDate')).toHaveValue(formData.datePicker2.value);
  await expect(page.getByPlaceholder('Start Date')).toHaveValue(formData.dateRange.start);
  await expect(page.getByPlaceholder('End Date')).toHaveValue(formData.dateRange.end);
});
