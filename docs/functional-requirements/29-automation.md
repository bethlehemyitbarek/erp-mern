# W29: Automation — Functional Requirements

> ERPNext-MERN · 16 DocTypes (10 standalone, 6 child) · 10 requirements

## Overview

Automation: assignment rules, event subscriptions, flows, triggers, runs and settings.

## Requirements

### AU-01: Assignment Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-01 |
| Requirement Name | Assignment Rule |
| Module | Automation / DocType Assignment Rule |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/assignment_rule.json` |
| Python Source | `frappe\frappe\automation\doctype\assignment_rule\assignment_rule.py` — 18 class members, 7 module functions; lifecycle hooks pending port: validate; whitelisted: bulk_apply |
| Description | The system shall maintain Assignment Rule records in the Automation module. Each record shall be named per rule `Prompt`. Required fields: `document_type` (Document Type), `description` (Description), `assign_condition` (Assign Condition), `rule` (Rule), `assignment_days` (Assignment Days). References: `document_type` → DocType; `last_user` → User. Child tables: `assignment_days` (Assignment Rule Day); `weighted_users` (Assignment Rule User). Flags: `disabled`. Data model: 22 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Assignment Rule, WHEN required fields (document_type, description, assign_condition) are missing, THEN the system blocks save with a validation error |
| System Impact | table `assignment_rule` in service `core` |

### AU-02: Auto Repeat [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-02 |
| Requirement Name | Auto Repeat |
| Module | Automation / DocType Auto Repeat |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Automation module — doctype spec `core/doctypes/auto_repeat.json` + ported controller |
| Python Source | `frappe\frappe\automation\doctype\auto_repeat\auto_repeat.py` — 31 class members, 11 module functions; lifecycle hooks pending port: before_insert, on_update, on_trash; whitelisted: make_auto_repeat, update_reference, unlink_auto_repeat, generate_message_preview |
| Description | The system shall maintain Auto Repeat records in the Automation module. Each record shall be named per rule `format:AUT-AR-{#####}`. Required fields: `reference_doctype` (Reference Document Type), `reference_document` (Reference Document), `start_date` (Start Date), `frequency` (Frequency). References: `reference_doctype` → DocType; `template` → Email Template; `print_format` → Print Format. Child tables: `repeat_on_days` (Auto Repeat Day). Flags: `disabled`, `notify_by_email`, `repeat_on_last_day`, `submit_on_creation`, `generate_separate_documents_for_each_assignee`, `attach_print`. The system shall reject the record with `Reference DocType + Document are required` when the rule fails. The system shall reject the record with `End Date cannot be before Start Date` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 29 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Auto Repeat, WHEN required fields (reference_doctype, reference_document, start_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Auto Repeat violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType + Document are required"<br>- GIVEN a Auto Repeat violating the rule, WHEN it is saved, THEN the system blocks with "End Date cannot be before Start Date" |
| System Impact | table `auto_repeat` in service `core`; controller `services/core/controllers/auto_repeat.js` |

### AU-03: Automation Event Subscription [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-03 |
| Requirement Name | Automation Event Subscription |
| Module | Automation / DocType Automation Event Subscription |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Automation module — doctype spec `core/doctypes/automation_event_subscription.json` |
| Python Source | `frappe\frappe\automation\doctype\automation_event_subscription\automation_event_subscription.py` — 1 class members, 1 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Automation Event Subscription records in the Automation module. Required fields: `event_name` (Event Name), `correlation_key` (Correlation Key), `status` (Status), `expires_at` (Expires At), `run` (Run), `step_key` (Step Key), `resume_queue` (Resume Queue). References: `run` → Automation Run; `resume_queue` → Automation Trigger Queue. Data model: 9 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Automation Event Subscription, WHEN required fields (event_name, correlation_key, status) are missing, THEN the system blocks save with a validation error |
| System Impact | table `automation_event_subscription` in service `core` |

### AU-04: Automation Flow [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-04 |
| Requirement Name | Automation Flow |
| Module | Automation / DocType Automation Flow |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/automation_flow.json` |
| Python Source | `frappe\frappe\automation\doctype\automation_flow\automation_flow.py` — 24 class members, 0 module functions; lifecycle hooks pending port: validate, on_update, on_trash |
| Description | The system shall maintain Automation Flow records in the Automation module. Each record shall be named per rule `format:AUTO-{#####}`. Required fields: `title` (Title), `trigger_type` (Trigger Type). References: `document_type` → DocType; `automation_user` → User. Child tables: `actions` (Automation Action). Flags: `enabled`, `revalidate_on_run`, `stop_on_error`. Data model: 30 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Automation Flow, WHEN required fields (title, trigger_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `automation_flow` in service `core` |

### AU-05: Automation Run [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-05 |
| Requirement Name | Automation Run |
| Module | Automation / DocType Automation Run |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/automation_run.json` |
| Python Source | `frappe\frappe\automation\doctype\automation_run\automation_run.py` — 1 class members, 1 module functions |
| Description | The system shall maintain Automation Run records in the Automation module. References: `automation` → Automation Flow; `reference_doctype` → DocType; `user` → User. Child tables: `steps` (Automation Run Step). Data model: 20 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a valid Automation Run, WHEN saved, THEN it is persisted and readable via /api/resource/Automation Run |
| System Impact | table `automation_run` in service `core` |

### AU-06: Automation Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-06 |
| Requirement Name | Automation Settings |
| Module | Automation / DocType Automation Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/automation_settings.json` + ported controller |
| Python Source | `frappe\frappe\automation\doctype\automation_settings\automation_settings.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Automation Settings records in the Automation module. Flags: `disable_automations`, `allow_unregistered_events`. Business logic hooks executed on the document pipeline: validate. Data model: 17 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a valid Automation Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Automation Settings |
| System Impact | table `automation_settings` in service `core`; controller `services/core/controllers/automation_settings.js` |

### AU-07: Automation Trigger Queue [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-07 |
| Requirement Name | Automation Trigger Queue |
| Module | Automation / DocType Automation Trigger Queue |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/automation_trigger_queue.json` |
| Python Source | `frappe\frappe\automation\doctype\automation_trigger_queue\automation_trigger_queue.py` — 0 class members, 8 module functions |
| Description | The system shall maintain Automation Trigger Queue records in the Automation module. Required fields: `automation` (Automation Flow). References: `automation` → Automation Flow; `triggered_by` → User. Data model: 15 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Automation Trigger Queue, WHEN required fields (automation) are missing, THEN the system blocks save with a validation error |
| System Impact | table `automation_trigger_queue` in service `core` |

### AU-08: Milestone [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-08 |
| Requirement Name | Milestone |
| Module | Automation / DocType Milestone |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/milestone.json` + ported controller |
| Python Source | `frappe\frappe\automation\doctype\milestone\milestone.py` — 0 class members, 1 module functions |
| Description | The system shall maintain Milestone records in the Automation module. Required fields: `reference_type` (Document Type), `reference_name` (Document), `track_field` (Track Field), `value` (Value). References: `reference_type` → DocType; `milestone_tracker` → Milestone Tracker. The system shall reject the record with `Milestone is required` when the rule fails. The system shall reject the record with `Milestone value cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Milestone, WHEN required fields (reference_type, reference_name, track_field) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Milestone violating the rule, WHEN it is saved, THEN the system blocks with "Milestone is required"<br>- GIVEN a Milestone violating the rule, WHEN it is saved, THEN the system blocks with "Milestone value cannot be negative" |
| System Impact | table `milestone` in service `core`; controller `services/core/controllers/milestone.js` |

### AU-09: Milestone Tracker [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-09 |
| Requirement Name | Milestone Tracker |
| Module | Automation / DocType Milestone Tracker |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Automation module — doctype spec `core/doctypes/milestone_tracker.json` + ported controller |
| Python Source | `frappe\frappe\automation\doctype\milestone_tracker\milestone_tracker.py` — 3 class members, 2 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Milestone Tracker records in the Automation module. Each record shall be named per rule `format:{document_type}-{track_field}`. Required fields: `document_type` (Document Type to Track), `track_field` (Field to Track). References: `document_type` → DocType. Flags: `disabled`. The system shall reject the record with `Document Type is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Milestone Tracker, WHEN required fields (document_type, track_field) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Milestone Tracker violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required" |
| System Impact | table `milestone_tracker` in service `core`; controller `services/core/controllers/milestone_tracker.js` |

### AU-10: Reminder [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AU-10 |
| Requirement Name | Reminder |
| Module | Automation / DocType Reminder |
| Priority | P1 |
| Actor | Desk User |
| Source | ERPNext Automation module — doctype spec `core/doctypes/reminder.json` + ported controller |
| Python Source | `frappe\frappe\automation\doctype\reminder\reminder.py` — 3 class members, 2 module functions; whitelisted: create_new_reminder |
| Description | The system shall maintain Reminder records in the Automation module. Required fields: `user` (User), `remind_at` (Remind At), `description` (Description). References: `user` → User; `reminder_doctype` → DocType. Flags: `notified`. The system shall reject the record with `remind_at is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Automation. |
| Acceptance Criteria | - GIVEN a new Reminder, WHEN required fields (user, remind_at, description) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Reminder violating the rule, WHEN it is saved, THEN the system blocks with "remind_at is required" |
| System Impact | table `reminder` in service `core`; controller `services/core/controllers/reminder.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Assignment Rule Day** (`assignment_rule_day`) — child rows
- **Assignment Rule User** (`assignment_rule_user`) — child rows
- **Auto Repeat Day** (`auto_repeat_day`) — child rows
- **Auto Repeat User** (`auto_repeat_user`) — child rows
- **Automation Action** (`automation_action`) — child rows
- **Automation Run Step** (`automation_run_step`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Sidebar** (1):

- Automation

**Workspace** (1):

- Automation
