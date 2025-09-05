require('dotenv').config();

const environments = {
  dev: {
    baseUrl: process.env.BASE_URL_DEV,
    apiUrl: process.env.API_URL_DEV,
    user: {
      email: process.env.USER_EMAIL_DEV,
      password: process.env.USER_PASSWORD_DEV
    }
  },
  stage: {
    baseUrl: process.env.BASE_URL_STAGE,
    apiUrl: process.env.API_URL_STAGE, 
    user: {
      email: process.env.USER_EMAIL_STAGE,
      password: process.env.USER_PASSWORD_STAGE
    }
  },
  aqa: {
    baseUrl: process.env.BASE_URL_AQA,
    apiUrl: process.env.API_URL_AQA,
    user: {
      email: process.env.USER_EMAIL_AQA,
      password: process.env.USER_PASSWORD_AQA
    }
  }
};

// Get current environment from .env or default to 'aqa'
const currentEnv = process.env.ENV || 'aqa';

// Validate environment
if (!environments[currentEnv]) {
  throw new Error(`Invalid environment: ${currentEnv}. Must be one of: ${Object.keys(environments).join(', ')}`);
}

// Export config for current environment
module.exports = {
  ...environments[currentEnv],
  environment: currentEnv,
  headless: process.env.HEADLESS !== 'false',
  slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0,
  // Add all environments for reference if needed
  allEnvironments: environments
};