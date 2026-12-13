#!/usr/bin/env node
'use strict';
// merge: decide the final verdict of every planned check from the reviewer
// and verifier files, roll the verdicts up to framework controls, and write
// findings.json, evidence-manifest.json and the reports.
//
//   node merge.cjs --run <run-dir> [--allow-incomplete] [--oscal] [--sdr [--sdr-overview-uri <uri>]]
//
// --oscal also writes the results as an OSCAL assessment-results document.
// --sdr also writes a draft FedRAMP 20x Security Decision Record (the run must include fedramp_20x).
//
// Rules (the script applies them; no agent can override them):
//   - A verdict stands only when its citations match the working tree.
//   - "verified" and "failed" stand only when an independent verifier upheld
//     them. Refuted or unsettled verdicts are reported as inconclusive.
//   - Every planned check must have a result. Without --allow-incomplete a
//     missing or rejected file stops the merge; with it, the check is reported
//     as inconclusive and the report says why.

const path = require('node:path');
const util = require('./lib/util.cjs');
const { validate } = require('./lib/schema.cjs');
const { loadRun, evaluateReviews, evaluateVerification, frameworkControls } = require('./lib/run.cjs');
const { writeReports, reportOptions, REPORT_OPTIONS } = require('./report.cjs');

/** @typedef {import('./lib/types').Check} Check */
/** @typedef {import('./lib/types').CollectorsUsed} CollectorsUsed */
/** @typedef {import('./lib/types').ControlRow} ControlRow */
/** @typedef {import('./lib/types').ControlStatus} ControlStatus */
/** @typedef {import('./lib/types').Evidence} Evidence */
/** @typedef {import('./lib/types').Finding} Finding */
/** @typedef {import('./lib/types').FindingDecision} FindingDecision */
/** @typedef {import('./lib/types').JsonSchema} JsonSchema */
/** @typedef {import('./lib/types').ManifestEntry} ManifestEntry */
/** @typedef {import('./lib/types').Plan} Plan */
/** @typedef {import('./lib/types').PlannedCheck} PlannedCheck */
/** @typedef {import('./lib/types').Report} Report */
/** @typedef {import('./lib/types').ReviewOutcome} ReviewOutcome */
/** @typedef {import('./lib/types').Run} Run */
/** @typedef {import('./lib/types').ScopeRow} ScopeRow */
/** @typedef {import('./lib/types').Verdict} Verdict */

/**
 * @param {Check} check
 * @param {PlannedCheck} planned
 * @param {ReviewOutcome} review only read when the check is applicable
 * @param {Run} run
 * @returns {{ finding: FindingDecision, incomplete: string[] }}
 */
function decide(check, planned, review, run) {
  /** @type {FindingDecision} */
  const finding = {
    verdict: 'inconclusive',
    decided_by: 'script',
    rationale: '',
    evidence: [],
    reviewer_verdict: null,
    verifier_verdict: null,
    verifier_rationale: null,
    verifier_evidence: [],
    remediation: null,
    gaps_considered: [],
    notes: [],
  };
  if (!planned.applicable) {
    finding.rationale = planned.reason;
    finding.notes.push(
      planned.not_selected
        ? 'Not sent to a reviewer: the domain of this check was not selected for this run.'
        : 'Not sent to a reviewer: the check does not apply to the detected stack.',
    );
    return { finding, incomplete: [] };
  }
  if (review.status !== 'ok') {
    finding.rationale =
      review.status === 'missing'
        ? 'No reviewer result was produced for this check.'
        : 'The reviewer result was rejected by the validator, so no verdict is reported.';
    finding.notes.push(...review.errors.map((e) => `Validator: ${e}`));
    if (review.claimed_verdict) finding.notes.push(`The rejected result claimed "${review.claimed_verdict}".`);
    return { finding, incomplete: [`${check.id}: review ${review.status}`] };
  }

  finding.decided_by = 'reviewer';
  finding.reviewer_verdict = review.verdict;
  finding.rationale = review.rationale;
  finding.evidence = review.evidence;
  finding.gaps_considered = review.gaps_considered;
  if (review.verdict === 'inconclusive') return { finding, incomplete: [] };

  const verification = evaluateVerification(run, check.id, review);
  if (verification.status !== 'ok') {
    finding.notes.push(
      `The reviewer said "${review.verdict}". No valid independent verification exists, so the verdict is reported as inconclusive.`,
      ...verification.errors.map((e) => `Validator: ${e}`),
    );
    return { finding, incomplete: [`${check.id}: verification ${verification.status}${verification.errors.length ? ` (${verification.errors.join('; ')})` : ''}`] };
  }
  finding.decided_by = 'reviewer+verifier';
  finding.verifier_verdict = verification.verdict;
  finding.verifier_rationale = verification.rationale;
  finding.verifier_evidence = verification.evidence;
  if (verification.verdict === 'upheld') {
    finding.verdict = review.verdict;
    if (review.verdict === 'failed') finding.remediation = review.remediation || check.remediation_hint || null;
  } else {
    finding.notes.push(
      `The reviewer said "${review.verdict}". The independent verifier ${
        verification.verdict === 'refuted' ? 'refuted it' : 'could not settle it'
      }, so the verdict is reported as inconclusive.`,
    );
  }
  return { finding, incomplete: [] };
}

