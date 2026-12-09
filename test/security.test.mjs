import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertCleanMaker, VENDOR_OR_MODEL_RE } from '../tools/remix/lib.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

test('no public docs, catalog metadata, credits, or records contain AI/vendor/model names', () => {
  const checkFiles = [
    'README.md',
    'use.txt',
    'LICENSE',
    'LICENSE-ASSETS',
    'package.json',
    'desk/credits.json',
  ];
  if (existsSync(join(ROOT, 'datapackage.json'))) checkFiles.push('datapackage.json');
  if (existsSync(join(ROOT, 'index.html'))) checkFiles.push('index.html');

  for (const rel of checkFiles) {
    let content = readFileSync(join(ROOT, rel), 'utf8');
    if (rel === 'index.html') {
      // Exclude inline CSS rules (e.g. CSS property "cursor:") when scanning copy and embedded JSON/JS
      content = content.replace(/<style>[\s\S]*?<\/style>/gi, '');
    }
    assert.equal(VENDOR_OR_MODEL_RE.test(content), false, `disallowed vendor/model string in ${rel}`);
  }

  for (const id of readdirSync(join(ROOT, 'data')).filter((d) => /^s\d{3}$/.test(d)).sort()) {
    const raw = readFileSync(join(ROOT, 'data', id, 'data.json'), 'utf8');
    assert.equal(VENDOR_OR_MODEL_RE.test(raw), false, `disallowed vendor/model string in data/${id}/data.json`);
  }
});

test('desk/credits.json attributes seed records cleanly to ~atlas-curator and validates all makers', () => {
  const doc = JSON.parse(readFileSync(join(ROOT, 'desk/credits.json'), 'utf8'));
  const entries = Object.entries(doc.items || {});
  assert.ok(entries.length >= 60, `expected >= 60 credited records, got ${entries.length}`);
  for (let i = 1; i <= 60; i += 1) {
    const id = `s${String(i).padStart(3, '0')}`;
    assert.equal(doc.items[id]?.maker, '~atlas-curator', `unexpected seed maker for ${id}`);
  }
  for (const [id, credit] of entries) {
    assertCleanMaker(credit.maker, { verifiedDeskMaker: true, context: id });
  }
});

test('built index.html is offline self-contained without third-party CDN scripts or stylesheets', () => {
  const htmlPath = join(ROOT, 'index.html');
  if (!existsSync(htmlPath)) return;
  const html = readFileSync(htmlPath, 'utf8');
  assert.equal(/<script[^>]+src=["']https?:/i.test(html), false, 'must not embed remote <script src>');
  assert.equal(/<link[^>]+rel=["'][^"']*stylesheet[^"']*["'][^>]+href=["']https?:/i.test(html), false, 'must not embed remote stylesheet');
  assert.ok(html.includes('textContent'), 'UI must render user CSV strings via safe DOM textContent');
});

test('workflow link-rot.yml is strictly read-only with persist-credentials false', () => {
  const yml = readFileSync(join(ROOT, '.github/workflows/link-rot.yml'), 'utf8');
  assert.ok(yml.includes('persist-credentials: false'));
  assert.ok(yml.includes('contents: read'));
});
