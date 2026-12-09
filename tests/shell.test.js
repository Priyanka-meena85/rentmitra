/**
 * Shell runtime test.  Run:  npm test
 *
 * Static checks confirm rm-shell.js PARSES. This one confirms it RUNS:
 * it executes the real file against a minimal DOM stub and inspects the
 * header and footer markup it produces. A crash inside the mega-menu
 * builder would leave every page on the site with no navigation at all,
 * and nothing else in the test suite would notice.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const fails = [];

/* ---------- minimal DOM stub ---------- */
function makeNode(id) {
  const node = {
    id,
    outerHTML: '',
    innerHTML: '',
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {}, getAttribute: () => null, removeAttribute() {},
    addEventListener() {}, removeEventListener() {},
    appendChild() {}, remove() {}, closest: () => null,
    querySelectorAll: () => [], querySelector: () => null,
    scrollIntoView() {}, focus() {}, insertAdjacentHTML() {}
  };
  return node;
}

const captured = {};
const document = {
  readyState: 'complete',
  documentElement: makeNode('html'),
  body: makeNode('body'),
  getElementById(id) {
    if (!captured[id]) captured[id] = makeNode(id);
    return captured[id];
  },
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  createElement: (t) => makeNode(t)
};

const sandbox = {
  console,
  document,
  location: { pathname: '/features/token-lock.html', protocol: 'http:', href: 'http://x/' },
  navigator: { userAgent: 'node' },
  setTimeout, clearTimeout, setInterval, clearInterval,
  encodeURIComponent, decodeURIComponent, Date, Math, JSON, Number, String, Array, Object,
  IntersectionObserver: function () { return { observe() {}, unobserve() {}, disconnect() {} }; }
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.window.addEventListener = () => {};
sandbox.window.scrollY = 0;

/* ---------- load the real catalog + shell ---------- */
try {
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/rm-catalog.js'), 'utf8'), sandbox, { filename: 'rm-catalog.js' });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/rm-shell.js'), 'utf8'), sandbox, { filename: 'rm-shell.js' });
} catch (e) {
  fails.push('shell threw while running: ' + e.message);
}

const header = (captured['rm-header-slot'] || {}).outerHTML || '';
const footer = (captured['rm-footer-slot'] || {}).outerHTML || '';

/* ---------- assertions on the produced markup ---------- */
const { FEATURES } = require('../build/features');
const { GROUPS, PERSONAS } = require('../build/catalog');
const { PILLARS } = require('../build/solutions');

function want(cond, msg) { if (!cond) fails.push(msg); }

want(header.length > 2000, `header markup too small (${header.length} chars) — builder likely failed`);
want(footer.length > 800, `footer markup too small (${footer.length} chars)`);

want(header.includes('rm-nav'), 'header: no nav element');
want(header.includes('rmMegaFeatures'), 'header: features mega-menu missing');
want(header.includes('rmMegaSolutions'), 'header: solutions mega-menu missing');
want(header.includes('rmMobile'), 'header: mobile nav missing');
want(header.includes('List me nahi hai?'), 'header: promo card missing');

// every feature must be reachable from the Features mega-menu
const missingFeatures = FEATURES.filter(f => !header.includes(f.slug + '.html'));
want(missingFeatures.length === 0,
  `header: ${missingFeatures.length} features not linked (${missingFeatures.slice(0, 5).map(f => f.slug).join(', ')})`);

// names are HTML-escaped in the markup ("Trust & Verification" -> "&amp;")
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// every group heading present
const missingGroups = GROUPS.filter(g => !header.includes(esc(g.name)));
want(missingGroups.length === 0, `header: groups missing (${missingGroups.map(g => g.slug).join(', ')})`);

// every persona present
const missingPersonas = PERSONAS.filter(p => !header.includes(esc(p.name)));
want(missingPersonas.length === 0, `header: personas missing (${missingPersonas.map(p => p.slug).join(', ')})`);

// every solution pillar linked
const missingPillars = PILLARS.filter(p => !header.includes('#' + p.slug));
want(missingPillars.length === 0, `header: pillars missing (${missingPillars.map(p => p.slug).join(', ')})`);

// links from a /features/ page must be relative, not absolute to a sibling
want(!/href="features\/features\//.test(header), 'header: doubled features/ path in links');
want(header.includes('../index.html') || header.includes('../solutions.html'),
  'header: links from a feature page are not resolving up a level');

want(footer.includes('rm-footer'), 'footer: wrong root class');
want(footer.includes(String(new Date().getFullYear())), 'footer: no copyright year');

// the markup must not leak template artefacts
want(!header.includes('undefined'), 'header: contains "undefined"');
want(!footer.includes('undefined'), 'footer: contains "undefined"');
want(!header.includes('[object Object]'), 'header: contains [object Object]');

/* ---------- run again from the site root ----------
   The shell prefixes links with '../' only inside /features/. Getting that
   wrong breaks every nav link on either the homepage or all 32 feature
   pages, so both paths are exercised. */
const rootCaptured = {};
const rootDoc = Object.assign({}, document, {
  getElementById(id) {
    if (!rootCaptured[id]) rootCaptured[id] = makeNode(id);
    return rootCaptured[id];
  }
});
const rootSandbox = Object.assign({}, sandbox, {
  document: rootDoc,
  location: { pathname: '/index.html', protocol: 'http:', href: 'http://x/' }
});
rootSandbox.window = rootSandbox;
rootSandbox.self = rootSandbox;

try {
  vm.createContext(rootSandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/rm-catalog.js'), 'utf8'), rootSandbox, { filename: 'rm-catalog.js' });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/rm-shell.js'), 'utf8'), rootSandbox, { filename: 'rm-shell.js' });
} catch (e) {
  fails.push('shell threw when run from site root: ' + e.message);
}

const rootHeader = (rootCaptured['rm-header-slot'] || {}).outerHTML || '';
want(rootHeader.length > 2000, `root header too small (${rootHeader.length} chars)`);
want(rootHeader.includes('features/token-lock.html'),
  'root header: feature links should be "features/<slug>.html" from the site root');
want(!rootHeader.includes('../features/'),
  'root header: must not climb a level from the site root');
want(rootHeader.includes('./solutions.html') || rootHeader.includes('"solutions.html'),
  'root header: solutions link not resolving at root');

const rootMissing = FEATURES.filter(f => !rootHeader.includes('features/' + f.slug + '.html'));
want(rootMissing.length === 0,
  `root header: ${rootMissing.length} features not linked (${rootMissing.slice(0, 5).map(f => f.slug).join(', ')})`);

/* ---------- report ---------- */
console.log(`\n  Shell runtime tests`);
console.log(`  ${'-'.repeat(46)}`);
console.log(`  header markup  : ${header.length} chars`);
console.log(`  footer markup  : ${footer.length} chars`);
console.log(`  features linked: ${FEATURES.length - missingFeatures.length}/${FEATURES.length} (feature page), ${FEATURES.length - rootMissing.length}/${FEATURES.length} (root)`);
console.log(`  root header    : ${rootHeader.length} chars`);
console.log(`  failures       : ${fails.length}`);
console.log(`  ${'-'.repeat(46)}\n`);

if (fails.length) {
  console.error('  Failures:');
  fails.forEach(f => console.error('   - ' + f));
  console.error('');
  process.exit(1);
}
console.log('  Shell renders correctly.\n');
