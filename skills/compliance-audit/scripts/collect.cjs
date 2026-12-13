#!/usr/bin/env node
'use strict';
// collect: run the deterministic collectors of every applicable check and
// write one packet per reviewer. A packet is everything a reviewer starts
// from: the check definitions and the evidence candidates.
//
//   node collect.cjs --run <run-dir>

const path = require('node:path');
const { execFileSync } = require('node:child_process');
const util = require('./lib/util.cjs');
const { loadRun } = require('./lib/run.cjs');
const { COLLECTED_PREFIX } = require('./lib/evidence.cjs');

/** @typedef {import('./lib/types').Candidate} Candidate */
/** @typedef {import('./lib/types').Check} Check */
/** @typedef {import('./lib/types').CollectorCache} CollectorCache */
/** @typedef {import('./lib/types').CollectorsUsed} CollectorsUsed */
/** @typedef {import('./lib/types').FilesCandidate} FilesCandidate */
/** @typedef {import('./lib/types').FilesCollector} FilesCollector */
/** @typedef {import('./lib/types').GhResult} GhResult */
/** @typedef {import('./lib/types').GithubApiCandidate} GithubApiCandidate */
/** @typedef {import('./lib/types').GrepCandidate} GrepCandidate */
/** @typedef {import('./lib/types').GrepCollector} GrepCollector */
/** @typedef {import('./lib/types').Run} Run */
/** @typedef {import('./lib/types').TreeContext} TreeContext */

const DEFAULT_MAX = 100;
const MAX_TEXT = 300;

/**
 * @param {FilesCollector} collector
 * @param {TreeContext} ctx
 * @returns {FilesCandidate}
 */
function collectFiles(collector, ctx) {
  const matches = util.matchGlobs(ctx.files, collector.globs);
  const max = collector.max || 200;
  return { type: 'files', globs: collector.globs, matches: matches.slice(0, max), truncated: matches.length > max };
}

/**
 * @param {GrepCollector} collector
 * @param {TreeContext} ctx
 * @returns {GrepCandidate}
 */
function collectGrep(collector, ctx) {
  const re = new RegExp(collector.regex, collector.flags || '');
  const max = collector.max || DEFAULT_MAX;
  const files = util.matchGlobs(ctx.files, collector.globs);
  /** @type {GrepCandidate['matches']} */
  const matches = [];
  let truncated = false;
  outer: for (const rel of files) {
    const lines = util.readTextLines(path.join(ctx.repo, rel));
    if (!lines) continue;
    for (let i = 0; i < lines.length; i += 1) {
      if (lines[i].length > 2000 || !re.test(lines[i])) continue;
      if (matches.length >= max) {
        truncated = true;
        break outer;
      }
      matches.push({ path: rel, line: i + 1, text: lines[i].trim().slice(0, MAX_TEXT) });
    }
  }
  return { type: 'grep', regex: collector.regex, globs: collector.globs, files_searched: files.length, matches, truncated };
}

/**
 * @param {string[]} args
 * @returns {string}
 */
function gh(args) {
  return execFileSync('gh', ['api', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 30000 });
}

/**
 * @param {string} endpoint
 * @returns {GhResult}
 */
function ghJson(endpoint) {
  try {
    return { ok: true, body: JSON.parse(gh([endpoint])) };
  } catch (caught) {
    // What execFileSync throws: an Error with the child's output attached.
    const err = /** @type {NodeJS.ErrnoException & { stderr?: string, stdout?: string }} */ (caught);
    const text = `${err.stderr || ''}${err.stdout || ''}${err.code === 'ENOENT' ? 'gh is not installed' : ''}`.trim();
    const status = /HTTP (\d{3})/.exec(text);
    return { ok: false, status: status ? Number(status[1]) : null, message: text.split('\n')[0].slice(0, 200) || err.message };
  }
}

// Fetches the branch protection and the active rules of the default branch
// once per run and stores them as a file the reviewers can cite.
/**
 * @param {Run} run
 * @param {CollectorCache} cache
 * @returns {GithubApiCandidate}
 */
