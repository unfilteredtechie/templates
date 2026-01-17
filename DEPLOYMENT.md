# Deployment Guide

This guide covers deployment strategies for both development and production environments.

## Environment Modes

This project supports two modes:
- **Development**: For local development and testing
- **Production**: For production deployment

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- TypeScript installed globally (optional)

## Development Deployment

### Local Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env.development
   # Edit .env.development with your development settings
   ```

3. **Run in Development Mode**
   ```bash
   npm run dev
   ```
   This will:
   - Start the server with hot-reload
   - Use development environment variables
   - Enable debug logging
   - Watch for file changes

### Development Build

1. **Build for Development**
   ```bash
   npm run build
   ```

2. **Run Development Build**
   ```bash
   npm run start:dev
   ```

## Production Deployment

### Build Process

1. **Install Dependencies (Production Only)**
   ```bash
   npm ci --only=production
   ```

2. **Build TypeScript**
   ```bash
   npm run build:prod
   ```
   This creates optimized production build in `dist/` folder.

3. **Verify Build**
   ```bash
   ls -la dist/
   ```
   You should see compiled JavaScript files.

### Running in Production

1. **Set Environment Variables**
   ```bash
   export NODE_ENV=production
   # Or use .env.production file
   ```

2. **Start Production Server**
   ```bash
   npm start
   ```

### Production Environment Variables

Create `.env.production` file with production values:

```env
NODE_ENV=production
PORT=3000
API_VERSION=v1
LOG_LEVEL=info
CORS_ORIGIN=https://yourdomain.com
```

## Deployment Platforms

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build:prod

FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/.env.production ./.env.production
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t express-ts-backend .
docker run -p 3000:3000 express-ts-backend
```

### PM2 Deployment

1. **Install PM2**
   ```bash
   npm install -g pm2
   ```

2. **Start with PM2**
   ```bash
   NODE_ENV=production pm2 start dist/server.js --name express-api
   ```

3. **PM2 Ecosystem File** (`ecosystem.config.js`):
   ```javascript
   module.exports = {
     apps: [{
       name: 'express-api',
       script: './dist/server.js',
       instances: 'max',
       exec_mode: 'cluster',
       env: {
         NODE_ENV: 'production',
         PORT: 3000
       }
     }]
   };
   ```

### Heroku Deployment

1. **Set Buildpack**
   ```bash
   heroku buildpacks:set heroku/nodejs
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set PORT=3000
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

### AWS/EC2 Deployment

1. **SSH into EC2 instance**
2. **Clone repository**
3. **Install dependencies and build**
   ```bash
   npm ci
   npm run build:prod
   ```
4. **Use PM2 or systemd to run the application**

## Environment Variables

### Required Variables

- `NODE_ENV`: `development` or `production`
- `PORT`: Server port (default: 3000)

### Optional Variables

- `API_VERSION`: API version prefix (default: v1)
- `LOG_LEVEL`: Logging level (debug, info, warn, error)
- `CORS_ORIGIN`: Allowed CORS origins

## Health Checks

The application provides health check endpoints:

- `GET /health` - Basic health check
- `GET /` - Root endpoint with API info
- `GET /api/v1/status` - API status

## Monitoring

### Logs

- Development: Console logs with debug level
- Production: Console logs with info level (can be redirected to log files)

### Process Management

Use PM2 or similar process managers for:
- Automatic restarts
- Log management
- Cluster mode
- Monitoring

## Security Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure proper CORS origins
- [ ] Use HTTPS in production
- [ ] Set secure environment variables
- [ ] Enable rate limiting (if needed)
- [ ] Configure firewall rules
- [ ] Use process manager (PM2/systemd)
- [ ] Set up monitoring and alerts

## Troubleshooting

### Build Issues

```bash
# Clean and rebuild
npm run clean
npm run build:prod
```

### Port Already in Use

```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9
```

### Environment Variables Not Loading

- Ensure `.env.production` exists for production
- Check file permissions
- Verify variable names match config

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm run build:prod` | Build for production |
| `npm start` | Start production server |
| `npm run start:dev` | Start development build |
| `npm run lint` | Check code quality |
| `npm run format` | Format code |
