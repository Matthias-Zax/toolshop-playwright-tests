import { test as base, Page } from '@playwright/test';
import { RegistrationPage } from '../pages/registration-page';
import { UserData, MinimalUserData } from '../data/test-users';

/**
 * Custom test fixtures for Toolshop application
 * Following senior test automation engineer standards
 */
export interface TestFixtures {
  registrationPage: RegistrationPage;
  uniqueUserData: UserData;
  uniqueMinimalUserData: MinimalUserData;
}

export const test = base.extend<TestFixtures>({
  /**
   * Registration page fixture
   */
  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await use(registrationPage);
  },

  /**
   * Unique user data fixture for each test
   */
  uniqueUserData: async ({}, use) => {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8);
    
    const userData: UserData = {
      firstName: 'Test',
      lastName: 'User',
      dateOfBirth: '1990-01-15',
      address: '123 Test Street',
      postcode: '12345',
      city: 'Test City',
      state: 'TS',
      country: 'US',
      phone: '+1-555-000-0000',
      email: `test.${randomId}.${timestamp}@example.com`,
      password: 'TestPass123!'
    };
    
    await use(userData);
  },

  /**
   * Unique minimal user data fixture for each test
   */
  uniqueMinimalUserData: async ({}, use) => {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8);
    
    const minimalUserData: MinimalUserData = {
      firstName: 'Minimal',
      lastName: 'User',
      email: `minimal.${randomId}.${timestamp}@example.com`,
      password: 'MinimalPass123!'
    };
    
    await use(minimalUserData);
  }
});

export { expect } from '@playwright/test';
