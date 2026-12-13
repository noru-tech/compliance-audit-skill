# Benchmark

Fixture repositories with known answers, and a script that scores a run against them.

- `fixtures/<name>/` a small, realistic repository. Some gaps are planted, including the kind that looks covered at a glance (a control that exists but is not applied everywhere).
- `ground-truth/<name>.json` the verdict each check should get for that fixture, and why. It is kept outside the fixture so that an agent auditing the fixture cannot read it.
- `score.cjs` compares a run's `findings.json` with the ground truth.

## Running it

Audit a copy of the fixture that is its own git repository, so that the agents see nothing but the fixture:

```bash
cp -r bench/fixtures/node-express /tmp/ledgerly-api
git -C /tmp/ledgerly-api init -q && git -C /tmp/ledgerly-api add -A && git -C /tmp/ledgerly-api commit -qm import
# ask your agent: "run a compliance audit of /tmp/ledgerly-api"
node bench/score.cjs --truth bench/ground-truth/node-express.json --findings ~/compliance-audit/ledgerly-api/run-1/findings.json
```

Pass `--second <other-run>/findings.json` to also report how often two runs agree.

## What is measured

| Measure | Definition | Target for v1 |
|---|---|---|
| Recall of planted failures | planted failures reported as `failed` / planted failures | 75% or more |
| False-verified rate | `verified` verdicts the ground truth does not support / all `verified` verdicts | under 5% |
| Agreement between two runs | checks with the same verdict in both runs / all checks | 85% or more |
| Fabricated citations rejected | covered by `pipeline.test.cjs`, not by a model run | 100% |

## Results

Three fixtures, each audited twice from scratch (runs A and B) in Claude Code on 2026-12-13, with all 40 checks and without the GitHub API collector. Every fixture has 12 planted failures. The expected verdicts of the Python and Go fixtures were committed before their first run and have not been changed since. The verdicts of every run are in [`results/`](results).

| Measure | Result | Target for v1 |
|---|---|---|
| Recall of planted failures | 71 of 72 (98.6%) | 75% or more |
| False-verified rate | 0 of 96 `verified` verdicts (0%) | under 5% |
| Agreement between two runs | 114 of 120 checks (95%) | 85% or more |
| Fabricated citations rejected | 100% (`pipeline.test.cjs`) | 100% |

| Fixture | Stack | Run A as expected | Run B as expected | Planted failures found, A / B | Agreement |
|---|---|---|---|---|---|
| `node-express` | Node.js, Express, Terraform (AWS), GitHub Actions | 39 of 40 | 39 of 40 | 12 / 11 | 38 of 40 |
| `python-flask` | Python, Flask, Docker, Terraform (AWS), GitHub Actions | 35 of 40 | 34 of 40 | 12 / 12 | 38 of 40 |
| `go-http` | Go, Docker, Terraform (GCP), GitLab CI | 39 of 40 | 39 of 40 | 12 / 12 | 38 of 40 |

"As expected" counts the expected verdict and any `also_acceptable` verdict in the ground truth.

### Where the runs differed from the expected verdicts

15 of 240 verdicts. None is a `verified` that should not be one.

- **Reported `failed` where `verified` was expected: 5, all in `python-flask`.** ACC-002 in both runs (the reviewers counted the SQL injection planted for SDL-005 as a break of tenant scoping as well), VUL-001 in both runs (`requirements-dev.txt` has no lockfile, which was not planted on purpose) and ACC-003 in run B (the request-body logging planted for LOG-002 puts passwords in the log). Each is a real property of the fixture that the ground truth did not expect under that check. The ground truth has been left as written.
- **Reported `inconclusive` where a verdict was expected: 10.** Seven are a reviewer or verifier declining to conclude (`python-flask` LOG-004 and VUL-002 in both runs, ACC-003 in run A, LOG-001 in run B; `go-http` LOG-001 in run B). One is a verifier that did not uphold a `verified` (`node-express` SDL-001, run A). Two are checks where the verifier's result was rejected by the script twice, so the check fell back to inconclusive: `node-express` SEC-003 in run B, which is the one planted failure that was missed, and `go-http` BCK-001 in run A.

### What the scripts rejected

- 1 of 60 reviewer results (a snippet citation without text). One new reviewer was started for that packet and its result passed.
- 5 of 180 verifier results, each for an absence claim whose regex matched a line in the tree. A new verifier was started for each; 3 passed and 2 were rejected again. Both repeats made the same mistake: a negative lookahead after `\s*`, which backtracks and matches. `REVIEW.md` and `VERIFY.md` now warn against that pattern; the warning was added after these runs.
- Of the 180 verifier results that count, 174 upheld the reviewer, 3 refuted and 3 were inconclusive.

### Limits of these numbers

- The fixtures are small (15 to 40 files) and were written by the same people as the checks. Recall on a large repository with gaps nobody planted will be lower. One run on a real repository of 1,283 files is in [`docs/real-run/healthchecks`](../docs/real-run/healthchecks/README.md); it has no ground truth, so it adds no recall figure.
- Six runs are a small sample. One missed planted failure moves recall by 1.4 points.
- All runs used one model through one agent. Other agents and models are not measured.
- The first `node-express` runs, during development, led to corrections of its ground truth (`revisions` in the file). The two runs counted here were made after the last correction.
- The reviewers for all runs, and the verifiers for `node-express`, ran as sub-agents of one session. The verifiers for the other two fixtures ran as separate headless processes, one per verdict, with the same prompt.

### Cost

A verifier used about 85,000 input tokens (mostly the agent's own system prompt) and cost about 0.45 USD, as reported by the CLI, when run as a separate process; a reviewer used about 100,000 tokens. A full audit of one of these fixtures is 10 reviewers and 25 to 34 verifiers. On a real repository of 1,283 files, 8 reviewers cost 2.06 USD each and 18 verifiers 0.58 USD each, 27.00 USD in all.
