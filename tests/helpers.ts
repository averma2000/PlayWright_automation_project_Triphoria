import type { Page } from '@playwright/test';

export const ARTIFACT_URL =
  'https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9';

/** Local app mirrors the artifact UI (use while Cloudflare blocks automation). */
export const LOCAL_URL = 'http://localhost:3000';

export async function openChallengeApp(page: Page): Promise<Page> {
  await page.goto('/');
  return page;
}
