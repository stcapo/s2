/**
 * API Gateway Configuration
 * Routes, rate limiting, authentication
 * Charset: UTF-8mb4
 */

export interface ServiceRoute {
  path: string;
  service: string;
  port: number;
  methods: string[];
}

export const SERVICE_ROUTES: ServiceRoute[] = [
  // User Service
  { path: '/users', service: 'user-service', port: 3003, methods: ['GET', 'POST', 'PUT', 'DELETE'] },
  { path: '/auth', service: 'user-service', port: 3003, methods: ['POST'] },

  // Questionnaire Service
  { path: '/questionnaires', service: 'questionnaire-service', port: 3001, methods: ['GET', 'POST', 'PUT', 'DELETE'] },

  // Response Service
  { path: '/responses', service: 'response-service', port: 3002, methods: ['GET', 'POST', 'DELETE'] },

  // Analytics Service
  { path: '/analytics', service: 'analytics-service', port: 3004, methods: ['GET', 'POST', 'DELETE'] },

  // Export Service
  { path: '/exports', service: 'export-service', port: 3005, methods: ['GET', 'POST', 'DELETE'] },

  // File Service
  { path: '/files', service: 'file-service', port: 3006, methods: ['GET', 'POST', 'DELETE'] },

  // Notification Service
  { path: '/notifications', service: 'notification-service', port: 3007, methods: ['GET', 'POST', 'DELETE'] },
];

export const RATE_LIMIT_CONFIG = {
  // Per IP address
  publicEndpoints: {
    windowMs: 60 * 1000, // 1 minute
    max: 1000, // 1000 requests per minute
  },
  authEndpoints: {
    windowMs: 60 * 1000,
    max: 100, // 100 requests per minute
  },

  // Per user (authenticated)
  standardUser: {
    windowMs: 60 * 1000,
    max: 5000, // 5000 requests per minute
  },
  premiumUser: {
    windowMs: 60 * 1000,
    max: 10000, // 10000 requests per minute
  },
  adminUser: {
    windowMs: 60 * 1000,
    max: 50000, // 50000 requests per minute
  },

  // Per endpoint
  responseSubmission: {
    windowMs: 60 * 1000,
    max: 100, // 100 submissions per minute per user
  },
  exportRequest: {
    windowMs: 60 * 1000,
    max: 10, // 10 exports per minute per user
  },
};

export const CORS_CONFIG = {
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

export const JWT_CONFIG = {
  secret: process.env.JWT_SECRET || 'your_jwt_secret_key',
  expiresIn: process.env.JWT_EXPIRATION || '86400s', // 24 hours
};

