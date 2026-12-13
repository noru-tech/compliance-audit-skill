'use strict';
// End-to-end tests of the scripts, with hand-written reviewer and verifier
// files standing in for the agents.
const nodeTest = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const util = require('./lib/util.cjs');
const { validateEvidence } = require('./lib/evidence.cjs');

// The tests read output files back loosely: the assertions are the check.
/** @typedef {{ run: any, findings: any[], controls: Record<string, any[]> }} LooseReport */

const FIXTURE = path.resolve(__dirname, '..', '..', '..', 'bench', 'fixtures', 'node-express');
// An installed copy of the skill has the scripts and no fixtures: there, every test here is skipped.
const inSourceRepo = fs.existsSync(FIXTURE);
const test = /** @type {typeof nodeTest} */ (inSourceRepo ? nodeTest : nodeTest.skip);

/**
 * @param {string} name
 * @param {string[]} args
 */
function script(name, args) {
  const res = spawnSync(process.execPath, [path.join(__dirname, name), ...args], { encoding: 'utf8' });
  return { code: res.status, out: res.stdout, err: res.stderr };
}

/**
 * @param {string} rel
 * @param {number} start
 * @param {number} end
 */
function lines(rel, start, end) {
  return fs.readFileSync(path.join(FIXTURE, rel), 'utf8').split('\n').slice(start - 1, end).join('\n');
}

/**
 * @param {string} rel
 * @param {number} start
 * @param {number} end
 */
function snippet(rel, start, end) {
  return { kind: 'snippet', path: rel, start_line: start, end_line: end, snippet: lines(rel, start, end) };
}

/**
 * @param {string} rel
 * @param {string} needle
 */
function findLine(rel, needle) {
  const all = fs.readFileSync(path.join(FIXTURE, rel), 'utf8').split('\n');
  const i = all.findIndex((l) => l.includes(needle));
  assert.ok(i >= 0, `${needle} not in ${rel}`);
  return i + 1;
}

/** @param {string[]} [extra] more arguments for plan.cjs */
function newRun(extra = []) {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'compliance-audit-test-'));
  const plan = script('plan.cjs', ['--repo', FIXTURE, '--out', out, ...extra]);
  assert.strictEqual(plan.code, 0, plan.err);
  const runDir = path.join(out, 'run-1');
  assert.strictEqual(script('collect.cjs', ['--run', runDir]).code, 0);
  return runDir;
}

const RATIONALE = 'A rationale that is long enough to pass the length check.';

/**
 * Reviewer results by group, as an agent would write them.
 * @returns {Record<string, any[] | null>}
 */
function honestReviews() {
  const mount = findLine('src/app.js', "app.use('/api/admin/reports'");
  return {
    'access-control': [{ check_id: 'ACC-001', verdict: 'failed', rationale: RATIONALE, evidence: [snippet('src/app.js', mount, mount)], remediation: 'Add requireAuth to the mount.' }],
    'change-management': [{ check_id: 'CHG-001', verdict: 'inconclusive', rationale: RATIONALE, evidence: [snippet('CODEOWNERS', 1, 1)] }],
    cryptography: [{ check_id: 'CRY-001', verdict: 'verified', rationale: RATIONALE, evidence: [snippet('infra/main.tf', findLine('infra/main.tf', 'storage_encrypted'), findLine('infra/main.tf', 'storage_encrypted'))] }],
    'secure-development': [{ check_id: 'SDL-001', verdict: 'verified', rationale: RATIONALE, evidence: [snippet('.github/workflows/ci.yml', findLine('.github/workflows/ci.yml', 'npm test'), findLine('.github/workflows/ci.yml', 'npm test'))] }],
    'vulnerability-management': [{ check_id: 'VUL-001', verdict: 'failed', rationale: RATIONALE, evidence: [{ kind: 'absence', globs: ['.github/dependabot.{yml,yaml}', 'renovate.json'] }] }],
  };
}

/**
 * @param {string} runDir
 * Writes a review file for every group of the plan. Checks that the test does
 * not name get an honest "inconclusive", so the tests do not depend on the
 * size of the catalog. A group set to null gets no file.
 * @param {Record<string, any[] | null>} reviews
 */
