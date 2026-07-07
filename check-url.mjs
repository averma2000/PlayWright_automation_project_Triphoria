const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await page.waitForTimeout(8000);

  const frames = page.frames();
  console.log('Frames:', frames.map((f) => f.url().slice(0, 80)));

  for (const frame of frames) {
    const count = await frame.getByRole('button', { name: 'Start Process' }).count().catch(() => 0);
    if (count) {
      console.log('Found Start Process in frame:', frame.url().slice(0, 100));
    }
  }

  const mainCount = await page.getByRole('button', { name: 'Start Process' }).count();
  console.log('Start Process on main page:', mainCount);
  console.log('Body snippet:', (await page.locator('body').innerText()).slice(0, 300));

  await browser.close();
})();
