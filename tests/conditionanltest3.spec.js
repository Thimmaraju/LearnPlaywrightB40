import { test, expect } from "@playwright/test"

test("Open a App based on envrionment varibales", async ({ page }) => {

    const envt = process.env.ENVIRONMENT

    switch (envt) {
        case "dev": {

            await page.goto("https://register.rediff.com/register/register.php?FormName=user_details")
        }

            break;

        case "qa": {

            await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        }

            break;

        case "preprod": {

            await page.goto("https://the-internet.herokuapp.com/disappearing_elements")
        }

            break;


    }


})