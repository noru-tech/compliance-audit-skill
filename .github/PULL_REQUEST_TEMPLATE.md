<!--
This repository is public, and so is this pull request. Read CONTRIBUTING.md first: no control text
from a standard, no credentials, no report from a real organization's repository.
-->

## What

<!-- The behaviour change, in one or two sentences. -->

## Why

<!-- The problem it solves. Link an issue if there is one. -->

## How it was tested

<!-- Every claim gets a test. Name the test that asserts the new behaviour. -->

## Mappings and benchmark

<!-- For a changed control mapping: the primary source you compared it with. For a changed
expected verdict: the line you added to `revisions`. Otherwise "none". -->

## Checklist

- [ ] `npm test` and `npm run typecheck` pass
- [ ] `git diff --check` is clean
- [ ] No new dependency: Node.js built-ins only
- [ ] No text copied from ISO/IEC 27001, the AICPA Trust Services Criteria or another standard
- [ ] No wording that suggests an audit opinion, an attestation or a certification
- [ ] `CHANGELOG.md` has an entry under `## Unreleased` for anything user-visible
- [ ] No credential, customer identifier or report from a real organization in the diff
