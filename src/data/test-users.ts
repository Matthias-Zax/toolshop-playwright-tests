/**
 * Test data for user registration scenarios
 * Following senior test automation engineer data management standards
 */

export interface UserData {
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  address?: string;
  postcode?: string;
  city?: string;
  state?: string;
  country?: string;
  phone?: string;
  email: string;
  password: string;
}

export interface MinimalUserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

/**
 * Valid user data for positive test scenarios
 */
export const validUserData: UserData = {
  firstName: 'John',
  lastName: 'Doe',
  dateOfBirth: '1990-01-15',
  address: '123 Main Street',
  postcode: '12345',
  city: 'New York',
  state: 'NY',
  country: 'US',
  phone: '+1-555-123-4567',
  email: `test.user.${Date.now()}@example.com`, // Dynamic email to avoid conflicts
  password: 'SecurePass123!'
};

/**
 * Minimal valid user data for alternative registration
 */
export const minimalValidUserData: MinimalUserData = {
  firstName: 'Jane',
  lastName: 'Smith',
  email: `minimal.user.${Date.now()}@example.com`,
  password: 'MinimalPass123!'
};

/**
 * Invalid user data for negative test scenarios
 */
export const invalidUserData = {
  // Invalid email formats
  invalidEmailFormats: [
    'invalid-email',
    'invalid@',
    '@invalid.com',
    'invalid..email@test.com',
    'invalid email@test.com'
  ],
  
  // Weak passwords
  weakPasswords: [
    '123',           // Too short
    'password',      // No numbers/special chars
    '12345678',      // Only numbers
    'PASSWORD',      // Only uppercase
    'pass word'      // Contains space
  ],
  
  // Invalid user with multiple issues
  completelyInvalid: {
    firstName: '',
    lastName: '',
    email: 'invalid-email',
    password: '123'
  },
  
  // User with invalid email but valid other fields
  invalidEmailUser: {
    firstName: 'Invalid',
    lastName: 'Email',
    email: 'invalid-email-format',
    password: 'ValidPass123!'
  },
  
  // User with weak password but valid other fields
  weakPasswordUser: {
    firstName: 'Weak',
    lastName: 'Password',
    email: `weak.password.${Date.now()}@example.com`,
    password: '123'
  }
};

/**
 * Generate unique user data for each test run
 */
export function generateUniqueUserData(baseData: Partial<UserData> = {}): UserData {
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 8);
  
  return {
    firstName: baseData.firstName || 'Test',
    lastName: baseData.lastName || 'User',
    dateOfBirth: baseData.dateOfBirth || '1990-01-01',
    address: baseData.address || '123 Test Street',
    postcode: baseData.postcode || '12345',
    city: baseData.city || 'Test City',
    state: baseData.state || 'TS',
    country: baseData.country || 'US',
    phone: baseData.phone || '+1-555-000-0000',
    email: baseData.email || `test.${randomId}.${timestamp}@example.com`,
    password: baseData.password || 'TestPass123!'
  };
}

/**
 * Generate unique minimal user data
 */
export function generateUniqueMinimalUserData(baseData: Partial<MinimalUserData> = {}): MinimalUserData {
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 8);
  
  return {
    firstName: baseData.firstName || 'Minimal',
    lastName: baseData.lastName || 'User',
    email: baseData.email || `minimal.${randomId}.${timestamp}@example.com`,
    password: baseData.password || 'MinimalPass123!'
  };
}
