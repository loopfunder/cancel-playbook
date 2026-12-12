import assert from 'node:assert/strict';
import test from 'node:test';
import { buildHtml } from '../tools/build-atlas.mjs';

const services = [
  { service_id: 's061', billing_descriptors: ['FIRST', 'FIRST.COM'] },
  { service_id: 's078', billing_descriptors: ['OTHER'] },
];

test('directory, sharing cards, and matcher describe the records in this build', () => {
  const html = buildHtml(services, [{ item_id: 's066' }, { item_id: 's071' }, { item_id: 's099' }]);
  assert.match(html, /2 SERVICES · 3 OPEN SLOTS/);
  assert.match(html, /id="tab-directory"[^>]*>2 Services</);
  assert.match(html, /id="tab-slots"[^>]*>3 Open Slots</);
  assert.match(html, /billing descriptors from 2 services/);
  for (const name of ['description', 'og:description', 'twitter:description']) {
    const tag = html.split('\n').find(line => line.includes('="' + name + '"'));
    assert.match(tag, /2 (services|subscriptions)/);
  }
  assert.doesNotMatch(html, /60-Service|s061–s100|<code>s061<\/code>/);
});

test('one remaining slot has a singular label and a named brief', () => {
  const html = buildHtml(services, [{ item_id: 's099', title: 'A < B' }]);
  assert.match(html, /id="tab-slots"[^>]*>1 Open Slot</);
  assert.match(html, /slot\.title/);
  assert.ok(!html.includes('A < B'), 'slot text stays escaped in the embedded payload');
});

test('filled projects show completion and keep the board accessible without claim prompts', () => {
  const html = buildHtml(services, []);
  assert.match(html, /All slots filled/);
  assert.match(html, /https:\/\/loopfunder\.com\/help-build\/cancel-playbook/);
  assert.doesNotMatch(html, /Missing a service|Claim an open slot|remain claimable/);
});
