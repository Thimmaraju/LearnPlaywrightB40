import { test, expect } from '@playwright/test';

import logindata from "../testdata/login.json"


test('Login with valid credentials', async ({ page }) => {

  let username = "Admin"
  let password = "admin123"


  // Launch the URL 
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Entering Username 
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(username);

  // Entering password 
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(password);

  // click on the login button 
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify time at work is visible and dashboard is visible 
  await expect(page.getByText('Time at Work')).toBeVisible({ timeout: 40000 });
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
});

// test('Login with Valid username and invalid password', async ({ page }) => {

//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');


//   await page.getByRole('textbox', { name: 'Username' }).fill(username);

//   // Enter invalid password
//   await page.getByRole('textbox', { name: 'Password' }).fill(logindata.wrongpassword);

//   // Click Login
//   await page.getByRole('button', { name: 'Login' }).click();

//   // Verify error message
//   await expect(page.getByText('Invalid credentials')).toBeVisible();
// });

// test('Login with InValid username and valid password', async ({ page }) => {

//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill(logindata.wrongusername);

//   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill(logindata.password);

//   await page.getByRole('button', { name: 'Login' }).click();

//   await expect(page.getByText('Invalid credentials')).toBeVisible();
// });


// test('Login with inValid username and invalid password', async ({ page }) => {

//   const creds = {

//        invalidusername : "raju1234",
//        invalidpassword : "kehbgtfi"
//   }

//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill(creds.invalidusername);

//   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill(creds.invalidpassword);

//   await page.getByRole('button', { name: 'Login' }).click();

//   await expect(page.getByText('Invalid credentials Raju')).toBeVisible();
// });


// test('get started link', async ({ page }) => {



// })


const creds = {

  set1: { username: "Admin", password: "erhjbgfeur" },
  set2: { username: "hfhgu", password: "admin123" },
  set3: { username: "Admkergierin", password: "erhjbgfeur" },

}


for (let data in creds) {

  test(`Login with invalid creds - ${data}`, async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill(creds[data].username);

    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(creds[data].password);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });

}