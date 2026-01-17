# Project Structure

This document describes the production-ready folder structure for this React application.

## Folder Structure

```
src/
├── assets/              # Static assets (images, icons, etc.)
├── components/          # Reusable React components
│   ├── ui/             # UI components (Button, Input, Card, etc.)
│   ├── layout/         # Layout-specific components
│   ├── common/         # Common shared components
│   └── index.ts        # Component exports
├── pages/              # Page components (route-level components)
├── layouts/            # Layout components (AppLayout, AuthLayout, etc.)
├── routes/             # Route configuration
│   └── index.tsx       # Router setup
├── hooks/              # Custom React hooks
│   └── index.ts        # Hook exports
├── contexts/           # React Context providers
│   └── index.ts        # Context exports
├── services/           # API services and external integrations
├── utils/              # Utility functions and helpers
├── types/              # TypeScript type definitions
├── constants/          # Application constants
├── App.tsx             # Root component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Folder Descriptions

### `/components`

Reusable UI components that can be used across the application.

- **ui/**: Basic UI components (Button, Input, Modal, etc.)
- **layout/**: Components specific to layouts
- **common/**: Shared components used in multiple places

### `/pages`

Page-level components that correspond to routes. Each page represents a full route.

### `/layouts`

Layout components that wrap pages and provide consistent structure (navigation, footer, etc.)

### `/routes`

Route configuration using React Router v7. Defines all application routes.

### `/hooks`

Custom React hooks for reusable logic (useLocalStorage, useAuth, etc.)

### `/contexts`

React Context providers for global state management.

### `/services`

API services, HTTP clients, and external service integrations.

### `/utils`

Pure utility functions that don't depend on React (formatters, validators, etc.)

### `/types`

TypeScript type definitions and interfaces shared across the application.

### `/constants`

Application-wide constants (API endpoints, configuration values, etc.)

## Best Practices

1. **Component Organization**: Keep components small and focused on a single responsibility
2. **Type Safety**: Use TypeScript types for all props and function parameters
3. **Code Splitting**: Use React.lazy() for route-based code splitting
4. **Environment Variables**: Access via `import.meta.env.VITE_*`
5. **Imports**: Use index.ts files for cleaner imports
6. **Naming**: Use PascalCase for components, camelCase for functions and variables
