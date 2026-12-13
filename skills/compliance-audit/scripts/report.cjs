#!/usr/bin/env node
'use strict';
// report: render findings.json as REPORT.md, SUMMARY.md, coverage.csv and results.sarif, with --oscal also
// as an OSCAL assessment-results document, and with --sdr also as a draft FedRAMP 20x Security
// Decision Record.
// Pure rendering: it makes no decision about any verdict.
//
//   node report.cjs --run <run-dir> [--oscal] [--sdr [--sdr-overview-uri <uri>]]

const fs = require('node:fs');
const path = require('node:path');
const util = require('./lib/util.cjs');
const { renderOscal, OSCAL_FILE } = require('./lib/oscal.cjs');
const { renderSdr, SDR_FILE } = require('./lib/sdr.cjs');

/** @typedef {import('./lib/types').ControlRow} ControlRow */
/** @typedef {import('./lib/types').Evidence} Evidence */
/** @typedef {import('./lib/types').Finding} Finding */
/** @typedef {import('./lib/types').Report} Report */
/** @typedef {import('./lib/types').ReportRepository} ReportRepository */
/** @typedef {import('./lib/types').SnippetEvidence} SnippetEvidence */

const VERDICT_LABEL = {
  verified: 'Verified',
  failed: 'Failed',
  inconclusive: 'Inconclusive',
  outside_repo: 'Outside the repository',
  not_covered: 'No check yet',
};
/** @type {Record<string, string>} */
const SHORT_NAME = { soc2: 'SOC 2', iso27001_2022: 'ISO 27001', fedramp_20x: 'FedRAMP 20x' };
const VERDICT_ORDER = ['failed', 'inconclusive', 'verified'];
/** @type {Record<string, string>} */
const LANG = { js: 'js', cjs: 'js', mjs: 'js', ts: 'ts', tsx: 'tsx', py: 'python', go: 'go', tf: 'hcl', yml: 'yaml', yaml: 'yaml', json: 'json', sh: 'bash' };

/**
 * @param {number} part
 * @param {number} whole
 * @returns {string}
 */
function pct(part, whole) {
  return whole === 0 ? '0%' : `${Math.round((part / whole) * 100)}%`;
}

/**
 * @param {unknown} text
 * @returns {string}
 */