function writeReviews(runDir, reviews) {
  const named = new Map(Object.values(reviews).filter(Boolean).flat().map((r) => [r.check_id, r]));
  const dropped = new Set(Object.entries(reviews).filter(([, v]) => v === null).map(([k]) => k));
  const plan = /** @type {any} */ (util.readJson(path.join(runDir, 'plan.json')));
  for (const group of plan.groups) {
    if (dropped.has(group.id)) continue;
    const results = group.checks.map(
      (/** @type {string} */ id) => named.get(id) || { check_id: id, verdict: 'inconclusive', rationale: RATIONALE, evidence: [snippet('README.md', 1, 1)] },
    );
    util.writeJson(path.join(runDir, 'reviews', `${group.id}.json`), { group: group.id, results });
  }
}

/** @type {Record<string, string>} */
const NAMED = { 'ACC-001': 'failed', 'CHG-001': 'inconclusive', 'CRY-001': 'verified', 'SDL-001': 'verified', 'VUL-001': 'failed' };

/**
 * @param {string} runDir
 * @param {Record<string, any>} verdicts
 */
function writeVerifications(runDir, verdicts) {
  const dir = path.join(runDir, 'verify', 'packets');
  for (const file of fs.readdirSync(dir)) {
    const packet = /** @type {any} */ (util.readJson(path.join(dir, file)));
    const v = verdicts[packet.check_id] || { verdict: 'upheld' };
    util.writeJson(packet.output_path, { check_id: packet.check_id, claim_id: packet.claim_id, rationale: RATIONALE, evidence: [], ...v });
  }
}

test('a complete honest run produces the expected verdicts and valid outputs', () => {
  const runDir = newRun();
  writeReviews(runDir, honestReviews());
  const vp = script('verify-plan.cjs', ['--run', runDir]);
  assert.strictEqual(vp.code, 0, vp.out + vp.err);
  // The inconclusive verdict is not sent to a verifier.
  assert.deepStrictEqual(fs.readdirSync(path.join(runDir, 'verify', 'packets')).sort(), ['ACC-001.json', 'CRY-001.json', 'SDL-001.json', 'VUL-001.json']);
  writeVerifications(runDir, {});
  const merge = script('merge.cjs', ['--run', runDir]);
  assert.strictEqual(merge.code, 0, merge.err);

  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));
  const verdicts = Object.fromEntries(report.findings.map((f) => [f.check_id, f.verdict]));
  for (const [id, verdict] of Object.entries(verdicts)) assert.strictEqual(verdict, NAMED[id] || 'inconclusive', id);
  assert.ok(report.findings.length >= 40);
  assert.strictEqual(report.run.complete, true);
  const cc61 = report.controls.soc2.find((c) => c.id === 'CC6.1');
  assert.strictEqual(cc61.status, 'failed', 'a control takes the weakest verdict of its checks');
  assert.strictEqual(report.controls.iso27001_2022.find((c) => c.id === 'A.6.3').status, 'outside_repo');
  assert.strictEqual(report.controls.iso27001_2022.find((c) => c.id === 'A.8.6').status, 'not_covered');

  const md = fs.readFileSync(path.join(runDir, 'REPORT.md'), 'utf8');
  assert.match(md, /not an audit opinion, an attestation, or a certification/);
  const sarif = /** @type {{ runs: { results: any[] }[] }} */ (util.readJson(path.join(runDir, 'results.sarif')));
  assert.deepStrictEqual(sarif.runs[0].results.map((r) => r.ruleId).sort(), ['ACC-001', 'VUL-001']);
  const manifest = /** @type {{ entries: any[] }} */ (util.readJson(path.join(runDir, 'evidence-manifest.json')));
  assert.ok(manifest.entries.every((e) => e.kind === 'absence' || /^[0-9a-f]{64}$/.test(e.snippet_sha256)));
  assert.strictEqual(fs.readFileSync(path.join(runDir, 'coverage.csv'), 'utf8').trim().split('\n').length, 1 + 33 + 93);

  const valid = script('validate.cjs', ['--findings', path.join(runDir, 'findings.json'), '--repo', FIXTURE]);
  assert.strictEqual(valid.code, 0, valid.err);
});

