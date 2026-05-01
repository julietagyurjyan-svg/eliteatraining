import { test, expect } from '@playwright/test';

test('EPAM Client Work navigation and verification', async ({ page }) => {
  // Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');

  // Wait for header to be visible
  await expect(page.locator('header')).toBeVisible();

  // Select "Services" from the header menu
  // Use a robust locator that finds a header link with the exact text 'Services'
  const servicesLocator = page.getByRole('link', { name: 'Services' });
  await servicesLocator.click();

  // Click the "Explore Our Client Work" link
  // Use a text-based locator for the CTA
  const exploreLink = page.locator('text=Explore Our Client Work');
  await expect(exploreLink).toBeVisible({ timeout: 5000 });
  await exploreLink.click();

  // Verify that the "Client Work" text is visible on the page
  await expect(page.locator('text=Client Work')).toBeVisible({ timeout: 10000 });
});