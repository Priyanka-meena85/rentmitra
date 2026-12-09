/**
 * Static site integrity tests.  Run:  npm test
 *
 * Catches the failures that silently ship on a generated multi-page site:
 *   - a feature page linking to a page that was never generated
 *   - an asset referenced but missing from disk
 *   - unbalanced markup from a template edit
 *   - a browser script with a syntax error (would break the whole header)
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const fails = [];
const warns = [];

function rel(p) { return path.relative(ROOT, p).split(path.sep).join('/'); }

/* ---------- 1. every browser script must parse ---------- */
const SCRIPTS = [
  'assets/js/rm-shell.js', 'assets/js/rm-demos.js', 'assets/js/rm-assistant.js',
  'assets/js/rm-catalog.js', 'assets/js/rm-kb.js', 'assets/js/rm-engine.js',
  'sw.js'
];
for (const s of SCRIPTS) {
  const p = path.join(ROOT, s);
  if (!fs.existsSync(p)) { fails.push(`missing script: ${s}`); continue; }
  try {
    new vm.Script(fs.readFileSync(p, 'utf8'), { filename: s });
  } catch (e) {
    fails.push(`syntax error in ${s}: ${e.message}`);
  }
}

/* ---------- 2. collect every HTML page ---------- */
const pages = [
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'solutions.html'),
  path.join(ROOT, 'pricing.html'),
  ...fs.readdirSync(path.join(ROOT, 'features'))
    .filter(f => f.endsWith('.html'))
    .map(f => path.join(ROOT, 'features', f))
];

for (const p of pages) if (!fs.existsSync(p)) fails.push(`missing page: ${rel(p)}`);

/* ---------- 3. links + assets resolve ---------- */
const SKIP = /^(https?:|mailto:|tel:|javascript:|upi:|data:|#)/i;

for (const p of pages.filter(fs.existsSync)) {
  const html = fs.readFileSync(p, 'utf8');
  const dir = path.dirname(p);

  // Strip <script> bodies first: the homepage builds markup in template
  // literals, so `src="${prop.images[0]}"` is code, not a real reference.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, m =>
    m.replace(/(?:href|src)="/gi, 'x-stripped="'));

  const refs = [];
  for (const m of markup.matchAll(/(?:href|src)="([^"]+)"/g)) refs.push(m[1]);

  for (const raw of refs) {
    if (SKIP.test(raw)) continue;
    if (raw.includes('${') || raw.includes('{{')) continue;   // template placeholder
    const clean = raw.split('#')[0].split('?')[0];
    if (!clean) continue;

    const target = clean.startsWith('/')
      ? path.join(ROOT, clean)
      : path.resolve(dir, clean);

    if (!fs.existsSync(target)) {
      // a directory link like features/ should resolve to its index.html
      if (fs.existsSync(path.join(target, 'index.html'))) continue;
      fails.push(`${rel(p)} -> broken ref "${raw}"`);
    }
  }
}

/* ---------- 4. markup sanity ---------- */
for (const p of pages.filter(fs.existsSync)) {
  const html = fs.readFileSync(p, 'utf8');
  const name = rel(p);

  const opens = (html.match(/<div\b/g) || []).length;
  const closes = (html.match(/<\/div>/g) || []).length;
  if (opens !== closes) fails.push(`${name}: ${opens} <div> vs ${closes} </div>`);

  const secO = (html.match(/<section\b/g) || []).length;
  const secC = (html.match(/<\/section>/g) || []).length;
  if (secO !== secC) fails.push(`${name}: ${secO} <section> vs ${secC} </section>`);

  if (!/<title>[^<]+<\/title>/.test(html)) fails.push(`${name}: missing <title>`);
  if (!/<meta name="description"/.test(html) && !name.includes('index.html'))
    warns.push(`${name}: no meta description`);
  if (!/<html lang=/.test(html)) fails.push(`${name}: missing lang attribute`);
  const markupOnly = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  if (markupOnly.includes('undefined')) warns.push(`${name}: contains the literal "undefined"`);
  if (/\[object Object\]/.test(html)) fails.push(`${name}: contains [object Object]`);
}

/* ---------- 5. generated pages carry the shell + widget ---------- */
for (const p of pages.filter(fs.existsSync)) {
  const html = fs.readFileSync(p, 'utf8');
  const name = rel(p);
  if (!html.includes('rm-header-slot')) fails.push(`${name}: no header slot`);
  if (!html.includes('rm-footer-slot')) fails.push(`${name}: no footer slot`);
  if (!html.includes('rm-shell.js')) fails.push(`${name}: shell script not linked`);
  if (!html.includes('rm-assistant.js')) fails.push(`${name}: assistant not linked`);
}

/* ---------- 6. every demo type has an implementation ---------- */
const demosSrc = fs.readFileSync(path.join(ROOT, 'assets/js/rm-demos.js'), 'utf8');
const { FEATURES } = require('../build/features');
for (const f of FEATURES) {
  const t = f.demo.type;
  const declared = new RegExp(`D(?:\\.${t.replace(/[-]/g, '\\-')}\\b|\\['${t}'\\])`).test(demosSrc);
  if (!declared) fails.push(`demo "${t}" (${f.slug}) has no implementation in rm-demos.js`);
}

/* ---------- report ---------- */
console.log(`\n  Site integrity tests`);
console.log(`  ${'-'.repeat(46)}`);
console.log(`  pages checked  : ${pages.length}`);
console.log(`  scripts parsed : ${SCRIPTS.length}`);
console.log(`  failures       : ${fails.length}`);
console.log(`  warnings       : ${warns.length}`);
console.log(`  ${'-'.repeat(46)}\n`);

if (warns.length) {
  console.log('  Warnings:');
  warns.slice(0, 20).forEach(w => console.log('   ~ ' + w));
  if (warns.length > 20) console.log(`   ~ ...and ${warns.length - 20} more`);
  console.log('');
}
if (fails.length) {
  console.error('  Failures:');
  fails.slice(0, 40).forEach(f => console.error('   - ' + f));
  if (fails.length > 40) console.error(`   - ...and ${fails.length - 40} more`);
  console.error('');
  process.exit(1);
}
console.log('  All site tests passed.\n');
