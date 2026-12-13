'use strict';
// sdr: render the FedRAMP 20x part of findings.json as a draft Security Decision Record
// (FedRAMP rules SDR-CSO-FRR, SDR-CSO-MTD and SDR-CSX-KSI; schema
// fedramp-security-decision-record-schema-2026-06-24.json).
//
// A Security Decision Record is the provider's own document. A source code review can fill
// some of it and must leave the rest empty:
//   - ksiImplementation holds what a decided check found in the code, as a gap or as a measure;
//   - ksiTests names every mapped check with its verdict;
//   - ksiEvidence points at the cited lines (path, lines, commit, SHA-256), without the code;
//   - ksiValidation and ksiAssessment stay empty: the first is the provider's own validation,
//     the second belongs to an independent assessor, and this skill is neither;
//   - ksiImplementationStatus is left out: a check covers part of an indicator, so its verdict
//     is not the status of the indicator;
//   - fedRampRequirements stays empty: the skill does not look at the process rules.
// Rendering only: it makes no decision about any verdict.

/** @typedef {import('./types').Report} Report */
/** @typedef {import('./types').Finding} Finding */
/** @typedef {import('./types').Evidence} Evidence */
/** @typedef {import('./types').ReportRepository} ReportRepository */

const FRAMEWORK = 'fedramp_20x';
const SDR_FILE = 'security-decision-record.draft.json';
const SDR_SCHEMA = 'https://fedramp.gov/schemas/fedramp-security-decision-record-schema-2026-06-24.json';

/**
 * @param {Finding} finding
 * @param {string} ksi
 * @param {string} at where the code was read: "commit abc" or "the working tree"
 * @returns {string}
 */
function statement(finding, ksi, at) {
  const basis = ((finding.mapping_basis || {})[FRAMEWORK] || {})[ksi];
  const parts = [
    finding.verdict === 'failed'
      ? `Gap found by source code review (check ${finding.check_id}, "${finding.title}", ${at}).`
      : `Measure found by source code review (check ${finding.check_id}, "${finding.title}", ${at}).`,
    finding.rationale,
  ];
  if (finding.verdict === 'failed' && finding.remediation) parts.push(`Suggested fix: ${finding.remediation}`);
  if (basis) parts.push(`Relation to the indicator: ${basis}`);
  parts.push('The check covers part of the indicator. The provider has not reviewed this statement.');
  return parts.join('\n\n');
}

/**
 * @param {Finding} finding
 * @param {Evidence} ev
 * @param {ReportRepository} repository
 * @param {string} date
 */
function evidence(finding, ev, repository, date) {
  if (ev.kind === 'absence') {
    const what = ev.regex ? `no line matches the pattern ${ev.regex}` : 'no file exists';
    return {
      evidenceType: 'Report',
      evidenceDescription: `Check ${finding.check_id}: a search of ${ev.files_searched} file(s) found that ${what} in ${ev.globs.join(', ')}.`,
      lastUpdated: date,
    };
  }
  const lines = ev.start_line === ev.end_line ? `line ${ev.start_line}` : `lines ${ev.start_line} to ${ev.end_line}`;
  const where = ev.source === 'repo' ? ev.path : `${ev.path} (collected by the run, not a file of the repository)`;
  /** @type {Record<string, string>} */
  const item = {
    evidenceType: 'Configuration',
    evidenceDescription: `Check ${finding.check_id}: ${where}, ${lines}${ev.commit ? `, at commit ${ev.commit}` : ''}. SHA-256 of the cited lines: ${ev.snippet_sha256}.`,
  };
  const { remote, commit, uncommitted_changes: dirty, git_prefix: prefix } = repository;
  if (ev.source === 'repo' && remote && commit && !dirty) {
    const anchor = ev.start_line === ev.end_line ? `L${ev.start_line}` : `L${ev.start_line}-L${ev.end_line}`;
    const file = `${prefix || ''}${ev.path}`.split('/').map(encodeURIComponent).join('/');
    item.evidenceLocation = `https://github.com/${remote.owner}/${remote.name}/blob/${commit}/${file}#${anchor}`;
  }
  item.lastUpdated = date;
  return item;
}

/**
 * @param {Report} report
 * @param {{ overviewUri?: string }} [options]
 * @returns {Record<string, unknown>}
 */
function renderSdr(report, options = {}) {
  const controls = report.controls[FRAMEWORK];
  if (!controls) throw new Error('--sdr needs a run that includes FedRAMP 20x (plan.cjs --frameworks fedramp_20x)');
  const { run } = report;
  const repository = run.repository;
  const at = repository.commit && !repository.uncommitted_changes ? `commit ${repository.commit.slice(0, 12)}` : 'a working tree with uncommitted changes';
  const date = run.merged_at.slice(0, 10);
  const byCheck = new Map(report.findings.map((f) => [f.check_id, f]));

  const indicators = controls.map((control) => {
    const mapped = /** @type {Finding[]} */ (control.checks.map((id) => byCheck.get(id)).filter(Boolean));
    const decided = mapped.filter((f) => f.verdict === 'verified' || f.verdict === 'failed');
    return {
      ksiId: control.id,
      ksiImplementation: decided.map((f) => statement(f, control.id, at)),
      ksiValidation: [],
      ksiAssessment: [],
      ksiTests: mapped.map((f) => `${f.check_id} ${f.title}: ${f.verdict}`),
      ksiEvidence: decided.flatMap((f) => f.evidence.map((ev) => evidence(f, ev, repository, date))),
    };
  });

  /** @type {Record<string, unknown>} */
  const record = {};
  if (options.overviewUri) record.certificationPackageOverviewUri = options.overviewUri;
  record.metadata = {
    version: `draft-${run.id}`,
    lastUpdated: run.merged_at,
    updateSource:
      `${report.tool.name} ${report.tool.version}: a draft from a source code review of the repository "${repository.name}" at ${at}. ` +
      'Not reviewed by the provider and not an independent assessment.',
  };
  record.fedRampRequirements = [];
  record.keySecurityIndicators = indicators;
  return record;
}

module.exports = { renderSdr, SDR_FILE, SDR_SCHEMA };
