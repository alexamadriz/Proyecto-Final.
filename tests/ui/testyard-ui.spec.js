import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { TestYardPage } from '../../pages/TestYardPage.js';

test('TY-UI-01: TestYard home page loads', async ({ page }) => {
  const app = new TestYardPage(page);
  await app.gotoHome();
  await expect(page).toHaveTitle(/TestYard/i);
  await expect(page.getByRole('heading', { name: /Free QA practice website for test automation/i })).toBeVisible();
});

test('TY-UI-02: empty form shows required-field validation', async ({ page }) => {
  const app = new TestYardPage(page);
  await app.gotoInputs();
  await app.submitEmptyForm();
  await expect(page.getByText(/Please fix 7 errors and try again/i)).toBeVisible();
  await expect(page.getByText('Please select a country', { exact: true })).toBeVisible();
});

test('TY-UI-03: valid form submission displays the submitted email', async ({ page }) => {
  const app = new TestYardPage(page);
  const email = `qa-${randomUUID()}@example.test`;
  await app.gotoInputs();
  await app.submitValidForm(email);
  await expect(page.getByText(email, { exact: false })).toBeVisible();
});

test('TY-UI-04: native fruit dropdown records the selected option', async ({ page }) => {
  const app = new TestYardPage(page);
  await app.gotoDropdowns();
  await page.getByLabel('Favourite fruit').selectOption({ label: 'Banana' });
  await expect(page.getByText('Selected: banana', { exact: true })).toBeVisible();
});

test('TY-UI-05: hidden dynamic content becomes visible after Start', async ({ page }) => {
  const app = new TestYardPage(page);
  await app.gotoDynamicLoading();
  const greeting = page.getByRole('heading', { name: 'Hello World!', exact: true });
  await expect(greeting).toBeHidden();
  await app.startHiddenElementExample();
  await expect(greeting).toBeVisible();
});
