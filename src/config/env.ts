import dotenv from 'dotenv';
import path from 'path';

// Load environment variables based on NODE_ENV
const nodeEnv = process.env.NODE_ENV || 'development';

// Load the appropriate .env file
if (nodeEnv === 'production') {
  dotenv.config({ path: path.resolve(process.cwd(), '.env.production') });
} else {
  dotenv.config({ path: path.resolve(process.cwd(), '.env.development') });
}

// Fallback to .env if specific file doesn't exist
dotenv.config();

interface EnvConfig {
  NODE_ENV: 'development' | 'production';
  PORT: number;
  API_VERSION: string;
  LOG_LEVEL: string;
  CORS_ORIGIN: string;
  DB_TYPE: 'mongodb' | 'postgresql' | 'mysql' | 'sqlite';
  DB_HOST: string;
  DB_PORT: number;
  DB_NAME: string;
  DB_USER?: string;
  DB_PASSWORD?: string;
  DB_URI?: string;
}

const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (!value && !defaultValue) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value as string;
};

export const config: EnvConfig = {
  NODE_ENV: (nodeEnv as 'development' | 'production') || 'development',
  PORT: parseInt(getEnvVar('PORT', '3000'), 10),
  API_VERSION: getEnvVar('API_VERSION', 'v1'),
  LOG_LEVEL: getEnvVar('LOG_LEVEL', nodeEnv === 'production' ? 'info' : 'debug'),
  CORS_ORIGIN: getEnvVar('CORS_ORIGIN', nodeEnv === 'production' ? '*' : 'http://localhost:3000'),
  DB_TYPE: (getEnvVar('DB_TYPE', 'mongodb') as 'mongodb' | 'postgresql' | 'mysql' | 'sqlite'),
  DB_HOST: getEnvVar('DB_HOST', 'localhost'),
  DB_PORT: parseInt(getEnvVar('DB_PORT', '27017'), 10),
  DB_NAME: getEnvVar('DB_NAME', 'express_db'),
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_URI: process.env.DB_URI,
};

export const isDevelopment = config.NODE_ENV === 'development';
export const isProduction = config.NODE_ENV === 'production';
