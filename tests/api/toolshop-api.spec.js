import { expect, test } from '@playwright/test';

const baseUrl = process.env.TOOLSHOP_API_URL || 'https://api.practicesoftwaretesting.com';

function rowsFrom(body) {
  if (Array.isArray(body)) return body;
  if (Array.isArray(body?.data)) return body.data;
  return [];
}

test.describe('Toolshop API', () => {
  test('TS-PW-API-01: products endpoint returns product data', async ({ request }) => {
    const response = await request.get(`${baseUrl}/products?page=1`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(rowsFrom(body).length).toBeGreaterThan(0);
  });

  test('TS-PW-API-02: a listed product can be retrieved by id', async ({ request }) => {
    const listResponse = await request.get(`${baseUrl}/products?page=1`);
    expect(listResponse.status()).toBe(200);
    const listed = rowsFrom(await listResponse.json());
    expect(listed.length).toBeGreaterThan(0);

    const productId = listed[0].id;
    const detailResponse = await request.get(`${baseUrl}/products/${productId}`);
    expect(detailResponse.status()).toBe(200);
    const detail = await detailResponse.json();
    expect((detail.data ?? detail).id).toBe(productId);
  });

  test('TS-PW-API-03: categories and brands are available', async ({ request }) => {
    const categories = await request.get(`${baseUrl}/categories`);
    expect(categories.status()).toBe(200);
    expect(rowsFrom(await categories.json()).length).toBeGreaterThan(0);

    const brands = await request.get(`${baseUrl}/brands`);
    expect(brands.status()).toBe(200);
    expect(rowsFrom(await brands.json()).length).toBeGreaterThan(0);
  });

  test('TS-PW-API-04: product search accepts a query and returns matches', async ({ request }) => {
    const catalogResponse = await request.get(`${baseUrl}/products?page=1`);
    expect(catalogResponse.status()).toBe(200);
    const firstProduct = rowsFrom(await catalogResponse.json())[0];
    expect(firstProduct?.name).toBeTruthy();

    const query = firstProduct.name;
    const response = await request.get(`${baseUrl}/products/search`, {
      params: { q: query }
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const matches = rowsFrom(body);
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.some((product) => product.name.toLowerCase().includes(query.toLowerCase()))).toBe(true);
  });

  test('TS-PW-API-05: demo login succeeds and unknown-account login is rejected', async ({ request }) => {
    const email = process.env.TOOLSHOP_DEMO_EMAIL;
    const password = process.env.TOOLSHOP_DEMO_PASSWORD;
    test.skip(!email || !password, 'Set TOOLSHOP_DEMO_EMAIL and TOOLSHOP_DEMO_PASSWORD locally or as GitHub Actions secrets.');
    const login = await request.post(`${baseUrl}/users/login`, {
      data: { email, password }
    });
    expect(login.status()).toBe(200);
    expect((await login.json()).access_token).toBeTruthy();

    const rejected = await request.post(`${baseUrl}/users/login`, {
      data: { email: 'qa-no-such-user@example.test', password: 'NotARealPassword1!' }
    });
    expect(rejected.status()).toBe(401);
  });
});
