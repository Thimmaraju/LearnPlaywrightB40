
import {test,expect} from "@playwright/test"

import { faker } from '@faker-js/faker';

test('Verify admin can add Paygrades', async ({page}) =>{

  // Launching url 
   await page.goto("/web/index.php/auth/login")

   // to enter username 
   await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME)

   //To enter password 

   await page.getByPlaceholder('Password').fill(process.env.APP_PASSWORD)

   // click on login button 

   await page.getByRole('button', { name: 'Login' }).click()

   // click on admin 
   await page.getByRole('link', { name: 'Admin' }).click()

   // click on job 

   await page.locator('(//span[@class="oxd-topbar-body-nav-tab-item"])[2]').click()

   // click on paygrades

   await page.locator("//a[text()='Pay Grades']").click()
 
   //click on add button 

   await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]').click();

   // enter paygrade

   await page.locator('(//input[@class="oxd-input oxd-input--active"])[2]').fill(faker.string.alpha(10))

   // save button 

   await page.locator('//button[@type="submit"]').click()

   // verify user is on edit paygrade 

   await expect(page.locator("//h6[text()='Edit Pay Grade']")).toBeVisible()


})



