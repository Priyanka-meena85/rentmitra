/**
 * RentMitraa — Feature Catalog aggregator.
 * Content lives in build/features/*.js, one file per group.
 * Add a new group file here and it flows into the mega-menu,
 * the generated pages, the solutions page and the AI assistant.
 */
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, 'features');
const FEATURES = fs.readdirSync(dir)
  .filter(f => f.endsWith('.js'))
  .sort()
  .flatMap(f => require(path.join(dir, f)));

module.exports = { FEATURES };