/**
 * @param {Verdict[]} statuses
 * @returns {Verdict}
 */
function rollUp(statuses) {
  if (statuses.includes('failed')) return 'failed';
  if (statuses.includes('inconclusive')) return 'inconclusive';
  return 'verified';
}

/**
 * @param {Plan} plan
 * @param {Finding[]} findings
 * @returns {{ controls: Report['controls'], scope: Report['scope'] }}
 */
function buildControls(plan, findings) {
  /** @type {Report['controls']} */
  const controls = {};
  /** @type {Report['scope']} */
  const scope = {};
  for (const id of plan.frameworks) {
    const fw = util.loadFramework(id);
    const rows = frameworkControls(fw, plan.categories[id]).map((control) => {
      const mapped = findings.filter((f) => (f.mappings[id] || []).includes(control.id));
      const outside = fw.outside_repo[control.id];
      /** @type {ControlStatus} */
      let status = 'not_covered';
      if (mapped.length > 0) status = rollUp(mapped.map((f) => f.verdict));
      else if (outside) status = 'outside_repo';
      return {
        id: control.id,
        category: control.category,
        topic: (outside && outside.topic) || fw.topics[control.id] || null,
        status,
        checks: mapped.map((f) => f.check_id),
        evidence_requested: status === 'outside_repo' ? outside.evidence : null,
      };
    });
    controls[id] = rows;
    const count = (/** @type {ControlStatus} */ s) => rows.filter((r) => r.status === s).length;
    scope[id] = {
      label: fw.label,
      controls_in_scope: rows.length,
      assessed_from_code: rows.length - count('outside_repo') - count('not_covered'),
      verified: count('verified'),
      failed: count('failed'),
      inconclusive: count('inconclusive'),
      outside_repo: count('outside_repo'),
      not_covered: count('not_covered'),
      categories: plan.categories[id],
    };
  }
  return { controls, scope };
}

/**
 * @param {Plan} plan
 * @param {Finding[]} findings
 */
function buildManifest(plan, findings) {
  /** @type {ManifestEntry[]} */
  const entries = [];
  for (const f of findings) {
    const add = (/** @type {Array<Evidence & { snippet?: string }>} */ list, /** @type {string} */ role) =>
      list.forEach((ev, i) => {
        const { snippet, ...rest } = ev;
        entries.push({ id: `${f.check_id}/${role}/${i + 1}`, check_id: f.check_id, cited_by: role, ...rest });
      });
    add(f.evidence, 'reviewer');
    add(f.verifier_evidence, 'verifier');
  }
  return {
    schema_version: '0.1',
    repository: { name: plan.repo.name, commit: plan.repo.commit, uncommitted_changes: plan.repo.dirty },
    hash: 'snippet_sha256 is the SHA-256 of the cited lines, joined with "\\n", as read from the working tree at the time of the run.',
    entries,
  };
}

