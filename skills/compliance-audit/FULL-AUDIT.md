# Full audit

Run the six steps in order. Each script prints the next command. Do not skip a step, and do not go on while a script reports an error.

## 1. Plan

```bash
node "$SKILL_DIR/scripts/plan.cjs" --repo <path-to-repository>
```

Options:

- `--out <dir>`: where run directories are created. Default `~/compliance-audit/<repo-name>/`. It must be outside the repository.
- `--frameworks soc2,iso27001_2022,fedramp_20x`: default `soc2,iso27001_2022`. Add `fedramp_20x` only when the user asks for FedRAMP.
- `--soc2-categories security,availability,confidentiality,processing_integrity,privacy`: default `security` only (the common criteria).
- `--domains access-control,secrets`: review only these check domains. Use it only when the user asks for part of the audit or for a cheaper run. The report then says it is a partial run, and the checks of the other domains are `inconclusive`. Tell the user that too.
- `--github owner/name` or `--github auto`: also read branch protection and rulesets with `gh api`. This is the one step that calls the network. Ask the user before you add it. Without it, checks that depend on repository settings end `inconclusive`.

The script prints the run directory, the detected stack, the selected checks, and how many agents the run starts.

**Interactive session:** show that output to the user and wait for a yes before step 2. **Headless (CI, no user to ask):** continue without asking.

## 2. Collect

```bash
node "$SKILL_DIR/scripts/collect.cjs" --run <run-dir>
```

Writes one packet per reviewer to `<run-dir>/packets/`.

## 3. Review

Start one sub-agent per packet, in parallel when your harness allows it. Each must be a new agent with no earlier context. Give each exactly this prompt, with the two paths filled in:

```
You are a compliance evidence reviewer. Read <SKILL_DIR>/REVIEW.md and follow it exactly.
Your packet is <run-dir>/packets/<group>.json.
```

Do not add your own view of the repository to the prompt, and do not tell the reviewer what you expect it to find.

## 4. Validate the reviews and plan verification

```bash
node "$SKILL_DIR/scripts/verify-plan.cjs" --run <run-dir>
```

The script checks every citation against the working tree. If it reports a missing or rejected review (exit code 2), start a **new** reviewer for that packet once, with the same prompt, and run the script again. Do not fix a review file yourself. If the second attempt is also rejected, go on: the merge reports that check as `inconclusive`.

## 5. Verify

Start one **new** sub-agent per file in `<run-dir>/verify/packets/`. A verifier must not be an agent that reviewed, and must not see any reviewer's conversation. Give each exactly this prompt:

```
You are an independent verifier. Read <SKILL_DIR>/VERIFY.md and follow it exactly.
Your packet is <run-dir>/verify/packets/<check-id>.json.
```

## 6. Merge and report

```bash
node "$SKILL_DIR/scripts/merge.cjs" --run <run-dir>
```

If it stops because results are missing, start the missing agents once more. If results are still missing or rejected, run it with `--allow-incomplete`: those checks are reported as `inconclusive` and the report says the run was incomplete.

The run directory then holds:

| File | Content |
|---|---|
| `SUMMARY.md` | The result on a page or two, without source code |
| `REPORT.md` | Scope statement, summary, one section per check with evidence, control matrix |
| `findings.json` | The same results, valid against `report-schema.json` |
| `coverage.csv` | Every control of each framework with its status |
| `evidence-manifest.json` | Every citation with path, lines, commit, and SHA-256 |
| `results.sarif` | Failed checks only |

If the user asked for OSCAL, add `--oscal` to the `merge.cjs` command. It also writes `assessment-results.oscal.json`, an OSCAL 1.1.3 assessment-results document. Do not add it unasked, and do not describe the file as a FedRAMP deliverable. `report.cjs --run <run-dir> --oscal` adds the file to a finished run.

If the user asked for a FedRAMP Security Decision Record and the run includes `fedramp_20x`, add `--sdr`, and `--sdr-overview-uri <uri>` if the user gave the URI of their Certification Package Overview. Do not ask for the URI and do not make one up. It writes `security-decision-record.draft.json`. Tell the user it is a draft that the provider has to review and complete: the validation and assessment fields are empty on purpose, and you must not fill them in.

## Reporting to the user

Give the paths of `SUMMARY.md` and `REPORT.md`, the count of each verdict, and the failed checks by id and title. State that the result is a readiness signal, not an audit opinion or a certification. Do not add verdicts, scores, or grades of your own, and do not restate an `inconclusive` verdict as a pass or a failure.

## When a script has a defect

Do not edit a script, a packet, or a result to get past an error. Tell the user what failed and stop.
