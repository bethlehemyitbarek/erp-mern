# Module 29: Automation

**16 DocTypes** — 10 standalone, 6 child tables.

## Functional Requirements

Automation engine: assignment rules, automation events/subscriptions, flows, triggers, runs, settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Assignment Rule | doc | `Prompt` | core | — |
| Assignment Rule Day | child | `auto` | core | — |
| Assignment Rule User | child | `auto` | core | — |
| Auto Repeat | doc | `format:AUT-AR-{#####}` | core | ✓ |
| Auto Repeat Day | child | `auto` | core | — |
| Auto Repeat User | child | `auto` | core | — |
| Automation Action | child | `auto` | core | — |
| Automation Event Subscription | doc | `auto` | core | — |
| Automation Flow | doc | `format:AUTO-{#####}` | core | — |
| Automation Run | doc | `hash` | core | — |
| Automation Run Step | child | `auto` | core | — |
| Automation Settings | single | `auto` | core | ✓ |
| Automation Trigger Queue | doc | `hash` | core | — |
| Milestone | doc | `auto` | core | ✓ |
| Milestone Tracker | doc | `format:{document_type}-{track_field}` | core | ✓ |
| Reminder | doc | `hash` | core | ✓ |

---

### Assignment Rule

*standalone · tracked · naming:Set by user — module Automation, service `core`*
- **Naming:** `Prompt`
- Automatically Assign Documents to Users
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `priority` | Priority | Int |  |  |  |  |  |  | Higher priority rule will be applied first |
| 3 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Small Text |  | ✓ | Automatic Assignment |  |  |  | Example: {{ subject }} |
| 6 | `assignment_rules_section` | Assignment Rules | Section Break |  |  |  |  |  |  |  |
| 7 | `assign_condition` | Assign Condition | Code | PythonExpression | ✓ |  | ✓ |  |  | Simple Python Expression, Example: <code class="language-python">status == 'Open' and issue_type == 'Bug'</code> |
| 8 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `unassign_condition` | Unassign Condition | Code | PythonExpression |  |  |  |  |  | Simple Python Expression, Example: <code class="language-python">status in ("Closed", "Cancelled")</code> |
| 10 | `assign_to_users_section` | Assign To Users | Section Break |  |  |  |  |  |  |  |
| 11 | `rule` | Rule | Select | Round Robin Load Balancing Based on Field Weighted Distribution | ✓ |  | ✓ |  |  |  |
| 12 | `users` | Users | Table MultiSelect | Assignment Rule User |  |  |  |  |  |  |
| 13 | `last_user` | Last User | Link | User |  |  |  |  |  |  |
| 14 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `close_condition` | Close Condition | Code | PythonExpression |  |  |  |  |  | Simple Python Expression, Example: <code class="language-python">status == "Invalid"</code> |
| 16 | `sb` | Assignment Days | Section Break |  |  |  |  |  |  |  |
| 17 | `assignment_days` | Assignment Days | Table | Assignment Rule Day | ✓ |  |  |  |  |  |
| 18 | `due_date_based_on` | Due Date Based On | Select |  |  |  |  |  |  | Value from this field will be set as the due date in the ToDo |
| 19 | `field` | Field | Select |  |  |  |  |  |  |  |
| 20 | `current_index` | Current Index | Int |  |  |  |  |  |  |  |
| 21 | `column_break_mkgo` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `weighted_users` | Users | Table | Assignment Rule User |  |  |  |  |  |  |

### Auto Repeat

