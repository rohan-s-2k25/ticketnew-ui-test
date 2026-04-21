import { test, expect } from '@playwright/test';

test('Navigation works correctly', async ({ page }) => {
  await page.goto('/movies/chennai');

  await page.click('text=Home');
  await expect(page).toHaveURL(/movies/);
});