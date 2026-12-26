# Module 22: Communication

**2 DocTypes** — 1 standalone, 1 child tables.

## Functional Requirements

Communication mediums/channel registry.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Communication Medium | doc | `Prompt` | integrations | ✓ |
| Communication Medium Timeslot | child | `auto` | integrations | — |

---

### Communication Medium

*standalone · tracked — module Communication, service `integrations`*
- **Naming:** `Prompt`
- A channel customers reach you on, like a phone line.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `communication_medium_type` | Communication Medium Type | Select | Voice Email Chat | ✓ |  | ✓ |  |  |  |
| 2 | `catch_all` | Catch All | Link | Employee Group |  |  |  |  |  | If there is no assigned timeslot, then communication will be handled by this group |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `provider` | Provider | Link | Supplier |  |  |  |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 6 | `timeslots_section` | Timeslots | Section Break |  |  |  |  |  |  |  |
| 7 | `timeslots` | Timeslots | Table | Communication Medium Timeslot |  |  |  |  |  |  |
| 8 | `communication_channel` | Communication Channel | Select |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/communication_medium.js`): hooks [autoname]

---

## Child Tables

### Communication Medium Timeslot

*child table · tracked — module Communication, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `day_of_week` | Day of Week | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday | ✓ |  | ✓ |  |  |  |
| 2 | `from_time` | From Time | Time |  | ✓ |  | ✓ |  |  |  |
| 3 | `to_time` | To Time | Time |  | ✓ |  | ✓ |  |  |  |
| 4 | `employee_group` | Employee Group | Link | Employee Group | ✓ |  | ✓ |  |  |  |