function collectBranchProtection(run, cache) {
  if (cache.branch_protection) return cache.branch_protection;
  const { plan, runDir } = run;
  /** @type {GithubApiCandidate} */
  let result;
  if (!plan.github.requested) {
    result = { type: 'github_api', available: false, reason: 'The GitHub API collector was not requested for this run (plan.cjs --github).' };
  } else {
    const slug = plan.github.repo;
    const repo = ghJson(`repos/${slug}`);
    if (!repo.ok) {
      result = { type: 'github_api', available: false, reason: `The GitHub API could not be read for ${slug}: ${repo.message}` };
    } else {
      const branch = /** @type {{ default_branch: string }} */ (repo.body).default_branch;
      const protection = ghJson(`repos/${slug}/branches/${encodeURIComponent(branch)}/protection`);
      const rules = ghJson(`repos/${slug}/rules/branches/${encodeURIComponent(branch)}`);
      const doc = {
        repository: slug,
        default_branch: branch,
        fetched_at: new Date().toISOString(),
        // 404 from the protection endpoint means "not protected" only for a
        // caller with admin read access; otherwise it is simply unreadable.
        classic_branch_protection: protection.ok
          ? { readable: true, settings: protection.body }
          : { readable: false, http_status: protection.status, message: protection.message },
        rulesets: rules.ok ? { readable: true, active_rules: rules.body } : { readable: false, http_status: rules.status, message: rules.message },
      };
      const rel = 'github/branch_protection.json';
      util.writeJson(path.join(runDir, 'collected', rel), doc);
      result = {
        type: 'github_api',
        available: true,
        cite_as: `${COLLECTED_PREFIX}${rel}`,
        file: path.join(runDir, 'collected', rel),
        note: 'Cite lines of this file as snippet evidence, using the cite_as path.',
      };
    }
  }
  cache.branch_protection = result;
  return result;
}

function main() {
  const args = util.parseArgs(process.argv.slice(2), { run: 'string' });
  if (!args.run) util.fail('--run <run-dir> is required');
  // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
  const runDir = path.resolve(/** @type {string} */ (args.run));
  const run = loadRun(runDir);
  /** @type {CollectorCache} */
  const cache = {};
  const collectorsUsed = { github_api: false };

  for (const group of run.plan.groups) {
    const packet = {
      group: group.id,
      repo_path: run.plan.repo.path,
      output_path: path.join(runDir, 'reviews', `${group.id}.json`),
      stack: run.plan.stack,
      checks: group.checks.map((id) => {
        // Not checked here: a plan that names a check the catalog no longer has
        // fails below with a TypeError (merge.cjs reports it by name).
        const check = /** @type {Check} */ (run.checks.get(id));
        if (!check) throw new Error(`check ${id} is in the plan but not in the catalog: the catalog changed after plan.cjs ran`);
        /** @type {Record<string, Candidate>} */
        const candidates = {};
        for (const collector of check.collectors || []) {
          if (collector.type === 'files') candidates[collector.id] = collectFiles(collector, run.ctx);
          else if (collector.type === 'grep') candidates[collector.id] = collectGrep(collector, run.ctx);
          else if (collector.type === 'github_api' && collector.name === 'branch_protection') {
            candidates[collector.id] = collectBranchProtection(run, cache);
            if (candidates[collector.id].available) collectorsUsed.github_api = true;
          } else throw new Error(`${id}: unknown collector ${JSON.stringify(collector)}`);
        }
        return {
          id: check.id,
          title: check.title,
          provable_from: check.provable_from,
          signals: check.signals,
          pass_criteria: check.pass_criteria,
          fail_criteria: check.fail_criteria,
          inconclusive_when: check.inconclusive_when,
          candidates,
        };
      }),
    };
    util.writeJson(path.join(runDir, 'packets', `${group.id}.json`), packet);
  }

  const github = cache.branch_protection;
  util.writeJson(path.join(runDir, 'collected', 'collectors.json'), {
    built_in: ['files', 'grep'],
    github_api: {
      requested: run.plan.github.requested,
      used: collectorsUsed.github_api,
      reason: github && !github.available ? github.reason : null,
    },
    // External scanners are not wired in yet; recorded so the report can say so.
    external_scanners: [],
  });

  const out = [
    `wrote ${run.plan.groups.length} reviewer packet(s) to ${path.join(runDir, 'packets')}`,
    ...run.plan.groups.map((g) => `  ${g.id}: ${g.checks.join(', ')}`),
    `github api: ${collectorsUsed.github_api ? 'collected' : github ? github.reason : 'not needed by the selected checks'}`,
    '',
    'next: start one reviewer agent per packet (see FULL-AUDIT.md, step 3), then',
    `      node ${path.join(__dirname, 'verify-plan.cjs')} --run ${runDir}`,
  ];
  process.stdout.write(`${out.join('\n')}\n`);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    util.fail(/** @type {Error} */ (err).message);
  }
}
