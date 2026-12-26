# Module 9: Projects

**15 DocTypes** — 10 standalone, 5 child tables.

## Functional Requirements

Project delivery: projects (tasks, milestones, billing, customer), tasks (dependencies, weights, kanban), timesheets (activity + billing + salary costing), project updates, templates, types, activity types + costs, settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Activity Cost | doc | `PROJ-ACC-.#####` | projects | ✓ |
| Activity Type | doc | `field:activity_type` | projects | ✓ |
| Dependent Task | child | `auto` | projects | — |
| Project | doc | `naming_series:` | projects | ✓ |
| Project Template | doc | `Prompt` | projects | ✓ |
| Project Template Task | child | `auto` | projects | — |
| Project Type | doc | `field:project_type` | projects | ✓ |
| Project Update | submittable | `naming_series:` | projects | ✓ |
| Project User | child | `auto` | projects | — |
| Projects Settings | single | `auto` | projects | ✓ |
| Task | doc | `TASK-.YYYY.-.#####` | projects | ✓ |
| Task Depends On | child | `auto` | projects | — |
| Task Type | doc | `Prompt` | projects | ✓ |
| Timesheet | submittable | `naming_series:` | projects | ✓ |
| Timesheet Detail | child | `auto` | projects | — |

---

### Activity Cost

*standalone — module Projects, service `projects`*
- **Naming:** `PROJ-ACC-.#####`
- What an employee costs and bills per hour for an activity.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `activity_type` | Activity Type | Link | Activity Type | ✓ |  | ✓ |  |  |  |
| 2 | `employee` | Employee | Link | Employee |  |  |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 5 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 6 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `billing_rate` | Billing Rate | Currency |  |  | 0 |  |  |  | per hour |
| 8 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `costing_rate` | Costing Rate | Currency |  |  | 0 |  |  |  | per hour |
| 10 | `title` | title | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/projects/controllers/activity_cost.js`): hooks [validate]

### Activity Type

*standalone — module Projects, service `projects`*
- **Naming:** `field:activity_type`
- A kind of work you track time against, like design or support.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Projects User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `activity_type` | Activity Type | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `costing_rate` | Default Costing Rate | Currency |  |  |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `billing_rate` | Default Billing Rate | Currency |  |  |  |  |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/projects/controllers/activity_type.js`): hooks [autoname]

### Project

