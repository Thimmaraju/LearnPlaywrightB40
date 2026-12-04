import {test, expect} from "@playwright/test"

import data from "../testdata/demoqadata.json"

test("Verify filling form", async ({page}) =>{

    await page.goto("https://demoqa.com/text-box")

    await page.locator('//input[@placeholder="Full Name"]').fill(data.fullname)
    await page.locator('//input[@id="userEmail"]').fill(data.email)
    await page.locator('//textarea[@id="currentAddress"]').fill(data.currentaddress)
    await page.locator('//textarea[@id="permanentAddress"]').fill(data.permanentaddress)
    await page.locator('//button[@id="submit"]').click()

    await expect(page.locator('//p[@id="name"]')).toContainText("Divith")
    await expect(page.locator('//p[@id="email"]')).toContainText(data.email)
    await expect(page.locator('//p[@id="currentAddress"]')).toContainText(data.currentaddress)
    await expect(page.locator('//p[@id="permanentAddress"]')).toContainText(data.permanentaddress)



})