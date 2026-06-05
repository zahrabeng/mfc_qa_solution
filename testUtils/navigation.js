import { HomePage } from '../pages/homePage';
import { MinimumChecksPage } from '../pages/minimumChecksPage';
import { PersonalDetailsPage } from '../pages/personalDetailsPage';
import { AddressPage } from '../pages/addressPage';
import { IncomeAndWorkPage } from '../pages/incomeAndWorkPage';
import { loanInputData, validUserData, timeAtAddressOptions, propertyStatusOptions } from '../testData/testData';

export const navigateToHomePage = async (page) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.setLoanAmount(loanInputData.loanAmount);
  await homePage.setLoanLength(loanInputData.loanLength);
  await homePage.setRepaymentFrequency();
  return homePage;
}

export const navigateToMinimumChecksPage = async (page) => {
  const homePage = await navigateToHomePage(page);
  await homePage.selectCheckLoanEligibility();
  const minimumChecksPage = new MinimumChecksPage(page);
  return minimumChecksPage;
}

export const navigateToPersonalDetailsPage = async (page) => {
  const minimumChecksPage = await navigateToMinimumChecksPage(page);
  await minimumChecksPage.selectAllConfirmationCheckboxes();
  await minimumChecksPage.continueToNextPage();
  const personalDetailsPage = new PersonalDetailsPage(page);
  return personalDetailsPage;
}

export const navigateToAddressPage = async (page) => {
  const personalDetailsPage = await navigateToPersonalDetailsPage(page);
  await personalDetailsPage.selectTitle(validUserData.title);
  await personalDetailsPage.fillFirstName(validUserData.firstName);
  await personalDetailsPage.fillSurname(validUserData.surname);
  await personalDetailsPage.selectCitizenship(validUserData.citizenship);
  await personalDetailsPage.fillMobileNumber(validUserData.mobileNumber);
  await personalDetailsPage.fillDateOfBirth(validUserData.dob);
  await personalDetailsPage.fillEmailAddress(validUserData.email);
  await personalDetailsPage.continueToNextPage();
  const addressPage = new AddressPage(page);
  return addressPage;
}

export const navigateToIncomeAndWorkPage = async (page) => {
  const addressPage = await navigateToAddressPage(page);
  await addressPage.fillAddress(validUserData.address.fullAddress);
  await addressPage.selectAddress(validUserData.address.fullAddress);
  await addressPage.selectTimeAtAddress(timeAtAddressOptions[0]);
  await addressPage.selectPropertyStatus(propertyStatusOptions[0]);
  await addressPage.continueToNextPage();
  const incomeAndWorkPage = new IncomeAndWorkPage(page);
  return incomeAndWorkPage;
}
