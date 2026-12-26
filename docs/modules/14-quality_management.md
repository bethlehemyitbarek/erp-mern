# Module 14: Quality Management

**16 DocTypes** — 8 standalone, 8 child tables.

## Functional Requirements

Quality: procedures (nested), goals + objectives, reviews, meetings, actions, feedback templates + feedbacks, non-conformances, quality inspection linkage.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Non Conformance | doc | `format:QA-NC-{#####}` | quality | ✓ |
| Quality Action | doc | `format:QA-ACT-{#####}` | quality | ✓ |
| Quality Action Resolution | child | `auto` | quality | — |
| Quality Feedback | doc | `format:QA-FB-{#####}` | quality | ✓ |
| Quality Feedback Parameter | child | `auto` | quality | — |
| Quality Feedback Template | doc | `field:template` | quality | ✓ |
| Quality Feedback Template Parameter | child | `auto` | quality | — |
| Quality Goal | doc | `field:goal` | quality | ✓ |
| Quality Goal Objective | child | `format:{####}` | quality | — |
| Quality Meeting | doc | `format:QA-MEET-{YY}-{MM}-{DD}-.###` | quality | ✓ |
| Quality Meeting Agenda | child | `auto` | quality | — |
| Quality Meeting Minutes | child | `auto` | quality | — |
| Quality Procedure | doc | `field:quality_procedure_name` | quality | ✓ |
| Quality Procedure Process | child | `auto` | quality | — |
| Quality Review | doc | `format:QA-REV-{#####}` | quality | ✓ |
| Quality Review Objective | child | `auto` | quality | — |

---

