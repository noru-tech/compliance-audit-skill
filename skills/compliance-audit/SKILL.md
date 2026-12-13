---
name: compliance-audit
description: Audits a source repository against SOC 2 and ISO/IEC 27001:2022 (and FedRAMP 20x Key Security Indicators on request) and reports, per control, what the code itself proves, with file and line evidence that a script checks and a second agent tries to disprove. Use when the user asks for a compliance audit, a SOC 2, ISO 27001 or FedRAMP 20x readiness check of a codebase, a control-by-control evidence report, or which controls a repository can and cannot prove. Not a policy generator, a questionnaire, or a certification.
compatibility: Needs Node.js 18 or later and git. A full audit needs a coding agent that can start sub-agents. The optional GitHub settings collector needs an authenticated gh CLI.
license: MIT
---

# Compliance audit

Report what a repository's source code proves about a fixed catalog of checks, mapped to SOC 2 and ISO/IEC 27001:2022 controls, and to FedRAMP 20x Key Security Indicators when the user asks for FedRAMP. The result is a readiness signal. It is never an audit opinion, an attestation, or a certification, and you must not describe it as one.

## How the work is divided

Scripts own the process. They decide which checks run, collect the evidence candidates, check every citation against the working tree, decide the final verdict from the agents' files, and write the report. Agents read code and judge one thing at a time. You, the agent that runs this skill, start the scripts and the sub-agents in the order given. You do not:

- choose, skip, or add checks, or decide that a run is complete (the merge script does);
- write or edit a file under `reviews/` or `verify/results/` yourself, or correct one that a sub-agent wrote;
- review and verify the same check with one agent;
- write anything into the audited repository. All output goes to the run directory, outside the repository.

`SKILL_DIR` below is the directory that holds this file.

## Modes

| Request | Do |
|---|---|
| A compliance audit, a SOC 2 or ISO 27001 readiness report, "what does this repo prove" | Full audit: follow [FULL-AUDIT.md](FULL-AUDIT.md) |
| A question about one control or one check | Answer from `checks/` and `frameworks/`. Run no audit and write no files |
| A review of one change in CI | Not available in this version. Say so; do not improvise one |

## Verdicts

| Verdict | Meaning |
|---|---|
| `verified` | The code proves what the check asks for, the citations match the tree, and an independent verifier upheld it |
| `failed` | The code shows the control is missing or broken, with the same two conditions |
| `inconclusive` | The evidence is partial, a needed source was unavailable, or the reviewer and the verifier did not agree |
| `outside_repo` | The control cannot be proven from source. It is listed with the evidence an auditor would ask for and never counts as a failure |

A check never asks the user to attest to anything. If the code does not show it, the verdict is `inconclusive`.

## Files

- `checks/` one JSON file per check: signals, pass and fail criteria, collectors, control mappings.
- `frameworks/` control identifiers per framework, and the controls that are outside the repository.
- `scripts/` `plan.cjs`, `collect.cjs`, `verify-plan.cjs`, `merge.cjs`, `report.cjs`, `validate.cjs`.
- [REVIEW.md](REVIEW.md) instructions for a reviewer agent. [VERIFY.md](VERIFY.md) instructions for a verifier agent.
- `report-schema.json` the schema of `findings.json`.
