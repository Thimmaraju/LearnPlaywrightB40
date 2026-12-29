import { LoginPage } from '../pages/login.page.js';

export async function loginAsAdmin(page) {
  const username = process.env.APP_USERNAME;
  const password = process.env.APP_PASSWORD;

  if (!username || !password) {
    throw new Error('Set APP_USERNAME and APP_PASSWORD to run this test.');
  }

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(username, password);
  return loginPage;
}
