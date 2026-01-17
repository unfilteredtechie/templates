import mongoose, { Connection } from 'mongoose';
import { DatabaseConfig, DatabaseConnection, buildDatabaseUri, getDatabaseOptions } from '../config/database';
import { logger } from '../utils/logger';

class MongoDBConnection implements DatabaseConnection {
  private connection: Connection | null = null;
  private config: DatabaseConfig;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  async connect(): Promise<void> {
    try {
      if (this.isConnected()) {
        logger.warn('MongoDB is already connected');
        return;
      }

      const uri = buildDatabaseUri(this.config);
      const options = getDatabaseOptions(this.config) as mongoose.ConnectOptions;

      await mongoose.connect(uri, options);
      this.connection = mongoose.connection;

      this.connection.on('connected', () => {
        logger.info('✅ MongoDB connected successfully');
      });

      this.connection.on('error', (error: Error) => {
        logger.error('MongoDB connection error:', error);
      });

      this.connection.on('disconnected', () => {
        logger.warn('MongoDB disconnected');
      });

      // Handle process termination
      process.on('SIGINT', async () => {
        await this.disconnect();
        process.exit(0);
      });

      logger.info(`📦 MongoDB connected to: ${this.config.name}`);
    } catch (error) {
      logger.error('Failed to connect to MongoDB:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        this.connection = null;
        logger.info('MongoDB disconnected');
      }
    } catch (error: unknown) {
      logger.error('Error disconnecting from MongoDB:', error);
      throw error;
    }
  }

  isConnected(): boolean {
    return this.connection?.readyState === 1;
  }

  getConnection(): Connection {
    if (!this.connection) {
      throw new Error('MongoDB is not connected');
    }
    return this.connection;
  }
}

export default MongoDBConnection;
