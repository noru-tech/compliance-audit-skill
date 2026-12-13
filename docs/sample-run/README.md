# Sample run

The output of one full audit of the benchmark fixture [`bench/fixtures/node-express`](../../bench/fixtures/node-express), run in Claude Code with all three frameworks (`--frameworks soc2,iso27001_2022,fedramp_20x`). All 40 checks applied, with 10 reviewer agents and 25 verifier agents. The GitHub API collector was not used, so the checks that need repository settings are inconclusive. The agents' results are unedited.

Start with [`SUMMARY.md`](SUMMARY.md); [`REPORT.md`](REPORT.md) has the evidence. A run on a real repository is in [`docs/real-run/healthchecks`](../real-run/healthchecks/README.md).

This is run A of the node-express fixture in the [benchmark](../../bench/README.md). Two things happened in it that the files alone do not show:

- One verifier result (SDL-005) was rejected by the script, because an absence claim it cited was false: its regex matched a line in the tree. A new verifier was started for that packet, as `FULL-AUDIT.md` prescribes, and its result passed.
- The verifier for SDL-001 did not uphold the reviewer's `verified`: the workflow runs on pull requests to `main`, and the copy that was audited had only a local `master` branch. The check is reported as inconclusive.
