# W9: Projects — Functional Requirements

> ERPNext-MERN · 15 DocTypes (10 standalone, 5 child) · 10 requirements

## Overview

Project delivery: projects, tasks with dependencies, timesheets with billing and costing, project updates, templates, activity types and costs, settings.

## Requirements

### PJ-01: Activity Cost [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-01 |
| Requirement Name | Activity Cost |
| Module | Projects / DocType Activity Cost |
| Priority | P1 |
| Actor | Projects User |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/activity_cost.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\activity_cost\activity_cost.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Activity Cost records in the Projects module. Each record shall be named per rule `PROJ-ACC-.#####`. Required fields: `activity_type` (Activity Type). References: `activity_type` → Activity Type; `employee` → Employee; `department` → Department. The system shall reject the record with `Employee + Activity Type required` when the rule fails. The system shall reject the record with `Rates cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Activity Cost, WHEN required fields (activity_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Activity Cost violating the rule, WHEN it is saved, THEN the system blocks with "Employee + Activity Type required"<br>- GIVEN a Activity Cost violating the rule, WHEN it is saved, THEN the system blocks with "Rates cannot be negative" |
| System Impact | table `activity_cost` in service `projects`; controller `services/projects/controllers/activity_cost.js` |

### PJ-02: Activity Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-02 |
| Requirement Name | Activity Type |
| Module | Projects / DocType Activity Type |
| Priority | P1 |
| Actor | System Manager, Projects User, HR Manager |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/activity_type.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\activity_type\activity_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Activity Type records in the Projects module. Each record shall be named per rule `field:activity_type`. Required fields: `activity_type` (Activity Type). Flags: `disabled`. Business logic hooks executed on the document pipeline: autoname. Data model: 5 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Activity Type, WHEN required fields (activity_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `activity_type` in service `projects`; controller `services/projects/controllers/activity_type.js` |

### PJ-03: Project [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-03 |
| Requirement Name | Project |
| Module | Projects / DocType Project |
| Priority | P1 |
| Actor | Projects Manager, Projects User |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/project.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\project\project.py` — 32 class members, 36 module functions; lifecycle hooks pending port: onload, before_print, after_insert, on_trash, after_rename; whitelisted: get_cost_center_name, create_duplicate_project, create_kanban_board_if_not_exists, get_project_tasks, set_project_status, update_costing_and_billing |
| Description | The system shall maintain Project records in the Projects module. Each record shall be named per rule `naming_series:`. Required fields: `project_name` (Project Name), `company` (Company), `naming_series` (Series). References: `project_type` → Project Type; `project_template` → Project Template; `department` → Department; `customer` → Customer; `sales_order` → Sales Order; `company` → Company; `cost_center` → Cost Center; `holiday_list` → Holiday List. Child tables: `users` (Project User). Flags: `collect_progress`. The system shall reject the record with `Expected End Date cannot be before Expected Start Date` when the rule fails. Reads/writes other doctypes: `Task`, `Project`. Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 71 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Project, WHEN required fields (project_name, company, naming_series) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Project violating the rule, WHEN it is saved, THEN the system blocks with "Expected End Date cannot be before Expected Start Date" |
| System Impact | table `project` in service `projects`; controller `services/projects/controllers/project.js` |

### PJ-04: Project Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-04 |
| Requirement Name | Project Template |
| Module | Projects / DocType Project Template |
| Priority | P1 |
| Actor | System Manager, Projects Manager |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/project_template.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\project_template\project_template.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Project Template records in the Projects module. Each record shall be named per rule `Prompt`. Required fields: `tasks` (Tasks). References: `project_type` → Project Type. Child tables: `tasks` (Project Template Task). Flags: `disabled`. The system shall reject the record with `Task rows need subject or task` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 3 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Project Template, WHEN required fields (tasks) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Project Template violating the rule, WHEN it is saved, THEN the system blocks with "Task rows need subject or task" |
| System Impact | table `project_template` in service `projects`; controller `services/projects/controllers/project_template.js` |

### PJ-05: Project Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-05 |
| Requirement Name | Project Type |
| Module | Projects / DocType Project Type |
| Priority | P1 |
| Actor | System Manager, Projects Manager |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/project_type.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\project_type\project_type.py` — 1 class members, 0 module functions; lifecycle hooks pending port: on_trash |
| Description | The system shall maintain Project Type records in the Projects module. Each record shall be named per rule `field:project_type`. Required fields: `project_type` (Project Type). Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Project Type, WHEN required fields (project_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `project_type` in service `projects`; controller `services/projects/controllers/project_type.js` |

### PJ-06: Project Update [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-06 |
| Requirement Name | Project Update |
| Module | Projects / DocType Project Update |
| Priority | P0 |
| Actor | Projects User |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/project_update.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\project_update\project_update.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Project Update records in the Projects module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `project` (Project). References: `project` → Project; `amended_from` → Project Update. Child tables: `users` (Project User). Flags: `sent`. The system shall reject the record with `Project is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 9 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Project Update, WHEN required fields (project) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Project Update violating the rule, WHEN it is saved, THEN the system blocks with "Project is required"<br>- GIVEN a submitted Project Update, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `project_update` in service `projects`; controller `services/projects/controllers/project_update.js` |

