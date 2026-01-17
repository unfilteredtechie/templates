// Application constants

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'React App'
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
export const IS_DEVELOPMENT = import.meta.env.VITE_APP_ENV === 'development'
export const IS_PRODUCTION = import.meta.env.VITE_APP_ENV === 'production'

// API endpoints
export const API_ENDPOINTS = {
  USERS: '/users',
  AUTH: '/auth',
} as const

// Route paths
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
} as const
