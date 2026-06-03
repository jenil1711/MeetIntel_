import { test, expect } from '@playwright/test';

test('sign-in page is reachable', async ({ page }) => {
  await page.goto('/sign-in');
  await expect(page).toHaveURL(/sign-in/);
});

test('deepgram token requires authentication', async ({ request }) => {
  const res = await request.get('/api/deepgram-token');
  expect(res.status()).toBe(401);
});

test('meetings API requires authentication', async ({ request }) => {
  const res = await request.get('/api/meetings');
  expect(res.status()).toBe(401);
});

test('health endpoint returns ok', async ({ request }) => {
  const res = await request.get('/api/health');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.status).toBe('ok');
  expect(body.service).toBe('meetintel');
});
