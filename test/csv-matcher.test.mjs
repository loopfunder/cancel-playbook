import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SAMPLE_STATEMENT_CSV,
  parseCsvRows,
  extractTransactions,
  matchDescriptor,
  analyzeStatementCsv,
} from '../tools/csv-matcher.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

function loadServices() {
  return readdirSync(join(ROOT, 'data'))
    .filter((d) => /^s\d{3}$/.test(d))
    .sort()
    .map((id) => JSON.parse(readFileSync(join(ROOT, 'data', id, 'data.json'), 'utf8')));
}

test('parseCsvRows handles quoted commas and escaped quotes', () => {
  const rows = parseCsvRows('Date,Description,Amount\n"2026-11-01","APPLE.COM/BILL, CUPERTINO","-10.99"\n"2026-11-02","FOO ""BAR"" INC","-5.00"');
  assert.equal(rows.length, 3);
  assert.equal(rows[1][1], 'APPLE.COM/BILL, CUPERTINO');
  assert.equal(rows[2][1], 'FOO "BAR" INC');
});

test('handles Chase negative CSV format cleanly', () => {
  const services = loadServices();
  const chaseCsv = [
    'Posting Date,Description,Amount,Type,Balance',
    '11/15/2026,"NETFLIX.COM*849201",-22.99,DEBIT,1500.00',
    '10/15/2026,"NETFLIX.COM*849201",-22.99,DEBIT,1522.99',
    '11/01/2026,"DIRECT DEPOSIT PAYROLL",3200.00,CREDIT,4700.00',
  ].join('\n');

  const res = analyzeStatementCsv(chaseCsv, services);
  assert.equal(res.ok, true);
  assert.equal(res.totalChargesParsed, 2);
  assert.equal(res.matched.length, 1);
  assert.equal(res.matched[0].service_id, 's001');
  assert.equal(res.matched[0].cadence, 'monthly');
  assert.equal(res.matched[0].annualizedUsd, 275.88);
});

test('handles Amex positive-charge CSV format cleanly', () => {
  const services = loadServices();
  const amexCsv = [
    'Date,Description,Amount',
    '11/10/2026,"AMZN*PRIME MEMBERSHIP",14.99',
    '11/03/2026,"SPOTIFY USA NEW YORK NY",11.99',
    '11/01/2026,"AUTOPAY PAYMENT - THANK YOU",-500.00',
  ].join('\n');

  const res = analyzeStatementCsv(amexCsv, services);
  assert.equal(res.ok, true);
  assert.equal(res.totalChargesParsed, 2);
  const ids = res.matched.map((m) => m.service_id).sort();
  assert.deepEqual(ids, ['s007', 's043']);
});

test('handles Capital One Debit/Credit columns and unmatched recurring merchants', () => {
  const services = loadServices();
  const capOneCsv = [
    'Transaction Date,Posted Date,Card No.,Description,Category,Debit,Credit',
    '2026-11-05,2026-11-06,1234,"PF CLUB #412 MONTHLY",Health,24.99,',
    '2026-11-02,2026-11-03,1234,"LOCAL YOGA STUDIO MONTHLY",Health,89.00,',
    '2026-10-02,2026-10-03,1234,"LOCAL YOGA STUDIO MONTHLY",Health,89.00,',
    '2026-10-15,2026-10-15,1234,"REWARD CREDIT",, ,25.00',
  ].join('\n');

  const res = analyzeStatementCsv(capOneCsv, services);
  assert.equal(res.ok, true);
  assert.equal(res.matched.length, 1);
  assert.equal(res.matched[0].service_id, 's019');
  assert.equal(res.unmatchedRecurring.length, 1);
  assert.ok(res.unmatchedRecurring[0].merchantKey.includes('LOCAL YOGA STUDIO'));
});

test('longest-descriptor match picks Google One over generic Apple/Google fallback', () => {
  const services = loadServices();
  const hit = matchDescriptor('GOOGLE*GOOGLE ONE 855-836-3987', services);
  assert.equal(hit?.service.service_id, 's038');
});

test('SAMPLE_STATEMENT_CSV matches multiple playbooks and computes annualized spend', () => {
  const services = loadServices();
  const res = analyzeStatementCsv(SAMPLE_STATEMENT_CSV, services);
  assert.equal(res.ok, true);
  assert.ok(res.matched.length >= 6, `expected >= 6 matches, got ${res.matched.length}`);
  assert.ok(res.totalAnnualizedUsd > 1000, 'expected realistic annualized recurring spend');
});

test('rejects invalid CSV headers gracefully', () => {
  const res = extractTransactions('foo,bar\n1,2');
  assert.ok(res.formatError);
});
