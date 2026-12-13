#!/usr/bin/env node
'use strict';
// plan: inventory the repository, detect its stack, select the checks that
// apply, create the run directory, and print the estimate.
//
//   node plan.cjs --repo <dir> [--out <dir>] [--frameworks soc2,iso27001_2022,fedramp_20x]
//                 [--soc2-categories security,availability] [--github owner/name|auto]
//                 [--allow-in-repo]

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const util = require('./lib/util.cjs');
const { frameworkControls } = require('./lib/run.cjs');

/** @typedef {import('./lib/types').Plan} Plan */
/** @typedef {import('./lib/types').PlanGroup} PlanGroup */
/** @typedef {import('./lib/types').PlannedCheck} PlannedCheck */

const WEB_FRAMEWORKS = {
  node: ['express', 'fastify', 'koa', '@hapi/hapi', '@nestjs/core', 'next', 'hono', 'restify'],
  python: ['django', 'fastapi', 'flask', 'starlette', 'aiohttp', 'tornado', 'falcon'],
  go: ['github.com/gin-gonic/gin', 'github.com/labstack/echo', 'github.com/go-chi/chi', 'github.com/gorilla/mux', 'github.com/gofiber/fiber', 'net/http'],
};

/**
 * @param {string} repo
 * @param {string} rel
 * @returns {string}
 */
function readIfSmall(repo, rel) {
  const lines = util.readTextLines(path.join(repo, rel));
  return lines ? lines.join('\n') : '';
}

/**
 * @param {string} repo
 * @param {string[]} files
 * @returns {string[]}
 */
function detectStack(repo, files) {
  /** @type {Set<string>} */
  const tags = new Set();
  const has = (/** @type {string[]} */ globs) => util.matchGlobs(files, globs);
  const pkgs = has(['**/package.json']);
  const py = has(['**/requirements*.txt', '**/pyproject.toml', '**/setup.py', '**/Pipfile']);
  const gomods = has(['**/go.mod']);
  if (pkgs.length) tags.add('node');
  if (py.length) tags.add('python');
  if (gomods.length) tags.add('go');
  if (has(['**/*.tf']).length) tags.add('terraform');
  if (has(['.github/workflows/*.{yml,yaml}']).length) tags.add('github_actions');
  if (has(['.gitlab-ci.yml']).length) tags.add('gitlab_ci');
  if (has(['**/Dockerfile', '**/Dockerfile.*']).length) tags.add('docker');

  for (const rel of pkgs) {
    try {
      const pkg = JSON.parse(readIfSmall(repo, rel) || '{}');
      const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
      if (WEB_FRAMEWORKS.node.some((name) => name in deps)) tags.add('web_service');
    } catch {
      // an unparsable manifest gives no signal
    }
  }
  for (const rel of py) {
    const text = readIfSmall(repo, rel).toLowerCase();
    if (WEB_FRAMEWORKS.python.some((name) => new RegExp(`(^|[^a-z0-9_-])${name}([^a-z0-9_-]|$)`, 'm').test(text))) {
      tags.add('web_service');
    }
  }
  if (gomods.length) {
    const goMod = gomods.map((rel) => readIfSmall(repo, rel)).join('\n');
    const usesNetHttp = util
      .matchGlobs(files, ['**/*.go'])
      .slice(0, 400)
      .some((rel) => /"net\/http"/.test(readIfSmall(repo, rel)));
    if (usesNetHttp || WEB_FRAMEWORKS.go.some((name) => goMod.includes(name))) tags.add('web_service');
  }
  return [...tags].sort();
}

/**
 * @param {string} base
 * @returns {string}
 */
function nextRunDir(base) {
  fs.mkdirSync(base, { recursive: true });
  const taken = fs
    .readdirSync(base)
    .map((name) => /^run-(\d+)$/.exec(name))
    .filter(Boolean)
    // filter(Boolean) dropped the names that did not match.
    .map((m) => Number(/** @type {RegExpExecArray} */ (m)[1]));
  const n = (taken.length ? Math.max(...taken) : 0) + 1;
  const dir = path.join(base, `run-${n}`);
  fs.mkdirSync(dir);
  return dir;
}

