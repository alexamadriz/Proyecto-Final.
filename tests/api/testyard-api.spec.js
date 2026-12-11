import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

const baseUrl = 'https://testyard.onrender.com';
const sandboxId = process.env.TESTYARD_SANDBOX_ID || 'qa-final-project-alexamadriz';
const headers = { 'X-Sandbox': sandboxId };

function newUser() {
  const suffix = randomUUID();
  return {
    name: 'QA Student',
    job: 'Automation Tester',
    email: `qa-${suffix}@example.test`
  };
}

test.describe('TestYard API', () => {
  test('TY-PW-API-01: health endpoint returns 200', async ({ request }) => {
    const response = await request.get(`${baseUrl}/api/health`, { headers });
    expect(response.status()).toBe(200);
  });

  test('TY-PW-API-02: users endpoint returns a paginated list', async ({ request }) => {
    const response = await request.get(`${baseUrl}/api/users?per_page=1`, { headers });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('TY-PW-API-03: create a user and retrieve it in the same sandbox', async ({ request }) => {
    const user = newUser();
    const created = await request.post(`${baseUrl}/api/users`, { headers, data: user });
    expect(created.status()).toBe(201);
    const createdBody = await created.json();
    const userId = createdBody.data?.id;
    expect(userId).toBeTruthy();

    try {
      const fetched = await request.get(`${baseUrl}/api/users/${userId}`, { headers });
      expect(fetched.status()).toBe(200);
      const fetchedBody = await fetched.json();
      expect(fetchedBody.data?.email).toBe(user.email);
    } finally {
      const removed = await request.delete(`${baseUrl}/api/users/${userId}`, { headers });
      expect([204, 404]).toContain(removed.status());
    }
  });

  test('TY-PW-API-04: update a generated user', async ({ request }) => {
    const user = newUser();
    const created = await request.post(`${baseUrl}/api/users`, { headers, data: user });
    expect(created.status()).toBe(201);
    const createdBody = await created.json();
    const userId = createdBody.data?.id;
    expect(userId).toBeTruthy();
    const updatedUser = { ...user, job: 'Senior QA Student' };

    try {
      const updated = await request.put(`${baseUrl}/api/users/${userId}`, {
        headers,
        data: updatedUser
      });
      expect(updated.status()).toBe(200);
      const updatedBody = await updated.json();
      expect(updatedBody.data?.job).toBe(updatedUser.job);
    } finally {
      const removed = await request.delete(`${baseUrl}/api/users/${userId}`, { headers });
      expect([204, 404]).toContain(removed.status());
    }
  });

  test('TY-PW-API-05: user creation rejects a missing required job', async ({ request }) => {
    const response = await request.post(`${baseUrl}/api/users`, {
      headers,
      data: { name: 'Incomplete QA User' }
    });
    expect(response.status()).toBe(400);
  });
});