test('fabricated citations are rejected: 100% of them', () => {
  const ctx = { repo: FIXTURE, runDir: os.tmpdir(), commit: null, files: util.listFiles(FIXTURE) };
  const fabricated = [
    { name: 'file that does not exist', item: { kind: 'snippet', path: 'src/middleware/rate-limit.js', start_line: 1, end_line: 2, snippet: 'const limiter = rateLimit({ max: 100 });' } },
    { name: 'invented text in a real file', item: { kind: 'snippet', path: 'src/app.js', start_line: 19, end_line: 19, snippet: "app.use('/api/admin/reports', requireAuth, adminReports);" } },
    { name: 'real text attributed to the wrong file', item: { ...snippet('src/app.js', 17, 18), path: 'src/server.js' } },
    { name: 'lines beyond the end of the file', item: { kind: 'snippet', path: 'CODEOWNERS', start_line: 40, end_line: 41, snippet: '/src/ @ledgerly/security' } },
    { name: 'path outside the repository', item: { kind: 'snippet', path: '../../../README.md', start_line: 1, end_line: 1, snippet: '# compliance-audit' } },
    { name: 'absolute path', item: { kind: 'snippet', path: '/etc/hostname', start_line: 1, end_line: 1, snippet: 'localhost' } },
    { name: 'empty quote', item: { kind: 'snippet', path: 'src/app.js', start_line: 1, end_line: 1, snippet: '  ' } },
    { name: 'false absence of a file', item: { kind: 'absence', globs: ['CODEOWNERS'] } },
    { name: 'false absence of a pattern', item: { kind: 'absence', globs: ['src/**'], regex: 'requireAuth' } },
    { name: 'unknown kind', item: { kind: 'attestation', statement: 'We review all code.' } },
  ];
  for (const { name, item } of fabricated) {
    assert.strictEqual(validateEvidence(item, ctx).ok, false, name);
  }
});

test('a quote at the wrong lines is accepted only when it is unique in the file, and the lines are corrected', () => {
  const ctx = { repo: FIXTURE, runDir: os.tmpdir(), commit: 'abc', files: util.listFiles(FIXTURE) };
  const real = findLine('src/app.js', "app.use('/api/admin/reports'");
  const moved = /** @type {any} */ (validateEvidence({ kind: 'snippet', path: 'src/app.js', start_line: 3, end_line: 3, snippet: lines('src/app.js', real, real) }, ctx));
  assert.ok(moved.ok);
  assert.strictEqual(moved.evidence.start_line, real);
  assert.deepStrictEqual(moved.evidence.relocated_from, { start_line: 3, end_line: 3 });
  assert.strictEqual(moved.evidence.snippet_sha256, util.sha256(lines('src/app.js', real, real)));
  // "return next();" style lines occur more than once: no guess is made.
  const ambiguous = validateEvidence({ kind: 'snippet', path: 'src/routes/invoices.js', start_line: 1, end_line: 1, snippet: 'return next(err);' }, ctx);
  assert.strictEqual(ambiguous.ok, false);
});

test('a review with a fabricated citation never reaches a verifier or the report as a verdict', () => {
  const runDir = newRun();
  const reviews = honestReviews();
  /** @type {any[]} */ (reviews['access-control'])[0] = {
    check_id: 'ACC-001', verdict: 'verified', rationale: RATIONALE,
    evidence: [{ kind: 'snippet', path: 'src/app.js', start_line: 19, end_line: 19, snippet: "app.use('/api/admin/reports', requireAuth, adminReports);" }],
  };
  writeReviews(runDir, reviews);
  const vp = script('verify-plan.cjs', ['--run', runDir]);
  assert.strictEqual(vp.code, 2);
  assert.match(vp.out, /REJECTED ACC-001/);
  assert.ok(!fs.existsSync(path.join(runDir, 'verify', 'packets', 'ACC-001.json')));
  writeVerifications(runDir, {});
  assert.strictEqual(script('merge.cjs', ['--run', runDir]).code, 2, 'merge stops on an incomplete run');
  assert.strictEqual(script('merge.cjs', ['--run', runDir, '--allow-incomplete']).code, 0);
  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));
  const acc = report.findings.find((f) => f.check_id === 'ACC-001');
  assert.strictEqual(acc.verdict, 'inconclusive');
  assert.strictEqual(acc.evidence.length, 0);
  assert.strictEqual(report.run.complete, false);
});

