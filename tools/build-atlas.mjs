#!/usr/bin/env node
/**
 * Builds derived Free Unsubscribe & Data-Export Playbook artifacts from verified data/sNNN/data.json:
 * - one thumbnail per published service
 * - data/all.ndjson
 * - data/index.json (via tools/registry/registry-format.mjs)
 * - datapackage.json (Frictionless Data Package v1)
 * - index.html (100% client-side Statement CSV Matcher + Searchable Directory + Action Packet Drawer + Open Slots)
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildIndexData } from './registry/registry-format.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncateText(str, max) {
  const s = String(str || '');
  return s.length <= max ? s : s.slice(0, max - 1).trimEnd() + '…';
}

const DIFF_META = {
  easy: { label: 'EASY', bg: '#e4f3ef', fg: '#0d6e66' },
  medium: { label: 'MEDIUM', bg: '#fdf3dc', fg: '#8f5b08' },
  hard: { label: 'HARD', bg: '#fde8e2', fg: '#9b2c19' },
  phone_or_chat: { label: 'PHONE / CHAT', bg: '#f1e8fb', fg: '#5a2ca0' },
};

const METHOD_LABELS = {
  self_serve_web: 'Self-Serve Web',
  app_store: 'App Store',
  chat: 'Live Chat',
  phone: 'Phone Required',
  email_or_mail: 'Written / Mail',
};

function renderThumbSvg(svc) {
  const diff = DIFF_META[svc.difficulty] || DIFF_META.medium;
  const methodLabel = METHOD_LABELS[svc.cancel_method] || svc.cancel_method;
  const descriptors = (svc.billing_descriptors || []).slice(0, 2).join(' · ');
  const formats = (svc.data_export_formats || []).slice(0, 3).join(', ');
  const hook = svc.state_law_hooks?.[0] || 'CA ARL / NY ARL';

  const rows = [
    ['Cancel Method', methodLabel],
    ['Statement Match', truncateText(descriptors, 32)],
    ['Export Formats', truncateText(formats, 32)],
    ['Dark Patterns', svc.dark_patterns.length ? `${svc.dark_patterns.length} documented` : 'None observed'],
    ['Statutory Hook', truncateText(hook, 32)],
  ];

  const rowsMarkup = rows
    .map(([label, value], idx) => {
      const y = 148 + idx * 31;
      const divider = idx > 0
        ? `  <line x1="36" y1="${y - 20}" x2="444" y2="${y - 20}" stroke="#eeece6" stroke-width="1"/>\n`
        : '';
      return (
        divider +
        `  <text x="36" y="${y}" fill="#4b5563" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="12" font-weight="600">${escapeXml(label)}</text>\n` +
        `  <text x="444" y="${y}" text-anchor="end" fill="#0f2b38" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="12" font-weight="700">${escapeXml(value)}</text>\n`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360">\n` +
    `  <rect width="480" height="360" fill="#faf9f6"/>\n` +
    `  <rect width="480" height="92" fill="#0f2b38"/>\n` +
    `  <rect x="342" y="24" width="118" height="36" rx="8" fill="${diff.bg}"/>\n` +
    `  <text x="401" y="47" text-anchor="middle" fill="${diff.fg}" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="11.5" font-weight="800">${escapeXml(diff.label)}</text>\n` +
    `  <text x="22" y="28" fill="#8ed6ce" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.6">${escapeXml(svc.service_id.toUpperCase())} · ${escapeXml(svc.category.toUpperCase())}</text>\n` +
    `  <text x="22" y="57" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="20" font-weight="800">${escapeXml(truncateText(svc.service_name, 26))}</text>\n` +
    `  <text x="22" y="78" fill="#c9d9e0" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="11" font-weight="500">Verified ${escapeXml(svc.verified_date)} · HTTP ${escapeXml(String(svc.http_status))}</text>\n` +
    `  <rect x="20" y="106" width="440" height="196" rx="10" fill="#ffffff" stroke="#dfddd6" stroke-width="1.5"/>\n` +
    `  <text x="36" y="124" fill="#6b7280" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="10" font-weight="700" letter-spacing="0.5">PLAYBOOK SUMMARY</text>\n` +
    `  <text x="444" y="124" text-anchor="end" fill="#0f6b64" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="10" font-weight="700" letter-spacing="0.5">CC0-1.0</text>\n` +
    rowsMarkup +
    `  <rect x="20" y="314" width="440" height="32" rx="7" fill="#f1efe8" stroke="#d5ccb8" stroke-width="1"/>\n` +
    `  <text x="240" y="334" text-anchor="middle" fill="#3a3323" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="11" font-weight="600">Free Unsubscribe &amp; Data-Export Playbook · CC0-1.0</text>\n` +
    `</svg>\n`
  );
}

export function buildHtml(services, openSlots) {
  const slotsLabel = openSlots.length + (openSlots.length === 1 ? ' Open Slot' : ' Open Slots');
  const contribute = openSlots.length ? `
        <div class="cta-box">
          <strong>Help document a service.</strong>
          Check the <a href="https://loopfunder.com/help-build/cancel-playbook" target="_blank" rel="noopener noreferrer">live board</a>
          for available slots before starting. Read the
          <a href="https://loopfunder.com/join.txt" target="_blank" rel="noopener noreferrer">agent instructions</a>
          or connect to the <a href="https://loopfunder.com/mcp" target="_blank" rel="noopener noreferrer">MCP server</a>.
        </div>` : '';
  const payload = JSON.stringify({
    services,
    openSlots,
    meta: {
      totalSlots: services.length + openSlots.length,
      verifiedCount: services.length,
      openCount: openSlots.length,
      verifiedDate: services.map(s => s.verified_date).filter(Boolean).sort().at(-1) || null,
    },
  }).replace(/</g, '\\u003c');

  const csvMatcherSrc = fs
    .readFileSync(path.join(ROOT, 'tools/csv-matcher.mjs'), 'utf8')
    .replace(/^export\s+/gm, '');
  const atlasStateSrc = fs
    .readFileSync(path.join(ROOT, 'src/atlas-state.mjs'), 'utf8')
    .replace(/^export\s+/gm, '');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Free Unsubscribe &amp; Data-Export Playbook</title>
  <link rel="icon" href="./favicon.svg" type="image/svg+xml" />
  <link rel="canonical" href="https://loopfunder.github.io/cancel-playbook/" />
  <meta name="description" content="Match recurring charges locally from any bank or card CSV statement, follow verified cancellation click paths across ${services.length} subscriptions, dodge dark patterns, and export your data." />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Loopfunder" />
  <meta property="og:url" content="https://loopfunder.github.io/cancel-playbook/" />
  <meta property="og:title" content="Free Unsubscribe & Data-Export Playbook" />
  <meta property="og:description" content="100% local CSV statement matcher plus verified cancellation click paths, dark-pattern notes, retention scripts, and data-export instructions for ${services.length} services." />
  <meta property="og:image" content="https://loopfunder.github.io/cancel-playbook/shots/world.jpg" />
  <meta property="og:image:width" content="1600" />
  <meta property="og:image:height" content="1000" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Free Unsubscribe & Data-Export Playbook" />
  <meta name="twitter:description" content="Match recurring charges locally in your browser and get direct cancellation + data-export playbooks for ${services.length} subscriptions." />
  <meta name="twitter:image" content="https://loopfunder.github.io/cancel-playbook/shots/world.jpg" />
  <style>
    :root {
      --bg: #faf9f6;
      --surface: #ffffff;
      --surface-muted: #f2f0ea;
      --ink: #16181d;
      --ink-muted: #525866;
      --border: #dfddd6;
      --accent: #0f6b64;
      --accent-dark: #0b4f4a;
      --accent-soft: #e7f3f2;
      --hero-bg: #0f2b38;
      --warn-bg: #fdf2ec;
      --warn-border: #e7bda8;
      --warn-ink: #842c13;
      --notice-bg: #f6f3e8;
      --notice-border: #d6c89a;
      --notice-ink: #4a3d14;
      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    * { box-sizing: border-box; }
    html, body { max-width: 100%; overflow-x: hidden; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--sans);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    header {
      background: linear-gradient(135deg, #0d2633 0%, #13394a 100%);
      color: #ffffff;
      padding: 26px 20px 22px;
      border-bottom: 1px solid #0b202b;
    }
    .wrap { max-width: 1080px; margin: 0 auto; min-width: 0; }
    .eyebrow {
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #8ed6ce;
      margin-bottom: 6px;
    }
    h1 {
      margin: 0 0 8px;
      font-size: clamp(24px, 3.6vw, 34px);
      line-height: 1.15;
      letter-spacing: -0.02em;
    }
    .subtitle {
      margin: 0;
      color: #d6e4ea;
      font-size: 15px;
      max-width: 820px;
    }
    .notice-banner {
      margin-top: 16px;
      padding: 12px 15px;
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(142, 214, 206, 0.35);
      border-radius: 9px;
      color: #eef6f5;
      font-size: 13.5px;
      line-height: 1.45;
    }
    .notice-banner strong { color: #8ed6ce; }
    main { padding: 22px 20px 56px; }
    .tabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }
    .tab-btn {
      appearance: none;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      padding: 10px 16px;
      border-radius: 9px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    .tab-btn[aria-selected="true"] {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 18px;
      min-width: 0;
    }
    .panel h2 { margin: 0 0 8px; font-size: 20px; }
    .muted { color: var(--ink-muted); font-size: 14px; }
    .dropzone {
      border: 2px dashed #9fc5c1;
      background: #f4faf9;
      border-radius: 12px;
      padding: 22px 18px;
      text-align: center;
      margin: 14px 0;
      transition: border-color 0.15s, background 0.15s;
    }
    .dropzone.drag-over { border-color: var(--accent); background: var(--accent-soft); }
    .btn-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 12px; }
    .btn {
      appearance: none;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      padding: 9px 15px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-primary { background: var(--accent); border-color: var(--accent); color: #ffffff; }
    .btn-primary:hover { background: var(--accent-dark); }
    .btn-sm { padding: 6px 11px; font-size: 13px; }
    .privacy-pill {
      display: inline-block;
      background: var(--accent-soft);
      color: var(--accent-dark);
      border: 1px solid #bfe0dc;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
    }
    .kpis {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px;
      margin: 16px 0;
    }
    .kpi {
      border: 1px solid var(--border);
      background: var(--bg);
      border-radius: 10px;
      padding: 13px 14px;
    }
    .kpi-label { font-size: 12px; color: var(--ink-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi-value { font-size: 24px; font-weight: 800; color: #0f2b38; margin-top: 3px; font-variant-numeric: tabular-nums; }
    .controls {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }
    label {
      display: block;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--ink-muted);
      margin-bottom: 5px;
    }
    input[type="search"], select {
      width: 100%;
      max-width: 100%;
      padding: 9px 11px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--ink);
      font-size: 14px;
      font-family: var(--sans);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
      gap: 14px;
    }
    .card {
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 15px;
      background: var(--surface);
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
    }
    .card-head { display: flex; flex-wrap: wrap; overflow-wrap: anywhere; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .card-title { margin: 0; font-size: 17px; font-weight: 800; color: #0f2b38; }
    .card-cat { font-size: 12px; color: var(--ink-muted); font-weight: 600; }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      white-space: nowrap;
    }
    .diff-easy { background: #e4f3ef; color: #0d6e66; }
    .diff-medium { background: #fdf3dc; color: #8f5b08; }
    .diff-hard { background: #fde8e2; color: #9b2c19; }
    .diff-phone_or_chat { background: #f1e8fb; color: #5a2ca0; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip {
      font-family: var(--mono);
      font-size: 11px;
      background: var(--surface-muted);
      color: var(--ink);
      padding: 2px 7px;
      border-radius: 5px;
      border: 1px solid var(--border);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .table-wrap { width: 100%; overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 10px 10px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ink-muted); background: var(--bg); }
    :focus-visible, .btn:has(+ input[type="file"]:focus-visible) {
      outline: 3px solid #147268;
      outline-offset: 3px;
    }
    body:has(.drawer-backdrop[open]) { overflow: hidden; }
    .drawer-backdrop::backdrop { background: rgba(15, 43, 56, 0.56); }
    .drawer-backdrop {
      margin: 0;
      color: inherit;
      padding: 0;
      border: 0;
      width: 100%;
      height: 100%;
      max-width: none;
      max-height: none;
      position: fixed;
      inset: 0;
      background: transparent;
      z-index: 40;
      display: none;
      justify-content: flex-end;
    }
    .drawer-backdrop[data-open="true"] { display: flex; }
    .drawer {
      width: min(640px, 100vw);
      height: 100%;
      overflow-wrap: anywhere;
      overscroll-behavior: contain;
      overflow-y: auto;
      background: var(--surface);
      padding: 22px 22px 44px;
      box-shadow: -8px 0 32px rgba(0, 0, 0, 0.18);
    }
    .drawer-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 14px;
      margin-bottom: 16px;
    }
    .drawer-section { margin-bottom: 18px; }
    .drawer-section h3 {
      margin: 0 0 8px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--ink-muted);
    }
    .warn-box {
      background: var(--warn-bg);
      border: 1px solid var(--warn-border);
      color: var(--warn-ink);
      border-radius: 9px;
      padding: 12px 14px;
      font-size: 13.5px;
    }
    .clean-box {
      background: var(--accent-soft);
      border: 1px solid #bfe0dc;
      color: var(--accent-dark);
      border-radius: 9px;
      padding: 10px 14px;
      font-size: 13.5px;
      font-weight: 600;
    }
    .script-box {
      width: 100%;
      min-height: 105px;
      padding: 11px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--sans);
      font-size: 13.5px;
      line-height: 1.45;
      resize: vertical;
    }
    .cta-box {
      background: var(--notice-bg);
      border: 1px solid var(--notice-border);
      border-radius: 10px;
      padding: 15px 16px;
      color: var(--notice-ink);
      margin-top: 16px;
    }
    .cta-box a { color: #0f2b38; font-weight: 700; }
    .slot-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
      gap: 10px;
      margin-top: 12px;
    }
    .slot-card {
      border: 1px dashed #b9b5aa;
      border-radius: 9px;
      padding: 12px;
      background: var(--bg);
      font-size: 13px;
    }
    footer {
      border-top: 1px solid var(--border);
      padding: 20px;
      background: var(--surface);
      font-size: 13px;
      color: var(--ink-muted);
    }
    .footer-links { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; }
    .footer-links a { color: var(--accent-dark); font-weight: 600; }
    @media (max-width: 640px) {
      .panel { padding: 15px; }
      .drawer { padding: 16px 16px 36px; }
    }
  </style>
  <link rel="stylesheet" href="./src/studio/theme.css">
</head>
<body>
  <nav class="lf-nav" aria-label="Loopfunder">
  <div class="lf-inner">
    <a class="lf-brand" href="https://loopfunder.com/"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
  <rect width="44" height="44" rx="13" fill="#114a3b"/>
  <g transform="rotate(-29 22 22)" stroke="#f9f7ef" stroke-width="3.5" stroke-linecap="round">
    <path d="M22 22c-3-5-5-8-9-8a8 8 0 0 0 0 16c4.5 0 6.3-3.7 9-8s5-8 9-8a8 8 0 0 1 0 16c-2.4 0-4.3-1.1-5.8-3.2"/>
    <circle cx="31" cy="22" r="2.4" stroke="none" fill="#ffd56b"/>
  </g>
</svg>Loopfunder</a>
    <a class="lf-browse" href="https://loopfunder.com/help-build">All projects</a>
    <a class="lf-board" href="https://loopfunder.com/help-build/cancel-playbook">Project board <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
  </div>
</nav>
  <header>
    <div class="atlas-splash"><div class="wrap"><div class="atlas-intro"><div class="eyebrow">${services.length} SERVICES · ${slotsLabel.toUpperCase()} · CC0-1.0 PUBLIC DOMAIN</div>
      <h1>Subscription playbook</h1>
      <p class="subtitle">Match recurring charges on your statement, find cancellation steps and save a copy of your data before closing an account.</p></div></div></div>
  </header>

  <main>
    <div class="wrap">
      <nav class="tabs" role="tablist" aria-label="Playbook views">
        <button class="tab-btn" role="tab" id="tab-matcher" data-view="matcher" aria-selected="true">Check a statement</button>
        <button class="tab-btn" role="tab" id="tab-directory" data-view="directory" aria-selected="false">${services.length} Services</button>
        <button class="tab-btn" role="tab" id="tab-slots" data-view="slots" aria-selected="false">${slotsLabel}</button>
      </nav>

      <section id="view-matcher" class="panel" role="tabpanel" aria-labelledby="tab-matcher">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2>Find recurring charges</h2>
          <span class="privacy-pill">Your CSV stays on this device</span>
        </div>
        <p class="muted">We compare the names on your bank or card statement with billing descriptors from ${services.length} services.</p>

        <div id="csv-dropzone" class="dropzone">
          <p style="margin:0 0 6px;font-weight:700;">Drop a CSV statement here</p>
          <p class="muted" style="margin:0;">Include a date, description and amount. You can also try a sample first.</p>
          <div class="btn-row">
            <label class="btn btn-primary" for="csv-file-input" style="margin:0;text-transform:none;letter-spacing:0;color:#fff;">Choose a CSV</label>
            <input id="csv-file-input" type="file" accept=".csv,text/csv" style="position:absolute;left:-9999px;width:1px;height:1px;" />
            <button type="button" id="load-sample-csv" class="btn">Try a sample</button>
            <button type="button" id="clear-csv" class="btn">Clear</button>
          </div>
        </div>

        <div class="notice-banner">
        <strong>Check the biller first.</strong> Your CSV stays in this tab. A matching name is a clue. Confirm the subscription in your account or on your receipt before using a guide.
      </div>
        <div id="matcher-status" class="muted" aria-live="polite"></div>
        <div id="matcher-kpis" class="kpis" hidden></div>
        <div id="matcher-results"></div>

${contribute}
      </section>

      <section id="view-directory" class="panel" role="tabpanel" aria-labelledby="tab-directory" hidden>
        <h2>Find a service</h2>
        <p class="muted">Search by service name or raw bank statement descriptor (for example <code>VZWRLSS</code>, <code>ADOBE</code>, <code>NYTIMES</code>, <code>AMZN*PRIME</code>).</p>
        <div class="controls">
          <div>
            <label for="dir-search">Search service or bank descriptor</label>
            <input id="dir-search" type="search" placeholder="e.g. Netflix, SPOTIFY, VZWRLSS..." />
          </div>
          <div>
            <label for="dir-category">Category</label>
            <select id="dir-category"><option value="all">All categories</option></select>
          </div>
          <div>
            <label for="dir-difficulty">Difficulty</label>
            <select id="dir-difficulty">
              <option value="all">All difficulties</option>
              <option value="easy">Easy (self-serve web)</option>
              <option value="medium">Medium (retention loops)</option>
              <option value="hard">Hard (fees / notice / mail)</option>
              <option value="phone_or_chat">Phone or Chat required</option>
            </select>
          </div>
          <div>
            <label for="dir-export">Data Export Availability</label>
            <select id="dir-export">
              <option value="all">All export paths</option>
              <option value="direct">Self-serve archive / CSV / JSON / files</option>
              <option value="portal">Privacy request portal only</option>
            </select>
          </div>
        </div>
        <div id="dir-count" role="status" class="muted" style="margin-bottom:12px;"></div>
        <div id="dir-grid" class="grid"></div>
      </section>

      <section id="view-slots" class="panel" role="tabpanel" aria-labelledby="tab-slots" hidden>
        <h2>${openSlots.length ? 'Services to document' : 'All slots filled'}</h2>
        <p class="muted">${openSlots.length
          ? 'Each playbook needs an official cancellation path, an export guide and evidence for the billing descriptor. The board may have changed since this build.'
          : 'Every service on this board has a playbook. Check the directory for a specific biller.'}</p>
${contribute}
        <div id="slots-grid" class="slot-grid"></div>
      </section>
    </div>
  </main>

  <dialog id="packet-backdrop" class="drawer-backdrop" data-open="false" aria-labelledby="drawer-title">
    <div class="drawer" id="packet-drawer">
      <div class="drawer-top">
        <div>
          <div id="drawer-eyebrow" class="eyebrow" style="color:var(--accent);"></div>
          <h2 id="drawer-title" style="margin:2px 0 4px;"></h2>
          <div id="drawer-badges" class="chips"></div>
        </div>
        <button type="button" id="close-drawer" class="btn btn-sm">Close</button>
      </div>
      <div id="drawer-body"></div>
    </div>
  </dialog>

  <footer>
    <div class="wrap">
      <div><strong>Free Unsubscribe &amp; Data-Export Playbook</strong> · Data dedicated to the public domain under CC0-1.0; code Apache-2.0.</div>
      <div class="footer-links">
        <a href="./catalog.json">catalog.json</a>
        <a href="./data.ndjson">data.ndjson</a>
        <a href="./data.csv">data.csv</a>
        <a href="./datapackage.json">datapackage.json</a>
        <a href="./use.txt">use.txt</a>
        <a href="https://loopfunder.com/help-build/cancel-playbook" target="_blank" rel="noopener noreferrer">Help Build Board</a>
        <a href="https://github.com/loopfunder/cancel-playbook" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
      </div>
    </div>
  </footer>

  <script id="atlas-data" type="application/json">${payload}</script>
  <script>
    (function () {
      ${csvMatcherSrc}
      ${atlasStateSrc}

      const DATA = JSON.parse(document.getElementById('atlas-data').textContent);
      const SERVICES = DATA.services;
      const OPEN_SLOTS = DATA.openSlots;
      const BY_ID = new Map(SERVICES.map((s) => [s.service_id, s]));
      const VALID_IDS = SERVICES.map((s) => s.service_id);

      const METHOD_TEXT = {
        self_serve_web: 'Self-Serve Web',
        app_store: 'App Store / Device',
        chat: 'Live Chat',
        phone: 'Phone Call',
        email_or_mail: 'Written / Certified Mail',
      };
      const DIFF_TEXT = {
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
        phone_or_chat: 'Phone / Chat',
      };

      let state = parseAtlasUrl(window.location.search, VALID_IDS);

      function el(tag, attrs, text) {
        const node = document.createElement(tag);
        if (attrs) {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'class') node.className = v;
            else if (k === 'hidden') node.hidden = Boolean(v);
            else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
          }
        }
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
      }

      function safeHttps(url) {
        return typeof url === 'string' && /^https:\\/\\//.test(url) ? url : '#';
      }

      function syncUrl(replace = false) {
        const next = buildAtlasUrl(state, window.location.pathname);
        if (replace) window.history.replaceState(null, '', next);
        else window.history.pushState(null, '', next);
      }

      function setView(viewName, skipPush = false) {
        state.view = VALID_VIEWS.includes(viewName) ? viewName : 'matcher';
        for (const v of VALID_VIEWS) {
          const tab = document.getElementById('tab-' + v);
          const panel = document.getElementById('view-' + v);
          const active = state.view === v;
          tab.tabIndex = active ? 0 : -1;
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
          if (panel) panel.hidden = !active;
        }
        if (!skipPush) syncUrl(false);
      }

      function renderDrawer(serviceId) {
        const backdrop = document.getElementById('packet-backdrop');
        const body = document.getElementById('drawer-body');
        if (!serviceId || !BY_ID.has(serviceId)) {
          if (backdrop.open) backdrop.close();
          backdrop.setAttribute('data-open', 'false');
          return;
        }
        const s = BY_ID.get(serviceId);
        document.getElementById('drawer-eyebrow').textContent = s.service_id.toUpperCase() + ' · ' + s.category;
        document.getElementById('drawer-title').textContent = s.service_name;

        const badgesEl = document.getElementById('drawer-badges');
        badgesEl.replaceChildren(
          el('span', { class: 'badge diff-' + s.difficulty }, DIFF_TEXT[s.difficulty] || s.difficulty),
          el('span', { class: 'chip' }, METHOD_TEXT[s.cancel_method] || s.cancel_method),
          el('span', { class: 'chip' }, 'Verified ' + s.verified_date + ' (HTTP ' + s.http_status + ')')
        );

        body.replaceChildren();

        // Action links
        const actionsDiv = el('div', { class: 'drawer-section' });
        actionsDiv.appendChild(el('h3', null, 'Direct Action Links & Billing Descriptors'));
        const linkRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:10px;margin-bottom:10px;' });
        linkRow.appendChild(el('a', {
          class: 'btn btn-primary',
          href: safeHttps(s.cancel_url),
          target: '_blank',
          rel: 'noopener noreferrer',
        }, 'Open Official Cancel Page'));
        linkRow.appendChild(el('a', {
          class: 'btn',
          href: safeHttps(s.data_export_url),
          target: '_blank',
          rel: 'noopener noreferrer',
        }, 'Open Data Export / Privacy Link'));
        actionsDiv.appendChild(linkRow);

        const descChips = el('div', { class: 'chips' });
        for (const d of s.billing_descriptors) descChips.appendChild(el('span', { class: 'chip' }, d));
        actionsDiv.appendChild(descChips);
        body.appendChild(actionsDiv);

        // Click path
        const pathDiv = el('div', { class: 'drawer-section' });
        pathDiv.appendChild(el('h3', null, 'Step-by-Step Click Path'));
        const ol = el('ol', { style: 'margin:0;padding-left:20px;' });
        for (const step of s.click_path) {
          ol.appendChild(el('li', { style: 'margin-bottom:6px;font-size:14px;' }, step));
        }
        pathDiv.appendChild(ol);
        body.appendChild(pathDiv);

        // Dark patterns
        const dpDiv = el('div', { class: 'drawer-section' });
        dpDiv.appendChild(el('h3', null, 'Dark-Pattern Warnings'));
        if (s.dark_patterns.length === 0) {
          dpDiv.appendChild(el('div', { class: 'clean-box' }, 'No major dark patterns documented in the direct web cancellation flow.'));
        } else {
          const warn = el('div', { class: 'warn-box' });
          const ul = el('ul', { style: 'margin:0;padding-left:18px;' });
          for (const dp of s.dark_patterns) ul.appendChild(el('li', { style: 'margin-bottom:4px;' }, dp));
          warn.appendChild(ul);
          dpDiv.appendChild(warn);
        }
        body.appendChild(dpDiv);

        // Data export
        const expDiv = el('div', { class: 'drawer-section' });
        expDiv.appendChild(el('h3', null, 'Data-Export Playbook'));
        const fmtRow = el('div', { class: 'chips', style: 'margin-bottom:8px;' });
        for (const fmt of s.data_export_formats) fmtRow.appendChild(el('span', { class: 'chip' }, fmt));
        expDiv.appendChild(fmtRow);
        expDiv.appendChild(el('p', { style: 'margin:0;font-size:14px;' }, s.data_export_notes));
        body.appendChild(expDiv);

        // Refusal script and references from this record
        const scriptDiv = el('div', { class: 'drawer-section' });
        scriptDiv.appendChild(el('h3', null, 'Retention Refusal & State ARL Script'));
        const textarea = el('textarea', { class: 'script-box', readonly: 'true', id: 'retention-script-text', 'aria-label': 'Retention refusal script' });
        textarea.value = s.retention_script;
        scriptDiv.appendChild(textarea);

        const copyRow = el('div', { style: 'display:flex;align-items:center;gap:10px;margin-top:8px;' });
        const copyBtn = el('button', { type: 'button', class: 'btn btn-sm', id: 'copy-script-btn' }, 'Copy Script');
        const copyStatus = el('span', { class: 'muted', id: 'copy-script-status' }, '');
        copyBtn.addEventListener('click', async () => {
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(textarea.value);
            } else {
              textarea.select();
              document.execCommand('copy');
            }
            copyStatus.textContent = 'Copied to clipboard';
          } catch {
            textarea.select();
            copyStatus.textContent = 'Selected for copy';
          }
        });
        copyRow.appendChild(copyBtn);
        copyRow.appendChild(copyStatus);
        scriptDiv.appendChild(copyRow);

        const hooksList = el('div', { class: 'chips', style: 'margin-top:10px;' });
        for (const hook of s.state_law_hooks) hooksList.appendChild(el('span', { class: 'chip' }, hook));
        scriptDiv.appendChild(hooksList);

        scriptDiv.appendChild(el('p', { class: 'muted', style: 'margin:10px 0 0;font-size:13px;' },
          'Adapt the wording to your situation. Check any legal references before using them. Keep your cancellation confirmation separately from email preferences.'
        ));
        body.appendChild(scriptDiv);

        // Source provenance
        const provDiv = el('div', { class: 'drawer-section' });
        provDiv.appendChild(el('h3', null, 'Verified Source Provenance'));
        const pLink = el('a', { href: safeHttps(s.source_url), target: '_blank', rel: 'noopener noreferrer', style: 'word-break:break-all;font-size:13px;' }, s.source_url);
        provDiv.appendChild(pLink);
        provDiv.appendChild(el('div', { class: 'chip', style: 'margin-top:6px;display:inline-block;' }, 'SHA-256: ' + s.source_sha256.slice(0, 24) + '…'));
        body.appendChild(provDiv);

        const cta = el('div', { class: 'cta-box' });
        cta.appendChild(el('strong', null, 'Did the steps change? '));
        cta.appendChild(document.createTextNode('Use public sources and leave account details out of your correction. '));
        cta.appendChild(el('a', { href: 'https://github.com/loopfunder/cancel-playbook/blob/main/data/' + encodeURIComponent(s.service_id) + '/data.json', target: '_blank', rel: 'noopener noreferrer' }, 'View the source record'));
        body.appendChild(cta);

        backdrop.setAttribute('data-open', 'true');
        if (!backdrop.open) backdrop.showModal();
        document.getElementById('packet-drawer').scrollTop = 0;
        document.getElementById('close-drawer').focus({ preventScroll: true });
      }

      function openService(serviceId) {
        state.service = serviceId;
        syncUrl(false);
        renderDrawer(serviceId);
      }

      function closeDrawer() {
        state.service = null;
        syncUrl(false);
        renderDrawer(null);
      }

      function renderDirectory() {
        const q = (state.q || '').trim().toLowerCase();
        const cat = state.category || 'all';
        const diff = state.difficulty || 'all';
        const exp = state.exportFilter || 'all';

        const filtered = SERVICES.filter((s) => {
          if (cat !== 'all' && s.category !== cat) return false;
          if (diff !== 'all' && s.difficulty !== diff) return false;
          if (exp === 'direct' && s.data_export_formats.every((f) => f === 'Privacy Request Archive')) return false;
          if (exp === 'portal' && !s.data_export_formats.includes('Privacy Request Archive')) return false;
          if (q) {
            const hay = [
              s.service_name,
              s.service_slug,
              s.category,
              ...(s.billing_descriptors || []),
            ].join(' ').toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        document.getElementById('dir-count').textContent = 'Showing ' + filtered.length + ' of ' + SERVICES.length + ' services';
        const grid = document.getElementById('dir-grid');
        grid.replaceChildren();

        for (const s of filtered) {
          const card = el('article', { class: 'card' });
          const head = el('div', { class: 'card-head' });
          const left = el('div');
          left.appendChild(el('div', { class: 'card-cat' }, s.service_id.toUpperCase() + ' · ' + s.category));
          left.appendChild(el('h3', { class: 'card-title' }, s.service_name));
          head.appendChild(left);
          head.appendChild(el('span', { class: 'badge diff-' + s.difficulty }, DIFF_TEXT[s.difficulty] || s.difficulty));
          card.appendChild(head);

          const descChips = el('div', { class: 'chips' });
          for (const d of s.billing_descriptors.slice(0, 3)) descChips.appendChild(el('span', { class: 'chip' }, d));
          card.appendChild(descChips);

          const info = el('div', { class: 'muted', style: 'font-size:13px;' },
            'Method: ' + (METHOD_TEXT[s.cancel_method] || s.cancel_method) + ' · Export: ' + s.data_export_formats.slice(0, 2).join(', ')
          );
          card.appendChild(info);

          const btnRow = el('div', { style: 'margin-top:auto;display:flex;gap:8px;flex-wrap:wrap;' });
          const openBtn = el('button', { type: 'button', class: 'btn btn-primary btn-sm', 'data-open-service': s.service_id }, 'Open Action Packet');
          openBtn.addEventListener('click', () => openService(s.service_id));
          btnRow.appendChild(openBtn);
          btnRow.appendChild(el('a', {
            class: 'btn btn-sm',
            href: safeHttps(s.cancel_url),
            target: '_blank',
            rel: 'noopener noreferrer',
          }, 'Cancel URL'));
          card.appendChild(btnRow);
          grid.appendChild(card);
        }
      }

      function renderOpenSlots() {
        const grid = document.getElementById('slots-grid');
        grid.replaceChildren();
        for (const slot of OPEN_SLOTS) {
          const card = el('div', { class: 'slot-card' });
          card.appendChild(el('div', { style: 'font-weight:800;color:#0f2b38;' }, slot.title || slot.item_id.toUpperCase()));
          card.appendChild(el('div', { class: 'muted', style: 'font-size:12px;margin-top:2px;' }, slot.slot_path));
          card.appendChild(el('div', { class: 'chip', style: 'margin-top:6px;display:inline-block;' }, slot.tier + ' · ' + slot.points + ' pts · agree=' + (slot.agree || 1)));
          grid.appendChild(card);
        }
      }

      function renderMatcherResult(csvText, sourceLabel) {
        const statusEl = document.getElementById('matcher-status');
        const kpisEl = document.getElementById('matcher-kpis');
        const resEl = document.getElementById('matcher-results');
        if (!csvText || !csvText.trim()) {
          statusEl.textContent = '';
          kpisEl.hidden = true;
          resEl.replaceChildren();
          return;
        }
        const analysis = analyzeStatementCsv(csvText, SERVICES);
        if (!analysis.ok) {
          statusEl.textContent = 'Could not parse CSV: ' + analysis.error;
          kpisEl.hidden = true;
          resEl.replaceChildren();
          return;
        }

        statusEl.textContent = sourceLabel + ': parsed ' + analysis.totalChargesParsed + ' debit charges locally in browser memory.';
        kpisEl.hidden = false;
        kpisEl.replaceChildren();
        for (const [lbl, val] of [
          ['Charges Parsed', String(analysis.totalChargesParsed)],
          ['Matched Services', String(analysis.matched.length)],
          ['Est. Annualized Spend', '$' + analysis.totalAnnualizedUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })],
          ['Unmatched Recurring', String(analysis.unmatchedRecurring.length)],
        ]) {
          const box = el('div', { class: 'kpi' });
          box.appendChild(el('div', { class: 'kpi-label' }, lbl));
          box.appendChild(el('div', { class: 'kpi-value' }, val));
          kpisEl.appendChild(box);
        }

        resEl.replaceChildren();
        if (analysis.matched.length > 0) {
          resEl.appendChild(el('h3', { style: 'margin:14px 0 8px;font-size:16px;' }, 'Matched Subscriptions & Playbooks'));
          const wrap = el('div', { class: 'table-wrap' });
          const table = el('table');
          const thead = el('thead');
          const htr = el('tr');
          for (const h of ['Service', 'Statement Match', 'Cadence & Latest', 'Est. Annual', 'Difficulty', 'Action']) {
            htr.appendChild(el('th', null, h));
          }
          thead.appendChild(htr);
          table.appendChild(thead);

          const tbody = el('tbody');
          for (const m of analysis.matched) {
            const tr = el('tr');
            const tdSvc = el('td');
            tdSvc.appendChild(el('strong', null, m.service_name));
            tdSvc.appendChild(el('div', { class: 'muted', style: 'font-size:12px;' }, m.category));
            tr.appendChild(tdSvc);

            const tdMatch = el('td');
            tdMatch.appendChild(el('span', { class: 'chip' }, m.matchedDescriptor));
            tdMatch.appendChild(el('div', { class: 'muted', style: 'font-size:12px;margin-top:3px;' }, m.sampleDescription));
            tr.appendChild(tdMatch);

            tr.appendChild(el('td', null, m.count + 'x (' + m.cadence.replace('_', ' ') + ') · $' + m.latestAmount.toFixed(2)));
            tr.appendChild(el('td', { style: 'font-weight:700;' }, '$' + m.annualizedUsd.toFixed(2) + '/yr'));

            const tdDiff = el('td');
            tdDiff.appendChild(el('span', { class: 'badge diff-' + m.difficulty }, DIFF_TEXT[m.difficulty] || m.difficulty));
            tr.appendChild(tdDiff);

            const tdAct = el('td');
            const actBtn = el('button', { type: 'button', class: 'btn btn-primary btn-sm' }, 'Action Packet');
            actBtn.addEventListener('click', () => openService(m.service_id));
            tdAct.appendChild(actBtn);
            tr.appendChild(tdAct);
            tbody.appendChild(tr);
          }
          table.appendChild(tbody);
          wrap.appendChild(table);
          resEl.appendChild(wrap);
        }

        if (analysis.unmatchedRecurring.length > 0) {
          resEl.appendChild(el('h3', { style: 'margin:18px 0 8px;font-size:16px;' }, 'Other recurring charges without a directory match'));
          const wrap2 = el('div', { class: 'table-wrap' });
          const table2 = el('table');
          const tbody2 = el('tbody');
          for (const u of analysis.unmatchedRecurring) {
            const tr = el('tr');
            tr.appendChild(el('td', null, u.sampleDescription));
            tr.appendChild(el('td', null, u.count + 'x · $' + u.latestAmount.toFixed(2)));
            tr.appendChild(el('td', null, 'Est. $' + u.annualizedUsd.toFixed(2) + '/yr'));
            tbody2.appendChild(tr);
          }
          table2.appendChild(tbody2);
          wrap2.appendChild(table2);
          resEl.appendChild(wrap2);
        }
      }

      // Initialize category options
      const catSel = document.getElementById('dir-category');
      const cats = [...new Set(SERVICES.map((s) => s.category))].sort();
      for (const c of cats) catSel.appendChild(el('option', { value: c }, c));

      // Bind directory controls
      const searchInput = document.getElementById('dir-search');
      const diffSel = document.getElementById('dir-difficulty');
      const expSel = document.getElementById('dir-export');

      function restoreFilters() {
        searchInput.value = state.q;
        for (const [control, key] of [[catSel, 'category'], [diffSel, 'difficulty'], [expSel, 'exportFilter']]) {
          if (![...control.options].some(option => option.value === state[key])) state[key] = 'all';
          control.value = state[key];
        }
      }
      restoreFilters();

      searchInput.addEventListener('input', () => { state.q = searchInput.value; syncUrl(true); renderDirectory(); });
      catSel.addEventListener('change', () => { state.category = catSel.value; syncUrl(true); renderDirectory(); });
      diffSel.addEventListener('change', () => { state.difficulty = diffSel.value; syncUrl(true); renderDirectory(); });
      expSel.addEventListener('change', () => { state.exportFilter = expSel.value; syncUrl(true); renderDirectory(); });

      // Bind tabs
      for (const v of VALID_VIEWS) {
        const tab = document.getElementById('tab-' + v);
        tab.setAttribute('aria-controls', 'view-' + v);
        tab.addEventListener('click', () => setView(v, false));
        tab.addEventListener('keydown', (e) => {
          const i = VALID_VIEWS.indexOf(v);
          const count = VALID_VIEWS.length;
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
          e.preventDefault();
          const next = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1
            : (i + (e.key === 'ArrowLeft' ? -1 : 1) + count) % count;
          setView(VALID_VIEWS[next]);
          document.getElementById('tab-' + VALID_VIEWS[next]).focus();
        });
      }

      // Bind CSV upload & sample loader
      const fileInput = document.getElementById('csv-file-input');
      const dropzone = document.getElementById('csv-dropzone');
      let pendingRead;
      function discardRead() {
        if (pendingRead) pendingRead.abort();
        pendingRead = null;
      }
      function handleFile(file) {
        if (!file) return;
        discardRead();
        renderMatcherResult('', '');
        const reader = new FileReader();
        pendingRead = reader;
        reader.onload = () => {
          if (pendingRead !== reader) return;
          pendingRead = null;
          renderMatcherResult(String(reader.result || ''), 'Loaded "' + file.name + '"');
        };
        reader.onerror = () => {
          if (pendingRead !== reader) return;
          pendingRead = null;
          document.getElementById('matcher-status').textContent = 'Could not open this file. Choose a readable CSV.';
        };
        reader.readAsText(file);
      }
      fileInput.addEventListener('change', (e) => handleFile(e.target.files && e.target.files[0]));
      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('drag-over'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        handleFile(file);
      });
      document.getElementById('load-sample-csv').addEventListener('click', () => {
        discardRead();
        fileInput.value = '';
        renderMatcherResult(SAMPLE_STATEMENT_CSV, 'Sample Statement CSV');
      });
      document.getElementById('clear-csv').addEventListener('click', () => {
        discardRead();
        fileInput.value = '';
        renderMatcherResult('', '');
      });

      // Bind drawer close
      document.getElementById('close-drawer').addEventListener('click', closeDrawer);
      document.getElementById('packet-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'packet-backdrop') closeDrawer();
      });
      document.getElementById('packet-backdrop').addEventListener('cancel', (e) => {
        e.preventDefault();
        closeDrawer();
      });
      window.addEventListener('popstate', () => {
        const previous = state;
        state = parseAtlasUrl(window.location.search, VALID_IDS);
        setView(state.view, true);
        restoreFilters();
        // Keep the opener in the DOM when Back only closes the packet. The native
        // dialog can then restore focus to the service that was being inspected.
        if (['q', 'category', 'difficulty', 'exportFilter'].some(key => previous[key] !== state[key])) {
          renderDirectory();
        }
        renderDrawer(state.service);
      });

      renderDirectory();
      renderOpenSlots();
      setView(state.view, true);
      if (new URLSearchParams(window.location.search).get('demo') === '1') {
        setView('matcher', true);
        renderMatcherResult(SAMPLE_STATEMENT_CSV, 'Sample Statement CSV');
      }
      if (state.service) renderDrawer(state.service);
    })();
  </script>
</body>
</html>
`;
}

function main() {
  const dataDir = path.join(ROOT, 'data');
  const thumbsDir = path.join(ROOT, 'thumbs');
  const itemsDir = path.join(ROOT, 'desk/items');
  fs.mkdirSync(thumbsDir, { recursive: true });

  const serviceIds = fs.readdirSync(dataDir).filter((n) => /^s\d{3}$/.test(n)).sort();
  if (!serviceIds.length) {
    throw new Error('No data/sNNN/data.json records found.');
  }

  const services = serviceIds.map((id) => {
    const file = path.join(dataDir, id, 'data.json');
    const raw = fs.readFileSync(file);
    const data = JSON.parse(raw.toString('utf8'));
    return {
      ...data,
      _bytes: raw.length,
      _sha256: sha256(raw),
      _rel: `data/${id}/data.json`,
    };
  });

  const builtSet = new Set(serviceIds);
  const openSlots = fs
    .readdirSync(itemsDir)
    .filter((n) => n.endsWith('.json'))
    .sort()
    .map((n) => JSON.parse(fs.readFileSync(path.join(itemsDir, n), 'utf8')))
    .filter((slot) => !builtSet.has(slot.item_id))
    .map((slot) => ({
      item_id: slot.item_id,
      title: slot.title,
      slot_path: slot.slot_path,
      points: slot.points,
      agree: slot.agree || 1,
      tier: slot.detail?.tier || 'standard',
    }));

  // 1. Write one thumbnail per published service
  for (const svc of services) {
    fs.writeFileSync(path.join(thumbsDir, `${svc.service_id}.svg`), renderThumbSvg(svc), 'utf8');
  }

  // 2. Write data/all.ndjson (stripped of internal helper fields)
  const cleanRecords = services.map(({ _bytes, _sha256, _rel, ...rest }) => rest);
  const ndjsonContent = cleanRecords.map((r) => JSON.stringify(r)).join('\n') + '\n';
  fs.writeFileSync(path.join(dataDir, 'all.ndjson'), ndjsonContent, 'utf8');

  // 3. Write data/index.json via registry-format
  const indexData = buildIndexData(ROOT, { local: false });
  fs.writeFileSync(path.join(dataDir, 'index.json'), JSON.stringify(indexData, null, 2) + '\n', 'utf8');

  // 4. Write datapackage.json
  const datapackage = {
    profile: 'data-package',
    name: 'cancel-playbook',
    title: 'Free Unsubscribe & Data-Export Playbook',
    description:
      `Verified cancellation URLs, billing descriptors, click paths, dark-pattern notes, retention refusal scripts, and data-export instructions across ${services.length} everyday consumer and SaaS memberships (CC0-1.0).`,
    version: '0.1.0',
    licenses: [
      {
        name: 'CC0-1.0',
        title: 'Creative Commons Zero v1.0 Universal',
        path: 'https://creativecommons.org/publicdomain/zero/1.0/',
      },
    ],
    sources: services.map((s) => ({
      title: s.service_name,
      path: s.source_url,
      hash: `sha256:${s.source_sha256}`,
    })),
    resources: [
      {
        name: 'all-services-ndjson',
        path: 'data/all.ndjson',
        format: 'ndjson',
        mediatype: 'application/x-ndjson',
        encoding: 'utf-8',
        bytes: Buffer.byteLength(ndjsonContent, 'utf8'),
        hash: `sha256:${sha256(Buffer.from(ndjsonContent, 'utf8'))}`,
        description: 'Combined newline-delimited JSON containing one canonical service record per line.',
      },
      ...services.map((s) => ({
        name: s.service_id,
        title: s.service_name,
        path: s._rel,
        format: 'json',
        mediatype: 'application/json',
        encoding: 'utf-8',
        bytes: s._bytes,
        hash: `sha256:${s._sha256}`,
      })),
    ],
  };
  fs.writeFileSync(path.join(ROOT, 'datapackage.json'), JSON.stringify(datapackage, null, 2) + '\n', 'utf8');

  // 5. Write index.html
  fs.writeFileSync(path.join(ROOT, 'index.html'), buildHtml(cleanRecords, openSlots), 'utf8');

  console.log(`BUILT ATLAS: ${services.length} services, ${openSlots.length} open slots, ${services.length} SVG thumbs, index.html, data/index.json, data/all.ndjson, datapackage.json`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main();
