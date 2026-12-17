import { test, expect } from "@playwright/test";

import data from "../testdata/demoqadata.json";

test("Verify Text Box form submission", async ({ page }) => {


  await page.goto('https://demoqa.com/text-box');

  await page.getByRole("textbox", { name: "Full Name" }).fill("bhefhb");

  //x = "Raju" // chnaging value is not alalowed 
  await page.getByRole("textbox", { name: "name@example.com" }).fill(data.email);
  await page.getByRole("textbox", { name: "Current Address" }).fill(data.currentaddress);
  await page.locator("#permanentAddress").fill(x);

  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.locator("#name")).toContainText(data.fullname);
  await expect(page.locator("#email")).toContainText(data.email);
  await expect(page.locator("#currentAddress")).toContainText(data.currentaddress);
  await expect(page.locator("#permanentAddress")).toContainText(data.permanentaddress);
});