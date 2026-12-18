# Project file inventory

The public-facing extension lives in `ai-agent/` under the original Sales Performance Dashboard folder. The original README and dashboard are not replaced. The release archive includes a separate private folder; do not commit it by default.

## Active configuration

| File | Status |
|---|---|
| [agent_instructions.txt](agent_instructions.txt) | Exact final exported Project Instructions, including the approved communication rule. |
| [knowledge/analytics_methodology.txt](knowledge/analytics_methodology.txt) | Approved v1.1 analytics and validation rules. Source filename: analytics_methodology_v1_1 (1).txt. |
| [knowledge/output_requirements.txt](knowledge/output_requirements.txt) | Approved v1.1 output requirements. Source filename: output_requirements_v1_1.txt. |
| [knowledge/agent_test_cases.txt](knowledge/agent_test_cases.txt) | Approved v1.1 acceptance plan. Source filename: agent_test_cases_v1_1.txt. |
| [docs/uk/project_setup_guide.txt](docs/uk/project_setup_guide.txt) | Original Ukrainian guide, unchanged. |
| [Agent_Architecture.png](Agent_Architecture.png) and [Agent_Architecture.mmd](Agent_Architecture.mmd) | Visual architecture and editable Mermaid source. |
| [Testing_Results.md](Testing_Results.md) | Consolidated functional testing and QA-01 evidence. |
| [Release_Review.md](Release_Review.md) | Separate final packaging and numerical review. |

The three knowledge files have their canonical unversioned filenames so the exact instructions and original setup guide can reference them correctly. Their approved contents are unchanged.

## Public-facing examples

The `examples/independent/` folder contains a synthetic test workbook, validated Excel output, HTML dashboard, PDF report, editable presentation and a preview rendered from the actual PDF. Review synthetic sample sharing before publishing.

## Private project files in the release archive

| Folder | Retained evidence |
|---|---|
| reference/ | Original workbook, original README, visual reference and Apps Script. |
| examples/baseline/ | DB_Validated_v1_1.xlsx, Sales_Dashboard_v1.html, Sales_Report_v1.pdf, Sales_Overview_v1.pptx. |
| examples/updated/ | Sales_Updated_v2.xlsx and corrected v2.1 HTML, PDF and PowerPoint. |
| tests/ | Error_Handling_Test_v2.xlsx, an isolated synthetic test file. |
| documentation/ | Detailed agent overview and original generated file inventory for provenance. |

The updated workbook is still v2: the v2.1 changes concerned reporting language only. Superseded instructions, pre-correction v2 reporting files, duplicate copies, private answer keys and macOS metadata are intentionally not part of the release. Historical files remain in the user's original archive and earlier project records.

## Evidence and unresolved checks

The consolidated test record includes the role response, baseline validation, KPI calculations, analysis, generated outputs, dataset update, duplicate replay, error handling, the independent dataset and a reported end-to-end scenario. Some original conversations and runtime logs are not included in this package. Exact-boundary acceptance coverage, confirmed conflict replacement, wider browser compatibility and native Microsoft PowerPoint testing are not fully verified. No one-command agent runner or automated test suite is provided.
