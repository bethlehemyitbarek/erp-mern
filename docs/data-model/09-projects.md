# SECTION 9: PROJECTS — Data Model

> ERPNext-MERN · 15 tables (10 standalone + 5 child)

9.1 activity_cost

Description: Activity Cost — What an employee costs and bills per hour for an activity.. Served by the `projects` microservice. Naming: PROJ-ACC-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\activity_cost\activity_cost.py` (+ test file)
- class members (3): validate [ported], set_title [method (not ported)], check_unique [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=PROJ-ACC-.##### · `description`=What an employee costs and bills per hour for an activity. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/activity-cost · `icon`=coins · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| activity_type | VARCHAR(140) NOT NULL | FK → activity_type {in_standard_filter=1} |
| employee | VARCHAR(140) | FK → employee {in_standard_filter=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| billing_rate | DECIMAL(18,6) | per hour; default 0 |
| costing_rate | DECIMAL(18,6) | per hour; default 0 |
| title | VARCHAR(140) | title {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_6 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_activity_cost_name (name)
- INDEX ix_activity_cost_activity_type (name, activity_type)
- INDEX ix_activity_cost_employee (name, employee)
- INDEX ix_activity_cost_department (name, department)

---

9.2 activity_type

Description: Activity Type — A kind of work you track time against, like design or support.. Served by the `projects` microservice. Naming: field:activity_type. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\activity_type\activity_type.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:activity_type · `description`=A kind of work you track time against, like design or support. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/activity-type · `icon`=tag · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `translated_doctype`=1

Permissions (7 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Projects User | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Employee |  |  |  |  |  |  | 1 |  |  |  |  |
| HR Manager | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  |  |  |  |  |  |  |  |  | 1 |
| HR User |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| activity_type | VARCHAR(140) NOT NULL | unique |
| costing_rate | DECIMAL(18,6) | Default Costing Rate {in_import_template=1} |
| billing_rate | DECIMAL(18,6) | Default Billing Rate {in_import_template=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_activity_type_name (name)
- UNIQUE INDEX uq_activity_type_activity_type (activity_type)

---

9.3 project

Description: Project — A piece of work with tasks, time and costs.. Served by the `projects` microservice. Naming: naming_series:. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\project\project.py` (+ test file)
- class members (32): onload [pending], before_print [pending], validate [ported], validate_project_template [method (not ported)], copy_from_template [method (not ported)], create_task_from_template [method (not ported)], calculate_start_date [method (not ported)], calculate_end_date [method (not ported)], update_if_holiday [method (not ported)], dependency_mapping [method (not ported)], reschedule_tasks_moved_by_holidays [method (not ported)], set_consumed_material_cost [method (not ported)], check_depends_on_value [method (not ported)], check_for_parent_tasks [method (not ported)], extend_group_to_cover [method (not ported)], is_row_updated [method (not ported)], update_project [method (not ported)], after_insert [pending], link_with_sales_order [method (not ported)], on_trash [pending], update_percent_complete [method (not ported)], validate_completed_status [method (not ported)], get_task_progress [method (not ported)], update_costing [method (not ported)], calculate_gross_margin [method (not ported)], db_set_cost [method (not ported)], update_purchase_costing [method (not ported)], update_sales_amount [method (not ported)], update_billed_amount [method (not ported)], after_rename [pending], send_welcome_email [method (not ported)], control_access_for_project_users [method (not ported)]
- whitelisted server methods (6): get_cost_center_name, create_duplicate_project, create_kanban_board_if_not_exists, get_project_tasks, set_project_status, update_costing_and_billing
- module functions (30): round_percent_complete, get_timeline_data, get_project_list, get_list_context, get_users_for_project, hourly_reminder, is_now_between, project_status_update_reminder, daily_reminder, twice_daily_reminder, weekly_reminder, get_due_project_updates, copy_tasks, get_projects_for_collect_progress, send_project_update_email_to_users, send_project_update_copy, collect_project_status, get_uncollected_replies, get_project_update_replies, get_sent_copies, get_reply_author, send_project_status_email_to_users, update_project_sales_billing, get_project_kanban_board, get_tasks_in_dependency_order, get_holiday_list, get_users_email, update_purchase_cost, update_consumed_material_cost, update_consumed_material_cost_for_vouchers

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=A piece of work with tasks, time and costs. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/project · `icon`=folder-kanban · `links`=[] · `max_attachments`=4 · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=project_name,customer, status, priority, is_active · `show_name_in_global_search`=1 · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=project_name · `track_seen`=1

