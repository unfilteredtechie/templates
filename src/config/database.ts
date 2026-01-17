import { config, isProduction } from './env';
import { logger } from '../utils/logger';

export type DatabaseType = 'mongodb' | 'postgresql' | 'mysql' | 'sqlite';

export interface DatabaseConfig {
  type: DatabaseType;
  host: string;
  port: number;
  name: string;
  user?: string;
  password?: string;
  uri?: string;
}

export interface DatabaseConnection {
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  isConnected: () => boolean;
}

/**
 * Get database configuration based on environment
 */
export const getDatabaseConfig = (): DatabaseConfig => {
  return {
    type: config.DB_TYPE,
    host: config.DB_HOST,
    port: config.DB_PORT,
    name: config.DB_NAME,
    user: config.DB_USER,
    password: config.DB_PASSWORD,
    uri: config.DB_URI,
  };
};

/**
 * Build database connection URI based on database type
 */
export const buildDatabaseUri = (dbConfig: DatabaseConfig): string => {
  // If URI is provided, use it directly
  if (dbConfig.uri) {
    return dbConfig.uri;
  }

  const { type, host, port, name, user, password } = dbConfig;

  switch (type) {
    case 'mongodb':
      if (user && password) {
        return `mongodb://${user}:${password}@${host}:${port}/${name}?authSource=admin`;
      }
      return `mongodb://${host}:${port}/${name}`;

    case 'postgresql':
      if (user && password) {
        return `postgresql://${user}:${password}@${host}:${port}/${name}`;
      }
      return `postgresql://${host}:${port}/${name}`;

    case 'mysql':
      if (user && password) {
        return `mysql://${user}:${password}@${host}:${port}/${name}`;
      }
      return `mysql://${host}:${port}/${name}`;

    case 'sqlite':
      return `sqlite:${name}.db`;

    default:
      throw new Error(`Unsupported database type: ${type}`);
  }
};

/**
 * Get database connection options based on database type
 */
export const getDatabaseOptions = (dbConfig: DatabaseConfig): Record<string, unknown> => {
  switch (dbConfig.type) {
    case 'mongodb':
      // Modern mongoose doesn't need useNewUrlParser or useUnifiedTopology
      return {
        retryWrites: true,
        w: 'majority',
      };

    case 'postgresql':
      return {
        ssl: isProduction ? { rejectUnauthorized: false } : false,
      };

    case 'mysql':
      return {
        ssl: isProduction ? { rejectUnauthorized: false } : false,
      };

    case 'sqlite':
      return {
        storage: `${dbConfig.name}.db`,
      };

    default:
      return {};
  }
};

/**
 * Log database configuration (without sensitive data)
 */
export const logDatabaseConfig = (dbConfig: DatabaseConfig): void => {
  logger.info('Database Configuration:', {
    type: dbConfig.type,
    host: dbConfig.host,
    port: dbConfig.port,
    name: dbConfig.name,
    hasCredentials: !!(dbConfig.user && dbConfig.password),
    hasUri: !!dbConfig.uri,
  });
};
