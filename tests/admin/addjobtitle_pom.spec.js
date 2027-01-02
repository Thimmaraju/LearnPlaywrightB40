
import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { JobTitlePage } from '../../pages/JobTitlePage.js';

import addjobtitledata from '../../testdata/admin/addjobtitle.json';

import { faker } from '@faker-js/faker';

test('Verify user can add job title', async ({ page }) => {

    // Create page class objects
    const loginPage = new LoginPage(page);
    const jobTitlePage = new JobTitlePage(page);

    // Login
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        process.env.APP_USERNAME,
        process.env.APP_PASSWORD
    );

    await loginPage.verifyLoginSuccess();

    // Navigate to Job Titles
    await jobTitlePage.navigateToJobTitles();

    // Add Job Title
    await jobTitlePage.clickAddJobTitle();

    const jobTitle = faker.person.jobTitle();

    await jobTitlePage.enterJobTitleDetails(
        jobTitle,
        addjobtitledata.jobdescription,
        process.env.DLNUMBER
    );

    // Save
    await jobTitlePage.saveJobTitle();

    // Validation
    await jobTitlePage.verifyJobTitleSaved();

});
