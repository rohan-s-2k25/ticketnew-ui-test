import { test, expect } from '@playwright/test';

test('User can click a movie and view showtimes', async ({ page }) => {
  await page.goto('/movies/chennai');

  await page.locator('.movie-card').first().click();

  await expect(page).toHaveURL(/movie-detail/);
});