# W14: Quality Management — Functional Requirements

> ERPNext-MERN · 16 DocTypes (8 standalone, 8 child) · 8 requirements

## Overview

Quality system: procedures, goals and objectives, reviews, meetings, corrective actions, feedback templates and feedback, non-conformance.

## Requirements

### QM-01: Non Conformance [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-01 |
| Requirement Name | Non Conformance |
| Module | Quality Management / DocType Non Conformance |
| Priority | P1 |
| Actor | System Manager, Employee, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/non_conformance.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\non_conformance\non_conformance.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Non Conformance records in the Quality Management module. Each record shall be named per rule `format:QA-NC-{#####}`. Required fields: `subject` (Subject), `procedure` (Procedure), `status` (Status). References: `procedure` → Quality Procedure. The system shall reject the record with `Procedure is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Non Conformance, WHEN required fields (subject, procedure, status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Non Conformance violating the rule, WHEN it is saved, THEN the system blocks with "Procedure is required" |
| System Impact | table `non_conformance` in service `quality`; controller `services/quality/controllers/non_conformance.js` |

### QM-02: Quality Action [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-02 |
| Requirement Name | Quality Action |
| Module | Quality Management / DocType Quality Action |
| Priority | P1 |
| Actor | System Manager, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_action.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_action\quality_action.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Quality Action records in the Quality Management module. Each record shall be named per rule `format:QA-ACT-{#####}`. Required fields: `corrective_preventive` (Corrective/Preventive). References: `goal` → Quality Goal; `procedure` → Quality Procedure; `review` → Quality Review; `feedback` → Quality Feedback. Child tables: `resolutions` (Quality Action Resolution). The system shall reject the record with `Action is required` when the rule fails. The system shall reject the record with `Document Type is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Quality Action, WHEN required fields (corrective_preventive) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Action violating the rule, WHEN it is saved, THEN the system blocks with "Action is required"<br>- GIVEN a Quality Action violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required" |
| System Impact | table `quality_action` in service `quality`; controller `services/quality/controllers/quality_action.js` |

### QM-03: Quality Feedback [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-03 |
| Requirement Name | Quality Feedback |
| Module | Quality Management / DocType Quality Feedback |
| Priority | P1 |
| Actor | System Manager, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_feedback.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_feedback\quality_feedback.py` — 4 class members, 0 module functions |
| Description | The system shall maintain Quality Feedback records in the Quality Management module. Each record shall be named per rule `format:QA-FB-{#####}`. Required fields: `template` (Template), `document_type` (Type), `document_name` (Feedback By). References: `template` → Quality Feedback Template. Child tables: `parameters` (Quality Feedback Parameter). The system shall reject the record with `Template is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Quality Feedback, WHEN required fields (template, document_type, document_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Feedback violating the rule, WHEN it is saved, THEN the system blocks with "Template is required" |
| System Impact | table `quality_feedback` in service `quality`; controller `services/quality/controllers/quality_feedback.js` |

### QM-04: Quality Feedback Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-04 |
| Requirement Name | Quality Feedback Template |
| Module | Quality Management / DocType Quality Feedback Template |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_feedback_template.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_feedback_template\quality_feedback_template.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Quality Feedback Template records in the Quality Management module. Each record shall be named per rule `field:template`. Required fields: `template` (Template Name), `parameters` (Parameters). Child tables: `parameters` (Quality Feedback Template Parameter). The system shall reject the record with `Template name is required` when the rule fails. The system shall reject the record with `Feedback template needs parameters` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Quality Feedback Template, WHEN required fields (template, parameters) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Feedback Template violating the rule, WHEN it is saved, THEN the system blocks with "Template name is required"<br>- GIVEN a Quality Feedback Template violating the rule, WHEN it is saved, THEN the system blocks with "Feedback template needs parameters" |
| System Impact | table `quality_feedback_template` in service `quality`; controller `services/quality/controllers/quality_feedback_template.js` |

### QM-05: Quality Goal [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-05 |
| Requirement Name | Quality Goal |
| Module | Quality Management / DocType Quality Goal |
| Priority | P1 |
| Actor | System Manager, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_goal.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_goal\quality_goal.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Quality Goal records in the Quality Management module. Each record shall be named per rule `field:goal`. Required fields: `goal` (Goal). References: `procedure` → Quality Procedure. Child tables: `objectives` (Quality Goal Objective). The system shall reject the record with `Goal is required` when the rule fails. The system shall reject the record with `Procedure is required` when the rule fails. The system shall reject the record with `Objective rows need objective` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Quality Goal, WHEN required fields (goal) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Goal violating the rule, WHEN it is saved, THEN the system blocks with "Goal is required"<br>- GIVEN a Quality Goal violating the rule, WHEN it is saved, THEN the system blocks with "Procedure is required"<br>- GIVEN a Quality Goal violating the rule, WHEN it is saved, THEN the system blocks with "Objective rows need objective" |
| System Impact | table `quality_goal` in service `quality`; controller `services/quality/controllers/quality_goal.js` |

### QM-06: Quality Meeting [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-06 |
| Requirement Name | Quality Meeting |
| Module | Quality Management / DocType Quality Meeting |
| Priority | P1 |
| Actor | System Manager, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_meeting.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_meeting\quality_meeting.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Quality Meeting records in the Quality Management module. Each record shall be named per rule `format:QA-MEET-{YY}-{MM}-{DD}-.###`. Child tables: `minutes` (Quality Meeting Minutes); `agenda` (Quality Meeting Agenda). The system shall reject the record with `Agenda is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a Quality Meeting violating the rule, WHEN it is saved, THEN the system blocks with "Agenda is required" |
| System Impact | table `quality_meeting` in service `quality`; controller `services/quality/controllers/quality_meeting.js` |

### QM-07: Quality Procedure [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-07 |
| Requirement Name | Quality Procedure |
| Module | Quality Management / DocType Quality Procedure |
| Priority | P1 |
| Actor | System Manager, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_procedure.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_procedure\quality_procedure.py` — 10 class members, 2 module functions; lifecycle hooks pending port: before_save, on_update, on_trash; whitelisted: get_children, add_node |
| Description | The system shall maintain Quality Procedure records in the Quality Management module. Each record shall be named per rule `field:quality_procedure_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `quality_procedure_name` (Quality Procedure). References: `parent_quality_procedure` → Quality Procedure; `process_owner` → User. Child tables: `processes` (Quality Procedure Process). Flags: `is_group`. The system shall reject the record with `Procedure is required` when the rule fails. The system shall reject the record with `Procedure cannot contain itself` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Quality Procedure, WHEN required fields (quality_procedure_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Procedure violating the rule, WHEN it is saved, THEN the system blocks with "Procedure is required"<br>- GIVEN a Quality Procedure violating the rule, WHEN it is saved, THEN the system blocks with "Procedure cannot contain itself" |
| System Impact | table `quality_procedure` in service `quality`; controller `services/quality/controllers/quality_procedure.js` |

### QM-08: Quality Review [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | QM-08 |
| Requirement Name | Quality Review |
| Module | Quality Management / DocType Quality Review |
| Priority | P1 |
| Actor | System Manager, Quality Manager |
| Source | ERPNext Quality Management module — doctype spec `quality/doctypes/quality_review.json` + ported controller |
| Python Source | `erpnext\erpnext\quality_management\doctype\quality_review\quality_review.py` — 5 class members, 4 module functions |
| Description | The system shall maintain Quality Review records in the Quality Management module. Each record shall be named per rule `format:QA-REV-{#####}`. Required fields: `goal` (Goal). References: `procedure` → Quality Procedure; `goal` → Quality Goal. Child tables: `reviews` (Quality Review Objective). The system shall reject the record with `Goal is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 9 spec fields — see Data Model §Quality Management. |
| Acceptance Criteria | - GIVEN a new Quality Review, WHEN required fields (goal) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Review violating the rule, WHEN it is saved, THEN the system blocks with "Goal is required" |
| System Impact | table `quality_review` in service `quality`; controller `services/quality/controllers/quality_review.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Quality Action Resolution** (`quality_action_resolution`) — child rows
- **Quality Feedback Parameter** (`quality_feedback_parameter`) — child rows
- **Quality Feedback Template Parameter** (`quality_feedback_template_parameter`) — child rows
- **Quality Goal Objective** (`quality_goal_objective`) — child rows
- **Quality Meeting Agenda** (`quality_meeting_agenda`) — child rows
- **Quality Meeting Minutes** (`quality_meeting_minutes`) — child rows
- **Quality Procedure Process** (`quality_procedure_process`) — child rows
- **Quality Review Objective** (`quality_review_objective`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (1):

- Quality Inspections

**Module Onboarding** (1):

- Keep quality in check

**Number Card** (3):

- Open Non Conformances
- Open Quality Actions
- Open Quality Reviews

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Review | Script Report | Quality Action | .py script | System Manager, Quality Manager | not ported |

**Sidebar** (1):

- Quality

**Workspace** (1):

- Quality
