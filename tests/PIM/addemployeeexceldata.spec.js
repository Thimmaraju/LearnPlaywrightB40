import { test, expect } from '@playwright/test';
const ExcelJS = require('exceljs');

test('Verify add employee with basic details', async ({ page }) => {

   // Read Excel file
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('./testdata/addemployeedata2.xlsx');

    const worksheet = workbook.getWorksheet(1);

    // Get data from Excel
    const firstname = worksheet.getCell('B1').value;
    const lastname = worksheet.getCell('B2').value;

    console.log('First Name:', firstname);
    console.log('Last Name:', lastname);

  await page.goto('/web/index.php/auth/login');

  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);

  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'PIM' }).click();

  await page.getByRole('link',  { name: 'Add Employee' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill(firstname);

  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastname);

  await page.getByRole('button', { name: 'Save' }).click();
  
  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
});