/**
 * Agent Portal authentication.
 *
 * The dashboard embedded in index.html (tenants, leads, rent collections,
 * commissions, maintenance tickets) used to have no login at all — the data
 * was fetched and rendered for every visitor, whether or not they ever
 * clicked "Agent Portal". This module gives the API a real gate.
 *
 * Deliberately simple: one shared password for the agent/owner side, not a
 * multi-user account system. That matches the product today (one agent
 * desk), and is a straightforward thing to replace later if logins need to
 * be per-person.
 *
 *   POST /api/auth/login   { password } -> { token }
 *   GET  /api/auth/check   (Authorization: Bearer <token>) -> { valid }
 *
 * Every other protected route checks requireAuth(req) the same way.
 */
const crypto = require('node:crypto');

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

// A per-process secret is enough: tokens don't need to survive a restart,
// and nothing here is persisted to disk.
const SESSION_SECRET = process.env.AGENT_SESSION_SECRET || crypto.randomBytes(32).toString('hex');

let AGENT_PASSWORD = process.env.AGENT_PASSWORD || '';
let generatedPassword = false;
if (!AGENT_PASSWORD) {
  AGENT_PASSWORD = crypto.randomBytes(9).toString('base64url');
  generatedPassword = true;
}

/** Call once at boot. Logs the generated password if no AGENT_PASSWORD was set. */
function printBootNotice() {
  if (!generatedPassword) return;
  console.log('================================================================');
  console.log('  AGENT_PASSWORD was not set — generated one for THIS RUN ONLY:');
  console.log('  ' + AGENT_PASSWORD);
  console.log('  It changes every restart. Set AGENT_PASSWORD in your');
  console.log('  environment before deploying, so the Agent Portal has a');
  console.log('  password you actually control.');
  console.log('================================================================');
}

function sign(payload) {
  return crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
}

function createToken() {
  const issuedAt = String(Date.now());
  const token = issuedAt + '.' + sign(issuedAt);
  return Buffer.from(token, 'utf8').toString('base64url');
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return false;
  let decoded;
  try {
    decoded = Buffer.from(token, 'base64url').toString('utf8');
  } catch (_) {
    return false;
  }
  const dot = decoded.indexOf('.');
  if (dot === -1) return false;
  const issuedAt = decoded.slice(0, dot);
  const sig = decoded.slice(dot + 1);
  const expected = sign(issuedAt);

  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  const issuedMs = Number(issuedAt);
  if (!Number.isFinite(issuedMs)) return false;
  if (Date.now() - issuedMs > SESSION_TTL_MS) return false;
  return true;
}

/** Constant-time password check, tolerant of length mismatches. */
function checkPassword(candidate) {
  const a = Buffer.from(String(candidate == null ? '' : candidate), 'utf8');
  const b = Buffer.from(AGENT_PASSWORD, 'utf8');
  if (a.length !== b.length) {
    // Still spend roughly the same time either way so response timing
    // doesn't leak the real password's length.
    crypto.timingSafeEqual(Buffer.alloc(b.length), Buffer.alloc(b.length));
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

function tokenFromHeader(req) {
  const header = (req.headers && req.headers['authorization']) || '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1] : null;
}

function requireAuth(req) {
  return verifyToken(tokenFromHeader(req));
}

module.exports = {
  SESSION_TTL_MS,
  printBootNotice,
  createToken,
  verifyToken,
  checkPassword,
  tokenFromHeader,
  requireAuth
};
