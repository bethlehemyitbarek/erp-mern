# SECTION 28: WORKFLOW — Data Model

> ERPNext-MERN · 10 tables (5 standalone + 5 child)

28.1 workflow

Description: Workflow — Defines workflow states and rules for a document.. Served by the `core` microservice. Naming: field:workflow_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow\workflow.py` (+ test file)
- class members (17): validate [ported], on_update [pending], on_trash [pending], create_custom_field_for_workflow_state [method (not ported)], update_default_workflow_status [method (not ported)], get_higher_priority_workflows [method (not ported)], get_peer_states [method (not ported)], get_condition_criteria [method (not ported)], validate_docstatus [method (not ported)], applies_to [method (not ported)], validate_fields_in_conditions [method (not ported)], validate_shared_state_field [method (not ported)], validate_no_ambiguous_peer [method (not ported)], is_disjoint_from [method (not ported)], is_contradictory [method (not ported)], set_active [method (not ported)], get_other_active_workflows [method (not ported)]
- whitelisted server methods (2): get_workflow_state_count, get_workflow_methods
- module functions (5): group_conditions_by_field, is_allowed_by, get_pinned_value, to_inclusive_bound, is_empty_range

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=field:workflow_name · `description`=Defines workflow states and rules for a document. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/workflow · `icon`=workflow · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workflow_name | VARCHAR(140) NOT NULL | unique |
| document_type | VARCHAR(140) NOT NULL | FK → doctype; DocType on which this Workflow is applicable. {in_standard_filter=1} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | Activating a workflow without conditions deactivates the other workflows of this document type that have no conditions.; default 0 |
| override_status | TINYINT(1) NOT NULL DEFAULT 0 | If Checked workflow status will not override status in list view; default 0 |
| send_email_alert | TINYINT(1) NOT NULL DEFAULT 0 | Emails will be sent with next possible workflow actions; default 0 |
| enable_action_confirmation | TINYINT(1) NOT NULL DEFAULT 0 | If checked, a confirmation will be required before performing workflow actions.; default 0 |
| priority | INT | Workflows with a higher priority are matched first. |
| conditions | Table | Child rows → `workflow_condition` |
| states | Table | Child rows → `workflow_document_state` |
| transitions | Table | Child rows → `workflow_transition` |
| workflow_state_field | VARCHAR(140) NOT NULL | Field that represents the Workflow State of the transaction (if field is not present, a new hidden Custom Field will be created); default workflow_state |
| workflow_data | JSON | Workflow Data |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| conditions_section | Section Break | Conditions |
| states_head | Section Break | States |
| transition_rules | Section Break | Transition Rules |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_name (name)
- UNIQUE INDEX uq_workflow_workflow_name (workflow_name)
- INDEX ix_workflow_document_type (name, document_type)

---

28.2 workflow_action

Description: Workflow Action — Workflow module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_action\workflow_action.py` (+ test file)
- class members (1): user_has_permission [method (not ported)]
- module functions (27): on_doctype_update, get_permission_query_conditions, has_permission, process_workflow_actions, apply_action, confirm_action, return_success_page, return_action_confirmation_page, return_link_expired_page, get_user_who_set_workflow_state, update_completed_workflow_actions, get_allowed_roles, get_workflow_action_by_role, update_completed_workflow_actions_using_role, get_next_possible_transitions, get_users_next_action_data, create_workflow_actions_for_roles, send_workflow_action_email, deduplicate_actions, get_workflow_action_url, get_confirm_workflow_action_url, is_workflow_action_already_created, clear_workflow_actions, get_doc_workflow_state, get_common_email_args, get_email_template_from_workflow, get_state_optional_field_value

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/workflow-actions · `editable_grid`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=reference_name · `track_changes`=1

Permissions (1 rows):

| Role | delete | read |
|---|---|---|
| Desk User | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) | one of: Open, Completed |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| reference_doctype | VARCHAR(140) | FK → doctype |
| user | VARCHAR(140) | FK → user {search_index=1} |
| workflow_state | VARCHAR(140) | Workflow State |
| completed_by | VARCHAR(140) | FK → user {depends_on=eval: doc.completed_by; read_only=1} |
| completed_by_role | VARCHAR(140) | FK → role {depends_on=eval: doc.completed_by_role; read_only=1} |
| permitted_roles | Table MultiSelect | Child rows → `workflow_action_permitted_role` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_action_name (name)
- INDEX ix_workflow_action_reference_doctype (name, reference_doctype)
- INDEX ix_workflow_action_user (name, user)
- INDEX ix_workflow_action_user_search (user)
- INDEX ix_workflow_action_completed_by (name, completed_by)
- INDEX ix_workflow_action_completed_by_role (name, completed_by_role)

---

28.3 workflow_action_master

Description: Workflow Action Master — Workflow Action Master. Served by the `core` microservice. Naming: field:workflow_action_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_action_master\workflow_action_master.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:workflow_action_name · `description`=Workflow Action Master · `icon`=fa fa-flag · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workflow_action_name | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_action_master_name (name)
- UNIQUE INDEX uq_workflow_action_master_workflow_action_name (workflow_action_name)

---

28.4 workflow_state

