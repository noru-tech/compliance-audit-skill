'use strict';
// Shared pipeline logic: reading a run directory and deciding, from the files
// the agents wrote, which verdicts stand. Used by verify-plan and merge so
// both apply exactly the same rules.

const fs = require('node:fs');
const path = require('node:path');
const { readJson, listFiles, loadChecks, sha256 } = require('./util.cjs');
const { validateEvidenceList } = require('./evidence.cjs');

/** @typedef {import('./types').AgentJson} AgentJson */
/** @typedef {import('./types').AgentFile} AgentFile */
/** @typedef {import('./types').EvidenceContext} EvidenceContext */
/** @typedef {import('./types').Framework} Framework */
/** @typedef {import('./types').FrameworkControl} FrameworkControl */
/** @typedef {import('./types').Plan} Plan */
/** @typedef {import('./types').ReviewOk} ReviewOk */
/** @typedef {import('./types').ReviewOutcome} ReviewOutcome */
/** @typedef {import('./types').Run} Run */
/** @typedef {import('./types').VerificationOutcome} VerificationOutcome */

const REVIEW_VERDICTS = ['verified', 'failed', 'inconclusive'];
const VERIFIER_VERDICTS = ['upheld', 'refuted', 'inconclusive'];
const MIN_RATIONALE = 20;

/**
 * @param {string} runDir
 * @returns {Run}
 */
function loadRun(runDir) {
  const planFile = path.join(runDir, 'plan.json');
  if (!fs.existsSync(planFile)) throw new Error(`no plan.json in ${runDir}: run plan.cjs first`);
  const plan = /** @type {Plan} */ (readJson(planFile));
  const checks = new Map(loadChecks().map((c) => [c.id, c]));
  const ctx = {
    repo: plan.repo.path,
    runDir,
    commit: plan.repo.commit,
    files: listFiles(plan.repo.path),
  };
  return { runDir, plan, checks, ctx };
}

/**
 * @param {Framework} framework
 * @param {string[]} [selectedCategories] the framework's default categories when omitted
 * @returns {FrameworkControl[]}
 */
function frameworkControls(framework, selectedCategories) {
  /** @type {FrameworkControl[]} */
  const out = [];
  for (const cat of framework.categories) {
    const selected = selectedCategories ? selectedCategories.includes(cat.id) : cat.default;
    if (!selected) continue;
    const ids = cat.controls
      ? cat.controls
      : Array.from({ length: cat.range.count }, (_, i) => `${cat.range.prefix}${i + 1}`);
    for (const id of ids) out.push({ id, category: cat.id, category_name: cat.name });
  }
  return out;
}

/**
 * @param {string} file
 * @returns {AgentFile}
 */
function readAgentJson(file) {
  if (!fs.existsSync(file)) return { missing: true };
  try {
    return { value: readJson(file) };
  } catch (err) {
    return { error: `not valid JSON: ${/** @type {Error} */ (err).message}` };
  }
}

// Reads reviews/<group>.json for every group and validates each result.
// Returns Map(check_id -> { status: 'ok' | 'rejected' | 'missing', ... }).
/**
 * @param {Run} run
 * @returns {Map<string, ReviewOutcome>}
 */
function evaluateReviews(run) {
  const { plan, runDir, ctx } = run;
  /** @type {Map<string, ReviewOutcome>} */
  const out = new Map();
  for (const group of plan.groups) {
    const file = path.join(runDir, 'reviews', `${group.id}.json`);
    const read = readAgentJson(file);
    /** @type {AgentJson[]} */
    const results = read.value && Array.isArray(read.value.results) ? read.value.results : [];
    for (const checkId of group.checks) {
      if (read.missing) {
        out.set(checkId, { status: 'missing', errors: [`no review file: reviews/${group.id}.json`] });
        continue;
      }
      if (read.error || !read.value || !Array.isArray(read.value.results)) {
        out.set(checkId, {
          status: 'rejected',
          errors: [`reviews/${group.id}.json: ${read.error || 'missing "results" array'}`],
        });
        continue;
      }
      const matches = results.filter((r) => r && r.check_id === checkId);
      if (matches.length !== 1) {
        out.set(checkId, {
          status: matches.length === 0 ? 'missing' : 'rejected',
          errors: [`reviews/${group.id}.json has ${matches.length} results for ${checkId}, expected 1`],
        });
        continue;
      }
      out.set(checkId, evaluateReviewResult(matches[0], ctx));
    }
  }
  return out;
}

