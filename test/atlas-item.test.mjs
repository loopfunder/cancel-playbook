import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifySubmission } from '../tools/desk-check/data-file.mjs';

import { VENDOR_OR_MODEL_RE } from '../tools/remix/lib.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

test('all populated data/sNNN/data.json files pass verifySubmission and cover all 10 categories', () => {
  const dirs = readdirSync(join(ROOT, 'data'))
    .filter((d) => /^s\d{3}$/.test(d))
    .sort();
  assert.ok(dirs.length >= 60, `expected at least 60 populated directories, got ${dirs.length}`);

  const categories = new Set();
  for (const id of dirs) {
    const file = join(ROOT, 'data', id, 'data.json');
    assert.ok(existsSync(file), `missing ${file}`);
    const text = readFileSync(file, 'utf8');
    const result = verifySubmission({ itemId: id, text });
    assert.equal(result.accepted, true, `${id} rejected: ${result.reason}`);
    const doc = JSON.parse(text);
    categories.add(doc.category);
  }
  assert.equal(categories.size, 10, 'expected all 10 subscription categories covered');
});

test('all open slots s061..s100 name concrete consumer services with agree: 1 and zero forbidden terms', () => {
  const project = JSON.parse(readFileSync(join(ROOT, 'desk/project.json'), 'utf8'));
  assert.equal(project.slots[0].agree, 1);

  const seedNames = new Set(
    readdirSync(join(ROOT, 'data'))
      .filter((d) => /^s0(?:[0-5]\d|60)$/.test(d))
      .map((d) => JSON.parse(readFileSync(join(ROOT, 'data', d, 'data.json'), 'utf8')).service_name.toLowerCase()),
  );
  const seenOpen = new Set();

  for (let n = 61; n <= 100; n += 1) {
    const id = `s${String(n).padStart(3, '0')}`;
    const raw = readFileSync(join(ROOT, 'desk/items', `${id}.json`), 'utf8');
    assert.equal(VENDOR_OR_MODEL_RE.test(raw), false, `disallowed vendor/model string in desk/items/${id}.json`);
    const item = JSON.parse(raw);
    assert.equal(item.item_id, id);
    assert.equal(item.agree, 1, `${id} top-level agree must be 1`);
    assert.equal(item.spec?.agree, 1, `${id} spec.agree must be 1`);
    assert.equal(typeof item.spec?.target_service, 'string', `${id} missing spec.target_service`);
    assert.ok(item.spec.target_service.trim().length >= 2, `${id} empty spec.target_service`);
    assert.ok(!/Record S\d{3}/i.test(item.title), `${id} still has generic title: ${item.title}`);
    assert.ok(item.title.includes(item.spec.target_service), `${id} title must include target_service`);
    const key = item.spec.target_service.toLowerCase();
    assert.equal(seedNames.has(key), false, `${id} duplicates seeded service ${item.spec.target_service}`);
    assert.equal(seenOpen.has(key), false, `${id} duplicates open slot service ${item.spec.target_service}`);
    seenOpen.add(key);
  }
});

test('fixtures/valid/data.json passes and fixtures/invalid/data.json fails', () => {
  const validPath = join(ROOT, 'fixtures/valid/data.json');
  const invalidPath = join(ROOT, 'fixtures/invalid/data.json');
  const validText = readFileSync(validPath, 'utf8');
  const invalidText = readFileSync(invalidPath, 'utf8');

  assert.equal(verifySubmission({ itemId: 's001', text: validText }).accepted, true);
  assert.equal(verifySubmission({ itemId: 's001', text: invalidText }).accepted, false);
});

test('verifySubmission rejects unsorted keys, bad licence, lowercase descriptors, bad sha, and disallowed strings', () => {
  const valid = JSON.parse(readFileSync(join(ROOT, 'data/s001/data.json'), 'utf8'));

  // Unsorted keys
  const unsorted = `{\n  "service_id": "s001",\n  "attested_original": true\n}\n`;
  assert.equal(verifySubmission({ itemId: 's001', text: unsorted }).accepted, false);

  // Wrong licence
  const badLicence = { ...valid, licence: 'MIT' };
  const badLicStr = JSON.stringify(badLicence, Object.keys(badLicence).sort(), 2) + '\n';
  assert.equal(verifySubmission({ itemId: 's001', text: badLicStr }).accepted, false);

  // Lowercase descriptor
  const lowerDesc = { ...valid, billing_descriptors: ['netflix'] };
  const lowerStr = JSON.stringify(lowerDesc, Object.keys(lowerDesc).sort(), 2) + '\n';
  assert.equal(verifySubmission({ itemId: 's001', text: lowerStr }).accepted, false);

  // Disallowed vendor string constructed without literal mention
  const marker = [111, 112, 101, 110, 97, 105].map((c) => String.fromCharCode(c)).join('');
  const badNotes = { ...valid, data_export_notes: `Export data excluding ${marker} third-party logs.` };
  const badNotesStr = JSON.stringify(badNotes, Object.keys(badNotes).sort(), 2) + '\n';
  assert.equal(verifySubmission({ itemId: 's001', text: badNotesStr }).accepted, false);

  // Bad source_sha256
  const badSha = { ...valid, source_sha256: 'not-a-sha' };
  const badShaStr = JSON.stringify(badSha, Object.keys(badSha).sort(), 2) + '\n';
  assert.equal(verifySubmission({ itemId: 's001', text: badShaStr }).accepted, false);

  // Missing LF ending
  const rawValid = readFileSync(join(ROOT, 'data/s001/data.json'), 'utf8');
  assert.equal(verifySubmission({ itemId: 's001', text: rawValid.slice(0, -1) }).accepted, false);
});
