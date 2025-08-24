# Toolshop Playwright Tests

Comprehensive test automation suite for the Toolshop application (https://practicesoftwaretesting.com/) using Playwright + TypeScript.

## Overview

This project contains 3 comprehensive test cases for testing the registration functionality in different ways:

1. **PT_REGISTRATION_registerWithCompleteValidData_userIsRegisteredSuccessfully** - Positive test with complete valid data
2. **NT_REGISTRATION_registerWithInvalidEmail_validationErrorDisplayed** - Negative tests with invalid data
3. **AT_REGISTRATION_registerWithMinimalRequiredData_userIsRegisteredSuccessfully** - Alternative test with minimal data

## Project Structure

```
toolshop-playwright-tests/
├── src/
│   ├── pages/
│   │   ├── base-page.ts           # Base page object class
│   │   └── registration-page.ts   # Registration page object
│   ├── fixtures/
│   │   └── test-fixtures.ts       # Custom test fixtures
│   ├── data/
│   │   └── test-users.ts          # Test data management
│   └── utils/
│       ├── global-setup.ts        # Global test setup
│       └── global-teardown.ts     # Global test teardown
├── tests/
│   ├── PT_REGISTRATION_registerWithCompleteValidData_userIsRegisteredSuccessfully.spec.ts
│   ├── NT_REGISTRATION_registerWithInvalidEmail_validationErrorDisplayed.spec.ts
│   └── AT_REGISTRATION_registerWithMinimalRequiredData_userIsRegisteredSuccessfully.spec.ts
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Dependencies and scripts
```

## Test Cases

### 1. Positive Registration Test (PT)
- **File**: `PT_REGISTRATION_registerWithCompleteValidData_userIsRegisteredSuccessfully.spec.ts`
- **Purpose**: Tests successful user registration with complete valid data
- **Covers**: Full registration flow with all fields populated
- **Assertions**: Successful registration message and proper redirect

### 2. Negative Registration Tests (NT)
- **File**: `NT_REGISTRATION_registerWithInvalidEmail_validationErrorDisplayed.spec.ts`
- **Purpose**: Tests registration failure scenarios
- **Covers**: 
  - Invalid email formats
  - Weak passwords
  - Empty required fields
- **Assertions**: Appropriate validation error messages

### 3. Alternative Registration Test (AT)
- **File**: `AT_REGISTRATION_registerWithMinimalRequiredData_userIsRegisteredSuccessfully.spec.ts`
- **Purpose**: Tests alternative registration scenarios
- **Covers**:
  - Minimal required data registration
  - Optional fields validation
  - International name characters
- **Assertions**: Successful registration with minimal data

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Playwright Browsers**
   ```bash
   npm run install:browsers
   ```

3. **Run Tests**
   ```bash
   # All tests
   npm test
   
   # Specific test types
   npm run test:registration
   npm run test:positive
   npm run test:negative
   npm run test:alternative
   
   # Specific browsers
   npm run test:chromium
   npm run test:firefox
   npm run test:webkit
   npm run test:mobile
   ```

4. **Debug Tests**
   ```bash
   # Debug mode
   npm run test:debug
   
   # Headed mode
   npm run test:headed
   
   # UI mode
   npm run test:ui
   ```

5. **View Reports**
   ```bash
   npm run report
   ```

## Test Naming Convention

Following the established pattern: `<Type>_<MODULE>_<action>_<assertion>`

- **Types**: PT (Positive), NT (Negative), AT (Alternative)
- **Module**: REGISTRATION
- **Action**: registerWithCompleteValidData, registerWithInvalidEmail, etc.
- **Assertion**: userIsRegisteredSuccessfully, validationErrorDisplayed, etc.

## Features

### Senior Test Automation Engineering Standards
- **Page Object Model**: Maintainable and reusable page objects
- **Type Safety**: Full TypeScript implementation with strict typing
- **Error Handling**: Comprehensive error handling with screenshots
- **Retry Mechanisms**: Automatic retry for flaky elements
- **Data Management**: Externalized test data with unique generation
- **Fixtures**: Custom test fixtures for dependency injection
- **Cross-Browser**: Support for Chromium, Firefox, WebKit, and mobile

### Test Design Patterns
- **Arrange-Act-Assert**: Clear test structure
- **Self-Documenting**: Descriptive test names and step descriptions
- **Independent Tests**: Each test can run in isolation
- **Data-Driven**: Parameterized tests for multiple scenarios
- **Failure Diagnostics**: Screenshots and traces on failure

## Configuration

### Playwright Configuration
- **Parallel Execution**: Tests run in parallel for speed
- **Multiple Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Retry Strategy**: 2 retries on CI, 0 locally
- **Reporting**: HTML, JSON, and JUnit reports
- **Artifacts**: Screenshots, videos, and traces on failure

### TypeScript Configuration
- **Strict Mode**: Full type checking enabled
- **Path Mapping**: Clean imports with @ aliases
- **ES2020**: Modern JavaScript features
- **Node Types**: Full Node.js type support

## Environment Variables

Create a `.env` file for environment-specific configuration:

```env
BASE_URL=https://practicesoftwaretesting.com
TEST_USERNAME=test.user@example.com
TEST_PASSWORD=secure_test_password
```

## CI/CD Integration

The test suite is designed for CI/CD environments:
- Parallel execution across browsers
- Artifact collection (screenshots, videos, traces)
- JUnit XML reports for CI integration
- Retry mechanism for flaky tests
- Environment-specific configuration

## Contributing

1. Follow the established naming convention
2. Use the Page Object Model pattern
3. Include appropriate error handling
4. Add test data to the data directory
5. Ensure tests are independent and can run in parallel
6. Include meaningful assertions and step descriptions

## Architecture Principles

Following senior test automation engineer standards:
- **Quality First**: Never compromise code quality for speed
- **Maintainability**: Code that future team members can understand
- **Scalability**: Solutions that work for 10 tests and 10,000 tests
- **Documentation**: Self-documenting code with meaningful comments
- **Continuous Improvement**: Regular refactoring and optimization
