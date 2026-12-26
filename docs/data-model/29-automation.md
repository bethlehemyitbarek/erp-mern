# SECTION 29: AUTOMATION — Data Model

> ERPNext-MERN · 16 tables (10 standalone + 6 child)

29.1 assignment_rule

Description: Assignment Rule — Automatically Assign Documents to Users. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\assignment_rule\assignment_rule.py` (+ test file)
- class members (18): validate [pending], clear_cache [method (not ported)], validate_document_types [method (not ported)], validate_users [method (not ported)], validate_assignment_days [method (not ported)], apply_unassign [method (not ported)], apply_assign [method (not ported)], do_assignment [method (not ported)], clear_assignment [method (not ported)], close_assignments [method (not ported)], get_user [method (not ported)], get_user_round_robin [method (not ported)], get_user_load_balancing [method (not ported)], get_user_based_on_field [method (not ported)], get_weighted_user [method (not ported)], safe_eval [method (not ported)], get_assignment_days [method (not ported)], is_rule_not_applicable_today [method (not ported)]
- whitelisted server methods (1): bulk_apply
- module functions (6): get_assignments, reopen_closed_assignment, apply, update_due_date, get_assignment_rules, get_repeated

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `description`=Automatically Assign Documents to Users · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/assignment-rule · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype |
| priority | INT | Higher priority rule will be applied first |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| description | TEXT NOT NULL | Example: {{ subject }}; default Automatic Assignment |
| assign_condition | TEXT NOT NULL | Simple Python Expression, Example: <code class="language-python">status == 'Open' and issue_type == 'Bug'</code> |
| unassign_condition | TEXT | Simple Python Expression, Example: <code class="language-python">status in ("Closed", "Cancelled")</code> |
| rule | VARCHAR(140) NOT NULL | one of: Round Robin, Load Balancing, Based on Field, Weighted Distribution |
| users | Table MultiSelect | Child rows → `assignment_rule_user` {depends_on=eval:in_list(['Round Robin', "Load Balancing"],  doc.rule); mandatory_depends_on=eval:!doc.disabled && in_list(['Round Robin', "Load Balancing"],  doc.rule)} |
| last_user | VARCHAR(140) | FK → user {read_only=1} |
| close_condition | TEXT | Simple Python Expression, Example: <code class="language-python">status == "Invalid"</code> |
| assignment_days | Table | Child rows → `assignment_rule_day` |
| due_date_based_on | VARCHAR(140) | Value from this field will be set as the due date in the ToDo {depends_on=document_type} |
| field | VARCHAR(140) | Field {depends_on=eval: doc.rule == 'Based on Field'; mandatory_depends_on=eval: doc.rule == 'Based on Field'} |
| current_index | INT | Current Index {depends_on=eval:doc.rule=='Weighted Distribution'; read_only=1} |
| weighted_users | Table | Child rows → `assignment_rule_user` {depends_on=eval:doc.rule=='Weighted Distribution'; mandatory_depends_on=eval:doc.rule=='Weighted Distribution'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| assignment_rules_section | Section Break | Assignment Rules |
| column_break_6 | Column Break |  |
| assign_to_users_section | Section Break | Assign To Users |
| section_break_10 | Section Break |  |
| sb | Section Break | Assignment Days |
| column_break_mkgo | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_assignment_rule_name (name)
- INDEX ix_assignment_rule_document_type (name, document_type)
- INDEX ix_assignment_rule_last_user (name, last_user)

---

29.2 auto_repeat

Description: Auto Repeat — Automation module document. Served by the `core` microservice. Naming: format:AUT-AR-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\auto_repeat\auto_repeat.py` (+ test file)
- class members (31): validate [ported], before_insert [pending], on_update [pending], on_trash [pending], set_dates [method (not ported)], unlink_if_applicable [method (not ported)], validate_reference_doctype [method (not ported)], validate_reference_permission [method (not ported)], validate_submit_on_creation [method (not ported)], validate_attach_print [method (not ported)], validate_dates [method (not ported)], validate_email_id [method (not ported)], validate_auto_repeat_days [method (not ported)], update_auto_repeat_id [method (not ported)], update_status [method (not ported)], is_completed [method (not ported)], get_auto_repeat_schedule [method (not ported)], create_documents [method (not ported)], make_new_documents [method (not ported)], make_new_document [method (not ported)], update_doc [method (not ported)], set_auto_repeat_period [method (not ported)], get_next_schedule_date [method (not ported)], get_days [method (not ported)], get_offset_for_weekly_frequency [method (not ported)], get_auto_repeat_days [method (not ported)], send_notification [method (not ported)], get_message_without_print [method (not ported)], fetch_linked_contacts [method (not ported)], disable_auto_repeat [method (not ported)], notify_error_to_user [method (not ported)]
- whitelisted server methods (4): make_auto_repeat, update_reference, unlink_auto_repeat, generate_message_preview
- module functions (7): get_next_date, get_auto_repeat_period, get_next_weekday, make_auto_repeat_entry, create_repeated_entries, get_auto_repeat_entries, get_auto_repeat_doctypes

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=format:AUT-AR-{#####} · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/auto-repeat · `editable_grid`=1 · `icon`=repeat · `link_display_mode`=Search · `links`=[] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `search_fields`=reference_document · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=reference_document · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| reference_document | VARCHAR(140) NOT NULL | FK via reference_doctype {no_copy=1} |
| start_date | DATE NOT NULL | default Today |
| end_date | DATE | End Date |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| frequency | VARCHAR(140) NOT NULL | one of: , Daily, Weekly, Fortnightly, Monthly, Quarterly, Half-yearly, Yearly |
| repeat_on_day | INT | Repeat on Day {depends_on=eval: in_list(["Monthly", "Quarterly", "Half-yearly", "Yearly"], doc.frequency) && !doc.repeat_on_last_day } |
| next_schedule_date | DATE | Next Schedule Date {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| notify_by_email | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| recipients | TEXT | Recipients {depends_on=notify_by_email} |
| template | VARCHAR(140) | FK → email_template {depends_on=eval: doc.notify_by_email} |
| subject | VARCHAR(140) | To add dynamic subject, use jinja tags like  <div><pre><code>New {{ doc.doctype }} #{{ doc.name }}</code></pre></div> {depends_on=eval: doc.notify_by_email} |
| message | TEXT | default Please find attached {{ doc.doctype }} #{{ doc.name }} {depends_on=eval: doc.notify_by_email} |
| print_format | VARCHAR(140) | FK → print_format {depends_on=eval: doc.notify_by_email && doc.attach_print} |
| status | VARCHAR(140) | one of: , Active, Disabled, Completed {read_only=1} |
| repeat_on_last_day | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.frequency === 'Monthly'} |
| repeat_on_days | Table | Child rows → `auto_repeat_day` {depends_on=eval:doc.frequency==='Weekly';} |
| submit_on_creation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| generate_separate_documents_for_each_assignee | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| assignee | Table MultiSelect | Child rows → `auto_repeat_user` |
| attach_print | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.notify_by_email} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| section_break_10 | Tab Break | Schedule |
| column_break_12 | Column Break |  |
| notification | Tab Break | Notification |
| get_contacts | Button | Get Contacts |
| preview_message | Button | Preview Message |
| section_break_16 | Section Break |  |
| section_break_looa | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_auto_repeat_name (name)
- INDEX ix_auto_repeat_reference_doctype (name, reference_doctype)
- INDEX ix_auto_repeat_next_schedule_date_search (next_schedule_date)
- INDEX ix_auto_repeat_template (name, template)
- INDEX ix_auto_repeat_print_format (name, print_format)

