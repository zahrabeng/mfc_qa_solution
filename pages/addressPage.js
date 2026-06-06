import { expect } from '@playwright/test';
import { assertDropdownOptions } from '../testUtils/utils';
import { timeAtAddressOptions, propertyStatusOptions } from '../testData/testData';

export class AddressPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.addressPageHeading = page.getByRole('heading', { name: 'Your address' });
    this.searchAddress = page.getByRole('textbox', { name: 'Search' });
    this.timeAtAddressSelector = page.getByRole('combobox', { name: 'Time at address' });
    this.propertyStatusSelector = page.getByRole('combobox', { name: 'Property status' });
    this.continueToNextPageButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.invalidAddressMessage = page.getByText(
      'Please add your address - ensuring you have a building/flat name or number and a postcode',
      { exact: true }
    );
    this.fieldRequiredErrorMessages = page.getByText('This field is required', { exact: true });
  }

  async assertAddressPageIsDisplayed() {
    await expect(this.page).toHaveURL('/registration/first-loan/address');
    await expect(this.addressPageHeading).toBeVisible();
  }

  async fillAddress(fullAddress, { waitForSuggestion = true } = {}) {
    await this.searchAddress.fill(fullAddress);
    if (!waitForSuggestion) return;
    await this.page.getByText(fullAddress, { exact: true }).waitFor({ state: 'visible', timeout: 15000 });
  }

  async selectAddress(fullAddress) {
    await this.page.getByText(fullAddress, { exact: true }).click();
  }

  async fillAndSelectAddress(fullAddress, address) {
    await this.searchAddress.fill(fullAddress);
    await this.page.getByText(fullAddress, { exact: true }).click();
    await expect(this.page.locator('#address-line-1')).not.toHaveValue('', { timeout: 10000 });
    await this.assertTheSelectedAddressIsVisible(address);
  }

  async assertTheSelectedAddressIsVisible(address) {
    await expect(this.page.locator('#address-line-1')).toHaveValue(address.addressLine1);
    await expect(this.page.locator('#address-line-2')).toHaveValue(address.addressLine2);
    await expect(this.page.locator('#address-city')).toHaveValue(address.city);
    await expect(this.page.locator('#address-postcode')).toHaveValue(address.postcode);
  }

  async selectTimeAtAddress(option) {
    await assertDropdownOptions(this.timeAtAddressSelector, timeAtAddressOptions);
    await this.timeAtAddressSelector.selectOption({ label: option });
  }

  async selectPropertyStatus(option) {
    await assertDropdownOptions(this.propertyStatusSelector, propertyStatusOptions);
    await this.propertyStatusSelector.selectOption({ label: option });
  }

  async assertInvalidAddressMessage() {
    await expect(this.invalidAddressMessage).toBeVisible();
  }

  async assertTheFieldRequiredErrorMessageIsVisible() {
    await expect(this.fieldRequiredErrorMessages).toBeVisible();
  }

  async continueToNextPage() {
    await this.continueToNextPageButton.click();
  }
}
