import { expect } from '@playwright/test';

export class PersonalDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageBody = this.page.locator('body');
    this.personalDetailsPageHeading = page.getByRole('heading', { name: 'Please fill in your personal details' });
    this.titleSelector = page.getByRole('combobox', { name: 'Title' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First name' });
    this.surnameInput = page.getByRole('textbox', { name: 'Surname' });
    this.citizenshipSelector = page.getByLabel('Citizenship');
    this.mobileNumberInput = page.getByRole('textbox', { name: 'Mobile number' });
    this.dateOfBirthSelector = page.getByLabel('Date of birth');
    this.emailInput = page.getByRole('textbox', { name: 'Email address' });
    this.calendarMonthSelector = page.getByRole('combobox', { name: 'Choose the Month' });
    this.calendarYearSelector = page.getByRole('combobox', { name: 'Choose the Year' });
    this.continueToNextPageButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.fieldRequiredErrorMessages = page.getByText('This field is required', { exact: true });
    this.invalidMobileNumberMessage = page.getByText('Please enter a valid UK mobile number', { exact: true });
    this.invalidDobMessage = page.getByText('Age is under 18', { exact: true });
    this.invalidEmailMessage = page.getByText('Please enter a valid email', { exact: true });
  }

  async assertPersonalDetailsPageIsDisplayed() {
    await expect(this.page).toHaveURL('/registration/first-loan/basics');
    await expect(this.personalDetailsPageHeading).toBeVisible();
  }

  async selectTitle(title) {
    await this.titleSelector.selectOption(title);
  }

  async fillFirstName(firstName) {
    await this.firstNameInput.fill(firstName);
  }

  async fillSurname(surname) {
    await this.surnameInput.fill(surname);
  }

  async selectCitizenship(citizenship) {
    await this.citizenshipSelector.click();
    await this.page.getByRole('checkbox', { name: citizenship }).check();
    await this.pageBody.click();
  }

  async fillMobileNumber(number) {
    await this.mobileNumberInput.fill(number);
  }

  async fillDateOfBirth(dob) {
    await this.dateOfBirthSelector.click();
    await this.calendarMonthSelector.selectOption(dob.month);
    await this.calendarYearSelector.selectOption(dob.year);
    await this.page.locator(`button:has-text("${dob.day}")`).click();
  }

  async fillEmailAddress(email) {
    await this.emailInput.fill(email);
  }

  async assertTheFieldRequiredErrorMessageIsVisible() {
    await expect(this.fieldRequiredErrorMessages).toBeVisible();
  }

  async assertTheInvalidCharacterError(character) {
    await expect(
      this.page.getByText(`You have used the following invalid characters: ${character}`, { exact: true })
    ).toBeVisible();
  }

  async assertTheInvalidMobileNumberMessage() {
    await expect(this.invalidMobileNumberMessage).toBeVisible();
  }

  async assertInvalidDobMessage() {
    await expect(this.invalidDobMessage).toBeVisible();
  }

  async assertInvalidEmailMessage() {
    await expect(this.invalidEmailMessage).toBeVisible();
  }

  async continueToNextPage() {
    await this.continueToNextPageButton.click();
  }
}
