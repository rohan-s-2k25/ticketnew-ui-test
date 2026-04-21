import { Page } from '@playwright/test';

export class SamplePage {
  constructor(public page: Page) {}

  async goto() {
    await this.page.goto('/movies/chennai');
  }
}
