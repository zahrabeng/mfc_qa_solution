import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { MinimumChecksPage } from '../pages/minimumChecksPage';
import { PersonalDetailsPage } from '../pages/personalDetailsPage';
import { AddressPage } from '../pages/addressPage';
import { IncomeAndWorkPage } from '../pages/incomeAndWorkPage';
import { loanInputData, timeAtAddressOptions, validUserData, propertyStatusOptions } from '../testData/testData';

test('Complete loan application journey successfully', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.assertHomePageHeadingIsDisplayed();
  await homePage.setLoanAmount(loanInputData.loanAmount);
  await homePage.assertLoanAmountDisplayed(loanInputData.loanAmount);
  await homePage.setLoanLength(loanInputData.loanLength);
  await homePage.assertLoanLengthDisplayed(loanInputData.loanLength);
  await homePage.setRepaymentFrequency();
  await homePage.selectCheckLoanEligibility();

  const minimumChecksPage = new MinimumChecksPage(page);
  await minimumChecksPage.assertMinimumChecksPageIsDisplayed();
  await minimumChecksPage.selectAllConfirmationCheckboxes();
  await minimumChecksPage.continueToNextPage();

  const personalDetailsPage = new PersonalDetailsPage(page);
  await personalDetailsPage.assertPersonalDetailsPageIsDisplayed();
  await personalDetailsPage.selectTitle(validUserData.title);
  await personalDetailsPage.fillFirstName(validUserData.firstName);
  await personalDetailsPage.fillSurname(validUserData.surname);
  await personalDetailsPage.selectCitizenship(validUserData.citizenship);
  await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
  await personalDetailsPage.fillDateOfBirth(validUserData.dob);
  await personalDetailsPage.fillEmailAddress(validUserData.email);
  await personalDetailsPage.continueToNextPage();

  const addressPage = new AddressPage(page);
  await addressPage.assertAddressPageIsDisplayed();
  await addressPage.fillAddress(validUserData.address.fullAddress);
  await addressPage.selectAddress(validUserData.address.fullAddress);
  await addressPage.assertTheSelectedAddressIsVisible(validUserData.address);
  await addressPage.selectTimeAtAddress(timeAtAddressOptions[0]);
  await addressPage.selectPropertyStatus(propertyStatusOptions[0]);
  await addressPage.continueToNextPage();

  const incomeAndWorkPage = new IncomeAndWorkPage(page);
  await incomeAndWorkPage.assertIncomeAndWorkPageIsDisplayed();
});
