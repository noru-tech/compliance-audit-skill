# Framework references: what was verified, and against what

Last verified: 2026-12-13.

The skill names controls of three frameworks. SOC 2 and ISO/IEC 27001 are copyrighted, so for those the repository holds control identifiers and original wording only, never the text of a criterion or a control. FedRAMP material is published by the United States government; the repository holds the indicator identifiers and names, and original wording for everything else.

## What was checked

| | SOC 2 (2017 Trust Services Criteria, 2022 points of focus) | ISO/IEC 27001:2022 Annex A |
|---|---|---|
| Identifier list | 61 criteria. Confirmed, per series: CC1 5, CC2 3, CC3 4, CC4 2, CC5 3, CC6 8, CC7 5, CC8 1, CC9 2, A1 3, C1 2, PI1 5, P1 1, P2 1, P3 2, P4 3, P5 2, P6 7, P7 1, P8 1 | 93 controls. Confirmed: A.5 37, A.6 8, A.7 14, A.8 34 |
| Topics and outside-the-repository notes | Written from the wording of each criterion | Written from the title of each control |
| Coverage | Every criterion is mapped by a check or classified as outside the repository, except A1.1, P5.1, PI1.3, PI1.4, PI1.5 (no check yet) | Every control is mapped or classified, except A.8.6 (no check yet) |
| Check mappings | Confirmed against the wording of each criterion and its points of focus | Confirmed against control titles only |

## FedRAMP 20x

| | FedRAMP 20x Key Security Indicators |
|---|---|
| Source | `fedramp-consolidated-rules.json` in `github.com/FedRAMP/rules`, commit `43e916b3ad2c`, version 33, last updated 2026-12-03. This is the official machine-readable publication of the FedRAMP Consolidated Rules for 2026 |
| Identifier list | 46 indicators in 10 themes, generated from the file: CED 1, CMT 4, CNA 8, IAM 6, INR 3, MLA 5, PIY 5, RPL 4, SCR 2, SVC 8 |
| Topics | The official indicator names |
| Check mappings | 18 indicators are mapped. Each mapping was written against the official statement of the indicator, so `mappings_confirmed.fedramp_20x` is `true` |
| Coverage | 21 indicators are classified as outside the repository. 7 have no check yet: KSI-CNA-DFP, KSI-CNA-EIS, KSI-CNA-MAT, KSI-CNA-ULN, KSI-IAM-SNU, KSI-PIY-GIV, KSI-SVC-ACM |

Limits that a reader of a FedRAMP report from this skill should know:

- Only the Key Security Indicators are covered. The process rules (the `FRR` section of the file, such as vulnerability detection and response, or significant change notifications) and the control guidance (`CTL`) are not.
- Whether an indicator is required depends on the certification class of the service. The report lists all 46 and does not take the class into account.
- Most indicators ask that something is reviewed or evaluated persistently. Code can show that the mechanism exists. It cannot show the review. A check mapped to such an indicator is evidence for the mechanism only, and the mapping reason says so where it matters.
- The rules change often. The file's version and date are recorded in `frameworks/fedramp_20x.json`; regenerate the identifier list when FedRAMP publishes a new version.

FedRAMP is reported only when asked for: `plan.cjs --frameworks soc2,iso27001_2022,fedramp_20x`.

The optional OSCAL file is not a FedRAMP 20x deliverable; what the rules ask for instead is in [oscal.md](./oscal.md).

The optional Security Decision Record draft follows the schema in `github.com/FedRAMP/schemas`, commit `5ab5b8a9ba00` (schema version 1.1.2); see [security-decision-record.md](./security-decision-record.md).

## Sources

1. `intuitem/ciso-assistant-community`, `backend/library/libraries/soc2-2017.yaml` (version 1) and `iso27001-2022.yaml` (version 21). The SOC 2 file carries the criteria and points of focus. The ISO file carries the outline: identifiers and titles, with the packager's own descriptions.
2. `GRCEngClub/claude-grc-engineering`, as a second, independently maintained source. Every identifier it uses for either framework exists in the lists here, with one exception, `CC9.3`, which is not a criterion: CC9 has two.

## What was not checked

- **The AICPA's own publication of the criteria.** The comparison used the copy in source 1. The AICPA offers the document as a free download only to a signed-in account, so it could not be fetched automatically; [`soc2-confirmation-checklist.md`](soc2-confirmation-checklist.md) lists every row a person needs to check against it. Before a public release, compare the 13 mapped criteria (A1.2, C1.1, C1.2, CC6.1, CC6.3, CC6.6, CC6.7, CC7.1, CC7.2, CC8.1, P4.2, P4.3, PI1.2) and the outside-the-repository criteria with the AICPA document.
- **The normative text of ISO/IEC 27001:2022 Annex A and the guidance in ISO/IEC 27002:2022.** These are sold by ISO and were not read. The ISO mappings rest on control titles, so each check file sets `mappings_confirmed.iso27001_2022` to `false`, and the report says so. Someone with a licensed copy should confirm the 24 mapped controls: A.5.17, A.8.2, A.8.3, A.8.4, A.8.5, A.8.8, A.8.9, A.8.10, A.8.11, A.8.12, A.8.13, A.8.14, A.8.15, A.8.16, A.8.20, A.8.22, A.8.24, A.8.25, A.8.26, A.8.28, A.8.29, A.8.31, A.8.32, A.8.33. The outside-the-repository classification of the other controls rests on their titles in the same way.

## Changes made by this verification

- SDL-001 no longer maps to A.8.29. That control is about security testing; the check looks at whether the test suite runs, not at what it tests. It now maps to A.8.25 and A.8.32.
- ACC-001 no longer maps to A.5.15. That control is about establishing access control rules, which code does not show.

## How it stays correct

- `catalog.test.cjs` fails when a framework file's identifiers differ from the per-series counts above (per theme for FedRAMP), when a check maps to an identifier that is not in the framework file, when a mapping has no stated basis, or when a control is both mapped by a check and listed as outside the repository.
- A new or changed mapping must add its `mapping_basis` entry and, for ISO, stays unconfirmed until it has been read against the standard.
