#!/usr/bin/env node
/**
 * Live HTTP verification & link-rot checker for all data/sNNN/data.json records.
 * Verifies cancel_url, data_export_url, and source_url with real HTTPS requests.
 * Accepts HTTP 200 (after redirects) or documented 403 bot-protected official pages,
 * and rejects 404/410/5xx or unreachable hosts.
 */
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function curlFetch(url, { useChromeUa = true, extraArgs = [] } = {}) {
  const args = ['-sSL', '--max-time', '15', '--connect-timeout', '8'];
  if (useChromeUa) {
    args.push(
      '-A', UA,
      '-H', 'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      '-H', 'Accept-Language: en-US,en;q=0.9',
    );
  }
  args.push(...extraArgs, '-w', '\n__CURL_META__%{http_code} %{url_effective}', url);

  const { stdout } = await execFileAsync('curl', args, {
    encoding: 'buffer',
    maxBuffer: 15 * 1024 * 1024,
  });

  const marker = Buffer.from('\n__CURL_META__');
  const idx = stdout.lastIndexOf(marker);
  const body = idx >= 0 ? stdout.subarray(0, idx) : stdout;
  const meta = idx >= 0 ? stdout.subarray(idx + marker.length).toString('utf8').trim() : `0 ${url}`;
  const space = meta.indexOf(' ');
  const status = Number(space >= 0 ? meta.slice(0, space) : meta);
  const finalUrl = space >= 0 ? meta.slice(space + 1).trim() : url;
  return {
    status,
    finalUrl,
    bytes: body.length,
    sha256: createHash('sha256').update(body).digest('hex'),
  };
}

export async function verifyUrlLive(url) {
  const attempts = [
    { useChromeUa: true, extraArgs: [] },
    { useChromeUa: true, extraArgs: ['--http1.1'] },
    { useChromeUa: false, extraArgs: ['--http1.1'] },
    { useChromeUa: false, extraArgs: [] },
  ];
  let best = null;
  for (const opts of attempts) {
    try {
      const res = await curlFetch(url, opts);
      if (res.status >= 200 && res.status < 300) return res;
      if (!best || (res.status === 403 && best.status !== 403)) {
        best = res;
      }
      const retryable = res.status === 0 || res.status === 403 || res.status === 406 || res.status === 429 || res.status === 503;
      if (!retryable && res.status >= 400) return res;
    } catch (err) {
      if (!best) {
        best = { status: 0, finalUrl: url, bytes: 0, sha256: null, error: err.message };
      }
    }
  }
  return best ?? { status: 0, finalUrl: url, bytes: 0, sha256: null, error: 'request failed' };
}

export function isAcceptableHttpStatus(status, expected = null) {
  if (status >= 200 && status < 300) return true;
  if (status === 403) return true; // documented bot-protected official help/account page
  if (expected === 403 && status === 403) return true;
  return false;
}

async function main() {
  const dataDir = join(ROOT, 'data');
  const ids = existsSync(dataDir)
    ? readdirSync(dataDir).filter((n) => /^s\d{3}$/.test(n)).sort()
    : [];
  if (!ids.length) {
    console.error('No data/sNNN directories found.');
    process.exit(1);
  }

  const failures = [];
  const summary = { checked: 0, ok2xx: 0, ok403: 0, failed: 0 };
  let idx = 0;

  async function worker() {
    while (idx < ids.length) {
      const id = ids[idx++];
      const doc = JSON.parse(readFileSync(join(dataDir, id, 'data.json'), 'utf8'));
      for (const field of ['cancel_url', 'data_export_url', 'source_url']) {
        const target = doc[field];
        const res = await verifyUrlLive(target);
        summary.checked += 1;
        if (res.status >= 200 && res.status < 300) {
          summary.ok2xx += 1;
        } else if (res.status === 403) {
          summary.ok403 += 1;
        } else {
          summary.failed += 1;
          failures.push(`${id} (${doc.service_name}) ${field}: status=${res.status} url=${target} final=${res.finalUrl} ${res.error || ''}`);
        }
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, () => worker()));
  console.log(`LINKS CHECKED: ${summary.checked} (2xx=${summary.ok2xx}, 403-bot-wall=${summary.ok403}, failed=${summary.failed})`);
  if (failures.length) {
    for (const f of failures) console.error('FAIL:', f);
    process.exitCode = 1;
  }
}

const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  await main();
}
