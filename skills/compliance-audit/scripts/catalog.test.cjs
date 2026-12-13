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
    // Read as `any`: this test is what checks the shape of a check file.
    const check = /** @type {any} */ (util.readJson(path.join(dir, file)));
    assert.strictEqual(file, `${check.id}.json`, 'file name must be the check id');
    assert.match(check.id, /^[A-Z]{3}-\d{3}$/);
    assert.ok(!ids.has(check.id));
    ids.add(check.id);
    assert.ok(DOMAINS.includes(check.domain), `${check.id}: unknown domain ${check.domain}`);
    for (const key of ['title', 'pass_criteria', 'fail_criteria', 'inconclusive_when', 'auditor_note', 'remediation_hint']) {
      assert.ok(typeof check[key] === 'string' && check[key].length > 10, `${check.id}: ${key}`);
    }
    assert.ok(Array.isArray(check.signals) && check.signals.length > 0);
    assert.ok(check.provable_from.every((/** @type {string} */ p) => ['repo', 'github_api'].includes(p)));
    for (const [fwId, controls] of Object.entries(check.mappings)) {
      assert.strictEqual(typeof check.mappings_confirmed[fwId], 'boolean', `${check.id}: mappings_confirmed.${fwId}`);
      // Every mapping states why the check is evidence for that control.
      assert.deepStrictEqual(Object.keys(check.mapping_basis[fwId]).sort(), [...controls].sort(), `${check.id}: mapping_basis.${fwId}`);
      for (const why of Object.values(check.mapping_basis[fwId])) assert.ok(why.length > 30);
    }
    if (check.applies_when) {
      assert.ok(check.applies_when.any.every((/** @type {string} */ t) => TAGS.includes(t)), `${check.id}: unknown stack tag`);
      assert.ok(check.when_not_applicable, `${check.id}: needs when_not_applicable`);
    }
    assert.ok(check.collectors.length > 0);
    const collectorIds = new Set();
    for (const c of check.collectors) {
      assert.ok(c.id && !collectorIds.has(c.id), `${check.id}: collector ids must be unique`);
      collectorIds.add(c.id);
      assert.ok(['files', 'grep', 'github_api'].includes(c.type));
      if (c.type !== 'github_api') c.globs.forEach((/** @type {string} */ g) => globToRegExp(g));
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

// Number of controls per series, as verified against the published outlines
// (see docs/framework-sources.md). A typo in a framework file fails here.
/** @type {Record<string, Record<string, number>>} */
const SERIES = {
  soc2: {
    CC1: 5, CC2: 3, CC3: 4, CC4: 2, CC5: 3, CC6: 8, CC7: 5, CC8: 1, CC9: 2, A1: 3, C1: 2, PI1: 5,
    P1: 1, P2: 1, P3: 2, P4: 3, P5: 2, P6: 7, P7: 1, P8: 1,
  },
  iso27001_2022: { 'A.5': 37, 'A.6': 8, 'A.7': 14, 'A.8': 34 },
  fedramp_20x: {
    'KSI-CED': 1, 'KSI-CMT': 4, 'KSI-CNA': 8, 'KSI-IAM': 6, 'KSI-INR': 3, 'KSI-MLA': 5, 'KSI-PIY': 5, 'KSI-RPL': 4,
    'KSI-SCR': 2, 'KSI-SVC': 8,
  },
};

test('framework files are consistent', () => {
  /** @type {Record<string, number>} */
  const expected = { soc2: 61, iso27001_2022: 93, fedramp_20x: 46 };
  for (const fwId of util.FRAMEWORK_IDS) {
    const fw = util.loadFramework(fwId);
    const all = frameworkControls(fw, fw.categories.map((c) => c.id)).map((c) => c.id);
    assert.strictEqual(all.length, expected[fwId]);
    /** @type {Record<string, number>} */
    const series = {};
    for (const id of all) {
      const key = id.replace(/(\.\d+|-[A-Z]{3})$/, '');
      series[key] = (series[key] || 0) + 1;
    }
    assert.deepStrictEqual(series, SERIES[fwId], `${fwId}: controls per series`);
    assert.ok(fw.verification && fw.verification.identifiers.startsWith('Confirmed'), `${fwId}: identifiers must be verified`);
    assert.strictEqual(new Set(all).size, all.length, 'control ids are unique');
    for (const id of [...Object.keys(fw.outside_repo), ...Object.keys(fw.topics)]) assert.ok(all.includes(id), `${fwId}: ${id}`);
    for (const entry of Object.values(fw.outside_repo)) assert.ok(entry.topic && entry.evidence);
    // A control is either checked from code or outside the repository, never both.
    const mapped = new Set(util.loadChecks().flatMap((c) => c.mappings[fwId] || []));
    for (const id of Object.keys(fw.outside_repo)) assert.ok(!mapped.has(id), `${fwId} ${id} is mapped by a check and listed as outside_repo`);
  }
});

test('report-schema.json rejects a verdict outside the allowed set', () => {
  const schema = /** @type {any} */ (util.readJson(path.join(util.SKILL_DIR, 'report-schema.json')));
  const errors = validate(schema.definitions.finding, { check_id: 'ACC-001', verdict: 'passed' }, schema);
  assert.ok(errors.some((e) => e.includes('$.verdict')));
  assert.ok(errors.some((e) => e.includes('missing "evidence"')));
});

test('globs', () => {
  const m = (/** @type {string} */ glob, /** @type {string} */ p) => globToRegExp(glob).test(p);
  assert.ok(m('**/*.tf', 'main.tf'));
  assert.ok(m('**/*.tf', 'infra/prod/main.tf'));
  assert.ok(!m('*.tf', 'infra/main.tf'));
  assert.ok(m('.github/workflows/*.{yml,yaml}', '.github/workflows/ci.yaml'));
  assert.ok(!m('.github/workflows/*.{yml,yaml}', '.github/workflows/ci.json'));
  assert.ok(m('test/**', 'test/a/b.js'));
  assert.ok(!m('renovate.json', 'renovate_json'));
});

const README = path.join(util.SKILL_DIR, '..', '..', 'README.md');
// An installed copy of the skill has no README of the repository.
test('the README lists every check with its current mappings', { skip: !fs.existsSync(path.join(util.SKILL_DIR, '..', '..', 'CITATION.cff')) }, () => {
  const readme = fs.readFileSync(README, 'utf8');
  const table = readme.slice(readme.indexOf('<!-- checks:start -->'), readme.indexOf('<!-- checks:end -->'));
  for (const check of util.loadChecks()) {
    const row = `| ${check.id} | ${check.title} | ${check.mappings.soc2.join(', ') || '-'} | ${check.mappings.iso27001_2022.join(', ') || '-'} | ${check.mappings.fedramp_20x.join(', ') || '-'} |`;
    assert.ok(table.includes(row), `README row for ${check.id} is missing or stale`);
  }
});
