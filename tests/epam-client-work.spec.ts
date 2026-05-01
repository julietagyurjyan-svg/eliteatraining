import { test, expect } from '@playwright/test';

test('MCP - EPAM Client Work navigation and verification', async ({ page }) => {
  // Navigate to EPAM homepage
  await test.step('Navigate to EPAM homepage', async () => {
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });
    // Basic sanity check that we reached the expected domain
    await expect(page).toHaveURL(/epam\.com/);
  });

  // Select "Services" from the header menu
  await test.step('Select "Services" from the header menu', async () => {
    const servicesLink = page.locator('header >> text=Services');
    await servicesLink.waitFor({ state: 'visible', timeout: 5000 });
    await servicesLink.click();
  });

  // Click the "Explore Our Client Work" link (handle potential navigation)
  await test.step('Click the "Explore Our Client Work" link', async () => {
    const exploreLink = page.locator('text=Explore Our Client Work');
    await exploreLink.waitFor({ state: 'visible', timeout: 7000 });

    // Click and wait for navigation when applicable
    await Promise.race([
      (async () => {
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }),
          exploreLink.click(),
        ]);
      })(),
      (async () => {
        // Fallback: if no full navigation happens (SPA behavior), just click and wait for load state
        await exploreLink.click();
        await page.waitForLoadState('networkidle');
      })(),
    ]);
  });

  // Verify that the "Client Work" text is visible on the page
  await test.step('Verify that the "Client Work" text is visible', async () => {
    const clientWorkLocator = page.locator('text=Client Work');
    await expect(clientWorkLocator).toBeVisible({ timeout: 10000 });
  });
});
