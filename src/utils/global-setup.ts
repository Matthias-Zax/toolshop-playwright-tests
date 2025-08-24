import { FullConfig } from '@playwright/test';

/**
 * Global setup for Toolshop Playwright tests
 * Following senior test automation engineer standards
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting Toolshop test suite setup...');
  
  // Create necessary directories
  const fs = require('fs');
  const path = require('path');
  
  const directories = [
    'test-results',
    'screenshots',
    'videos',
    'traces'
  ];
  
  directories.forEach(dir => {
    const dirPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`📁 Created directory: ${dir}`);
    }
  });
  
  // Environment validation
  const requiredEnvVars = ['BASE_URL'];
  const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);
  
  if (missingEnvVars.length > 0) {
    console.log(`⚠️  Missing environment variables: ${missingEnvVars.join(', ')}`);
    console.log('Using default values for missing variables');
  }
  
  // Set default BASE_URL if not provided
  if (!process.env.BASE_URL) {
    process.env.BASE_URL = 'https://practicesoftwaretesting.com';
  }
  
  console.log(`🌐 Base URL: ${process.env.BASE_URL}`);
  console.log('✅ Global setup completed successfully');
}

export default globalSetup;
