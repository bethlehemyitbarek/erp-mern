# Module 20: Telephony

**5 DocTypes** — 4 standalone, 1 child tables.

## Functional Requirements

Call handling: call logs, telephony call types, voice/incoming-call settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Call Log | doc | `field:id` | integrations | ✓ |
| Incoming Call Handling Schedule | child | `auto` | integrations | — |
| Incoming Call Settings | doc | `Prompt` | integrations | ✓ |
| Telephony Call Type | submittable | `field:call_type` | integrations | ✓ |
| Voice Call Settings | doc | `field:user` | integrations | ✓ |

---

### Call Log

*standalone · tracked · naming:By fieldname — module Telephony, service `integrations`*
- **Naming:** `field:id`
- A phone call made or received.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `id` | ID | Data |  |  |  |  | ✓ |  |  |
| 2 | `from` | From | Data |  |  |  | ✓ |  |  |  |
| 3 | `to` | To | Data |  |  |  | ✓ |  |  |  |
| 4 | `status` | Status | Select | Ringing In Progress Completed Failed Busy No Answer Queued Cancelled |  |  | ✓ |  |  |  |
| 5 | `duration` | Duration | Duration |  |  |  | ✓ |  |  | Call Duration in seconds |
| 6 | `recording_url` | Recording URL | Data |  |  |  |  |  | ✓ |  |
| 7 | `medium` | Medium | Data |  |  |  |  |  |  |  |
| 8 | `type` | Type | Select | Incoming Outgoing |  |  |  |  |  |  |
| 9 | `recording_html` | Recording HTML | HTML |  |  |  |  |  |  |  |
| 10 | `section_break_19` | Reference | Section Break |  |  |  |  |  |  |  |
| 11 | `links` | Links | Table | Dynamic Link |  |  |  |  |  |  |
| 12 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `summary` | Summary | Small Text |  |  |  |  |  |  |  |
| 14 | `section_break_11` | Call Summary | Section Break |  |  |  |  |  |  |  |
| 15 | `start_time` | Start Time | Datetime |  |  |  |  |  |  |  |
| 16 | `end_time` | End Time | Datetime |  |  |  |  |  |  |  |
| 17 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 18 | `call_details_section` | Call Details | Section Break |  |  |  |  |  |  |  |
| 19 | `employee_user_id` | Employee User Id | Link | User |  |  |  |  | ✓ |  |
| 20 | `type_of_call` | Type Of Call | Link | Telephony Call Type |  |  |  |  |  |  |
| 21 | `call_received_by` | Call Received By | Link | Employee |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/call_log.js`): hooks [validate]

### Incoming Call Settings

*standalone · tracked — module Telephony, service `integrations`*
- **Naming:** `Prompt`
- Who answers incoming calls, and when.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `call_routing` | Call Routing | Select | Sequential Simultaneous |  | Sequential | ✓ |  |  |  |
| 2 | `greeting_message` | Greeting Message | Data |  |  |  |  |  |  |  |
| 3 | `agent_busy_message` | Agent Busy Message | Data |  |  |  |  |  |  |  |
| 4 | `agent_unavailable_message` | Agent Unavailable Message | Data |  |  |  |  |  |  |  |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `call_handling_schedule` | Call Handling Schedule | Table | Incoming Call Handling Schedule | ✓ |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/incoming_call_settings.js`): hooks [validate]

### Telephony Call Type

*standalone · submittable · naming:By fieldname — module Telephony, service `integrations`*
- **Naming:** `field:call_type`
- A grouping of calls, like sales or support.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `call_type` | Call Type | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `amended_from` | Amended From | Link | Telephony Call Type |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/telephony_call_type.js`): hooks [autoname]

### Voice Call Settings

*standalone · tracked — module Telephony, service `integrations`*
- **Naming:** `field:user`
- Your calling preferences, like when you take calls.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ | ✓ |  |  |
| 2 | `greeting_message` | Greeting Message | Data |  |  |  |  |  |  |  |
| 3 | `agent_busy_message` | Agent Busy Message | Data |  |  |  |  |  |  |  |
| 4 | `agent_unavailable_message` | Agent Unavailable Message | Data |  |  |  |  |  |  |  |
| 5 | `call_receiving_device` | Call Receiving Device | Select | Computer Phone |  | Computer |  |  |  |  |
| 6 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/voice_call_settings.js`): hooks [validate]

---

## Child Tables

### Incoming Call Handling Schedule

*child table · tracked — module Telephony, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `day_of_week` | Day Of Week | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday | ✓ |  | ✓ |  |  |  |
| 2 | `from_time` | From Time | Time |  | ✓ | 9:00:00 | ✓ |  |  |  |
| 3 | `to_time` | To Time | Time |  | ✓ | 17:00:00 | ✓ |  |  |  |
| 4 | `agent_group` | Agent Group | Link | Employee Group | ✓ |  | ✓ |  |  |  |
