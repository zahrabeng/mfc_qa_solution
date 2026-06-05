import { test, expect } from '@playwright/test';
import { validUserData, invalidUserData, validIncomeData, invalidIncomeData, unselectedAddressSearch } from '../testData/testData';
import { timeAtAddressOptions, propertyStatusOptions } from '../testData/testData';
import {
  navigateToHomePage,
  navigateToMinimumChecksPage,
  navigateToPersonalDetailsPage,
  navigateToAddressPage,
  navigateToIncomeAndWorkPage,
} from '../testUtils/navigation';

test.describe('Home page', () => {
  test('Should display an error when specific day frequency is selected but no date is chosen', async ({ page }) => {
    const homePage = await navigateToHomePage(page);
    await homePage.selectSpecificDayFrequency();
    await homePage.assertTheRepaymentFrequencyErrorIsVisible();
  });

  test('Should display an error when four weekly frequency is selected but no date is chosen', async ({ page }) => {
    const homePage = await navigateToHomePage(page);
    await homePage.selectFourWeeklyFrequencyWithoutDate();
    await homePage.assertTheRepaymentFrequencyErrorIsVisible();
    await homePage.assertCheckLoanEligibilityButtonIsDisabled();
  });
});

test.describe('Minimum checks page', () => {
  test('Should display minimum checks field required messages when the user has not checked the mandatory fields', async ({
    page,
  }) => {
    const minimumChecksPage = await navigateToMinimumChecksPage(page);
    await minimumChecksPage.continueToNextPage();
    await minimumChecksPage.assertTheFieldRequiredErrorMessagesAreVisible();
    await minimumChecksPage.assertMinimumChecksPageIsDisplayed();
  });
});

test.describe('Personal details page', () => {
  test('Should display an error when a title is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when a first name is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when a first name is invalid', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(invalidUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheInvalidCharacterError('0');
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when a surname name is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when a surname name is invalid', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(invalidUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheInvalidCharacterError('@');
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when citizenship is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when mobile number is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when mobile number is not valid', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(invalidUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheInvalidMobileNumberMessage();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when dob is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when dob is invalid', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(invalidUserData.dob);
    await personalDetailsPage.fillEmailAddress(validUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertInvalidDobMessage();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when an email is not provided', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertTheFieldRequiredErrorMessageIsVisible();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });

  test('Should display an error when an email is invalid', async ({ page }) => {
    const personalDetailsPage = await navigateToPersonalDetailsPage(page);
    await personalDetailsPage.selectTitle(validUserData.title);
    await personalDetailsPage.fillFirstName(validUserData.firstName);
    await personalDetailsPage.fillSurname(validUserData.surname);
    await personalDetailsPage.selectCitizenship(validUserData.citizenship);
    await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
    await personalDetailsPage.fillDateOfBirth(validUserData.dob);
    await personalDetailsPage.fillEmailAddress(invalidUserData.email);
    await personalDetailsPage.continueToNextPage();
    await personalDetailsPage.assertInvalidEmailMessage();
    await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  });
});

test.describe('Address page', () => {
  test('Should display an error when an address is not provided', async ({ page }) => {
    const addressPage = await navigateToAddressPage(page);
    await addressPage.selectTimeAtAddress(timeAtAddressOptions[0]);
    await addressPage.selectPropertyStatus(propertyStatusOptions[0]);
    await addressPage.continueToNextPage();
    await addressPage.assertInvalidAddressMessage();
    await addressPage.assertAddressPageIsDisplayed();
  });

  test('Should display an error when time at address is not provided', async ({ page }) => {
    const addressPage = await navigateToAddressPage(page);
    await addressPage.fillAddress(validUserData.address.fullAddress);
    await addressPage.selectAddress(validUserData.address.fullAddress);
    await addressPage.selectPropertyStatus(propertyStatusOptions[0]);
    await addressPage.continueToNextPage();
    await addressPage.assertTheFieldRequiredErrorMessageIsVisible();
    await addressPage.assertAddressPageIsDisplayed();
  });

  test('Should display an error when property status is not provided', async ({ page }) => {
    const addressPage = await navigateToAddressPage(page);
    await addressPage.fillAddress(validUserData.address.fullAddress);
    await addressPage.selectAddress(validUserData.address.fullAddress);
    await addressPage.selectTimeAtAddress(timeAtAddressOptions[0]);
    await addressPage.continueToNextPage();
    await addressPage.assertTheFieldRequiredErrorMessageIsVisible();
    await addressPage.assertAddressPageIsDisplayed();
  });

  test('Should display an error when a search term is entered but no address is selected', async ({ page }) => {
    const addressPage = await navigateToAddressPage(page);
    await addressPage.fillAddress(unselectedAddressSearch);
    await addressPage.selectTimeAtAddress(timeAtAddressOptions[0]);
    await addressPage.selectPropertyStatus(propertyStatusOptions[0]);
    await addressPage.continueToNextPage();
    await addressPage.assertInvalidAddressMessage();
    await addressPage.assertAddressPageIsDisplayed();
  });
});

test.describe('Income and work page', () => {
  test('Should display field required messages when no income and work details are provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessagesAreVisible(6);
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when income source is not provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessageIsVisible();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when net monthly pay is not provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessageIsVisible();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when net monthly pay is invalid', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(invalidIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertInvalidNumberMessage();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when net monthly pay is negative', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(invalidIncomeData.negativeNetMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertNegativeNumberMessage();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when company name is not provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessageIsVisible();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when employer industry is not provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessageIsVisible();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when position is not provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.fillTimeAtEmployment(validIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessageIsVisible();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when time at employment is not provided', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertTheFieldRequiredErrorMessageIsVisible();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when time at employment is invalid', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(invalidIncomeData.timeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertInvalidNumberMessage();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });

  test('Should display an error when time at employment is negative', async ({ page }) => {
    const incomeAndWorkPage = await navigateToIncomeAndWorkPage(page);
    await incomeAndWorkPage.selectIncomeSource(validIncomeData.incomeSource);
    await incomeAndWorkPage.fillNetMonthlyPay(validIncomeData.netMonthlyPay);
    await incomeAndWorkPage.fillCompanyName(validIncomeData.companyName);
    await incomeAndWorkPage.selectEmployerIndustry(validIncomeData.employerIndustry);
    await incomeAndWorkPage.selectPosition(validIncomeData.position);
    await incomeAndWorkPage.fillTimeAtEmployment(invalidIncomeData.negativeTimeAtEmployment);
    await incomeAndWorkPage.continueToNextPage();
    await incomeAndWorkPage.assertNegativeNumberMessage();
    await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
  });
});
