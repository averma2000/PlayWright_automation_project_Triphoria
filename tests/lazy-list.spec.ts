import { test, expect } from '@playwright/test';
import { openChallengeApp } from './helpers';

test.describe('Load and Verify List Items', () => {
  test('should load 15 items with mixed statuses after 3 clicks', async ({ page }) => {
    const app = await openChallengeApp(page);
    await app.getByRole('tab', { name: /Timing Challenges/i }).click();

    const loadMoreButton = app.getByRole('button', { name: 'Load More Items' });

    for (let click = 0; click < 3; click++) {
      await loadMoreButton.click();
      await expect(loadMoreButton).toBeEnabled();
      await expect(loadMoreButton).toHaveText('Load More Items');
      await expect(app.getByRole('listitem')).toHaveCount((click + 1) * 5);
    }

    await expect(app.getByRole('listitem')).toHaveCount(15);
    await expect(app.getByText('Total items: 15')).toBeVisible();
    await expect(app.getByText('active', { exact: true }).first()).toBeVisible();
    await expect(app.getByText('pending', { exact: true }).first()).toBeVisible();
  });
});