/**
 * @param {AgentJson} result one entry of a reviewer's "results" array, not yet validated
 * @param {EvidenceContext} ctx
 * @returns {ReviewOutcome}
 */
function evaluateReviewResult(result, ctx) {
  /** @type {string[]} */
  const errors = [];
  if (!REVIEW_VERDICTS.includes(result.verdict)) {
    errors.push(`verdict must be one of ${REVIEW_VERDICTS.join(', ')}`);
  }
  if (typeof result.rationale !== 'string' || result.rationale.trim().length < MIN_RATIONALE) {
    errors.push('rationale is missing or too short');
  }
  const checked = validateEvidenceList(result.evidence || [], ctx);
  errors.push(...checked.errors);
  const snippets = checked.evidence.filter((e) => e.kind === 'snippet').length;
  if (result.verdict === 'verified' && snippets === 0) {
    errors.push('a "verified" verdict needs at least one valid snippet citation');
  }
  if (result.verdict === 'failed' && checked.evidence.length === 0) {
    errors.push('a "failed" verdict needs at least one valid citation (snippet or absence)');
  }
  if (errors.length > 0) return { status: 'rejected', errors, claimed_verdict: result.verdict ?? null };
  return {
    status: 'ok',
    verdict: result.verdict,
    rationale: result.rationale.trim(),
    evidence: checked.evidence,
    gaps_considered: Array.isArray(result.gaps_considered)
      ? result.gaps_considered.filter((/** @type {unknown} */ g) => typeof g === 'string')
      : [],
    remediation: typeof result.remediation === 'string' ? result.remediation.trim() : null,
  };
}

/**
 * @param {string} checkId
 * @param {ReviewOk} review
 * @returns {string}
 */
function claimId(checkId, review) {
  return sha256(JSON.stringify([checkId, review.verdict, review.rationale, review.evidence])).slice(0, 16);
}

// Reads verify/results/<check_id>.json for one check.
/**
 * @param {Run} run
 * @param {string} checkId
 * @param {ReviewOk} review
 * @returns {VerificationOutcome}
 */
function evaluateVerification(run, checkId, review) {
  const file = path.join(run.runDir, 'verify', 'results', `${checkId}.json`);
  const read = readAgentJson(file);
  if (read.missing) return { status: 'missing', errors: [`no verifier file: verify/results/${checkId}.json`] };
  if (read.error) return { status: 'rejected', errors: [read.error] };
  const result = read.value;
  /** @type {string[]} */
  const errors = [];
  if (!result || result.check_id !== checkId) errors.push(`check_id must be ${checkId}`);
  if (!result || result.claim_id !== claimId(checkId, review)) {
    errors.push('claim_id does not match the current claim: the result answers an older or different claim');
  }
  if (!result || !VERIFIER_VERDICTS.includes(result.verdict)) {
    errors.push(`verdict must be one of ${VERIFIER_VERDICTS.join(', ')}`);
  }
  if (!result || typeof result.rationale !== 'string' || result.rationale.trim().length < MIN_RATIONALE) {
    errors.push('rationale is missing or too short');
  }
  const checked = validateEvidenceList((result && result.evidence) || [], run.ctx);
  errors.push(...checked.errors);
  if (result && result.verdict === 'refuted' && checked.evidence.length === 0) {
    errors.push('a "refuted" verdict needs at least one valid citation');
  }
  if (errors.length > 0) return { status: 'rejected', errors };
  return { status: 'ok', verdict: result.verdict, rationale: result.rationale.trim(), evidence: checked.evidence };
}

module.exports = {
  REVIEW_VERDICTS,
  VERIFIER_VERDICTS,
  loadRun,
  frameworkControls,
  evaluateReviews,
  evaluateReviewResult,
  evaluateVerification,
  claimId,
};
