import express, { Express, Request, Response, NextFunction } from 'express';
import { config } from './config/env';
import { logger } from './utils/logger';
import { errorHandler } from './utils/errorHandler';
import { securityHeaders, corsHandler } from './middleware/security';

const app: Express = express();

// Security middleware
app.use(securityHeaders);
app.use(corsHandler);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
  logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });
  next();
});

// Health check route
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    environment: config.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Root route
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Welcome to Node.js Express TypeScript API',
    status: 'running',
    environment: config.NODE_ENV,
    version: config.API_VERSION,
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.get(`/api/${config.API_VERSION}/status`, (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'API is running',
    environment: config.NODE_ENV,
    version: config.API_VERSION,
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found',
      path: req.path,
    },
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