*standalone · tracked · naming:Expression (old style) — module Automation, service `core`*
- **Naming:** `format:AUT-AR-{#####}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Reference Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `reference_document` | Reference Document | Dynamic Link | reference_doctype | ✓ |  |  |  |  |  |
| 3 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `start_date` | Start Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 5 | `end_date` | End Date | Date |  |  |  | ✓ |  |  |  |
| 6 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 7 | `section_break_10` | Schedule | Tab Break |  |  |  |  |  |  |  |
| 8 | `frequency` | Frequency | Select |  Daily Weekly Fortnightly Monthly Quarterly Half-yearly Yearly | ✓ |  | ✓ |  |  |  |
| 9 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `repeat_on_day` | Repeat on Day | Int |  |  |  |  |  |  |  |
| 11 | `next_schedule_date` | Next Schedule Date | Date |  |  |  |  |  |  |  |
| 12 | `notification` | Notification | Tab Break |  |  |  |  |  |  |  |
| 13 | `notify_by_email` | Notify by Email | Check |  |  | 0 |  |  |  |  |
| 14 | `recipients` | Recipients | Small Text |  |  |  |  |  |  |  |
| 15 | `get_contacts` | Get Contacts | Button |  |  |  |  |  |  |  |
| 16 | `template` | Template | Link | Email Template |  |  |  |  |  |  |
| 17 | `subject` | Subject | Data |  |  |  |  |  |  | To add dynamic subject, use jinja tags like  <div><pre><code>New {{ doc.doctype }} #{{ doc.name }}</code></pre></div> |
| 18 | `message` | Message | Text |  |  | Please find attached {{ doc.doctype }} #{{ doc.name }} |  |  |  |  |
| 19 | `preview_message` | Preview Message | Button |  |  |  |  |  |  |  |
| 20 | `print_format` | Print Format | Link | Print Format |  |  |  |  |  |  |
| 21 | `status` | Status | Select |  Active Disabled Completed |  |  | ✓ |  | ✓ |  |
| 22 | `repeat_on_last_day` | Repeat on Last Day of the Month | Check |  |  | 0 |  |  |  |  |
| 23 | `repeat_on_days` | Repeat on Days | Table | Auto Repeat Day |  |  |  |  |  |  |
| 24 | `submit_on_creation` | Submit on Creation | Check |  |  | 0 |  |  |  |  |
| 25 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `generate_separate_documents_for_each_assignee` | Generate Separate Documents For Each Assignee | Check |  |  | 0 |  |  |  |  |
| 27 | `section_break_looa` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `assignee` | Assignee | Table MultiSelect | Auto Repeat User |  |  |  |  |  |  |
| 29 | `attach_print` | Attach Print | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/core/controllers/auto_repeat.js`): hooks [validate]

### Automation Event Subscription

*standalone — module Automation, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `event_name` | Event Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `correlation_key` | Correlation Key | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `status` | Status | Select | Waiting Matched Timed Out Cancelled | ✓ | Waiting | ✓ |  |  |  |
| 4 | `expires_at` | Expires At | Datetime |  | ✓ |  |  |  |  |  |
| 5 | `column_break_references` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `run` | Run | Link | Automation Run | ✓ |  |  |  |  |  |
| 7 | `step_key` | Step Key | Data |  | ✓ |  |  |  |  |  |
| 8 | `resume_queue` | Resume Queue | Link | Automation Trigger Queue | ✓ |  |  |  |  |  |
| 9 | `event_payload` | Event Payload | JSON |  |  |  |  |  |  |  |

### Automation Flow

