
import {test, expect} from "@playwright/test"

test("Verify menu items are 12 and visible", async ({page}) =>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill("Admin");
    await page.getByRole('textbox', { name: 'Password' }).fill("admin123");
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState()

    await page.waitForTimeout(5000)
    const menus = await page.locator('//span[@class="oxd-text oxd-text--span oxd-main-menu-item--name"]').allTextContents()

    console.log(menus)
    await expect(menus.length).toBe(12)

    for(let menu of menus){

          await expect(page.getByText(menu).first()).toBeVisible()
    }

 


})