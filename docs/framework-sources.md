# Framework references: what was verified, and against what

Last verified: 2026-12-13.

The skill names controls of two frameworks. Both are copyrighted, so the repository holds control identifiers and original wording only, never the text of a criterion or a control.

## What was checked

| | SOC 2 (2017 Trust Services Criteria, 2022 points of focus) | ISO/IEC 27001:2022 Annex A |
|---|---|---|
| Identifier list | 61 criteria. Confirmed, per series: CC1 5, CC2 3, CC3 4, CC4 2, CC5 3, CC6 8, CC7 5, CC8 1, CC9 2, A1 3, C1 2, PI1 5, P1 1, P2 1, P3 2, P4 3, P5 2, P6 7, P7 1, P8 1 | 93 controls. Confirmed: A.5 37, A.6 8, A.7 14, A.8 34 |
| Topics and outside-the-repository notes | Confirmed against the wording of each criterion | Confirmed against the title of each control |
| Check mappings | Confirmed against the wording of each criterion and its points of focus | Confirmed against control titles only |

## Sources

1. `intuitem/ciso-assistant-community`, `backend/library/libraries/soc2-2017.yaml` (version 1) and `iso27001-2022.yaml` (version 21). The SOC 2 file carries the criteria and points of focus. The ISO file carries the outline: identifiers and titles, with the packager's own descriptions.
2. `GRCEngClub/claude-grc-engineering`, as a second, independently maintained source. Every identifier it uses for either framework exists in the lists here, with one exception, `CC9.3`, which is not a criterion: CC9 has two.

## What was not checked

- **The AICPA's own publication of the criteria.** The comparison used the copy in source 1. Before a public release, compare the three mapped criteria (CC6.1, CC7.1, CC8.1) and the fourteen outside-the-repository criteria (CC1.1 to CC4.2) with the AICPA document.
- **The normative text of ISO/IEC 27001:2022 Annex A and the guidance in ISO/IEC 27002:2022.** These are sold by ISO and were not read. The ISO mappings rest on control titles, so each check file sets `mappings_confirmed.iso27001_2022` to `false`, and the report says so. Someone with a licensed copy should confirm the seven mapped controls: A.8.3, A.8.4, A.8.5, A.8.8, A.8.24, A.8.25, A.8.32.

## Changes made by this verification

- SDL-001 no longer maps to A.8.29. That control is about security testing; the check looks at whether the test suite runs, not at what it tests. It now maps to A.8.25 and A.8.32.
- ACC-001 no longer maps to A.5.15. That control is about establishing access control rules, which code does not show.

## How it stays correct

- `catalog.test.cjs` fails when a framework file's identifiers differ from the per-series counts above, when a check maps to an identifier that is not in the framework file, when a mapping has no stated basis, or when a control is both mapped by a check and listed as outside the repository.
- A new or changed mapping must add its `mapping_basis` entry and, for ISO, stays unconfirmed until it has been read against the standard.
