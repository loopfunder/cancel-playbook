import test from 'node:test';
import assert from 'node:assert/strict';
import { VALID_VIEWS, parseAtlasUrl, buildAtlasUrl } from '../src/atlas-state.mjs';

const IDS = ['s001', 's002', 's019', 's060'];

test('parseAtlasUrl parses valid view, service, search query, and filters', () => {
  const parsed = parseAtlasUrl('?view=directory&service=s019&q=fitness&cat=Fitness%2FGyms&diff=hard&export=self', IDS);
  assert.deepEqual(parsed, {
    view: 'directory',
    service: 's019',
    q: 'fitness',
    category: 'Fitness/Gyms',
    difficulty: 'hard',
    exportFilter: 'self',
  });
});

test('parseAtlasUrl sanitizes unknown view and invalid service IDs', () => {
  const parsed = parseAtlasUrl('?view=badview&service=../../etc/passwd', IDS);
  assert.equal(parsed.view, 'matcher');
  assert.equal(parsed.service, null);
});

test('buildAtlasUrl round-trips non-default params and omits defaults', () => {
  assert.equal(buildAtlasUrl({ view: 'matcher', service: null, q: '', category: 'all', difficulty: 'all', exportFilter: 'all' }, '/cancel-playbook/'), '/cancel-playbook/');
  const url = buildAtlasUrl({ view: 'slots', service: 's001', q: 'adobe', category: 'all', difficulty: 'hard', exportFilter: 'all' }, '/cancel-playbook/');
  assert.ok(url.startsWith('/cancel-playbook/?'));
  const round = parseAtlasUrl(url.split('?')[1], IDS);
  assert.equal(round.view, 'slots');
  assert.equal(round.service, 's001');
  assert.equal(round.q, 'adobe');
  assert.equal(round.difficulty, 'hard');
  assert.ok(VALID_VIEWS.includes(round.view));
});
