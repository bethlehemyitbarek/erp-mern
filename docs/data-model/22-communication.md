# SECTION 22: COMMUNICATION — Data Model

> ERPNext-MERN · 2 tables (1 standalone + 1 child)

22.1 communication_medium

Description: Communication Medium — A channel customers reach you on, like a phone line.. Served by the `integrations` microservice. Naming: Prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\communication\doctype\communication_medium\communication_medium.py` (+ test file)
- class members (2): validate [pending], validate_timeslots [method (not ported)]

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=A channel customers reach you on, like a phone line. · `icon`=phone · `links`=[] · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| communication_medium_type | VARCHAR(140) NOT NULL | one of: Voice, Email, Chat |
| catch_all | VARCHAR(140) | FK → employee_group; If there is no assigned timeslot, then communication will be handled by this group |
| provider | VARCHAR(140) | FK → supplier |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| timeslots | Table | Child rows → `communication_medium_timeslot` |
| communication_channel | VARCHAR(140) | Communication Channel |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| timeslots_section | Section Break | Timeslots |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_communication_medium_name (name)
- INDEX ix_communication_medium_catch_all (name, catch_all)
- INDEX ix_communication_medium_provider (name, provider)

---

## Child Tables

22.2 communication_medium_timeslot

Description: Communication Medium Timeslot — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\communication\doctype\communication_medium_timeslot\communication_medium_timeslot.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| day_of_week | VARCHAR(140) NOT NULL | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday |
| from_time | TIME NOT NULL | From Time {columns=2} |
| to_time | TIME NOT NULL | To Time {columns=2} |
| employee_group | VARCHAR(140) NOT NULL | FK → employee_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_communication_medium_timeslot_name (name)
- INDEX ix_communication_medium_timeslot_employee_group (name, employee_group)

---
