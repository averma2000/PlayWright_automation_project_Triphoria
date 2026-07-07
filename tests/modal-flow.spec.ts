import { test, expect } from '@playwright/test';
import { openChallengeApp } from './helpers';

test.describe('Modal Confirmation Flow', () => {
  test('should complete nested modal flow and show confirmed result', async ({ page }) => {
    const app = await openChallengeApp(page);
    await app.getByRole('tab', { name: /Responsive/i }).click();

    await app.getByRole('button', { name: 'Open Modal' }).click();

    const mainModal = app.getByRole('dialog', { name: 'Confirmation Modal' });
    await expect(mainModal).toBeVisible();

    await mainModal.getByRole('button', { name: 'Show Details' }).click();

    const nestedModal = app.getByRole('dialog', { name: 'Details Modal' });
    await expect(nestedModal).toBeVisible();

    await nestedModal.getByRole('button', { name: 'Confirm' }).click();

    await expect(mainModal).toBeHidden();
    await expect(nestedModal).toBeHidden();
    await expect(app.getByText('Result: confirmed')).toBeVisible();
  });
});
