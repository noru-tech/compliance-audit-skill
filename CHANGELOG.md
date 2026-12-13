# Changelog

All notable changes to this project are documented here. This project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). The skill, the plugin manifest,
`package.json` and `CITATION.cff` share one version number; `repo.test.cjs` fails if they disagree.

## Unreleased

- `merge.cjs --oscal` and `report.cjs --oscal` also write `assessment-results.oscal.json`, an
  OSCAL 1.1.3 assessment-results document with one result per framework. Off by default. CI
  validates the output against the NIST schema (`npm run test:oscal`).

## 0.1.0 — 2026-12-13

First version.

- The pipeline: `plan`, `collect`, review, `verify-plan`, verify, `merge`, `report`, `validate`.
  Scripts own the process; a reviewer agent per check domain and a new verifier agent per verdict
  do the reading.
- Citations are checked against the working tree. A verdict with a citation that does not match,
  or with an absence claim that a search disproves, is rejected.
- 40 checks in 10 domains, mapped to SOC 2 criteria, ISO/IEC 27001:2022 Annex A controls and, on
  request, the 46 FedRAMP 20x Key Security Indicators. Controls that source code cannot prove are
  listed with the evidence an auditor would ask for.
- Output: `REPORT.md`, `findings.json` (validated against `report-schema.json`), `coverage.csv`,
  `evidence-manifest.json` and `results.sarif`.
- A benchmark of three fixture repositories (Node.js, Python, Go, each with Terraform) with 12
  planted gaps each, the expected verdict for every check, and the results of two runs per
  fixture.
- Installs as an Agent Skill or as a Claude Code plugin.
