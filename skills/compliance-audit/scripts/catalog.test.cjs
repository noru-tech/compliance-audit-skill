'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const util = require('./lib/util.cjs');
const { frameworkControls } = require('./lib/run.cjs');
const { validate } = require('./lib/schema.cjs');
const { globToRegExp } = util;

const DOMAINS = [
  'change-management', 'secure-development', 'access-control', 'secrets', 'cryptography',
  'logging-monitoring', 'vulnerability-management', 'infrastructure', 'backup-recovery', 'data-lifecycle',
];
const TAGS = ['node', 'python', 'go', 'terraform', 'github_actions', 'gitlab_ci', 'docker', 'web_service'];

test('every check file is well formed', () => {
  const dir = path.join(util.SKILL_DIR, 'checks');
  const ids = new Set();
  for (const file of fs.readdirSync(dir)) {
    const check = util.readJson(path.join(dir, file));
    assert.strictEqual(file, `${check.id}.json`, 'file name must be the check id');
    assert.match(check.id, /^[A-Z]{3}-\d{3}$/);
    assert.ok(!ids.has(check.id));
    ids.add(check.id);
    assert.ok(DOMAINS.includes(check.domain), `${check.id}: unknown domain ${check.domain}`);
    for (const key of ['title', 'pass_criteria', 'fail_criteria', 'inconclusive_when', 'auditor_note', 'remediation_hint']) {
      assert.ok(typeof check[key] === 'string' && check[key].length > 10, `${check.id}: ${key}`);
    }
    assert.ok(Array.isArray(check.signals) && check.signals.length > 0);
    assert.ok(check.provable_from.every((p) => ['repo', 'github_api'].includes(p)));
    assert.strictEqual(typeof check.mappings_confirmed, 'boolean');
    if (check.applies_when) {
      assert.ok(check.applies_when.any.every((t) => TAGS.includes(t)), `${check.id}: unknown stack tag`);
      assert.ok(check.when_not_applicable, `${check.id}: needs when_not_applicable`);
    }
    assert.ok(check.collectors.length > 0);
    const collectorIds = new Set();
    for (const c of check.collectors) {
      assert.ok(c.id && !collectorIds.has(c.id), `${check.id}: collector ids must be unique`);
      collectorIds.add(c.id);
      assert.ok(['files', 'grep', 'github_api'].includes(c.type));
      if (c.type !== 'github_api') c.globs.forEach((g) => globToRegExp(g));
      if (c.type === 'grep') new RegExp(c.regex, c.flags || '');
      if (c.type === 'github_api') assert.ok(check.provable_from.includes('github_api'));
    }
  }
  assert.ok(ids.size >= 5);
});

test('every mapping names a control that the framework file lists', () => {
  for (const check of util.loadChecks()) {
    for (const [fwId, controls] of Object.entries(check.mappings)) {
      assert.ok(util.FRAMEWORK_IDS.includes(fwId), `${check.id}: unknown framework ${fwId}`);
      const fw = util.loadFramework(fwId);
      const all = frameworkControls(fw, fw.categories.map((c) => c.id)).map((c) => c.id);
      for (const id of controls) assert.ok(all.includes(id), `${check.id}: ${fwId} has no control ${id}`);
    }
  }
});

test('framework files are consistent', () => {
  const expected = { soc2: 61, iso27001_2022: 93 };
  for (const fwId of util.FRAMEWORK_IDS) {
    const fw = util.loadFramework(fwId);
    const all = frameworkControls(fw, fw.categories.map((c) => c.id)).map((c) => c.id);
    assert.strictEqual(all.length, expected[fwId]);
    assert.strictEqual(new Set(all).size, all.length, 'control ids are unique');
    for (const id of [...Object.keys(fw.outside_repo), ...Object.keys(fw.topics)]) assert.ok(all.includes(id), `${fwId}: ${id}`);
    for (const entry of Object.values(fw.outside_repo)) assert.ok(entry.topic && entry.evidence);
    // A control is either checked from code or outside the repository, never both.
    const mapped = new Set(util.loadChecks().flatMap((c) => c.mappings[fwId] || []));
    for (const id of Object.keys(fw.outside_repo)) assert.ok(!mapped.has(id), `${fwId} ${id} is mapped by a check and listed as outside_repo`);
  }
});

test('report-schema.json rejects a verdict outside the allowed set', () => {
  const schema = util.readJson(path.join(util.SKILL_DIR, 'report-schema.json'));
  const errors = validate(schema.definitions.finding, { check_id: 'ACC-001', verdict: 'passed' }, schema);
  assert.ok(errors.some((e) => e.includes('$.verdict')));
  assert.ok(errors.some((e) => e.includes('missing "evidence"')));
});

test('globs', () => {
  const m = (glob, p) => globToRegExp(glob).test(p);
  assert.ok(m('**/*.tf', 'main.tf'));
  assert.ok(m('**/*.tf', 'infra/prod/main.tf'));
  assert.ok(!m('*.tf', 'infra/main.tf'));
  assert.ok(m('.github/workflows/*.{yml,yaml}', '.github/workflows/ci.yaml'));
  assert.ok(!m('.github/workflows/*.{yml,yaml}', '.github/workflows/ci.json'));
  assert.ok(m('test/**', 'test/a/b.js'));
  assert.ok(!m('renovate.json', 'renovate_json'));
});
