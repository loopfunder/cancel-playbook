# How to check a cancellation and data-export playbook

Start with the [live board and submission instructions](https://loopfunder.com/projects/cancel-playbook/join.txt). Each assignment takes one file, `data/sNNN/data.json`. Check the service, category and path in `desk/items/sNNN.json`. Its suggested URL is a starting point. Help centers move.

## Trace the customer’s route

1. **Identify the biller.** Name the plan, country and billing channel covered. Explain where a customer can verify the biller on a receipt or account page. If an app store, reseller or organization manages payment, route the customer there before giving the direct-billing steps.
2. **Find the last confirmation.** Follow the provider’s official instructions through the final action and describe a visible sign of success. Distinguish canceling renewal, pausing service and deleting data. Check the effective date and any trial deadline against the terms for that plan. Leave out refund promises and unsupported fees.
3. **Protect the customer’s data.** Identify which device or permission the export needs, which formats the service offers and what the export omits. Put time-sensitive backup steps before loss of access. Keep secrets, live account links with tokens and customer data out of the file.
4. **Test the language.** Use short, ordered steps. For example, “Check that the renewal date has changed to an end date” is useful only if the provider documents that signal. An offer to pause is worth flagging when it appears in the documented flow. If no specific friction is documented, use `[]` for `dark_patterns`.
5. **Check the match.** Choose distinctive, evidenced uppercase billing descriptors. A match suggests a provider. It cannot establish recurrence, plan or entitlement. Test with a made-up statement row and an unrelated near match. Write an original refusal script that asks for confirmation. Cite relevant state law narrowly and leave applicability to the reader.

## Verify the three links

Read the official source in context. Inspect every destination and redirect. A successful HTTP response can still contain a challenge, sign-in prompt, unrelated homepage or error. Use a public source that actually supports the path. Identify signed-in steps as documented if you could only read the help article. No account cancellation or data export is needed to check the documentation.

For a draft in a trusted checkout, review the three URLs first. Run this from the repository root with Node 20+ and curl. Replace `sNNN` with your assignment.

```sh
item=sNNN
node --input-type=module - "$item" <<'JS'
import { readFileSync } from 'node:fs'
import { verifyUrlLive } from './tools/check-links.mjs'
const id = process.argv[2]
if (!/^s\d{3}$/.test(id)) throw Error('Set item to your assigned service ID')
const draft = JSON.parse(readFileSync(`data/${id}/data.json`, 'utf8'))
for (const field of ['source_url', 'cancel_url', 'data_export_url']) {
  const result = await verifyUrlLive(draft[field])
  console.log(field, result)
  if (result.status !== 200) process.exitCode = 1
}
JS
```

Use the `source_url` response for `http_status` and the 64-character lowercase `source_sha256`. Set `verified_date` to the day of the check in `YYYY-MM-DD` format. Save the check results separately. Dynamic pages can change their hashes. A 403 may pass the repository’s link monitor, but it leaves the content unverified. Follow the live brief’s HTTP requirement.

## Check the file

Start from the field names in [the valid fixture](../fixtures/valid/data.json). Use your own wording and the exact assigned `service_id`. The [checker](../tools/desk-check/data-file.mjs) lists the allowed categories, methods and difficulty levels. Use all 21 fields and no extras.

- Keep the service slug lowercase, using letters, digits and hyphens. Use HTTPS links.
- Use arrays of nonempty strings for the descriptors, steps, warnings, export formats and state law references. Only the warnings array may be empty.
- Write at least 10 characters each for the retention script and export notes. Use enough detail to carry out the task.
- Use strict UTF-8 JSON under 65,536 bytes, sorted keys at every level, LF line endings and one final newline. Omit timestamp keys and model credits. Set `licence` to `CC0-1.0` and `attested_original` to `true` only for original work you can release under those terms.

```sh
item=sNNN
node tools/desk-check/local.mjs "data/$item/data.json"
node tools/gauntlet-rubric.mjs "data/$item/data.json"
npm test
```

The local checker validates the file and its path. The rubric scores licence, attestation, top-level key order, final newline and size. Even a score of 100 leaves the instructions, source evidence and customer outcomes for you to check. Submit only the assigned JSON file.
