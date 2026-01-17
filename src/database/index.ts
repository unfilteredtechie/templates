import { DatabaseConnection, getDatabaseConfig, logDatabaseConfig } from '../config/database';
import { logger } from '../utils/logger';
import MongoDBConnection from './mongodb';

// Placeholder for future SQL database connections
// import PostgreSQLConnection from './postgresql';
// import MySQLConnection from './mysql';
// import SQLiteConnection from './sqlite';

let dbConnection: DatabaseConnection | null = null;

/**
 * Initialize database connection based on configuration
 */
export const connectDatabase = async (): Promise<void> => {
  try {
    const dbConfig = getDatabaseConfig();
    logDatabaseConfig(dbConfig);

    switch (dbConfig.type) {
      case 'mongodb':
        dbConnection = new MongoDBConnection(dbConfig);
        await dbConnection.connect();
        break;

      // Future SQL database support
      // case 'postgresql':
      //   dbConnection = new PostgreSQLConnection(dbConfig);
      //   await dbConnection.connect();
      //   break;

      // case 'mysql':
      //   dbConnection = new MySQLConnection(dbConfig);
      //   await dbConnection.connect();
      //   break;

      // case 'sqlite':
      //   dbConnection = new SQLiteConnection(dbConfig);
      //   await dbConnection.connect();
      //   break;

      default:
        throw new Error(`Database type "${dbConfig.type}" is not yet implemented`);
    }

    logger.info(`✅ Database (${dbConfig.type}) connected successfully`);
  } catch (error) {
    logger.error('Failed to initialize database connection:', error);
    throw error;
  }
};

/**
 * Disconnect from database
 */
export const disconnectDatabase = async (): Promise<void> => {
  try {
    if (dbConnection) {
      await dbConnection.disconnect();
      dbConnection = null;
      logger.info('Database disconnected');
    }
  } catch (error) {
    logger.error('Error disconnecting from database:', error);
    throw error;
  }
};

/**
 * Get current database connection
 */
export const getDatabaseConnection = (): DatabaseConnection => {
  if (!dbConnection) {
    throw new Error('Database is not connected. Call connectDatabase() first.');
  }
  return dbConnection;
};

/**
 * Check if database is connected
 */
export const isDatabaseConnected = (): boolean => {
  return dbConnection?.isConnected() ?? false;
};
