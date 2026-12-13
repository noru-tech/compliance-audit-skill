# Contributing to compliance-audit

Thanks for improving this skill. The most useful contributions are a correction to a control
mapping, a check that proves something from code that no check proves yet, and a benchmark
fixture that shows where the skill is wrong.

## Everything here is public

This repository is world-readable, and so is every pull request against it. Do not commit a
credential, a customer or employee name, or a report produced from a real organization's
repository. Reproduce a problem against `bench/fixtures/` or a synthetic repository.

## Ground rules

- **No dependencies.** The scripts use Node.js built-ins only and run on Node 18 or later.
  TypeScript is a development dependency that checks the JSDoc types; nothing needs it at run
  time. CI runs the tests with no install step.
- **No control text.** ISO/IEC 27001 and the AICPA Trust Services Criteria are copyrighted. Refer
  to a control by its identifier and describe it in your own words. Never paste text from a
  standard into a file, a comment, an issue or a pull request.
- **No audit claims.** No wording that suggests an audit opinion, an attestation or a
  certification. No scores and no grades. The skill never asks a user to attest to anything: what
  the code does not show is `inconclusive` or `outside_repo`.
- **No Noru dependency.** No account, API key or telemetry. The link in the README is the only
  Noru surface.
- **Read-only on the audited repository.** A script writes only to the output directory.
- **Scripts own the process.** An agent reads and judges; a script decides what counts. A new rule
  about what a verdict needs belongs in `verify-plan.cjs` or `merge.cjs`, with a test, not in a
  prompt.
- **Every claim gets a test.** If you state a guarantee in a README or a pull request, add the
  check that asserts it.
- Update `CHANGELOG.md` under `## Unreleased` for user-visible changes.

## Layout

```text
skills/compliance-audit/             the skill: what a user installs
  SKILL.md, FULL-AUDIT.md            entry point and the full-audit procedure
  REVIEW.md, VERIFY.md               instructions for the reviewer and verifier agents
  checks/                            one JSON file per check
  frameworks/                        control lists, mappings' targets and outside-repo lists
  scripts/                           the pipeline and its tests
bench/                               fixtures, expected verdicts, scoring script, results
docs/                                framework sources, the sample run
```

## Changing a check or a mapping

A check is one file in `skills/compliance-audit/checks/`. It names what to look for, the pass and
fail criteria, and the controls it maps to, with the basis for each mapping.

- Map a check to a control only when passing the check is evidence for that control. When in
  doubt, leave it out: a missing mapping is reported as "no check yet", a wrong one misleads.
- Say in `mapping_basis` what the mapping rests on. Set `mappings_confirmed` for a framework to
  `true` only when a person has compared the mapping with the primary source, and say which
  source in the pull request. [docs/framework-sources.md](./docs/framework-sources.md) lists them.
- `catalog.test.cjs` checks that every identifier exists in its framework file and that the
  checks table in the README matches the catalog.

## Changing the benchmark

- A fixture's expected verdicts live in `bench/ground-truth/`, outside the fixture, so that an
  agent auditing the fixture cannot read them.
- Commit a new fixture and its expected verdicts before the first run against it.
- Never change an expected verdict quietly. Add a line to `revisions` in the ground-truth file
  that says what changed and why, and say in `bench/README.md` which runs came before it.
- Publish what the runs returned, including a target that is missed.

## Verification

Before opening a pull request:

```bash
npm test                       # the pipeline, the catalog and the repository checks
npm ci && npm run typecheck    # JSDoc types
git diff --check
```

## Releasing

1. **Bump.** Open a `chore: release X.Y.Z` pull request that moves the version everywhere at once:
   `package.json` and `package-lock.json`, `SKILL_VERSION` in
   `skills/compliance-audit/scripts/lib/util.cjs`, both files in `.claude-plugin/`, `version` and
   `date-released` in `CITATION.cff`, the BibTeX entry in the README, and a `## X.Y.Z — YYYY-MM-DD` section in `CHANGELOG.md`.
   `repo.test.cjs` fails while any of them disagrees.
2. **Tag.** After the merge, tag that commit and create the GitHub release:

   ```bash
   git tag vX.Y.Z <merge-commit> && git push origin vX.Y.Z
   gh release create vX.Y.Z --title vX.Y.Z --notes "See CHANGELOG.md"
   ```

3. **Archive.** When the repository is connected to Zenodo, the release is archived there with the
   metadata in `.zenodo.json`. After the first archived release, add the concept DOI to
   `CITATION.cff` (`doi` and `identifiers`) and to the README.