function main() {
  const args = util.parseArgs(process.argv.slice(2), {
    repo: 'string',
    out: 'string',
    frameworks: 'string',
    'soc2-categories': 'string',
    github: 'string',
    'allow-in-repo': 'boolean',
  });
  if (!args.repo) util.fail('--repo <dir> is required');
  // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
  const repo = fs.realpathSync(path.resolve(/** @type {string} */ (args.repo)));
  const name = path.basename(repo);
  const base = path.resolve(args.out || path.join(os.homedir(), 'compliance-audit', name));
  if (!args['allow-in-repo'] && (base === repo || base.startsWith(repo + path.sep))) {
    util.fail('the output directory is inside the audited repository; choose another --out or pass --allow-in-repo');
  }

  const frameworks = (args.frameworks || util.DEFAULT_FRAMEWORK_IDS.join(',')).split(',').map((s) => s.trim());
  for (const id of frameworks) {
    if (!util.FRAMEWORK_IDS.includes(id)) util.fail(`unknown framework "${id}"; known: ${util.FRAMEWORK_IDS.join(', ')}`);
  }
  /** @type {Plan['categories']} */
  const categories = {};
  for (const id of frameworks) {
    const fw = util.loadFramework(id);
    const wanted = id === 'soc2' && args['soc2-categories'] ? args['soc2-categories'].split(',').map((s) => s.trim()) : null;
    if (wanted) {
      const known = fw.categories.map((c) => c.id);
      for (const c of wanted) if (!known.includes(c)) util.fail(`unknown SOC 2 category "${c}"; known: ${known.join(', ')}`);
      if (!wanted.includes('security')) wanted.unshift('security');
    }
    categories[id] = wanted || fw.categories.filter((c) => c.default).map((c) => c.id);
  }

  const info = util.gitInfo(repo);
  const files = util.listFiles(repo);
  const stack = detectStack(repo, files);

  /** @type {Plan['github']} */
  let github = { requested: false, repo: null };
  if (args.github) {
    const slug = args.github === 'auto' ? info.remote && `${info.remote.owner}/${info.remote.name}` : args.github;
    if (!slug || !/^[\w.-]+\/[\w.-]+$/.test(slug)) util.fail('--github needs owner/name, or "auto" with a github.com origin remote');
    // util.fail exits, but TypeScript does not narrow after a call made through `util.`.
    github = { requested: true, repo: /** @type {string} */ (slug) };
  }

  const checks = util.loadChecks().map((check) => {
    const needs = check.applies_when && check.applies_when.any;
    const applicable = !needs || needs.some((tag) => stack.includes(tag));
    // The reason is null exactly when the check applies, which is what PlannedCheck says.
    return /** @type {PlannedCheck} */ ({
      id: check.id,
      domain: check.domain,
      applicable,
      reason: applicable ? null : check.when_not_applicable || 'The check does not apply to the detected stack.',
    });
  });
  // One reviewer per domain: checks of one domain read the same files.
  /** @type {PlanGroup[]} */
  const groups = [];
  for (const check of checks.filter((c) => c.applicable)) {
    let group = groups.find((g) => g.id === check.domain);
    if (!group) groups.push((group = { id: check.domain, checks: [] }));
    group.checks.push(check.id);
  }
  const applicable = checks.filter((c) => c.applicable).length;

  const runDir = nextRunDir(base);
  /** @type {Plan} */
  const plan = {
    schema_version: '0.1',
    skill_version: util.SKILL_VERSION,
    run_id: path.basename(runDir),
    created_at: new Date().toISOString(),
    repo: { path: repo, name, commit: info.commit, dirty: info.dirty, is_git: info.is_git, git_prefix: info.prefix, remote: info.remote },
    frameworks,
    categories,
    stack,
    file_count: files.length,
    github,
    checks,
    groups,
    estimate: { reviewer_agents: groups.length, verifier_agents_max: applicable },
  };
  util.writeJson(path.join(runDir, 'plan.json'), plan);

  const lines = [
    `run directory: ${runDir}`,
    `repository:    ${repo}${info.commit ? ` @ ${info.commit.slice(0, 12)}${info.dirty ? ' (uncommitted changes)' : ''}` : ' (not a git checkout)'}`,
    `files:         ${files.length}`,
    `stack:         ${stack.join(', ') || 'nothing recognised'}`,
    `frameworks:    ${frameworks
      .map((id) => `${id} (${frameworkControls(util.loadFramework(id), categories[id]).length} controls in scope)`)
      .join(', ')}`,
    `checks:        ${applicable} of ${checks.length} apply`,
    ...checks.filter((c) => !c.applicable).map((c) => `  skipped ${c.id}: ${c.reason}`),
    `github api:    ${github.requested ? `will query ${github.repo} with gh` : 'not requested; checks that need repository settings may end inconclusive'}`,
    '',
    'estimate:',
    `  ${groups.length} reviewer agent(s), one per check domain`,
    `  up to ${applicable} verifier agent(s), one per verified or failed verdict`,
    '  each agent reads a few files; expect a few minutes per agent. Measured cost: see "Cost" in bench/README.md.',
    '',
    `next: node ${path.join(__dirname, 'collect.cjs')} --run ${runDir}`,
  ];
  process.stdout.write(`${lines.join('\n')}\n`);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    util.fail(/** @type {Error} */ (err).message);
  }
}

module.exports = { detectStack };
