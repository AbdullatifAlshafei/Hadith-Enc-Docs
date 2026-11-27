// Checks public/openapi.json against the live API.
//
//   node scripts/check-openapi.mjs [https://hadeethenc.com/api/v1]
//
// HadeethEnc does not publish an OpenAPI document, so this one is written by
// hand. This script calls every documented endpoint once with sample
// parameters and compares the fields that come back with the fields the
// document lists: a field the API added, or one it dropped, is reported, and
// the script exits 1. Run it before publishing and after the API changes.
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = (process.argv[2] || 'https://hadeethenc.com/api/v1').replace(/\/$/, '');
const specPath = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'openapi.json');
const spec = JSON.parse(await readFile(specPath, 'utf8'));
const schemas = spec.components.schemas;
const fields = (name) => Object.keys(schemas[name].properties).sort();

// One request per shape the document describes.
const checks = [
  { path: '/languages', item: 'Language' },
  { path: '/categories/list/?language=en', item: 'Category' },
  { path: '/categories/roots/?language=ar', item: 'Category' },
  { path: '/hadeeths/list/?language=en&category_id=1&page=1&per_page=2', pick: (j) => j.data[0], item: 'HadeethSummary', meta: true },
  { path: '/hadeeths/one/?language=ar&id=2962', item: 'HadeethArabic', single: true },
  { path: '/hadeeths/one/?language=en&id=2962', item: 'HadeethTranslated', single: true },
  { path: '/hadeeths/multiple/?language=en&ids=2962,4560', item: 'HadeethTranslated' },
  { path: '/hadeeths/search/?language=en&phrase=intention', item: 'SearchResult' },
];

let failed = false;
const compare = (label, got, want) => {
  const added = got.filter((k) => !want.includes(k));
  const missing = want.filter((k) => !got.includes(k));
  if (added.length || missing.length) {
    failed = true;
    console.log(`  ${label}: new fields [${added.join(', ')}], missing [${missing.join(', ')}]`);
  }
};

for (const c of checks) {
  // A named User-Agent, so the API's logs can tell these checks apart.
  const res = await fetch(base + c.path, { headers: { 'User-Agent': 'hadeethenc-api-docs/1.0' } });
  console.log(`${res.status} ${c.path}`);
  if (!res.ok) {
    failed = true;
    continue;
  }
  const json = await res.json();
  const sample = c.pick ? c.pick(json) : c.single ? json : json[0];
  if (!sample) {
    failed = true;
    console.log('  empty answer');
    continue;
  }
  compare(c.item, Object.keys(sample).sort(), fields(c.item));
  if (c.meta) compare('PageMeta', Object.keys(json.meta).sort(), fields('PageMeta'));
}

console.log(failed ? '\nThe document and the API differ: update openapi.json and the reference pages.' : '\nopenapi.json matches the API.');
process.exit(failed ? 1 : 0);
