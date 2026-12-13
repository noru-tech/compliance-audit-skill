'use strict';
// Development check, not part of the skill: renders the committed sample run with --sdr and
// validates the draft against the FedRAMP Security Decision Record JSON schema. Needs `npm ci`.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const Ajv2020 = require('ajv/dist/2020').default;
const addFormats = require('ajv-formats').default;

const root = path.resolve(__dirname, '..', '..');
const read = (/** @type {string} */ file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const ajv = new Ajv2020({ strict: false, allErrors: true });
addFormats(ajv);
ajv.addSchema(read(path.join(__dirname, 'fedramp-common-definitions-schema-2026-06-24.json')));
const validate = ajv.compile(read(path.join(__dirname, 'fedramp-security-decision-record-schema-2026-06-24.json')));

/**
 * @param {string[]} extra
 * @returns {any}
 */
function render(extra) {
  const runDir = fs.mkdtempSync(path.join(os.tmpdir(), 'compliance-audit-sdr-'));
  fs.copyFileSync(path.join(root, 'docs', 'sample-run', 'findings.json'), path.join(runDir, 'findings.json'));
  const res = spawnSync(process.execPath, [path.join(root, 'skills', 'compliance-audit', 'scripts', 'report.cjs'), '--run', runDir, '--sdr', ...extra], { encoding: 'utf8' });
  if (res.status !== 0) {
    console.error(res.stderr);
    process.exit(1);
  }
  return read(path.join(runDir, 'security-decision-record.draft.json'));
}

const complete = render(['--sdr-overview-uri', 'https://trust.example.com/fedramp/overview.json']);
if (!validate(complete)) {
  console.error(JSON.stringify((validate.errors || []).slice(0, 10), null, 2));
  process.exit(1);
}

// Without the overview URI, which only the provider knows, that field is the one thing missing.
const draft = render([]);
const ok = validate(draft);
const errors = (validate.errors || []).map((e) => `${e.instancePath} ${e.message}`);
if (ok || errors.length !== 1 || !errors[0].includes('certificationPackageOverviewUri')) {
  console.error(`expected one error about certificationPackageOverviewUri, got: ${JSON.stringify(errors)}`);
  process.exit(1);
}

// The validator must be able to say no.
const broken = JSON.parse(JSON.stringify(complete));
delete broken.keySecurityIndicators[0].ksiAssessment;
if (validate(broken)) {
  console.error('the schema accepted an indicator without ksiAssessment');
  process.exit(1);
}

// validate() is a type guard, so the count is read through a new cast.
console.log(`valid FedRAMP Security Decision Record draft: ${/** @type {any} */ (complete).keySecurityIndicators.length} indicator(s)`);