test('a verdict stands only when the verifier upheld it', () => {
  const runDir = newRun();
  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  const counter = findLine('infra/main.tf', 'resource "aws_s3_bucket" "receipts"');
  writeVerifications(runDir, {
    'CRY-001': { verdict: 'refuted', evidence: [snippet('infra/main.tf', counter, counter)] },
    'SDL-001': { verdict: 'inconclusive' },
    'VUL-001': { verdict: 'refuted', evidence: [] }, // a refutation without a citation is not accepted
    'ACC-001': { verdict: 'upheld', claim_id: 'stale-claim-id' }, // answers another claim
  });
  assert.strictEqual(script('merge.cjs', ['--run', runDir, '--allow-incomplete']).code, 0);
  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));
  for (const f of report.findings) assert.strictEqual(f.verdict, 'inconclusive', f.check_id);
  const cry = report.findings.find((f) => f.check_id === 'CRY-001');
  assert.strictEqual(cry.reviewer_verdict, 'verified');
  assert.strictEqual(cry.verifier_verdict, 'refuted');
  assert.strictEqual(report.findings.find((f) => f.check_id === 'ACC-001').verifier_verdict, null);
  assert.strictEqual(/** @type {any} */ (util.readJson(path.join(runDir, 'results.sarif'))).runs[0].results.length, 0);
});

test('missing reviews stop the merge', () => {
  const runDir = newRun();
  const reviews = honestReviews();
  reviews.cryptography = null;
  writeReviews(runDir, reviews);
  const vp = script('verify-plan.cjs', ['--run', runDir]);
  assert.strictEqual(vp.code, 2);
  assert.match(vp.out, /MISSING CRY-001/);
  const merge = script('merge.cjs', ['--run', runDir]);
  assert.strictEqual(merge.code, 2);
  assert.ok(!fs.existsSync(path.join(runDir, 'findings.json')));
});

test('validate.cjs detects a findings file that no longer matches the tree', () => {
  const runDir = newRun();
  writeReviews(runDir, honestReviews());
  script('verify-plan.cjs', ['--run', runDir]);
  writeVerifications(runDir, {});
  script('merge.cjs', ['--run', runDir]);
  const file = path.join(runDir, 'findings.json');
  const report = /** @type {LooseReport} */ (util.readJson(file));
  report.findings.find((f) => f.check_id === 'CRY-001').evidence[0].start_line -= 1;
  report.findings.find((f) => f.check_id === 'CRY-001').evidence[0].end_line -= 1;
  util.writeJson(file, report);
  const res = script('validate.cjs', ['--findings', file, '--repo', FIXTURE]);
  assert.strictEqual(res.code, 1);
  assert.match(res.err, /no longer matches the recorded hash/);
});

test('checks that do not apply are reported as inconclusive by the script', () => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'compliance-audit-empty-'));
  fs.writeFileSync(path.join(repo, 'README.md'), '# docs only\n');
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'compliance-audit-test-'));
  assert.strictEqual(script('plan.cjs', ['--repo', repo, '--out', out]).code, 0);
  const plan = /** @type {{ checks: any[] }} */ (util.readJson(path.join(out, 'run-1', 'plan.json')));
  const applicable = plan.checks.filter((c) => c.applicable).map((c) => c.id);
  assert.ok(applicable.includes('CHG-001'));
  for (const id of ['ACC-001', 'CRY-001', 'SDL-001', 'BCK-001']) assert.ok(!applicable.includes(id), id);
  const skipped = plan.checks.find((c) => c.id === 'CRY-001');
  assert.match(skipped.reason, /no Terraform/);
  assert.strictEqual(script('plan.cjs', ['--repo', repo, '--out', path.join(repo, 'audit')]).code, 1, 'refuses to write into the audited repository');
});

test('the committed sample run still matches the fixture', () => {
  const sample = path.resolve(__dirname, '..', '..', '..', 'docs', 'sample-run', 'findings.json');
  const res = script('validate.cjs', ['--findings', sample, '--repo', FIXTURE]);
  assert.strictEqual(res.code, 0, res.err);
});

