// Pure client-side & Node-testable RFC 4180 bank/card CSV recurring-charge matcher.
// Runs 100% locally in memory with zero network calls or credential storage.

export const SAMPLE_STATEMENT_CSV = [
  'Transaction Date,Post Date,Description,Category,Type,Amount,Memo',
  '2026-10-03,2026-10-04,NETFLIX.COM *882104 LOS GATOS CA,Entertainment,Sale,-22.99,',
  '2026-11-03,2026-11-04,NETFLIX.COM *882104 LOS GATOS CA,Entertainment,Sale,-22.99,',
  '2026-10-06,2026-10-07,SPOTIFY USA 877-7781161 NY,Entertainment,Sale,-11.99,',
  '2026-11-06,2026-11-07,SPOTIFY USA 877-7781161 NY,Entertainment,Sale,-11.99,',
  '2026-10-09,2026-10-10,ADOBE *CREATIVE CLOUD 800-8336687 CA,Software,Sale,-59.99,',
  '2026-11-09,2026-11-10,ADOBE *CREATIVE CLOUD 800-8336687 CA,Software,Sale,-59.99,',
  '2026-10-12,2026-10-13,PLANET FITNESS CLUB DUES,Health & Wellness,Sale,-24.99,',
  '2026-11-12,2026-11-13,PLANET FITNESS CLUB DUES,Health & Wellness,Sale,-24.99,',
  '2026-10-15,2026-10-16,NYTIMES*NYTIMES 800-698-4637 NY,News,Sale,-17.00,',
  '2026-11-15,2026-11-16,NYTIMES*NYTIMES 800-698-4637 NY,News,Sale,-17.00,',
  '2026-10-18,2026-10-19,DROPBOX *DB4912 SAN FRANCISCO CA,Software,Sale,-11.99,',
  '2026-11-18,2026-11-19,DROPBOX *DB4912 SAN FRANCISCO CA,Software,Sale,-11.99,',
  '2026-10-21,2026-10-22,UBER *ONE MEMBERSHIP HELP.UBER.COM,Dining,Sale,-9.99,',
  '2026-11-21,2026-11-22,UBER *ONE MEMBERSHIP HELP.UBER.COM,Dining,Sale,-9.99,',
  '2026-10-24,2026-10-25,MICROSOFT*XBOX GAME PASS REDMOND WA,Entertainment,Sale,-19.99,',
  '2026-11-24,2026-11-25,MICROSOFT*XBOX GAME PASS REDMOND WA,Entertainment,Sale,-19.99,',
  '2026-10-27,2026-10-28,LOCAL CLOUD BACKUP *9012,Software,Sale,-14.00,',
  '2026-11-27,2026-11-28,LOCAL CLOUD BACKUP *9012,Software,Sale,-14.00,',
  '2026-11-28,2026-11-29,AUTOMATIC PAYMENT - THANK YOU,Payment,Payment,500.00,',
].join('\n');

