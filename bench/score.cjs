#!/usr/bin/env node
'use strict';
// Scores one run, or the agreement between two runs, against a ground-truth
// file of a fixture.
//
//   node bench/score.cjs --truth bench/ground-truth/node-express.json --findings <run>/findings.json [--second <run2>/findings.json]

const fs = require('node:fs');

/**
 * @param {string} name
 * @returns {string | null}
 */
function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : null;
}

/**
 * @param {string} file
 * @returns {Record<string, string>} check id -> verdict
 */
function verdicts(file) {
  /** @type {{ findings: { check_id: string, verdict: string }[] }} */
  const report = JSON.parse(fs.readFileSync(file, 'utf8'));
  return Object.fromEntries(report.findings.map((f) => [f.check_id, f.verdict]));
}

const truthFile = arg('truth');
const findingsFile = arg('findings');
if (!truthFile || !findingsFile) {
  process.stderr.write('usage: score.cjs --truth <file> --findings <file> [--second <file>]\n');
  process.exit(1);
}
/** @type {Record<string, { verdict: string, planted?: boolean, also_acceptable?: string[] }>} */
const truth = JSON.parse(fs.readFileSync(truthFile, 'utf8')).expected;
const got = verdicts(findingsFile);

const ids = Object.keys(truth);
const planted = ids.filter((id) => truth[id].verdict === 'failed');
const found = planted.filter((id) => got[id] === 'failed');
const saidVerified = ids.filter((id) => got[id] === 'verified');
/** @param {string} id */
const acceptable = (id) => got[id] === truth[id].verdict || (truth[id].also_acceptable || []).includes(got[id]);
const falseVerified = saidVerified.filter((id) => !acceptable(id));
const exact = ids.filter(acceptable);

/**
 * @type {{
 *   checks: number,
 *   exact_match: string,
 *   recall_of_planted_failures: number | null,
 *   false_verified_rate: number,
 *   false_verified: string[],
 *   mismatches: { check: string, expected: string, got: string }[],
 *   agreement_between_runs?: number,
 * }}
 */
const result = {
  checks: ids.length,
  exact_match: `${exact.length}/${ids.length}`,
  recall_of_planted_failures: planted.length ? found.length / planted.length : null,
  // Share of "verified" verdicts that the ground truth does not support.
  false_verified_rate: saidVerified.length ? falseVerified.length / saidVerified.length : 0,
  false_verified: falseVerified,
  mismatches: ids.filter((id) => !acceptable(id)).map((id) => ({ check: id, expected: truth[id].verdict, got: got[id] ?? 'missing' })),
};
const second = arg('second');
if (second) {
  const other = verdicts(second);
  result.agreement_between_runs = ids.filter((id) => got[id] === other[id]).length / ids.length;
}
process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
