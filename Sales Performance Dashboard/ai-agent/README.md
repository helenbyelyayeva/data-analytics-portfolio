# AI Sales Performance Analyst

A reusable, manually triggered ChatGPT Project that turns sales transaction files into validated data, interactive dashboards, business reports and editable executive presentations.

**An AI-powered extension of the [Sales Performance Dashboard](../README.md)**, originally built with Google Sheets, pivot tables, Google Apps Script and JavaScript. The original spreadsheet workflow remains intact.

## Project highlights

- **4,000 → 5,000 orders:** validated an existing dataset and added 1,000 incoming orders, increasing its recorded revenue from $4.08M to $5.11M.
- **Duplicate protection:** a repeated update added zero orders and left the six KPIs unchanged (agent-reported replay).
- **Independent test:** processed a separate synthetic dataset of 1,501 input rows, retained 1,500 orders, handled missing values and a duplicate, and generated all four deliverables.
- **Quality control:** separated changes due to expanded dataset coverage from like-for-like business performance; documented data warnings and untested cases.

## How it works

![Agent architecture: manual input, validation, preparation, analysis, outputs and quality control](Agent_Architecture.png)

The project instructions define the role and workflow. Three knowledge files supply the approved business rules, output specifications and acceptance criteria. Python/Pandas calculates results from actual records rather than fixed answers; one validated snapshot feeds each requested output. The user initiates every run by supplying files and a request.

| Stage | What happens |
|---|---|
| Data validation | Check schema, types, missing values, revenue consistency and duplicate IDs; hold conflicts; flag outliers without automatically deleting them. |
| Analytics | Calculate six KPIs; analyze revenue trends, products, regions, order value, ratings, delivery, payment mix and Pearson correlation. |
| Dataset updates | Validate and append eligible incoming records only on explicit request; skip exact duplicates and reconcile before/after results. |
| Reporting | Produce a validated Excel workbook, an interactive offline HTML dashboard, a PDF report, an editable 5–6-slide PowerPoint and a chat summary. |
| Verification | Reconcile counts, denominators, financial totals, periods and outputs; disclose unavailable checks and limitations. |

**Tools:** ChatGPT Projects · Python · Pandas · NumPy · OpenPyXL / XlsxWriter · Plotly · HTML/CSS/JavaScript · ReportLab · python-pptx.

## Demo — independent synthetic sample

| KPI | Result |
|---|---:|
| Total revenue | $844,257.71 |
| Total orders | 1,500 |
| Revenue per customer | $2,100.14 |
| Average order value | $562.84 |
| Average rating | 3.38 / 5 |
| Average delivery days | 6.35 |

The sample covers January 2024–December 2025, with 402 distinct customers. One missing rating and one missing delivery duration were excluded from their respective calculations. All sample results are illustrative, not actual company performance.

| Artifact | Open or download |
|---|---|
| Interactive dashboard — six KPIs, nine charts, six global filters | [HTML dashboard](https://helenbyelyayeva.github.io/data-analytics-portfolio/Sales%20Performance%20Dashboard/ai-agent/examples/independent/Independent_Dashboard_v1.html) |
| Business report — findings, risks, actions and monitoring KPIs | [PDF report](examples/independent/Independent_Report_v1.pdf) |
| Executive presentation — six editable slides | [PowerPoint](examples/independent/Independent_Overview_v1.pptx) |
| Synthetic input and validated workbook with quality log | [Input XLSX](examples/independent/Independent_Sales_Test.xlsx) · [Validated XLSX](examples/independent/Independent_Validated_v1.xlsx) |

Download the HTML file and open it locally in a browser; GitHub's file viewer does not execute the dashboard. The dashboard contains embedded sample records. Its numeric charts respond to filters; narrative insights remain tied to the labeled full-data scope.

![Preview of the first page of the independent business report](examples/independent/report_preview.png)

## Testing and a key improvement

| Scenario | Records | Recorded revenue | Result |
|---|---:|---:|---|
| Original baseline | 4,000 | $4,083,724.41 | Validated |
| Explicit dataset update | 5,000 | $5,109,775.74 | 1,000 new orders |
| Repeated update | 5,000 | $5,109,775.74 | 1,000 duplicate copies skipped, agent-reported |
| Independent file | 1,500 | $844,257.71 | Validated in isolation |

During testing, an ambiguous revenue headline was identified. The reporting rules were revised to distinguish **+25.13% recorded revenue from added orders** from a **5.02% comparable-period decline** (January 1–September 9, 2035 vs. the same dates in 2034). The three reporting artifacts were corrected without changing their calculation data.

See [Testing Results](Testing_Results.md) for scenario-level evidence and [Release Review](Release_Review.md) for separately recalculated KPIs and artifact checks. The record distinguishes agent-reported checks, separately verified results and open coverage.

## Reproduce the workflow

1. Create a ChatGPT Project and paste [agent instructions](agent_instructions.txt) into its Project Instructions.
2. Upload the current knowledge files: [Analytics Methodology](knowledge/analytics_methodology.txt), [Output Requirements](knowledge/output_requirements.txt), [Acceptance Test Plan](knowledge/agent_test_cases.txt). Each contains the approved v1.1 rules.
3. Upload the [synthetic input](examples/independent/Independent_Sales_Test.xlsx) and request:

   > Analyze Independent_Sales_Test.xlsx as a separate USD dataset. Validate and prepare the data, calculate the six KPIs, evaluate business performance, and generate a standalone interactive HTML dashboard, PDF report and editable PowerPoint presentation. Reconcile all outputs. Do not merge with previous datasets.

4. Review outputs and issue logs against the acceptance plan.

For the original reference workflow, the baseline and incoming sheets come from the original source workbook. The Ukrainian [setup guide](docs/uk/project_setup_guide.txt) describes that workflow.

## Scope and limitations

This is a configured AI-assisted analytics workflow, **not a standalone deployed application, persistent database, scheduled ETL job or multi-agent system**. It requires manual requests, uploaded files and available Python/file-generation tools. The original sample includes future dates. No profitability, forecasting, causal inference or customer segmentation is supported. Browser coverage and native Microsoft PowerPoint verification remain limited. The complete file mapping is in [Project File Inventory](Project_File_Inventory.md).
