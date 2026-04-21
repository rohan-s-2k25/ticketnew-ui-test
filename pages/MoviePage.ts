import { Page, Locator } from '@playwright/test';

export class MoviePage {
  readonly page: Page;
  readonly languageFilter: Locator;
  readonly genreFilter: Locator;
  readonly showTime: Locator;

  constructor(page: Page) {
    this.page = page;
    this.languageFilter = page.locator('text=Tamil');
    this.genreFilter = page.locator('text=Action');
    this.showTime = page.locator('.show-time');
  }

  async applyLanguageFilter() {
    await this.languageFilter.click();
  }

  async applyGenreFilter() {
    await this.genreFilter.click();
  }
}