# Sample run

The output of one full audit of the benchmark fixture [`bench/fixtures/node-express`](../../bench/fixtures/node-express) with all 40 checks, run in Claude Code. 39 checks applied (the fixture has no container image, so VUL-002 was skipped), with 10 reviewer agents and 23 verifier agents. The GitHub API collector was not used, so the checks that need repository settings are inconclusive. The agents' results are unedited.

Start with [`REPORT.md`](REPORT.md).

Two things happened in this run that the files alone do not show:

- One verifier result (SEC-004) was rejected by the script, because an absence claim it cited was false: its regex matched a line in the tree. A new verifier was started for that packet, as `FULL-AUDIT.md` prescribes, and its result passed.
- Two expectations in the benchmark ground truth (DAT-001 and LOG-002) were wrong and were corrected after this run. See `revisions` in [`bench/ground-truth/node-express.json`](../../bench/ground-truth/node-express.json).
