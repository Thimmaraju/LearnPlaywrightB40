

import { test, expect } from '@playwright/test';


test('Add 2 products to cart and print sum of prices ', async ({ page }) => {

    await page.goto('https://www.flipkart.com/')

    await page.locator('//span[@class="b3wTlE"]').click()

    await page.locator('//input[@title="Search for Products, Brands and More"]').first().fill("iphones")

    // keybaord press
    
    await page.keyboard.press('Enter')


    const price1text = await page.locator('//div[@class="hZ3P6w DeU9vF"]').first().textContent() 

    console.log(price1text)

    const price2text = await page.locator('//div[@class="hZ3P6w DeU9vF"]').nth(1).textContent() 

    console.log(price2text)

   // console.log(price1text+ price2text)

  const price1 = Number(price1text.replace("₹", "").replace(",", ""))
   const price2 = Number(price2text.replace("₹", "").replace(",", ""))

console.log(price1+price2)
})