# Module 28: Workflow

**10 DocTypes** — 5 standalone, 5 child tables.

## Functional Requirements

State machines: workflows (states + transitions + actions), workflow states/action masters, transition tasks.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Workflow | doc | `field:workflow_name` | core | ✓ |
| Workflow Action | doc | `auto` | core | — |
| Workflow Action Master | doc | `field:workflow_action_name` | core | ✓ |
| Workflow Action Permitted Role | child | `hash` | core | — |
| Workflow Condition | child | `auto` | core | — |
| Workflow Document State | child | `auto` | core | — |
| Workflow State | doc | `field:workflow_state_name` | core | ✓ |
| Workflow Transition | child | `auto` | core | — |
| Workflow Transition Task | child | `auto` | core | — |
| Workflow Transition Tasks | doc | `prompt` | core | — |

---

### Workflow

*standalone · tracked · naming:By fieldname — module Workflow, service `core`*
- **Naming:** `field:workflow_name`
- Defines workflow states and rules for a document.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workflow_name` | Workflow Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  | DocType on which this Workflow is applicable. |
| 3 | `is_active` | Is Active | Check |  |  | 0 |  |  |  | Activating a workflow without conditions deactivates the other workflows of this document type that have no conditions. |
| 4 | `override_status` | Don't Override Status | Check |  |  | 0 |  |  |  | If Checked workflow status will not override status in list view |
| 5 | `send_email_alert` | Send Email Alert | Check |  |  | 0 |  |  |  | Emails will be sent with next possible workflow actions |
| 6 | `enable_action_confirmation` | Enable Action Confirmation | Check |  |  | 0 |  |  |  | If checked, a confirmation will be required before performing workflow actions. |
| 7 | `conditions_section` | Conditions | Section Break |  |  |  |  |  |  |  |
| 8 | `priority` | Priority | Int |  |  |  |  |  |  | Workflows with a higher priority are matched first. |
| 9 | `conditions` |  | Table | Workflow Condition |  |  |  |  |  | Restrict this workflow to documents matching all of these conditions. Leave empty to apply it to every document of this type. |
| 10 | `states_head` | States | Section Break |  |  |  |  |  |  | Different "States" this document can exist in. Like "Open", "Pending Approval" etc. |
| 11 | `states` | Document States | Table | Workflow Document State |  |  |  |  |  | All possible Workflow States and roles of the workflow. Docstatus Options: 0 is "Saved", 1 is "Submitted" and 2 is "Cancelled" |
| 12 | `transition_rules` | Transition Rules | Section Break |  |  |  |  |  |  | Rules for how states are transitions, like next state and which role is allowed to change state etc. |
| 13 | `transitions` | Transitions | Table | Workflow Transition |  |  |  |  |  | Rules defining transition of state in the workflow. |
| 14 | `workflow_state_field` | Workflow State Field | Data |  | ✓ | workflow_state |  |  |  | Field that represents the Workflow State of the transaction (if field is not present, a new hidden Custom Field will be created) |
| 15 | `workflow_data` | Workflow Data | JSON |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/core/controllers/workflow.js`): hooks [validate]

### Workflow Action

*standalone · tracked — module Workflow, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select | Open Completed |  |  | ✓ |  |  |  |
| 2 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 3 | `reference_doctype` | Reference Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 4 | `user` | User | Link | User |  |  |  |  | ✓ |  |
| 5 | `workflow_state` | Workflow State | Data |  |  |  |  |  | ✓ |  |
| 6 | `completed_by` | Completed By User | Link | User |  |  |  |  |  |  |
| 7 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `completed_by_role` | Completed By Role | Link | Role |  |  |  |  |  |  |
| 9 | `permitted_roles` | Permitted Roles | Table MultiSelect | Workflow Action Permitted Role |  |  |  |  |  |  |

### Workflow Action Master

*standalone · tracked — module Workflow, service `core`*
- **Naming:** `field:workflow_action_name`
- Workflow Action Master
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workflow_action_name` | Workflow Action Name | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/core/controllers/workflow_action_master.js`): hooks [autoname]

### Workflow State

*standalone · tracked · naming:By fieldname — module Workflow, service `core`*
- **Naming:** `field:workflow_state_name`
- Workflow state represents the current state of a document.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workflow_state_name` | State | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `icon` | Icon | Icon |  |  |  |  |  | ✓ | Icon will appear on the button |
| 3 | `style` | Style | Select |  Primary Info Success Warning Danger Inverse |  |  |  |  |  | Style represents the button color: Success - Green, Danger - Red, Inverse - Black, Primary - Dark Blue, Info - Light Blue, Warning - Orange |

- **Ported logic** (`services/core/controllers/workflow_state.js`): hooks [autoname]

### Workflow Transition Tasks

*standalone · naming:Set by user — module Workflow, service `core`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tasks` | Tasks | Table | Workflow Transition Task |  |  |  |  |  |  |

