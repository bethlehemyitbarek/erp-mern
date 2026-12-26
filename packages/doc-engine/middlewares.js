// Standard middleware implementations shared by all services.
// Per-service files under middlewares/*.middleware.js re-export these so each
// service owns its chain (BKG standard layout) without duplicating code.
import crypto from 'node:crypto';

// Attach a request id (uuid v4) to req.requestId + x-request-id response header.
export function requestId() {
  return (req, res, next) => {
    req.requestId = req.get('x-request-id') || crypto.randomUUID();
    res.setHeader('x-request-id', req.requestId);
    next();
  };
}

// In-memory fixed-window rate limiter, keyed per client IP.
// Skips health checks. Env-tunable via RATE_LIMIT_MAX / RATE_LIMIT_WINDOW_MS.
const buckets = new Map();
export function rateLimiter({ windowMs = 60_000, max = 600 } = {}) {
  const W = Number(process.env.RATE_LIMIT_WINDOW_MS) || windowMs;
  const M = Number(process.env.RATE_LIMIT_MAX) || max;
  return (req, res, next) => {
    if (req.path.startsWith('/health')) return next();
    const key = req.ip || 'unknown';
    const now = Date.now();
    let b = buckets.get(key);
    if (!b || now - b.start > W) { b = { start: now, n: 0 }; buckets.set(key, b); }
    b.n++;
    res.setHeader('x-ratelimit-limit', M);
    res.setHeader('x-ratelimit-remaining', Math.max(0, M - b.n));
    if (b.n > M) return res.status(429).json({ exception: 'rate limit exceeded' });
    next();
  };
}

// Joi-less body validator: factory takes {field: 'required'|'string'|'number'|fn}.
// Returns 400 with the first violation (mirrors frappe.throw behaviour).
export function validate(rules = {}) {
  return (req, res, next) => {
    for (const [field, rule] of Object.entries(rules)) {
      const v = req.body?.[field];
      const fail =
        rule === 'required' ? v == null || v === ''
        : rule === 'string' ? v != null && typeof v !== 'string'
        : rule === 'number' ? v != null && typeof v !== 'number'
        : rule === 'array' ? v != null && !Array.isArray(v)
        : typeof rule === 'function' ? !rule(v)
        : false;
      if (fail) return res.status(400).json({ exception: `invalid ${field}` });
    }
    next();
  };
}

// Role guard: req.user.roles must include one of the given roles (Administrator always passes).
export function role(...roles) {
  return (req, res, next) => {
    const userRoles = req.user?.roles || [];
    if (userRoles.includes('Administrator') || roles.some((r) => userRoles.includes(r))) return next();
    res.status(403).json({ exception: `requires role: ${roles.join(' or ')}` });
  };
}
