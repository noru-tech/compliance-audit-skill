# Known limitations

A short index of what this skill does not do, or does not yet prove. Each entry summarizes a
statement made in full in the linked document.

## What a report is

- **A readiness signal, not an audit opinion, an attestation or a certification.** Only an
  independent auditor can conclude that a control is met. See the scope statement at the top of
  every `REPORT.md`.
- **A verdict covers what its check looks at.** A control marked verified can still have
  requirements that no check covers, or that only evidence outside the repository can show.
- **One repository at a time.** Controls implemented in another repository, in a cloud console or
  in a vendor's product are not seen. The check is reported as inconclusive, not as failed.

## Frameworks

From [docs/framework-sources.md](./docs/framework-sources.md):

- **SOC 2:** the mappings were written against the criteria identifiers and have not been
  confirmed by a person against the AICPA document, which needs an account to download.
  [docs/soc2-confirmation-checklist.md](./docs/soc2-confirmation-checklist.md) is the list to
  check.
- **ISO/IEC 27001:2022:** the mappings are confirmed against the titles of the Annex A controls,
  not against the text of the standard.
- **FedRAMP 20x:** only the Key Security Indicators are covered, 7 of the 46 have no check yet,
  and a report says nothing about FedRAMP authorization.
- **No control text.** The repository refers to controls by identifier and describes them in its
  own words. It cannot be used in place of the standards.

## OSCAL output

From [docs/oscal.md](./docs/oscal.md):

- **Not a FedRAMP 20x deliverable.** FedRAMP 20x asks providers for its own JSON documents, such
  as the Security Decision Record.
- **Inconclusive controls have no finding** in the OSCAL file, because OSCAL has no state for
  them, and control identifiers are not linked to an OSCAL catalog.
- **Import into a GRC product is untested.** The file is validated against the NIST schema only.

## Security Decision Record draft

From [docs/security-decision-record.md](./docs/security-decision-record.md):

- **A draft, not a record to submit.** It holds what the code review found for the Key Security
  Indicators. The provider's validation, the independent assessment, the implementation status,
  the FedRAMP process rules and the human-readable form are not written.
- **Acceptance by FedRAMP or a trust center product is untested.** The file is validated against
  the FedRAMP JSON schema only, which FedRAMP's schema repository calls a draft.

## Benchmark

From [bench/README.md](./bench/README.md), "Limits of these numbers":

- The fixtures are small (15 to 40 files) and were written by the authors of the checks. Recall on
  a large repository with gaps nobody planted will be lower.
- Six runs are a small sample, and all of them used one model through one agent.
- One run on a real repository is in [docs/real-run/healthchecks](./docs/real-run/healthchecks/README.md). It has no
  ground truth, every verifier upheld its reviewer, and only half of its failed findings were
  checked by hand.

## Not built or not tested yet

- **Diff review for CI** (GitHub Actions and GitLab CI, one agent, no prompts) is not built.
- **The GitHub API collector** has unit tests but has not been run against a live repository, so
  the checks that need repository settings (branch protection, required reviews) are inconclusive
  in every published run.
- **Agents other than Claude Code** are untested. The skill needs an agent that can start
  sub-agents.
- **Cost** is not small: a full audit starts about 10 reviewers and one verifier per verdict, 27 USD
  for the one real repository measured. See "Cost" in [README.md](./README.md). `--domains` runs
  part of the audit for less, and the report of such a run covers only those domains.
