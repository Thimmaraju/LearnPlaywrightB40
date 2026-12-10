export class JobCategoryPage {
  constructor(page) {
    this.page = page;
    this.adminLink = page.getByRole('link', { name: 'Admin' });
    this.jobMenu = page.getByText('Job', { exact: true });
    this.jobCategoriesMenuItem = page.getByRole('menuitem', { name: 'Job Categories' });
    this.addButton = page.getByRole('button', { name: /Add/ });
    this.categoryNameInput = page.locator('form').getByRole('textbox');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.savedNotification = page.getByText('Successfully Saved');
  }

  async navigateToList() {
    await this.adminLink.click();
    await this.jobMenu.click();
    await this.jobCategoriesMenuItem.click();
  }

  async addCategory(name) {
    await this.addButton.click();
    await this.categoryNameInput.fill(name);
    await this.saveButton.click();
  }

  async openList() {
    await this.page.goto('/web/index.php/admin/jobCategory');
  }

  category(name) {
    return this.page.getByText(name, { exact: true });
  }
}
