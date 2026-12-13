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

function validateFindings(report, ctx) {
  const schema = util.readJson(path.join(util.SKILL_DIR, 'report-schema.json'));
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
    const file = path.resolve(args.findings);
    const repo = path.resolve(args.repo);
    const report = util.readJson(file);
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
    util.fail(err.message);
  }
}

module.exports = { validateFindings };
