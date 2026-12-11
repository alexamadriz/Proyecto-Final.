import { navigateToolshop } from './toolshopNavigation.js';

export class ToolshopHomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByLabel('Search', { exact: true });
  }

  async goto() {
    await navigateToolshop(this.page, '/');
  }

  async searchProduct(query) {
    await this.searchInput.fill(query);
    await this.page.getByRole('button', { name: 'Search', exact: true }).click();
  }

  async filterByCategory(category) {
    await this.page.getByRole('checkbox', { name: category, exact: true }).check();
  }
}