*standalone · tracked · naming:Expression (old style) — module Automation, service `core`*
- **Naming:** `format:AUTO-{#####}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  | Blocked for child tables (istable). Required for document and date-based triggers. |
| 3 | `column_break_basic` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `enabled` | Enabled | Check |  |  | 0 | ✓ |  |  | Enabling requires at least one action and a valid trigger. |
| 5 | `disabled_reason` | Disabled Reason | Small Text |  |  |  |  |  |  |  |
| 6 | `trigger_section` | Trigger | Section Break |  |  |  |  |  |  |  |
| 7 | `trigger_type` | Trigger Type | Select | Doc Created Doc Updated Field Value Changed Doc Deleted Doc Submitted Doc Cancelled Date Based Scheduled Custom Event Manual | ✓ |  |  |  |  |  |
| 8 | `trigger_field` | Trigger Field | Select |  |  |  |  |  |  |  |
| 9 | `from_value` | From Value | Data |  |  |  |  |  |  | Empty = any value. |
| 10 | `to_value` | To Value | Data |  |  |  |  |  |  | Empty = any value. |
| 11 | `column_break_trigger` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `custom_event` | Custom Event | Data |  |  |  |  |  |  | Matches the event name passed to emit(). |
| 13 | `date_field` | Date Field | Select |  |  |  |  |  |  |  |
| 14 | `date_offset` | Date Offset (Days) | Int |  |  |  |  |  |  |  |
| 15 | `date_direction` | Date Direction | Select | Before After |  |  |  |  |  |  |
| 16 | `cron_expression` | Cron Expression | Data |  |  |  |  |  |  | Standard 5-field cron, for example <code>0 9 * * 1</code>. |
| 17 | `next_run` | Next Run | Datetime |  |  |  |  |  |  |  |
| 18 | `conditions_section` | Conditions | Section Break |  |  |  |  |  |  |  |
| 19 | `filters_editor` | Match Fields | HTML |  |  |  |  |  |  |  |
| 20 | `filters` | Filters | Code | JSON |  |  |  |  | ✓ |  |
| 21 | `advanced_condition_section` | Advanced Condition | Section Break |  |  |  |  |  |  |  |
| 22 | `condition` | Advanced Expression using Python | Code | PythonExpression |  |  |  |  |  | Optional. For logic the match fields cannot express, such as OR groups. The document is available as <code>doc</code>; the match fields and this expression must all be true. |
| 23 | `relationships` | Relationships | JSON |  |  |  |  |  |  |  |
| 24 | `revalidate_on_run` | Revalidate on Run | Check |  |  | 0 |  |  |  | Re-check filters and condition in the worker before executing. |
| 25 | `actions_section` | Actions | Section Break |  |  |  |  |  |  |  |
| 26 | `actions` | Actions | Table | Automation Action |  |  |  |  |  |  |
| 27 | `settings_section` | Settings | Section Break |  |  |  |  |  |  |  |
| 28 | `run_as` | Run As | Select | Triggering User Document Owner Automation User |  | Automation User |  |  |  |  |
| 29 | `automation_user` | Automation User | Link | User |  | Administrator |  |  |  |  |
| 30 | `stop_on_error` | Stop on Error | Check |  |  | 1 |  |  |  |  |

### Automation Run

*standalone · naming:Random — module Automation, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `automation` | Automation Flow | Link | Automation Flow |  |  | ✓ |  |  |  |
| 2 | `automation_title` | Automation Flow Title | Data |  |  |  | ✓ |  |  | Denormalized so the run survives deletion of its Automation Flow. |
| 3 | `status` | Status | Select | Running Waiting Success Partially Failed Failed Skipped |  |  | ✓ |  |  |  |
| 4 | `column_break_head` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 6 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 7 | `user` | Run As | Link | User |  |  |  |  |  |  |
| 8 | `depth` | Recursion Depth | Int |  |  |  |  |  |  |  |
| 9 | `queue_row` | Trigger Queue Row | Data |  |  |  |  |  |  |  |
| 10 | `timing_section` | Timing | Section Break |  |  |  |  |  |  |  |
| 11 | `started_at` | Started At | Datetime |  |  |  |  |  |  |  |
| 12 | `ended_at` | Ended At | Datetime |  |  |  |  |  |  |  |
| 13 | `column_break_timing` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `error_summary` | Error Summary | Small Text |  |  |  |  |  |  |  |
| 15 | `steps_section` | Steps | Section Break |  |  |  |  |  |  |  |
| 16 | `steps` | Steps | Table | Automation Run Step |  |  |  |  |  |  |
| 17 | `snapshot_section` | Snapshot | Section Break |  |  |  |  |  |  |  |
| 18 | `actions_snapshot` | Actions Snapshot | JSON |  |  |  |  |  |  | The flow's steps as they were when the run started. A resumed run executes these, not the current flow. |
| 19 | `relationships` | Relationships Snapshot | JSON |  |  |  |  |  |  |  |
| 20 | `run_state` | Run State | JSON |  |  |  |  |  |  | Step outputs, record aliases and branch choices a resumed run picks up. |

### Automation Settings

*standalone · single · tracked — module Automation, service `core`*
- Tuning for the automation engine: dispatch limits, drain behaviour, retention and payload limits.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `general_section` | General | Section Break |  |  |  |  |  |  |  |
| 2 | `disable_automations` | Disable Automations | Check |  |  | 0 |  |  |  | Stop dispatching automations site-wide. Queued rows are left untouched. |
| 3 | `max_depth` | Maximum Recursion Depth | Int |  |  | 3 |  |  |  | How many times an automation may trigger another before the chain is refused. |
| 4 | `reliability_section` | Reliability | Section Break |  |  |  |  |  |  |  |
| 5 | `failure_threshold` | Failure Threshold | Int |  |  | 10 |  |  |  | Consecutive failures after which a flow is auto-disabled and its owner notified. |
| 6 | `stale_running_minutes` | Stale Running Minutes | Int |  |  | 30 |  |  |  | How long a claimed row may stay Running before it is assumed crashed and requeued. |
| 7 | `max_attempts` | Maximum Attempts | Int |  |  | 3 |  |  |  | How many times a claimed row is retried when its run fails outside the flow's own steps, before the row is marked Failed. |
| 8 | `column_break_reliability` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `drain_seconds` | Drain Seconds | Float |  |  | 0 |  |  |  | Seconds a drain may keep claiming batches. 0 derives it from the queue's own timeout. |
| 10 | `commit_every` | Commit Every | Int |  |  | 50 |  |  |  | Rows a drain runs between commits. |
| 11 | `retention_section` | Retention | Section Break |  |  |  |  |  |  |  |
| 12 | `queue_retention_days` | Queue Retention Days | Int |  |  | 7 |  |  |  | Days a Failed or Skipped queue row is kept before the nightly sweep removes it. |
| 13 | `limits_section` | Limits | Section Break |  |  |  |  |  |  |  |
| 14 | `step_output_limit` | Step Output Limit | Int |  |  | 65536 |  |  |  | Bytes of output a step may publish to later steps. Larger output is dropped, not failed. |
| 15 | `event_payload_limit` | Event Payload Limit | Int |  |  | 65536 |  |  |  | Bytes an emitted event payload may carry. |
| 16 | `column_break_limits` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `allow_unregistered_events` | Allow Unregistered Events | Check |  |  | 0 |  |  |  | Accept emit() calls for events no app registered through the automation_events hook. |

- **Ported logic** (`services/core/controllers/automation_settings.js`): hooks [validate]

### Automation Trigger Queue

*standalone · naming:Random — module Automation, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `automation` | Automation Flow | Link | Automation Flow | ✓ |  | ✓ |  |  |  |
| 2 | `ref_doctype` | Reference Document Type | Data |  |  |  | ✓ |  |  |  |
| 3 | `ref_name` | Reference Name | Data |  |  |  | ✓ |  |  |  |
| 4 | `status` | Status | Select | Pending Scheduled Running Done Failed Skipped |  | Pending | ✓ |  |  |  |
| 5 | `column_break_scheduling` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `triggered_at` | Triggered At | Datetime |  |  |  |  |  |  |  |
| 7 | `run_after` | Run After | Datetime |  |  |  |  |  |  | Null = run as soon as possible. Used by waits and date/cron triggers. |
| 8 | `attempt` | Attempt | Int |  |  | 0 |  |  |  |  |
| 9 | `depth` | Recursion Depth | Int |  |  | 0 |  |  |  |  |
| 10 | `triggered_by` | Triggered By | Link | User |  |  |  |  |  |  |
| 11 | `section_break_payload` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `event_payload` | Event Payload | JSON |  |  |  |  |  |  | Payload for custom emit() events. |
| 13 | `section_break_resume` | Wait Resume | Section Break |  |  |  |  |  |  |  |
| 14 | `resume_run` | Resume Run | Data |  |  |  |  |  |  |  |
| 15 | `resume_from_idx` | Resume From Step | Int |  |  |  |  |  |  |  |

### Milestone

*standalone · tracked — module Automation, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `reference_name` | Document | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `track_field` | Track Field | Data |  | ✓ |  |  |  |  |  |
| 4 | `value` | Value | Data |  | ✓ |  | ✓ |  |  |  |
| 5 | `milestone_tracker` | Milestone Tracker | Link | Milestone Tracker |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/milestone.js`): hooks [validate]

