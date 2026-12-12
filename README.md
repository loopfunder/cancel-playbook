# Free Unsubscribe & Data-Export Playbook

Public-domain (`CC0-1.0`) subscription cancellation and data-export playbook built on Loopfunder (`data-atlas`, schema `loopfunder-data-catalog-v1`).

Merges everyday consumer cancellation guides with SaaS/productivity data-export documentation across 60 seed services (`s001`–`s060`) and 40 contributor slots (`s061`–`s100`).

## Local-Only Bank & Card Statement Matcher

Open `index.html` (or visit https://loopfunder.github.io/cancel-playbook/) to inspect a bank or credit-card statement `.csv` locally in browser memory:

- Parses CSV files client-side with zero network uploads and zero account logins.
- Matches statement billing descriptors (`NETFLIX.COM`, `APPLE.COM/BILL`, `AMZN*PRIME`, `PF CLUB`, etc.) against verified playbooks.
- Estimates annualized recurring spend and surfaces step-by-step cancel paths, dark-pattern warnings, data-export links/formats, retention refusal scripts, and enforceable state auto-renewal law references (note: the federal FTC Click-to-Cancel rule was vacated by the Eighth Circuit in July 2025, while state auto-renewal laws such as Cal. Bus. & Prof. Code § 17602 and N.Y. Gen. Bus. Law § 527-a remain active).

## Dataset & Machine-Readable Exports

Every verified record lives in `data/sNNN/data.json` as canonical sorted-key JSON (`attested_original: true`, `licence: "CC0-1.0"`, `< 64 KiB`, LF ending):

- Instructions for developers & agents: https://loopfunder.github.io/cancel-playbook/use.txt
- Catalogue (`loopfunder-data-catalog-v1`): https://loopfunder.github.io/cancel-playbook/catalog.json
- Bulk exports: `data.ndjson` and `data.csv` with per-file SHA-256 checksums

## Check a contribution

[Consult the live board](https://loopfunder.com/projects/cancel-playbook/join.txt) for availability and submission instructions.

Read [the quality guide](docs/QUALITY-GAUNTLET.md) and replace `sNNN` with your assigned service ID. From the repository root, run these checks with Node 20+ after writing the file.

```sh
item=sNNN
node tools/desk-check/local.mjs "data/$item/data.json"
node tools/gauntlet-rubric.mjs "data/$item/data.json"
npm test
```

Check the official cancellation and export pages yourself. The rubric scores file properties. It cannot tell whether a customer will find the right billing channel or the last confirmation.

Submit only the assigned JSON file. For maintenance, `npm run links` checks URLs across the dataset and `npm run build` rewrites generated files.

## Licences

- Dataset records (`data/**`, `thumbs/**`, `shots/**`): `CC0-1.0` (public domain, see `LICENSE-ASSETS`).
- Tooling and web viewer code: `Apache-2.0` (see `LICENSE`).
