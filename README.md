<p align="center">
  <img src="./docs/assets/compliance-audit-skill-logo.png" alt="compliance-audit-skill logo" width="480">
</p>

# compliance-audit

A coding-agent skill that audits a repository against SOC 2 and ISO/IEC 27001:2022, and on request the FedRAMP 20x Key Security Indicators, and reports, control by control, what the code itself proves. Every verdict cites files and lines. A script checks each citation against the working tree, and a second agent that took no part in the review tries to disprove the verdict before it reaches the report.

[![CI](https://github.com/noru-tech/compliance-audit-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/noru-tech/compliance-audit-skill/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/noru-tech/compliance-audit-skill/badge)](https://scorecard.dev/viewer/?uri=github.com/noru-tech/compliance-audit-skill)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25165043.svg)](https://doi.org/10.5281/zenodo.25165043)
[![License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-agentskills.io-111827.svg)](https://agentskills.io/specification)
[![Claude Code Plugin](https://img.shields.io/badge/Claude%20Code-plugin-da7756.svg)](#install)

> **The report is a readiness signal. It is not an audit opinion, an attestation, or a certification.** Only an independent auditor can conclude that a control is met.

**Status: early.** The pipeline runs end to end with 40 checks, is measured on three benchmark fixtures, and has been run once on a real open source repository. The CI mode is not done yet. See [Roadmap](#roadmap).

## What a result looks like

From a run on [healthchecks/healthchecks](https://github.com/healthchecks/healthchecks), the code of a real monitoring service (1,283 files, 5 minutes, 27 USD). These lines are copied from its [`SUMMARY.md`](docs/real-run/healthchecks/SUMMARY.md); two of the ten failed checks are shown. [How to read this run](docs/real-run/healthchecks/README.md).

<!-- example:start -->
> **40 checks: 8 verified, 10 failed, 22 inconclusive.**
>
> | Framework | Controls | Assessed from code | Verified | Failed | Inconclusive | Outside the repository | No check yet |
> |---|---:|---:|---:|---:|---:|---:|---:|
> | SOC 2 (Trust Services Criteria) | 33 | 7 | 0 | 5 | 2 | 26 | 0 |
> | ISO/IEC 27001:2022 (Annex A) | 93 | 24 | 1 | 10 | 13 | 68 | 1 |
> | FedRAMP 20x (Key Security Indicators) | 46 | 18 | 1 | 6 | 11 | 21 | 7 |
>
> ### [CRY-003](docs/real-run/healthchecks/REPORT.md#cry-003) · Connections to data stores and services verify TLS
>
> hc/settings.py configures the PostgreSQL connection with sslmode taken from DB_SSLMODE and an explicit code default of "prefer", and docker/.env.example ships DB_SSLMODE=prefer. In libpq, "prefer" does not require TLS (it falls back to plain text) and never verifies the server certificate, so the tree's configured database connection does not use TLS with certificate verification. […]
>
> - Evidence: [`hc/settings.py:221-239`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L221-L239), [`hc/settings.py:242-253`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L242-L253), [`docker/.env.example:17-25`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L17-L25), 1 search that found nothing
> - Fix: In hc/settings.py change the PostgreSQL default to os.getenv("DB_SSLMODE", "verify-full") (with an sslrootcert option, e.g. from DB_SSLROOTCERT), set DB_SSLMODE=verify-full in docker/.env.example, and add equivalent "ssl_mode": "VERIFY_IDENTITY" / ssl ca OPTIONS to the MySQL branch.
> - Controls: SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM
>
> ### [VUL-001](docs/real-run/healthchecks/REPORT.md#vul-001) · Dependency updates are automated and versions are locked
>
> The repository uses three ecosystems: Python (requirements.txt, requirements-dev.txt), Docker (docker/Dockerfile, docker/docker-compose.yml) and GitHub Actions (.github/workflows). No Dependabot or Renovate configuration exists in the tree, and none of the four workflows has a schedule trigger or runs a dependency audit tool, so no ecosystem is covered by an automated update or advisory mechanism. […]
>
> - Evidence: [`requirements-dev.txt:8-10`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/requirements-dev.txt#L8-L10), [`docker/Dockerfile:15`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L15), [`.github/workflows/tests.yml:3-7`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L3-L7), 3 searches that found nothing
> - Fix: Add .github/dependabot.yml with entries for the pip, docker (directory /docker) and github-actions ecosystems, and commit a lockfile for the Python dependencies (for example pip-compile --generate-hashes output or uv.lock covering requirements.txt, requirements-dev.txt and the extra packages installed in […]
> - Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON
<!-- example:end -->

Every evidence link points at the cited lines at the audited commit. A script compared each quote with the tree, and a second agent tried to disprove each verdict before it was reported.

## What you get

Ask your coding agent, in or pointed at the repository:

```
run a compliance audit of this repository
```

The agent runs the skill's scripts, starts a reviewer per check domain and a verifier per verdict, and writes to `~/compliance-audit/<repo>/run-<N>/`:

| File | Content |
|---|---|
| `SUMMARY.md` | The result on a page or two: counts, each failed check with its fix, and why each inconclusive check is open. No source code |
| `REPORT.md` | Scope statement, summary per framework, one section per check with evidence, control matrix |
| `findings.json` | The same results, machine-readable, valid against `report-schema.json` |
| `coverage.csv` | Every control of each framework with its status, for a tracker |
| `evidence-manifest.json` | Every cited snippet with path, line range, commit, and SHA-256 |
| `results.sarif` | Failed checks only, for the GitHub Security tab |
| `assessment-results.oscal.json` | Only with `--oscal`: the control statuses as an OSCAL 1.1.3 assessment-results document, for a GRC tool that reads OSCAL. See [docs/oscal.md](docs/oscal.md) |
| `security-decision-record.draft.json` | Only with `--sdr` on a FedRAMP 20x run: a draft of the Key Security Indicator part of a FedRAMP Security Decision Record, for the provider to complete. See [docs/security-decision-record.md](docs/security-decision-record.md) |

Two runs are in the repository: one on a real open source project, [`docs/real-run/healthchecks/`](docs/real-run/healthchecks/README.md) (start with its [`SUMMARY.md`](docs/real-run/healthchecks/SUMMARY.md)), and one on a benchmark fixture, [`docs/sample-run/`](docs/sample-run/README.md).

Nothing is written into the audited repository. The skill needs no account, sends no telemetry, and calls the network only if you ask it to read repository settings with `gh`.

## Cost

A full audit starts one reviewer agent per check domain and one verifier agent per verified or failed verdict, so it is not free:

| Run | Agents | Cost |
|---|---|---|
| A real repository of 1,283 files ([healthchecks](docs/real-run/healthchecks/README.md)) | 8 reviewers, 18 verifiers | 27 USD, 5 minutes |
| One check domain of the same repository, estimated from the same rates | 1 reviewer, up to 5 verifiers | up to about 5 USD |

The rates are 2.06 USD per reviewer and 0.58 USD per verifier, as the Claude Code CLI reported them for that run. They depend on the model and on the size of the repository. `plan.cjs` prints an upper estimate before any agent starts.

To try the skill for a few dollars, ask for one domain:

```
run a compliance audit of the access-control checks only
```

That is `plan.cjs --domains access-control`. The domains are `access-control`, `backup-recovery`, `change-management`, `cryptography`, `data-lifecycle`, `infrastructure`, `logging-monitoring`, `secrets`, `secure-development` and `vulnerability-management`. A run on some domains is a partial run: the report says so, and the checks of the other domains are reported as inconclusive.

## Four verdicts

| Verdict | Meaning |
|---|---|
| `verified` | The code proves what the check asks for. The citations match the tree and an independent verifier upheld the verdict |
| `failed` | The code shows the control is missing or broken, under the same two conditions |
| `inconclusive` | The evidence is partial, a source was unavailable, or the two agents did not agree. A person needs to look |
| `outside_repo` | The control cannot be proven from source (training, hiring, physical security, vendor reviews). It is listed with the evidence an auditor would ask for, and never counts as a failure |

There are no scores and no grades. The skill never asks you to attest to anything: if the code does not show it, the verdict is `inconclusive`.

## How it works

```
plan      script   inventory files, detect the stack, select the checks
collect   script   gather evidence candidates per check
review    agents   one reviewer per check domain judges and cites
validate  script   reject every citation that does not match the working tree
verify    agents   a new agent per verdict tries to disprove it
merge     script   decide final verdicts, write the outputs
```

Three rules are enforced by code, and no agent can override them:

1. **Scripts own the process.** The plan script decides which checks run. The merge script decides whether the run is complete. The model reads code and judges one check at a time.
2. **No uncited verdicts.** A quoted snippet must be in the cited file. A "nothing found" claim is a search that the script runs again. A verdict with a citation that fails is thrown away.
3. **A verdict needs two agents.** `verified` and `failed` are reported only when the verifier upheld them. This applies to passes as much as to failures, because a false pass is the most damaging error a compliance report can make.

## Install

Needs Node.js 18 or later, git, and a coding agent that can start sub-agents. The scripts have no dependencies; TypeScript is used only in development, to check their types.

```bash
npx skills add https://github.com/noru-tech/compliance-audit-skill --skill compliance-audit
```

Both install commands on this page were run against this repository at version 0.1.0 (skills CLI 1.10.1, Claude Code plugin install).

Or as a Claude Code plugin:

```text
/plugin marketplace add noru-tech/compliance-audit-skill
/plugin install compliance-audit@compliance-audit
```

Or copy the skill directory into the skills directory of your agent:

```bash
git clone https://github.com/noru-tech/compliance-audit-skill.git
cp -rL compliance-audit-skill/skills/compliance-audit ~/.claude/skills/compliance-audit
```

| Agent | Skills directory |
|---|---|
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |
| OpenCode | `~/.config/opencode/skills/` |

The skill follows the [Agent Skills](https://agentskills.io/specification) format.

## Checks

A check is one JSON file in [`skills/compliance-audit/checks/`](skills/compliance-audit/checks). It states the signals to look for, what counts as a pass and as a failure, which collectors gather candidates, and which controls it maps to. Adding a check does not touch the scripts.

<!-- checks:start -->
| Check | What it checks | SOC 2 | ISO/IEC 27001:2022 | FedRAMP 20x |
|---|---|---|---|---|
| ACC-001 | Every non-public route requires authentication | CC6.1 | A.8.5, A.8.3 | KSI-IAM-ELP |
| ACC-002 | Privileged routes enforce authorization | CC6.3, CC6.1 | A.8.3, A.8.2 | KSI-IAM-ELP |
| ACC-003 | Passwords are stored with an adaptive hash | CC6.1 | A.8.5, A.5.17 | - |
| ACC-004 | Sessions and tokens are verified and expire | CC6.1 | A.8.5 | - |
| ACC-005 | Authentication endpoints are protected against brute force | CC6.1, CC6.6 | A.8.5 | KSI-CNA-RVP |
| BCK-001 | Databases have automated backups with a retention period | A1.2 | A.8.13 | KSI-RPL-ABO |
| BCK-002 | Stored objects are protected against accidental deletion | A1.2 | A.8.13 | KSI-RPL-ABO |
| BCK-003 | Production data stores are redundant across zones | A1.2 | A.8.14 | KSI-CNA-OFA |
| CHG-001 | Changes to the default branch require review before merge | CC8.1 | A.8.32, A.8.4 | - |
| CHG-002 | Merges to the default branch require passing CI checks | CC8.1 | A.8.32 | KSI-CMT-VTD |
| CHG-003 | Production deployments run from the CI/CD pipeline | CC8.1 | A.8.32 | KSI-CMT-RMV |
| CRY-001 | Data stores defined in infrastructure code are encrypted at rest | CC6.1 | A.8.24 | KSI-SVC-SIN |
| CRY-002 | Inbound traffic is served over TLS | CC6.7, CC6.6 | A.8.24, A.8.20 | KSI-SVC-SIN |
| CRY-003 | Connections to data stores and services verify TLS | CC6.7 | A.8.24 | KSI-SVC-SIN, KSI-SVC-VCM |
| CRY-004 | No weak cryptographic algorithms are used for security purposes | CC6.1 | A.8.24 | KSI-SVC-SIN |
| CRY-005 | Encryption keys are managed and rotated | CC6.1 | A.8.24 | KSI-SVC-ASM |
| DAT-001 | A deletion path exists for user data | C1.2, P4.3 | A.8.10 | KSI-SVC-RUD |
| DAT-002 | Retention limits are enforced on stored data | C1.2, P4.2 | A.8.10 | - |
| DAT-003 | Non-production environments do not use production data | CC8.1 | A.8.33, A.8.11 | - |
| INF-001 | IAM policies in infrastructure code follow least privilege | CC6.3, CC6.1 | A.8.2, A.8.3 | KSI-IAM-ELP |
| INF-002 | Object storage is not publicly accessible | CC6.1, CC6.6 | A.8.3 | KSI-SVC-SIN |
| INF-003 | Network access to data stores and administration ports is restricted | CC6.6, CC6.1 | A.8.20, A.8.22 | KSI-CNA-RNT |
| INF-004 | Infrastructure state is stored remotely, encrypted and locked | CC6.1 | A.8.9 | - |
| LOG-001 | Security-relevant actions are recorded in an audit log | CC7.2 | A.8.15 | KSI-MLA-LET |
| LOG-002 | Logs do not contain secrets or request credentials | C1.1 | A.8.15, A.8.11 | - |
| LOG-003 | Cloud audit logging is enabled in infrastructure code | CC7.2 | A.8.15 | KSI-CMT-LMC, KSI-MLA-OSM |
| LOG-004 | Alerts are defined for security and availability signals | CC7.2 | A.8.16 | KSI-MLA-RVL |
| LOG-005 | Log retention is defined | CC7.2 | A.8.15 | - |
| SDL-001 | Automated tests run in CI on every proposed change | CC8.1 | A.8.25, A.8.32 | KSI-CMT-VTD |
| SDL-002 | Static security analysis runs in CI | CC8.1 | A.8.29, A.8.28 | KSI-CMT-VTD |
| SDL-003 | Production and non-production environments are separate | CC8.1 | A.8.31 | - |
| SDL-004 | Request input is validated at the API boundary | PI1.2 | A.8.28, A.8.26 | - |
| SDL-005 | Database queries are parameterized | - | A.8.28 | - |
| SEC-001 | No credentials are hardcoded in the tree | CC6.1 | A.5.17, A.8.4 | KSI-SVC-ASM |
| SEC-002 | Secrets are supplied from a secret store at run time | CC6.1 | A.5.17, A.8.24 | KSI-SVC-ASM |
| SEC-003 | Secret scanning guards the repository | CC6.1 | A.8.12, A.5.17 | - |
| SEC-004 | CI and infrastructure code take secrets from protected variables | CC6.1 | A.5.17 | KSI-SVC-ASM |
| VUL-001 | Dependency updates are automated and versions are locked | CC7.1 | A.8.8 | KSI-SCR-MON |
| VUL-002 | Container images are pinned and scanned | CC7.1 | A.8.8 | KSI-SCR-MON, KSI-SVC-VRI |
| VUL-003 | Infrastructure code is scanned for misconfiguration | CC7.1 | A.8.9, A.8.8 | KSI-MLA-EVC |
<!-- checks:end -->

Criteria outside the Security category (A1, C1, PI1, P) appear in a report only when that SOC 2 category is selected.

Each check file states, per mapped control, why the check is evidence for it (`mapping_basis`). How the control identifiers and mappings were verified, and what has not been verified, is in [`docs/framework-sources.md`](docs/framework-sources.md).

The framework files hold control identifiers and original descriptions only. They do not reproduce the text of the AICPA Trust Services Criteria or of ISO/IEC 27001.

FedRAMP 20x is reported only when asked for (`--frameworks soc2,iso27001_2022,fedramp_20x`). It covers the 46 Key Security Indicators of the FedRAMP Consolidated Rules for 2026, taken from FedRAMP's machine-readable rules file. It does not cover FedRAMP's process rules, and a report is not a statement about FedRAMP authorization.

## Benchmark

[`bench/`](bench) holds three fixture repositories (Node.js, Python and Go, each with Terraform) with 12 planted gaps each, a ground-truth file per fixture, and a script that scores a run. Each fixture was audited twice from scratch:

| Measure | Result | Target for v1 |
|---|---|---|
| Recall of planted failures | 71 of 72 (98.6%) | 75% or more |
| False-verified rate | 0 of 96 `verified` verdicts | under 5% |
| Agreement between two runs | 114 of 120 checks (95%) | 85% or more |
| Fabricated citations rejected | 100% (unit test) | 100% |

The fixtures are small and were written by the authors of the checks, so read these as an upper bound. The method, every verdict that differed from the expected one, and the limits are in [`bench/README.md`](bench/README.md).

## Tests

```bash
npm test
npm ci && npm run typecheck   # optional: checks the JSDoc types with TypeScript
```

The tests run the scripts end to end with hand-written reviewer and verifier files, and include a negative test in which every fabricated citation must be rejected.

## Roadmap

- Diff review for GitHub Actions and GitLab CI: one agent, no prompts.
- Optional use of Semgrep, Trivy, and gitleaks output as evidence candidates when they are installed.

## Limitations

[`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md) lists what the skill does not do or does not yet prove: what a report is and is not, how far each framework's mappings are confirmed, the limits of the benchmark, and what is untested.

## Contributing and security

Corrections to a control mapping, new checks and benchmark fixtures are welcome: see [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md). Changes are listed in [`CHANGELOG.md`](CHANGELOG.md). Report a vulnerability privately as [`SECURITY.md`](SECURITY.md) describes; it also holds the threat model.

## Citing

If you use or reference the skill, its check catalog or its benchmark, cite it with the metadata in [`CITATION.cff`](CITATION.cff) (GitHub shows it under "Cite this repository"):

```bibtex
@software{noru_compliance_audit,
  author  = {{Noru}},
  title   = {compliance-audit: an agent skill that reports what a repository's code proves about SOC 2, ISO/IEC 27001:2022 and FedRAMP 20x controls},
  version = {0.1.0},
  date    = {2026-12-13},
  doi     = {10.5281/zenodo.25165043},
  url     = {https://github.com/noru-tech/compliance-audit-skill}
}
```

Releases are archived on Zenodo: [10.5281/zenodo.25165043](https://doi.org/10.5281/zenodo.25165043). Cite the version you used: the checks, the mappings and the benchmark results change between versions. Each release has its own DOI on the Zenodo record.

## License

MIT. Built by [Noru](https://noru.tech).
