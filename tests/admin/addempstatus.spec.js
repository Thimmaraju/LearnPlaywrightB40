import { test, expect } from '@playwright/test';

import { faker } from '@faker-js/faker';

for (let i = 1; i <= 5; i++) {

  test(`Verify Add emp Status - ${i}`, async ({ page, browserName }) => {


    //Launching URl 
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //fill username 
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

    //fill the password 
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

    //click on login button 
    await page.getByRole('button', { name: 'Login' }).click();

    // click on Admin
    await page.getByRole('link', { name: 'Admin' }).click();
    // click on job 
    await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
    //Click on emp status 
    await page.getByRole('menuitem', { name: 'Employment Status' }).click();
    // click on add button 
    await page.getByRole('button', { name: ' Add' }).click();

    // enter employment status 
    await page.locator('form').getByRole('textbox').click();
    await page.locator('form').getByRole('textbox').fill(faker.person.jobType());
    //click on save button 
    await page.getByRole('button', { name: 'Save' }).click();


  });
}