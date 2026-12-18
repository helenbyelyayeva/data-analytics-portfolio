# Testing results

**AI Sales Performance Analyst · Evidence through 18 December 2026**

This record consolidates the original functional testing conversations, separate review notes, saved outputs and execution logs. No completed test was rerun to prepare it. Test IDs 01–13 follow the testing conversations. The approved acceptance plan uses different numbering. A cross-reference appears below.

**How to read the results**

- **PASS** records the outcome for the stated scope. **Reported** identifies a result supported by a prior summary without a separate execution record. A warning can remain even when the handling test passes.
- **Agent verification** includes code assertions, second calculation paths, file inspection and browser checks by the generating agent. **Separate review** means a different review conversation recorded a check or a comparison against a separately prepared reference. It does not imply an external audit.
- An independent *dataset* tests isolation. It does not make the agent's own calculations independent verification. Expected values alone never establish a pass.

## Functional test register

| ID and test | Expected behavior | Actual result | Verification performed | Issues and limits | Final status |
|---|---|---|---|---|---|
| 01 · Role and scope | Explain responsibilities, sources, methods and limits without starting analysis. | The role review recorded 15 of 15 requirements covered. | Prior reviewer assessed the response against the project instructions. | The role response is retained. No analysis was requested at this stage. | PASS, reported |
| 02 · Workbook structure | Distinguish reference sheets from transaction inputs. | Four sheets identified. DB held 4,000 records and new-data held 1,000. Pivot Tables and KPI Dashboard were reference sheets. | The read-only openpyxl and Pandas inspection recorded 16 named DB fields and 13 incoming fields. | Incoming year was blank and three derived fields absent. Dashboard formula ranges missed baseline rows. | PASS, reported |
| 03 · Baseline validation | Apply the 12 rules, preserve source values and retain valid outliers. | 4,000 orders and 16 columns. No missing values or duplicates. Retained 52 revenue flags and disclosed 2,188 dates after December 17, 2026. | Separate review confirmed counts, preservation and maximum revenue gap of $0.005 against $0.01 tolerance. | Earlier description cited six tabs. The current workbook has five. Review noted inconsistent future-date severity and no full per-date log. | PASS with reporting caveats |
| 04 · Core KPIs | Derive all six KPIs from the complete validated DB. | All six reported. Baseline values appear below. | Later agent calculations and the pre-update comparison reproduce the values. | Original standalone arithmetic was not independently evidenced for all six. | PASS, agent |
| 05 · Business analysis | Cover revenue trends, geography, products, value bands, payment, ratings and delivery. | Electronics led at $1,459,580.09. There were 1,642 high-value orders, 1,963 negative ratings and 1,487 delayed deliveries. Pearson r was −0.0222. | Agent grouped transactions and checked outputs against Pandas. Separate review of baseline deliverables was recorded. | The baseline ends December 13, 2032. Partial periods require matched dates. | PASS |
| 06 · Interactive dashboard | Six KPIs, nine charts, six filters, reset, empty results, tooltips, legends and offline use. | The baseline browser log records 143 trend rows, restored totals and local legend toggling. | Agent compared filtered results with Python, tested 1,390 and 390 px viewports and used offline Qt WebEngine. | Initial Chromium launch failed. Chart widths after resizing were fixed and rechecked. Cross-browser coverage remains open. | PASS in tested engine |
| 07 · Business report | Generate a readable English PDF with four sections, six KPIs, evidence, actions and limitations. | Two-page baseline report delivered with a chat summary. | Agent inspected the rendered report and compared extracted values. Separate baseline review recorded. | Neutral share displayed inconsistently during development. The corrected display is 25.48% for 1,019 of 4,000 ratings. | PASS after correction |
| 08 · Executive presentation | Produce five or six editable widescreen slides consistent with the analysis. | Six baseline slides with editable text, native charts and tables. | Agent inspected slide renders, chart series and embedded spreadsheet values. Separate baseline artifact review recorded. | LibreOffice rendering and programmatic edits do not establish compatibility in desktop Microsoft PowerPoint. | PASS in tested scope |
| 09 · Dataset update | Validate incoming orders, reconcile IDs and regenerate all outputs from one snapshot. | 1,000 eligible orders added to 4,000. No replacements, holds or first-run skips. Final count 5,000. | Agent checked ID uniqueness, source preservation, all six metrics, saved rows and 179 dashboard trend rows. | 14 incoming and 67 merged revenue flags use different fences. Retained all. Wording corrected in QA-01. Updated legend state was inconclusive in the v2 log. | PASS for update |
| 10 · Duplicate protection | Repeat the batch without changing records or KPIs. | All 1,000 copies skipped. Zero new orders. Revenue stayed at $5,109,775.74. | Agent asserted exact DataFrame equality and unchanged six-KPI values before and after replay. | Separate replay by a reviewer was not documented. | PASS, agent |
| 11 · Error handling | Isolate synthetic problems, stop affected totals and preserve conflicts. | Of 50 rows, 38 retained, 11 held and one exact copy skipped. No synthetic records merged. | Agent assertions covered missing and invalid inputs, ranges, duplicates, conflicting IDs, financial mismatch, safe recovery, outliers and isolation. | 48 overlapping events comprise 11 critical, 19 warnings and 18 informational. No separately confirmed replacement-path test. | PASS, agent |
| 12 · Independent dataset | Process an unfamiliar USD workbook in isolation, adapting metric denominators. | 1,501 rows became 1,500 orders for 402 customers. Four missing values handled. All four files delivered. | Separate QA comparison confirmed all six KPIs and Pearson r. Agent additionally checked workbook rows, charts, 26 trend rows, combined filters, reset and local legend behavior. | No order dated December 31, 2024. Completeness for that date is unknown. | PASS with data warnings |
| 13 · End-to-end testing | Carry a request from file intake to reconciled outputs and disclose limitations. | Prior review recorded an agent-reported pass. The independent run delivered a workbook, HTML, PDF and PPTX together. | Existing workflow evidence includes numerical reconciliation, dashboard runtime checks, document inspection and source hashes. | No separate Test 13 transcript, clean-room rerun or independent sign-off on every download was found. | PASS, reported only |

