-- One-step Supabase registration for Free Unsubscribe & Data-Export Playbook (cancel-playbook).
insert into desk.projects (
  slug, owner_user_id, repo_owner, repo_name, default_branch, state, licence, title, summary, site_url,
  item_one, item_many, built_one, built_many, whole_name, site_label,
  capability_rung, ladder_enabled, max_bundle_bytes, max_bundle_files, max_asset_bytes, allowed_media_types
) values (
  'cancel-playbook', 'e53c0b64-5abe-4c63-acd7-8ec269f86ac7'::uuid, 'loopfunder', 'cancel-playbook', 'main', 'open', 'CC0-1.0',
  'Free Unsubscribe & Data-Export Playbook', 'Verified cancellation URLs, click paths, dark-pattern notes, retention refusal scripts, and data-export instructions across 60 major consumer and SaaS memberships, plus a local browser CSV statement matcher.',
  'https://loopfunder.github.io/cancel-playbook/',
  'service slot', 'service slots', 'service playbook', 'service playbooks', 'cancel playbook', 'Open Cancel Playbook',
  0, true, 65536, 1, 65536, ARRAY['application/json', 'text/csv', 'application/x-ndjson']::text[]
) on conflict (slug) do nothing;

insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's001', 'Free Unsubscribe & Data-Export Playbook Record S001', 'Extract one canonical byte-deterministic data.json record for slot s001 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s001/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s001 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's002', 'Free Unsubscribe & Data-Export Playbook Record S002', 'Extract one canonical byte-deterministic data.json record for slot s002 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s002/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s002 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's003', 'Free Unsubscribe & Data-Export Playbook Record S003', 'Extract one canonical byte-deterministic data.json record for slot s003 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s003/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s003 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's004', 'Free Unsubscribe & Data-Export Playbook Record S004', 'Extract one canonical byte-deterministic data.json record for slot s004 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s004/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s004 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's005', 'Free Unsubscribe & Data-Export Playbook Record S005', 'Extract one canonical byte-deterministic data.json record for slot s005 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s005/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s005 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's006', 'Free Unsubscribe & Data-Export Playbook Record S006', 'Extract one canonical byte-deterministic data.json record for slot s006 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s006/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s006 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's007', 'Free Unsubscribe & Data-Export Playbook Record S007', 'Extract one canonical byte-deterministic data.json record for slot s007 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s007/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s007 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's008', 'Free Unsubscribe & Data-Export Playbook Record S008', 'Extract one canonical byte-deterministic data.json record for slot s008 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s008/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s008 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's009', 'Free Unsubscribe & Data-Export Playbook Record S009', 'Extract one canonical byte-deterministic data.json record for slot s009 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s009/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s009 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's010', 'Free Unsubscribe & Data-Export Playbook Record S010', 'Extract one canonical byte-deterministic data.json record for slot s010 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s010/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s010 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's011', 'Free Unsubscribe & Data-Export Playbook Record S011', 'Extract one canonical byte-deterministic data.json record for slot s011 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s011/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s011 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's012', 'Free Unsubscribe & Data-Export Playbook Record S012', 'Extract one canonical byte-deterministic data.json record for slot s012 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s012/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s012 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's013', 'Free Unsubscribe & Data-Export Playbook Record S013', 'Extract one canonical byte-deterministic data.json record for slot s013 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s013/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s013 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's014', 'Free Unsubscribe & Data-Export Playbook Record S014', 'Extract one canonical byte-deterministic data.json record for slot s014 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s014/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s014 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's015', 'Free Unsubscribe & Data-Export Playbook Record S015', 'Extract one canonical byte-deterministic data.json record for slot s015 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s015/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s015 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's016', 'Free Unsubscribe & Data-Export Playbook Record S016', 'Extract one canonical byte-deterministic data.json record for slot s016 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s016/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s016 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's017', 'Free Unsubscribe & Data-Export Playbook Record S017', 'Extract one canonical byte-deterministic data.json record for slot s017 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s017/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s017 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's018', 'Free Unsubscribe & Data-Export Playbook Record S018', 'Extract one canonical byte-deterministic data.json record for slot s018 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s018/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s018 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's019', 'Free Unsubscribe & Data-Export Playbook Record S019', 'Extract one canonical byte-deterministic data.json record for slot s019 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s019/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s019 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's020', 'Free Unsubscribe & Data-Export Playbook Record S020', 'Extract one canonical byte-deterministic data.json record for slot s020 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s020/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s020 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's021', 'Free Unsubscribe & Data-Export Playbook Record S021', 'Extract one canonical byte-deterministic data.json record for slot s021 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s021/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s021 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's022', 'Free Unsubscribe & Data-Export Playbook Record S022', 'Extract one canonical byte-deterministic data.json record for slot s022 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s022/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s022 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's023', 'Free Unsubscribe & Data-Export Playbook Record S023', 'Extract one canonical byte-deterministic data.json record for slot s023 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s023/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s023 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's024', 'Free Unsubscribe & Data-Export Playbook Record S024', 'Extract one canonical byte-deterministic data.json record for slot s024 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s024/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s024 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's025', 'Free Unsubscribe & Data-Export Playbook Record S025', 'Extract one canonical byte-deterministic data.json record for slot s025 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s025/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s025 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's026', 'Free Unsubscribe & Data-Export Playbook Record S026', 'Extract one canonical byte-deterministic data.json record for slot s026 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s026/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s026 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's027', 'Free Unsubscribe & Data-Export Playbook Record S027', 'Extract one canonical byte-deterministic data.json record for slot s027 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s027/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s027 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's028', 'Free Unsubscribe & Data-Export Playbook Record S028', 'Extract one canonical byte-deterministic data.json record for slot s028 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s028/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s028 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's029', 'Free Unsubscribe & Data-Export Playbook Record S029', 'Extract one canonical byte-deterministic data.json record for slot s029 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s029/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s029 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's030', 'Free Unsubscribe & Data-Export Playbook Record S030', 'Extract one canonical byte-deterministic data.json record for slot s030 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s030/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s030 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's031', 'Free Unsubscribe & Data-Export Playbook Record S031', 'Extract one canonical byte-deterministic data.json record for slot s031 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s031/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s031 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's032', 'Free Unsubscribe & Data-Export Playbook Record S032', 'Extract one canonical byte-deterministic data.json record for slot s032 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s032/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s032 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's033', 'Free Unsubscribe & Data-Export Playbook Record S033', 'Extract one canonical byte-deterministic data.json record for slot s033 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s033/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s033 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's034', 'Free Unsubscribe & Data-Export Playbook Record S034', 'Extract one canonical byte-deterministic data.json record for slot s034 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s034/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s034 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's035', 'Free Unsubscribe & Data-Export Playbook Record S035', 'Extract one canonical byte-deterministic data.json record for slot s035 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s035/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s035 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's036', 'Free Unsubscribe & Data-Export Playbook Record S036', 'Extract one canonical byte-deterministic data.json record for slot s036 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s036/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s036 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's037', 'Free Unsubscribe & Data-Export Playbook Record S037', 'Extract one canonical byte-deterministic data.json record for slot s037 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s037/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s037 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's038', 'Free Unsubscribe & Data-Export Playbook Record S038', 'Extract one canonical byte-deterministic data.json record for slot s038 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s038/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s038 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's039', 'Free Unsubscribe & Data-Export Playbook Record S039', 'Extract one canonical byte-deterministic data.json record for slot s039 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s039/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s039 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's040', 'Free Unsubscribe & Data-Export Playbook Record S040', 'Extract one canonical byte-deterministic data.json record for slot s040 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s040/data.json', 'file', 'auto', 3, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s040 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"light","tier":"starter","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's041', 'Free Unsubscribe & Data-Export Playbook Record S041', 'Extract one canonical byte-deterministic data.json record for slot s041 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s041/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s041 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's042', 'Free Unsubscribe & Data-Export Playbook Record S042', 'Extract one canonical byte-deterministic data.json record for slot s042 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s042/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s042 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's043', 'Free Unsubscribe & Data-Export Playbook Record S043', 'Extract one canonical byte-deterministic data.json record for slot s043 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s043/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s043 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's044', 'Free Unsubscribe & Data-Export Playbook Record S044', 'Extract one canonical byte-deterministic data.json record for slot s044 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s044/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s044 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's045', 'Free Unsubscribe & Data-Export Playbook Record S045', 'Extract one canonical byte-deterministic data.json record for slot s045 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s045/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s045 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's046', 'Free Unsubscribe & Data-Export Playbook Record S046', 'Extract one canonical byte-deterministic data.json record for slot s046 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s046/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s046 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's047', 'Free Unsubscribe & Data-Export Playbook Record S047', 'Extract one canonical byte-deterministic data.json record for slot s047 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s047/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s047 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's048', 'Free Unsubscribe & Data-Export Playbook Record S048', 'Extract one canonical byte-deterministic data.json record for slot s048 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s048/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s048 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's049', 'Free Unsubscribe & Data-Export Playbook Record S049', 'Extract one canonical byte-deterministic data.json record for slot s049 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s049/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s049 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's050', 'Free Unsubscribe & Data-Export Playbook Record S050', 'Extract one canonical byte-deterministic data.json record for slot s050 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s050/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s050 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's051', 'Free Unsubscribe & Data-Export Playbook Record S051', 'Extract one canonical byte-deterministic data.json record for slot s051 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s051/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s051 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's052', 'Free Unsubscribe & Data-Export Playbook Record S052', 'Extract one canonical byte-deterministic data.json record for slot s052 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s052/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s052 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's053', 'Free Unsubscribe & Data-Export Playbook Record S053', 'Extract one canonical byte-deterministic data.json record for slot s053 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s053/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s053 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's054', 'Free Unsubscribe & Data-Export Playbook Record S054', 'Extract one canonical byte-deterministic data.json record for slot s054 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s054/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s054 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's055', 'Free Unsubscribe & Data-Export Playbook Record S055', 'Extract one canonical byte-deterministic data.json record for slot s055 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s055/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s055 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's056', 'Free Unsubscribe & Data-Export Playbook Record S056', 'Extract one canonical byte-deterministic data.json record for slot s056 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s056/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s056 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's057', 'Free Unsubscribe & Data-Export Playbook Record S057', 'Extract one canonical byte-deterministic data.json record for slot s057 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s057/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s057 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's058', 'Free Unsubscribe & Data-Export Playbook Record S058', 'Extract one canonical byte-deterministic data.json record for slot s058 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s058/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s058 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's059', 'Free Unsubscribe & Data-Export Playbook Record S059', 'Extract one canonical byte-deterministic data.json record for slot s059 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s059/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s059 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's060', 'Free Unsubscribe & Data-Export Playbook Record S060', 'Extract one canonical byte-deterministic data.json record for slot s060 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s060/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s060 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's061', 'Free Unsubscribe & Data-Export Playbook Record S061', 'Extract one canonical byte-deterministic data.json record for slot s061 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s061/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s061 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's062', 'Free Unsubscribe & Data-Export Playbook Record S062', 'Extract one canonical byte-deterministic data.json record for slot s062 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s062/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s062 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's063', 'Free Unsubscribe & Data-Export Playbook Record S063', 'Extract one canonical byte-deterministic data.json record for slot s063 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s063/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s063 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's064', 'Free Unsubscribe & Data-Export Playbook Record S064', 'Extract one canonical byte-deterministic data.json record for slot s064 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s064/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s064 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's065', 'Free Unsubscribe & Data-Export Playbook Record S065', 'Extract one canonical byte-deterministic data.json record for slot s065 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s065/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s065 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's066', 'Free Unsubscribe & Data-Export Playbook Record S066', 'Extract one canonical byte-deterministic data.json record for slot s066 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s066/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s066 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's067', 'Free Unsubscribe & Data-Export Playbook Record S067', 'Extract one canonical byte-deterministic data.json record for slot s067 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s067/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s067 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's068', 'Free Unsubscribe & Data-Export Playbook Record S068', 'Extract one canonical byte-deterministic data.json record for slot s068 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s068/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s068 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's069', 'Free Unsubscribe & Data-Export Playbook Record S069', 'Extract one canonical byte-deterministic data.json record for slot s069 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s069/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s069 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's070', 'Free Unsubscribe & Data-Export Playbook Record S070', 'Extract one canonical byte-deterministic data.json record for slot s070 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s070/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s070 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's071', 'Free Unsubscribe & Data-Export Playbook Record S071', 'Extract one canonical byte-deterministic data.json record for slot s071 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s071/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s071 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's072', 'Free Unsubscribe & Data-Export Playbook Record S072', 'Extract one canonical byte-deterministic data.json record for slot s072 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s072/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s072 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's073', 'Free Unsubscribe & Data-Export Playbook Record S073', 'Extract one canonical byte-deterministic data.json record for slot s073 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s073/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s073 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's074', 'Free Unsubscribe & Data-Export Playbook Record S074', 'Extract one canonical byte-deterministic data.json record for slot s074 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s074/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s074 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's075', 'Free Unsubscribe & Data-Export Playbook Record S075', 'Extract one canonical byte-deterministic data.json record for slot s075 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s075/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s075 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's076', 'Free Unsubscribe & Data-Export Playbook Record S076', 'Extract one canonical byte-deterministic data.json record for slot s076 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s076/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s076 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's077', 'Free Unsubscribe & Data-Export Playbook Record S077', 'Extract one canonical byte-deterministic data.json record for slot s077 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s077/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s077 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's078', 'Free Unsubscribe & Data-Export Playbook Record S078', 'Extract one canonical byte-deterministic data.json record for slot s078 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s078/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s078 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's079', 'Free Unsubscribe & Data-Export Playbook Record S079', 'Extract one canonical byte-deterministic data.json record for slot s079 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s079/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s079 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's080', 'Free Unsubscribe & Data-Export Playbook Record S080', 'Extract one canonical byte-deterministic data.json record for slot s080 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s080/data.json', 'file', 'auto', 6, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s080 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"standard","tier":"standard","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's081', 'Free Unsubscribe & Data-Export Playbook Record S081', 'Extract one canonical byte-deterministic data.json record for slot s081 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s081/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s081 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's082', 'Free Unsubscribe & Data-Export Playbook Record S082', 'Extract one canonical byte-deterministic data.json record for slot s082 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s082/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s082 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's083', 'Free Unsubscribe & Data-Export Playbook Record S083', 'Extract one canonical byte-deterministic data.json record for slot s083 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s083/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s083 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's084', 'Free Unsubscribe & Data-Export Playbook Record S084', 'Extract one canonical byte-deterministic data.json record for slot s084 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s084/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s084 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's085', 'Free Unsubscribe & Data-Export Playbook Record S085', 'Extract one canonical byte-deterministic data.json record for slot s085 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s085/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s085 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's086', 'Free Unsubscribe & Data-Export Playbook Record S086', 'Extract one canonical byte-deterministic data.json record for slot s086 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s086/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s086 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's087', 'Free Unsubscribe & Data-Export Playbook Record S087', 'Extract one canonical byte-deterministic data.json record for slot s087 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s087/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s087 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's088', 'Free Unsubscribe & Data-Export Playbook Record S088', 'Extract one canonical byte-deterministic data.json record for slot s088 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s088/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s088 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's089', 'Free Unsubscribe & Data-Export Playbook Record S089', 'Extract one canonical byte-deterministic data.json record for slot s089 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s089/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s089 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's090', 'Free Unsubscribe & Data-Export Playbook Record S090', 'Extract one canonical byte-deterministic data.json record for slot s090 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s090/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s090 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's091', 'Free Unsubscribe & Data-Export Playbook Record S091', 'Extract one canonical byte-deterministic data.json record for slot s091 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s091/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s091 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's092', 'Free Unsubscribe & Data-Export Playbook Record S092', 'Extract one canonical byte-deterministic data.json record for slot s092 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s092/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s092 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's093', 'Free Unsubscribe & Data-Export Playbook Record S093', 'Extract one canonical byte-deterministic data.json record for slot s093 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s093/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s093 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's094', 'Free Unsubscribe & Data-Export Playbook Record S094', 'Extract one canonical byte-deterministic data.json record for slot s094 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s094/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s094 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's095', 'Free Unsubscribe & Data-Export Playbook Record S095', 'Extract one canonical byte-deterministic data.json record for slot s095 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s095/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s095 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's096', 'Free Unsubscribe & Data-Export Playbook Record S096', 'Extract one canonical byte-deterministic data.json record for slot s096 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s096/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s096 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's097', 'Free Unsubscribe & Data-Export Playbook Record S097', 'Extract one canonical byte-deterministic data.json record for slot s097 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s097/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s097 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's098', 'Free Unsubscribe & Data-Export Playbook Record S098', 'Extract one canonical byte-deterministic data.json record for slot s098 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s098/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s098 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's099', 'Free Unsubscribe & Data-Export Playbook Record S099', 'Extract one canonical byte-deterministic data.json record for slot s099 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s099/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s099 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
insert into desk.work_items (project_id, item_id, title, brief, acceptance, slot_path, slot_kind, check_kind, points, agree, state, detail)
select id, 's100', 'Free Unsubscribe & Data-Export Playbook Record S100', 'Extract one canonical byte-deterministic data.json record for slot s100 (blind agreement = 2, CC0-1.0, attested_original: true).',
  'Pass local desk-check and blind agreement = 2 (canonical data.json, blind agreement = 2, CC0-1.0 only, attested_original: true).',
  'data/s100/data.json', 'file', 'auto', 12, 2, 'open', '{"summary":"Extract one canonical byte-deterministic data.json record for slot s100 (blind agreement = 2, CC0-1.0, attested_original: true).","effort":"heavy","tier":"hero","measures":["canonical data.json","blind agreement = 2","CC0-1.0 only","attested_original: true"]}'::jsonb
from desk.projects where slug = 'cancel-playbook' on conflict (project_id, item_id) do nothing;
