'use strict';
// Checks on the repository around the skill: one version number everywhere, the files a public
// repository is expected to have, and workflows that pin their actions. These only run in the
// source repository; an installed copy of the skill has no such files and the tests are skipped.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const util = require('./lib/util.cjs');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const inSourceRepo = fs.existsSync(path.join(ROOT, 'CITATION.cff'));
const read = (/** @type {string} */ rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const json = (/** @type {string} */ rel) => /** @type {any} */ (JSON.parse(read(rel)));

test('one version number everywhere', { skip: !inSourceRepo }, () => {
  const version = util.SKILL_VERSION;
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.strictEqual(json('package.json').version, version, 'package.json');
  assert.strictEqual(json('package-lock.json').version, version, 'package-lock.json');
  assert.strictEqual(json('.claude-plugin/plugin.json').version, version, 'plugin.json');
  const marketplace = json('.claude-plugin/marketplace.json');
  assert.strictEqual(marketplace.plugins.length, 1);
  assert.strictEqual(marketplace.plugins[0].version, version, 'marketplace.json');
  assert.strictEqual(marketplace.plugins[0].name, json('.claude-plugin/plugin.json').name);

  const citation = read('CITATION.cff');
  assert.strictEqual((citation.match(/^version: "(.+)"$/m) || [])[1], version, 'CITATION.cff version');
  const released = (citation.match(/^date-released: "(\d{4}-\d{2}-\d{2})"$/m) || [])[1];
  assert.ok(released, 'CITATION.cff date-released');

  const changelog = read('CHANGELOG.md');
  assert.match(changelog, /^## Unreleased$/m);
  const first = changelog.match(/^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})$/m);
  assert.ok(first, 'CHANGELOG.md has a released section');
  assert.strictEqual(first[1], version, 'the newest CHANGELOG.md section');
  assert.strictEqual(first[2], released, 'CHANGELOG.md and CITATION.cff give the same release date');
});

test('the citation files describe this repository', { skip: !inSourceRepo }, () => {
  const citation = read('CITATION.cff');
  for (const key of ['cff-version', 'message', 'title', 'authors', 'license', 'repository-code']) {
    assert.match(citation, new RegExp(`^${key}:`, 'm'), `CITATION.cff ${key}`);
  }
  const repo = json('package.json').name;
  assert.ok(citation.includes(`github.com/noru-tech/${repo}`));
  const zenodo = json('.zenodo.json');
  assert.strictEqual(zenodo.upload_type, 'software');
  assert.strictEqual(zenodo.license, json('package.json').license);
  assert.strictEqual(zenodo.title, (citation.match(/^title: "(.+)"$/m) || [])[1], 'one title in both files');
  assert.ok(zenodo.related_identifiers[0].identifier.endsWith(`/noru-tech/${repo}`));
});

test('the files a public repository needs are present', { skip: !inSourceRepo }, () => {
  for (const rel of [
    'LICENSE', 'README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md',
    'KNOWN-LIMITATIONS.md', 'llms.txt', '.editorconfig',
    '.github/CODEOWNERS', '.github/dependabot.yml', '.github/PULL_REQUEST_TEMPLATE.md',
    '.github/ISSUE_TEMPLATE/config.yml', '.github/ISSUE_TEMPLATE/bug_report.yml',
  ]) {
    assert.ok(fs.statSync(path.join(ROOT, rel)).size > 0, rel);
  }
});

test('the skill has no dependencies', { skip: !inSourceRepo }, () => {
  const pkg = json('package.json');
  assert.strictEqual(pkg.dependencies, undefined);
  assert.strictEqual(pkg.private, true, 'the package is not published to npm');
});

test('workflows pin every action to a commit and start read-only', { skip: !inSourceRepo }, () => {
  const dir = path.join(ROOT, '.github', 'workflows');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.yml'));
  assert.ok(files.includes('ci.yml'));
  for (const file of files) {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    assert.match(text, /^permissions:\n  contents: read$/m, `${file}: top-level permissions`);
    const uses = text.split('\n').filter((line) => /^\s*(- )?uses:/.test(line));
    assert.ok(uses.length > 0, file);
    for (const line of uses) {
      assert.match(line, /uses: [\w.-]+\/[\w./-]+@[0-9a-f]{40} # v\d/, `${file}: ${line.trim()}`);
    }
  }
});

test('documents link only to files that exist', { skip: !inSourceRepo }, () => {
  for (const rel of ['README.md', 'CONTRIBUTING.md', 'SECURITY.md', 'KNOWN-LIMITATIONS.md', 'bench/README.md', 'docs/framework-sources.md']) {
    const text = read(rel);
    for (const m of text.matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)(#[^)]*)?\)/g)) {
      const target = path.resolve(path.dirname(path.join(ROOT, rel)), m[1]);
      assert.ok(fs.existsSync(target), `${rel} links to ${m[1]}`);
    }
  }
});

test('the README citation matches CITATION.cff', { skip: !inSourceRepo }, () => {
  const readme = read('README.md');
  const citation = read('CITATION.cff');
  const title = (citation.match(/^title: "(.+)"$/m) || [])[1];
  assert.ok(readme.includes(`title   = {${title}}`), 'title');
  assert.ok(readme.includes(`version = {${util.SKILL_VERSION}}`), 'version');
  assert.ok(readme.includes(`date    = {${(citation.match(/^date-released: "(.+)"$/m) || [])[1]}}`), 'date');
  const doi = (citation.match(/^doi: (10\.5281\/zenodo\.\d+)$/m) || [])[1];
  assert.ok(doi, 'CITATION.cff doi');
  assert.ok(citation.includes(`value: ${doi}`), 'CITATION.cff identifiers');
  assert.ok(readme.includes(`doi     = {${doi}}`), 'doi in the BibTeX entry');
  assert.ok(readme.includes(`https://doi.org/${doi}`), 'doi link');
});

test('the result shown in the README is copied from the committed run', { skip: !inSourceRepo }, () => {
  const readme = read('README.md');
  const example = (readme.match(/<!-- example:start -->\n([\s\S]+?)\n<!-- example:end -->/) || [])[1];
  assert.ok(example, 'README.md has an example block');
  const summary = new Set(read('docs/real-run/healthchecks/SUMMARY.md').split('\n'));
  const lines = example.split('\n').map((l) => l.replace(/^> ?/, '').replace(/\]\(docs\/real-run\/healthchecks\/REPORT\.md/g, '](REPORT.md')).filter(Boolean);
  assert.ok(lines.length > 10);
  for (const line of lines) assert.ok(summary.has(line), `not in SUMMARY.md: ${line.slice(0, 80)}`);
});