*standalone · naming:By "Naming Series" field — module Projects, service `projects`*
- **Naming:** `naming_series:`
- A piece of work with tasks, time and costs.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects Manager | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Projects User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Projects Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Support Team | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `overview_tab` | Overview | Tab Break |  |  |  |  |  |  |  |
| 2 | `overview_dashboard` | Overview Dashboard | Vue Component | erpnext.project_overview |  |  |  |  |  |  |
| 3 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 4 | `project_name` | Project Name | Data |  | ✓ |  |  | ✓ |  |  |
| 5 | `status` | Status | Select | Open On hold Completed Cancelled |  | Open |  |  |  |  |
| 6 | `project_type` | Project Type | Link | Project Type |  |  | ✓ |  |  |  |
| 7 | `is_active` | Is Active | Select | Yes No |  |  |  |  |  |  |
| 8 | `percent_complete_method` | % Complete Method | Select | Manual Task Completion Task Progress Task Weight |  | Task Completion |  |  |  |  |
| 9 | `percent_complete` | % Completed | Percent |  |  |  | ✓ |  |  |  |
| 10 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `project_template` | From Template | Link | Project Template |  |  |  |  |  |  |
| 12 | `expected_start_date` | Expected Start date | Date |  |  |  | ✓ |  |  |  |
| 13 | `expected_end_date` | Expected End date | Date |  |  |  | ✓ |  |  |  |
| 14 | `priority` | Priority | Select | Low Medium High |  | Medium |  |  |  |  |
| 15 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 16 | `customer_details` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 17 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 18 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 20 | `users_section` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `users` | Users | Table | Project User |  |  |  |  |  | Project will be accessible on the website to these users |
| 22 | `copied_from` | Copied From | Data |  |  |  |  |  | ✓ |  |
| 23 | `section_break0` | Notes | Section Break | fa fa-list |  |  |  |  |  |  |
| 24 | `notes` | Notes | Text Editor |  |  |  |  |  |  |  |
| 25 | `section_break_18` | Timeline | Section Break |  |  |  |  |  |  |  |
| 26 | `actual_start_date` | Actual Start date (via Timesheet) | Date |  |  |  |  |  |  |  |
| 27 | `actual_time` | Actual Time in hours (via Timesheet) | Float |  |  |  |  |  |  |  |
| 28 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `actual_end_date` | Actual End date (via Timesheet) | Date |  |  |  |  |  |  |  |
| 30 | `project_details` | Costing and Billing | Section Break | fa fa-money |  |  |  |  |  |  |
| 31 | `estimated_costing` | Estimated Cost | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 32 | `total_costing_amount` | Total Costing Amount (via Timesheet) | Currency |  |  |  |  |  |  |  |
| 33 | `total_purchase_cost` | Total Purchase Cost (via Purchase Invoice) | Currency |  |  |  |  |  |  |  |
| 34 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 35 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `total_sales_amount` | Total Sales amount (via Sales Order) | Currency |  |  |  |  |  |  |  |
| 37 | `total_billable_amount` | Total Billable amount (via Timesheet) | Currency |  |  |  |  |  |  |  |
| 38 | `total_billed_amount` | Total Billed amount (via Sales Invoice) | Currency |  |  |  |  |  |  |  |
| 39 | `total_consumed_material_cost` | Total Consumed Material Cost | Currency |  |  |  |  |  |  |  |
| 40 | `cost_center` | Default Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 41 | `margin` | Margin | Section Break |  |  |  |  |  |  |  |
| 42 | `gross_margin` | Gross Margin | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 43 | `column_break_37` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `per_gross_margin` | Gross Margin % | Percent |  |  |  |  |  |  |  |
| 45 | `collect_progress` | Email users for progress updates | Check |  |  | 0 |  |  |  | Emails the users in Portal users on the schedule below, asking for a status update. Needs email accounts set up for sending and receiving. |
| 46 | `holiday_list` | Holiday List | Link | Holiday List |  |  |  |  |  |  |
| 47 | `frequency` | Frequency to collect progress | Select | Hourly Twice Daily Daily Weekly |  |  |  |  |  |  |
| 48 | `from_time` | From time | Time |  |  |  |  |  |  |  |
| 49 | `to_time` | To time | Time |  |  |  |  |  |  |  |
| 50 | `first_email` | First email | Time |  |  |  |  |  |  |  |
| 51 | `second_email` | Second email | Time |  |  |  |  |  |  |  |
| 52 | `daily_time_to_send` | Daily time to send | Time |  |  |  |  |  |  |  |
| 53 | `day_to_send` | Day to Send | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday |  |  |  |  |  |  |
| 54 | `weekly_time_to_send` | Weekly time to send | Time |  |  |  |  |  |  |  |
| 55 | `column_break_45` |  | Column Break |  |  |  |  |  |  |  |
| 56 | `message` | Message | Text |  |  |  |  |  |  | Message will be sent to the users to get their status on the Project |
| 57 | `naming_series` | Series | Select | PROJ-.#### | ✓ |  |  |  |  |  |
| 58 | `subject` | Subject | Data |  |  |  |  |  |  |  |
| 59 | `costing_tab` | Costing | Tab Break |  |  |  |  |  |  |  |
| 60 | `costing_dashboard` | Costing Dashboard | Vue Component | erpnext.project_costing |  |  |  |  |  |  |
| 61 | `budgets_tab` | Budgets | Tab Break |  |  |  |  |  |  |  |
| 62 | `budgets_html` | Budgets | HTML |  |  |  |  |  |  |  |
| 63 | `monitor_progress_tab` | Progress updates | Tab Break |  |  |  |  |  |  |  |
| 64 | `more_info_tab` | Customer | Tab Break |  |  |  |  |  |  |  |
| 65 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 66 | `users_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 67 | `tasks_tab` | Tasks | Tab Break |  |  |  |  |  |  |  |
| 68 | `tasks_html` | Tasks | HTML |  |  |  |  |  |  |  |
| 69 | `accounting_section` | Accounting | Section Break |  |  |  |  |  |  |  |
| 70 | `column_break_accounting` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `section_break_sjmx` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/projects/controllers/project.js`): hooks [validate, onUpdate]

