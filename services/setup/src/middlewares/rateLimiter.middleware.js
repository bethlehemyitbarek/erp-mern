// Fixed-window per-IP rate limiter. Tuned via RATE_LIMIT_MAX /
// RATE_LIMIT_WINDOW_MS env vars (see config/config.js).
import { rateLimiter } from '@erp/doc-engine/middlewares.js';
export default rateLimiter();
