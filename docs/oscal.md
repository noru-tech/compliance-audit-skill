# OSCAL output

`merge.cjs --oscal` writes one more file to the run directory: `assessment-results.oscal.json`, an [OSCAL](https://pages.nist.gov/OSCAL/) assessment-results document, version 1.1.3. It is off by default. To add it to a run that is already merged:

```bash
node "$SKILL_DIR/scripts/report.cjs" --run <run-dir> --oscal
```

The file holds the same statuses as `findings.json` in the model that GRC tools import. It adds no information, and the scope statement of the report applies to it unchanged: it is a readiness signal from the source code of one repository, not an audit opinion, an attestation or a certification, and no independent assessor produced it. The statement is in `metadata.remarks` and in the description of every result.

## What is in the file

| OSCAL object | Content |
|---|---|
| `results[]` | One per framework of the run |
| `reviewed-controls` | The controls that at least one check looked at. The counts of controls outside the repository and of controls with no check are in the remarks and in the result's props |
| `observations[]` | One per check mapped to the framework: the verdict, who decided it (reviewer and verifier, or the script), the rationale, and a link per citation with path, line range and SHA-256 of the cited lines. Method `EXAMINE` |
| `findings[]` | One per control with the status `verified` (state `satisfied`) or `failed` (state `not-satisfied`), linked to the observations of its checks |
| `back-matter` | Links to `plan.json`, `findings.json` and `REPORT.md` of the run |

The file is deterministic: the identifiers are version 5 UUIDs computed from the run and the object, so the same `findings.json` always gives the same bytes.

## What does not fit, and what the skill does about it

- **`inconclusive` has no OSCAL state.** A finding in OSCAL is `satisfied` or `not-satisfied`. A control whose status is `inconclusive` gets its observations and no finding. Read the absence of a finding as "not decided", never as a pass.
- **Controls outside the repository get no finding either.** They are not assessed, so they are not in `reviewed-controls`. `coverage.csv` lists them with the evidence an auditor would ask for.
- **No cited source code.** An observation links to the lines and carries their hash. The text of the lines is in `findings.json` and `evidence-manifest.json` only.
- **No assessment plan.** OSCAL requires `import-ap`, a link to an assessment plan. The skill does not write an OSCAL plan, so the link points at the run's `plan.json` in the back matter, and a remark says so. A tool that follows the link and expects OSCAL will not find it.
- **Control identifiers, not catalog links.** There is no official OSCAL catalog for the SOC 2 criteria or for ISO/IEC 27001 Annex A (both are copyrighted), and FedRAMP does not publish the Key Security Indicators as one. `target-id` and `control-id` hold the identifier the report uses (`CC6.1`, `A.8.5`, `KSI-SCR-MON`). An importer has to match them to its own catalog.

## FedRAMP 20x: this file is not the deliverable

Checked against the FedRAMP Consolidated Rules (`fedramp-consolidated-rules.json`, commit `43e916b3ad2c`, the version named in [framework-sources.md](./framework-sources.md)):

- OSCAL is named once in the rules, in `AGU-AGC-GRC`, a rule for agencies: their governance, risk and compliance tools must be able to produce and read machine-readable artifacts in the formats FedRAMP identifies, "including at least" OSCAL and JSON.
- Providers are bound by `FRC-CSO-JSN`: machine-readable information is supplied as JSON that is valid against the FedRAMP JSON schema, where a rule has one.
- The Key Security Indicators are reported in the Security Decision Record (`SDR-CSX-KSI`), which has its own FedRAMP JSON schema. No rule asks a provider for an OSCAL assessment-results document.

So `--oscal` is useful where a customer's or an agency's tool imports OSCAL. It does not meet a FedRAMP 20x submission requirement. For a draft of the Key Security Indicator part of a Security Decision Record, see [security-decision-record.md](./security-decision-record.md).

## How it is checked

- `pipeline.test.cjs` checks the mapping: a finding for every verified or failed control and for no other, unique version 5 UUIDs, no cited code in the file, the same bytes on a second render, and no file without the flag.
- `npm run test:oscal` validates the rendered sample run against the NIST OSCAL 1.1.3 assessment-results JSON schema (`tools/oscal/`), in CI on every push. The same file also validates against the 1.2.3 schema; that was checked once by hand and is not in CI.

Not checked: import into any particular GRC product.
