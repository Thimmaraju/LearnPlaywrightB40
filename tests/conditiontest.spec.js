import { test, expect } from "@playwright/test";

test('Emter full name based on radio ', async ({ page }) => {

    await page.goto('https://register.rediff.com/register/register.php?FormName=user_details')

   
    const fameleradiobuttonstatus = await page.locator('//input[@value="f"]').isChecked() //false 

    console.log(fameleradiobuttonstatus)

    if(!fameleradiobuttonstatus){

        await page.getByPlaceholder('Enter your full name').fill("Raju G")
    }
    else{

         await page.getByPlaceholder('Enter your full name').fill("Harsha Khuman")
    }



})