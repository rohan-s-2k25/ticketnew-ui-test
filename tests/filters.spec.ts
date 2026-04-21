import { test, expect } from '@playwright/test';
import { MoviePage } from '../pages/MoviePage';

test('Apply language filter', async ({ page }) => {
  const movie = new MoviePage(page);
  await page.goto('/movies/chennai');

  await movie.applyLanguageFilter();

  // Validation (basic)
  await expect(page).toHaveURL(/chennai/);
});