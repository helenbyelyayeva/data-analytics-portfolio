# Sales KPI & Reporting Automation

An automated weekly KPI collection, validation, processing, and reporting system built with **n8n, Google Sheets, Google Forms, Gmail, JavaScript, and Google Sheets API**.

The project automates the sales department's weekly performance reporting process — from collecting employee submissions to generating individual KPI reports, consolidating team performance, and notifying management.

🔗 View the interactive Google Sheets dashboard: 
[Sales KPI & OKR Tracker](https://docs.google.com/spreadsheets/d/1IFo7AmYZion9w_P4M1rPAxaJ4xVA0y76wmIkOAnLxoI/edit?usp=sharing)

---

## 1. Project Overview

The system was designed to reduce manual reporting, standardize KPI tracking, prevent duplicate records, and provide management with structured weekly performance insights.

It consists of four interconnected workflows:

- **Workflow 01 — Weekly KPI Distribution:** Automatically sends weekly reporting instructions and a Google Form link to employees.
- **Workflow 02 — Data Processing & Validation:** Collects submissions, validates records, identifies employees, removes duplicates, updates existing records, and creates individual employee sheets when needed.
- **Workflow 03 — Management Reporting:** Aggregates employee performance, calculates team KPIs, updates the management dashboard, and checks missing submissions.
- **Workflow 00 — Error Handling:** Captures workflow execution failures and sends email notifications.

## 2. System Architecture

### Workflow 01 — Weekly KPI Distribution

**Schedule:** Friday, 14:00.

1. Schedule Trigger initiates the workflow.
2. Gmail sends a weekly reporting email to the sales team.
3. The email contains reporting instructions, the submission deadline, and a link to the Google Form.

![Weekly Email Distribution](screenshots/Workflow%20Architecture/01%20—%20Weekly%20Email%20Distribution.png)

### Workflow 02 — Data Processing & Validation

**Schedule:** Monday, 10:00.

This workflow processes submitted KPI records and distributes them across employee-specific sheets.

**Processing logic:**

1. Retrieve Google Form responses, employee records, and spreadsheet metadata.
2. Match employee submissions against the employee directory.
3. Normalize reporting dates and submission timestamps.
4. Validate employee information, reporting periods, and KPI values.
5. Separate invalid submissions and log validation errors.
6. Generate unique record IDs using Employee ID and Reporting Week.
7. Deduplicate submissions, retaining the latest valid record for each employee and reporting week.
8. Prepare employee records and check whether individual sheets already exist.
9. Create missing employee sheets using a predefined template.
10. Insert or update employee records in Google Sheets.
11. Prepare team-level records and update the consolidated reporting data.

![Weekly Data Processing](screenshots/Workflow%20Architecture/02%20—%20Weekly%20Data%20Processing.png)


**Data handling:**

- Valid records are inserted or updated in the corresponding employee sheets.
- Existing employee sheets are reused rather than recreated.
- Missing employee sheets are created automatically.
- Invalid records are excluded from KPI calculations and stored in a dedicated Validation Log.
- Duplicate submissions are resolved using the latest submission timestamp.

### Workflow 03 — Management Reporting

This workflow consolidates employee-level performance data into a team reporting structure.

**Processing logic:**

1. Retrieve employee KPI records, employee information, and KPI targets.
2. Filter active employees belonging to the Sales department.
3. Aggregate employee results by reporting week.
4. Calculate actual performance against team targets.
5. Calculate team-level Win Rate and Average Deal Size.
6. Update the Management Dashboard.
7. Identify employees who have not submitted their weekly reports.
8. Generate and email a management summary.

![Management Reporting](screenshots/Workflow%20Architecture/03%20—%20Management%20Reporting.png)

**Management reporting includes:**

- Total employees.
- Reports submitted.
- Missing reports.
- Submission rate.
- Weekly KPI achievement.
- Revenue performance against targets.

### Workflow 00 — Error Handling

A dedicated error-handling workflow captures execution failures across the automation system.

When a workflow execution fails, the system sends an automated email notification containing:

- Workflow name.
- Failed node.
- Error message.
- Execution ID.
- Detection timestamp.

![Global Error Handler](screenshots/Workflow%20Architecture/00%20—%20Global%20Error%20Handler.png)

This provides visibility into technical failures and helps identify issues requiring investigation.

---

## 3. KPI Metrics

The system tracks eight operational sales metrics:

| Metric | Description |
|---|---|
| New Leads Contacted | Number of new leads contacted |
| Calls / Meetings Completed | Completed sales interactions |
| Deals Closed | Successfully closed deals |
| Revenue Generated ($) | Total generated revenue |
| Qualified Leads | Number of qualified leads |
| New Opportunities Created | Newly created sales opportunities |
| Deals Lost | Number of lost deals |
| Proposals Sent | Number of submitted proposals |

### Performance Calculations

The system calculates individual and team-level KPI achievement.

**KPI Achievement:**

`Actual Performance / KPI Target × 100%`

**Win Rate:**

`Deals Closed / (Deals Closed + Deals Lost) × 100%`

**Average Deal Size:**

`Revenue Generated / Deals Closed`

Team KPI targets are calculated by multiplying individual weekly targets by the number of active sales employees.

### Employee KPI Tracker — Table

![Employee KPI Tracker Table](screenshots/Employee%20KPI%20Tracker%20—%20table.png)

### Employee KPI Tracker — Charts

![Employee KPI Tracker Charts](screenshots/Employee%20KPI%20Tracker%20—%20charts.png)

---

## 4. Google Sheets Reporting Structure

The automation maintains several interconnected reporting sheets:

| Sheet | Purpose |
|---|---|
| Employees | Employee directory and department information |
| KPI Targets | Weekly performance targets |
| Team Records | Consolidated employee reporting data |
| Employee Sheets | Individual weekly performance records |
| Management Dashboard | Aggregated team performance |
| Validation Log | Invalid submissions and validation errors |

Individual employee sheets are generated dynamically from a predefined template.

### Dashboard & Visualization

The project includes individual and management-level reporting dashboards.

**Individual dashboards:**
- Weekly KPI achievement.
- Win Rate dynamics.
- Weekly revenue.
- Average Deal Size.

**Management dashboard:**
- Weekly team KPI achievement.
- Revenue versus target.
- Consolidated team performance.

Conditional formatting highlights KPI achievement levels, making performance gaps and target attainment easier to identify.

---

## 5. Data Validation & Error Management

The validation logic includes:

- Employee identification and duplicate name matching.
- Employee activity status.
- Reporting week format and Monday-start requirement.
- Submission timestamp validation.
- Numeric KPI validation.
- Negative value detection.
- Duplicate submission identification.

### Validation Log

![Validation Log](screenshots/Validation%20Log.png)

Invalid records are excluded from the reporting process and stored in a separate Validation Log with the corresponding error messages.

Technical workflow failures are handled separately through the dedicated Error Handling workflow.

---

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| n8n | Workflow orchestration and automation |
| Google Forms | Employee KPI data collection |
| Google Sheets | Data storage and reporting |
| Google Sheets API | Spreadsheet metadata retrieval and dynamic sheet creation |
| Gmail | Automated emails and notifications |
| JavaScript | Data processing, validation, deduplication, and KPI calculations |

---

## 7. Testing & Verification

The workflows were tested using sample employee submissions and multiple reporting scenarios.

The following behaviors were verified:

- Successful processing of valid KPI submissions.
- Updating existing employee records.
- Creating missing employee sheets automatically.
- Preventing duplicate weekly records.
- Retaining the latest valid submission.
- Identifying unknown employees.
- Detecting invalid KPI values.
- Detecting invalid reporting weeks.
- Recording validation errors in the Validation Log.
- Generating individual and consolidated team reports.
- Calculating KPI achievement and performance metrics.
- Identifying missing employee submissions.
- Sending management reporting emails.
- Sending automated technical error notifications.

---

## 8. Security & Reproducibility

Sensitive credentials and personal information have been excluded from the public repository.

The workflow exports are provided for technical review and are not intended to run without configuration.

To reproduce the system, a user would need to:

1. Set up an n8n instance.
2. Connect their own Google account and configure credentials.
3. Create the required Google Forms and spreadsheet structure.
4. Configure spreadsheet IDs, email recipients, and workflow references.
5. Import the workflows and adjust node configurations.
6. Activate the workflows and configure their schedules.

**Note:** The repository demonstrates the automation architecture, JavaScript implementation, processing logic, and reporting structure. It does not contain reusable access to the original Google Workspace environment.

---

## 9. Project Outcome

Developed an interconnected reporting automation system that replaces a manual weekly sales KPI reporting process with automated data collection, validation, employee-level record management, team performance aggregation, and management notifications.

The project demonstrates practical experience with workflow automation, JavaScript-based data processing, API integration, error handling, and business reporting.