import { test, expect } from '@playwright/test';

test.describe('EPAM client work navigation', () => {
  test('navigates to Client Work from Services and verifies the page content', async ({ page }) => {
    await test.step('Go to EPAM homepage', async () => {
      await page.goto('https://www.epam.com/');
      await expect(page).toHaveURL(/epam\.com/);
    });

    await test.step('Open Services from the header menu', async () => {
      await page.getByRole('link', { name: 'Services' }).click();
    });

    await test.step('Click Explore Our Client Work', async () => {
      await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    });

    await test.step('Verify Client Work text is visible', async () => {
      await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
    });
  });
});