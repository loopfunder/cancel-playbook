// Deterministic pure-Node verifier for canonical data-file submissions (stage: data-check).
import { parseStrictJson } from './lib/strict-json.mjs';
import { VENDOR_OR_MODEL_RE } from '../remix/lib.mjs';

export const STAGE = 'data-check';
export const CHECKER_KIND = 'data-file';
export const ALLOWED_LICENCES = new Set(['CC0-1.0']);
export const REQUIRE_ATTESTED_ORIGINAL = true;
export const MAX_BYTES = 65536;

const FORBIDDEN_TIMESTAMP_KEYS = new Set(['timestamp', 'created_at', 'updated_at', 'fetched_at', 'generated_at']);
const VALID_CATEGORIES = new Set([
  'Streaming/Video',
  'Music/Audio',
  'SaaS/AI/Productivity',
  'Fitness/Gyms',
  'News/Media',
  'Telecom/Wireless',
  'Cloud Storage',
  'Delivery/Retail',
  'Gaming',
  'Personal Finance',
]);
const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard', 'phone_or_chat']);
const VALID_CANCEL_METHODS = new Set(['self_serve_web', 'app_store', 'chat', 'phone', 'email_or_mail']);
const SHA256_RE = /^[0-9a-f]{64}$/;
const SERVICE_ID_RE = /^s\d{3}$/;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,62}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const HTTPS_RE = /^https:\/\/[^\s<>"']+$/;

const REQUIRED_TOP_KEYS = Object.freeze([
  'attested_original',
  'billing_descriptors',
  'cancel_method',
  'cancel_url',
  'category',
  'click_path',
  'dark_patterns',
  'data_export_formats',
  'data_export_notes',
  'data_export_url',
  'difficulty',
  'http_status',
  'licence',
  'retention_script',
  'service_id',
  'service_name',
  'service_slug',
  'source_sha256',
  'source_url',
  'state_law_hooks',
  'verified_date',
]);

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function checkSortedKeysRecursive(value, pathLabel) {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      const err = checkSortedKeysRecursive(value[i], `${pathLabel}[${i}]`);
      if (err) return err;
    }
    return null;
  }
  if (!isPlainObject(value)) return null;
  const keys = Object.keys(value);
  const sorted = [...keys].sort();
  if (!keys.every((k, idx) => k === sorted[idx])) {
    return `${pathLabel} keys must be sorted alphabetically for deterministic blind agreement`;
  }
  for (const k of keys) {
    if (FORBIDDEN_TIMESTAMP_KEYS.has(k)) {
      return `disallowed non-deterministic timestamp key '${k}' at ${pathLabel}`;
    }
    const err = checkSortedKeysRecursive(value[k], `${pathLabel}.${k}`);
    if (err) return err;
  }
  return null;
}

function checkNoForbiddenStrings(value, pathLabel) {
  if (typeof value === 'string') {
    if (VENDOR_OR_MODEL_RE.test(value)) {
      return `${pathLabel} contains disallowed vendor or model reference`;
    }
    return null;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      const err = checkNoForbiddenStrings(value[i], `${pathLabel}[${i}]`);
      if (err) return err;
    }
    return null;
  }
  if (isPlainObject(value)) {
    for (const [k, v] of Object.entries(value)) {
      const err = checkNoForbiddenStrings(v, `${pathLabel}.${k}`);
      if (err) return err;
    }
  }
  return null;
}

function checkStringArray(val, field, minLen = 1) {
  if (!Array.isArray(val) || val.length < minLen) {
    return `${field} must be an array with at least ${minLen} item(s)`;
  }
  for (let i = 0; i < val.length; i += 1) {
    if (typeof val[i] !== 'string' || !val[i].trim()) {
      return `${field}[${i}] must be a non-empty string`;
    }
  }
  return null;
}

