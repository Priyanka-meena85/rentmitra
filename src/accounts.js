/**
 * Tenant accounts — real sign-up/sign-in, not the old phone+fixed-OTP demo.
 *
 * One account per email, with a salted+hashed password (Node's own
 * crypto.scrypt — no extra dependency). A session token is an HMAC-signed
 * "<accountId>|<issuedAt>" pair, separate from the Agent Portal's tokens
 * (see src/auth.js) so the two can never be used interchangeably.
 *
 * This does not yet link an account to a specific tenant record in
 * data/db.json — there is no tenant-record ownership model to link to yet.
 * What it does give: a real email+password account, a real password check,
 * and a real session — not a hardcoded demo code anyone could read in the
 * page source.
 *
 *   POST /api/account/signup  { email, password, name? } -> { token, account }
 *   POST /api/account/login   { email, password }         -> { token, account }
 *   GET  /api/account/check   (Authorization: Bearer <token>) -> { valid, account }
 */
const crypto = require('node:crypto');
const Database = require('./db');

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days — tenants shouldn't have to re-login every visit
const SESSION_SECRET = process.env.TENANT_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmail(email) {
  return String(email == null ? '' : email).trim().toLowerCase();
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return salt + ':' + hash;
}

function verifyPasswordHash(password, stored) {
  if (!stored || stored.indexOf(':') === -1) return false;
  const [salt, hash] = stored.split(':');
  let candidateHash;
  try {
    candidateHash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  } catch (_) {
    return false;
  }
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(candidateHash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function sign(payload) {
  return crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
}

function createToken(accountId) {
  const payload = String(accountId) + '|' + String(Date.now());
  const token = payload + '.' + sign(payload);
  return Buffer.from(token, 'utf8').toString('base64url');
}

/** Returns the accountId the token was issued for, or null if invalid/expired. */
function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  let decoded;
  try {
    decoded = Buffer.from(token, 'base64url').toString('utf8');
  } catch (_) {
    return null;
  }
  const dot = decoded.lastIndexOf('.');
  if (dot === -1) return null;
  const payload = decoded.slice(0, dot);
  const sig = decoded.slice(dot + 1);

  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(sign(payload), 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  const bar = payload.indexOf('|');
  if (bar === -1) return null;
  const accountId = payload.slice(0, bar);
  const issuedAt = Number(payload.slice(bar + 1));
  if (!Number.isFinite(issuedAt)) return null;
  if (Date.now() - issuedAt > SESSION_TTL_MS) return null;
  return accountId;
}

function tokenFromHeader(req) {
  const header = (req.headers && req.headers['authorization']) || '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1] : null;
}

function getAccountsArray(db) {
  if (!Array.isArray(db.accounts)) db.accounts = [];
  return db.accounts;
}

function accountById(accountId) {
  const db = Database.get();
  return getAccountsArray(db).find(a => a.id === accountId) || null;
}

/** Only the fields that are safe to send back to the browser. */
function publicAccount(account) {
  if (!account) return null;
  return { id: account.id, email: account.email, name: account.name };
}

function signUp({ email, password, name }) {
  const norm = normalizeEmail(email);
  if (!norm || !EMAIL_RE.test(norm)) {
    return { ok: false, error: 'Enter a valid email address.' };
  }
  if (!password || String(password).length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters.' };
  }

  const db = Database.get();
  const accounts = getAccountsArray(db);
  if (accounts.some(a => a.email === norm)) {
    return { ok: false, error: 'An account with this email already exists — log in instead.' };
  }

  const account = {
    id: 'ACC-' + Date.now().toString(36) + Math.floor(Math.random() * 1000),
    email: norm,
    name: String(name || '').trim() || norm.split('@')[0],
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  };
  accounts.push(account);
  Database.save(db);
  return { ok: true, account };
}

function logIn({ email, password }) {
  const norm = normalizeEmail(email);
  const db = Database.get();
  const account = getAccountsArray(db).find(a => a.email === norm);
  if (!account || !verifyPasswordHash(password, account.passwordHash)) {
    return { ok: false, error: 'Incorrect email or password.' };
  }
  return { ok: true, account };
}

module.exports = {
  SESSION_TTL_MS,
  signUp,
  logIn,
  accountById,
  publicAccount,
  createToken,
  verifyToken,
  tokenFromHeader
};
