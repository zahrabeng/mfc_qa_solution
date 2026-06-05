import { test, expect } from '@playwright/test';
import { validUserData, invalidUserData } from '../testData/testData';
import { timeAtAddressOptions, propertyStatusOptions } from '../testData/testData';
import {
  navigateToHomePage,
  navigateToMinimumChecksPage,
  navigateToPersonalDetailsPage,
  navigateToAddressPage,
} from '../testUtils/navigation';

test.describe('Home page', () => {
  test('Should display an error when specific day frequency is selected but no date is chosen', async ({ page }) => {
    const homePage = await navigateToHomePage(page);
    await homePage.selectSpecificDayFrequency();
    await homePage.assertTheRepaymentFrequencyErrorIsVisible();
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
});