### Non Conformance

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `format:QA-NC-{#####}`
- Something that did not meet your quality standard.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject` | Subject | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `procedure` | Procedure | Link | Quality Procedure | ✓ |  | ✓ |  |  |  |
| 3 | `status` | Status | Select | Open Resolved Cancelled | ✓ |  | ✓ |  |  |  |
| 4 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `details` | Details | Text Editor |  |  |  |  |  |  |  |
| 6 | `process_owner` | Process Owner | Data |  |  |  |  |  |  |  |
| 7 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `full_name` | Full Name | Data |  |  |  |  |  |  |  |
| 9 | `corrective_action` | Corrective Action | Text Editor |  |  |  |  |  |  |  |
| 10 | `preventive_action` | Preventive Action | Text Editor |  |  |  |  |  |  |  |

- **Ported logic** (`services/quality/controllers/non_conformance.js`): hooks [validate]

### Quality Action

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `format:QA-ACT-{#####}`
- What you did to fix or prevent a quality problem.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `goal` | Goal | Link | Quality Goal |  |  | ✓ |  |  |  |
| 2 | `date` | Date | Date |  |  | Today | ✓ |  |  |  |
| 3 | `procedure` | Procedure | Link | Quality Procedure |  |  |  |  |  |  |
| 4 | `status` | Status | Select | Open Completed |  | Open | ✓ |  |  |  |
| 5 | `corrective_preventive` | Corrective/Preventive | Select | Corrective Preventive | ✓ | Corrective | ✓ |  |  |  |
| 6 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `sb_00` | Resolution | Section Break |  |  |  |  |  |  |  |
| 8 | `resolutions` | Resolutions | Table | Quality Action Resolution |  |  |  |  |  |  |
| 9 | `review` | Review | Link | Quality Review |  |  | ✓ |  |  |  |
| 10 | `feedback` | Feedback | Link | Quality Feedback |  |  |  |  |  |  |

- **Ported logic** (`services/quality/controllers/quality_action.js`): hooks [validate]

### Quality Feedback

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `format:QA-FB-{#####}`
- Feedback on your quality from a customer or employee.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `template` | Template | Link | Quality Feedback Template | ✓ |  | ✓ |  |  |  |
| 2 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `sb_00` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `parameters` | Parameters | Table | Quality Feedback Parameter |  |  |  |  |  |  |
| 5 | `document_type` | Type | Select | User Customer | ✓ |  | ✓ |  |  |  |
| 6 | `document_name` | Feedback By | Dynamic Link | document_type | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/quality/controllers/quality_feedback.js`): hooks [validate]

### Quality Feedback Template

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `field:template`
- The questions to ask when collecting quality feedback.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `template` | Template Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `sb_00` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `parameters` | Parameters | Table | Quality Feedback Template Parameter | ✓ |  |  |  |  |  |

- **Ported logic** (`services/quality/controllers/quality_feedback_template.js`): hooks [validate]

### Quality Goal

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `field:goal`
- Something you measure and improve on a schedule, like on-time delivery.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `frequency` | Monitoring Frequency | Select | None Daily Weekly Monthly Quarterly |  | None | ✓ |  |  |  |
| 2 | `procedure` | Procedure | Link | Quality Procedure |  |  | ✓ |  |  |  |
| 3 | `date` | Date | Select | 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 |  |  |  |  |  |  |
| 4 | `weekday` | Weekday | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday |  |  |  |  |  |  |
| 5 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `sb_01` | Objectives | Section Break |  |  |  |  |  |  |  |
| 7 | `objectives` | Objectives | Table | Quality Goal Objective |  |  |  |  |  |  |
| 8 | `goal` | Goal | Data |  | ✓ |  |  | ✓ |  |  |

- **Ported logic** (`services/quality/controllers/quality_goal.js`): hooks [validate]

### Quality Meeting

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `format:QA-MEET-{YY}-{MM}-{DD}-.###`
- A meeting to review quality, with its agenda and minutes.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select | Open Closed |  | Open |  |  |  |  |
| 2 | `minutes` | Minutes | Table | Quality Meeting Minutes |  |  |  |  |  |  |
| 3 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `sb_00` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `agenda` | Agenda | Table | Quality Meeting Agenda |  |  |  |  |  |  |
| 6 | `sb_01` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/quality/controllers/quality_meeting.js`): hooks [validate]

### Quality Procedure

*standalone · tree · tracked — module Quality Management, service `quality`*
- **Naming:** `field:quality_procedure_name`
- The steps of a process you follow to keep quality in check.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parent_quality_procedure` | Parent Procedure | Link | Quality Procedure |  |  |  |  |  |  |
| 2 | `is_group` | Is Group | Check |  |  | 0 |  |  |  |  |
| 3 | `lft` | Left Index | Int |  |  |  |  |  | ✓ |  |
| 4 | `rgt` | Right Index | Int |  |  |  |  |  | ✓ |  |
| 5 | `old_parent` | old_parent | Data |  |  |  |  |  | ✓ |  |
| 6 | `sb_00` | Parent | Section Break |  |  |  |  |  |  |  |
| 7 | `processes` | Processes | Table | Quality Procedure Process |  |  |  |  |  |  |
| 8 | `quality_procedure_name` | Quality Procedure | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 9 | `process_owner` | Process Owner | Link | User |  |  |  |  |  |  |
| 10 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `process_owner_full_name` | Process Owner Full Name | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/quality/controllers/quality_procedure.js`): hooks [validate]

### Quality Review

*standalone · tracked — module Quality Management, service `quality`*
- **Naming:** `format:QA-REV-{#####}`
- A periodic check of how a quality goal is going.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `date` | Date | Date |  |  | Today | ✓ |  |  |  |
| 2 | `procedure` | Procedure | Link | Quality Procedure |  |  |  |  |  |  |
| 3 | `additional_information` | Additional Information | Text |  |  |  |  |  |  |  |
| 4 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `sb_00` | Review | Section Break |  |  |  |  |  |  |  |
| 6 | `sb_01` | Notes | Section Break |  |  |  |  |  |  |  |
| 7 | `reviews` | Reviews | Table | Quality Review Objective |  |  |  |  |  |  |
| 8 | `status` | Status | Select | Open Passed Failed |  | Open |  |  |  |  |
| 9 | `goal` | Goal | Link | Quality Goal | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/quality/controllers/quality_review.js`): hooks [validate]

---

## Child Tables

### Quality Action Resolution

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `problem` | Problem | Long Text |  |  |  | ✓ |  |  |  |
| 2 | `resolution` | Resolution | Text Editor |  |  |  | ✓ |  |  |  |
| 3 | `status` | Status | Select | Open Completed |  |  | ✓ |  |  |  |
| 4 | `responsible` | Responsible | Link | User |  |  | ✓ |  |  |  |
| 5 | `completion_by` | Completion By | Date |  |  |  | ✓ |  |  |  |

### Quality Feedback Parameter

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parameter` | Parameter | Data |  |  |  | ✓ |  |  |  |
| 2 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `rating` | Rating | Select |  1 2 3 4 5 |  |  | ✓ |  |  |  |
| 4 | `sb_00` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `feedback` | Feedback | Text Editor |  |  |  | ✓ |  |  |  |

### Quality Feedback Template Parameter

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parameter` | Parameter | Data |  | ✓ |  | ✓ |  |  |  |

### Quality Goal Objective

*child table · tracked · naming:Expression — module Quality Management, service `quality`*
- **Naming:** `format:{####}`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `objective` | Objective | Text |  | ✓ |  | ✓ |  |  |  |
| 2 | `target` | Target | Data |  |  |  | ✓ |  |  |  |
| 3 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 4 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |

### Quality Meeting Agenda

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `agenda` | Agenda | Text Editor |  |  |  | ✓ |  |  |  |

### Quality Meeting Minutes

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sb_00` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `minute` | Minute | Text Editor |  |  |  | ✓ |  |  |  |
| 3 | `document_type` | Document Type | Select | Quality Review Quality Action Quality Feedback | ✓ |  | ✓ |  |  |  |
| 4 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `document_name` | Document Name | Dynamic Link | document_type |  |  | ✓ |  |  |  |

### Quality Procedure Process

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `process_description` | Process Description | Text Editor |  |  |  | ✓ |  |  |  |
| 2 | `procedure` | Sub Procedure | Link | Quality Procedure |  |  | ✓ |  |  | Link existing Quality Procedure. |

### Quality Review Objective

*child table · tracked — module Quality Management, service `quality`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `objective` | Objective | Text |  |  |  | ✓ |  |  |  |
| 2 | `target` | Target | Data |  |  |  | ✓ |  |  |  |
| 3 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 4 | `review` | Review | Text Editor |  |  |  | ✓ |  |  |  |
| 5 | `sb_00` | Review | Section Break |  |  |  |  |  |  |  |
| 6 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `status` | Status | Select | Open Passed Failed |  | Open | ✓ |  |  |  |
