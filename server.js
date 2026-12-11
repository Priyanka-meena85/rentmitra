/**
 * RentMitraa
 * Senior Full-Stack Production Server
 * Native Node.js HTTP REST API & Static Asset Server
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const url = require('node:url');

// Route Controllers
const handleStats = require('./src/routes/stats');
const handleProperties = require('./src/routes/properties');
const handleTenants = require('./src/routes/tenants');
const handleVisits = require('./src/routes/visits');
const handleToken = require('./src/routes/token');
const handleRent = require('./src/routes/rent');
const handleCommission = require('./src/routes/commission');
const handleMaintenance = require('./src/routes/maintenance');
const handleAssistant = require('./src/routes/assistant');
const handleAutomation = require('./src/routes/automation');
const Auth = require('./src/auth');
const Accounts = require('./src/accounts');

const PORT = process.env.PORT || 4000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const ROOT_INDEX = path.join(__dirname, 'index.html');

// Helper to parse JSON request body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', err => reject(err));
  });
}

// Which API routes carry tenant/owner data or are agent-only actions, and so
// require an Agent Portal session. Public-facing actions — viewing listings,
// booking a visit, placing a token, filing a complaint — are deliberately
// left out: a visitor who has never logged in still needs those to work.
function isAgentOnlyRoute(pathname, method) {
  // Properties: public read (the listings page), agent-only write.
  if (pathname === '/api/properties' && method !== 'GET') return true;
  if (/^\/api\/properties\/[^/]+$/.test(pathname) && (method === 'PUT' || method === 'DELETE')) return true;

  // Tenants: names, phone numbers, ID references — agent-only, every method.
  if (pathname.startsWith('/api/tenants')) return true;

  // Visits/leads: public to create (booking a visit), agent-only to list,
  // update or remove — the list view carries the visitor's phone number.
  if ((pathname === '/api/visits' || pathname === '/api/leads') && method === 'GET') return true;
  if (/^\/api\/(visits|leads)\/[^/]+$/.test(pathname) && (method === 'PUT' || method === 'DELETE')) return true;

  // Token lock: a visitor placing a token stays public.

  // Rent collections: agent-only throughout (who owes what, by name).
  if (pathname.startsWith('/api/rent')) return true;

  // Commissions: agent-only throughout (the agent's own revenue).
  if (pathname.startsWith('/api/commissions')) return true;

  // Maintenance: public to file a complaint, agent-only to list, assign or
  // update status.
  if (pathname === '/api/maintenance' && method === 'GET') return true;
  if (pathname.startsWith('/api/maintenance/')) return true;

  // Assistant training log: real visitor questions, for the owner to review
  // — not meant to be public, unlike the chat endpoint itself.
  if (pathname === '/api/assistant/training') return true;

  return false;
}

// Send standard JSON response with CORS headers
function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(payload));
}

// MIME Types Map
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  // ================= 1. REST API ROUTING =================
  if (pathname.startsWith('/api/')) {
    // Health Check
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, {
        status: 'online',
        service: 'RentMitraa Full-Stack API',
        version: '2.5.0',
        port: PORT,
        uptime: process.uptime(),
        database: 'data/db.json (Connected)',
        timestamp: new Date().toISOString()
      });
    }

    // Stats (Bento Grid)
    if (pathname === '/api/stats' && method === 'GET') {
      if (!Auth.requireAuth(req)) return sendJson(res, 401, { error: 'Agent login required' });
      return handleStats(req, res, sendJson);
    }

    // ---- Agent Portal authentication -----------------------------------
    // One shared password for the agent/owner side (see src/auth.js for why).
    if (pathname === '/api/auth/login' && method === 'POST') {
      const body = await parseBody(req);
      if (Auth.checkPassword(body.password)) {
        return sendJson(res, 200, { success: true, token: Auth.createToken(), expiresInMs: Auth.SESSION_TTL_MS });
      }
      return sendJson(res, 401, { success: false, error: 'Incorrect password' });
    }
    if (pathname === '/api/auth/check' && method === 'GET') {
      return sendJson(res, 200, { valid: Auth.requireAuth(req) });
    }

    // ---- Tenant accounts (real sign-up/sign-in, separate from the Agent
    // Portal above) — always public, since a visitor has no token yet when
    // signing up or logging in.
    if (pathname === '/api/account/signup' && method === 'POST') {
      const body = await parseBody(req);
      const result = Accounts.signUp(body);
      if (!result.ok) return sendJson(res, 400, { success: false, error: result.error });
      return sendJson(res, 201, {
        success: true,
        token: Accounts.createToken(result.account.id),
        account: Accounts.publicAccount(result.account)
      });
    }
    if (pathname === '/api/account/login' && method === 'POST') {
      const body = await parseBody(req);
      const result = Accounts.logIn(body);
      if (!result.ok) return sendJson(res, 401, { success: false, error: result.error });
      return sendJson(res, 200, {
        success: true,
        token: Accounts.createToken(result.account.id),
        account: Accounts.publicAccount(result.account)
      });
    }
    if (pathname === '/api/account/check' && method === 'GET') {
      const accountId = Accounts.verifyToken(Accounts.tokenFromHeader(req));
      const account = accountId ? Accounts.accountById(accountId) : null;
      if (!account) return sendJson(res, 401, { valid: false });
      return sendJson(res, 200, { valid: true, account: Accounts.publicAccount(account) });
    }

    // ---- Routes that carry tenant/owner data or agent-only actions -----
    // Gated behind the Agent Portal login. Public-facing actions (viewing
    // listings, booking a visit, placing a token, filing a complaint) stay
    // open — only the agent-side read/manage endpoints require a session.
    if (isAgentOnlyRoute(pathname, method) && !Auth.requireAuth(req)) {
      return sendJson(res, 401, { error: 'Agent login required' });
    }

    // Properties API
    if (pathname.startsWith('/api/properties')) {
      const handled = await handleProperties(req, res, pathname, method, parsedUrl.query, parseBody, sendJson);
      if (handled !== false) return;
    }

    // Tenants API
    if (pathname.startsWith('/api/tenants')) {
      const handled = await handleTenants(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    // Visits & Leads API
    if (pathname.startsWith('/api/visits') || pathname.startsWith('/api/leads')) {
      const handled = await handleVisits(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    // Token Lock API
    if (pathname === '/api/token') {
      const handled = await handleToken(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    // Rent Collection API
    if (pathname.startsWith('/api/rent')) {
      const handled = await handleRent(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    // Commission Tracker API
    if (pathname.startsWith('/api/commissions')) {
      const handled = handleCommission(req, res, pathname, method, sendJson);
      if (handled !== false) return;
    }

    // Maintenance Manager API
    if (pathname.startsWith('/api/maintenance')) {
      const handled = await handleMaintenance(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    // Mitraa assistant
    if (pathname.startsWith('/api/assistant')) {
      const handled = await handleAssistant(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    // n8n automation webhooks
    if (pathname.startsWith('/api/automation')) {
      const handled = await handleAutomation(req, res, pathname, method, parseBody, sendJson);
      if (handled !== false) return;
    }

    return sendJson(res, 404, { error: 'API endpoint not found' });
  }

  // ================= 2. STATIC ASSET SERVING =================
  // Resolution order: project root (index.html, features/, assets/, solutions.html)
  // then public/ for legacy assets. The project root is the real site now —
  // public/index.html used to shadow it and serve a stale copy of the homepage.
  const ROOTS = [__dirname, PUBLIC_DIR];

  // The project root holds the site AND the source, database, build scripts and
  // .git. Serving it wholesale would publish data/db.json (tenant names, phone
  // numbers, ID references) and .git/config to anyone who asks. Only these
  // paths are web-reachable from the root; everything else is denied.
  // public/ stays fully served — it contains nothing but assets.
  const ROOT_DIRS = ['assets', 'features'];
  const ROOT_FILES = [
    'index.html', 'solutions.html', 'pricing.html',
    'sitemap.xml', 'robots.txt', 'manifest.json', 'sw.js',
    'logo.png', 'logo.jpg', 'logo_cropped.jpg', 'favicon.ico'
  ];

  function allowedFromRoot(relPath) {
    const p = relPath.split(path.sep).join('/').replace(/^\/+/, '');
    if (!p) return false;
    if (ROOT_FILES.includes(p)) return true;
    return ROOT_DIRS.some(d => p === d || p.startsWith(d + '/'));
  }

  function resolveStatic(urlPath) {
    let decoded;
    try {
      decoded = decodeURIComponent(urlPath);
    } catch (_) {
      return null;                        // malformed percent-encoding
    }
    if (decoded.indexOf('\0') !== -1) return null;

    // Normalise and refuse anything that climbs out of the served roots.
    // Without this, a request for /../../ can read files outside the project.
    const safe = path.normalize(decoded).replace(/^(\.\.[/\\])+/, '');

    for (const root of ROOTS) {
      const candidate = path.resolve(root, '.' + path.sep + safe);
      const rootResolved = path.resolve(root);
      if (candidate !== rootResolved && !candidate.startsWith(rootResolved + path.sep)) {
        continue;                         // escaped the root — skip this one
      }
      if (root === __dirname && !allowedFromRoot(path.relative(rootResolved, candidate))) {
        continue;                         // not a public path in the project root
      }
      try {
        const st = fs.statSync(candidate);
        if (st.isFile()) return candidate;
        if (st.isDirectory()) {
          const idx = path.join(candidate, 'index.html');
          if (fs.existsSync(idx)) return idx;
        }
      } catch (_) { /* not here, try next root */ }
    }
    return null;
  }

  let filePath;
  if (pathname === '/' || pathname === '/index.html') {
    filePath = ROOT_INDEX;
  } else {
    filePath = resolveStatic(pathname);
    // Pretty URLs: /solutions and /features/token-lock -> .html
    if (!filePath && !path.extname(pathname)) {
      filePath = resolveStatic(pathname.replace(/\/$/, '') + '.html');
    }
  }

  if (!filePath) {
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Content-Type-Options': 'nosniff'
    });
    return res.end(
      '<!DOCTYPE html><meta charset="utf-8"><title>404</title>' +
      '<body style="font-family:system-ui;background:#FFFBF5;color:#1C1917;' +
      'display:grid;place-items:center;height:100vh;margin:0;text-align:center">' +
      '<div><h1 style="font-size:3rem;margin:0">404</h1>' +
      '<p>This page could not be found.</p>' +
      '<p><a href="/" style="color:#C2410C;font-weight:700">Home</a> &middot; ' +
      '<a href="/features/" style="color:#C2410C;font-weight:700">Features</a> &middot; ' +
      '<a href="/solutions.html" style="color:#C2410C;font-weight:700">Solutions</a></p></div>'
    );
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // HTML and other fingerprint-free assets (CSS/JS) must revalidate on every
    // load, or users keep seeing yesterday's build after an edit. Last-Modified
    // below still lets the browser get a cheap 304 when nothing changed.
    // Images are fingerprinted-enough in practice (rarely edited) to cache long.
    const cache = (ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.svg' || ext === '.ico')
      ? 'public, max-age=604800'
      : 'no-cache';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Last-Modified': stats.mtime.toUTCString()
    });

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  Auth.printBootNotice();
  console.log('================================================================');
  console.log('  RentMitraa  |  Full-Stack Property Platform');
  console.log(`  🔗  Web App:  http://localhost:${PORT}                      `);
  console.log(`  📡  REST API: http://localhost:${PORT}/api/health           `);
  console.log('  DB:       data/db.json');
  console.log(`  Pages:    ${require('./build/features').FEATURES.length} feature pages + solutions + pricing`);
  console.log(`  Mitraa:   http://localhost:${PORT}/api/assistant/health`);
  console.log(`  n8n:      http://localhost:${PORT}/api/automation/health`);
  console.log('================================================================');
});
