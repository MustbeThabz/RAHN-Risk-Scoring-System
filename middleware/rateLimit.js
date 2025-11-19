const rateLimit = require('express-rate-limit');

function createLimiter() {
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000;
  const max = Number(process.env.RATE_LIMIT_MAX) || 60;
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { code: 'TOO_MANY_REQUESTS', message: 'Too many requests, slow down' }
  });
}

module.exports = createLimiter; // ✅ export function directly
