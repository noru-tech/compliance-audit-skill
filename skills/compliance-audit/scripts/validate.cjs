#!/usr/bin/env node
'use strict';
// validate: check a findings.json on its own, for CI or for a reader who
// wants to confirm a report. It validates the file against report-schema.json
// and re-checks every citation against a checkout of the repository.
//
//   node validate.cjs --findings <findings.json> --repo <dir> [--run <run-dir>]
//
// --run is needed only when the findings cite files collected during the run
// (GitHub API responses); it defaults to the directory of findings.json.
// Exit code 0: valid. Exit code 1: at least one problem, listed on stderr.

const path = require('node:path');
const util = require('./lib/util.cjs');
const { validate } = require('./lib/schema.cjs');
const { recheckStored } = require('./lib/evidence.cjs');

/** @typedef {import('./lib/types').JsonSchema} JsonSchema */
/** @typedef {import('./lib/types').Report} Report */
/** @typedef {import('./lib/types').TreeContext} TreeContext */

/**
 * @param {Report} report a parsed findings.json; nothing below the schema check
 *   runs unless it has the shape of a Report
 * @param {TreeContext} ctx
 * @returns {string[]}
 */
function validateFindings(report, ctx) {
  const schema = /** @type {JsonSchema} */ (util.readJson(path.join(util.SKILL_DIR, 'report-schema.json')));
  const problems = validate(schema, report).map((e) => `schema: ${e}`);
  if (problems.length > 0) return problems;
  for (const f of report.findings) {
    const snippets = f.evidence.filter((e) => e.kind === 'snippet').length;
    if (f.verdict === 'verified' && snippets === 0) problems.push(`${f.check_id}: verified without a snippet citation`);
    if (f.verdict === 'failed' && f.evidence.length === 0) problems.push(`${f.check_id}: failed without a citation`);
    if ((f.verdict === 'verified' || f.verdict === 'failed') && f.verifier_verdict !== 'upheld') {
      problems.push(`${f.check_id}: ${f.verdict} without an upheld verification`);
    }
    for (const ev of [...f.evidence, ...f.verifier_evidence]) {
      const shaped =
        ev.kind === 'absence'
          ? Array.isArray(ev.globs)
          : typeof ev.path === 'string' && Number.isInteger(ev.start_line) && Number.isInteger(ev.end_line) && typeof ev.snippet === 'string' && typeof ev.snippet_sha256 === 'string';
      if (!shaped) {
        problems.push(`${f.check_id}: a citation is missing required fields`);
        continue;
      }
      const error = recheckStored(ev, ctx);
      if (error) problems.push(`${f.check_id}: ${error}`);
    }
  }
  return problems;
}

if (require.main === module) {
  try {
    const args = util.parseArgs(process.argv.slice(2), { findings: 'string', repo: 'string', run: 'string' });
    if (!args.findings || !args.repo) util.fail('--findings <file> and --repo <dir> are required');
    // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
    const file = path.resolve(/** @type {string} */ (args.findings));
    const repo = path.resolve(/** @type {string} */ (args.repo));
    const report = /** @type {Report} */ (util.readJson(file));
    const ctx = { repo, runDir: path.resolve(args.run || path.dirname(file)), files: util.listFiles(repo) };
    const problems = validateFindings(report, ctx);
    const head = util.gitInfo(repo).commit;
    if (report.run && report.run.repository.commit && head && head !== report.run.repository.commit) {
      process.stderr.write(`note: the checkout is at ${head.slice(0, 12)}, the report was made at ${report.run.repository.commit.slice(0, 12)}\n`);
    }
    if (problems.length > 0) {
      process.stderr.write(`${problems.length} problem(s):\n${problems.map((p) => `  ${p}`).join('\n')}\n`);
      process.exit(1);
    }
    process.stdout.write(`valid: ${report.findings.length} finding(s), every citation matches ${repo}\n`);
  } catch (err) {
    util.fail(/** @type {Error} */ (err).message);
  }
}

module.exports = { validateFindings };