function cell(text) {
  return String(text ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');
}

/**
 * @param {SnippetEvidence} ev
 * @param {ReportRepository} repository
 * @returns {string}
 */
function evidenceRef(ev, repository) {
  const range = ev.start_line === ev.end_line ? `${ev.start_line}` : `${ev.start_line}-${ev.end_line}`;
  const label = `${ev.path}:${range}`;
  const { remote, commit, uncommitted_changes: dirty, git_prefix: prefix } = repository;
  if (ev.source === 'repo' && remote && commit && !dirty) {
    const anchor = ev.start_line === ev.end_line ? `L${ev.start_line}` : `L${ev.start_line}-L${ev.end_line}`;
    const file = `${prefix || ''}${ev.path}`.split('/').map(encodeURIComponent).join('/');
    return `[\`${label}\`](https://github.com/${remote.owner}/${remote.name}/blob/${commit}/${file}#${anchor})`;
  }
  return `\`${label}\``;
}

/**
 * @param {Evidence[]} list
 * @param {ReportRepository} repository
 * @returns {string[]}
 */
function renderEvidence(list, repository) {
  /** @type {string[]} */
  const out = [];
  list.forEach((ev, i) => {
    if (ev.kind === 'absence') {
      const where = ev.globs.map((g) => `\`${g}\``).join(', ');
      out.push(
        ev.regex
          ? `${i + 1}. Searched and found nothing: no line matches \`/${ev.regex}/i\` in ${where} (${ev.files_searched} file(s) searched by the validator).`
          : `${i + 1}. Searched and found nothing: no file matches ${where} (${ev.files_searched} file(s) in the repository, checked by the validator).`,
        '',
      );
      return;
    }
    // split() returns at least one element, so pop() returns a string.
    const ext = /** @type {string} */ (ev.path.split('.').pop());
    const origin = ev.source === 'collected' ? ' · collected from the GitHub API during this run' : '';
    out.push(
      `${i + 1}. ${evidenceRef(ev, repository)} · sha256 \`${ev.snippet_sha256.slice(0, 12)}\`${origin}`,
      '',
      `   \`\`\`\`${LANG[ext] || ''}`,
      ...ev.snippet.split('\n').map((l) => `   ${l}`),
      '   ````',
      '',
    );
  });
  return out;
}

/**
 * @param {Finding} finding
 * @param {Report['scope']} scope
 * @returns {string}
 */
function controlList(finding, scope) {
  return Object.entries(finding.mappings)
    .filter(([, ids]) => ids.length > 0)
    .map(([fw, ids]) => `${SHORT_NAME[fw] || scope[fw].label}: ${ids.join(', ')}`)
    .join(' · ');
}

/**
 * @param {Report} report
 * @returns {string}
 */
function renderMarkdown(report) {
  const { run, scope, findings, controls } = report;
  const repo = run.repository;
  /** @type {string[]} */
  const md = [];
  const push = (/** @type {string[]} */ ...lines) => md.push(...lines);
  const anchor = (/** @type {string} */ id) => id.toLowerCase();
  const link = (/** @type {string} */ id) => `[${id}](#${anchor(id)})`;

  push(`# Compliance readiness report: ${repo.name}`, '');
  push(
    '> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**',
    '> It reports what the source code of one repository proves about a fixed list of checks.',
    '> Only an independent auditor can conclude that a control is met.',
    '',
  );

  push('## Scope', '');
  push(
    '| | |',
    '|---|---|',
    `| Repository | \`${repo.name}\`${repo.commit ? ` at commit \`${repo.commit.slice(0, 12)}\`` : ' (not a git checkout)'}${repo.uncommitted_changes ? ', **with uncommitted changes**' : ''} |`,
    `| Run | ${run.id}, ${run.created_at.slice(0, 10)}, compliance-audit ${report.tool.version} |`,
    `| Detected stack | ${run.stack.join(', ') || 'nothing recognised'} (${run.file_count} files) |`,
    `| Checks | ${findings.length} |`,
    ...(run.domains ? [`| Domains reviewed | ${run.domains.join(', ')} only (a partial run) |`] : []),
    `| Evidence sources | Repository files${run.collectors.github_api.used ? ', GitHub API (repository settings)' : ''} |`,
    '',
  );
  push('How much of each framework a repository can show:', '');
  push(
    '| Framework | Controls in scope | Assessed from code in this run | Outside the repository | No check yet |',
    '|---|---:|---:|---:|---:|',
    ...Object.values(scope).map(
      (s) =>
        `| ${s.label} | ${s.controls_in_scope} | ${s.assessed_from_code} (${pct(s.assessed_from_code, s.controls_in_scope)}) | ${s.outside_repo} (${pct(s.outside_repo, s.controls_in_scope)}) | ${s.not_covered} (${pct(s.not_covered, s.controls_in_scope)}) |`,
    ),
    '',
  );
  push('Read the results with these limits in mind:', '');
  push(
    '- **A verdict covers what its check looks at, and nothing more.** A control marked verified means every check mapped to it found proof in the code. The control can still have requirements that no check covers, or that only evidence outside the repository can show.',
    '- **Outside the repository** means the control cannot be proven from source (training, hiring, physical security, vendor reviews). These controls are listed with the evidence an auditor would ask for. They do not count as failures.',
    '- **No check yet** means this version of the catalog has no check for the control. It says nothing about the control.',
    '- **Inconclusive** means the evidence was partial, or the two agents did not agree. It needs a person to look.',
  );
  if (!run.collectors.github_api.used) {
    push(
      `- **Repository settings were not read.** ${run.collectors.github_api.reason || 'The GitHub API collector was not used.'} Checks that depend on settings such as branch protection can only be inconclusive without it.`,
    );
  }
  const unconfirmed = Object.keys(scope).filter((fw) => findings.some((f) => f.mappings[fw].length > 0 && !f.mappings_confirmed[fw]));
  if (unconfirmed.length > 0) {
    push(
      `- **Some control mappings are not fully confirmed.** For ${unconfirmed.map((fw) => scope[fw].label).join(' and ')}, the mapping from checks to controls was confirmed against the control identifiers and titles, not against the full published text.`,
    );
  }
  if (run.domains) {
    push(
      `- **This is a partial run.** Only the checks of ${run.domains.join(', ')} were reviewed. The checks of every other domain are reported as inconclusive, and so are the controls that depend on them.`,
    );
  }
  if (!run.complete) {
    push(`- **This run is incomplete.** ${run.incomplete.join('; ')}. The affected checks are reported as inconclusive.`);
  }
  push('');

  push('## Summary', '');
  push(
    '| Framework | Verified | Failed | Inconclusive | Outside the repository | No check yet |',
    '|---|---:|---:|---:|---:|---:|',
    ...Object.values(scope).map((s) => `| ${s.label} | ${s.verified} | ${s.failed} | ${s.inconclusive} | ${s.outside_repo} | ${s.not_covered} |`),
    '',
  );
  const sorted = [...findings].sort((a, b) => VERDICT_ORDER.indexOf(a.verdict) - VERDICT_ORDER.indexOf(b.verdict) || a.check_id.localeCompare(b.check_id));
  push(
    '| Check | What it checks | Verdict | Independent verifier | Controls |',
    '|---|---|---|---|---|',
    ...sorted.map(
      (f) =>
        `| ${link(f.check_id)} | ${cell(f.title)} | **${VERDICT_LABEL[f.verdict]}** | ${f.verifier_verdict || 'not run'} | ${cell(controlList(f, scope))} |`,
    ),
    '',
  );

  push('## Checks', '');
  for (const f of sorted) {
    push(`<a id="${anchor(f.check_id)}"></a>`, `### ${f.check_id} · ${f.title}`, '');
    push(
      `**${VERDICT_LABEL[f.verdict]}** · reviewer: ${f.reviewer_verdict || 'not run'} · independent verifier: ${f.verifier_verdict || 'not run'}  `,
      `Controls: ${controlList(f, scope) || 'none in the selected frameworks'}`,
      '',
    );
    const basis = Object.entries(f.mapping_basis || {}).flatMap(([fw, byControl]) =>
      Object.entries(byControl).map(([control, why]) => `- ${SHORT_NAME[fw] || fw} ${control}: ${why}`),
    );
    if (basis.length > 0) push('<details><summary>Why these controls</summary>', '', ...basis, '', '</details>', '');
    push(`**Finding.** ${f.rationale}`, '');
    for (const note of f.notes) push(`> ${note}`, '');
    if (f.evidence.length > 0) push('**Evidence**', '', ...renderEvidence(f.evidence, repo));
    if (f.gaps_considered.length > 0) {
      push('**Looked for and not found, or ruled out**', '', ...f.gaps_considered.map((g) => `- ${g}`), '');
    }
    if (f.verifier_rationale) {
      push(`**Independent verification (${f.verifier_verdict}).** ${f.verifier_rationale}`, '');
      if (f.verifier_evidence.length > 0) push(...renderEvidence(f.verifier_evidence, repo));
    }
    if (f.remediation) push(`**Remediation.** ${f.remediation}`, '');
    push(`**What an auditor samples.** ${f.auditor_note}`, '');
  }

  push('## Control matrix', '');
  push('Controls that at least one check maps to. A control takes the weakest verdict of its checks.', '');
  for (const [fw, rows] of Object.entries(controls)) {
    const assessed = rows.filter((r) => r.checks.length > 0);
    push(`### ${scope[fw].label}`, '');
    if (assessed.length === 0) {
      push('No control of this framework was assessed in this run.', '');
      continue;
    }
    push(
      '| Control | Topic | Code evidence | Checks |',
      '|---|---|---|---|',
      ...assessed.map((r) => `| ${r.id} | ${cell(r.topic)} | **${VERDICT_LABEL[r.status]}** | ${r.checks.map(link).join(', ')} |`),
      '',
    );
  }

  push('## Outside the repository', '');
  push('These controls cannot be proven from source code. They are not failures. An auditor would ask for the evidence listed.', '');
  for (const [fw, rows] of Object.entries(controls)) {
    const outside = rows.filter((r) => r.status === 'outside_repo');
    if (outside.length === 0) continue;
    push(
      `### ${scope[fw].label}`,
      '',
      '| Control | Topic | Evidence an auditor would ask for |',
      '|---|---|---|',
      ...outside.map((r) => `| ${r.id} | ${cell(r.topic)} | ${cell(r.evidence_requested)} |`),
      '',
    );
  }

  push('## No check yet', '');
  push('The catalog has no check for these controls yet, and they are not yet classified as outside the repository. `coverage.csv` lists every control.', '');
  for (const [fw, rows] of Object.entries(controls)) {
    const none = rows.filter((r) => r.status === 'not_covered');
    if (none.length > 0) push(`- **${scope[fw].label}** (${none.length}): ${none.map((r) => r.id).join(', ')}`);
  }
  push('');

  push('## How this report was produced', '');
  push(
    '1. A script inventoried the repository, detected the stack, and selected the checks. No agent chose what to cover.',
    '2. Scripts collected evidence candidates for each check with file and pattern searches.',
    '3. One reviewer agent per check domain read the code and gave each check a verdict with citations.',
    '4. A script compared every citation with the working tree. A quote that does not match the cited file is rejected, and so is a "nothing found" claim that the script can disprove by running the search.',
    '5. A second agent, which took no part in the review, received each verified or failed verdict and tried to disprove it. Only verdicts it upheld are reported as verified or failed; the rest are inconclusive.',
    '6. A script merged the results and wrote this report. `evidence-manifest.json` holds the SHA-256 of every cited snippet.',
    '',
  );
  return `${md.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

/**
 * The start of a text, cut at a sentence end where one falls inside the limit.
 * @param {string | null | undefined} text
 * @param {number} limit
 * @returns {string}
 */
function brief(text, limit) {
  const flat = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (flat.length <= limit) return flat;
  const head = flat.slice(0, limit);
  const end = Math.max(head.lastIndexOf('. '), head.lastIndexOf('; '));
  return end > limit / 3 ? `${head.slice(0, end + 1).replace(/;$/, '.')} […]` : `${head.slice(0, head.lastIndexOf(' '))} […]`;
}

/**
 * SUMMARY.md: the result on a page or two. It shows no source code and cuts long texts short;
 * REPORT.md is the full record.
 * @param {Report} report
 * @returns {string}
 */
function renderSummary(report) {
  const { run, scope, findings } = report;
  const repo = run.repository;
  /** @type {string[]} */
  const md = [];
  const push = (/** @type {string[]} */ ...lines) => md.push(...lines);
  const full = (/** @type {string} */ id) => `[${id}](REPORT.md#${id.toLowerCase()})`;
  const of = (/** @type {string} */ verdict) => findings.filter((f) => f.verdict === verdict).sort((a, b) => a.check_id.localeCompare(b.check_id));
  const failed = of('failed');
  const inconclusive = of('inconclusive');
  const verified = of('verified');

  push(`# Compliance readiness summary: ${repo.name}`, '');
  push(
    '> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**',
    '> It reports what the source code of one repository proves about a fixed list of checks.',
    '> Only an independent auditor can conclude that a control is met.',
    '',
  );
  push(
    `\`${repo.name}\`${repo.commit ? ` at commit \`${repo.commit.slice(0, 12)}\`` : ' (not a git checkout)'}${repo.uncommitted_changes ? ', **with uncommitted changes**' : ''}` +
      ` · ${run.id}, ${run.created_at.slice(0, 10)} · compliance-audit ${report.tool.version}`,
    '',
  );
  if (run.domains) {
    push(`**This is a partial run.** Only the checks of ${run.domains.join(', ')} were reviewed; the checks of every other domain are reported as inconclusive.`, '');
  }
  if (!run.complete) push(`**This run is incomplete.** ${run.incomplete.join('; ')}. The affected checks are reported as inconclusive.`, '');

  push(`**${findings.length} checks: ${verified.length} verified, ${failed.length} failed, ${inconclusive.length} inconclusive.**`, '');
  push(
    '| Framework | Controls | Assessed from code | Verified | Failed | Inconclusive | Outside the repository | No check yet |',
    '|---|---:|---:|---:|---:|---:|---:|---:|',
    ...Object.values(scope).map(
      (s) => `| ${s.label} | ${s.controls_in_scope} | ${s.assessed_from_code} | ${s.verified} | ${s.failed} | ${s.inconclusive} | ${s.outside_repo} | ${s.not_covered} |`,
    ),
    '',
  );
  push(
    'A control takes the weakest verdict of its checks, so one failed check fails every control it maps to. Controls outside the repository are not failures. `coverage.csv` lists every control.',
    '',
  );

  push(`## Failed (${failed.length})`, '');
  if (failed.length === 0) push('No check failed.', '');
  for (const f of failed) {
    const cited = /** @type {SnippetEvidence[]} */ (f.evidence.filter((ev) => ev.kind === 'snippet'));
    const where = cited.slice(0, 3).map((ev) => evidenceRef(ev, repo));
    if (cited.length > 3) where.push(`and ${cited.length - 3} more`);
    const searches = f.evidence.length - cited.length;
    if (searches > 0) where.push(`${searches} search${searches === 1 ? '' : 'es'} that found nothing`);
    push(`### ${full(f.check_id)} · ${f.title}`, '');
    push(brief(f.rationale, 420), '');
    if (where.length > 0) push(`- Evidence: ${where.join(', ')}`);
    if (f.remediation) push(`- Fix: ${brief(f.remediation, 320)}`);
    push(`- Controls: ${controlList(f, scope) || 'none in the selected frameworks'}`, '');
  }

  push(`## Inconclusive (${inconclusive.length})`, '');
  push('A person has to look: the evidence was partial, it is outside the repository, or the two agents did not agree.', '');
  if (inconclusive.length > 0) {
    push('| Check | What it checks | Why |', '|---|---|---|', ...inconclusive.map((f) => `| ${full(f.check_id)} | ${cell(f.title)} | ${cell(brief(f.rationale, 200))} |`), '');
  }

  push(`## Verified (${verified.length})`, '');
  if (verified.length > 0) {
    push('| Check | What it checks | Controls |', '|---|---|---|', ...verified.map((f) => `| ${full(f.check_id)} | ${cell(f.title)} | ${cell(controlList(f, scope))} |`), '');
  } else {
    push('No check was verified.', '');
  }

  push('The evidence for every check, the full findings, the verifier\'s reasoning and the controls outside the repository are in [REPORT.md](REPORT.md).', '');
  return `${md.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

/**
 * @param {unknown} value
 * @returns {string}
 */
function csvField(value) {
  const text = String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * @param {Report} report
 * @returns {string}
 */
function renderCsv(report) {
  /** @type {Array<Array<string | null>>} */
  const rows = [['framework', 'control', 'category', 'topic', 'status', 'checks', 'evidence_an_auditor_would_ask_for']];
  for (const [fw, controls] of Object.entries(report.controls)) {
    for (const c of controls) rows.push([fw, c.id, c.category, c.topic, c.status, c.checks.join(' '), c.evidence_requested]);
  }
  return `${rows.map((r) => r.map(csvField).join(',')).join('\n')}\n`;
}

/**
 * @param {Report} report
 */
function renderSarif(report) {
  const failed = report.findings.filter((f) => f.verdict === 'failed');
  const prefix = report.run.repository.git_prefix || '';
  return {
    $schema: 'https://json.schemastore.org/sarif-2.1.0.json',
    version: '2.1.0',
    runs: [
      {
        tool: {
          driver: {
            name: 'compliance-audit',
            version: report.tool.version,
            rules: failed.map((f) => ({
              id: f.check_id,
              name: f.check_id,
              shortDescription: { text: f.title },
              help: { text: f.remediation || f.title },
              properties: { tags: Object.values(f.mappings).flat() },
            })),
          },
        },
        results: failed.map((f) => ({
          ruleId: f.check_id,
          level: 'warning',
          message: { text: `${f.title}: ${f.rationale}` },
          locations: f.evidence
            .filter(/** @type {(ev: Evidence) => ev is SnippetEvidence} */ ((ev) => ev.kind === 'snippet' && ev.source === 'repo'))
            .map((ev) => ({
              physicalLocation: {
                artifactLocation: { uri: `${prefix}${ev.path}` },
                region: { startLine: ev.start_line, endLine: ev.end_line },
              },
            })),
        })),
      },
    ],
  };
}

/**
 * @param {Report} report
 * @param {string} runDir
 * @param {{ oscal?: boolean, sdr?: boolean, sdrOverviewUri?: string }} [options]
 * @returns {string[]} the names of the files written
 */
function writeReports(report, runDir, options = {}) {
  // Rendered first: it throws when the run has no FedRAMP 20x results, before any file is written.
  const sdr = options.sdr ? renderSdr(report, { overviewUri: options.sdrOverviewUri }) : null;
  fs.writeFileSync(path.join(runDir, 'REPORT.md'), renderMarkdown(report));
  fs.writeFileSync(path.join(runDir, 'SUMMARY.md'), renderSummary(report));
  fs.writeFileSync(path.join(runDir, 'coverage.csv'), renderCsv(report));
  util.writeJson(path.join(runDir, 'results.sarif'), renderSarif(report));
  const written = ['REPORT.md', 'SUMMARY.md', 'coverage.csv', 'results.sarif'];
  if (options.oscal) {
    util.writeJson(path.join(runDir, OSCAL_FILE), renderOscal(report));
    written.push(OSCAL_FILE);
  }
  if (sdr) {
    util.writeJson(path.join(runDir, SDR_FILE), sdr);
    written.push(SDR_FILE);
  }
  return written;
}

/** The options report.cjs and merge.cjs share. */
const REPORT_OPTIONS = /** @type {const} */ ({ oscal: 'boolean', sdr: 'boolean', 'sdr-overview-uri': 'string' });

/**
 * @param {Record<string, string | true | undefined>} args
 * @returns {{ oscal: boolean, sdr: boolean, sdrOverviewUri?: string }}
 */
function reportOptions(args) {
  const uri = args['sdr-overview-uri'];
  if (uri !== undefined && args.sdr !== true) throw new Error('--sdr-overview-uri is used only with --sdr');
  if (typeof uri === 'string' && !/^https?:\/\/\S+$/.test(uri)) throw new Error('--sdr-overview-uri must be an http or https URI');
  return { oscal: args.oscal === true, sdr: args.sdr === true, sdrOverviewUri: typeof uri === 'string' ? uri : undefined };
}

if (require.main === module) {
  try {
    const args = util.parseArgs(process.argv.slice(2), { run: 'string', ...REPORT_OPTIONS });
    if (!args.run) util.fail('--run <run-dir> is required');
    // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
    const runDir = path.resolve(/** @type {string} */ (args.run));
    // Not validated here: report.cjs renders a findings.json that merge.cjs wrote.
    const written = writeReports(/** @type {Report} */ (util.readJson(path.join(runDir, 'findings.json'))), runDir, reportOptions(args));
    process.stdout.write(`${written.map((f) => path.join(runDir, f)).join('\n')}\n`);
  } catch (err) {
    util.fail(/** @type {Error} */ (err).message);
  }
}

module.exports = { writeReports, reportOptions, REPORT_OPTIONS, renderMarkdown, renderSummary, renderCsv, renderSarif };
