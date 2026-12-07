import dotenv from 'dotenv';

dotenv.config();

function getEnv(key, defaultValue = null, required = false) {
  const value = process.env[key];

  if (!value && required) {
    throw new Error(`Environment variable ${key} is required`);
  }

  return value || defaultValue;
}

export const config = {
  // Server
  PORT: parseInt(getEnv('PORT', '3000'), 10),
  NODE_ENV: getEnv('NODE_ENV', 'development'),

  // Database
  SUPABASE_URL: getEnv('SUPABASE_URL'),
  SUPABASE_ANON_KEY: getEnv('SUPABASE_ANON_KEY'),

  // Email
  RESEND_API_KEY: getEnv('RESEND_API_KEY'),
  FROM_EMAIL: getEnv('FROM_EMAIL', 'onboarding@resend.dev'),
  THREE3_EMAIL: getEnv('THREE3_EMAIL', 'three.3agencyweb@gmail.com'),

  // Logging
  LOG_LEVEL: getEnv('LOG_LEVEL', 'info'),

  // Rate limiting
  RATE_LIMIT_MAX: parseInt(getEnv('RATE_LIMIT_MAX', '5'), 10),
  RATE_LIMIT_WINDOW_MS: parseInt(getEnv('RATE_LIMIT_WINDOW_MS', '60000'), 10),

  // CORS
  CORS_ORIGIN: getEnv('CORS_ORIGIN', 'http://localhost:3000'),

  // Utils
  isProduction: () => config.NODE_ENV === 'production',
  isDevelopment: () => config.NODE_ENV === 'development',
};

export function validateConfig() {
  const required = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'RESEND_API_KEY'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.warn(`⚠️ Missing: ${missing.join(', ')}`);
    console.warn('⚠️ Using fallback: local file storage');
  }

  return config;
}