### Project Template

*standalone · tracked · naming:Set by user — module Projects, service `projects`*
- **Naming:** `Prompt`
- A set of tasks to start new projects from.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Projects Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `project_type` | Project Type | Link | Project Type |  |  | ✓ |  |  |  |
| 2 | `tasks` | Tasks | Table | Project Template Task | ✓ |  |  |  |  |  |
| 3 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/projects/controllers/project_template.js`): hooks [autoname, validate]

### Project Type

*standalone · tracked — module Projects, service `projects`*
- **Naming:** `field:project_type`
- A grouping of projects, like internal or external.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Projects Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Projects User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `project_type` | Project Type | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/projects/controllers/project_type.js`): hooks [autoname]

### Project Update

*standalone · submittable · tracked · naming:By "Naming Series" field — module Projects, service `projects`*
- **Naming:** `naming_series:`
- A progress update collected from the project team.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Data | PROJ-UPD-.YYYY.- |  |  |  |  | ✓ |  |
| 2 | `project` | Project | Link | Project | ✓ |  | ✓ |  |  |  |
| 3 | `sent` | Sent | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `date` | Date | Date |  |  |  |  |  |  |  |
| 6 | `time` | Time | Time |  |  |  |  |  |  |  |
| 7 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `users` | Users | Table | Project User |  |  |  |  |  |  |
| 9 | `amended_from` | Amended From | Link | Project Update |  |  |  |  |  |  |

- **Ported logic** (`services/projects/controllers/project_update.js`): hooks [validate, onSubmit]

### Projects Settings

*standalone · single · tracked — module Projects, service `projects`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `timesheet_sb` | Timesheets | Section Break |  |  |  |  |  |  |  |
| 2 | `ignore_user_time_overlap` | Ignore User Time Overlap | Check |  |  | 0 |  |  |  |  |
| 3 | `ignore_employee_time_overlap` | Ignore Employee Time Overlap | Check |  |  | 0 |  |  |  |  |
| 4 | `fetch_timesheet_in_sales_invoice` | Fetch Timesheet in Sales Invoice | Check |  |  | 0 |  |  |  | Enabling the check box will fetch timesheet on select of a Project in Sales Invoice |

- **Ported logic** (`services/projects/controllers/projects_settings.js`): hooks [validate]

### Task

