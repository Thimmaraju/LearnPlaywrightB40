
import { expect } from '@playwright/test';

export class JobTitlePage {

    constructor(page) {
        this.page = page;

        // Navigation locators
        this.adminMenu = page.getByRole('link', { name: 'Admin' });
        this.jobMenu = page.getByText('Job');
        this.jobTitlesMenu = page.getByRole('menuitem', { name: 'Job Titles' });

        // Job title locators
        this.addButton = page.getByRole('button', { name: ' Add' });
        this.jobTitleInput = page.getByRole('textbox').nth(1);
        this.descriptionInput = page.getByRole('textbox', { name: 'Type description here' });
        this.noteInput = page.getByRole('textbox', { name: 'Add note' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async navigateToJobTitles() {
        await this.adminMenu.click();
        await this.jobMenu.click();
        await this.jobTitlesMenu.click();
    }

    async clickAddJobTitle() {
        await this.addButton.click();
    }

    async enterJobTitleDetails(jobTitle, description, note) {
        await this.jobTitleInput.fill(jobTitle);
        await this.descriptionInput.fill(description);
        await this.noteInput.fill(note);
    }

    async saveJobTitle() {
        await this.saveButton.click();
    }

    async verifyJobTitleSaved() {
        await expect(this.page).toHaveURL(/\/admin\/viewJobTitleList$/);
    }
}
