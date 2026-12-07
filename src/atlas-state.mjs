// Pure URL query-state serializer and parser for Free Unsubscribe & Data-Export Playbook.

export const VALID_VIEWS = Object.freeze(['matcher', 'directory', 'slots']);

export function parseAtlasUrl(search, validIds) {
  const params = new URLSearchParams(search || '');
  const idSet = new Set(Array.isArray(validIds) ? validIds : []);
  const rawView = params.get('view') || 'matcher';
  const view = VALID_VIEWS.includes(rawView) ? rawView : 'matcher';

  const rawService = params.get('service') || '';
  const service = idSet.has(rawService) ? rawService : null;

  const q = (params.get('q') || '').slice(0, 100);
  const category = (params.get('cat') || 'all').slice(0, 60);
  const difficulty = (params.get('diff') || 'all').slice(0, 30);
  const exportFilter = (params.get('export') || 'all').slice(0, 30);

  return {
    view,
    service,
    q,
    category,
    difficulty,
    exportFilter,
  };
}

export function buildAtlasUrl(state, baseUrl) {
  const params = new URLSearchParams();
  const view = VALID_VIEWS.includes(state?.view) ? state.view : 'matcher';
  if (view !== 'matcher') params.set('view', view);
  if (state?.service) params.set('service', state.service);
  if (state?.q) params.set('q', state.q);
  if (state?.category && state.category !== 'all') params.set('cat', state.category);
  if (state?.difficulty && state.difficulty !== 'all') params.set('diff', state.difficulty);
  if (state?.exportFilter && state.exportFilter !== 'all') params.set('export', state.exportFilter);

  const qs = params.toString();
  const cleanBase = String(baseUrl || '').split('?')[0];
  return qs ? `${cleanBase}?${qs}` : cleanBase;
}