*standalone · tree · naming:Expression — module Projects, service `projects`*
- **Naming:** `TASK-.YYYY.-.#####`
- A piece of work to be done, often part of a project.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Employee | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject` | Subject | Data |  | ✓ |  |  |  |  |  |
| 2 | `project` | Project | Link | Project |  |  | ✓ |  |  |  |
| 3 | `issue` | Issue | Link | Issue |  |  |  |  |  |  |
| 4 | `type` | Type | Link | Task Type |  |  |  |  |  |  |
| 5 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `status` | Status | Select | Open Working Pending Review Overdue Template Completed Cancelled |  |  | ✓ |  |  |  |
| 8 | `priority` | Priority | Select | Low Medium High Urgent |  |  | ✓ |  |  |  |
| 9 | `color` | Color | Color |  |  |  |  |  |  |  |
| 10 | `parent_task` | Parent Task | Link | Task |  |  |  |  |  |  |
| 11 | `sb_timeline` | Timeline | Section Break |  |  |  |  |  |  |  |
| 12 | `exp_start_date` | Expected Start Date | Datetime |  |  |  |  |  |  |  |
| 13 | `expected_time` | Expected Time (in hours) | Float |  |  | 0 |  |  |  |  |
| 14 | `task_weight` | Weight | Float |  |  |  |  |  |  |  |
| 15 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `exp_end_date` | Expected End Date | Datetime |  |  |  |  |  |  |  |
| 17 | `progress` | % Progress | Percent |  |  |  |  |  |  |  |
| 18 | `is_milestone` | Is Milestone | Check |  |  | 0 | ✓ |  |  |  |
| 19 | `sb_details` | Details | Section Break |  |  |  |  |  |  |  |
| 20 | `description` | Task Description | Text Editor |  |  |  |  |  |  |  |
| 21 | `sb_depends_on` |  | Section Break |  |  |  |  |  |  |  |
| 22 | `depends_on` | Dependent Tasks | Table | Task Depends On |  |  |  |  |  |  |
| 23 | `depends_on_tasks` | Depends on Tasks | Code |  |  |  |  |  | ✓ |  |
| 24 | `sb_actual` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `act_start_date` | Actual Start Date (via Timesheet) | Date |  |  |  |  |  |  |  |
| 26 | `actual_time` | Actual Time in Hours (via Timesheet) | Float |  |  |  |  |  |  |  |
| 27 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `act_end_date` | Actual End Date (via Timesheet) | Date |  |  |  |  |  |  |  |
| 29 | `sb_costing` | Costing | Section Break |  |  |  |  |  |  |  |
| 30 | `total_costing_amount` | Total Costing Amount (via Timesheet) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 31 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `total_billing_amount` | Total Billable Amount (via Timesheet) | Currency |  |  |  |  |  |  |  |
| 33 | `sb_more_info` | Additional Info | Section Break |  |  |  |  |  |  |  |
| 34 | `review_date` | Review Date | Date |  |  |  |  |  |  |  |
| 35 | `closing_date` | Closing Date | Date |  |  |  |  |  |  |  |
| 36 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 38 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 39 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 40 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 41 | `old_parent` | Old Parent | Data |  |  |  |  |  | ✓ |  |
| 42 | `completed_by` | Completed By | Link | User |  |  |  |  |  |  |
| 43 | `is_template` | Is Template | Check |  |  | 0 |  |  |  |  |
| 44 | `start` | Begin On (Days) | Int |  |  |  |  |  |  |  |
| 45 | `duration` | Duration (Days) | Int |  |  |  |  |  |  |  |
| 46 | `completed_on` | Completed On | Date |  |  |  |  |  |  |  |
| 47 | `template_task` | Template Task | Data |  |  |  |  |  | ✓ |  |
| 48 | `dependencies_tab` | Dependencies | Tab Break |  |  |  |  |  |  |  |
| 49 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 50 | `section_break_dafi` |  | Section Break |  |  |  |  |  |  |  |
| 51 | `column_break_vvfp` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/projects/controllers/task.js`): hooks [validate]

### Task Type

*standalone · tracked · naming:Set by user — module Projects, service `projects`*
- **Naming:** `Prompt`
- A grouping of tasks, like bug or feature.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Projects Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Projects User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `weight` | Weight | Float |  |  |  |  |  |  |  |
| 2 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/projects/controllers/task_type.js`): hooks [autoname]

### Timesheet

*standalone · submittable · naming:By "Naming Series" field — module Projects, service `projects`*
- **Naming:** `naming_series:`
- Time spent on tasks and activities, to bill or cost.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| Accounts User | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | TS-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 4 | `sales_invoice` | Sales Invoice | Link | Sales Invoice |  |  |  |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `status` | Status | Select | Draft Submitted Partially Billed Billed Payslip Completed Cancelled |  | Draft |  |  |  |  |
| 7 | `employee_detail` | Employee Detail | Section Break |  |  |  |  |  |  |  |
| 8 | `employee` | Employee | Link | Employee |  |  |  |  |  |  |
| 9 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 10 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 11 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `user` | User | Link | User |  |  |  |  |  |  |
| 13 | `start_date` | Start Date | Date |  |  |  | ✓ |  |  |  |
| 14 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 15 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `time_logs` | Time Sheets | Table | Timesheet Detail | ✓ |  |  |  |  |  |
| 17 | `working_hours` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `total_hours` | Total Working Hours | Float |  |  | 0 |  |  |  |  |
| 19 | `billing_details` | Billing Details | Section Break |  |  |  |  |  |  |  |
| 20 | `total_billable_hours` | Total Billable Hours | Float |  |  |  |  |  |  |  |
| 21 | `total_billed_hours` | Total Billed Hours | Float |  |  |  |  |  |  |  |
| 22 | `total_costing_amount` | Total Costing Amount | Currency | currency |  |  |  |  |  |  |
| 23 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `total_billable_amount` | Total Billable Amount | Currency | currency |  | 0 |  |  |  |  |
| 25 | `total_billed_amount` | Total Billed Amount | Currency | currency |  |  |  |  |  |  |
| 26 | `per_billed` | % Amount Billed | Percent |  |  |  | ✓ |  |  |  |
| 27 | `section_break_18` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `note` | Note | Text Editor |  |  |  |  |  |  |  |
| 29 | `amended_from` | Amended From | Link | Timesheet |  |  |  |  |  |  |
| 30 | `parent_project` | Project | Link | Project |  |  |  |  |  |  |
| 31 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 32 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 33 | `base_total_costing_amount` | Base Total Costing Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 34 | `base_total_billable_amount` | Base Total Billable Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 35 | `base_total_billed_amount` | Base Total Billed Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 37 | `billing_tab` | Billing | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/projects/controllers/timesheet.js`): hooks [validate, onSubmit]

