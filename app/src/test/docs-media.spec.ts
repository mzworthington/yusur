import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { SITE_NAME } from '../siteConfig';

const outDir = path.join(process.cwd(), '../docs/screenshots');

test.describe('docs media', () => {
  test.skip(!process.env.RECORD_DOCS_MEDIA, 'Set RECORD_DOCS_MEDIA=1 to record');

  test.beforeAll(() => {
    mkdirSync(outDir, { recursive: true });
  });

  test.beforeEach(async ({ page }) => {
    // Keep screenshots stable: hero uses fade-up that starts at opacity 0.
    await page.addInitScript(() => {
      const style = document.createElement('style');
      style.textContent =
        '*, *::before, *::after { animation: none !important; transition: none !important; }';
      document.documentElement.appendChild(style);
    });
  });

  test('home page screenshot', async ({ page }) => {
    await page.goto('/');
    if ((await page.getByTestId('home').count()) === 0) {
      await expect(page.locator('main.splash')).toBeVisible();
    } else {
      await expect(page.getByTestId('home')).toBeVisible();
      await expect(page.getByRole('heading', { level: 1, name: SITE_NAME })).toBeVisible();
    }
    await page.screenshot({
      path: path.join(outDir, 'home.png'),
      fullPage: true,
    });
  });

  test('docs overview screenshot', async ({ page }) => {
    await page.goto('/docs');
    test.skip(
      (await page.getByTestId('docs').count()) === 0,
      'Docs routes are hidden behind SplashPage',
    );
    await expect(page.getByTestId('docs')).toBeVisible();
    await expect(page.getByRole('heading', { name: /what's included/i })).toBeVisible();
    await page.screenshot({
      path: path.join(outDir, 'docs-overview.png'),
      fullPage: true,
    });
  });

  test('docs workflows screenshot', async ({ page }) => {
    await page.goto('/docs/workflows');
    test.skip(
      (await page.getByTestId('docs').count()) === 0,
      'Docs routes are hidden behind SplashPage',
    );
    await expect(page.getByTestId('docs')).toBeVisible();
    await expect(page.getByRole('heading', { name: /workflows/i })).toBeVisible();
    await page.screenshot({
      path: path.join(outDir, 'docs-workflows.png'),
      fullPage: true,
    });
  });
});
