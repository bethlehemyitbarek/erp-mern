# SECTION 20: TELEPHONY — Data Model

> ERPNext-MERN · 5 tables (4 standalone + 1 child)

20.1 call_log

Description: Call Log — A phone call made or received.. Served by the `integrations` microservice. Naming: field:id. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\telephony\doctype\call_log\call_log.py` (+ test file)
- class members (11): validate [ported], before_insert [pending], after_insert [pending], on_update [pending], notify_call_agents [method (not ported)], is_incoming_call [method (not ported)], add_link [method (not ported)], link_customer_of_contact [method (not ported)], trigger_call_popup [method (not ported)], get_agent_emails [method (not ported)], update_received_by [method (not ported)]
- whitelisted server methods (1): add_call_summary_and_call_type
- module functions (11): has_permission, get_permission_query_conditions, has_employee_user_permission, has_unrestricted_access, validate_call_type, get_employees_with_number, link_existing_conversations, get_unlinked_call_logs_with_number, get_new_phone_numbers, get_phone_numbers, get_linked_call_logs

Doc meta: `actions`=[] · `autoname`=field:id · `description`=A phone call made or received. · `icon`=phone · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=from · `track_changes`=1 · `track_views`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| id | VARCHAR(140) | unique {read_only=1} |
| from | VARCHAR(140) | From {read_only=1} |
| to | VARCHAR(140) | To {read_only=1} |
| status | VARCHAR(140) | one of: Ringing, In Progress, Completed, Failed, Busy, No Answer, Queued, Cancelled {read_only=1} |
| duration | INT | Call Duration in seconds {read_only=1} |
| recording_url | VARCHAR(140) | Recording URL |
| medium | VARCHAR(140) | Medium {read_only=1} |
| type | VARCHAR(140) | one of: Incoming, Outgoing {read_only=1} |
| links | Table | Child rows → `dynamic_link` |
| summary | TEXT | Summary |
| start_time | DATETIME(6) | Start Time {read_only=1} |
| end_time | DATETIME(6) | End Time {read_only=1} |
| customer | VARCHAR(140) | FK → customer {read_only=1} |
| employee_user_id | VARCHAR(140) | FK → user |
| type_of_call | VARCHAR(140) | FK → telephony_call_type |
| call_received_by | VARCHAR(140) | FK → employee {depends_on=to; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| recording_html | HTML | Recording HTML |
| section_break_19 | Section Break | Reference |
| column_break_4 | Column Break |  |
| section_break_11 | Section Break | Call Summary |
| call_details_section | Section Break | Call Details |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_call_log_name (name)
- UNIQUE INDEX uq_call_log_id (id)
- INDEX ix_call_log_customer (name, customer)
- INDEX ix_call_log_employee_user_id (name, employee_user_id)
- INDEX ix_call_log_type_of_call (name, type_of_call)
- INDEX ix_call_log_call_received_by (name, call_received_by)

---

20.2 incoming_call_settings

Description: Incoming Call Settings — Who answers incoming calls, and when.. Served by the `integrations` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\telephony\doctype\incoming_call_settings\incoming_call_settings.py` (+ test file)
- class members (5): validate [ported], validate_call_schedule_timeslot [method (not ported)], validate_call_schedule_overlaps [method (not ported)], check_timeslots_overlap [method (not ported)], time_to_seconds [method (not ported)]

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=Who answers incoming calls, and when. · `editable_grid`=1 · `icon`=phone-incoming · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| call_routing | VARCHAR(140) | one of: Sequential, Simultaneous; default Sequential |
| greeting_message | VARCHAR(140) | Greeting Message |
| agent_busy_message | VARCHAR(140) | Agent Busy Message |
| agent_unavailable_message | VARCHAR(140) | Agent Unavailable Message |
| call_handling_schedule | Table | Child rows → `incoming_call_handling_schedule` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_incoming_call_settings_name (name)

---

20.3 telephony_call_type

Description: Telephony Call Type — A grouping of calls, like sales or support.. Served by the `integrations` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: field:call_type. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\telephony\doctype\telephony_call_type\telephony_call_type.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:call_type · `description`=A grouping of calls, like sales or support. · `editable_grid`=1 · `icon`=tag · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Employee |  |  |  |  |  |  | 1 |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| call_type | VARCHAR(140) NOT NULL | unique |
| amended_from | VARCHAR(140) | FK → telephony_call_type {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_telephony_call_type_name (name)
- UNIQUE INDEX uq_telephony_call_type_call_type (call_type)
- INDEX ix_telephony_call_type_amended_from (name, amended_from)

---

20.4 voice_call_settings

Description: Voice Call Settings — Your calling preferences, like when you take calls.. Served by the `integrations` microservice. Naming: field:user. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\telephony\doctype\voice_call_settings\voice_call_settings.py` (+ test file)
- class members (2): before_insert [pending], set_user_for_restricted_creator [method (not ported)]
- module functions (3): has_permission, get_permission_query_conditions, is_admin

Doc meta: `actions`=[] · `autoname`=field:user · `description`=Your calling preferences, like when you take calls. · `editable_grid`=1 · `icon`=phone-call · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (5 rows):

| Role | create | email | export | print | read | report | write | delete | permlevel |
|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 2 |
| Desk User |  | 1 | 1 | 1 | 1 | 1 |  |  | 2 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user; unique {permlevel=1} |
| greeting_message | VARCHAR(140) | Greeting Message |
| agent_busy_message | VARCHAR(140) | Agent Busy Message |
| agent_unavailable_message | VARCHAR(140) | Agent Unavailable Message |
| call_receiving_device | VARCHAR(140) | one of: Computer, Phone; default Computer |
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
- UNIQUE INDEX uk_voice_call_settings_name (name)
- INDEX ix_voice_call_settings_user (name, user)
- UNIQUE INDEX uq_voice_call_settings_user (user)

---

## Child Tables

20.5 incoming_call_handling_schedule

Description: Incoming Call Handling Schedule — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\telephony\doctype\incoming_call_handling_schedule\incoming_call_handling_schedule.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| day_of_week | VARCHAR(140) NOT NULL | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday |
| from_time | TIME NOT NULL | default 9:00:00 |
| to_time | TIME NOT NULL | default 17:00:00 |
| agent_group | VARCHAR(140) NOT NULL | FK → employee_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_incoming_call_handling_schedule_name (name)
- INDEX ix_incoming_call_handling_schedule_agent_group (name, agent_group)

---
