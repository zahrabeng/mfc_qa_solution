import { expect } from '@playwright/test';

export class MinimumChecksPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.minimumChecksPageHeading = page.getByRole('heading', { name: 'We are starting your application process.' });
    this.confirmAgeCheckbox = page.locator('#age');
    this.confirmLivingInUKCheckbox = page.locator('#liveUK');
    this.confirmAbleToRecieveTextCheckbox = page.locator('#textMsg');
    this.confirmHasEmailCheckbox = page.locator('#emailAccount');
    this.continueToNextPageButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.fieldRequiredErrorMessages = page.getByText('This field is required', { exact: true });
  }

  async assertMinimumChecksPageIsDisplayed() {
    await expect(this.page).toHaveURL('/registration/first-loan/start');
    await expect(this.minimumChecksPageHeading).toBeVisible();
  }

  async selectAllConfirmationCheckboxes() {
    await this.confirmAgeCheckbox.check();
    await this.confirmLivingInUKCheckbox.check();
    await this.confirmAbleToRecieveTextCheckbox.check();
    await this.confirmHasEmailCheckbox.check();
  }

  async continueToNextPage() {
    await this.continueToNextPageButton.click();
  }

  async assertTheFieldRequiredErrorMessagesAreVisible() {
    await expect(this.fieldRequiredErrorMessages).toHaveCount(4);
  }
}
