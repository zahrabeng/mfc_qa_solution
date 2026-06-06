export const loanInputData = {
  loanAmount: '570',
  loanLength: '5',
};

export const validUserData = {
  title: 'Mr',
  firstName: 'John',
  surname: 'Smith',
  citizenship: 'United Kingdom (GB)',
  email: 'john.smith@example.com',
  mobileNumber: '07700900000',
  address: {
    fullAddress: '123 Cranfield Road Kilkeel Newry BT34 4LJ',
    addressLine1: '123 Cranfield Road',
    addressLine2: 'Kilkeel',
    city: 'Newry',
    postcode: 'BT34 4LJ',
  },
  dob: {
    day: '20',
    month: 'April',
    year: '1980',
  },
};

export const invalidUserData = {
  title: 'Mr',
  firstName: 'invalidFirstName0',
  surname: 'invalidSurame@',
  email: 'invalidEmail',
  mobileNumber: '12345a',
  dob: {
    day: '20',
    month: 'April',
    year: '2020',
  },
};

export const validAddressData = {
  address: '68A Cranfield Road',
  timeAtAddress: '1-2 years',
  propertyStatus: 'Own',
};

export const timeAtAddressOptions = [
  'Less than 1 year',
  '1-2 years',
  '2-3 years',
  '3-4 years',
  '4-5 years',
  '5+ years',
];

export const propertyStatusOptions = ['Rent', 'Own', 'Living with parents or partner'];

export const validIncomeData = {
  incomeSource: 'Full Time Employment',
  netMonthlyPay: '2000',
  companyName: 'Test Company Ltd',
  employerIndustry: 'IT',
  position: 'Engineering',
  timeAtEmployment: '12',
};

export const invalidIncomeData = {
  netMonthlyPay: 'abc',
  timeAtEmployment: 'xyz',
  negativeNetMonthlyPay: '-100',
  negativeTimeAtEmployment: '-1',
};

export const unselectedAddressSearch = 'invalid address xyz';
