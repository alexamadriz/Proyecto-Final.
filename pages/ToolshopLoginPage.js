import { navigateToolshop } from './toolshopNavigation.js';

export class ToolshopLoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await navigateToolshop(this.page, '/auth/login');
  }

  async login(email, password) {
    await this.page.getByLabel('Email address').fill(email);
    await this.page.locator('input[data-test="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }
}
