import { test, expect } from '@playwright/test';


test('Verify total price of the cart', async ({ page }) => {

  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')
   

   //h4[text()='Brocolli - 1 Kg']/../p  // to get the price 

   //h4[text()='Brocolli - 1 Kg']/../div[3]/button // to add to cart 

   const veg1 = 'Apple - 1 Kg'
   const veg2 = "Water Melon - 1 Kg"

   // add the products to cart 

   await page.locator(`//h4[text()='${veg1}']/../div[3]/button`).click()

   await page.locator(`//h4[text()='${veg2}']/../div[3]/button`).click()

   const price1text = await page.locator(`//h4[text()='${veg1}']/../p`).textContent()

   const price1 = Number(price1text)

  const price2text = await page.locator(`//h4[text()='${veg2}']/../p`).textContent()

  const price2 = Number(price2text)

  const totalvaluetext = await page.locator('//table/tbody/tr[2]/td[3]/strong').textContent()

  const totalprice = Number(totalvaluetext)

  expect(price1+price2).toBe(totalprice)



})