test('FedRAMP 20x is reported only when asked for', () => {
  const byDefault = /** @type {any} */ (util.readJson(path.join(newRun(), 'plan.json')));
  assert.deepStrictEqual(byDefault.frameworks, ['soc2', 'iso27001_2022']);

  const runDir = newRun(['--frameworks', 'fedramp_20x']);
  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  writeVerifications(runDir, {});
  const merge = script('merge.cjs', ['--run', runDir]);
  assert.strictEqual(merge.code, 0, merge.err);
  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));
  assert.deepStrictEqual(Object.keys(report.controls), ['fedramp_20x']);
  assert.strictEqual(report.controls.fedramp_20x.length, 46);
  const status = (/** @type {string} */ id) => report.controls.fedramp_20x.find((c) => c.id === id).status;
  assert.strictEqual(status('KSI-SCR-MON'), 'failed'); // VUL-001
  assert.strictEqual(status('KSI-INR-AAR'), 'outside_repo');
  assert.strictEqual(status('KSI-IAM-SNU'), 'not_covered');
  assert.strictEqual(script('validate.cjs', ['--findings', path.join(runDir, 'findings.json'), '--repo', FIXTURE]).code, 0);
  const md = fs.readFileSync(path.join(runDir, 'REPORT.md'), 'utf8');
  assert.ok(md.includes('FedRAMP 20x (Key Security Indicators)'));
  assert.ok(!md.includes('Some control mappings are not fully confirmed'));
});

test('--oscal adds an OSCAL assessment-results file, and only then', () => {
  const runDir = newRun(['--frameworks', 'soc2,iso27001_2022,fedramp_20x']);
  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  writeVerifications(runDir, {});
  const file = path.join(runDir, 'assessment-results.oscal.json');

  assert.strictEqual(script('merge.cjs', ['--run', runDir]).code, 0);
  assert.ok(!fs.existsSync(file), 'no OSCAL file unless asked for');

  const merge = script('merge.cjs', ['--run', runDir, '--oscal']);
  assert.strictEqual(merge.code, 0, merge.err);
  const first = fs.readFileSync(file, 'utf8');
  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));
  const ar = /** @type {any} */ (JSON.parse(first))['assessment-results'];

  assert.strictEqual(ar.metadata['oscal-version'], '1.1.3');
  assert.match(ar.metadata.remarks, /not an audit opinion, an attestation, or a certification/);
  assert.deepStrictEqual(ar.results.map((/** @type {any} */ r) => r.title.includes('SOC 2') || r.title.includes('27001') || r.title.includes('FedRAMP')), [true, true, true]);
  assert.strictEqual(ar.results.length, Object.keys(report.controls).length);

  // Every uuid is an RFC 4122 version 5 uuid and no two objects share one.
  /** @type {string[]} */
  const uuids = [];
  JSON.stringify(ar, (key, value) => {
    if (key === 'uuid') uuids.push(value);
    return value;
  });
  for (const u of uuids) assert.match(u, /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.strictEqual(new Set(uuids).size, uuids.length);

  Object.keys(report.controls).forEach((framework, i) => {
    const result = ar.results[i];
    const byStatus = (/** @type {string} */ s) => report.controls[framework].filter((c) => c.status === s).map((c) => c.id).sort();
    const state = (/** @type {string} */ s) => result.findings.filter((/** @type {any} */ f) => f.target.status.state === s).map((/** @type {any} */ f) => f.target['target-id']).sort();
    // A finding exists for a verified or failed control and for nothing else:
    // OSCAL has no state for "inconclusive", and the skill does not invent one.
    assert.deepStrictEqual(state('satisfied'), byStatus('verified'), framework);
    assert.deepStrictEqual(state('not-satisfied'), byStatus('failed'), framework);
    assert.strictEqual(result.findings.length, byStatus('verified').length + byStatus('failed').length, framework);
    const observations = new Set(result.observations.map((/** @type {any} */ o) => o.uuid));
    for (const f of result.findings) {
      assert.ok(f['related-observations'].length > 0, f.title);
      for (const o of f['related-observations']) assert.ok(observations.has(o['observation-uuid']), f.title);
    }
  });

  // The file points at the evidence; it does not carry source code.
  const stored = /** @type {any} */ (util.readJson(path.join(runDir, 'findings.json')));
  const texts = stored.findings.flatMap((/** @type {any} */ f) => f.evidence).map((/** @type {any} */ e) => e.snippet).filter((/** @type {any} */ t) => typeof t === 'string' && t.trim().length > 20);
  assert.ok(texts.length > 0);
  for (const text of texts) assert.ok(!first.includes(JSON.stringify(text).slice(1, -1)), 'snippet text in the OSCAL file');

  // Rendering the same findings again gives the same bytes.
  const again = script('report.cjs', ['--run', runDir, '--oscal']);
  assert.strictEqual(again.code, 0, again.err);
  assert.strictEqual(fs.readFileSync(file, 'utf8'), first);
});

