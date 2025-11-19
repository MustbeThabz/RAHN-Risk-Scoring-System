const crypto = require('crypto');
const store = require('./store');
const logger = require('./logger');

const HMAC_SECRET = process.env.HMAC_SECRET || 'default_secret_change_me';
const WATCHLIST_WEIGHT = 50;
const UNUSUAL_CHARS_WEIGHT = 20;
const VERY_SHORT_WEIGHT = 10;
const NUMERIC_WEIGHT = 20;
const BASE_SCORE = 10; // minimal score for all names
const DEFAULT_THRESHOLD_TRIAGE = 60; // above this -> create triage

/**
 * Hash a name using HMAC SHA256
 */
function hmacName(name) {
  return crypto.createHmac('sha256', HMAC_SECRET)
               .update(name.trim().toLowerCase())
               .digest('hex');
}

/**
 * Detect unusual characters
 */
function hasUnusualChars(name) {
  // allow letters, spaces, hyphens, apostrophes
  return /[^a-zA-Z\s'-]/.test(name);
}

/**
 * Compute risk score for a given name
 */
function computeRiskScore(name) {
  const normalized = (name || '').trim();
  const nameHash = hmacName(normalized);

  let score = BASE_SCORE; // start with a minimal score
  const reasons = [];

  // 1️⃣ Watchlist match
  const watchlist = store.getWatchlist(); // array of { hash, source }
  if (watchlist.find(e => e.hash === nameHash)) {
    score += WATCHLIST_WEIGHT;
    reasons.push('watchlist_match');
  }

  // 2️⃣ Unusual characters
  if (hasUnusualChars(normalized)) {
    score += UNUSUAL_CHARS_WEIGHT;
    reasons.push('unusual_characters');
  }

  // 3️⃣ Very short name (<3 chars)
  if (normalized.length > 0 && normalized.length < 3) {
    score += VERY_SHORT_WEIGHT;
    reasons.push('very_short_name');
  }

  // 4️⃣ Numeric-only names
  if (/^\d+$/.test(normalized)) {
    score += NUMERIC_WEIGHT;
    reasons.push('numeric_name');
  }

  // Cap score at 100
  if (score > 100) score = 100;

  if (reasons.length === 0) reasons.push('no_issues');

  const result = {
    nameHash,
    riskScore: score,
    reason: reasons.join(',')
  };

  // Log computed risk
  logger.info('Computed risk', result);

  // High-risk alert
  if (score >= DEFAULT_THRESHOLD_TRIAGE) {
    logger.warn('High risk score detected', result);
  }

  return result;
}

module.exports = {
  hmacName,
  computeRiskScore
};
