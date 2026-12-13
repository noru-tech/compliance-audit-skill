#!/usr/bin/env node
'use strict';
// verify-plan: validate what the reviewers wrote and write one packet per
// verdict for an independent verifier. A verdict whose citations do not match
// the working tree is rejected here and never reaches a verifier.
//
//   node verify-plan.cjs --run <run-dir>
//
// Exit code 0: every review is present and valid. Exit code 2: at least one
// review is missing or rejected (the output says which, and why).

const path = require('node:path');
const util = require('./lib/util.cjs');
const { loadRun, evaluateReviews, claimId } = require('./lib/run.cjs');

function main() {
  const args = util.parseArgs(process.argv.slice(2), { run: 'string' });
  if (!args.run) util.fail('--run <run-dir> is required');
  // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
  const runDir = path.resolve(/** @type {string} */ (args.run));
  const run = loadRun(runDir);
  const reviews = evaluateReviews(run);

  /** @type {string[]} */
  const toVerify = [];
  /** @type {string[]} */
  const problems = [];
  /** @type {string[]} */
  const lines = [];
  for (const [checkId, review] of reviews) {
    if (review.status !== 'ok') {
      problems.push(checkId);
      lines.push(`${review.status.toUpperCase()} ${checkId}`, ...review.errors.map((e) => `    ${e}`));
      continue;
    }
    if (review.verdict === 'inconclusive') {
      lines.push(`ok       ${checkId}: inconclusive (not sent to a verifier)`);
      continue;
    }
    // Not checked here: a plan that names a check the catalog no longer has
    // fails below with a TypeError (merge.cjs reports it by name).
    const check = /** @type {import('./lib/types').Check} */ (run.checks.get(checkId));
    if (!check) throw new Error(`check ${checkId} is in the plan but not in the catalog: the catalog changed after plan.cjs ran`);
    const outputPath = path.join(runDir, 'verify', 'results', `${checkId}.json`);
    util.writeJson(path.join(runDir, 'verify', 'packets', `${checkId}.json`), {
      check_id: checkId,
      // The verifier copies claim_id into its result, which ties the result
      // to this exact claim: merge ignores a result for an older claim.
      claim_id: claimId(checkId, review),
      repo_path: run.plan.repo.path,
      output_path: outputPath,
      check: {
        title: check.title,
        signals: check.signals,
        pass_criteria: check.pass_criteria,
        fail_criteria: check.fail_criteria,
        inconclusive_when: check.inconclusive_when,
      },
      claim: {
        verdict: review.verdict,
        rationale: review.rationale,
        // Citations below were checked against the working tree by the script.
        evidence: review.evidence,
      },
    });
    toVerify.push(checkId);
    lines.push(`ok       ${checkId}: ${review.verdict}, ${review.evidence.length} citation(s) checked`);
  }

  lines.push('');
  if (problems.length > 0) {
    lines.push(
      `${problems.length} review(s) missing or rejected: ${problems.join(', ')}`,
      'Start a NEW reviewer for each affected packet once, then run this script again.',
      'A review that is still rejected is reported as inconclusive by merge.cjs --allow-incomplete.',
    );
  }
  lines.push(
    `wrote ${toVerify.length} verifier packet(s) to ${path.join(runDir, 'verify', 'packets')}`,
    'next: start one NEW verifier agent per packet (see VERIFY.md), then',
    `      node ${path.join(__dirname, 'merge.cjs')} --run ${runDir}`,
  );
  process.stdout.write(`${lines.join('\n')}\n`);
  process.exit(problems.length > 0 ? 2 : 0);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    util.fail(/** @type {Error} */ (err).message);
  }
}
