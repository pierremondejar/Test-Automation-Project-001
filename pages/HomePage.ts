import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Selectors
  private readonly searchInput = '[name="q"]';
  private readonly searchButton = '[name="btnK"]';

  constructor(page: Page) {
    super(page);
  }

  async searchFor(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  async getSearchInputValue(): Promise<string> {
    return await this.getText(this.searchInput);
  }
}