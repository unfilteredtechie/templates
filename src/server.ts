import app from './app';
import { config } from './config/env';
import { logger } from './utils/logger';
import { connectDatabase, disconnectDatabase } from './database';

// Initialize server
const startServer = async (): Promise<void> => {
  try {
    // Connect to database first
    await connectDatabase();

    // Start HTTP server
    const server = app.listen(config.PORT, () => {
      logger.info(`🚀 Server is running on http://localhost:${config.PORT}`);
      logger.info(`📝 Environment: ${config.NODE_ENV}`);
      logger.info(`📦 API Version: ${config.API_VERSION}`);
      logger.info(`🔍 Log Level: ${config.LOG_LEVEL}`);
    });

    // Graceful shutdown
    const gracefulShutdown = async (signal: string): Promise<void> => {
      logger.info(`${signal} received. Starting graceful shutdown...`);

      server.close(async () => {
        logger.info('HTTP server closed');

        // Disconnect from database
        try {
          await disconnectDatabase();
        } catch (error) {
          logger.error('Error disconnecting from database:', error);
        }

        process.exit(0);
      });

      // Force close after 10 seconds
      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    // Handle termination signals
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // Handle uncaught exceptions
    process.on('uncaughtException', async (error: Error) => {
      logger.error('Uncaught Exception', error);
      await gracefulShutdown('uncaughtException');
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', async (reason: unknown) => {
      logger.error('Unhandled Rejection', reason);
      await gracefulShutdown('unhandledRejection');
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();
