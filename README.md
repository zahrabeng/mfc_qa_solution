# My Finance Club – QA Automation Assessment

## Overview
Automated test suite covering the My Finance Club loan application journey, 
built with Playwright using the Page Object Model pattern.

## Tech Stack
- [Playwright](https://playwright.dev/) — test automation framework
- JavaScript — test language

## Project Structure
```
mfc-qa-assessment/
├── pages/           — Page Object Model files, one per page
├── tests/           — Test specs (happy path and validation)
├── testData/        — Centralised test data
├── testUtils/       — Navigation helpers and reusable utilities
└── playwright.config.js
```

### Prerequisites
- Node.js v18+
- npm

## Test Coverage
### Happy Path
- Complete loan application journey from homepage to 
  "Your income & work details" page

### Validation Tests
- Home page — repayment frequency selection
- Minimum checks page — mandatory field validation
- Personal details page — field level validation including 
  empty fields, invalid email, invalid mobile, underage DOB
- Address page — address search, time at address, property status


## Approach & Design Decisions

### Page Object Model
Locators and actions are separated from test logic. Each page 
of the application has its own page object file, making the 
suite maintainable if the UI changes.

### Navigation Helpers
Reusable navigation functions allow validation tests to reach 
any page in a single line without duplicating setup code across tests.

### Centralised Test Data
All test data lives in one file making it easy to update 
and understand what data is being used across the suite.

### Dynamic Date Selection
Rather than hardcoding a date, the repayment frequency calendar 
always selects the first available enabled date — making the 
test resilient to date changes over time.


## Findings & Observations

### DOM Manipulation Vulnerability
Edgecase: The loan amount slider min value can be manipulated via dev tools. 
The backend correctly rejects out-of-range values and returns a 
validation message, however the error is not particularly 
user friendly for a consumer-facing product.

### Hidden Duplicate Error Elements
Home page error message exist in the DOM at all times and is shown 
or hidden via CSS rather than being conditionally rendered. 
This makes them harder to target in tests and is not considered 
best practice.

### Accessibility
Several elements lack proper labels and stable test identifiers, 
making reliable element selection more challenging and suggesting 
accessibility improvements would benefit both users and testability.
Some examples are:
- Loan amount and term sliders have no aria-labels, 
  making them inaccessible to screen reader users
- Custom interactive components (citizenship selector, repayment 
  frequency picker) lack clear ARIA roles and labels

### Minimum Checks Continue Button
The Continue button is always enabled regardless of whether the 
mandatory checkboxes are checked. Users receive no visual feedback 
that an action is required until they attempt to proceed.

## What I Would Add With More Time
- Cross browser testing (Firefox, Safari)
- Mobile viewport testing
- Accessibility testing using axe injection
