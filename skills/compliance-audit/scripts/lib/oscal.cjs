'use strict';
// oscal: render findings.json as an OSCAL assessment-results document (NIST OSCAL 1.1.3, JSON).
//
// What maps and what does not:
//   - one `result` per framework, because the control identifiers of each framework belong to a
//     different catalog;
//   - one `observation` per check, with the cited files and lines as relevant evidence;
//   - one `finding` per control whose status is verified ("satisfied") or failed
//     ("not-satisfied"). OSCAL has no state for inconclusive, so those controls have
//     observations and no finding;
//   - controls that source code cannot prove, and controls with no check, are not in the file.
//     They are counted in the remarks of each result and listed in findings.json.
// Evidence items carry no snippet text: each is a path, a line range and the SHA-256 of the lines.
// The commit they were read at is in the metadata.

const crypto = require('node:crypto');

/** @typedef {import('./types').Report} Report */
/** @typedef {import('./types').Finding} Finding */
/** @typedef {import('./types').Evidence} Evidence */
/** @typedef {import('./types').ControlRow} ControlRow */

const OSCAL_VERSION = '1.1.3';
const OSCAL_FILE = 'assessment-results.oscal.json';
const NS = 'https://github.com/noru-tech/compliance-audit-skill/ns/oscal';
const NAMESPACE_UUID = '6f2c1d0e-8a57-5c0b-9d43-51a7b2c8e9f4';

const LIMITS =
  'This is a readiness signal produced from the source code of one repository. It is not an audit opinion, ' +
  'an attestation, or a certification, and it was not produced by an independent assessor. ' +
  'A status covers what the mapped checks look at and nothing more.';

/**
 * A version 5 UUID, so that rendering the same run twice gives the same file.
 * @param {...string} parts
 */
