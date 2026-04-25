// config/env.config.ts
import 'dotenv/config';
import process from 'process';

export const ENV = {
  QA: {
    url: 'https://saucedemo.com',
    username: process.env.QA_USERNAME || 'standard_user',
    password: process.env.QA_PASSWORD || 'secret_sauce',
  },
  STAGING: {
    url: 'https://saucedemo.com',
    username: process.env.STAGING_USERNAME || 'standard_user',
    password: process.env.STAGING_PASSWORD || 'secret_sauce',
  },
};

// Determine which environment to use based on a command line variable
console.log('Current TEST_ENV:', process.env.TEST_ENV);
const currentEnv = (process.env.TEST_ENV || 'QA') as keyof typeof ENV;
export const config = ENV[currentEnv];