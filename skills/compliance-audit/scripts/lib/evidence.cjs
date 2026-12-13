'use strict';
// Evidence validation: the one place that decides whether a citation is real.
//
// Two kinds of evidence exist.
//   snippet: { kind, path, start_line, end_line, snippet }
//     The quoted text must be what the working tree holds at those lines.
//     A path that starts with "@collected/" cites a file the collectors
//     wrote into the run directory (for example a GitHub API response).
//   absence: { kind, globs, regex? }
//     Claims that no file matches the globs, or, with a regex, that no line
//     in the matching files matches it. The script runs the search itself.

const path = require('node:path');
const { sha256, resolveInside, readTextLines, matchGlobs } = require('./util.cjs');

const COLLECTED_PREFIX = '@collected/';
const MAX_SNIPPET_LINES = 80;
const MAX_REGEX_LENGTH = 300;
const MAX_LINE_LENGTH = 2000;
const MIN_RELOCATE_CHARS = 12;

function normalize(text) {
  const lines = String(text)
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim().replace(/\s+/g, ' '));
  while (lines.length && lines[0] === '') lines.shift();
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines.join('\n');
}

function locate(fileLines, wanted) {
  // Returns every 1-based start line where `wanted` (normalized) occurs.
  const want = wanted.split('\n');
  const norm = fileLines.map((l) => l.trim().replace(/\s+/g, ' '));
  const hits = [];
  for (let i = 0; i + want.length <= norm.length; i += 1) {
    let ok = true;
    for (let j = 0; j < want.length; j += 1) {
      if (norm[i + j] !== want[j]) {
        ok = false;
        break;
      }
    }
    if (ok) hits.push(i + 1);
  }
  return hits;
}

function validateSnippet(item, ctx) {
  const { path: rel, start_line: start, end_line: end, snippet } = item;
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start) {
    return { ok: false, error: 'start_line and end_line must be integers with 1 <= start_line <= end_line' };
  }
  if (end - start + 1 > MAX_SNIPPET_LINES) {
    return { ok: false, error: `a snippet may span at most ${MAX_SNIPPET_LINES} lines` };
  }
  if (typeof snippet !== 'string' || normalize(snippet) === '') {
    return { ok: false, error: 'snippet text is missing' };
  }

  let file;
  let source = 'repo';
  try {
    if (typeof rel === 'string' && rel.startsWith(COLLECTED_PREFIX)) {
      source = 'collected';
      file = resolveInside(path.join(ctx.runDir, 'collected'), rel.slice(COLLECTED_PREFIX.length));
    } else {
      file = resolveInside(ctx.repo, rel);
    }
  } catch (err) {
    return { ok: false, error: err.message };
  }
  const lines = readTextLines(file);
  if (!lines) return { ok: false, error: `not a readable text file: ${rel}` };

  const wanted = normalize(snippet);
  let from = start;
  let relocated = false;
  const atCited = end <= lines.length ? normalize(lines.slice(start - 1, end).join('\n')) : null;
  if (atCited !== wanted) {
    // The quote is not at the cited lines. Accept it only when the same text
    // occurs exactly once elsewhere in the file, and record the correction.
    const hits = wanted.length >= MIN_RELOCATE_CHARS ? locate(lines, wanted) : [];
    if (hits.length !== 1) {
      return {
        ok: false,
        error:
          hits.length === 0
            ? `quoted snippet does not occur in ${rel}`
            : `quoted snippet is not at lines ${start}-${end} of ${rel} and occurs ${hits.length} times`,
      };
    }
    [from] = hits;
    relocated = true;
  }
  const count = wanted.split('\n').length;
  const to = relocated ? from + count - 1 : end;
  const text = lines.slice(from - 1, to).join('\n');
  return {
    ok: true,
    evidence: {
      kind: 'snippet',
      source,
      path: rel,
      start_line: from,
      end_line: to,
      snippet: text,
      snippet_sha256: sha256(text),
      commit: source === 'repo' ? ctx.commit : null,
      ...(relocated ? { relocated_from: { start_line: start, end_line: end } } : {}),
    },
  };
}

function validateAbsence(item, ctx) {
  const { globs, regex } = item;
  if (!Array.isArray(globs) || globs.length === 0 || globs.some((g) => typeof g !== 'string' || !g)) {
    return { ok: false, error: 'absence evidence needs a non-empty "globs" array' };
  }
  const files = matchGlobs(ctx.files, globs);
  if (regex === undefined || regex === null) {
    if (files.length > 0) {
      return { ok: false, error: `absence claim is false: ${files.length} file(s) match, for example ${files[0]}` };
    }
    return { ok: true, evidence: { kind: 'absence', globs, regex: null, files_searched: ctx.files.length } };
  }
  if (typeof regex !== 'string' || regex.length > MAX_REGEX_LENGTH) {
    return { ok: false, error: `regex must be a string of at most ${MAX_REGEX_LENGTH} characters` };
  }
  let re;
  try {
    re = new RegExp(regex, 'i');
  } catch (err) {
    return { ok: false, error: `invalid regex: ${err.message}` };
  }
  for (const f of files) {
    const lines = readTextLines(path.join(ctx.repo, f));
    if (!lines) continue;
    for (let i = 0; i < lines.length; i += 1) {
      if (lines[i].length <= MAX_LINE_LENGTH && re.test(lines[i])) {
        return { ok: false, error: `absence claim is false: ${f}:${i + 1} matches /${regex}/` };
      }
    }
  }
  return { ok: true, evidence: { kind: 'absence', globs, regex, files_searched: files.length } };
}

function validateEvidence(item, ctx) {
  if (!item || typeof item !== 'object') return { ok: false, error: 'evidence item must be an object' };
  if (item.kind === 'snippet') return validateSnippet(item, ctx);
  if (item.kind === 'absence') return validateAbsence(item, ctx);
  return { ok: false, error: `unknown evidence kind: ${JSON.stringify(item.kind)}` };
}

// Validates a list; returns { evidence: [...valid], errors: [...] }.
function validateEvidenceList(items, ctx) {
  const evidence = [];
  const errors = [];
  if (!Array.isArray(items)) return { evidence, errors: ['"evidence" must be an array'] };
  items.forEach((item, index) => {
    const res = validateEvidence(item, ctx);
    if (res.ok) evidence.push(res.evidence);
    else errors.push(`evidence[${index}]: ${res.error}`);
  });
  return { evidence, errors };
}

// Re-checks stored evidence (from findings.json) against a tree by hash.
function recheckStored(ev, ctx) {
  if (ev.kind === 'absence') {
    const res = validateAbsence(ev, ctx);
    return res.ok ? null : res.error;
  }
  let file;
  try {
    file =
      ev.source === 'collected'
        ? resolveInside(path.join(ctx.runDir, 'collected'), ev.path.slice(COLLECTED_PREFIX.length))
        : resolveInside(ctx.repo, ev.path);
  } catch (err) {
    return err.message;
  }
  const lines = readTextLines(file);
  if (!lines) return `not a readable text file: ${ev.path}`;
  const text = lines.slice(ev.start_line - 1, ev.end_line).join('\n');
  if (sha256(text) !== ev.snippet_sha256) {
    return `${ev.path}:${ev.start_line}-${ev.end_line} no longer matches the recorded hash`;
  }
  if (ev.snippet !== undefined && sha256(ev.snippet) !== ev.snippet_sha256) {
    return `${ev.path}:${ev.start_line}-${ev.end_line} stored snippet does not match its own hash`;
  }
  return null;
}

module.exports = { COLLECTED_PREFIX, normalize, validateEvidence, validateEvidenceList, recheckStored };
