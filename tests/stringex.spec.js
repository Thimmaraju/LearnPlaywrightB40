import { test, expect } from '@playwright/test';


test('Extarct text from webpage and use it for other elements ', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    // .textContent()

    const usernametext = await page.locator('(//p[@class="oxd-text oxd-text--p"])[1]').textContent()

    const passwordtext = await page.locator('(//p[@class="oxd-text oxd-text--p"])[2]').textContent()
  
    const username = usernametext.split(" ")[2]
    const password = passwordtext.split(" ")[2]

    await page.getByRole('textbox', { name: 'Username' }).fill(username);

      await page.getByRole('textbox', { name: 'Password' }).fill(password);

      // click on the login button 
      await page.getByRole('button', { name: 'Login' }).click();
})