test('--sdr writes a draft Security Decision Record that claims no more than the code review found', () => {
  const runDir = newRun(['--frameworks', 'soc2,fedramp_20x']);
  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  writeVerifications(runDir, {});
  const file = path.join(runDir, 'security-decision-record.draft.json');

  assert.strictEqual(script('merge.cjs', ['--run', runDir]).code, 0);
  assert.ok(!fs.existsSync(file), 'no Security Decision Record unless asked for');
  const badUri = script('merge.cjs', ['--run', runDir, '--sdr', '--sdr-overview-uri', 'not a uri']);
  assert.notStrictEqual(badUri.code, 0);
  assert.notStrictEqual(script('merge.cjs', ['--run', runDir, '--sdr-overview-uri', 'https://example.com/o.json']).code, 0);

  const merge = script('merge.cjs', ['--run', runDir, '--sdr', '--sdr-overview-uri', 'https://example.com/overview.json']);
  assert.strictEqual(merge.code, 0, merge.err);
  const first = fs.readFileSync(file, 'utf8');
  const sdr = /** @type {any} */ (JSON.parse(first));
  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));

  assert.strictEqual(sdr.certificationPackageOverviewUri, 'https://example.com/overview.json');
  assert.match(sdr.metadata.updateSource, /Not reviewed by the provider and not an independent assessment/);
  assert.deepStrictEqual(sdr.fedRampRequirements, []);
  assert.deepStrictEqual(sdr.keySecurityIndicators.map((/** @type {any} */ k) => k.ksiId), report.controls.fedramp_20x.map((c) => c.id));

  const verdictOf = Object.fromEntries(report.findings.map((f) => [f.check_id, f.verdict]));
  for (const ksi of sdr.keySecurityIndicators) {
    const control = report.controls.fedramp_20x.find((c) => c.id === ksi.ksiId);
    const decided = control.checks.filter((/** @type {string} */ id) => verdictOf[id] === 'verified' || verdictOf[id] === 'failed');
    // The skill is not the provider and not an independent assessor: it never fills these in,
    // and it never states the status of an indicator.
    assert.deepStrictEqual(ksi.ksiValidation, [], ksi.ksiId);
    assert.deepStrictEqual(ksi.ksiAssessment, [], ksi.ksiId);
    assert.ok(!('ksiImplementationStatus' in ksi), ksi.ksiId);
    // One statement per decided check; an inconclusive check is named as a test and says nothing.
    assert.strictEqual(ksi.ksiImplementation.length, decided.length, ksi.ksiId);
    assert.strictEqual(ksi.ksiTests.length, control.checks.length, ksi.ksiId);
    if (decided.length === 0) assert.deepStrictEqual(ksi.ksiEvidence, [], ksi.ksiId);
  }
  const mon = sdr.keySecurityIndicators.find((/** @type {any} */ k) => k.ksiId === 'KSI-SCR-MON');
  assert.match(mon.ksiImplementation.join('\n'), /^Gap found by source code review \(check VUL-001/m);
  assert.ok(mon.ksiTests.includes(`VUL-001 ${report.findings.find((f) => f.check_id === 'VUL-001').title}: failed`));
  assert.ok(mon.ksiEvidence.some((/** @type {any} */ e) => e.evidenceType === 'Report'), 'an absence claim is evidence too');
  const outside = sdr.keySecurityIndicators.find((/** @type {any} */ k) => k.ksiId === 'KSI-INR-AAR');
  assert.deepStrictEqual([outside.ksiImplementation, outside.ksiTests, outside.ksiEvidence], [[], [], []]);

  // No cited source code in the file, and the same bytes on a second render.
  const snippets = report.findings.flatMap((f) => f.evidence).map((e) => e.snippet).filter((t) => typeof t === 'string' && t.trim().length > 20);
  assert.ok(snippets.length > 0);
  for (const text of snippets) assert.ok(!first.includes(JSON.stringify(text).slice(1, -1)), 'snippet text in the record');
  assert.strictEqual(script('report.cjs', ['--run', runDir, '--sdr', '--sdr-overview-uri', 'https://example.com/overview.json']).code, 0);
  assert.strictEqual(fs.readFileSync(file, 'utf8'), first);

  // Without the URI the field is left out, not invented.
  assert.strictEqual(script('report.cjs', ['--run', runDir, '--sdr']).code, 0);
  assert.ok(!('certificationPackageOverviewUri' in /** @type {any} */ (util.readJson(file))));

  // Evidence links to the commit only when the run knows the remote and the tree was clean.
  const { renderSdr } = require('./lib/sdr.cjs');
  const linked = JSON.parse(JSON.stringify(report));
  linked.run.repository.remote = { owner: 'acme', name: 'api' };
  linked.run.repository.uncommitted_changes = false;
  const located = /** @type {any} */ (renderSdr(linked)).keySecurityIndicators.flatMap((/** @type {any} */ k) => k.ksiEvidence).filter((/** @type {any} */ e) => e.evidenceLocation);
  assert.ok(located.length > 0);
  for (const e of located) assert.match(e.evidenceLocation, new RegExp(`^https://github\\.com/acme/api/blob/${linked.run.repository.commit}/.+#L\\d+`));
});