---

## Child Tables

### Dependent Task

*child table — module Projects, service `projects`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `task` | Task | Link | Task |  |  | ✓ |  |  |  |

### Project Template Task

*child table · tracked — module Projects, service `projects`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `task` | Task | Link | Task | ✓ |  | ✓ |  |  |  |
| 2 | `subject` | Subject | Read Only |  |  |  | ✓ |  |  |  |

### Project User

*child table — module Projects, service `projects`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 2 | `email` | Email | Read Only |  |  |  |  |  |  |  |
| 3 | `image` | Image | Read Only |  |  |  |  |  | ✓ |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `full_name` | Full Name | Read Only |  |  |  | ✓ |  |  |  |
| 6 | `welcome_email_sent` | Welcome email sent | Check |  |  | 0 |  |  |  |  |
| 7 | `view_attachments` | View attachments | Check |  |  | 0 | ✓ |  |  |  |
| 8 | `hide_timesheets` | Hide timesheets | Check |  |  | 0 |  |  |  |  |
| 9 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `project_status` | Project Status | Text Editor |  |  |  |  |  |  |  |

### Task Depends On

*child table — module Projects, service `projects`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `task` | Task | Link | Task |  |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `subject` | Subject | Text |  |  |  | ✓ |  |  |  |
| 4 | `project` | Project | Text |  |  |  |  |  |  |  |

### Timesheet Detail

*child table — module Projects, service `projects`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `activity_type` | Activity Type | Link | Activity Type |  |  | ✓ |  |  |  |
| 2 | `from_time` | From Time | Datetime |  |  |  | ✓ |  |  |  |
| 3 | `section_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `expected_hours` | Expected Hrs | Float |  |  |  |  |  |  |  |
| 5 | `hours` | Hrs | Float |  |  |  | ✓ |  |  |  |
| 6 | `to_time` | To Time | Datetime |  |  |  |  |  |  |  |
| 7 | `completed` | Completed | Check |  |  | 0 |  |  |  |  |
| 8 | `project_details` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `project` | Project | Link | Project |  |  | ✓ |  |  |  |
| 10 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `task` | Task | Link | Task |  |  |  |  |  |  |
| 12 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `billing_hours` | Billing Hours | Float |  |  |  |  |  |  |  |
| 15 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `billing_rate` | Billing Rate | Currency | currency |  |  |  |  |  |  |
| 17 | `billing_amount` | Billing Amount | Currency | currency |  | 0 |  |  |  |  |
| 18 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `costing_rate` | Costing Rate | Currency | currency |  |  |  |  |  |  |
| 20 | `costing_amount` | Costing Amount | Currency | currency |  | 0 |  |  |  |  |
| 21 | `sales_invoice` | Sales Invoice | Link | Sales Invoice |  |  |  |  |  |  |
| 22 | `is_billable` | Is Billable | Check |  |  | 0 | ✓ |  |  |  |
| 23 | `project_name` | Project Name | Data |  |  |  |  |  |  |  |
| 24 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 25 | `base_billing_rate` | Billing Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 26 | `base_billing_amount` | Billing Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 27 | `base_costing_rate` | Costing Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 28 | `base_costing_amount` | Costing Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