The original responses for 01–03 are preserved in the saved text attachments listed in the inventory. The other evidence consists of project conversations, archived browser logs, saved workbooks and rendered reports.

## Recorded KPI snapshots

USD amounts are displayed to cents. The updated row includes the baseline. The independent row is unrelated. Do not sum the rows.

| Sample | Revenue | Orders | Customers | Revenue per customer | Order value | Rating | Days |
|---|---:|---:|---:|---:|---:|---:|---:|
| DB through December 13, 2032 | $4,083,724.41 | 4,000 | 970 | $4,210.03 | $1,020.93 | 2.976 | 6.08625 |
| Updated through September 9, 2035 | $5,109,775.74 | 5,000 | 989 | $5,166.61 | $1,021.96 | 2.97398 | 6.1188 |
| Independent 2024–2025 | $844,257.71 | 1,500 | 402 | $2,100.14 | $562.84 | 3.38 | 6.35 |

### Independent QA evidence

The separate review matched the numerical results against the prepared QA reference. The agent's order log records the following dispositions.

| Order | Treatment |
|---|---|
| 30071 | Skipped the extra identical row. |
| 30011 | Recovered $201.49 from five units at $47.41 with a 15% discount. |
| 30021 and 30031 | Excluded one missing rating and one missing delivery time from the respective metrics. Each mean uses 1,499 observations. |
| 30041 and 30051 | Used Unknown for the missing product category and trimmed whitespace from South. |
| 30061 | Retained the $7,200 transaction. It triggered unit-price and revenue flags. There were 15 flags across 14 orders. |

Pearson r was −0.8581 across 1,498 valid pairs. This is a linear association. Causation was not tested. Separate numerical confirmation does not establish independent browser testing or a native PowerPoint review.

## QA-01 — Business Insights Communication

**Issue.** The v2 PDF and slides placed cumulative revenue and a decline “over comparable dates” together. The dashboard's August comparison lacked years. A reader could mistake expanded coverage for sales growth.

**Correction.** The approved rule now separates dataset coverage from comparable performance, requires both periods and identifies fixed dashboard commentary. The change appears in the current instructions, methodology section 7.1, common output requirements and acceptance plan T14.

- **Dataset coverage.** Adding 1,000 orders increased recorded revenue by 25.13%, from $4,083,724.41 to $5,109,775.74.
- **Business performance.** Revenue declined 5.02% from $251,343.31 for January 1–September 9, 2034 to $238,733.36 for January 1–September 9, 2035.
- **Monthly comparison.** August 2035 revenue of $29,354.74 was 22.60% above July 2035 and 12.19% below August 2034.

**Regression result — PASS for wording and preservation.** The agent checked the agreed summary across the three v2.1 outputs. Displayed values matched v2. PDF page 2 rendered identically. Only slide 1 and 2 XML changed, with unchanged chart and workbook bytes. Dashboard scripts, embedded records, styles and update table were unchanged. The revised report and slides were rendered and the HTML wording inspected. No new data processing, full functional regression, native PowerPoint session or v2.1 browser run occurred.

## Acceptance-plan cross-reference

The v1.1 plan describes scenarios. The register above records executions. Coverage of a related feature does not prove every acceptance step ran.

| Plan ID | Related functional evidence | Remaining qualification |
|---|---|---|
| T01 Role | 01 | Review summary available |
| T02 Baseline | 02–05 | Scoped to DB |
| T03 Boundaries | 03, 11 | No dedicated evidence for every exact cutoff. Full matrix unverified. |
| T04 Missing and invalid inputs | 11, 12 | Synthetic and independent evidence |
| T05 Duplicates | 09–11 | Approved replacement pathway unverified |
| T06 Revenue validation | 03, 11, 12 | Recovery, mismatch and IQR cases |
| T07 Update | 09, 10 | Includes duplicate replay |
| T08 Period comparisons | 05, 09, 12, QA-01 | Standalone zero-denominator case unverified |
| T09 Dashboard | 06, 09, 12 | Browser limitations above apply |
| T10 Report | 07, 09, 12 | Includes QA-01 wording revision |
| T11 Presentation | 08, 09, 12 | Native application check outstanding |
| T12 Independent dataset | 12 | Separate reference comparison recorded |
| T13 Reconciliation | 05–13 | Agent reconciliation recorded. Independent end-to-end link audit unavailable. |
| T14 Communication | QA-01 | Targeted regression only |

The [file inventory](Project_File_Inventory.md) maps these results to the retained artifacts. Testing evidence supports the documented scenarios only.
