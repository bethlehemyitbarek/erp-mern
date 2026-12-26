# W28: Workflow — Functional Requirements

> ERPNext-MERN · 10 DocTypes (5 standalone, 5 child) · 5 requirements

## Overview

State machines: workflows with states, transitions and actions.

## Requirements

### WF-01: Workflow [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WF-01 |
| Requirement Name | Workflow |
| Module | Workflow / DocType Workflow |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Workflow module — doctype spec `core/doctypes/workflow.json` + ported controller |
| Python Source | `frappe\frappe\workflow\doctype\workflow\workflow.py` — 17 class members, 7 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: get_workflow_state_count, get_workflow_methods |
| Description | The system shall maintain Workflow records in the Workflow module. Each record shall be named per rule `field:workflow_name`. Required fields: `workflow_name` (Workflow Name), `document_type` (Document Type), `workflow_state_field` (Workflow State Field). References: `document_type` → DocType. Child tables: `conditions` (Workflow Condition); `states` (Workflow Document State); `transitions` (Workflow Transition). Flags: `is_active`, `override_status`, `send_email_alert`, `enable_action_confirmation`. The system shall reject the record with `Document Type is required` when the rule fails. The system shall reject the record with `Workflow needs at least one state` when the rule fails. The system shall reject the record with `Duplicate workflow states` when the rule fails. The system shall reject the record with `Transition state ${t.state} not in states` when the rule fails. The system shall reject the record with `Transition next_state ${t.next_state} not in states` when the rule fails. The system shall reject the record with `Transition missing action` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 15 spec fields — see Data Model §Workflow. |
| Acceptance Criteria | - GIVEN a new Workflow, WHEN required fields (workflow_name, document_type, workflow_state_field) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Workflow violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required"<br>- GIVEN a Workflow violating the rule, WHEN it is saved, THEN the system blocks with "Workflow needs at least one state"<br>- GIVEN a Workflow violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate workflow states"<br>- GIVEN a Workflow violating the rule, WHEN it is saved, THEN the system blocks with "Transition state ${t.state} not in states"<br>- GIVEN a Workflow violating the rule, WHEN it is saved, THEN the system blocks with "Transition next_state ${t.next_state} not in states"<br>- GIVEN a Workflow violating the rule, WHEN it is saved, THEN the system blocks with "Transition missing action" |
| System Impact | table `workflow` in service `core`; controller `services/core/controllers/workflow.js` |

### WF-02: Workflow Action [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WF-02 |
| Requirement Name | Workflow Action |
| Module | Workflow / DocType Workflow Action |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Workflow module — doctype spec `core/doctypes/workflow_action.json` |
| Python Source | `frappe\frappe\workflow\doctype\workflow_action\workflow_action.py` — 1 class members, 27 module functions |
| Description | The system shall maintain Workflow Action records in the Workflow module. References: `reference_doctype` → DocType; `user` → User; `completed_by` → User; `completed_by_role` → Role. Data model: 9 spec fields — see Data Model §Workflow. |
| Acceptance Criteria | - GIVEN a valid Workflow Action, WHEN saved, THEN it is persisted and readable via /api/resource/Workflow Action |
| System Impact | table `workflow_action` in service `core` |

### WF-03: Workflow Action Master [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WF-03 |
| Requirement Name | Workflow Action Master |
| Module | Workflow / DocType Workflow Action Master |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Workflow module — doctype spec `core/doctypes/workflow_action_master.json` + ported controller |
| Python Source | `frappe\frappe\workflow\doctype\workflow_action_master\workflow_action_master.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Workflow Action Master records in the Workflow module. Each record shall be named per rule `field:workflow_action_name`. Required fields: `workflow_action_name` (Workflow Action Name). Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Workflow. |
| Acceptance Criteria | - GIVEN a new Workflow Action Master, WHEN required fields (workflow_action_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `workflow_action_master` in service `core`; controller `services/core/controllers/workflow_action_master.js` |

### WF-04: Workflow State [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WF-04 |
| Requirement Name | Workflow State |
| Module | Workflow / DocType Workflow State |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Workflow module — doctype spec `core/doctypes/workflow_state.json` + ported controller |
| Python Source | `frappe\frappe\workflow\doctype\workflow_state\workflow_state.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Workflow State records in the Workflow module. Each record shall be named per rule `field:workflow_state_name`. Required fields: `workflow_state_name` (State). Business logic hooks executed on the document pipeline: autoname. Data model: 3 spec fields — see Data Model §Workflow. |
| Acceptance Criteria | - GIVEN a new Workflow State, WHEN required fields (workflow_state_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `workflow_state` in service `core`; controller `services/core/controllers/workflow_state.js` |

### WF-05: Workflow Transition Tasks [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WF-05 |
| Requirement Name | Workflow Transition Tasks |
| Module | Workflow / DocType Workflow Transition Tasks |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Workflow module — doctype spec `core/doctypes/workflow_transition_tasks.json` |
| Python Source | `frappe\frappe\workflow\doctype\workflow_transition_tasks\workflow_transition_tasks.py` — 1 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Workflow Transition Tasks records in the Workflow module. Each record shall be named per rule `prompt`. Child tables: `tasks` (Workflow Transition Task). Data model: 1 spec fields — see Data Model §Workflow. |
| Acceptance Criteria | - GIVEN a valid Workflow Transition Tasks, WHEN saved, THEN it is persisted and readable via /api/resource/Workflow Transition Tasks |
| System Impact | table `workflow_transition_tasks` in service `core` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Workflow Action Permitted Role** (`workflow_action_permitted_role`) — child rows
- **Workflow Condition** (`workflow_condition`) — child rows
- **Workflow Document State** (`workflow_document_state`) — Represents the states allowed in one document and role assigned to change the state.
- **Workflow Transition** (`workflow_transition`) — Defines actions on states and the next step and allowed roles.
- **Workflow Transition Task** (`workflow_transition_task`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Page** (1):

- Workflow Builder

**Sidebar** (1):

- Workflow