### PJ-07: Projects Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-07 |
| Requirement Name | Projects Settings |
| Module | Projects / DocType Projects Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/projects_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\projects_settings\projects_settings.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Projects Settings records in the Projects module. Flags: `ignore_user_time_overlap`, `ignore_employee_time_overlap`, `fetch_timesheet_in_sales_invoice`. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a valid Projects Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Projects Settings |
| System Impact | table `projects_settings` in service `projects`; controller `services/projects/controllers/projects_settings.js` |

### PJ-08: Task [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-08 |
| Requirement Name | Task |
| Module | Projects / DocType Task |
| Priority | P1 |
| Actor | Projects User, HR Manager |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/task.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\task\task.py` — 47 class members, 10 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: check_if_child_exists, set_multiple_status, make_timesheet, get_children, add_node, add_multiple_tasks |
| Description | The system shall maintain Task records in the Projects module. Each record shall be named per rule `TASK-.YYYY.-.#####`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `subject` (Subject). References: `project` → Project; `issue` → Issue; `type` → Task Type; `parent_task` → Task; `department` → Department; `company` → Company; `completed_by` → User. Child tables: `depends_on` (Task Depends On). Flags: `is_group`, `is_milestone`, `is_template`. The system shall reject the record with `Expected End Date cannot be before Expected Start Date` when the rule fails. The system shall reject the record with `Task cannot depend on itself` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 51 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Task, WHEN required fields (subject) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Task violating the rule, WHEN it is saved, THEN the system blocks with "Expected End Date cannot be before Expected Start Date"<br>- GIVEN a Task violating the rule, WHEN it is saved, THEN the system blocks with "Task cannot depend on itself" |
| System Impact | table `task` in service `projects`; controller `services/projects/controllers/task.js` |

### PJ-09: Task Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-09 |
| Requirement Name | Task Type |
| Module | Projects / DocType Task Type |
| Priority | P1 |
| Actor | System Manager, Projects Manager, HR Manager |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/task_type.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\task_type\task_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Task Type records in the Projects module. Each record shall be named per rule `Prompt`. Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a valid Task Type, WHEN saved, THEN it is persisted and readable via /api/resource/Task Type |
| System Impact | table `task_type` in service `projects`; controller `services/projects/controllers/task_type.js` |

### PJ-10: Timesheet [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PJ-10 |
| Requirement Name | Timesheet |
| Module | Projects / DocType Timesheet |
| Priority | P0 |
| Actor | Projects User, Manufacturing User, Employee, Accounts User |
| Source | ERPNext Projects module — doctype spec `projects/doctypes/timesheet.json` + ported controller |
| Python Source | `erpnext\erpnext\projects\doctype\timesheet\timesheet.py` — 37 class members, 13 module functions; lifecycle hooks pending port: before_update_after_submit, on_update_after_submit, on_cancel, on_submit; whitelisted: get_projectwise_timesheet_data, get_timesheet_detail_rate, get_timesheet_data, make_sales_invoice, get_activity_cost, get_events |
| Description | The system shall maintain Timesheet records in the Projects module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `time_logs` (Time Sheets). References: `company` → Company; `sales_invoice` → Sales Invoice; `employee` → Employee; `department` → Department; `user` → User; `amended_from` → Timesheet; `parent_project` → Project; `customer` → Customer; `currency` → Currency. Child tables: `time_logs` (Timesheet Detail). The system shall reject the record with `To Time cannot be before From Time in time logs` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 37 spec fields — see Data Model §Projects. |
| Acceptance Criteria | - GIVEN a new Timesheet, WHEN required fields (naming_series, time_logs) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Timesheet violating the rule, WHEN it is saved, THEN the system blocks with "To Time cannot be before From Time in time logs"<br>- GIVEN a submitted Timesheet, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `timesheet` in service `projects`; controller `services/projects/controllers/timesheet.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Dependent Task** (`dependent_task`) — child rows
- **Project Template Task** (`project_template_task`) — child rows
- **Project User** (`project_user`) — child rows
- **Task Depends On** (`task_depends_on`) — child rows
- **Timesheet Detail** (`timesheet_detail`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (2):

- Completed Projects
- Project Summary

**Module Onboarding** (1):

- Plan and deliver projects

**Number Card** (3):

- Non Completed Tasks
- Open Projects
- Timesheet Working Hours

**Report** (5):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Daily Timesheet Summary | Script Report | Timesheet | .py script | Projects User, HR User, Manufacturing User, Accounts User | not ported |
| Delayed Tasks Summary | Script Report | Task | .py script | Projects User, Projects Manager | not ported |
| Project Summary | Script Report | Project | .py script | Projects User, Projects Manager | not ported |
| Project wise Stock Tracking  | Script Report | Project | .py script | Projects User, Projects Manager | not ported |
| Timesheet Billing Summary | Script Report | Timesheet | .py script | Projects User, Employee, Accounts User, Manufacturing User, HR User, Employee Self Service | not ported |

**Sidebar** (1):

- Projects

**Web Form** (1):

- Task

**Workspace** (1):

- Projects

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `projects/utils.py` | 1 | — |