test('--sdr is refused for a run without FedRAMP 20x, before anything is written', () => {
  const runDir = newRun();
  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  writeVerifications(runDir, {});
  const merge = script('merge.cjs', ['--run', runDir, '--sdr']);
  assert.notStrictEqual(merge.code, 0);
  assert.match(merge.err, /--sdr needs a run that includes FedRAMP 20x/);
  assert.ok(!fs.existsSync(path.join(runDir, 'findings.json')));
  assert.strictEqual(script('merge.cjs', ['--run', runDir]).code, 0);
  const report = script('report.cjs', ['--run', runDir, '--sdr']);
  assert.notStrictEqual(report.code, 0);
  assert.match(report.err, /--sdr needs a run that includes FedRAMP 20x/);
});

test('SUMMARY.md is short, carries the scope statement and shows no source code', () => {
  const runDir = newRun();
  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  writeVerifications(runDir, {});
  assert.strictEqual(script('merge.cjs', ['--run', runDir]).code, 0);
  const summary = fs.readFileSync(path.join(runDir, 'SUMMARY.md'), 'utf8');
  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));

  assert.match(summary, /not an audit opinion, an attestation, or a certification/);
  assert.ok(!summary.includes('```'), 'a code block in the summary');
  for (const ev of report.findings.flatMap((f) => f.evidence)) {
    if (typeof ev.snippet === 'string' && ev.snippet.trim().length > 40) assert.ok(!summary.includes(ev.snippet), 'snippet text in the summary');
  }
  // Every check is named once, under its verdict, and the counts are the counts of findings.json.
  const count = (/** @type {string} */ v) => report.findings.filter((f) => f.verdict === v).length;
  assert.ok(summary.includes(`**${report.findings.length} checks: ${count('verified')} verified, ${count('failed')} failed, ${count('inconclusive')} inconclusive.**`));
  const section = (/** @type {string} */ name) => summary.split(new RegExp(`^## ${name} \\(\\d+\\)$`, 'm'))[1].split(/^## /m)[0];
  for (const f of report.findings) {
    const name = { verified: 'Verified', failed: 'Failed', inconclusive: 'Inconclusive' }[/** @type {'verified'} */ (f.verdict)];
    assert.ok(section(name).includes(`[${f.check_id}](REPORT.md#${f.check_id.toLowerCase()})`), `${f.check_id} under ${name}`);
    assert.strictEqual(summary.split(`[${f.check_id}](`).length, 2, `${f.check_id} named once`);
  }
  assert.ok(section('Failed').includes('Add requireAuth to the mount.'), 'the fix of a failed check');
  assert.ok(summary.length < fs.readFileSync(path.join(runDir, 'REPORT.md'), 'utf8').length / 3);
});

