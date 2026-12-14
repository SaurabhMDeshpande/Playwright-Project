// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
   retries :1,
  timeout: 30 * 1000,
  expect: {
  
    timeout: 5000
  },
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  

  /* Configure projects for major browsers */
 use: {

    browserName : 'chromium',
    headless : !!process.env.CI, // headless in Docker/CI, headed locally
    screenshot : 'on',
    trace : 'on',//off,on
    
    
    
  },





});