---

## Child Tables

### Workflow Action Permitted Role

*child table · naming:Random — module Workflow, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Link | Role |  |  |  |  |  |  |

### Workflow Condition

*child table — module Workflow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `field` | Field | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `condition` | Condition | Select | = != > < >= <= | ✓ |  | ✓ |  |  |  |
| 3 | `value` | Value | Data |  | ✓ |  | ✓ |  |  |  |

### Workflow Document State

*child table · tracked — module Workflow, service `core`*
- Represents the states allowed in one document and role assigned to change the state.

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `state` | State | Link | Workflow State | ✓ |  | ✓ |  |  |  |
| 2 | `doc_status` | Doc Status | Select | 0 1 2 |  | 0 | ✓ |  |  | 0 - Draft; 1 - Submitted; 2 - Cancelled |
| 3 | `update_field` | Update Field | Select |  |  |  | ✓ |  |  |  |
| 4 | `update_value` | Update Value | Data |  |  |  | ✓ |  |  | Value to set when this workflow state is applied. Use plain text (e.g. Approved) or an expression if “Evaluate as Expression” is enabled. |
| 5 | `allow_edit` | Only Allow Edit For | Link | Role | ✓ |  | ✓ |  |  |  |
| 6 | `message` | Message | Text |  |  |  | ✓ |  |  |  |
| 7 | `next_action_email_template` | Next Action Email Template | Link | Email Template |  |  |  |  |  |  |
| 8 | `is_optional_state` | Is Optional State | Check |  |  | 0 |  |  |  | Workflow Action is not created for optional states |
| 9 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `workflow_builder_id` | Workflow Builder ID | Data |  |  |  |  |  | ✓ |  |
| 12 | `avoid_status_override` | Don't Override Status | Check |  |  | 0 |  |  |  | If Checked workflow status will not override status in list view |
| 13 | `send_email` | Send Email On State | Check |  |  | 1 |  |  |  | Send email when document transitions to the state. |
| 14 | `evaluate_as_expression` | Evaluate as Expression | Check |  |  | 0 |  |  |  | Check this if the Update Value is a formula or expression (e.g. doc.amount * 2). Leave unchecked for plain text values. |

### Workflow Transition

*child table — module Workflow, service `core`*
- Defines actions on states and the next step and allowed roles.

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `state` | State | Link | Workflow State | ✓ |  | ✓ |  |  |  |
| 2 | `action` | Action | Link | Workflow Action Master | ✓ |  | ✓ |  |  |  |
| 3 | `next_state` | Next State | Link | Workflow State | ✓ |  | ✓ |  |  |  |
| 4 | `allowed` | Allowed | Link | Role | ✓ |  | ✓ |  |  |  |
| 5 | `allow_self_approval` | Allow Self Approval | Check |  |  | 1 |  |  |  | Allow approval for creator of the document |
| 6 | `conditions` | Conditions | Section Break |  |  |  |  |  |  |  |
| 7 | `condition` | Condition | Code | Python |  |  |  |  |  |  |
| 8 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `example` | Example | HTML | <pre><code>doc.grand_total &gt; 0</code></pre>  <p>Conditions should be written in simple Python. Please use properties available in the form only.</p> <p>Allowed functions: </p><ul> <li>frappe.db.get_value</li> <li>frappe.db.get_list</li> <li>frappe.session</li> <li>frappe.utils.now_datetime</li> <li>frappe.utils.get_datetime</li> <li>frappe.utils.add_to_date</li> <li>frappe.utils.now</li> </ul> <p>Example: </p><pre><code>doc.creation &gt; frappe.utils.add_to_date(frappe.utils.now_datetime(), days=-5, as_string=True, as_datetime=True) </code></pre><p></p> |  |  |  |  |  |  |
| 10 | `workflow_builder_id` | Workflow Builder ID | Data |  |  |  |  |  | ✓ |  |
| 11 | `send_email_to_creator` | Send Email To Creator | Check |  |  | 0 |  |  |  |  |
| 12 | `transition_tasks` | Transition Tasks | Link | Workflow Transition Tasks |  |  |  |  |  |  |

### Workflow Transition Task

*child table — module Workflow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `task` | Task | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 3 | `link` | Link | Dynamic Link | task |  |  |  |  |  |  |
| 4 | `asynchronous` | Asynchronous | Check |  |  | 0 | ✓ |  |  | Spawns actions in a background job |