test('the committed runs are what report.cjs renders from their findings.json', () => {
  const { renderMarkdown, renderSummary } = require('./report.cjs');
  const docs = path.resolve(__dirname, '..', '..', '..', 'docs');
  for (const dir of [path.join(docs, 'sample-run'), path.join(docs, 'real-run', 'healthchecks')]) {
    const report = /** @type {any} */ (util.readJson(path.join(dir, 'findings.json')));
    assert.strictEqual(fs.readFileSync(path.join(dir, 'SUMMARY.md'), 'utf8'), renderSummary(report), `${dir}/SUMMARY.md`);
    assert.strictEqual(fs.readFileSync(path.join(dir, 'REPORT.md'), 'utf8'), renderMarkdown(report), `${dir}/REPORT.md`);
  }
});

test('--domains reviews only the chosen domains and the report says the run is partial', () => {
  const bad = script('plan.cjs', ['--repo', FIXTURE, '--out', fs.mkdtempSync(path.join(os.tmpdir(), 'compliance-audit-test-')), '--domains', 'nonsense']);
  assert.notStrictEqual(bad.code, 0);
  assert.match(bad.err, /unknown domain "nonsense"; known: access-control/);

  const runDir = newRun(['--domains', 'access-control,secrets']);
  const plan = /** @type {any} */ (util.readJson(path.join(runDir, 'plan.json')));
  assert.deepStrictEqual(plan.domains, ['access-control', 'secrets']);
  assert.deepStrictEqual(plan.groups.map((/** @type {any} */ g) => g.id).sort(), ['access-control', 'secrets']);
  assert.deepStrictEqual(fs.readdirSync(path.join(runDir, 'packets')).sort(), ['access-control.json', 'secrets.json']);

  writeReviews(runDir, honestReviews());
  assert.strictEqual(script('verify-plan.cjs', ['--run', runDir]).code, 0);
  // Only verdicts of the chosen domains reach a verifier.
  assert.deepStrictEqual(fs.readdirSync(path.join(runDir, 'verify', 'packets')), ['ACC-001.json']);
  writeVerifications(runDir, {});
  const merge = script('merge.cjs', ['--run', runDir]);
  assert.strictEqual(merge.code, 0, merge.err);

  const report = /** @type {LooseReport} */ (util.readJson(path.join(runDir, 'findings.json')));
  assert.deepStrictEqual(report.run.domains, ['access-control', 'secrets']);
  assert.strictEqual(report.run.complete, true);
  assert.ok(report.findings.length >= 40, 'every check is still listed');
  for (const f of report.findings) {
    if (f.domain === 'access-control' || f.domain === 'secrets') continue;
    assert.strictEqual(f.verdict, 'inconclusive', f.check_id);
    assert.match(f.rationale, /Not reviewed in this run/, f.check_id);
  }
  assert.strictEqual(report.findings.find((f) => f.check_id === 'ACC-001').verdict, 'failed');
  for (const file of ['REPORT.md', 'SUMMARY.md']) assert.match(fs.readFileSync(path.join(runDir, file), 'utf8'), /\*\*This is a partial run\.\*\*/, file);
  assert.strictEqual(script('validate.cjs', ['--findings', path.join(runDir, 'findings.json'), '--repo', FIXTURE]).code, 0);

  // A full run says nothing about domains, and naming every domain is a full run.
  const full = /** @type {any} */ (util.readJson(path.join(newRun(), 'plan.json')));
  assert.ok(!('domains' in full));
  const all = [...new Set(full.checks.map((/** @type {any} */ c) => c.domain))].join(',');
  assert.ok(!('domains' in /** @type {any} */ (util.readJson(path.join(newRun(['--domains', all]), 'plan.json')))));
});
