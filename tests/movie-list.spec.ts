import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Movie list should be visible', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();

  const count = await home.getMovieCount();
  expect(count).toBeGreaterThan(0);
});