function uuid(...parts) {
  const ns = Buffer.from(NAMESPACE_UUID.replace(/-/g, ''), 'hex');
  const hash = crypto.createHash('sha1').update(ns).update(parts.join('\u0000')).digest();
  hash[6] = (hash[6] & 0x0f) | 0x50;
  hash[8] = (hash[8] & 0x3f) | 0x80;
  const hex = hash.subarray(0, 16).toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/**
 * @param {string} name
 * @param {string | number | boolean} value
 */
function prop(name, value) {
  return { name, ns: NS, value: String(value) };
}

/**
 * @param {Evidence} ev
 * @param {string} prefix
 */
function relevantEvidence(ev, prefix) {
  if (ev.kind === 'absence') {
    const where = ev.globs.join(', ');
    return {
      description: ev.regex
        ? `A search of ${ev.files_searched} file(s) matching ${where} found no line that matches /${ev.regex}/i.`
        : `No file matches ${where}.`,
      props: [prop('evidence-kind', 'absence'), prop('files-searched', ev.files_searched)],
    };
  }
  const lines = ev.start_line === ev.end_line ? `line ${ev.start_line}` : `lines ${ev.start_line} to ${ev.end_line}`;
  const props = [prop('evidence-kind', 'snippet'), prop('sha-256', ev.snippet_sha256)];
  if (ev.source !== 'repo') {
    return { description: `Collected data ${ev.path}, ${lines}.`, props: [...props, prop('evidence-source', ev.source)] };
  }
  return {
    href: `${encodeURI(prefix + ev.path)}#L${ev.start_line}-L${ev.end_line}`,
    description: `${prefix}${ev.path}, ${lines}.`,
    props,
  };
}

/**
 * @param {Report} report
 * @param {string} framework
 * @param {Finding} finding
 */
function observation(report, framework, finding) {
  const prefix = report.run.repository.git_prefix || '';
  const evidence = [...finding.evidence, ...(finding.verifier_evidence || [])].map((ev) => relevantEvidence(ev, prefix));
  const remarks = [];
  if (finding.verifier_verdict) remarks.push(`An independent verifier returned "${finding.verifier_verdict}".`);
  if (finding.verifier_rationale) remarks.push(finding.verifier_rationale);
  if (finding.auditor_note) remarks.push(finding.auditor_note);
  return {
    uuid: uuid(report.run.id, report.run.created_at, framework, 'observation', finding.check_id),
    title: `${finding.check_id}: ${finding.title}`,
    description: finding.rationale || finding.title,
    props: [
      prop('check-id', finding.check_id),
      prop('verdict', finding.verdict),
      prop('decided-by', finding.decided_by),
      prop('controls', finding.mappings[framework].join(' ')),
    ],
    methods: ['EXAMINE'],
    types: ['control-objective'],
    ...(evidence.length ? { 'relevant-evidence': evidence } : {}),
    collected: report.run.merged_at,
    ...(remarks.length ? { remarks: remarks.join('\n\n') } : {}),
  };
}

/**
 * @param {Report} report
 * @param {string} framework
 * @param {ControlRow} control
 * @param {Map<string, Finding>} byCheck
 */
function controlFinding(report, framework, control, byCheck) {
  const satisfied = control.status === 'verified';
  const checks = control.checks.filter((id) => byCheck.has(id));
  const unconfirmed = checks.some((id) => /** @type {Finding} */ (byCheck.get(id)).mappings_confirmed[framework] === false);
  const remarks = [LIMITS];
  if (unconfirmed) remarks.push('The mapping of at least one check to this control has not been confirmed against the primary source.');
  return {
    uuid: uuid(report.run.id, report.run.created_at, framework, 'finding', control.id),
    title: control.topic ? `${control.id}: ${control.topic}` : control.id,
    description: satisfied
      ? `Every check mapped to ${control.id} (${checks.join(', ')}) found proof in the code, and a second agent upheld each verdict. The control can have requirements that no check covers.`
      : `At least one check mapped to ${control.id} (${checks.join(', ')}) found the control missing or broken in the code, and a second agent upheld the verdict.`,
    props: [prop('status', control.status), prop('checks', checks.join(' '))],
    target: {
      // OSCAL offers statement-id and objective-id only. The identifier is the control's own.
      type: 'objective-id',
      'target-id': control.id,
      status: { state: satisfied ? 'satisfied' : 'not-satisfied', reason: satisfied ? 'pass' : 'fail' },
    },
    'related-observations': checks.map((id) => ({
      'observation-uuid': uuid(report.run.id, report.run.created_at, framework, 'observation', id),
    })),
    remarks: remarks.join('\n\n'),
  };
}

/**
 * @param {Report} report
 * @param {string} framework
 */
function result(report, framework) {
  const scope = report.scope[framework];
  const controls = report.controls[framework];
  const assessed = controls.filter((c) => ['verified', 'failed', 'inconclusive'].includes(c.status));
  const byCheck = new Map(report.findings.map((f) => [f.check_id, f]));
  const observed = report.findings.filter((f) => (f.mappings[framework] || []).length > 0);
  const count = (/** @type {string} */ status) => controls.filter((c) => c.status === status).length;
  const repo = report.run.repository;
  const findings = assessed.filter((c) => c.status !== 'inconclusive').map((c) => controlFinding(report, framework, c, byCheck));
  const observations = observed.map((f) => observation(report, framework, f));
  return {
    uuid: uuid(report.run.id, report.run.created_at, framework, 'result'),
    title: scope.label,
    description: `What the source code of ${repo.name}${repo.commit ? ` at commit ${repo.commit}` : ''} shows about ${scope.label}. ${LIMITS}`,
    start: report.run.created_at,
    end: report.run.merged_at,
    props: [
      prop('framework', framework),
      prop('controls-in-scope', controls.length),
      prop('controls-verified', count('verified')),
      prop('controls-failed', count('failed')),
      prop('controls-inconclusive', count('inconclusive')),
      prop('controls-outside-repository', count('outside_repo')),
      prop('controls-without-a-check', count('not_covered')),
    ],
    'reviewed-controls': {
      description: `The controls of ${scope.label} that at least one check looked at in this run.`,
      'control-selections': [
        {
          description: 'Controls assessed from source code.',
          ...(assessed.length ? { 'include-controls': assessed.map((c) => ({ 'control-id': c.id })) } : {}),
        },
      ],
      remarks:
        `${count('outside_repo')} control(s) cannot be proven from source code and ${count('not_covered')} have no check yet. ` +
        'They are not listed here and have no finding. findings.json lists them, with the evidence an auditor would ask for. ' +
        `${count('inconclusive')} assessed control(s) are inconclusive: they have observations and no finding, because OSCAL has no such state.`,
    },
    ...(observations.length ? { observations } : {}),
    ...(findings.length ? { findings } : {}),
    remarks: LIMITS,
  };
}

/**
 * @param {Report} report
 */
function renderOscal(report) {
  const run = report.run;
  const planUuid = uuid(run.id, run.created_at, 'resource', 'plan');
  const resource = (/** @type {string} */ key, /** @type {string} */ title, /** @type {string} */ description, /** @type {string} */ href) => ({
    uuid: uuid(run.id, run.created_at, 'resource', key),
    title,
    description,
    rlinks: [{ href }],
  });
  return {
    'assessment-results': {
      uuid: uuid(run.id, run.created_at, 'assessment-results'),
      metadata: {
        title: `Compliance readiness results: ${run.repository.name}`,
        'last-modified': run.merged_at,
        version: run.id,
        'oscal-version': OSCAL_VERSION,
        props: [
          prop('tool', report.tool.name),
          prop('tool-version', report.tool.version),
          prop('repository', run.repository.name),
          ...(run.repository.commit ? [prop('commit', run.repository.commit)] : []),
          prop('run-complete', run.complete),
        ],
        remarks: `${report.disclaimer} ${LIMITS}`,
      },
      'import-ap': {
        href: `#${planUuid}`,
        remarks: 'There is no OSCAL assessment plan for this run. The reference points to the plan file the tool wrote, in the back matter.',
      },
      results: Object.keys(report.controls).map((framework) => result(report, framework)),
      'back-matter': {
        resources: [
          resource('plan', 'Audit plan', 'The checks that were planned for this run, and why any were skipped. Not an OSCAL document.', 'plan.json'),
          resource('findings', 'Findings', 'The complete results of this run, including the verdicts OSCAL cannot express and the controls outside the repository.', 'findings.json'),
          resource('report', 'Report', 'The same results for a person to read.', 'REPORT.md'),
        ],
      },
    },
  };
}

module.exports = { renderOscal, OSCAL_FILE, OSCAL_VERSION };