function main() {
  const args = util.parseArgs(process.argv.slice(2), { run: 'string', 'allow-incomplete': 'boolean', ...REPORT_OPTIONS });
  const options = reportOptions(args);
  if (!args.run) util.fail('--run <run-dir> is required');
  // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
  const runDir = path.resolve(/** @type {string} */ (args.run));
  const run = loadRun(runDir);
  const { plan } = run;
  if (options.sdr && !plan.frameworks.includes('fedramp_20x')) {
    util.fail('--sdr needs a run that includes FedRAMP 20x (plan.cjs --frameworks fedramp_20x)');
  }
  const reviews = evaluateReviews(run);

  /** @type {Finding[]} */
  const findings = [];
  /** @type {string[]} */
  const incomplete = [];
  for (const planned of plan.checks) {
    // The guard on the next line is what makes this a Check: util.fail exits, but TypeScript does not narrow after a call made through `util.`.
    const check = /** @type {Check} */ (run.checks.get(planned.id));
    if (!check) util.fail(`check ${planned.id} is in the plan but not in the catalog`);
    // There is no review for a check that does not apply; decide() does not read it then.
    const decided = decide(check, planned, /** @type {ReviewOutcome} */ (reviews.get(planned.id)), run);
    incomplete.push(...decided.incomplete);
    /** @type {Finding['mappings']} */
    const mappings = {};
    for (const id of plan.frameworks) mappings[id] = check.mappings[id] || [];
    findings.push({
      check_id: check.id,
      title: check.title,
      domain: check.domain,
      mappings,
      mapping_basis: Object.fromEntries(plan.frameworks.map((id) => [id, (check.mapping_basis || {})[id] || {}])),
      mappings_confirmed: Object.fromEntries(plan.frameworks.map((id) => [id, (check.mappings_confirmed || {})[id] === true])),
      ...decided.finding,
      auditor_note: check.auditor_note,
    });
  }

  if (incomplete.length > 0 && !args['allow-incomplete']) {
    process.stderr.write(
      `the run is incomplete:\n${incomplete.map((l) => `  ${l}`).join('\n')}\n` +
        'Produce the missing results, or pass --allow-incomplete to report these checks as inconclusive.\n',
    );
    process.exit(2);
  }

  const { controls, scope } = buildControls(plan, findings);
  /** @type {CollectorsUsed} */
  let collectors = { built_in: ['files', 'grep'], github_api: { requested: false, used: false, reason: null }, external_scanners: [] };
  try {
    collectors = /** @type {CollectorsUsed} */ (util.readJson(path.join(runDir, 'collected', 'collectors.json')));
  } catch {
    // collect.cjs did not run: the review-missing errors above already say so
  }
  /** @type {Report} */
  const report = {
    schema_version: '0.1',
    tool: { name: 'compliance-audit', version: util.SKILL_VERSION },
    disclaimer:
      'Readiness signal from source code. Not an audit opinion, attestation, or certification.',
    run: {
      id: plan.run_id,
      created_at: plan.created_at,
      merged_at: new Date().toISOString(),
      repository: {
        name: plan.repo.name,
        commit: plan.repo.commit,
        uncommitted_changes: plan.repo.dirty,
        git_prefix: plan.repo.git_prefix || '',
        remote: plan.repo.remote,
      },
      frameworks: plan.frameworks,
      stack: plan.stack,
      file_count: plan.file_count,
      ...(plan.domains ? { domains: plan.domains } : {}),
      collectors,
      complete: incomplete.length === 0,
      incomplete,
    },
    scope,
    findings,
    controls,
  };

  const schema = /** @type {JsonSchema} */ (util.readJson(path.join(util.SKILL_DIR, 'report-schema.json')));
  const errors = validate(schema, report);
  if (errors.length > 0) util.fail(`findings do not match report-schema.json:\n  ${errors.join('\n  ')}`);

  util.writeJson(path.join(runDir, 'findings.json'), report);
  util.writeJson(path.join(runDir, 'evidence-manifest.json'), buildManifest(plan, findings));
  const written = writeReports(report, runDir, options);

  const tally = (/** @type {Verdict} */ v) => findings.filter((f) => f.verdict === v).length;
  process.stdout.write(
    [
      `checks: ${tally('verified')} verified, ${tally('failed')} failed, ${tally('inconclusive')} inconclusive`,
      ...findings.map((f) => `  ${f.check_id}  ${f.verdict.padEnd(12)} ${f.title}`),
      incomplete.length ? `incomplete (reported as inconclusive): ${incomplete.join('; ')}` : 'run complete: every planned check has a result',
      '',
      'wrote:',
      ...['findings.json', 'evidence-manifest.json', ...written].map((f) => `  ${path.join(runDir, f)}`),
      '',
    ].join('\n'),
  );
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    util.fail(/** @type {Error} */ (err).message);
  }
}

module.exports = { decide, rollUp };