### Milestone Tracker

*standalone · tracked — module Automation, service `core`*
- **Naming:** `format:{document_type}-{track_field}`
- Track milestones for any document
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type to Track | Link | DocType | ✓ |  | ✓ | ✓ |  |  |
| 2 | `track_field` | Field to Track | Select |  | ✓ |  | ✓ |  |  |  |
| 3 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/milestone_tracker.js`): hooks [validate]

### Reminder

*standalone · naming:Random — module Automation, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ | __user |  |  | ✓ |  |
| 2 | `reminder_doctype` | Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `reminder_docname` | Document Name | Dynamic Link | reminder_doctype |  |  | ✓ |  |  |  |
| 4 | `remind_at` | Remind At | Datetime |  | ✓ | now | ✓ |  |  |  |
| 5 | `description` | Description | Small Text |  | ✓ |  |  |  |  |  |
| 6 | `notified` | notified | Check |  |  | 0 |  |  | ✓ |  |

- **Ported logic** (`services/core/controllers/reminder.js`): hooks [validate]

---

## Child Tables

### Assignment Rule Day

*child table · tracked — module Automation, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `day` | Day | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday |  |  | ✓ |  |  |  |

### Assignment Rule User

*child table · tracked — module Automation, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 2 | `weight` | Weight | Int |  |  | 1 | ✓ |  |  |  |

### Auto Repeat Day

*child table · tracked — module Automation, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `day` | Day | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday | ✓ |  | ✓ |  |  |  |

### Auto Repeat User

*child table — module Automation, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |

### Automation Action

*child table · tracked — module Automation, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `step_key` | Step Key | Data |  |  |  |  |  |  |  |
| 2 | `step_type` | Step Type | Data | Action Wait WaitForEvent If |  | Action | ✓ |  |  |  |
| 3 | `action_type` | Action Type | Select |  |  |  | ✓ |  |  |  |
| 4 | `target` | Target | Data |  |  | trigger |  |  |  | Named record alias this action operates on. |
| 5 | `output_alias` | Output Alias | Data |  |  |  |  |  |  | Optional alias for the destination reference returned by this action. |
| 6 | `params` | Parameters | JSON |  |  |  | ✓ |  |  |  |
| 7 | `step_condition` | Step Condition | Code | PythonExpression |  |  |  |  |  | Optional. The step runs only if this expression is true. |
| 8 | `related_condition` | Related Record Condition | JSON |  |  |  |  |  |  | Optional. Checked against a related record. |
| 9 | `parent_step` | Parent Step | Int |  |  |  |  |  |  |  |
| 10 | `branch` | Parent Step Branch | Select |  If Else |  |  |  |  |  |  |

### Automation Run Step

*child table — module Automation, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `step_idx` | Step | Int |  |  |  | ✓ |  |  |  |
| 2 | `step_key` | Step Key | Data |  |  |  |  |  |  |  |
| 3 | `action_type` | Action Type | Data |  |  |  | ✓ |  |  |  |
| 4 | `status` | Status | Select | Success Failed Skipped Waiting |  |  | ✓ |  |  |  |
| 5 | `duration_ms` | Duration (ms) | Int |  |  |  | ✓ |  |  |  |
| 6 | `detail` | Detail | Long Text |  |  |  |  |  |  | Truncated to 5k characters. |
| 7 | `message` | Message | Small Text |  |  |  |  |  |  | What the action threw as a message, if it failed. |
| 8 | `exception` | Exception | Data |  |  |  |  |  |  |  |
| 9 | `traceback` | Traceback | Code |  |  |  |  |  |  |  |
| 10 | `condition` | Condition | Code |  |  |  |  |  |  | The step condition that skipped this step. |
| 11 | `condition_values` | Condition Values | JSON |  |  |  |  |  |  |  |
| 12 | `output` | Output | JSON |  |  |  |  |  |  | Small structured result returned by the action. |
