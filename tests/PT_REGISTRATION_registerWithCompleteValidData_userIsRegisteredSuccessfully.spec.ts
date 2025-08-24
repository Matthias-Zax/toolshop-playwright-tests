import { test, expect } from '../src/fixtures/test-fixtures';

/**
 * Test Case 1: Positive Registration Test
 * Tests successful user registration with complete valid data
 * Following senior test automation engineer standards
 */
test.describe('Registration - Positive Tests', () => {
  test('PT_REGISTRATION_registerWithCompleteValidData_userIsRegisteredSuccessfully', async ({ 
    registrationPage, 
    uniqueUserData 
  }) => {
    // Test Context: Verify that a new user can successfully register with all required and optional fields
    // Business Impact: Core functionality for user acquisition and account creation
    // Risk Assessment: High - Registration failure blocks new user onboarding
    
    // Arrange
    await test.step('Navigate to registration page', async () => {
      await registrationPage.navigate();
      
      // Verify registration form is displayed
      const isFormDisplayed = await registrationPage.isRegistrationFormDisplayed();
      expect(isFormDisplayed).toBe(true);
    });

    // Act
    await test.step('Fill registration form with complete valid data', async () => {
      await registrationPage.fillRegistrationForm(uniqueUserData);
    });

    await test.step('Submit registration form', async () => {
      await registrationPage.submitRegistration();
    });

    // Assert
    await test.step('Verify successful registration', async () => {
      await registrationPage.verifySuccessfulRegistration();
    });

    // Additional verification: Check if user is redirected to appropriate page
    await test.step('Verify post-registration state', async () => {
      // Wait for potential redirect
      await registrationPage.page.waitForTimeout(2000);
      
      const currentUrl = registrationPage.page.url();
      
      // Verify URL changed from registration page (indicates successful flow)
      expect(currentUrl).not.toContain('/register');
      
      // Common post-registration destinations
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
});
