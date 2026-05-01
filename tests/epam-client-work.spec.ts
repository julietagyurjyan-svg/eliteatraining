import { test, expect } from '@playwright/test';

test('EPAM Client Work navigation and verification', async ({ page }) => {
  // Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');

  // Wait for the header to be visible
  await page.waitForSelector('header');

  // Click the "Services" link in the header
  await page.click('header >> text=Services');

  // Click the "Explore Our Client Work" link
  await page.click('text=Explore Our Client Work');

  // Verify that the "Client Work" text is visible on the page
  await expect(page.locator('text=Client Work')).toBeVisible();
});