import { expect, test } from '@playwright/test';
import { ToolshopHomePage } from '../../pages/ToolshopHomePage.js';
import { ToolshopLoginPage } from '../../pages/ToolshopLoginPage.js';

test('TS-UI-01: Toolshop home page displays the catalog', async ({ page }) => {
  const home = new ToolshopHomePage(page);
  await home.goto();
  await expect(page.getByRole('heading', { name: /Practice Software Testing - Toolshop/i })).toBeVisible();
  await expect(page.locator('a[href^="/product/"]').first()).toBeVisible({ timeout: 30_000 });
});

test('TS-UI-02: searching for Hammer shows matching products', async ({ page }) => {
  const home = new ToolshopHomePage(page);
  await home.goto();
  await home.searchProduct('Hammer');
  await expect(page.getByText(/Searched for:\s*Hammer/i)).toBeVisible();
  await expect(page.getByRole('link', { name: /Hammer/i }).first()).toBeVisible();
});

test('TS-UI-03: category filter can be selected', async ({ page }) => {
  const home = new ToolshopHomePage(page);
  await home.goto();
  await home.filterByCategory('Hand Tools');
  await expect(page.getByRole('checkbox', { name: 'Hand Tools', exact: true })).toBeChecked();
  await expect(page.locator('a[href^="/product/"]').first()).toBeVisible();
});

test('TS-UI-04: demo customer can log in', async ({ page }) => {
  const loginPage = new ToolshopLoginPage(page);
  const email = process.env.TOOLSHOP_DEMO_EMAIL;
  const password = process.env.TOOLSHOP_DEMO_PASSWORD;
  test.skip(!email || !password, 'Set TOOLSHOP_DEMO_EMAIL and TOOLSHOP_DEMO_PASSWORD locally or as GitHub Actions secrets.');
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page.getByRole('heading', { name: 'My account', exact: true })).toBeVisible({ timeout: 15_000 });
});

test('TS-UI-05: unknown demo account receives a login error', async ({ page }) => {
  const loginPage = new ToolshopLoginPage(page);
  await loginPage.goto();
  await loginPage.login('qa-no-such-user@example.test', 'NotARealPassword1!');
  await expect(page.getByText(/invalid|incorrect|unauthorized|try again/i).first()).toBeVisible({ timeout: 15_000 });
});
