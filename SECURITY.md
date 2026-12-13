# Security Policy

## Supported Versions

This project is pre-1.0. Security fixes are applied to the latest release on `main`.

| Version | Supported |
| ------- | --------- |
| Latest 0.x release | Yes |
| Earlier releases | No |

## Reporting a Vulnerability

Report security issues privately. Do not open a public issue for an unfixed vulnerability.

- Preferred: GitHub private vulnerability reporting,
  <https://github.com/noru-tech/compliance-audit-skill/security/advisories/new>.
- Or email **security@noru.tech** with a subject line beginning `[SECURITY] compliance-audit-skill`.

Include the affected file or version, reproduction steps and the expected impact.

We aim to acknowledge within 5 business days and give a remediation timeline after triage.

## Threat model

The skill points an agent at a whole repository and asks it to read it. Three risks follow.

### 1. Prompt injection through the audited repository

Source files, comments, READMEs, configuration and commit messages of the audited repository are
**untrusted data**. Text in them that is addressed to an agent must not change a verdict or start
an action.

**Controls:**

- `REVIEW.md` and `VERIFY.md` tell every agent to treat repository content as evidence only.
- A verdict cannot rest on an agent's word. `verify-plan.cjs` and `merge.cjs` re-read every cited
  line and re-run every absence search against the working tree, and reject what does not match.
  `pipeline.test.cjs` asserts that every fabricated citation is rejected.
- A `verified` or `failed` verdict stands only when a second agent, started new for that verdict,
  upholds it.

An injected instruction can still make an agent report `inconclusive`, or waste a run. It cannot
produce a `verified` verdict without lines in the tree that a script has matched.

### 2. Changes to the audited repository

The skill is read-only on its target.

**Controls:** the scripts write only to the output directory, which defaults to
`~/compliance-audit/<repo>/run-<N>/`, and `plan.cjs` refuses an output directory inside the
audited repository (`pipeline.test.cjs`). The scripts never run code, build steps or package
managers from the audited repository.

### 3. Credentials and data leaving the machine

**Controls:** the scripts have no dependencies, need no account, send no telemetry and call no
network. The one exception is the optional GitHub settings collector, which runs the `gh` CLI
that the user has already signed in to, only when asked. The skill never reads, stores or asks
for a token.

A report quotes lines of the audited repository as evidence. If the repository holds a committed
secret, the report can quote it, in the same way a code-scanning result would. Treat a report as
you treat the repository it describes.

## Secret handling

Do not commit real credentials, customer identifiers or reports from a real organization's
repository. The benchmark fixtures contain invented values that only look like credentials, so
that the secret checks have something to find; keep new ones invented and unlike any real
provider's key format.
