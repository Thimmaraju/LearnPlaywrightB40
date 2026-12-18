

import {test, expect} from "@playwright/test"

test("click on galley iof visible otherwise click on contact us", async ({page}) =>{


    await page.goto('https://the-internet.herokuapp.com/disappearing_elements')

    const galleyvisible = await page.getByRole('link', {name : "Gallery"}).isVisible()

    if(galleyvisible){

        await page.getByRole('link', {name : "Gallery"}).click()
    }
    else{

        await page.locator('//a[@href="/contact-us/"]').click()
    }

})