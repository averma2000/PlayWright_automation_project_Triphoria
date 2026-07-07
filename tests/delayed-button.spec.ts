import { test, expect } from '@playwright/test';
import { openChallengeApp } from './helpers';

test.describe('Delayed Button Flow', () => {
  test('should complete delayed confirmation flow', async ({ page }) => {
    const app = await openChallengeApp(page);
    await app.getByRole('tab', { name: /Timing Challenges/i }).click();

    await app.getByRole('button', { name: 'Start Process' }).click();

    const confirmButton = app.getByRole('button', { name: 'Confirm Action' });
    await expect(confirmButton).toBeVisible();
    await expect(confirmButton).toBeEnabled();

    await confirmButton.click();

    await expect(app.getByRole('status')).toHaveText(/Action completed successfully/i);
    await expect(app.getByText('Confirmations: 1')).toBeVisible();
  });
});
