import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';

/**
 * Registration page object for Toolshop application
 * Implements senior test automation engineer standards
 */
export class RegistrationPage extends BasePage {
  // Locators using semantic selectors
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly dateOfBirthInput: Locator;
  private readonly addressInput: Locator;
  private readonly postcodeInput: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly countrySelect: Locator;
  private readonly phoneInput: Locator;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly registerButton: Locator;
  private readonly successMessage: Locator;
  private readonly errorMessages: Locator;
  private readonly emailErrorMessage: Locator;
  private readonly passwordErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators with fallback strategies
    this.firstNameInput = this.page.locator('[data-test="first-name"]').or(
      this.page.locator('input[name="first_name"]')
    );
    this.lastNameInput = this.page.locator('[data-test="last-name"]').or(
      this.page.locator('input[name="last_name"]')
    );
    this.dateOfBirthInput = this.page.locator('[data-test="dob"]').or(
      this.page.locator('input[name="dob"]')
    );
    this.addressInput = this.page.locator('[data-test="address"]').or(
      this.page.locator('input[name="address"]')
    );
    this.postcodeInput = this.page.locator('[data-test="postcode"]').or(
      this.page.locator('input[name="postcode"]')
    );
    this.cityInput = this.page.locator('[data-test="city"]').or(
      this.page.locator('input[name="city"]')
    );
    this.stateInput = this.page.locator('[data-test="state"]').or(
      this.page.locator('input[name="state"]')
    );
    this.countrySelect = this.page.locator('[data-test="country"]').or(
      this.page.locator('select[name="country"]')
    );
    this.phoneInput = this.page.locator('[data-test="phone"]').or(
      this.page.locator('input[name="phone"]')
    );
    this.emailInput = this.page.locator('[data-test="email"]').or(
      this.page.locator('input[name="email"]')
    );
    this.passwordInput = this.page.locator('[data-test="password"]').or(
      this.page.locator('input[name="password"]')
    );
    this.registerButton = this.page.locator('[data-test="register-submit"]').or(
      this.page.locator('button[type="submit"]')
    );
    this.successMessage = this.page.locator('[data-test="registration-success"]').or(
      this.page.locator('.alert-success')
    );
    this.errorMessages = this.page.locator('[data-test="error-message"]').or(
      this.page.locator('.alert-danger')
    );
    this.emailErrorMessage = this.page.locator('[data-test="email-error"]').or(
      this.page.locator('.email-error')
    );
    this.passwordErrorMessage = this.page.locator('[data-test="password-error"]').or(
      this.page.locator('.password-error')
    );
  }

  async navigate(): Promise<void> {
    try {
      await this.page.goto('https://practicesoftwaretesting.com/#/auth/register');
      await this.waitForPageLoad();
      await this.waitForElementWithRetry(this.firstNameInput);
    } catch (error) {
      await this.takeScreenshot('navigation-failure');
      throw new Error(`Failed to navigate to registration page: ${error}`);
    }
  }

  /**
   * Fill registration form with complete user data
   */
  async fillRegistrationForm(userData: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    address: string;
    postcode: string;
    city: string;
    state: string;
    country: string;
    phone: string;
    email: string;
    password: string;
  }): Promise<void> {
    try {
      await this.firstNameInput.fill(userData.firstName);
      await this.lastNameInput.fill(userData.lastName);
      await this.dateOfBirthInput.fill(userData.dateOfBirth);
      await this.addressInput.fill(userData.address);
      await this.postcodeInput.fill(userData.postcode);
      await this.cityInput.fill(userData.city);
      await this.stateInput.fill(userData.state);
      await this.countrySelect.selectOption(userData.country);
      await this.phoneInput.fill(userData.phone);
      await this.emailInput.fill(userData.email);
      await this.passwordInput.fill(userData.password);
    } catch (error) {
      await this.takeScreenshot('form-fill-failure');
      throw new Error(`Failed to fill registration form: ${error}`);
    }
  }

  /**
   * Fill only required fields for minimal registration
   */
  async fillMinimalRegistrationForm(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }): Promise<void> {
    try {
      await this.firstNameInput.fill(userData.firstName);
      await this.lastNameInput.fill(userData.lastName);
      await this.emailInput.fill(userData.email);
      await this.passwordInput.fill(userData.password);
    } catch (error) {
      await this.takeScreenshot('minimal-form-fill-failure');
      throw new Error(`Failed to fill minimal registration form: ${error}`);
    }
  }

  /**
   * Submit registration form
   */
  async submitRegistration(): Promise<void> {
    try {
      await this.registerButton.click();
      // Wait for either success or error response
      await Promise.race([
        this.successMessage.waitFor({ state: 'visible', timeout: 10000 }),
        this.errorMessages.waitFor({ state: 'visible', timeout: 10000 })
      ]);
    } catch (error) {
      await this.takeScreenshot('registration-submit-failure');
      throw new Error(`Failed to submit registration: ${error}`);
    }
  }

  /**
   * Verify successful registration
   */
  async verifySuccessfulRegistration(): Promise<void> {
    try {
      await expect(this.successMessage).toBeVisible();
      const successText = await this.successMessage.textContent();
      expect(successText).toContain('successfully');
    } catch (error) {
      await this.takeScreenshot('success-verification-failure');
      throw new Error(`Registration success verification failed: ${error}`);
    }
  }

  /**
   * Verify registration error
   */
  async verifyRegistrationError(expectedErrorText?: string): Promise<void> {
    try {
      await expect(this.errorMessages).toBeVisible();
      if (expectedErrorText) {
        const errorText = await this.errorMessages.textContent();
        expect(errorText).toContain(expectedErrorText);
      }
    } catch (error) {
      await this.takeScreenshot('error-verification-failure');
      throw new Error(`Registration error verification failed: ${error}`);
    }
  }

  /**
   * Verify specific field validation error
   */
  async verifyFieldValidationError(field: 'email' | 'password', expectedError?: string): Promise<void> {
    try {
      const errorLocator = field === 'email' ? this.emailErrorMessage : this.passwordErrorMessage;
      await expect(errorLocator).toBeVisible();
      
      if (expectedError) {
        const errorText = await errorLocator.textContent();
        expect(errorText).toContain(expectedError);
      }
    } catch (error) {
      await this.takeScreenshot(`${field}-validation-error-failure`);
      throw new Error(`${field} validation error verification failed: ${error}`);
    }
  }

  /**
   * Clear all form fields
   */
  async clearAllFields(): Promise<void> {
    const fields = [
      this.firstNameInput, this.lastNameInput, this.dateOfBirthInput,
      this.addressInput, this.postcodeInput, this.cityInput, this.stateInput,
      this.phoneInput, this.emailInput, this.passwordInput
    ];

    for (const field of fields) {
      await field.clear();
    }
  }

  /**
   * Check if registration form is displayed
   */
  async isRegistrationFormDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.firstNameInput) && 
           await this.isElementVisible(this.emailInput) && 
           await this.isElementVisible(this.passwordInput);
  }
}
