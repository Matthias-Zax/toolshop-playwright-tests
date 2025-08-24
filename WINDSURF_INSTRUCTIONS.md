# Toolshop Playwright Tests - Windsurf Instructions

## Project Overview
This project contains Playwright + TypeScript test automation for the Toolshop application. It follows standardized practices from the [windsurf-instruction-files](https://github.com/Matthias-Zax/windsurf-instruction-files) central repository.

## Central Instructions Reference
**Primary Reference**: https://github.com/Matthias-Zax/windsurf-instruction-files

This project implements the standardized Playwright + TypeScript architecture defined in the central instruction repository. All team members should familiarize themselves with the central guidelines before contributing.

## Project-Specific Implementation

### Test Naming Convention
Following the established pattern from the central repository:
```
<Type>_<MODULE>_<action>_<assertion>
```

**Types:**
- `PT` - Positive Test
- `NT` - Negative Test  
- `ET` - Exception Test
- `MT` - Misuse Test
- `AT` - Alternative Test

**Examples for Toolshop:**
- `PT_LOGIN_loginWithValidCredentials_userIsLoggedIn`
- `NT_CART_addInvalidProduct_errorMessageDisplayed`
- `ET_CHECKOUT_submitWithoutPayment_exceptionThrown`

### Project Structure
```
toolshop-playwright-tests/
├── src/
│   ├── pages/           # Page Object Model classes
│   ├── fixtures/        # Test fixtures and base test setup
│   ├── data/           # Test data (JSON/CSV)
│   └── utils/          # Helper utilities
├── tests/              # Test specifications
├── playwright.config.ts
└── package.json
```

### Toolshop-Specific Guidelines

#### Application Under Test
- **URL**: [Toolshop Application URL]
- **Test Environment**: [Environment details]
- **Key Modules**: LOGIN, CART, CHECKOUT, PRODUCT, USER_PROFILE

#### Page Objects
Extend `BasePage` and use semantic selectors:
```typescript
export class LoginPage extends BasePage {
  readonly usernameInput = this.page.getByTestId('username-input');
  readonly passwordInput = this.page.getByTestId('password-input');
  readonly loginButton = this.page.getByTestId('login-button');
}
```

#### Test Data Management
- Store test data in `src/data/` directory
- Use JSON format for structured data
- Environment-specific data in separate files
- Example: `src/data/users.json`, `src/data/products.json`

#### Fixtures
Create typed fixtures for common test dependencies:
```typescript
export const test = base.extend<{
  loginPage: LoginPage;
  cartPage: CartPage;
  testUser: User;
}>({
  // Fixture implementations
});
```

## Development Workflow

### Setup Instructions
1. **Install Dependencies**
   ```bash
   npm install
   npx playwright install
   ```

2. **Environment Configuration**
   - Copy `.env.example` to `.env`
   - Configure test environment URLs and credentials
   - Never commit actual credentials to repository

3. **Run Tests**
   ```bash
   # All tests
   npx playwright test
   
   # Specific module
   npx playwright test --grep "LOGIN"
   
   # Debug mode
   npx playwright test --debug
   ```

### Code Quality Standards
- **TypeScript**: Strict mode enabled
- **ESLint**: Follow project configuration
- **Prettier**: Auto-format on save
- **Pre-commit**: Run linting and formatting checks

### CI/CD Integration
- Tests run on pull requests
- Parallel execution across browsers
- Trace and video capture on failures
- Test reports published to GitHub Pages

## Security Guidelines

### Credential Management
- Use environment variables for sensitive data
- Store secrets in GitHub repository settings
- Never hardcode credentials in test files
- Use test-specific accounts, not production data

### Example .env Structure
```env
BASE_URL=https://toolshop-test.example.com
TEST_USERNAME=test.user@example.com
TEST_PASSWORD=secure_test_password
API_KEY=test_api_key_here
```

## Debugging and Reporting

### Local Debugging
- Use `--debug` flag for step-through debugging
- Enable trace viewer: `--trace on`
- Screenshot on failure: configured in playwright.config.ts

### Test Reports
- HTML reports generated automatically
- Trace files for failed tests
- Screenshots and videos available
- Allure reports for detailed analysis

## Contributing Guidelines

### Before Starting
1. Read the [central instruction repository](https://github.com/Matthias-Zax/windsurf-instruction-files)
2. Review existing page objects and test patterns
3. Check for existing test coverage of your feature

### Pull Request Process
1. Follow test naming conventions
2. Add appropriate test data files
3. Update page objects if UI changes
4. Ensure all tests pass locally
5. Include test execution screenshots in PR

### Code Review Checklist
- [ ] Test names follow convention
- [ ] Page objects use semantic selectors
- [ ] Test data externalized appropriately
- [ ] No hardcoded credentials or URLs
- [ ] Tests are independent and can run in parallel
- [ ] Appropriate assertions and error handling

## Maintenance

### Regular Tasks
- Update Playwright version monthly
- Review and update test data quarterly
- Refactor page objects when UI changes significantly
- Monitor test execution times and optimize slow tests

### Troubleshooting
- Check [central repository issues](https://github.com/Matthias-Zax/windsurf-instruction-files/issues)
- Review Playwright documentation for API changes
- Validate test environment availability
- Check for application updates that affect selectors

---

**Note**: This instruction file should be updated when project requirements change or when the central instruction repository is updated with new standards.
