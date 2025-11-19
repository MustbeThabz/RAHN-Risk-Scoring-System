const crypto = require('crypto');

const API_KEYS = (process.env.API_KEYS || '').split(',').map(k => k.trim()).filter(Boolean);

// simple: check x-api-key against list
function requireApiKey(req, res, next) {
  if (API_KEYS.length === 0) return next(); // no keys configured -> allow
  const key = req.header('x-api-key');
  if (!key) return res.status(401).json({ code: 'MISSING_API_KEY', message: 'Missing API key' });
  if (!API_KEYS.includes(key)) return res.status(403).json({ code: 'INVALID_API_KEY', message: 'Invalid API key' });
  return next();
}

module.exports.requireApiKey = (req, res, next) => {
  const apiKey = req.get('x-api-key');
  if (!apiKey || apiKey !== process.env.API_KEY) return res.status(401).json({ code: 'UNAUTHORIZED', message: 'Invalid API key' });
  next();
};
