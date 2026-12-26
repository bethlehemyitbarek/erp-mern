// Shared service utilities (BKG standard utils/ contents), implemented once
// here; services re-export from their own utils/ files per the layout standard.

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.isApiError = true;
  }
  static badRequest(m = 'bad request') { return new ApiError(400, m); }
  static unauthorized(m = 'unauthorized') { return new ApiError(401, m); }
  static forbidden(m = 'forbidden') { return new ApiError(403, m); }
  static notFound(m = 'not found') { return new ApiError(404, m); }
  static conflict(m = 'conflict') { return new ApiError(409, m); }
}

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// JSON logger — one line per event, includes requestId when available.
const ts = () => new Date().toISOString();
export const logger = {
  info: (msg, extra = {}) => console.log(JSON.stringify({ level: 'info', ts: ts(), msg, ...extra })),
  warn: (msg, extra = {}) => console.warn(JSON.stringify({ level: 'warn', ts: ts(), msg, ...extra })),
  error: (msg, extra = {}) => console.error(JSON.stringify({ level: 'error', ts: ts(), msg, ...extra })),
};

// Express error boundary — ApiError → status, everything else → 500 with requestId.
export function errorHandler(err, req, res, _next) {
  const status = err.status || (err.isApiError ? 500 : 500);
  if (status >= 500) logger.error(err.message, { stack: err.stack, requestId: req.requestId });
  res.status(err.status || 500).json({ exception: err.message, requestId: req.requestId });
}

// Frappe-style pagination: ?limit=&limit_start= → {limit, offset, page}
export function pagination(req, { defaultLimit = 20, maxLimit = 500 } = {}) {
  const limit = Math.min(Number(req.query.limit) || defaultLimit, maxLimit);
  const offset = Number(req.query.limit_start) || 0;
  return { limit, offset, page: Math.floor(offset / limit) + 1 };
}

export const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]));
