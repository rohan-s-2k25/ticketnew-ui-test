import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchBar: Locator;
  readonly movieCards: Locator;
  readonly navMovies: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBar = page.locator('input[placeholder*="Search"]');
    this.movieCards = page.locator('.movie-card, .movie-list-item');
    this.navMovies = page.locator('text=Movies');
  }

  async goto() {
    await this.page.goto('/movies/chennai');
  }

  async getMovieCount() {
    return await this.movieCards.count();
  }
}