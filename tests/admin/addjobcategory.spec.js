import { test, expect } from '@playwright/test';

import jobCategoryData from '../../testdata/admin/addjobcategory.json';
import { LoginPage } from '../../pages/login.page.js';
import { JobCategoryPage } from '../../pages/admin/job-category.page.js';

test('Verify admin can add a job category', async ({ page }) => {
  const username = process.env.APP_USERNAME;
  const password = process.env.APP_PASSWORD;
  if (!username || !password) {
    throw new Error('Set APP_USERNAME and APP_PASSWORD to run this test.');
  }

  const jobCategoryName = `${jobCategoryData.namePrefix} ${Date.now()}`;

  const loginPage = new LoginPage(page);
  const jobCategoryPage = new JobCategoryPage(page);

  await loginPage.open();
  await loginPage.login(username, password);
  await expect(loginPage.dashboardMarker).toBeVisible();

  await jobCategoryPage.navigateToList();
  await jobCategoryPage.addCategory(jobCategoryName);
  await expect(jobCategoryPage.savedNotification).toBeVisible();
  await jobCategoryPage.openList();
  await expect(jobCategoryPage.category(jobCategoryName)).toBeVisible();
});
