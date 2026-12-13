'use strict';
// Development check, not part of the skill: renders the committed sample run
// with --oscal and validates the file against the NIST OSCAL 1.1.3
// assessment-results JSON schema. The skill's own scripts stay free of
// dependencies; this one needs `npm ci` (ajv).

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const Ajv = require('ajv').default;
const addFormats = require('ajv-formats').default;

const root = path.resolve(__dirname, '..', '..');
const schema = JSON.parse(fs.readFileSync(path.join(__dirname, 'oscal_assessment-results_schema-1.1.3.json'), 'utf8'));
const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

const runDir = fs.mkdtempSync(path.join(os.tmpdir(), 'compliance-audit-oscal-'));
fs.copyFileSync(path.join(root, 'docs', 'sample-run', 'findings.json'), path.join(runDir, 'findings.json'));
const res = spawnSync(process.execPath, [path.join(root, 'skills', 'compliance-audit', 'scripts', 'report.cjs'), '--run', runDir, '--oscal'], { encoding: 'utf8' });
if (res.status !== 0) {
  console.error(res.stderr);
  process.exit(1);
}
const doc = /** @type {any} */ (JSON.parse(fs.readFileSync(path.join(runDir, 'assessment-results.oscal.json'), 'utf8')));

if (!validate(doc)) {
  console.error(JSON.stringify((validate.errors || []).slice(0, 10), null, 2));
  process.exit(1);
}

// The validator must be able to say no: a state OSCAL does not define is refused.
const broken = JSON.parse(JSON.stringify(doc));
broken['assessment-results'].results[0].findings[0].target.status.state = 'inconclusive';
if (validate(broken)) {
  console.error('the schema accepted a finding state that OSCAL does not define');
  process.exit(1);
}

// validate() is a type guard, so the document is read through a new cast here.
const results = /** @type {any} */ (doc)['assessment-results'].results;
console.log(`valid OSCAL 1.1.3 assessment-results: ${results.length} result(s), ${results.reduce((/** @type {number} */ n, /** @type {any} */ r) => n + r.findings.length, 0)} finding(s)`);
