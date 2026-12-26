# SECTION 14: QUALITY MANAGEMENT — Data Model

> ERPNext-MERN · 16 tables (8 standalone + 8 child)

14.1 non_conformance

Description: Non Conformance — Something that did not meet your quality standard.. Served by the `quality` microservice. Naming: format:QA-NC-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\non_conformance\non_conformance.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=format:QA-NC-{#####} · `description`=Something that did not meet your quality standard. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/non-conformance · `editable_grid`=1 · `icon`=triangle-alert · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 |  |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | VARCHAR(140) NOT NULL | Subject |
| procedure | VARCHAR(140) NOT NULL | FK → quality_procedure |
| status | VARCHAR(140) NOT NULL | one of: Open, Resolved, Cancelled |
| details | TEXT | Details |
| process_owner | VARCHAR(140) | Process Owner {fetch_from=procedure.process_owner; read_only=1} |
| full_name | VARCHAR(140) | Full Name {fetch_from=procedure.process_owner_full_name; read_only=1} |
| corrective_action | TEXT | Corrective Action |
| preventive_action | TEXT | Preventive Action |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_4 | Section Break |  |
| column_break_4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_non_conformance_name (name)
- INDEX ix_non_conformance_procedure (name, procedure)

---

14.2 quality_action

Description: Quality Action — What you did to fix or prevent a quality problem.. Served by the `quality` microservice. Naming: format:QA-ACT-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_action\quality_action.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `autoname`=format:QA-ACT-{#####} · `description`=What you did to fix or prevent a quality problem. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality_action · `editable_grid`=1 · `icon`=check-check · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| goal | VARCHAR(140) | FK → quality_goal {fetch_from=review.goal; in_standard_filter=1} |
| date | DATE | default Today {read_only=1} |
| procedure | VARCHAR(140) | FK → quality_procedure {fetch_from=review.procedure; fetch_if_empty=1} |
| status | VARCHAR(140) | one of: Open, Completed; default Open {in_standard_filter=1; read_only=1} |
| corrective_preventive | VARCHAR(140) NOT NULL | one of: Corrective, Preventive; default Corrective |
| resolutions | Table | Child rows → `quality_action_resolution` |
| review | VARCHAR(140) | FK → quality_review |
| feedback | VARCHAR(140) | FK → quality_feedback |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_00 | Section Break | Resolution |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_action_name (name)
- INDEX ix_quality_action_goal (name, goal)
- INDEX ix_quality_action_procedure (name, procedure)
- INDEX ix_quality_action_review (name, review)
- INDEX ix_quality_action_feedback (name, feedback)

---

14.3 quality_feedback

Description: Quality Feedback — Feedback on your quality from a customer or employee.. Served by the `quality` microservice. Naming: format:QA-FB-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_feedback\quality_feedback.py` (+ test file)
- class members (4): set_parameters [method (not ported)], validate [ported], validate_parameters [method (not ported)], get_parameters_to_validate [method (not ported)]

Doc meta: `actions`=[] · `autoname`=format:QA-FB-{#####} · `description`=Feedback on your quality from a customer or employee. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality-feedback · `editable_grid`=1 · `icon`=message-square-text · `links`=[{"group":"Actions","link_doctype":"Quality Action","link_fieldname":"feedback"}] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| template | VARCHAR(140) NOT NULL | FK → quality_feedback_template |
| parameters | Table | Child rows → `quality_feedback_parameter` {fetch_from=template.feedback_values} |
| document_type | VARCHAR(140) NOT NULL | one of: User, Customer |
| document_name | VARCHAR(140) NOT NULL | FK via document_type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_00 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_feedback_name (name)
- INDEX ix_quality_feedback_template (name, template)

---

14.4 quality_feedback_template

Description: Quality Feedback Template — The questions to ask when collecting quality feedback.. Served by the `quality` microservice. Naming: field:template. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_feedback_template\quality_feedback_template.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `autoname`=field:template · `description`=The questions to ask when collecting quality feedback. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality-feedback-template · `editable_grid`=1 · `icon`=file-text · `links`=[{"group":"Records","link_doctype":"Quality Feedback","link_fieldname":"template"}] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| template | VARCHAR(140) NOT NULL | unique |
| parameters | Table | Child rows → `quality_feedback_template_parameter` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_feedback_template_name (name)
- UNIQUE INDEX uq_quality_feedback_template_template (template)

---

14.5 quality_goal

Description: Quality Goal — Something you measure and improve on a schedule, like on-time delivery.. Served by the `quality` microservice. Naming: field:goal. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_goal\quality_goal.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `autoname`=field:goal · `description`=Something you measure and improve on a schedule, like on-time delivery. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality_goal · `editable_grid`=1 · `icon`=target · `index_web_pages_for_search`=1 · `links`=[{"group":"Review","link_doctype":"Quality Review","link_fieldname":"goal"}] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| frequency | VARCHAR(140) | one of: None, Daily, Weekly, Monthly, Quarterly; default None |
| procedure | VARCHAR(140) | FK → quality_procedure |
| date | VARCHAR(140) | one of: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31 {depends_on=eval:doc.frequency == 'Monthly' \|\| doc.frequency == 'Quarterly';} |
| weekday | VARCHAR(140) | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday {depends_on=eval:doc.frequency == 'Weekly';} |
| objectives | Table | Child rows → `quality_goal_objective` |
| goal | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_01 | Section Break | Objectives |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_goal_name (name)
- INDEX ix_quality_goal_procedure (name, procedure)
- UNIQUE INDEX uq_quality_goal_goal (goal)

---

14.6 quality_meeting

Description: Quality Meeting — A meeting to review quality, with its agenda and minutes.. Served by the `quality` microservice. Naming: format:QA-MEET-{YY}-{MM}-{DD}-.###. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_meeting\quality_meeting.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=format:QA-MEET-{YY}-{MM}-{DD}-.### · `description`=A meeting to review quality, with its agenda and minutes. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality_meeting · `editable_grid`=1 · `icon`=users · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) | one of: Open, Closed; default Open |
| minutes | Table | Child rows → `quality_meeting_minutes` |
| agenda | Table | Child rows → `quality_meeting_agenda` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_00 | Section Break |  |
| sb_01 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_meeting_name (name)

---

14.7 quality_procedure

Description: Quality Procedure — The steps of a process you follow to keep quality in check.. Served by the `quality` microservice. Nested-set tree (lft/rgt). Naming: field:quality_procedure_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_procedure\quality_procedure.py` (+ test file)
- class members (10): before_save [pending], validate_nsm_parent [method (not ported)], on_update [pending], on_trash [pending], check_for_incorrect_child [method (not ported)], set_parent [method (not ported)], remove_parent_from_old_child [method (not ported)], set_parent_of_child [method (not ported)], add_child_to_parent [method (not ported)], remove_child_from_old_parent [method (not ported)]
- whitelisted server methods (2): get_children, add_node

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:quality_procedure_name · `description`=The steps of a process you follow to keep quality in check. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality_procedure · `editable_grid`=1 · `icon`=clipboard-list · `is_tree`=1 · `links`=[{"group":"Reviews","link_doctype":"Quality Review","link_fieldname":"procedure"},{"group":"Goals","link_doctype":"Quality Goal","link_fieldname":"procedure"},{"group":"Actions","link_doctype":"Quality Action","link_fieldname":"procedure"},{"group":"Actions","link_doctype":"Non Conformance","link_fieldname":"procedure"}] · `nsm_parent_field`=parent_quality_procedure · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parent_quality_procedure | VARCHAR(140) | FK → quality_procedure {ignore_user_permissions=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| lft | INT | Left Index {read_only=1} |
| rgt | INT | Right Index {read_only=1} |
| old_parent | VARCHAR(140) | old_parent {read_only=1} |
| processes | Table | Child rows → `quality_procedure_process` |
| quality_procedure_name | VARCHAR(140) NOT NULL | unique |
| process_owner | VARCHAR(140) | FK → user |
| process_owner_full_name | VARCHAR(140) | Process Owner Full Name {fetch_from=process_owner.full_name; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break | Parent |
| section_break_3 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_procedure_name (name)
- INDEX ix_quality_procedure_parent_quality_procedure (name, parent_quality_procedure)
- UNIQUE INDEX uq_quality_procedure_quality_procedure_name (quality_procedure_name)
- INDEX ix_quality_procedure_process_owner (name, process_owner)

---

14.8 quality_review

Description: Quality Review — A periodic check of how a quality goal is going.. Served by the `quality` microservice. Naming: format:QA-REV-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_review\quality_review.py` (+ test file)
- class members (5): validate [ported], set_objectives [method (not ported)], validate_objectives [method (not ported)], get_reviews_to_validate [method (not ported)], set_status [method (not ported)]
- module functions (4): review, is_review_date, create_review, get_quarter

Doc meta: `actions`=[] · `autoname`=format:QA-REV-{#####} · `description`=A periodic check of how a quality goal is going. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality_review · `editable_grid`=1 · `icon`=clipboard-check · `index_web_pages_for_search`=1 · `links`=[{"group":"Review","link_doctype":"Quality Action","link_fieldname":"review"}] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=goal · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| date | DATE | default Today {read_only=1} |
| procedure | VARCHAR(140) | FK → quality_procedure {fetch_from=goal.procedure; read_only=1} |
| additional_information | TEXT | Additional Information |
| reviews | Table | Child rows → `quality_review_objective` |
| status | VARCHAR(140) | one of: Open, Passed, Failed; default Open {read_only=1} |
| goal | VARCHAR(140) NOT NULL | FK → quality_goal |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_00 | Section Break | Review |
| sb_01 | Section Break | Notes |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_review_name (name)
- INDEX ix_quality_review_procedure (name, procedure)
- INDEX ix_quality_review_goal (name, goal)

---

## Child Tables

14.9 quality_action_resolution

Description: Quality Action Resolution — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_action_resolution\quality_action_resolution.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| problem | TEXT | Problem |
| resolution | TEXT | Resolution |
| status | VARCHAR(140) | one of: Open, Completed |
| responsible | VARCHAR(140) | FK → user |
| completion_by | DATE | Completion By |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_action_resolution_name (name)
- INDEX ix_quality_action_resolution_responsible (name, responsible)

---

14.10 quality_feedback_parameter

Description: Quality Feedback Parameter — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_feedback_parameter\quality_feedback_parameter.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parameter | VARCHAR(140) | Parameter {read_only=1} |
| rating | VARCHAR(140) | one of: , 1, 2, 3, 4, 5 |
| feedback | TEXT | Feedback |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_00 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_feedback_parameter_name (name)

---

14.11 quality_feedback_template_parameter

Description: Quality Feedback Template Parameter — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_feedback_template_parameter\quality_feedback_template_parameter.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parameter | VARCHAR(140) NOT NULL | Parameter |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_feedback_template_parameter_name (name)

---

14.12 quality_goal_objective

Description: Quality Goal Objective — child table rows embedded in parent documents. Served by the `quality` microservice. Naming: format:{####}.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_goal_objective\quality_goal_objective.py`

Doc meta: `actions`=[] · `autoname`=format:{####} · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Expression · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| objective | TEXT NOT NULL | Objective |
| target | VARCHAR(140) | Target |
| uom | VARCHAR(140) | FK → uom |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_goal_objective_name (name)
- INDEX ix_quality_goal_objective_uom (name, uom)

---

14.13 quality_meeting_agenda

Description: Quality Meeting Agenda — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_meeting_agenda\quality_meeting_agenda.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| agenda | TEXT | Agenda |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_meeting_agenda_name (name)

---

14.14 quality_meeting_minutes

Description: Quality Meeting Minutes — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_meeting_minutes\quality_meeting_minutes.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| minute | TEXT | Minute |
| document_type | VARCHAR(140) NOT NULL | one of: Quality Review, Quality Action, Quality Feedback |
| document_name | VARCHAR(140) | FK via document_type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break |  |
| cb_00 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_meeting_minutes_name (name)

---

14.15 quality_procedure_process

Description: Quality Procedure Process — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_procedure_process\quality_procedure_process.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| process_description | TEXT | Process Description {columns=8} |
| procedure | VARCHAR(140) | FK → quality_procedure; Link existing Quality Procedure. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_procedure_process_name (name)
- INDEX ix_quality_procedure_process_procedure (name, procedure)

---

14.16 quality_review_objective

Description: Quality Review Objective — child table rows embedded in parent documents. Served by the `quality` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\quality_management\doctype\quality_review_objective\quality_review_objective.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| objective | TEXT | Objective {columns=3; read_only=1} |
| target | VARCHAR(140) | Target {columns=2; read_only=1} |
| uom | VARCHAR(140) | FK → uom {columns=1; fetch_from=target_unit; read_only=1} |
| review | TEXT | Review |
| status | VARCHAR(140) | one of: Open, Passed, Failed; default Open {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break | Review |
| cb_00 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_review_objective_name (name)
- INDEX ix_quality_review_objective_uom (name, uom)

---
