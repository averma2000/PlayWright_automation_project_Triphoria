import { test, expect } from '@playwright/test';
import { openChallengeApp } from './helpers';

test.describe('Conditional Login Flow', () => {
  test('should show correct panels for admin and standard users', async ({ page }) => {
    const app = await openChallengeApp(page);
    await app.getByRole('tab', { name: /Flaky Selectors/i }).click();

    await app.getByRole('button', { name: 'Admin User' }).click();
    await expect(app.getByText('Loading dashboard...')).toBeVisible();
    await expect(app.getByRole('region', { name: 'Admin Panel' })).toBeVisible();
    await expect(app.getByRole('region', { name: 'Standard Panel' })).toBeHidden();

    await app.getByRole('button', { name: 'Logout' }).click();
    await expect(app.getByRole('button', { name: 'Admin User' })).toBeVisible();

    await app.getByRole('button', { name: 'Standard User' }).click();
    await expect(app.getByText('Loading dashboard...')).toBeVisible();
    await expect(app.getByRole('region', { name: 'Standard Panel' })).toBeVisible();
    await expect(app.getByRole('region', { name: 'Admin Panel' })).toBeHidden();
  });
});
