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

## Status

One fixture (Node.js, Express, Terraform) with expected verdicts for all 40 checks, 11 of them planted failures. One fixture and one run are too few to publish rates from. The Python and Go fixtures, a second run for agreement, and the published numbers come with the verification and benchmark milestone.

The one full run so far ([`docs/sample-run`](../docs/sample-run)) reported all 11 planted failures as `failed` and no `verified` verdict the ground truth does not support. Two expectations were corrected after that run because the run showed they were wrong (`revisions` in the ground-truth file), so it is not an independent measurement and is not quoted as a rate.
