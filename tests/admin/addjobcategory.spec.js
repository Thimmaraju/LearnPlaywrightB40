import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/login.page.js';
import { JobCategoryPage } from '../../pages/admin/job-category.page.js';
import { loginAsAdmin } from '../../utilities/auth.js';
import { createUniqueName, loadTestData } from '../../utilities/test-data.js';

test('Verify admin can add a job category', async ({ page }) => {
  const jobCategoryData = loadTestData('admin/addjobcategory.json');
  const jobCategoryName = createUniqueName(jobCategoryData.namePrefix);
  const jobCategoryPage = new JobCategoryPage(page);

  const loginPage = await loginAsAdmin(page);
  await expect(loginPage.dashboardMarker).toBeVisible();

  await jobCategoryPage.navigateToList();
  await jobCategoryPage.addCategory(jobCategoryName);
  await expect(jobCategoryPage.savedNotification).toBeVisible();
  await jobCategoryPage.openList();
  await expect(jobCategoryPage.category(jobCategoryName)).toBeVisible();
});
