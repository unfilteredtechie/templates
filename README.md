# Express TypeScript Backend

A production-ready Node.js backend template using Express.js with TypeScript support, featuring development and production modes with proper environment management.

## 🚀 Quick Start

Get up and running in 3 simple steps:

### Step 1: Clone the Repository

```bash
git clone <repository-url>
```

**Note:** Replace `<repository-url>` with your actual repository URL.

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Setup Environment & Run

```bash
# Copy environment template
cp .env.example .env.development
cp .env.example .env.production

# Start development server
npm run dev
```

That's it! Your server will be running at **http://localhost:3000**

> **Prerequisites:** Make sure you have Node.js (v18 or higher) and npm installed.

---

## Features

- ✅ **TypeScript** - Full TypeScript support with strict type checking and production optimizations
- ✅ **Express.js** - Fast, unopinionated web framework
- ✅ **Environment Management** - Separate configurations for development and production
- ✅ **Development Tools** - Hot reload with `ts-node-dev`
- ✅ **Production Ready** - Graceful shutdown, error handling, logging, security headers
- ✅ **Code Quality** - ESLint and Prettier configured
- ✅ **Structured Architecture** - Organized folder structure with config, utils, middleware
- ✅ **Type Safety** - Complete type definitions for Express

## Project Structure

```
express-ts-backend/
├── src/
│   ├── app.ts              # Express app configuration
│   ├── server.ts           # Server startup and graceful shutdown
│   ├── config/
│   │   └── env.ts          # Environment configuration
│   ├── middleware/
│   │   └── security.ts     # Security headers and CORS
│   └── utils/
│       ├── logger.ts        # Custom logger utility
│       └── errorHandler.ts # Error handling utilities
├── dist/                   # Compiled JavaScript (generated)
├── .env.example            # Environment variables template
├── .env.development        # Development environment variables
├── .env.production         # Production environment variables
├── .eslintrc.js            # ESLint configuration
├── .prettierrc             # Prettier configuration
├── .eslintignore           # ESLint ignore patterns
├── .prettierignore         # Prettier ignore patterns
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── DEPLOYMENT.md           # Deployment guide
```

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

To check if you have them installed:
```bash
node --version
npm --version
```

### Detailed Installation Steps

If you need more detailed setup instructions:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd express-ts-backend
   ```

2. **Install all dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   ```bash
   # Copy the example environment file
   cp .env.example .env.development
   cp .env.example .env.production
   ```

4. **Configure your environment (optional):**
   - Edit `.env.development` for development settings
   - Edit `.env.production` for production settings
   - The template works with default values, so you can skip this step initially

## Running the Application

> **Quick Start:** If you just want to run it immediately, use `npm run dev` (see [Quick Start](#-quick-start) above)

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

**What happens:**
- ✅ Server starts with hot reload enabled
- ✅ Uses development environment variables (`.env.development`)
- ✅ Debug logging enabled
- ✅ Automatically watches for file changes
- ✅ Server runs at **http://localhost:3000**

**Test it:** Open your browser and visit `http://localhost:3000` or `http://localhost:3000/health`

### Production Mode

1. **Build the project:**
   ```bash
   npm run build:prod
   ```

2. **Start production server:**
   ```bash
   npm start
   ```

This will:
- Use production environment variables (`.env.production`)
- Run optimized compiled JavaScript
- Enable production logging (info level)
- Apply production security settings

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Build TypeScript to JavaScript (development) |
| `npm run build:prod` | Build for production with optimizations |
| `npm start` | Start production server |
| `npm run start:dev` | Start development build |
| `npm run lint` | Check code quality with ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run type-check` | Type check without building |
| `npm run clean` | Remove dist folder |

## Environment Modes

The project supports **two modes only**:

### Development Mode
- **NODE_ENV**: `development`
- **Logging**: Debug level
- **Hot Reload**: Enabled
- **CORS**: Permissive for local development
- **Source Maps**: Enabled

### Production Mode
- **NODE_ENV**: `production`
- **Logging**: Info level
- **Optimizations**: Enabled
- **CORS**: Configurable origins
- **Security**: Enhanced headers

## API Endpoints

- `GET /` - Welcome message and API information
- `GET /health` - Health check endpoint with uptime
- `GET /api/v1/status` - API status endpoint

## Environment Variables

### Required
- `NODE_ENV` - `development` or `production`
- `PORT` - Server port (default: 3000)

### Optional
- `API_VERSION` - API version prefix (default: v1)
- `LOG_LEVEL` - Logging level: `debug`, `info`, `warn`, `error`
- `CORS_ORIGIN` - Allowed CORS origins

## Production Features

- ✅ **Graceful Shutdown** - Handles SIGTERM and SIGINT signals
- ✅ **Error Handling** - Centralized error handling with custom error classes
- ✅ **Logging** - Structured logging with configurable levels
- ✅ **Security Headers** - XSS protection, content type options, frame options
- ✅ **CORS** - Configurable CORS for production
- ✅ **Request Logging** - Logs all incoming requests
- ✅ **Type Safety** - Full TypeScript with strict mode

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Docker
- PM2
- Heroku
- AWS/EC2
- And more...

## Customization

1. **Add Routes**: Create route files in `src/routes/` and import them in `src/app.ts`
2. **Add Middleware**: Add custom middleware in `src/middleware/`
3. **Add Controllers**: Organize business logic in `src/controllers/`
4. **Add Services**: Business logic services in `src/services/`
5. **Database**: Add your preferred database (MongoDB, PostgreSQL, etc.)

## Development vs Production Paths

### Development Deployment
- Local development: `npm run dev`
- Development build: `npm run build && npm run start:dev`
- Uses `.env.development`

### Production Deployment
- Production build: `npm run build:prod`
- Production start: `npm start`
- Uses `.env.production`

## License

MIT
