import { expect } from '@playwright/test';

export class IncomeAndWorkPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Your income & work details' });
    this.incomeSourceSelector = page.locator('#income-source');
    this.netMonthlyPayInput = page.locator('#net-monthly-pay');
    this.companyNameInput = page.locator('#company-name');
    this.employerIndustrySelector = page.locator('#employer-industry');
    this.positionSelector = page.locator('#position');
    this.timeAtEmploymentInput = page.locator('#time-at-employment');
    this.continueToNextPageButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.fieldRequiredErrorMessages = page.getByText('This field is required', { exact: true });
    this.invalidNumberMessage = page.getByText('Please enter a valid number', { exact: true });
    this.negativeNumberMessage = page.getByText('Negative number not allowed', { exact: true });
  }

  async assertIncomeAndWorkPageIsDisplayed() {
    await expect(this.page).toHaveURL(/income/);
    await expect(this.pageHeading).toBeVisible();
  }

  async selectIncomeSource(incomeSource) {
    await this.incomeSourceSelector.selectOption({ label: incomeSource });
  }

  async fillNetMonthlyPay(amount) {
    await this.netMonthlyPayInput.fill(amount);
  }

  async fillCompanyName(companyName) {
    await this.companyNameInput.fill(companyName);
  }

  async selectEmployerIndustry(industry) {
    await this.employerIndustrySelector.selectOption({ label: industry });
  }

  async selectPosition(position) {
    await this.positionSelector.selectOption({ label: position });
  }

  async fillTimeAtEmployment(months) {
    await this.timeAtEmploymentInput.fill(months);
  }

  async continueToNextPage() {
    await this.continueToNextPageButton.click();
  }

  async assertTheFieldRequiredErrorMessageIsVisible() {
    await expect(this.fieldRequiredErrorMessages).toBeVisible();
  }

  async assertTheFieldRequiredErrorMessagesAreVisible(count) {
    await expect(this.fieldRequiredErrorMessages).toHaveCount(count);
  }

  async assertInvalidNumberMessage() {
    await expect(this.invalidNumberMessage).toBeVisible();
  }

  async assertNegativeNumberMessage() {
    await expect(this.negativeNumberMessage).toBeVisible();
  }
}
