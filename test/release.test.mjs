import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDataCatalog } from '../tools/remix/build-data-catalog.mjs';
import { buildRelease, readZipEntries } from '../tools/remix/build-release.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

function makePremergeCreditsPath(tmpDir) {
  const creditsDoc = JSON.parse(readFileSync(join(ROOT, 'desk/credits.json'), 'utf8'));
  const dirs = readdirSync(join(ROOT, 'data'))
    .filter((d) => /^s\d{3}$/.test(d) && existsSync(join(ROOT, 'data', d, 'data.json')))
    .sort();
  for (const id of dirs) {
    if (!creditsDoc.items[id]) {
      creditsDoc.items[id] = { maker: '~premerge-tester', makers: ['~premerge-tester'] };
    }
  }
  const out = join(tmpDir, 'credits.json');
  writeFileSync(out, JSON.stringify(creditsDoc, null, 2));
  return { creditsPath: out, recordCount: dirs.length };
}

test('buildDataCatalog generates loopfunder-data-catalog-v1 for all records including pre-merge additions', () => {
  const outSite = join(tmpdir(), `cp-catalog-test-${Date.now()}`);
  mkdirSync(outSite, { recursive: true });
  try {
    const { creditsPath, recordCount } = makePremergeCreditsPath(outSite);
    assert.ok(recordCount >= 60);
    const catalog = buildDataCatalog({
      root: ROOT,
      siteDir: outSite,
      commit: 'a'.repeat(40),
      baseUrl: 'https://loopfunder.github.io/cancel-playbook/',
      creditsPath,
    });
    assert.equal(catalog.schema, 'loopfunder-data-catalog-v1');
    assert.equal(catalog.counts.records, recordCount);
    assert.equal(catalog.counts.slots, 100);
    assert.equal(catalog.records.length, recordCount);
    assert.equal(catalog.records[0].maker, '~atlas-curator');
    assert.deepEqual(catalog.records[0].makers, ['~atlas-curator']);
    assert.ok(existsSync(join(outSite, 'data.ndjson')));
    assert.ok(existsSync(join(outSite, 'data.csv')));
    const ndLines = readFileSync(join(outSite, 'data.ndjson'), 'utf8').trim().split('\n');
    assert.equal(ndLines.length, recordCount);
  } finally {
    rmSync(outSite, { recursive: true, force: true });
  }
});

test('buildRelease produces deterministic zip bundle with catalog.json, bulk exports, records, and thumbs', async () => {
  if (!existsSync(join(ROOT, 'thumbs/s001.svg'))) return;
  const outDir = join(tmpdir(), `cp-release-test-${Date.now()}`);
  mkdirSync(outDir, { recursive: true });
  try {
    const { creditsPath } = makePremergeCreditsPath(outDir);
    const res = await buildRelease({
      root: ROOT,
      outDir,
      commit: 'b'.repeat(40),
      creditsPath,
    });
    assert.ok(existsSync(res.zipPath), 'release zip missing');
    const names = new Set(readZipEntries(readFileSync(res.zipPath)).map((e) => e.name));
    assert.ok(names.has('cancel-playbook-bbbbbbbbbbbb/catalog.json'));
    assert.ok(names.has('cancel-playbook-bbbbbbbbbbbb/CREDITS.txt'));
    assert.ok(names.has('cancel-playbook-bbbbbbbbbbbb/data.ndjson'));
    assert.ok(names.has('cancel-playbook-bbbbbbbbbbbb/data.csv'));
    assert.ok(names.has('cancel-playbook-bbbbbbbbbbbb/data/s001/data.json'));
    assert.ok(names.has('cancel-playbook-bbbbbbbbbbbb/thumbs/s001.svg'));
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
});