Description: Workflow State — Workflow state represents the current state of a document.. Served by the `core` microservice. Naming: field:workflow_state_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_state\workflow_state.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:workflow_state_name · `description`=Workflow state represents the current state of a document. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/workflow-state · `icon`=fa fa-flag · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | share | write | select |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workflow_state_name | VARCHAR(140) NOT NULL | unique |
| style | VARCHAR(140) | one of: , Primary, Info, Success, Warning, Danger, Inverse; Style represents the button color: Success - Green, Danger - Red, Inverse - Black, Primary - Dark Blue, Info - Light Blue, Warning - Orange |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| icon | Icon | Icon |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_state_name (name)
- UNIQUE INDEX uq_workflow_state_workflow_state_name (workflow_state_name)

---

28.5 workflow_transition_tasks

Description: Workflow Transition Tasks — Workflow module document. Served by the `core` microservice. Naming: prompt.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_transition_tasks\workflow_transition_tasks.py` (+ test file)
- class members (1): validate [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=prompt · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/workflow-transition-tasks · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tasks | Table | Child rows → `workflow_transition_task` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_transition_tasks_name (name)

---

## Child Tables

28.6 workflow_action_permitted_role

Description: Workflow Action Permitted Role — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_action_permitted_role\workflow_action_permitted_role.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=hash · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) | FK → role |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_action_permitted_role_name (name)
- INDEX ix_workflow_action_permitted_role_role (name, role)

---

28.7 workflow_condition

Description: Workflow Condition — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_condition\workflow_condition.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| field | VARCHAR(140) NOT NULL | Field |
| condition | VARCHAR(140) NOT NULL | one of: =, !=, >, <, >=, <= |
| value | VARCHAR(140) NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_condition_name (name)

---

28.8 workflow_document_state

Description: Workflow Document State — Represents the states allowed in one document and role assigned to change the state.. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_document_state\workflow_document_state.py`

Doc meta: `actions`=[] · `description`=Represents the states allowed in one document and role assigned to change the state. · `document_type`=Setup · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| state | VARCHAR(140) NOT NULL | FK → workflow_state {print_width=160px; width=160px} |
| doc_status | VARCHAR(140) | one of: 0, 1, 2; 0 - Draft; 1 - Submitted; 2 - Cancelled; default 0 {print_width=80px; width=80px} |
| update_field | VARCHAR(140) | Update Field |
| update_value | VARCHAR(140) | Value to set when this workflow state is applied. Use plain text (e.g. Approved) or an expression if “Evaluate as Expression” is enabled. |
| allow_edit | VARCHAR(140) NOT NULL | FK → role {print_width=160px; width=160px} |
| message | TEXT | Message {print_width=160px; width=160px} |
| next_action_email_template | VARCHAR(140) | FK → email_template |
| is_optional_state | TINYINT(1) NOT NULL DEFAULT 0 | Workflow Action is not created for optional states; default 0 |
| workflow_builder_id | VARCHAR(140) | Workflow Builder ID |
| avoid_status_override | TINYINT(1) NOT NULL DEFAULT 0 | If Checked workflow status will not override status in list view; default 0 |
| send_email | TINYINT(1) NOT NULL DEFAULT 0 | Send email when document transitions to the state.; default 1 |
| evaluate_as_expression | TINYINT(1) NOT NULL DEFAULT 0 | Check this if the Update Value is a formula or expression (e.g. doc.amount * 2). Leave unchecked for plain text values.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_9 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_document_state_name (name)
- INDEX ix_workflow_document_state_state (name, state)
- INDEX ix_workflow_document_state_allow_edit (name, allow_edit)
- INDEX ix_workflow_document_state_next_action_email_template (name, next_action_email_template)

---

28.9 workflow_transition

Description: Workflow Transition — Defines actions on states and the next step and allowed roles.. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_transition\workflow_transition.py`

Doc meta: `actions`=[] · `description`=Defines actions on states and the next step and allowed roles. · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| state | VARCHAR(140) NOT NULL | FK → workflow_state {print_width=200px; width=200px} |
| action | VARCHAR(140) NOT NULL | FK → workflow_action_master {print_width=200px; width=200px} |
| next_state | VARCHAR(140) NOT NULL | FK → workflow_state {print_width=200px; width=200px} |
| allowed | VARCHAR(140) NOT NULL | FK → role {print_width=200px; width=200px} |
| allow_self_approval | TINYINT(1) NOT NULL DEFAULT 0 | Allow approval for creator of the document; default 1 |
| condition | TEXT | Condition |
| workflow_builder_id | VARCHAR(140) | Workflow Builder ID |
| send_email_to_creator | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.allow_self_approval == 1} |
| transition_tasks | VARCHAR(140) | FK → workflow_transition_tasks |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| conditions | Section Break | Conditions |
| column_break_7 | Column Break |  |
| example | HTML | Example |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_transition_name (name)
- INDEX ix_workflow_transition_state (name, state)
- INDEX ix_workflow_transition_action (name, action)
- INDEX ix_workflow_transition_next_state (name, next_state)
- INDEX ix_workflow_transition_allowed (name, allowed)
- INDEX ix_workflow_transition_transition_tasks (name, transition_tasks)

---

28.10 workflow_transition_task

Description: Workflow Transition Task — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\workflow\doctype\workflow_transition_task\workflow_transition_task.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| task | VARCHAR(140) NOT NULL | Task {in_preview=1} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_preview=1} |
| link | VARCHAR(140) | FK via task {depends_on=eval: ["Server Script", "Webhook"].includes(doc.task); fetch_if_empty=1; mandatory_depends_on=eval: ["Server Script", "Webhook"].includes(doc.task)} |
| asynchronous | TINYINT(1) NOT NULL DEFAULT 0 | Spawns actions in a background job; default 0 {in_preview=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workflow_transition_task_name (name)

---
