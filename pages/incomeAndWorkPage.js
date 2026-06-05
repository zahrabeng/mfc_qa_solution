import { expect } from '@playwright/test';

export class IncomeAndWorkPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Your income & work details' });
  }

  async assertIncomeAndWorkPageIsDisplayed() {
    await expect(this.page).toHaveURL(/income/);
    await expect(this.pageHeading).toBeVisible();
  }
}
