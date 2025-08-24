import { test, expect } from '../src/fixtures/test-fixtures';
import { invalidUserData } from '../src/data/test-users';

/**
 * Test Case 2: Negative Registration Test
 * Tests registration failure with invalid email formats
 * Following senior test automation engineer standards
 */
test.describe('Registration - Negative Tests', () => {
  test('NT_REGISTRATION_registerWithInvalidEmail_validationErrorDisplayed', async ({ 
    registrationPage 
  }) => {
    // Test Context: Verify that registration fails appropriately with invalid email formats
    // Business Impact: Prevents invalid accounts and ensures data quality
    // Risk Assessment: Medium - Poor validation could lead to unusable accounts
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      // Verify registration form is displayed
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Test multiple invalid email formats
    for (const invalidEmail of invalidUserData.invalidEmailFormats) {
      await test.step(`Test invalid email format: ${invalidEmail}`, async () => {
        // Clear form before each attempt
        await registrationPage.clearAllFields();
        
        // Act - Fill form with invalid email
        const testUserData = {
          firstName: 'Test',
          lastName: 'User',
          email: invalidEmail,
          password: 'ValidPass123!'
        };
        
        await registrationPage.fillMinimalRegistrationForm(testUserData);
        await registrationPage.submitRegistration();
        
        // Assert - Verify validation error is displayed
        await registrationPage.verifyRegistrationError('email');
      });
    }
  });

  test('NT_REGISTRATION_registerWithWeakPassword_validationErrorDisplayed', async ({ 
    registrationPage 
  }) => {
    // Test Context: Verify that registration fails with weak passwords
    // Business Impact: Ensures account security through password strength requirements
    // Risk Assessment: High - Weak passwords compromise user account security
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Test multiple weak password scenarios
    for (const weakPassword of invalidUserData.weakPasswords) {
      await test.step(`Test weak password: ${weakPassword}`, async () => {
        // Clear form before each attempt
        await registrationPage.clearAllFields();
        
        // Act - Fill form with weak password
        const timestamp = Date.now();
        const testUserData = {
          firstName: 'Test',
          lastName: 'User',
          email: `test.weak.${timestamp}@example.com`,
          password: weakPassword
        };
        
        await registrationPage.fillMinimalRegistrationForm(testUserData);
        await registrationPage.submitRegistration();
        
        // Assert - Verify password validation error
        await registrationPage.verifyRegistrationError('password');
      });
    }
  });

  test('NT_REGISTRATION_registerWithEmptyRequiredFields_validationErrorsDisplayed', async ({ 
    registrationPage 
  }) => {
    // Test Context: Verify that registration fails when required fields are empty
    // Business Impact: Ensures data completeness for user accounts
    // Risk Assessment: Medium - Missing required data affects user experience
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Act
    await test.step('Submit form with empty required fields', async () => {
      // Clear all fields to ensure they're empty
      await registrationPage.clearAllFields();
      
      // Attempt to submit without filling any fields
      await registrationPage.submitRegistration();
    });

    // Assert
    await test.step('Verify validation errors for required fields', async () => {
      // Verify that registration fails with appropriate error messages
      await registrationPage.verifyRegistrationError();
      
      // Additional verification: ensure we're still on registration page
      const currentUrl = registrationPage.page.url();
      expect(currentUrl).toContain('register');
    });
  });
});
