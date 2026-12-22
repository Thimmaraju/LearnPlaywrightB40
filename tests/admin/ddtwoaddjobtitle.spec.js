import { test, expect } from '@playwright/test';

const jobtitle = "Test JOb title"

for(let i=1 ; i<=5; i++){

    test(`Verify user can add job title ${i}`, async ({ page }) => {
    await page.goto('/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('My Actions')).toBeVisible();
    await page.getByRole('link', { name: 'Admin' }).click();
    await page.getByText('Job').click();
    await page.getByRole('menuitem', { name: 'Job Titles' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox').nth(1).fill(jobtitle+i);
    await page.waitForTimeout(3000)
    await page.getByRole('textbox', { name: 'Type description here' }).fill("addjobtitledata jobdescription");
    await page.getByRole('textbox', { name: 'Add note' }).fill(process.env.DLNUMBER);
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList')
  });


}




