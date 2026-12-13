# FedRAMP 20x Security Decision Record (draft)

A run that includes FedRAMP 20x can also write `security-decision-record.draft.json`: the Key Security Indicator part of a FedRAMP Security Decision Record, filled with what the code review found.

```bash
node "$SKILL_DIR/scripts/plan.cjs" --repo . --frameworks fedramp_20x
# ... review and verify as usual ...
node "$SKILL_DIR/scripts/merge.cjs" --run <run-dir> --sdr --sdr-overview-uri https://trust.example.com/overview.json
```

`report.cjs --run <run-dir> --sdr` adds the file to a run that is already merged. `--sdr` is refused for a run without FedRAMP 20x.

**It is a draft for the provider to complete, not a record to submit.** A Security Decision Record is the provider's own statement of its decisions, and parts of it belong to an independent assessor. The skill is neither. It fills in what source code can show and leaves the rest empty, so that nobody mistakes a code review for the provider's validation or for an assessment.

## What FedRAMP asks for

From the FedRAMP Consolidated Rules (`fedramp-consolidated-rules.json`, commit `43e916b3ad2c`, the version named in [framework-sources.md](./framework-sources.md)):

- `SDR-CSO-FRR`: providers supply a Security Decision Record in human-readable and JSON form, with an explanation for each applicable FedRAMP rule.
- `SDR-CSO-MTD`: it carries a version, the time of the last update and the source of the update.
- `SDR-CSX-KSI`: for each applicable Key Security Indicator it summarizes the measures, their cycle, the verification of the measures and of the automation, and the validation that they work.
- `FRC-CSO-JSN`: the JSON is valid against the FedRAMP schema, here `fedramp-security-decision-record-schema-2026-06-24.json` (version 1.1.2 at the time of writing).

## What the draft contains

| Field | Content |
|---|---|
| `certificationPackageOverviewUri` | The value of `--sdr-overview-uri`. Left out when the option is not given: only the provider knows it, and the schema requires it, so the draft is not valid against the schema until it is added |
| `metadata` | Version `draft-<run>`, the time of the merge, and a source line that names the skill, the repository and the commit and says the draft is unreviewed |
| `fedRampRequirements` | Empty. The skill does not look at the FedRAMP process rules |
| `keySecurityIndicators` | All 46 indicators, in the order of the report |
| `ksiImplementation` | One statement per check with the verdict `verified` or `failed`: what the review found, marked as a measure or as a gap, the suggested fix for a gap, and why the check relates to the indicator |
| `ksiTests` | Every check mapped to the indicator with its verdict, including `inconclusive` |
| `ksiEvidence` | One entry per citation of a decided check: path, lines, commit and SHA-256 of the cited lines, or the search that found nothing. A link to the lines at the commit when the run knows the GitHub remote and the tree was clean. No source code |
| `ksiValidation` | Always empty: the provider's own validation that the measures work |
| `ksiAssessment` | Always empty: the statement of an independent assessor |
| `ksiImplementationStatus` | Always left out. A check covers part of an indicator, so its verdict is not the status of the indicator |

For 28 of the 46 indicators the skill has nothing to say (21 need evidence from outside the repository, 7 have no check). Their entries are empty and are there so that the provider has the whole list.

## What the provider still has to do

- Review every statement. They are written by an agent from the code of one repository at one commit.
- Remove the indicators that do not apply to the certification class, and write the ones the skill left empty.
- Add the cycle of persistent measures, the verification of the automation, and the validation (`ksiValidation`). Code shows that a mechanism exists. It does not show that it runs or that someone reviews it.
- Decide the implementation status of each indicator.
- Write `fedRampRequirements`, and the human-readable form of the record.
- Have it independently assessed where the class requires it.

## How it is checked

- `pipeline.test.cjs` checks that the validation and assessment fields are always empty, that no status is stated, that there is one statement per decided check and none for an inconclusive one, that no cited code is in the file, and that the file is the same on a second render.
- `npm run test:sdr` validates the rendered sample run against the FedRAMP schema (`tools/fedramp/`), in CI on every push, and checks that without the overview URI that field is the only thing the schema misses.

Not checked: acceptance of the file by FedRAMP or by a trust center product. The schema repository calls the schemas drafts; when FedRAMP publishes a new version, update the copy in `tools/fedramp/`.
