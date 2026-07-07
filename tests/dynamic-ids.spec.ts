import { test, expect } from '@playwright/test';
import { openChallengeApp } from './helpers';

test.describe('Dynamic ID Handling', () => {
  test('should select Beta regardless of regenerated IDs', async ({ page }) => {
    const app = await openChallengeApp(page);
    await app.getByRole('tab', { name: /Flaky Selectors/i }).click();

    for (let attempt = 0; attempt < 3; attempt++) {
      await app.getByRole('button', { name: 'Regenerate All IDs' }).click();

      const betaItem = app.getByRole('listitem').filter({ hasText: 'Beta' });
      await expect(betaItem).toBeVisible();
      await betaItem.click();

      await expect(app.getByText('Beta is selected')).toBeVisible();
      await expect(betaItem).toHaveClass(/selected/);
    }
  });
});
