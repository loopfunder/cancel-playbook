import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifySubmission } from '../tools/desk-check/data-file.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

test('all 60 seed data/sNNN/data.json files pass verifySubmission and cover 10 categories', () => {
  const dirs = readdirSync(join(ROOT, 'data'))
    .filter((d) => /^s\d{3}$/.test(d))
    .sort();
  assert.equal(dirs.length, 60, 'expected 60 populated seed directories s001..s060');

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
