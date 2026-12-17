/*
PROJECT: Sales KPI & Reporting Automation
SOURCE: Workflow 03 — Management Reporting
PURPOSE: Selected JavaScript examples for a public GitHub portfolio.

These examples are based on the two Code nodes supplied for Workflow 03.
The employee email field has intentionally been excluded from the
public missing-submissions example to avoid exposing personal contact data.

IMPORTANT:
- These snippets depend on data supplied by upstream n8n nodes.
- They are portfolio examples, not standalone applications.
- The complete workflow JSON and live spreadsheet references remain private.
*/


// ============================================================
// 1. MISSING SUBMISSION DETECTION
// Source: Check Missing Submissions Code node
// Demonstrates: date-based filtering, Set lookups, active-employee
//               filtering, missing-record detection, and rate calculation.
//
// n8n-specific inputs in the original workflow:
// - Get Employees
// - Get Team Records
// ============================================================

function identifyMissingSubmissions(employees, records, reportingWeek) {
  // Include only active employees in the Sales department.
  const activeEmployees = employees.filter(employee =>
    String(employee.Status).trim().toLowerCase() === "active" &&
    String(employee.Department).trim().toLowerCase() === "sales"
  );

  // Keep records for the reporting week being checked.
  const weeklyRecords = records.filter(record =>
    record.Reporting_Week === reportingWeek
  );

  // Set provides efficient lookup of employees who submitted a report.
  const submittedIds = new Set(
    weeklyRecords.map(record => record.Employee_ID)
  );

  const submittedEmployees = activeEmployees.filter(employee =>
    submittedIds.has(employee.Employee_ID)
  );

  const missingEmployees = activeEmployees.filter(employee =>
    !submittedIds.has(employee.Employee_ID)
  );

  const totalEmployees = activeEmployees.length;
  const submittedCount = submittedEmployees.length;
  const missingCount = missingEmployees.length;

  const submissionRate = totalEmployees > 0
    ? submittedCount / totalEmployees
    : 0;

  return {
    Reporting_Week: reportingWeek,
    Department: "Sales",
    Total_Employees: totalEmployees,
    Submitted_Count: submittedCount,
    Missing_Count: missingCount,
    Submission_Rate: submissionRate,

    Submitted_Employees: submittedEmployees.map(employee => ({
      Employee_ID: employee.Employee_ID,
      Employee_Name: employee.Employee_Name
    })),

    // Personal email addresses are deliberately not included
    // in this public portfolio example.
    Missing_Employees: missingEmployees.map(employee => ({
      Employee_ID: employee.Employee_ID,
      Employee_Name: employee.Employee_Name
    }))
  };
}


// ============================================================
// 2. DYNAMIC REPORTING WEEK
// Source: Check Missing Submissions Code node
// Demonstrates: timezone-aware date handling with Luxon in n8n.
// ============================================================

// In the original n8n Code node:
const reportingWeek = $now
  .setZone("Europe/Chisinau")
  .startOf("week")
  .minus({ weeks: 1 })
  .toISODate();


// ============================================================
// 3. TEAM KPI AGGREGATION
// Source: Team Performance Data Code node
// Demonstrates: Map-based grouping, reduce-based aggregation,
//               dynamic KPI target calculation, and derived metrics.
//
// n8n-specific inputs in the original workflow:
// - Get Team Records
// - Get KPI Targets
// - Get Employees
// ============================================================

function aggregateTeamPerformance(records, targets, employees) {
  // Count active Sales employees for team-level target calculations.
  const activeEmployees = employees.filter(employee =>
    String(employee.Status).trim().toLowerCase() === "active" &&
    String(employee.Department).trim().toLowerCase() === "sales"
  );

  const teamSize = activeEmployees.length;

  if (teamSize === 0) {
    throw new Error("No active sales employees found");
  }

  // Build a lookup table for weekly KPI targets.
  const targetMap = new Map(
    targets.map(target => [
      target.Metric,
      Number(target.Weekly_Target)
    ])
  );

  const metrics = [
    "New Leads Contacted",
    "Calls / Meetings Completed",
    "Deals Closed",
    "Revenue Generated ($)",
    "Qualified Leads",
    "New Opportunities Created",
    "Deals Lost",
    "Proposals Sent"
  ];

  const kpiNames = {
    "New Leads Contacted": "Leads KPI",
    "Calls / Meetings Completed": "Meetings KPI",
    "Deals Closed": "Deals KPI",
    "Revenue Generated ($)": "Revenue KPI",
    "Qualified Leads": "Qualified Leads KPI",
    "New Opportunities Created": "Opportunities KPI"
  };

  // Validate targets used in KPI achievement calculations.
  for (const metric of Object.keys(kpiNames)) {
    if (
      !Number.isFinite(targetMap.get(metric)) ||
      targetMap.get(metric) <= 0
    ) {
      throw new Error(`Invalid KPI target: ${metric}`);
    }
  }

  // Group Sales records by reporting week.
  const weeklyGroups = new Map();

  for (const record of records) {
    if (
      String(record.Department).trim().toLowerCase() !== "sales"
    ) {
      continue;
    }

    const week = record.Reporting_Week;

    if (!weeklyGroups.has(week)) {
      weeklyGroups.set(week, []);
    }

    weeklyGroups.get(week).push(record);
  }

  const output = [];

  // Calculate totals and KPI achievement for each week.
  for (const [week, rows] of weeklyGroups) {
    const result = {
      Record_ID: `WEEK_${week}`,
      Reporting_Week: week,
      Department: "Sales",
      Team_Size: teamSize,
      Employees_Reported: new Set(
        rows.map(row => row.Employee_ID)
      ).size
    };

    // Sum actual team performance metrics.
    for (const metric of metrics) {
      result[metric] = rows.reduce(
        (sum, row) => sum + Number(row[metric]),
        0
      );
    }

    // Calculate team targets and KPI achievement ratios.
    for (const [metric, kpiName] of Object.entries(kpiNames)) {
      const teamTarget = targetMap.get(metric) * teamSize;

      result[`${metric} Target`] = teamTarget;
      result[kpiName] = result[metric] / teamTarget;
    }

    // Calculate Win Rate.
    const closed = result["Deals Closed"];
    const lost = result["Deals Lost"];
    const revenue = result["Revenue Generated ($)"];

    result["Win Rate"] =
      closed + lost > 0
        ? closed / (closed + lost)
        : null;

    // Calculate Average Deal Size.
    result["Average Deal Size"] =
      closed > 0 ? revenue / closed : null;

    output.push(result);
  }

  return output.sort((a, b) =>
    a.Reporting_Week.localeCompare(b.Reporting_Week)
  );
}


/*
PORTFOLIO NOTES
1. Missing submission detection compares active Sales employees against
   submitted weekly records using a Set of Employee_ID values.
2. Reporting week is calculated dynamically using the Europe/Chisinau
   timezone and the previous Monday-to-Sunday reporting period.
3. Team records are grouped by reporting week using Map.
4. Actual KPI values are aggregated with reduce().
5. Team targets are calculated from per-employee targets multiplied
   by the active team size.
6. Win Rate and Average Deal Size are calculated from aggregated totals.

The missing-submissions sample intentionally omits employee email
addresses. The original private workflow may use email addresses
for notifications; do not publish real employee contact information.
*/