export function parseCsvRows(rawText) {
  if (typeof rawText !== 'string') return [];
  const text = rawText.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i += 1;
      row.push(cell);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

function parseAmountNumber(raw) {
  if (typeof raw !== 'string') return null;
  let cleaned = raw.trim();
  if (!cleaned) return null;
  let negative = false;
  if (/^\(.*\)$/.test(cleaned)) {
    negative = true;
    cleaned = cleaned.slice(1, -1);
  }
  cleaned = cleaned.replace(/[$,\s]/g, '');
  if (!/^[-+]?\d*(?:\.\d+)?$/.test(cleaned) || cleaned === '' || cleaned === '-' || cleaned === '+') {
    return null;
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  return negative ? -Math.abs(n) : n;
}

function parseDateMs(raw) {
  if (typeof raw !== 'string') return null;
  const s = raw.trim();
  if (!s) return null;
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
  if (iso) {
    const ms = Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    return Number.isFinite(ms) ? ms : null;
  }
  const us = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s);
  if (us) {
    const yr = us[3].length === 2 ? 2000 + Number(us[3]) : Number(us[3]);
    const ms = Date.UTC(yr, Number(us[1]) - 1, Number(us[2]));
    return Number.isFinite(ms) ? ms : null;
  }
  const parsed = Date.parse(s);
  return Number.isFinite(parsed) ? parsed : null;
}

function findHeaderRow(rows) {
  const limit = Math.min(rows.length, 10);
  for (let i = 0; i < limit; i += 1) {
    const lower = rows[i].map((c) => c.trim().toLowerCase());
    const hasDesc = lower.some((h) => /description|merchant|payee|memo|narrative|name/.test(h));
    const hasAmt = lower.some((h) => /amount|debit|withdrawal|charge/.test(h));
    if (hasDesc && hasAmt) return i;
  }
  return 0;
}

function detectColumns(headerRow) {
  const cols = headerRow.map((c) => c.trim().toLowerCase());
  const pick = (patterns) => {
    for (const pat of patterns) {
      const idx = cols.findIndex((c) => pat.test(c));
      if (idx >= 0) return idx;
    }
    return -1;
  };
  return {
    dateIdx: pick([/^transaction date$/, /^trans\.?\s*date$/, /^posted date$/, /^post date$/, /^posting date$/, /^clearing date$/, /^date$/]),
    descIdx: pick([/^description$/, /^merchant$/, /^payee$/, /^name$/, /^narrative$/, /description|merchant|payee/]),
    amountIdx: pick([/^amount\s*\(usd\)$/, /^amount$/, /amount/]),
    debitIdx: pick([/^debit$/, /debit|withdrawal/]),
    creditIdx: pick([/^credit$/, /credit|deposit/]),
    typeIdx: pick([/^type$/, /^transaction type$/]),
  };
}

function normalizeMerchantKey(desc) {
  return String(desc || '')
    .toUpperCase()
    .replace(/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, ' ')
    .replace(/[*#]\w+/g, ' ')
    .replace(/\b[A-Z]{2}\s*$/g, ' ')
    .replace(/\d{4,}/g, ' ')
    .replace(/[^A-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .join(' ');
}

const SKIP_PAYMENT_RE = /\b(AUTOMATIC PAYMENT|PAYMENT\s*-\s*THANK YOU|AUTOPAY|CREDIT CARD PAYMENT|ONLINE PAYMENT|ACH DEPOSIT|DIRECT DEPOSIT|PAYROLL)\b/i;

export function extractTransactions(csvText) {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return { transactions: [], formatError: 'Need a header row and at least one transaction row.' };
  const headerIdx = findHeaderRow(rows);
  const header = rows[headerIdx];
  const cols = detectColumns(header);
  if (cols.descIdx < 0 || (cols.amountIdx < 0 && cols.debitIdx < 0)) {
    return {
      transactions: [],
      formatError: 'Could not detect Description/Merchant and Amount/Debit columns in this CSV header.',
    };
  }

  const rawEntries = [];
  for (let i = headerIdx + 1; i < rows.length; i += 1) {
    const r = rows[i];
    const description = (r[cols.descIdx] || '').trim();
    if (!description) continue;
    const dateStr = cols.dateIdx >= 0 ? (r[cols.dateIdx] || '').trim() : '';
    const dateMs = parseDateMs(dateStr);
    const typeStr = cols.typeIdx >= 0 ? (r[cols.typeIdx] || '').trim().toLowerCase() : '';
    if (SKIP_PAYMENT_RE.test(description) || typeStr === 'payment' || typeStr === 'credit' || typeStr === 'refund') {
      continue;
    }

    let signedAmount = null;
    let isExplicitDebit = false;
    if (cols.debitIdx >= 0) {
      const deb = parseAmountNumber(r[cols.debitIdx] || '');
      const cred = cols.creditIdx >= 0 ? parseAmountNumber(r[cols.creditIdx] || '') : null;
      if (deb !== null && deb !== 0) {
        signedAmount = -Math.abs(deb);
        isExplicitDebit = true;
      } else if (cred !== null && cred !== 0) {
        signedAmount = Math.abs(cred);
      }
    } else if (cols.amountIdx >= 0) {
      signedAmount = parseAmountNumber(r[cols.amountIdx] || '');
    }
    if (signedAmount === null || signedAmount === 0) continue;
    rawEntries.push({ description, dateStr, dateMs, typeStr, signedAmount, isExplicitDebit });
  }

  // Determine sign convention on non-payment entries:
  // If any remaining entry has negative amounts or explicit Debit column, negative entries are charges.
  const hasNegative = rawEntries.some((e) => e.signedAmount < 0);
  const transactions = [];
  for (const e of rawEntries) {
    let chargeAmount = null;
    if (e.isExplicitDebit || hasNegative) {
      if (e.signedAmount < 0) chargeAmount = Math.abs(e.signedAmount);
    } else if (e.signedAmount > 0) {
      chargeAmount = e.signedAmount;
    }
    if (chargeAmount !== null && chargeAmount > 0) {
      transactions.push({
        description: e.description,
        upperDesc: e.description.toUpperCase(),
        dateStr: e.dateStr,
        dateMs: e.dateMs,
        amount: Math.round(chargeAmount * 100) / 100,
      });
    }
  }
  return { transactions, formatError: null };
}

export function matchDescriptor(upperDescription, services) {
  let best = null;
  let bestLen = 0;
  for (const svc of services) {
    const descriptors = Array.isArray(svc.billing_descriptors) ? svc.billing_descriptors : [];
    for (const rawDesc of descriptors) {
      const d = String(rawDesc || '').trim().toUpperCase();
      if (!d) continue;
      if (upperDescription.includes(d) && d.length > bestLen) {
        best = { service: svc, descriptor: d };
        bestLen = d.length;
      }
    }
  }
  return best;
}

function estimateCadenceAndAnnual(charges) {
  const sorted = [...charges].sort((a, b) => (a.dateMs ?? 0) - (b.dateMs ?? 0));
  const avgAmount = sorted.reduce((s, c) => s + c.amount, 0) / sorted.length;
  const latest = sorted[sorted.length - 1];
  const dated = sorted.filter((c) => c.dateMs !== null);
  let cadence = 'single_seen';
  let annualized = avgAmount * 12;

  if (dated.length >= 2) {
    const spanDays = (dated[dated.length - 1].dateMs - dated[0].dateMs) / 86400000;
    const avgGap = spanDays / (dated.length - 1);
    if (avgGap >= 300) {
      cadence = 'annual';
      annualized = avgAmount;
    } else if (avgGap >= 5 && avgGap <= 9) {
      cadence = 'weekly';
      annualized = avgAmount * 52;
    } else if (avgGap >= 12 && avgGap <= 18) {
      cadence = 'biweekly';
      annualized = avgAmount * 26;
    } else {
      cadence = 'monthly';
      annualized = avgAmount * 12;
    }
  } else if (avgAmount >= 110) {
    cadence = 'likely_annual';
    annualized = avgAmount;
  }

  return {
    count: sorted.length,
    latestAmount: latest.amount,
    latestDate: latest.dateStr || '',
    averageAmount: Math.round(avgAmount * 100) / 100,
    cadence,
    annualizedUsd: Math.round(annualized * 100) / 100,
  };
}

export function analyzeStatementCsv(csvText, services) {
  const { transactions, formatError } = extractTransactions(csvText);
  if (formatError) {
    return { ok: false, error: formatError, totalChargesParsed: 0, matched: [], unmatchedRecurring: [], totalAnnualizedUsd: 0 };
  }

  const matchedMap = new Map();
  const unmatchedMap = new Map();

  for (const tx of transactions) {
    const hit = matchDescriptor(tx.upperDesc, services);
    if (hit) {
      const sid = hit.service.service_id;
      if (!matchedMap.has(sid)) {
        matchedMap.set(sid, {
          service: hit.service,
          matchedDescriptor: hit.descriptor,
          sampleDescription: tx.description,
          charges: [],
        });
      }
      matchedMap.get(sid).charges.push(tx);
    } else {
      const key = normalizeMerchantKey(tx.description);
      if (!key) continue;
      if (!unmatchedMap.has(key)) {
        unmatchedMap.set(key, { merchantKey: key, sampleDescription: tx.description, charges: [] });
      }
      unmatchedMap.get(key).charges.push(tx);
    }
  }

  const matched = [...matchedMap.values()]
    .map((entry) => ({
      service_id: entry.service.service_id,
      service_slug: entry.service.service_slug,
      service_name: entry.service.service_name,
      category: entry.service.category,
      difficulty: entry.service.difficulty,
      cancel_method: entry.service.cancel_method,
      matchedDescriptor: entry.matchedDescriptor,
      sampleDescription: entry.sampleDescription,
      ...estimateCadenceAndAnnual(entry.charges),
      service: entry.service,
    }))
    .sort((a, b) => b.annualizedUsd - a.annualizedUsd || a.service_name.localeCompare(b.service_name, 'en'));

  const unmatchedRecurring = [...unmatchedMap.values()]
    .filter((entry) => entry.charges.length >= 2)
    .map((entry) => ({
      merchantKey: entry.merchantKey,
      sampleDescription: entry.sampleDescription,
      ...estimateCadenceAndAnnual(entry.charges),
    }))
    .sort((a, b) => b.annualizedUsd - a.annualizedUsd || a.merchantKey.localeCompare(b.merchantKey, 'en'));

  const totalAnnualizedUsd = Math.round(
    matched.reduce((sum, m) => sum + m.annualizedUsd, 0) * 100,
  ) / 100;

  return {
    ok: true,
    error: null,
    totalChargesParsed: transactions.length,
    matched,
    unmatchedRecurring,
    totalAnnualizedUsd,
  };
}
