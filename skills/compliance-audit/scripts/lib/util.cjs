'use strict';
// Shared helpers. No dependencies: Node 18+ built-ins only.

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const SKILL_DIR = path.resolve(__dirname, '..', '..');
const SKILL_VERSION = '0.1.0';
const MAX_FILE_BYTES = 1024 * 1024;
const WALK_SKIP = new Set(['.git', 'node_modules', 'vendor', '.venv', 'venv', 'dist', 'build', '.terraform', '__pycache__']);

function sha256(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function parseArgs(argv, spec) {
  // spec: { name: 'string' | 'boolean' }
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) throw new Error(`unexpected argument: ${arg}`);
    const [name, inline] = arg.slice(2).split(/=(.*)/s);
    const kind = spec[name];
    if (!kind) throw new Error(`unknown option: --${name}`);
    if (kind === 'boolean') {
      out[name] = true;
    } else {
      const value = inline !== undefined ? inline : argv[(i += 1)];
      if (value === undefined) throw new Error(`--${name} needs a value`);
      out[name] = value;
    }
  }
  return out;
}

function fail(message) {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

// --- globs -----------------------------------------------------------------

// Supports **, *, ?, and {a,b}. Paths always use forward slashes.
function globToRegExp(glob) {
  let re = '';
  let i = 0;
  let depth = 0;
  while (i < glob.length) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') {
        if (glob[i + 2] === '/') {
          re += '(?:.*/)?';
          i += 3;
        } else {
          re += '.*';
          i += 2;
        }
        continue;
      }
      re += '[^/]*';
    } else if (c === '?') {
      re += '[^/]';
    } else if (c === '{') {
      depth += 1;
      re += '(?:';
    } else if (c === '}' && depth > 0) {
      depth -= 1;
      re += ')';
    } else if (c === ',' && depth > 0) {
      re += '|';
    } else {
      re += c.replace(/[.+^$()|[\]\\]/g, '\\$&');
    }
    i += 1;
  }
  return new RegExp(`^${re}$`);
}

function matchGlobs(files, globs) {
  const res = globs.map(globToRegExp);
  return files.filter((f) => res.some((r) => r.test(f)));
}

// --- repository access -----------------------------------------------------

function git(repo, args) {
  return execFileSync('git', ['-C', repo, ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
    maxBuffer: 256 * 1024 * 1024,
  });
}

function gitInfo(repo) {
  const info = { commit: null, dirty: null, remote: null, is_git: false, prefix: '' };
  try {
    info.commit = git(repo, ['rev-parse', 'HEAD']).trim();
    info.is_git = true;
    info.prefix = git(repo, ['rev-parse', '--show-prefix']).trim();
    info.dirty = git(repo, ['status', '--porcelain', '--', '.']).trim().length > 0;
  } catch {
    return info;
  }
  try {
    const url = git(repo, ['config', '--get', 'remote.origin.url']).trim();
    const m = url.match(/github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?$/);
    if (m) info.remote = { host: 'github.com', owner: m[1], name: m[2] };
  } catch {
    // no remote: evidence links stay local paths
  }
  return info;
}

function walk(root, rel, out) {
  for (const entry of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
    if (entry.isSymbolicLink()) continue;
    const childRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!WALK_SKIP.has(entry.name)) walk(root, childRel, out);
    } else if (entry.isFile()) {
      out.push(childRel);
    }
  }
}

// Every file the audit may read or cite: tracked and untracked-but-not-ignored
// files when the target is a git checkout, a directory walk otherwise.
function listFiles(repo) {
  let files;
  try {
    files = git(repo, ['ls-files', '-co', '--exclude-standard', '-z'])
      .split('\0')
      .filter(Boolean);
  } catch {
    files = [];
    walk(repo, '', files);
  }
  return files
    .filter((f) => {
      try {
        return fs.statSync(path.join(repo, f)).isFile();
      } catch {
        return false;
      }
    })
    .sort();
}

// Resolves a cited path to a real file under `root`, or throws.
function resolveInside(root, rel) {
  if (typeof rel !== 'string' || rel.length === 0) throw new Error('path is empty');
  if (path.isAbsolute(rel) || rel.split(/[\\/]/).includes('..')) {
    throw new Error(`path must be relative to the repository: ${rel}`);
  }
  const realRoot = fs.realpathSync(root);
  let real;
  try {
    real = fs.realpathSync(path.join(realRoot, rel));
  } catch {
    throw new Error(`file does not exist: ${rel}`);
  }
  if (real !== realRoot && !real.startsWith(realRoot + path.sep)) {
    throw new Error(`path leaves the repository: ${rel}`);
  }
  if (!fs.statSync(real).isFile()) throw new Error(`not a file: ${rel}`);
  return real;
}

function readTextLines(file) {
  const stat = fs.statSync(file);
  if (stat.size > MAX_FILE_BYTES) return null;
  const buf = fs.readFileSync(file);
  if (buf.includes(0)) return null; // binary
  return buf.toString('utf8').replace(/\r\n/g, '\n').split('\n');
}

// --- catalog ---------------------------------------------------------------

function loadChecks(skillDir = SKILL_DIR) {
  const dir = path.join(skillDir, 'checks');
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => readJson(path.join(dir, f)));
}

function loadFramework(id, skillDir = SKILL_DIR) {
  return readJson(path.join(skillDir, 'frameworks', `${id}.json`));
}

const FRAMEWORK_IDS = ['soc2', 'iso27001_2022'];

module.exports = {
  SKILL_DIR,
  SKILL_VERSION,
  FRAMEWORK_IDS,
  sha256,
  readJson,
  writeJson,
  parseArgs,
  fail,
  globToRegExp,
  matchGlobs,
  gitInfo,
  listFiles,
  resolveInside,
  readTextLines,
  loadChecks,
  loadFramework,
};
