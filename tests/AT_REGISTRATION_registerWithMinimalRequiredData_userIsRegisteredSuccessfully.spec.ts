import { test, expect } from '../src/fixtures/test-fixtures';

/**
 * Test Case 3: Alternative Registration Test
 * Tests successful registration with only minimal required data
 * Following senior test automation engineer standards
 */
test.describe('Registration - Alternative Tests', () => {
  test('AT_REGISTRATION_registerWithMinimalRequiredData_userIsRegisteredSuccessfully', async ({ 
    registrationPage, 
    uniqueMinimalUserData 
  }) => {
    // Test Context: Verify registration works with only required fields (minimal data path)
    // Business Impact: Ensures users can register quickly without providing optional information
    // Risk Assessment: Medium - Alternative flow should work as smoothly as complete registration
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      // Verify registration form is displayed
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Act
    await test.step('Fill registration form with minimal required data only', async () => {
      // Fill only the essential fields required for registration
      await registrationPage.fillMinimalRegistrationForm(uniqueMinimalUserData);
    });

    await test.step('Submit minimal registration form', async () => {
      await registrationPage.submitRegistration();
    });

    // Assert
    await test.step('Verify successful minimal registration', async () => {
      await registrationPage.verifySuccessfulRegistration();
    });

    // Additional verification: Ensure minimal registration has same outcome as complete registration
    await test.step('Verify post-registration state matches complete registration flow', async () => {
      // Wait for potential redirect
      await registrationPage.page.waitForTimeout(2000);
      
      const currentUrl = registrationPage.page.url();
      
      // Verify URL changed from registration page (indicates successful flow)
      expect(currentUrl).not.toContain('/register');
      
      // Should redirect to same destinations as complete registration
      const validPostRegistrationUrls = [
        '/login',
        '/dashboard', 
        '/profile',
        '/welcome',
        '/'
      ];
      
      const isValidDestination = validPostRegistrationUrls.some(url => 
        currentUrl.includes(url)
      );
      
      expect(isValidDestination).toBe(true);
    });
  });

  test('AT_REGISTRATION_registerAndVerifyOptionalFieldsNotRequired_registrationSucceeds', async ({ 
    registrationPage 
  }) => {
    // Test Context: Verify that optional fields truly are optional
    // Business Impact: Confirms UX design - users shouldn't be forced to provide unnecessary data
    // Risk Assessment: Low - But important for user experience and conversion rates
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Act - Test with various combinations of filled/empty optional fields
    await test.step('Test registration with mixed optional field completion', async () => {
      const timestamp = Date.now();
      const randomId = Math.random().toString(36).substring(2, 8);
      
      // Fill required fields + some optional fields (but not all)
      const partialUserData = {
        firstName: 'Partial',
        lastName: 'User',
        dateOfBirth: '1985-06-15', // Optional field filled
        address: '', // Optional field empty
        postcode: '54321', // Optional field filled
        city: '', // Optional field empty
        state: 'CA', // Optional field filled
        country: 'US',
        phone: '', // Optional field empty
        email: `partial.${randomId}.${timestamp}@example.com`,
        password: 'PartialPass123!'
      };

      await registrationPage.fillRegistrationForm(partialUserData);
      await registrationPage.submitRegistration();
    });

    // Assert
    await test.step('Verify registration succeeds with partial optional data', async () => {
      await registrationPage.verifySuccessfulRegistration();
    });

    await test.step('Verify successful redirect after partial registration', async () => {
      await registrationPage.page.waitForTimeout(2000);
      
      const currentUrl = registrationPage.page.url();
      expect(currentUrl).not.toContain('/register');
    });
  });

  test('AT_REGISTRATION_registerWithSpecialCharactersInName_userIsRegisteredSuccessfully', async ({ 
    registrationPage 
  }) => {
    // Test Context: Verify registration handles international names and special characters
    // Business Impact: Ensures inclusivity for users with non-ASCII names
    // Risk Assessment: Medium - Poor handling could exclude international users
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Act
    await test.step('Register user with international name characters', async () => {
      const timestamp = Date.now();
      const randomId = Math.random().toString(36).substring(2, 8);
      
      // Test with various international characters and formats
      const internationalUserData = {
        firstName: 'José-María', // Spanish characters with hyphen
        lastName: 'O\'Connor', // Irish apostrophe
        email: `international.${randomId}.${timestamp}@example.com`,
        password: 'International123!'
      };

      await registrationPage.fillMinimalRegistrationForm(internationalUserData);
      await registrationPage.submitRegistration();
    });

    // Assert
    await test.step('Verify international name registration succeeds', async () => {
      await registrationPage.verifySuccessfulRegistration();
    });

    await test.step('Verify post-registration redirect', async () => {
      await registrationPage.page.waitForTimeout(2000);
      
      const currentUrl = registrationPage.page.url();
      expect(currentUrl).not.toContain('/register');
    });
  });
});
