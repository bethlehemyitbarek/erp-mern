// Central env-driven config for the manufacturing service.
export default {
  service: 'manufacturing',
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 8010,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/erp_manufacturing',
  gatewayUrl: process.env.GATEWAY_URL || 'http://localhost:8000',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
    max: Number(process.env.RATE_LIMIT_MAX) || 600,
  },
};
