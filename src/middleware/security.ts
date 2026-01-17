import { Request, Response, NextFunction } from 'express';
import { config, isProduction, isDevelopment } from '../config/env';

export const securityHeaders = (_req: Request, res: Response, next: NextFunction): void => {
  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

  if (isProduction) {
    res.setHeader('Content-Security-Policy', "default-src 'self'");
  }

  next();
};

export const corsHandler = (req: Request, res: Response, next: NextFunction): void => {
  const origin = req.headers.origin;

  if (isDevelopment || (origin && config.CORS_ORIGIN.includes(origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin || config.CORS_ORIGIN);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }

  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }

  next();
};
