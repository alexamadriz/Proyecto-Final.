export class TestYardPage {
  constructor(page) {
    this.page = page;
  }

  async gotoHome() {
    await this.page.goto('https://testyard.onrender.com/');
  }

  async gotoInputs() {
    await this.page.goto('https://testyard.onrender.com/practice/inputs');
  }

  async gotoDropdowns() {
    await this.page.goto('https://testyard.onrender.com/practice/dropdowns');
  }

  async gotoDynamicLoading() {
    await this.page.goto('https://testyard.onrender.com/practice/dynamic-loading');
  }

  async submitEmptyForm() {
    await this.page.getByRole('button', { name: 'Submit', exact: true }).click();
  }

  async submitValidForm(email) {
    await this.page.getByLabel(/First name/i).fill('QA');
    await this.page.getByLabel(/Last name/i).fill('Student');
    await this.page.getByLabel(/^Email/i).fill(email);
    await this.page.getByLabel(/^Phone/i).fill('1234567890');
    await this.page.getByPlaceholder('min 8 characters').fill('PracticePass1!');
    await this.page.getByLabel(/^Age/i).fill('30');
    await this.page.getByRole('radio', { name: 'Other' }).check();
    await this.page.getByLabel(/^Country/i).selectOption({ label: 'Canada' });
    await this.page.getByRole('button', { name: 'Submit', exact: true }).click();
  }

  async startHiddenElementExample() {
    await this.page.getByRole('button', { name: 'Start', exact: true }).first().click();
  }
}