---

29.3 automation_event_subscription

Description: Automation Event Subscription — Automation module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_event_subscription\automation_event_subscription.py`
- class members (1): autoname [pending]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `in_create`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | delete | read |
|---|---|---|
| System Manager | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| event_name | VARCHAR(140) NOT NULL | Event Name {search_index=1} |
| correlation_key | VARCHAR(140) NOT NULL | Correlation Key {search_index=1} |
| status | VARCHAR(140) NOT NULL | one of: Waiting, Matched, Timed Out, Cancelled; default Waiting {search_index=1} |
| expires_at | DATETIME(6) NOT NULL | Expires At {search_index=1} |
| run | VARCHAR(140) NOT NULL | FK → automation_run |
| step_key | VARCHAR(140) NOT NULL | Step Key |
| resume_queue | VARCHAR(140) NOT NULL | FK → automation_trigger_queue |
| event_payload | JSON | Event Payload |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_references | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_event_subscription_name (name)
- INDEX ix_automation_event_subscription_event_name_search (event_name)
- INDEX ix_automation_event_subscription_correlation_key_search (correlation_key)
- INDEX ix_automation_event_subscription_status_search (status)
- INDEX ix_automation_event_subscription_expires_at_search (expires_at)
- INDEX ix_automation_event_subscription_run (name, run)
- INDEX ix_automation_event_subscription_resume_queue (name, resume_queue)

---

29.4 automation_flow

Description: Automation Flow — Automation module document. Served by the `core` microservice. Naming: format:AUTO-{#####}.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_flow\automation_flow.py` (+ test file)
- class members (24): validate [pending], validate_ready_to_enable [method (not ported)], validate_actions [method (not ported)], validate_action_params [method (not ported)], get_action_targets [method (not ported)], validate_action_aliases [method (not ported)], set_step_key [method (not ported)], untrusted_author [method (not ported)], author_to_check [method (not ported)], validate_execution_identity [method (not ported)], validate_readable_fields [method (not ported)], validate_branch [method (not ported)], if_step_at [method (not ported)], validate_action_context [method (not ported)], validate_step [method (not ported)], validate_wait [method (not ported)], validate_event_wait [method (not ported)], validate_document_type [method (not ported)], validate_trigger_config [method (not ported)], validate_field_exists [method (not ported)], set_next_run [method (not ported)], validate_cron [method (not ported)], on_update [pending], on_trash [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=format:AUTO-{#####} · `beta`=1 · `editable_grid`=1 · `links`=[] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| document_type | VARCHAR(140) | FK → doctype; Blocked for child tables (istable). Required for document and date-based triggers. {in_standard_filter=1} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | Enabling requires at least one action and a valid trigger.; default 0 {in_standard_filter=1} |
| disabled_reason | TEXT | Disabled Reason {depends_on=disabled_reason; read_only=1} |
| trigger_type | VARCHAR(140) NOT NULL | one of: Doc Created, Doc Updated, Field Value Changed, Doc Deleted, Doc Submitted, Doc Cancelled, Date Based, Scheduled, Custom Event, Manual {in_standard_filter=1} |
| trigger_field | VARCHAR(140) | Trigger Field {depends_on=eval:doc.trigger_type=='Field Value Changed'} |
| from_value | VARCHAR(140) | Empty = any value. {depends_on=eval:doc.trigger_type=='Field Value Changed'} |
| to_value | VARCHAR(140) | Empty = any value. {depends_on=eval:doc.trigger_type=='Field Value Changed'} |
| custom_event | VARCHAR(140) | Matches the event name passed to emit(). {depends_on=eval:doc.trigger_type=='Custom Event'} |
| date_field | VARCHAR(140) | Date Field {depends_on=eval:doc.trigger_type=='Date Based'} |
| date_offset | INT | Date Offset (Days) {depends_on=eval:doc.trigger_type=='Date Based'} |
| date_direction | VARCHAR(140) | one of: Before, After {depends_on=eval:doc.trigger_type=='Date Based'} |
| cron_expression | VARCHAR(140) | Standard 5-field cron, for example <code>0 9 * * 1</code>. {depends_on=eval:doc.trigger_type=='Scheduled'} |
| next_run | DATETIME(6) | Next Run {depends_on=eval:doc.trigger_type=='Scheduled'; no_copy=1; read_only=1; search_index=1} |
| filters | TEXT | Filters {read_only=1} |
| condition | TEXT | Optional. For logic the match fields cannot express, such as OR groups. The document is available as <code>doc</code>; the match fields and this expression must all be true. |
| relationships | JSON | Relationships |
| revalidate_on_run | TINYINT(1) NOT NULL DEFAULT 0 | Re-check filters and condition in the worker before executing.; default 0 |
| actions | Table | Child rows → `automation_action` |
| run_as | VARCHAR(140) | one of: Triggering User, Document Owner, Automation User; default Automation User |
| automation_user | VARCHAR(140) | FK → user; default Administrator {depends_on=eval:doc.run_as=='Automation User'} |
| stop_on_error | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_basic | Column Break |  |
| trigger_section | Section Break | Trigger |
| column_break_trigger | Column Break |  |
| conditions_section | Section Break | Conditions |
| filters_editor | HTML | Match Fields |
| advanced_condition_section | Section Break | Advanced Condition |
| actions_section | Section Break | Actions |
| settings_section | Section Break | Settings |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_flow_name (name)
- INDEX ix_automation_flow_document_type (name, document_type)
- INDEX ix_automation_flow_next_run_search (next_run)
- INDEX ix_automation_flow_automation_user (name, automation_user)

---

29.5 automation_run

Description: Automation Run — Automation module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_run\automation_run.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `editable_grid`=1 · `grid_page_length`=50 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=automation_title

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| automation | VARCHAR(140) | FK → automation_flow {in_standard_filter=1} |
| automation_title | VARCHAR(140) | Denormalized so the run survives deletion of its Automation Flow. {read_only=1} |
| status | VARCHAR(140) | one of: Running, Waiting, Success, Partially Failed, Failed, Skipped {in_standard_filter=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| user | VARCHAR(140) | FK → user {read_only=1} |
| depth | INT | Recursion Depth {read_only=1} |
| queue_row | VARCHAR(140) | Trigger Queue Row {read_only=1} |
| started_at | DATETIME(6) | Started At {read_only=1} |
| ended_at | DATETIME(6) | Ended At {read_only=1} |
| error_summary | TEXT | Error Summary {read_only=1} |
| steps | Table | Child rows → `automation_run_step` {read_only=1} |
| actions_snapshot | JSON | The flow's steps as they were when the run started. A resumed run executes these, not the current flow. {read_only=1} |
| relationships | JSON | Relationships Snapshot {read_only=1} |
| run_state | JSON | Step outputs, record aliases and branch choices a resumed run picks up. {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_head | Column Break |  |
| timing_section | Section Break | Timing |
| column_break_timing | Column Break |  |
| steps_section | Section Break | Steps |
| snapshot_section | Section Break | Snapshot |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_run_name (name)
- INDEX ix_automation_run_automation (name, automation)
- INDEX ix_automation_run_reference_doctype (name, reference_doctype)
- INDEX ix_automation_run_user (name, user)

---

29.6 automation_settings

Description: Automation Settings — Tuning for the automation engine: dispatch limits, drain behaviour, retention and payload limits.. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_settings\automation_settings.py`

Doc meta: `actions`=[] · `description`=Tuning for the automation engine: dispatch limits, drain behaviour, retention and payload limits. · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disable_automations | TINYINT(1) NOT NULL DEFAULT 0 | Stop dispatching automations site-wide. Queued rows are left untouched.; default 0 |
| max_depth | INT | How many times an automation may trigger another before the chain is refused.; default 3 {non_negative=1} |
| failure_threshold | INT | Consecutive failures after which a flow is auto-disabled and its owner notified.; default 10 {non_negative=1} |
| stale_running_minutes | INT | How long a claimed row may stay Running before it is assumed crashed and requeued.; default 30 {non_negative=1} |
| max_attempts | INT | How many times a claimed row is retried when its run fails outside the flow's own steps, before the row is marked Failed.; default 3 {non_negative=1} |
| drain_seconds | DECIMAL(18,6) | Seconds a drain may keep claiming batches. 0 derives it from the queue's own timeout.; default 0 {non_negative=1} |
| commit_every | INT | Rows a drain runs between commits.; default 50 {non_negative=1} |
| queue_retention_days | INT | Days a Failed or Skipped queue row is kept before the nightly sweep removes it.; default 7 {non_negative=1} |
| step_output_limit | INT | Bytes of output a step may publish to later steps. Larger output is dropped, not failed.; default 65536 {non_negative=1} |
| event_payload_limit | INT | Bytes an emitted event payload may carry.; default 65536 {non_negative=1} |
| allow_unregistered_events | TINYINT(1) NOT NULL DEFAULT 0 | Accept emit() calls for events no app registered through the automation_events hook.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| general_section | Section Break | General |
| reliability_section | Section Break | Reliability |
| column_break_reliability | Column Break |  |
| retention_section | Section Break | Retention |
| limits_section | Section Break | Limits |
| column_break_limits | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_settings_name (name)

---

29.7 automation_trigger_queue

Description: Automation Trigger Queue — Automation module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_trigger_queue\automation_trigger_queue.py` (+ test file)
- module functions (8): on_doctype_update, ensure_dedup_indexes, _waiting_states_sql, _ensure_partial_dedup_index, _ensure_dedup_column, _get_partial_dedup_index_definition, _covers_waiting_states, _rebuild_dedup_column

Doc meta: `actions`=[] · `autoname`=hash · `in_create`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| automation | VARCHAR(140) NOT NULL | FK → automation_flow {search_index=1} |
| ref_doctype | VARCHAR(140) | Reference Document Type {search_index=1} |
| ref_name | VARCHAR(140) | Reference Name |
| status | VARCHAR(140) | one of: Pending, Scheduled, Running, Done, Failed, Skipped; default Pending {in_standard_filter=1; search_index=1} |
| triggered_at | DATETIME(6) | Triggered At |
| run_after | DATETIME(6) | Null = run as soon as possible. Used by waits and date/cron triggers. {search_index=1} |
| attempt | INT | default 0 |
| depth | INT | default 0 |
| triggered_by | VARCHAR(140) | FK → user |
| event_payload | JSON | Payload for custom emit() events. |
| resume_run | VARCHAR(140) | Resume Run |
| resume_from_idx | INT | Resume From Step |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_scheduling | Column Break |  |
| section_break_payload | Section Break |  |
| section_break_resume | Section Break | Wait Resume |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_trigger_queue_name (name)
- INDEX ix_automation_trigger_queue_automation (name, automation)
- INDEX ix_automation_trigger_queue_automation_search (automation)
- INDEX ix_automation_trigger_queue_ref_doctype_search (ref_doctype)
- INDEX ix_automation_trigger_queue_status_search (status)
- INDEX ix_automation_trigger_queue_run_after_search (run_after)
- INDEX ix_automation_trigger_queue_triggered_by (name, triggered_by)

---

29.8 milestone

Description: Milestone — Automation module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\milestone\milestone.py` (+ test file)
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/milestone-tracker · `icon`=milestone · `in_create`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=reference_type · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_type | VARCHAR(140) NOT NULL | FK → doctype {read_only=1; search_index=1} |
| reference_name | VARCHAR(140) NOT NULL | Document {read_only=1} |
| track_field | VARCHAR(140) NOT NULL | Track Field {read_only=1} |
| value | VARCHAR(140) NOT NULL | Value {read_only=1} |
| milestone_tracker | VARCHAR(140) | FK → milestone_tracker |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_milestone_name (name)
- INDEX ix_milestone_reference_type (name, reference_type)
- INDEX ix_milestone_reference_type_search (reference_type)
- INDEX ix_milestone_milestone_tracker (name, milestone_tracker)

---

29.9 milestone_tracker

Description: Milestone Tracker — Track milestones for any document. Served by the `core` microservice. Naming: format:{document_type}-{track_field}. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\milestone_tracker\milestone_tracker.py` (+ test file)
- class members (3): on_update [pending], on_trash [pending], apply [method (not ported)]
- module functions (2): evaluate_milestone, get_milestone_trackers

Doc meta: `actions`=[] · `autoname`=format:{document_type}-{track_field} · `description`=Track milestones for any document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/milestone-tracker · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype; unique |
| track_field | VARCHAR(140) NOT NULL | Field to Track |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_milestone_tracker_name (name)
- INDEX ix_milestone_tracker_document_type (name, document_type)
- UNIQUE INDEX uq_milestone_tracker_document_type (document_type)

---

29.10 reminder

Description: Reminder — Automation module document. Served by the `core` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\reminder\reminder.py` (+ test file)
- class members (3): clear_old_logs [method (not ported)], validate [ported], send_reminder [method (not ported)]
- whitelisted server methods (1): create_new_reminder
- module functions (1): send_reminders

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `default_view`=List · `editable_grid`=1 · `icon`=bell-ring · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=description

Permissions (1 rows):

| Role | create | delete | if_owner | read | write |
|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user; default __user {search_index=1} |
| reminder_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| reminder_docname | VARCHAR(140) | FK via reminder_doctype {read_only=1} |
| remind_at | DATETIME(6) NOT NULL | default now {search_index=1} |
| description | TEXT NOT NULL | Description |
| notified | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_reminder_name (name)
- INDEX ix_reminder_user (name, user)
- INDEX ix_reminder_user_search (user)
- INDEX ix_reminder_reminder_doctype (name, reminder_doctype)
- INDEX ix_reminder_remind_at_search (remind_at)

---

## Child Tables

29.11 assignment_rule_day

Description: Assignment Rule Day — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\assignment_rule_day\assignment_rule_day.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| day | VARCHAR(140) | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_assignment_rule_day_name (name)

---

29.12 assignment_rule_user

Description: Assignment Rule User — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\assignment_rule_user\assignment_rule_user.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user |
| weight | INT | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_assignment_rule_user_name (name)
- INDEX ix_assignment_rule_user_user (name, user)

---

29.13 auto_repeat_day

Description: Auto Repeat Day — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\auto_repeat_day\auto_repeat_day.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| day | VARCHAR(140) NOT NULL | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_auto_repeat_day_name (name)

---

29.14 auto_repeat_user

Description: Auto Repeat User — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\auto_repeat_user\auto_repeat_user.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_auto_repeat_user_name (name)
- INDEX ix_auto_repeat_user_user (name, user)

---

29.15 automation_action

Description: Automation Action — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_action\automation_action.py`
- class members (3): validate [pending], on_trash [pending], reject_change_outside_flow [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| step_key | VARCHAR(140) | Step Key |
| step_type | VARCHAR(140) | default Action |
| action_type | VARCHAR(140) | Action Type {columns=3} |
| target | VARCHAR(140) | Named record alias this action operates on.; default trigger |
| output_alias | VARCHAR(140) | Optional alias for the destination reference returned by this action. |
| params | JSON | Parameters {columns=5} |
| step_condition | TEXT | Optional. The step runs only if this expression is true. |
| related_condition | JSON | Optional. Checked against a related record. |
| parent_step | INT | Parent Step |
| branch | VARCHAR(140) | one of: , If, Else {depends_on=parent_step} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_action_name (name)

---

29.16 automation_run_step

Description: Automation Run Step — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\automation\doctype\automation_run_step\automation_run_step.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| step_idx | INT | Step {columns=1} |
| step_key | VARCHAR(140) | Step Key |
| action_type | VARCHAR(140) | Action Type {columns=3} |
| status | VARCHAR(140) | one of: Success, Failed, Skipped, Waiting {columns=2} |
| duration_ms | INT | Duration (ms) {columns=2} |
| detail | TEXT | Truncated to 5k characters. |
| message | TEXT | What the action threw as a message, if it failed. |
| exception | VARCHAR(140) | Exception |
| traceback | TEXT | Traceback |
| condition | TEXT | The step condition that skipped this step. |
| condition_values | JSON | Condition Values |
| output | JSON | Small structured result returned by the action. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_automation_run_step_name (name)

---
