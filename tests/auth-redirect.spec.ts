import { test, expect } from '@playwright/test';

test('unauthenticated visit redirects to the Keycloak login page', async ({ page }) => {
  await page.goto('/');
  await page.waitForURL(/\/realms\/hibit\/protocol\/openid-connect\/auth/);
  await expect(page.getByLabel('Username or email')).toBeVisible();
});
