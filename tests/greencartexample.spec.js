
import {test, expect} from "@playwright/test"

test("Get all vegitable names to array", async ({page}) =>{

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')

    const vegitablenames = await page.locator('//h4[@class="product-name"]').allTextContents()

    //console.log(vegitablenames)

    for(let veg of vegitablenames){

        console.log(veg)
    }
  

})

