import { expect } from '@playwright/test';

export const assertDropdownOptions = async (selector, expectedOptions) => {
  await Promise.all(
    expectedOptions.map((option) => expect(selector.locator(`option:text-is("${option}")`)).toHaveCount(1))
  );
}
