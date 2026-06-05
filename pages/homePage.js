import { expect } from '@playwright/test';

export class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.acceptCookiesButton = this.page.getByRole('button', { name: 'Accept all cookies' });
    this.homePageHeading = this.page.getByRole('heading', {
      name: 'My Finance Club – clubbing together gets the best deal !',
    });
    this.loanAmountSlider = this.page.locator('input[type="range"]#amount-slider');
    this.loanAmountDisplay = this.page.locator('span.sc-dlwHGs.drSWUe').first();
    this.loanLengthSlider = this.page.locator('input[type="range"]#term-slider');
    this.loanLengthDisplay = this.page.locator('span.sc-dlwHGs.drSWUe').last();
    this.fourWeeklyRepaymentFrequencyOption = this.page.getByRole('button', { name: 'Four weekly' });
    this.specificDayRepaymentFrequencyOption = this.page.getByRole('button', { name: 'Specific day' });
    this.fourWeeklyRepaymentFrequencyCalendar = this.page.locator('#repayment-frequency');
    this.fourWeeklyRepaymentCalendarDate = this.page.locator('td[data-day] button:not([disabled])').first();
    this.checkLoanEligibilityButton = this.page.getByRole('button', { name: 'Check My Eligibility' });
    this.repaymentFrequencyError = this.repaymentFrequencyError = page
      .getByText('Please select a valid repayment frequency option to see loan details', { exact: true })
      .nth(1);
  }

  async goto() {
    await this.page.goto('/');
    await this.acceptCookiesButton.waitFor({ state: 'visible', timeout: 60000 });
    await this.acceptCookiesButton.click();
  }

  async acceptCookies() {
    await this.acceptCookiesButton.click();
  }

  async assertHomePageHeadingIsDisplayed() {
    await expect(this.homePageHeading).toBeVisible();
  }

  async setLoanAmount(value) {
    await this.loanAmountSlider.fill(value);
  }

  async assertLoanAmountDisplayed(amount) {
    await expect(this.loanAmountDisplay).toHaveText(`£${amount}`);
  }

  async setLoanLength(value) {
    await this.loanLengthSlider.fill(value);
  }

  async assertLoanLengthDisplayed(months) {
    await expect(this.loanLengthDisplay).toHaveText(`${months} months`);
  }

  async setRepaymentFrequency() {
    await this.fourWeeklyRepaymentFrequencyOption.click();
    await this.fourWeeklyRepaymentFrequencyCalendar.click();
    await this.fourWeeklyRepaymentCalendarDate.click();
  }

  async selectCheckLoanEligibility() {
    await expect(this.checkLoanEligibilityButton).toBeEnabled();
    await this.checkLoanEligibilityButton.click();
  }

  async selectSpecificDayFrequency() {
    await this.specificDayRepaymentFrequencyOption.click();
  }

  async selectFourWeeklyFrequencyWithoutDate() {
    await this.fourWeeklyRepaymentFrequencyOption.click();
  }

  async assertTheRepaymentFrequencyErrorIsVisible() {
    await expect(this.repaymentFrequencyError).toBeVisible();
  }

  async assertCheckLoanEligibilityButtonIsDisabled() {
    await expect(this.checkLoanEligibilityButton).toBeDisabled();
  }
}