Permissions (25 rows):

| Role | delete | email | export | permlevel | print | read | report | share | write | create | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Projects User | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  |  | 1 |  | 1 | 1 |  |  |  |  |
| Projects Manager | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Employee |  |  |  |  |  |  |  |  |  |  | 1 |
| HR User |  |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  |  | 1 |
| Support Team |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| project_name | VARCHAR(140) NOT NULL | unique {in_global_search=1; oldfieldtype=Data} |
| status | VARCHAR(140) | one of: Open, On hold, Completed, Cancelled; default Open {in_import_template=1; in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; search_index=1} |
| project_type | VARCHAR(140) | FK → project_type {in_import_template=1; in_standard_filter=1; oldfieldname=project_type; oldfieldtype=Data} |
| is_active | VARCHAR(140) | one of: Yes, No {oldfieldname=is_active; oldfieldtype=Select} |
| percent_complete_method | VARCHAR(140) | one of: Manual, Task Completion, Task Progress, Task Weight; default Task Completion |
| percent_complete | DECIMAL(18,6) | % Completed {bold=1; no_copy=1; read_only_depends_on=eval:doc.percent_complete_method != 'Manual'} |
| project_template | VARCHAR(140) | FK → project_template {allow_in_quick_entry=1; set_only_once=1} |
| expected_start_date | DATE | Expected Start date {bold=1; in_import_template=1; oldfieldname=project_start_date; oldfieldtype=Date} |
| expected_end_date | DATE | Expected End date {bold=1; in_import_template=1; oldfieldname=completion_date; oldfieldtype=Date} |
| priority | VARCHAR(140) | one of: Low, Medium, High; default Medium {in_standard_filter=1; oldfieldname=priority; oldfieldtype=Select} |
| department | VARCHAR(140) | FK → department |
| customer | VARCHAR(140) | FK → customer {in_global_search=1; in_import_template=1; in_standard_filter=1; no_copy=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| sales_order | VARCHAR(140) | FK → sales_order {no_copy=1} |
| users | Table | Child rows → `project_user` {permlevel=1} |
| copied_from | VARCHAR(140) | Copied From {permlevel=1; read_only=1} |
| notes | TEXT | Notes {oldfieldname=notes; oldfieldtype=Text Editor} |
| actual_start_date | DATE | Actual Start date (via Timesheet) {read_only=1} |
| actual_time | DECIMAL(18,6) | Actual Time in hours (via Timesheet) {read_only=1} |
| actual_end_date | DATE | Actual End date (via Timesheet) {oldfieldname=act_completion_date; oldfieldtype=Date; read_only=1} |
| estimated_costing | DECIMAL(18,6) | Estimated Cost {oldfieldname=project_value; oldfieldtype=Currency} |
| total_costing_amount | DECIMAL(18,6) | Total Costing Amount (via Timesheet) {read_only=1} |
| total_purchase_cost | DECIMAL(18,6) | Total Purchase Cost (via Purchase Invoice) {read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| total_sales_amount | DECIMAL(18,6) | Total Sales amount (via Sales Order) {read_only=1} |
| total_billable_amount | DECIMAL(18,6) | Total Billable amount (via Timesheet) {read_only=1} |
| total_billed_amount | DECIMAL(18,6) | Total Billed amount (via Sales Invoice) {read_only=1} |
| total_consumed_material_cost | DECIMAL(18,6) | Total Consumed Material Cost {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| gross_margin | DECIMAL(18,6) | Gross Margin {oldfieldname=gross_margin_value; oldfieldtype=Currency; read_only=1} |
| per_gross_margin | DECIMAL(18,6) | Gross Margin % {oldfieldname=per_gross_margin; oldfieldtype=Currency; read_only=1} |
| collect_progress | TINYINT(1) NOT NULL DEFAULT 0 | Emails the users in Portal users on the schedule below, asking for a status update. Needs email accounts set up for sending and receiving.; default 0 {search_index=1} |
| holiday_list | VARCHAR(140) | FK → holiday_list {depends_on=eval:doc.collect_progress \|\| doc.project_template} |
| frequency | VARCHAR(140) | one of: Hourly, Twice Daily, Daily, Weekly {depends_on=eval:doc.collect_progress == true} |
| from_time | TIME | From time {depends_on=eval:(doc.frequency == "Hourly" && doc.collect_progress)} |
| to_time | TIME | To time {depends_on=eval:(doc.frequency == "Hourly" && doc.collect_progress)} |
| first_email | TIME | First email {depends_on=eval:(doc.frequency == "Twice Daily" && doc.collect_progress == true)  } |
| second_email | TIME | Second email {depends_on=eval:(doc.frequency == "Twice Daily" && doc.collect_progress == true)} |
| daily_time_to_send | TIME | Daily time to send {depends_on=eval:(doc.frequency == "Daily" && doc.collect_progress == true)} |
| day_to_send | VARCHAR(140) | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday {depends_on=eval:(doc.frequency == "Weekly" && doc.collect_progress == true)} |
| weekly_time_to_send | TIME | Weekly time to send {depends_on=eval:(doc.frequency == "Weekly" && doc.collect_progress == true)} |
| message | TEXT | Message will be sent to the users to get their status on the Project {depends_on=collect_progress; mandatory_depends_on=collect_progress} |
| naming_series | VARCHAR(140) NOT NULL | one of: PROJ-.#### {no_copy=1; print_hide=1; set_only_once=1} |
| subject | VARCHAR(140) | Subject {depends_on=collect_progress; mandatory_depends_on=collect_progress} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (28) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| overview_tab | Tab Break | Overview |
| overview_dashboard | Vue Component | Overview Dashboard |
| details_tab | Tab Break | Details |
| column_break_5 | Column Break |  |
| customer_details | Section Break | fa fa-user |
| column_break_14 | Column Break |  |
| users_section | Section Break |  |
| section_break0 | Section Break | Notes |
| section_break_18 | Section Break | Timeline |
| column_break_20 | Column Break |  |
| project_details | Section Break | Costing and Billing |
| column_break_28 | Column Break |  |
| margin | Section Break | Margin |
| column_break_37 | Column Break |  |
| column_break_45 | Column Break |  |
| costing_tab | Tab Break | Costing |
| costing_dashboard | Vue Component | Costing Dashboard |
| budgets_tab | Tab Break | Budgets |
| budgets_html | HTML | Budgets |
| monitor_progress_tab | Tab Break | Progress updates |
| more_info_tab | Tab Break | Customer |
| connections_tab | Tab Break | Connections |
| users_tab | Tab Break | More Info |
| tasks_tab | Tab Break | Tasks |
| tasks_html | HTML | Tasks |
| accounting_section | Section Break | Accounting |
| column_break_accounting | Column Break |  |
| section_break_sjmx | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_project_name (name)
- UNIQUE INDEX uq_project_project_name (project_name)
- INDEX ix_project_status_search (status)
- INDEX ix_project_project_type (name, project_type)
- INDEX ix_project_project_template (name, project_template)
- INDEX ix_project_department (name, department)
- INDEX ix_project_customer (name, customer)
- INDEX ix_project_customer_search (customer)
- INDEX ix_project_sales_order (name, sales_order)
- INDEX ix_project_company (name, company)
- INDEX ix_project_cost_center (name, cost_center)
- INDEX ix_project_collect_progress_search (collect_progress)
- INDEX ix_project_holiday_list (name, holiday_list)

---

9.4 project_template

Description: Project Template — A set of tasks to start new projects from.. Served by the `projects` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\project_template\project_template.py` (+ test file)
- class members (3): validate [ported], validate_template_tasks [method (not ported)], validate_dependencies [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `description`=A set of tasks to start new projects from. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/project-template · `editable_grid`=1 · `icon`=folder · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Projects Manager | 1 |  |  |  |  | 1 |  |  | 1 | 1 |
| Projects User |  |  |  |  |  | 1 |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| project_type | VARCHAR(140) | FK → project_type |
| tasks | Table | Child rows → `project_template_task` |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_project_template_name (name)
- INDEX ix_project_template_project_type (name, project_type)

---

9.5 project_type

Description: Project Type — A grouping of projects, like internal or external.. Served by the `projects` microservice. Naming: field:project_type. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\project_type\project_type.py` (+ test file)
- class members (1): on_trash [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:project_type · `description`=A grouping of projects, like internal or external. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/project-type · `editable_grid`=1 · `icon`=tag · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Projects Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Projects User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| project_type | VARCHAR(140) NOT NULL | unique |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_project_type_name (name)
- UNIQUE INDEX uq_project_type_project_type (project_type)

---

9.6 project_update

Description: Project Update — A progress update collected from the project team.. Served by the `projects` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\project_update\project_update.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=A progress update collected from the project team. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/project-update · `editable_grid`=1 · `icon`=message-square · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | Series |
| project | VARCHAR(140) NOT NULL | FK → project |
| sent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| date | DATE | Date {read_only=1; search_index=1} |
| time | TIME | Time {read_only=1} |
| users | Table | Child rows → `project_user` |
| amended_from | VARCHAR(140) | FK → project_update {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_project_update_name (name)
- INDEX ix_project_update_project (name, project)
- INDEX ix_project_update_date_search (date)
- INDEX ix_project_update_amended_from (name, amended_from)

---

9.7 projects_settings

Description: Projects Settings — Projects module document. Served by the `projects` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\projects_settings\projects_settings.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ignore_user_time_overlap | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| ignore_employee_time_overlap | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| fetch_timesheet_in_sales_invoice | TINYINT(1) NOT NULL DEFAULT 0 | Enabling the check box will fetch timesheet on select of a Project in Sales Invoice; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| timesheet_sb | Section Break | Timesheets |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_projects_settings_name (name)

---

9.8 task

Description: Task — A piece of work to be done, often part of a project.. Served by the `projects` microservice. Nested-set tree (lft/rgt). Naming: TASK-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\task\task.py` (+ test file)
- class members (47): get_customer_details [method (not ported)], validate [ported], validate_dates [method (not ported)], set_default_weight [method (not ported)], set_default_end_date_if_missing [method (not ported)], validate_parent_expected_end_date [method (not ported)], validate_children_expected_end_date [method (not ported)], validate_parent_project_dates [method (not ported)], report_date_conflict [method (not ported)], validate_status [method (not ported)], validate_progress [method (not ported)], clear_completion_on_reopen [method (not ported)], validate_dependencies_for_template_task [method (not ported)], validate_parent_template_task [method (not ported)], validate_depends_on_tasks [method (not ported)], validate_completed_on [method (not ported)], validate_parent_is_group [method (not ported)], validate_group_has_no_children [method (not ported)], validate_parent_project [method (not ported)], validate_project_access [method (not ported)], check_project_access [method (not ported)], validate_children_project [method (not ported)], validate_parent_not_completed [method (not ported)], update_depends_on [method (not ported)], update_nsm_model [method (not ported)], on_update [pending], unassign_todo [method (not ported)], update_time_and_costing [method (not ported)], update_project [method (not ported)], update_previous_project [method (not ported)], check_recursion [method (not ported)], _reaches_self [method (not ported)], reschedule_dependent_tasks [method (not ported)], get_schedule_end_date [method (not ported)], get_previous_end_date_if_moved_earlier [method (not ported)], get_other_predecessor_end_dates [method (not ported)], move_to_start_after [method (not ported)], has_webform_permission [method (not ported)], validate_web_form_project_permission [method (not ported)], populate_depends_on [method (not ported)], remove_from_previous_parent_depends_on [method (not ported)], remove_from_parent_depends_on [method (not ported)], on_trash [pending], after_delete [method (not ported)], is_overdue [method (not ported)], update_status [method (not ported)], set_missing_values [method (not ported)]
- whitelisted server methods (6): check_if_child_exists, set_multiple_status, make_timesheet, get_children, add_node, add_multiple_tasks
- module functions (4): get_project, set_tasks_as_overdue, get_latest_date, on_doctype_update

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=TASK-.YYYY.-.##### · `description`=A piece of work to be done, often part of a project. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/tasks · `icon`=list-checks · `is_tree`=1 · `link_display_mode`=Search · `links`=[] · `max_attachments`=5 · `naming_rule`=Expression · `nsm_parent_field`=parent_task · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=subject · `show_name_in_global_search`=1 · `show_preview_popup`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=project · `title_field`=subject · `track_seen`=1

Permissions (6 rows):

| Role | create | delete | email | print | read | report | share | write | select | export |
|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| HR User |  |  |  |  |  |  |  |  | 1 |  |
| HR Manager | 1 | 1 | 1 |  | 1 |  | 1 | 1 |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  | 1 |  |
| Employee |  |  |  |  |  |  |  |  | 1 |  |
| Manufacturing User |  |  |  |  |  |  |  |  | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | VARCHAR(140) NOT NULL | Subject {allow_in_quick_entry=1; in_global_search=1; in_standard_filter=1; search_index=1} |
| project | VARCHAR(140) | FK → project {allow_in_quick_entry=1; bold=1; in_global_search=1; in_import_template=1; in_standard_filter=1; oldfieldname=project; oldfieldtype=Link; search_index=1} |
| issue | VARCHAR(140) | FK → issue |
| type | VARCHAR(140) | FK → task_type |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1} |
| status | VARCHAR(140) | one of: Open, Working, Pending Review, Overdue, Template, Completed, Cancelled {bold=1; in_import_template=1; in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select} |
| priority | VARCHAR(140) | one of: Low, Medium, High, Urgent {allow_in_quick_entry=1; in_import_template=1; in_standard_filter=1; oldfieldname=priority; oldfieldtype=Select; search_index=1} |
| color | VARCHAR(20) | Color |
| parent_task | VARCHAR(140) | FK → task {bold=1; ignore_user_permissions=1; search_index=1} |
| exp_start_date | DATETIME(6) | Expected Start Date {allow_in_quick_entry=1; bold=1; in_import_template=1; oldfieldname=exp_start_date; oldfieldtype=Date} |
| expected_time | DECIMAL(18,6) | default 0 {in_import_template=1; oldfieldname=exp_total_hrs; oldfieldtype=Data} |
| task_weight | DECIMAL(18,6) | Weight {non_negative=1} |
| exp_end_date | DATETIME(6) | Expected End Date {allow_in_quick_entry=1; bold=1; in_import_template=1; oldfieldname=exp_end_date; oldfieldtype=Date; search_index=1} |
| progress | DECIMAL(18,6) | % Progress {no_copy=1} |
| is_milestone | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| description | TEXT | Task Description {allow_in_quick_entry=1; in_import_template=1; oldfieldname=description; oldfieldtype=Text Editor; print_width=300px; width=300px} |
| depends_on | Table | Child rows → `task_depends_on` |
| depends_on_tasks | TEXT | Depends on Tasks {read_only=1} |
| act_start_date | DATE | Actual Start Date (via Timesheet) {no_copy=1; oldfieldname=act_start_date; oldfieldtype=Date; read_only=1} |
| actual_time | DECIMAL(18,6) | Actual Time in Hours (via Timesheet) {no_copy=1; read_only=1} |
| act_end_date | DATE | Actual End Date (via Timesheet) {no_copy=1; oldfieldname=act_end_date; oldfieldtype=Date; read_only=1} |
| total_costing_amount | DECIMAL(18,6) | Total Costing Amount (via Timesheet) {no_copy=1; oldfieldname=actual_budget; oldfieldtype=Currency; read_only=1} |
| total_billing_amount | DECIMAL(18,6) | Total Billable Amount (via Timesheet) {no_copy=1; read_only=1} |
| review_date | DATE | Review Date {depends_on=eval:doc.status == "Completed" \|\| doc.status == "Pending Review"; oldfieldname=review_date; oldfieldtype=Date} |
| closing_date | DATE | Closing Date {depends_on=eval:doc.status == "Completed"; oldfieldname=closing_date; oldfieldtype=Date} |
| department | VARCHAR(140) | FK → department |
| company | VARCHAR(140) | FK → company {fetch_from=project.company} |
| lft | INT | lft {read_only=1} |
| rgt | INT | rgt {read_only=1} |
| old_parent | VARCHAR(140) | Old Parent {ignore_user_permissions=1; read_only=1} |
| completed_by | VARCHAR(140) | FK → user {depends_on=eval: doc.status == "Completed"; no_copy=1} |
| is_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| start | INT | Begin On (Days) {depends_on=is_template} |
| duration | INT | Duration (Days) {depends_on=is_template} |
| completed_on | DATE | Completed On {depends_on=eval: doc.status == "Completed"; mandatory_depends_on=eval: doc.status == "Completed"} |
| template_task | VARCHAR(140) | Template Task |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (15) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break0 | Column Break |  |
| sb_timeline | Section Break | Timeline |
| column_break_11 | Column Break |  |
| sb_details | Section Break | Details |
| sb_depends_on | Section Break |  |
| sb_actual | Section Break |  |
| column_break_15 | Column Break |  |
| sb_costing | Section Break | Costing |
| column_break_20 | Column Break |  |
| sb_more_info | Section Break | Additional Info |
| column_break_22 | Column Break |  |
| dependencies_tab | Tab Break | Dependencies |
| more_info_tab | Tab Break | More Info |
| section_break_dafi | Section Break |  |
| column_break_vvfp | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_task_name (name)
- INDEX ix_task_subject_search (subject)
- INDEX ix_task_project (name, project)
- INDEX ix_task_project_search (project)
- INDEX ix_task_issue (name, issue)
- INDEX ix_task_type (name, type)
- INDEX ix_task_priority_search (priority)
- INDEX ix_task_parent_task (name, parent_task)
- INDEX ix_task_parent_task_search (parent_task)
- INDEX ix_task_exp_end_date_search (exp_end_date)
- INDEX ix_task_department (name, department)
- INDEX ix_task_company (name, company)
- INDEX ix_task_completed_by (name, completed_by)

---

9.9 task_type

Description: Task Type — A grouping of tasks, like bug or feature.. Served by the `projects` microservice. Naming: Prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\task_type\task_type.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=A grouping of tasks, like bug or feature. · `icon`=tag · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Projects Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Projects User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| weight | DECIMAL(18,6) | Weight {non_negative=1} |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_task_type_name (name)

---

9.10 timesheet

Description: Timesheet — Time spent on tasks and activities, to bill or cost.. Served by the `projects` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\timesheet\timesheet.py` (+ test file)
- class members (37): validate [ported], set_exchange_rate [method (not ported)], is_currency_changed [method (not ported)], validate_exchange_rate [method (not ported)], get_company_currency [method (not ported)], validate_tasks_not_cancelled [method (not ported)], on_discard [method (not ported)], before_update_after_submit [pending], on_update_after_submit [pending], calculate_hours [method (not ported)], calculate_total_amounts [method (not ported)], calculate_percentage_billed [method (not ported)], update_billing_hours [method (not ported)], set_status [method (not ported)], set_user [method (not ported)], set_dates [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], before_submit [method (not ported)], on_submit [pending], validate_mandatory_fields [method (not ported)], update_task_and_project [method (not ported)], set_missing_from_time [method (not ported)], validate_dates [method (not ported)], validate_time_logs [method (not ported)], get_time_logs_that_change_totals [method (not ported)], check_task_and_project_access [method (not ported)], validate_overlap [method (not ported)], set_project [method (not ported)], validate_project [method (not ported)], validate_overlap_for [method (not ported)], get_overlap_for [method (not ported)], check_internal_overlap [method (not ported)], update_cost [method (not ported)], clear_unchanged_rates [method (not ported)], update_time_rates [method (not ported)], unlink_sales_invoice [method (not ported)]
- whitelisted server methods (6): get_projectwise_timesheet_data, get_timesheet_detail_rate, get_timesheet_data, make_sales_invoice, get_activity_cost, get_events
- module functions (7): get_values_used_in_totals, get_task_status, get_last_completed_log_time, get_timesheet, _get_activity_cost, get_timesheets_list, get_list_context

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=Time spent on tasks and activities, to bill or cost. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/timesheets · `editable_grid`=1 · `icon`=clock · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=employee_name

Permissions (7 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | export | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Projects User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Employee |  |  | 1 |  |  |  | 1 |  |  |  | 1 |  |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 |  | 1 | 1 |  | 1 | 1 |  |  |
| Accounts User |  |  |  |  |  |  | 1 |  |  |  | 1 |  | 1 |
| HR User | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: TS-.YYYY.- {set_only_once=1} |
| company | VARCHAR(140) | FK → company {remember_last_selected_value=1} |
| sales_invoice | VARCHAR(140) | FK → sales_invoice {no_copy=1; print_hide=1; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Partially Billed, Billed, Payslip, Completed, Cancelled; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1} |
| employee | VARCHAR(140) | FK → employee {in_standard_filter=1; search_index=1} |
| employee_name | VARCHAR(140) | Employee Name {depends_on=employee; fetch_from=employee.employee_name; in_global_search=1; print_hide=1; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| user | VARCHAR(140) | FK → user {in_global_search=1; read_only=1; search_index=1} |
| start_date | DATE | Start Date {print_hide=1; read_only=1} |
| end_date | DATE | End Date {print_hide=1; read_only=1} |
| time_logs | Table | Child rows → `timesheet_detail` |
| total_hours | DECIMAL(18,6) | default 0 {allow_on_submit=1; read_only=1} |
| total_billable_hours | DECIMAL(18,6) | Total Billable Hours {allow_on_submit=1; print_hide=1; read_only=1} |
| total_billed_hours | DECIMAL(18,6) | Total Billed Hours {allow_on_submit=1; print_hide=1; read_only=1} |
| total_costing_amount | DECIMAL(18,6) | Total Costing Amount {allow_on_submit=1; print_hide=1; read_only=1} |
| total_billable_amount | DECIMAL(18,6) | default 0 {allow_on_submit=1; read_only=1} |
| total_billed_amount | DECIMAL(18,6) | Total Billed Amount {allow_on_submit=1; print_hide=1; read_only=1} |
| per_billed | DECIMAL(18,6) | % Amount Billed {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| note | TEXT | Note |
| amended_from | VARCHAR(140) | FK → timesheet {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| parent_project | VARCHAR(140) | FK → project |
| customer | VARCHAR(140) | FK → customer |
| currency | VARCHAR(140) | FK → currency {fetch_from=customer.default_currency; fetch_if_empty=1} |
| base_total_costing_amount | DECIMAL(18,6) | Base Total Costing Amount {print_hide=1; read_only=1} |
| base_total_billable_amount | DECIMAL(18,6) | Base Total Billable Amount {print_hide=1; read_only=1} |
| base_total_billed_amount | DECIMAL(18,6) | Base Total Billed Amount {print_hide=1; read_only=1} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| employee_detail | Section Break | Employee Detail |
| column_break_9 | Column Break |  |
| section_break_5 | Section Break |  |
| working_hours | Section Break |  |
| billing_details | Section Break | Billing Details |
| column_break_10 | Column Break |  |
| section_break_18 | Section Break |  |
| billing_tab | Tab Break | Billing |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_timesheet_name (name)
- INDEX ix_timesheet_company (name, company)
- INDEX ix_timesheet_sales_invoice (name, sales_invoice)
- INDEX ix_timesheet_employee (name, employee)
- INDEX ix_timesheet_employee_search (employee)
- INDEX ix_timesheet_department (name, department)
- INDEX ix_timesheet_user (name, user)
- INDEX ix_timesheet_user_search (user)
- INDEX ix_timesheet_amended_from (name, amended_from)
- INDEX ix_timesheet_parent_project (name, parent_project)
- INDEX ix_timesheet_customer (name, customer)
- INDEX ix_timesheet_currency (name, currency)

---

## Child Tables

9.11 dependent_task

Description: Dependent Task — child table rows embedded in parent documents. Served by the `projects` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\dependent_task\dependent_task.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| task | VARCHAR(140) | FK → task {remember_last_selected_value=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dependent_task_name (name)
- INDEX ix_dependent_task_task (name, task)

---

9.12 project_template_task

Description: Project Template Task — child table rows embedded in parent documents. Served by the `projects` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\project_template_task\project_template_task.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| task | VARCHAR(140) NOT NULL | FK → task {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| subject | Read Only | Subject |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_project_template_task_name (name)
- INDEX ix_project_template_task_task (name, task)

---

9.13 project_user

Description: Project User — child table rows embedded in parent documents. Served by the `projects` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\project_user\project_user.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user {search_index=1} |
| welcome_email_sent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| view_attachments | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| hide_timesheets | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| project_status | TEXT | Project Status {depends_on=eval:parent.doctype == 'Project Update'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| email | Read Only | Email |
| image | Read Only | Image |
| column_break_2 | Column Break |  |
| full_name | Read Only | Full Name |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_project_user_name (name)
- INDEX ix_project_user_user (name, user)
- INDEX ix_project_user_user_search (user)

---

9.14 task_depends_on

Description: Task Depends On — child table rows embedded in parent documents. Served by the `projects` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\task_depends_on\task_depends_on.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| task | VARCHAR(140) | FK → task |
| subject | TEXT | Subject {fetch_from=task.subject; fetch_if_empty=1; read_only=1} |
| project | TEXT | Project {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_task_depends_on_name (name)
- INDEX ix_task_depends_on_task (name, task)

---

9.15 timesheet_detail

Description: Timesheet Detail — child table rows embedded in parent documents. Served by the `projects` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\projects\doctype\timesheet_detail\timesheet_detail.py`
- class members (12): set_to_time [method (not ported)], set_project [method (not ported)], calculate_hours [method (not ported)], update_billing_hours [method (not ported)], is_hours_changed [method (not ported)], get_hours [method (not ported)], update_cost [method (not ported)], validate_dates [method (not ported)], validate_parent_project [method (not ported)], validate_task_project [method (not ported)], validate_activity_type [method (not ported)], validate_billing_hours [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| activity_type | VARCHAR(140) | FK → activity_type |
| from_time | DATETIME(6) | From Time {columns=2} |
| expected_hours | DECIMAL(18,6) | Expected Hrs |
| hours | DECIMAL(18,6) | Hrs {columns=1} |
| to_time | DATETIME(6) | To Time |
| completed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| project | VARCHAR(140) | FK → project {columns=3; read_only_depends_on=eval: parent.parent_project; search_index=1} |
| task | VARCHAR(140) | FK → task {remember_last_selected_value=1} |
| billing_hours | DECIMAL(18,6) | Billing Hours {depends_on=is_billable; permlevel=1} |
| billing_rate | DECIMAL(18,6) | Billing Rate {permlevel=1} |
| billing_amount | DECIMAL(18,6) | default 0 {permlevel=1; read_only=1} |
| costing_rate | DECIMAL(18,6) | Costing Rate {permlevel=1} |
| costing_amount | DECIMAL(18,6) | default 0 {permlevel=1; read_only=1} |
| sales_invoice | VARCHAR(140) | FK → sales_invoice {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| is_billable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=1; print_hide=1} |
| project_name | VARCHAR(140) | Project Name {fetch_from=project.project_name; read_only=1} |
| description | TEXT | Description |
| base_billing_rate | DECIMAL(18,6) | Billing Rate {print_hide=1; read_only=1} |
| base_billing_amount | DECIMAL(18,6) | Billing Amount {print_hide=1; read_only=1} |
| base_costing_rate | DECIMAL(18,6) | Costing Rate {print_hide=1; read_only=1} |
| base_costing_amount | DECIMAL(18,6) | Costing Amount {print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Column Break |  |
| project_details | Section Break |  |
| column_break_2 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_11 | Section Break |  |
| column_break_14 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_timesheet_detail_name (name)
- INDEX ix_timesheet_detail_activity_type (name, activity_type)
- INDEX ix_timesheet_detail_project (name, project)
- INDEX ix_timesheet_detail_project_search (project)
- INDEX ix_timesheet_detail_task (name, task)
- INDEX ix_timesheet_detail_sales_invoice (name, sales_invoice)

---