export function verifySubmission({ itemId, files, text, bundleSha256 = '' }) {
  const fail = (reason) => ({ stage: STAGE, item_id: itemId, bundle_sha256: bundleSha256, accepted: false, reason });
  const raw = typeof text === 'string' ? text : (Array.isArray(files) && files.length === 1 ? files[0].text : null);
  if (typeof raw !== 'string' || raw.length === 0) return fail('submission file is empty');
  const bytes = Buffer.byteLength(raw, 'utf8');
  if (bytes >= MAX_BYTES) return fail(`file size ${bytes} must be strictly less than ${MAX_BYTES} bytes`);
  if (raw.includes('\r')) return fail('canonical file must use LF line endings (no CR)');
  if (!raw.endsWith('\n')) return fail('canonical file must end with a single trailing LF newline');

  let doc;
  try {
    doc = parseStrictJson(raw, { maxDepth: 10, maxLength: MAX_BYTES });
  } catch (err) {
    return fail(`invalid strict JSON (${err.message})`);
  }
  if (!isPlainObject(doc)) return fail('root JSON value must be an object');

  const sortErr = checkSortedKeysRecursive(doc, 'root');
  if (sortErr) return fail(sortErr);

  const keys = Object.keys(doc);
  for (const reqKey of REQUIRED_TOP_KEYS) {
    if (!Object.hasOwn(doc, reqKey)) return fail(`missing required field '${reqKey}'`);
  }
  const allowedSet = new Set(REQUIRED_TOP_KEYS);
  for (const k of keys) {
    if (!allowedSet.has(k)) return fail(`unknown field '${k}'`);
  }

  if (typeof doc.licence !== 'string' || !ALLOWED_LICENCES.has(doc.licence)) {
    return fail(`licence '${doc.licence ?? 'missing'}' is not allowed (expected CC0-1.0)`);
  }
  if (REQUIRE_ATTESTED_ORIGINAL && doc.attested_original !== true) {
    return fail('attested_original must be boolean true');
  }
  if (typeof doc.service_id !== 'string' || !SERVICE_ID_RE.test(doc.service_id)) {
    return fail('service_id must match sNNN');
  }
  if (itemId && doc.service_id !== itemId) {
    return fail(`service_id '${doc.service_id}' does not match slot '${itemId}'`);
  }
  if (typeof doc.service_slug !== 'string' || !SLUG_RE.test(doc.service_slug)) {
    return fail('service_slug must be lowercase kebab-case');
  }
  if (typeof doc.service_name !== 'string' || doc.service_name.trim().length < 2) {
    return fail('service_name must be a non-empty string');
  }
  if (!VALID_CATEGORIES.has(doc.category)) {
    return fail(`category '${doc.category}' is not in the allowed set`);
  }
  if (!VALID_DIFFICULTIES.has(doc.difficulty)) {
    return fail(`difficulty '${doc.difficulty}' is not valid`);
  }
  if (!VALID_CANCEL_METHODS.has(doc.cancel_method)) {
    return fail(`cancel_method '${doc.cancel_method}' is not valid`);
  }

  for (const urlField of ['cancel_url', 'data_export_url', 'source_url']) {
    if (typeof doc[urlField] !== 'string' || !HTTPS_RE.test(doc[urlField])) {
      return fail(`${urlField} must be an HTTPS URL`);
    }
  }
  if (typeof doc.source_sha256 !== 'string' || !SHA256_RE.test(doc.source_sha256)) {
    return fail('source_sha256 must be a 64-char lowercase hex digest');
  }
  if (!Number.isInteger(doc.http_status) || doc.http_status < 200 || doc.http_status >= 500) {
    return fail('http_status must be an integer 200..499');
  }
  if (typeof doc.verified_date !== 'string' || !DATE_RE.test(doc.verified_date)) {
    return fail('verified_date must be YYYY-MM-DD');
  }

  for (const [arrField, minLen] of [
    ['billing_descriptors', 1],
    ['click_path', 1],
    ['dark_patterns', 0],
    ['data_export_formats', 1],
    ['state_law_hooks', 1],
  ]) {
    const err = checkStringArray(doc[arrField], arrField, minLen);
    if (err) return fail(err);
  }
  for (let i = 0; i < doc.billing_descriptors.length; i += 1) {
    if (doc.billing_descriptors[i] !== doc.billing_descriptors[i].toUpperCase()) {
      return fail(`billing_descriptors[${i}] must be uppercase`);
    }
  }
  for (const textField of ['retention_script', 'data_export_notes']) {
    if (typeof doc[textField] !== 'string' || doc[textField].trim().length < 10) {
      return fail(`${textField} must be descriptive text`);
    }
  }

  const wordingErr = checkNoForbiddenStrings(doc, 'root');
  if (wordingErr) return fail(wordingErr);

  return {
    stage: STAGE,
    item_id: itemId,
    bundle_sha256: bundleSha256,
    accepted: true,
    summary: `${itemId}: ${doc.service_name} (${doc.category}, ${doc.difficulty}, HTTP ${doc.http_status}, ${bytes} B)`,
    stats: { keys: keys.length, bytes },
  };
}
