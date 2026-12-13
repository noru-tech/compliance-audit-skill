# A run on a real repository: healthchecks

The output of one full audit of [healthchecks/healthchecks](https://github.com/healthchecks/healthchecks), the open source code of the Healthchecks.io monitoring service, at commit [`e668112d968a`](https://github.com/healthchecks/healthchecks/tree/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05) (2026-12-11). It is here because the [benchmark](../../../bench/README.md) fixtures are small and were written by the authors of the checks; this repository was not.

Start with [`SUMMARY.md`](SUMMARY.md). [`REPORT.md`](REPORT.md) has the evidence for every check.

**Read this first:**

- This is a readiness signal from source code. It is not an audit opinion, an attestation or a certification, and it says nothing about how Healthchecks.io is operated: the hosted service has configuration, infrastructure and processes that are not in the repository.
- A failed check is not a vulnerability report. It means the code does not show what the check asks for. Several of the ten are strict readings that a maintainer can reasonably dispute; see "What to make of the failures" below.
- Noru is not affiliated with Healthchecks. The maintainers did not ask for this run and have not reviewed it.

## The run

| | |
|---|---|
| Date | 2026-12-13 |
| Repository | 1,283 files; detected stack: Docker, GitHub Actions, Python, web service |
| Frameworks | SOC 2, ISO/IEC 27001:2022, FedRAMP 20x (`--frameworks soc2,iso27001_2022,fedramp_20x`) |
| Checks | 28 of 40 applied. The other 12 read Terraform, which this repository does not have, and are reported as inconclusive by the script |
| Agents | 8 reviewers and 18 verifiers, each a separate headless Claude Code process, up to 9 at a time |
| Time | 5 minutes from plan to merge |
| Cost | 27.00 USD as reported by the CLI: about 16.5 for the reviewers (2.06 each on average) and about 10.5 for the verifiers (0.58 each) |
| GitHub API collector | Not used, so the checks on branch protection and required reviews are inconclusive |
| Result | 8 verified, 10 failed, 22 inconclusive |

The agents' results are unedited. `findings.json` validates against the repository at that commit:

```bash
git clone https://github.com/healthchecks/healthchecks && git -C healthchecks checkout e668112d968ab10a3c53a79d5bf87fd1b9fe1c05
node skills/compliance-audit/scripts/validate.cjs --findings docs/real-run/healthchecks/findings.json --repo healthchecks
```

## What happened in the run

- The script rejected no review and no verifier result: every citation matched the tree on the first attempt.
- Every verifier upheld its reviewer, 18 of 18. On the benchmark fixtures the two agreed in 95% of the checks. One run cannot show whether the reviewers were right every time or the verifiers agree too easily.
- Five of the failed findings (ACC-004, CRY-003, CRY-004, LOG-002, VUL-001) were also checked by hand against the source: the cited code is there and says what the finding says. The other five were not checked by hand.

## What to make of the failures

- **Gaps in automation that the tree plainly shows** (SDL-002, SEC-003, VUL-001, VUL-002): no static security analysis, secret scanning, dependency update automation or image scan is configured in the repository. A project can have these outside the tree, for example GitHub secret scanning switched on in the repository settings, which this run did not read.
- **Defaults of a self-hosted product** (ACC-004, CRY-003): the session cookie has no `Secure` flag and the database connection defaults to `sslmode=prefer` unless the operator configures otherwise. The check asks what the shipped configuration does; an operator can set both.
- **Strict readings** (CRY-004, LOG-002): HMAC-SHA1 on badge URLs is not a practical weakness, and the password reaches a log only when `createsuperuser --password` fails with an exception. Both meet the fail criteria of the check as written.
- **Partial** (LOG-001, SDL-004): most of the code does what the check asks, and the finding names the handlers that do not.

A control takes the weakest verdict of its checks, which is why SOC 2 shows no verified control although eight checks were verified.

## License of the quoted code

`REPORT.md`, `findings.json` and `evidence-manifest.json` quote lines of the Healthchecks source code, which is under the BSD 3-Clause license. Its copyright notice and license text are in [`LICENSE-healthchecks`](LICENSE-healthchecks).
