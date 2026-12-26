# Module 30: Desk

**69 DocTypes** — 38 standalone, 31 child tables.

## Functional Requirements

Desk UI metadata: workspaces, sidebars, desktop icons/layouts, list/calendar/kanban views, onboardings, form tours, notes, custom HTML blocks, global search.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Bulk Update | single | `auto` | core | ✓ |
| Calendar View | doc | `Prompt` | core | ✓ |
| Console Log | doc | `format:Log on {timestamp}` | core | — |
| Custom HTML Block | doc | `prompt` | core | — |
| Custom Sidebar | doc | `hash` | core | — |
| Custom Workspace | doc | `field:workspace` | core | — |
| Dashboard | doc | `field:dashboard_name` | core | ✓ |
| Dashboard Chart | doc | `field:chart_name` | core | ✓ |
| Dashboard Chart Field | child | `auto` | core | — |
| Dashboard Chart Link | child | `auto` | core | — |
| Dashboard Chart Source | doc | `field:source_name` | core | — |
| Dashboard Settings | doc | `Prompt` | core | ✓ |
| Desktop Icon | doc | `field:label` | core | — |
| Desktop Layout | doc | `field:user` | core | — |
| Desktop Settings | single | `auto` | core | ✓ |
| Dock | doc | `hash` | core | — |
| Dock Item | child | `auto` | core | — |
| Document Template | doc | `hash` | core | ✓ |
| Event | doc | `EV.#####` | core | ✓ |
| Event Notifications | child | `auto` | core | — |
| Event Participants | child | `auto` | core | — |
| Form Tour | doc | `field:title` | core | ✓ |
| Form Tour Step | child | `auto` | core | — |
| Global Search DocType | child | `auto` | core | — |
| Global Search Settings | single | `auto` | core | ✓ |
| Kanban Board | doc | `field:kanban_board_name` | core | ✓ |
| Kanban Board Column | child | `auto` | core | — |
| Kanban Board Field | child | `auto` | core | — |
| Kanban Board Group Field | child | `auto` | core | — |
| List Filter | doc | `auto` | core | — |
| List View Settings | doc | `Prompt` | core | ✓ |
| Module Onboarding | doc | `Prompt` | core | — |
| Note | doc | `hash` | core | ✓ |
| Note Seen By | child | `auto` | core | — |
| Notification Log | doc | `auto` | core | ✓ |
| Notification Settings | doc | `Prompt` | core | — |
| Notification Subscribed Document | child | `auto` | core | — |
| Notification Type | doc | `field:type_name` | core | — |
| Notification Type Preference | child | `auto` | core | — |
| Number Card | doc | `auto` | core | ✓ |
| Number Card Link | child | `auto` | core | — |
| Onboarding Permission | child | `auto` | core | — |
| Onboarding Step | doc | `prompt` | core | ✓ |
| Onboarding Step Map | child | `auto` | core | — |
| Route History | doc | `auto` | core | ✓ |
| Sidebar | doc | `field:title` | core | — |
| Sidebar Allowed Item Type | child | `auto` | core | — |
| Sidebar Item | child | `hash` | core | — |
| Sidebar Item Type | doc | `field:type_name` | core | — |
| System Console | single | `auto` | core | ✓ |
| System Health Report | single | `auto` | core | — |
| System Health Report Errors | child | `auto` | core | — |
| System Health Report Failing Jobs | child | `auto` | core | — |
| System Health Report Queue | child | `auto` | core | — |
| System Health Report Tables | child | `auto` | core | — |
| System Health Report Workers | child | `auto` | core | — |
| Tag | doc | `Prompt` | core | ✓ |
| Tag App | child | `auto` | core | — |
| Tag Link | doc | `auto` | core | ✓ |
| ToDo | doc | `hash` | core | ✓ |
| Workspace | doc | `field:label` | core | ✓ |
| Workspace Chart | child | `auto` | core | — |
| Workspace Custom Block | child | `auto` | core | — |
| Workspace Link | child | `auto` | core | — |
| Workspace Number Card | child | `auto` | core | — |
| Workspace Quick List | child | `auto` | core | — |
| Workspace Shortcut | child | `auto` | core | — |
| Workspace Sidebar | doc | `field:title` | core | — |
| Workspace Sidebar Item | child | `hash` | core | — |

---

### Bulk Update

*standalone · single · tracked — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `field` | Field | Select |  | ✓ |  | ✓ |  |  |  |
| 3 | `update_value` | Update Value | Small Text |  | ✓ |  | ✓ |  |  |  |
| 4 | `condition` | Condition | Small Text |  |  |  |  |  |  | SQL Conditions. Example: {"status" : "open", "priority" : "medium"} |
| 5 | `limit` | Limit | Int |  |  | 500 |  |  |  | Max 500 records at a time |

- **Ported logic** (`services/core/controllers/bulk_update.js`): hooks [validate, onSubmit]

### Calendar View

*standalone · naming:Set by user — module Desk, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Reference Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `subject_field` | Subject Field | Select |  | ✓ |  | ✓ |  |  |  |
| 3 | `start_date_field` | Start Date Field | Select |  | ✓ |  |  |  |  |  |
| 4 | `end_date_field` | End Date Field | Select |  | ✓ |  |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `all_day` | All Day | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/calendar_view.js`): hooks [validate]

### Console Log

*standalone · tracked · naming:Expression — module Desk, service `core`*
- **Naming:** `format:Log on {timestamp}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `script` | Script | Code |  |  |  | ✓ |  |  |  |
| 2 | `type` | Type | Data |  |  |  |  |  | ✓ |  |
| 3 | `committed` | Committed | Check |  |  | 0 |  |  |  |  |

### Custom HTML Block

*standalone · tracked · naming:Set by user — module Desk, service `core`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Workspace Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `html_section` | HTML | Section Break |  |  |  |  |  |  |  |
| 2 | `html` |  | Code | HTML |  |  |  |  |  |  |
| 3 | `preview_section` | Preview | Section Break |  |  |  |  |  |  |  |
| 4 | `preview` |  | HTML |  |  |  |  |  |  |  |
| 5 | `javascript_section` | Javascript | Section Break |  |  |  |  |  |  |  |
| 6 | `script` |  | Code | JS |  |  |  |  |  |  |
| 7 | `css_section` | CSS | Section Break |  |  |  |  |  |  |  |
| 8 | `style` |  | Code | CSS |  |  |  |  |  |  |
| 9 | `js_message` | JS Message | HTML | <p>To interact with above HTML you will have to use `root_element` as a parent selector.</p><p>For example:</p><pre class="p-3 bg-gray-100 border-radius rounded-sm mb-0" style="width: fit-content;"><code>// here root_element is provided by default let some_class_element = root_element.querySelector('.some-class'); some_class_element.textContent = "New content"; </code></pre> |  |  |  |  |  |  |
| 10 | `roles_section` | Roles | Section Break |  |  |  |  |  |  |  |
| 11 | `roles` | Roles | Table | Has Role |  |  |  |  |  |  |
| 12 | `private` | Private | Check |  |  | 0 |  |  |  |  |

### Custom Sidebar

*standalone · naming:Random — module Desk, service `core`*
- **Naming:** `hash`
- Sidebar intent for a module, at either of the two layers a site has. `user` is what tells them apart: blank is the site layer, curated by a Workspace Manager and applying to everyone; a user's name is that person's own arrangement, which is applied on top and wins. The `Custom *` prefix elsewhere in this repo means site-owned override of app-shipped content, and this doctype knowingly overloads it: with the layers structurally identical there is nothing to gain from a second doctype, and `user` makes the layer unambiguous at a glance. Do not "fix" this by splitting it.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sidebar` | Sidebar | Link | Sidebar |  |  | ✓ |  |  | The sidebar this layer changes. Blank on layers stored before layers were keyed by sidebar: those apply to every sidebar of their module that has no layer of its own. |
| 2 | `module` | Module | Link | Module Def |  |  | ✓ |  |  | Which module's sidebar this layer arranges, for a layer stored before layers were keyed by sidebar. Set from the sidebar on a layer that has one. |
| 3 | `user` | User | Link | User |  |  | ✓ |  |  | Blank means the site layer, which applies to everyone and is overridden by each user's own arrangement. |
| 4 | `column_break_head` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `label` | Label | Data |  |  |  |  |  |  | Overrides the dock label for this module. |
| 6 | `header_icon` | Header Icon | Icon | Emojis |  |  |  |  |  |  |
| 7 | `items_section` | Sidebar Items | Section Break |  |  |  |  |  |  |  |
| 8 | `sidebar_items` | Sidebar Items | Table | Sidebar Item |  |  |  |  |  | Rows that name an item and say what this layer changes about it, and items this layer added (`added` set). A layer saved by the editor stores only its changes: each row lists the fields it sets in `overrides` and where it moves in `anchors`, and everything else follows the layer below, so an item an app ships later lands where the app put it. A layer stored before that holds the whole arrangement: base items it does not name follow the ones it does. |

### Custom Workspace

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:workspace`
- A site's overrides on a standard (app-shipped) workspace. Site-owned and standard-only: there is no user layer, deliberately -- a private workspace is already yours to edit directly, and a public one is the site's. The merge is split on purpose. Roles, icon, visibility and sequence are a true diff, so an app's later changes to them keep flowing through. Content is a snapshot, so customizing the layout freezes it against app updates: workspace content is nested editor blocks where headings, paragraphs and spacers carry no key at all, and a delta cannot be written against unkeyed prose. Do not "fix" this into one or the other; `reset_workspace_customization` is the escape hatch.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workspace` | Workspace | Link | Workspace | ✓ |  | ✓ | ✓ |  |  |
| 2 | `visibility_section` | Visibility | Section Break |  |  |  |  |  |  |  |
| 3 | `visibility` | Visibility | Select | Inherit Visible Hidden |  | Inherit | ✓ |  |  | Override whether the standard workspace is shown. "Inherit" keeps the app-shipped value. |
| 4 | `roles_column_break` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `added_roles` | Added Roles | Table | Has Role |  |  |  |  |  | Roles granted access on top of the app-shipped roles. |
| 6 | `removed_roles` | Removed Roles | Table | Has Role |  |  |  |  |  | App-shipped roles whose access is revoked on this site. |
| 7 | `appearance_section` | Appearance | Section Break |  |  |  |  |  |  |  |
| 8 | `icon` | Icon | Data |  |  |  |  |  |  | Leave blank to inherit the app-shipped icon. |
| 9 | `indicator_color` | Indicator Color | Select |  green cyan blue orange yellow gray grey red pink darkgrey purple light-blue |  |  |  |  |  | Leave blank to inherit the app-shipped color. |
| 10 | `appearance_column_break` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `override_sequence` | Override Sidebar Position | Check |  |  | 0 |  |  |  |  |
| 12 | `sequence_id` | Sidebar Position | Float |  |  |  |  |  |  |  |
| 13 | `content_section` | Content | Section Break |  |  |  |  |  |  |  |
| 14 | `content` | Content | Long Text |  |  |  |  |  |  | The site's editor.js block layout for this workspace, shown verbatim. Once set, the app's later changes to this workspace's layout stop reaching the site; roles, icon and visibility keep updating. Managed by the workspace editor. |
| 15 | `widgets` | Added Widgets | Long Text |  |  |  |  |  |  | Item definitions (shortcuts / charts / cards ...) backing blocks the site added, so they can be rendered. Managed by the workspace editor. |

### Dashboard

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:dashboard_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `dashboard_name` | Dashboard Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `is_default` | Is Default | Check |  |  | 0 |  |  |  |  |
| 3 | `charts` | Charts | Table | Dashboard Chart Link |  |  |  |  |  |  |
| 4 | `chart_options` | Chart Options | Code | JSON |  |  |  |  |  | Set Default Options for all charts on this Dashboard (Ex: "colors": ["#d1d8dd", "#ff5858"]) |
| 5 | `cards` | Cards | Table | Number Card Link |  |  |  |  |  |  |
| 6 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 7 | `module` | Module | Link | Module Def |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/dashboard.js`): hooks [validate]

### Dashboard Chart

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:chart_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `chart_name` | Chart Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `chart_type` | Chart Type | Select | Count Sum Average Group By Custom Report |  |  |  |  |  |  |
| 3 | `source` | Chart Source | Link | Dashboard Chart Source |  |  |  |  |  |  |
| 4 | `document_type` | Document Type | Link | DocType |  |  |  |  |  |  |
| 5 | `based_on` | Time Series Based On | Select |  |  |  |  |  |  |  |
| 6 | `value_based_on` | Value Based On | Select |  |  |  |  |  |  |  |
| 7 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `timespan` | Timespan | Select | Last Year Last Quarter Last Month Last Week Select Date Range |  |  |  |  |  |  |
| 9 | `time_interval` | Time Interval | Select | Yearly Quarterly Monthly Weekly Daily |  |  |  |  |  |  |
| 10 | `timeseries` | Time Series | Check |  |  | 0 |  |  |  |  |
| 11 | `filters_section` | Filters | Section Break |  |  |  |  |  |  |  |
| 12 | `filters_json` | Filters JSON | Code | JSON | ✓ |  |  |  |  |  |
| 13 | `chart_options_section` | Chart Options | Section Break |  |  |  |  |  |  |  |
| 14 | `type` | Type | Select | Line Bar Percentage Pie Donut Heatmap |  | Line |  |  |  |  |
| 15 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `color` | Color | Color |  |  |  |  |  |  |  |
| 17 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `last_synced_on` | Last Synced On | Datetime |  |  |  |  |  |  |  |
| 19 | `group_by_based_on` | Group By Based On | Select |  |  |  |  |  |  |  |
| 20 | `group_by_type` | Group By Type | Select | Count Sum Average |  | Count |  |  |  |  |
| 21 | `aggregate_function_based_on` | Aggregate Function Based On | Select |  |  |  |  |  |  |  |
| 22 | `number_of_groups` | Number of Groups | Int |  |  |  |  |  |  |  |
| 23 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 24 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 25 | `x_field` | X Field | Select |  |  |  |  |  |  |  |
| 26 | `report_name` | Report Name | Link | Report |  |  |  |  |  |  |
| 27 | `y_axis` | Y Axis | Table | Dashboard Chart Field |  |  |  |  |  |  |
| 28 | `custom_options` | Custom Options | Code |  |  |  |  |  |  | Ex: "colors": ["#d1d8dd", "#ff5858"] |
| 29 | `is_public` | Is Public | Check |  |  | 0 |  |  |  | This chart will be available to all Users if this is set |
| 30 | `heatmap_year` | Year | Select |  |  |  |  |  |  |  |
| 31 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 32 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 33 | `dynamic_filters_json` | Dynamic Filters JSON | Code | JSON |  |  |  |  |  |  |
| 34 | `dynamic_filters_section` | Dynamic Filters | Section Break |  |  |  |  |  |  |  |
| 35 | `use_report_chart` | Use Report Chart | Check |  |  | 0 |  |  |  |  |
| 36 | `parent_document_type` | Parent Document Type | Link | DocType |  |  |  |  |  | The document type selected is a child table, so the parent document type is required. |
| 37 | `roles` | Roles | Table | Has Role |  |  |  |  |  | If set, only user with these roles can access this chart. If not set, DocType or Report permissions will be used. |
| 38 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 39 | `show_values_over_chart` | Show Values over Chart | Check |  |  | 0 |  |  |  |  |
| 40 | `empty_state_message` | Empty State Message | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/dashboard_chart.js`): hooks [validate]

### Dashboard Chart Source

*standalone · tracked — module Desk, service `core`*
- **Naming:** `field:source_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `source_name` | Source Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `module` | Module | Link | Module Def | ✓ |  | ✓ |  |  |  |
| 3 | `timeseries` | Timeseries | Check |  |  | 0 |  |  |  |  |

### Dashboard Settings

*standalone · tracked · naming:Set by user — module Desk, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User |  |  |  |  |  |  |
| 2 | `chart_config` | Chart Configuration | Code | JSON |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/dashboard_settings.js`): hooks [validate]

### Desktop Icon

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:label`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  |  |  |  | ✓ |  |  |
| 2 | `standard` | Standard | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `link` | Link | Small Text |  |  |  |  |  |  |  |
| 5 | `icon` | Icon | Icon |  |  |  |  |  | ✓ |  |
| 6 | `idx` | Idx | Int |  |  |  |  |  |  |  |
| 7 | `logo_url` | Logo URL | Data |  |  |  |  |  |  |  |
| 8 | `icon_type` | Icon Type | Select | Link Folder App |  |  |  |  |  |  |
| 9 | `app` | App | Autocomplete | Installed Applications |  |  |  |  |  |  |
| 10 | `link_to` | Link To | Dynamic Link | link_type |  |  |  |  |  |  |
| 11 | `parent_icon` | Parent Icon | Link | Desktop Icon |  |  |  |  |  |  |
| 12 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 13 | `link_type` | Link Type | Select | Workspace Sidebar External |  |  | ✓ |  |  |  |
| 14 | `roles_tab` | Roles | Tab Break |  |  |  |  |  |  |  |
| 15 | `roles` | Roles | Table | Has Role |  |  |  |  |  |  |
| 16 | `sidebar` | Sidebar | Link | Workspace Sidebar |  |  |  |  |  |  |
| 17 | `icon_image` | Icon Image | Attach |  |  |  |  |  |  |  |
| 18 | `restrict_removal` | Restrict Removal | Check |  |  | 0 |  |  |  |  |
| 19 | `bg_color` | Background Color | Select | gray blue |  |  |  |  |  |  |

### Desktop Layout

*standalone · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:user`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User |  |  |  | ✓ |  |  |
| 2 | `layout` | Layout | Code | JSON |  |  |  |  |  |  |

### Desktop Settings

*standalone · single — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `icon_style` | Icon Style | Select | Subtle Solid |  | Solid |  |  |  |  |
| 2 | `desktop_page` | Desktop Page | Select | Apps Desktop Icons |  | Apps |  |  |  | Apps shows the hook-driven apps screen. Desktop Icons shows the arrangeable desktop icon grid instead. |

- **Ported logic** (`services/core/controllers/desktop_settings.js`): hooks [validate]

### Dock

*standalone · naming:Random — module Desk, service `core`*
- **Naming:** `hash`
- One layer of one app's dock. Three of them share this table, told apart by `app`, `user` and `standard`: the app's own dock, which an app ships as an exported document and a developer authors; the site's arrangement of it, curated by a Workspace Manager and applying to everyone; and one person's own, applied last and winning. A dock belongs to an app, so arranging ERPNext's rail does not touch frappe's -- and a layer is addressed by app plus user rather than by user alone. Same shape at all three, because the rows are identical and the parent is what says whose they are; see `Custom Sidebar`, which layers a sidebar the same way in a table of its own.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `app` | App | Autocomplete | Installed Applications | ✓ |  | ✓ |  |  | The app whose dock this layer arranges. Required: a dock belongs to an app, and a layer that named none would be one arrangement spanning every rail. An `Autocomplete` over installed apps rather than a Link, because there is no `App` doctype -- the house spelling, shared with `Sidebar.app` and `Desktop Icon.app`. |
| 2 | `user` | User | Link | User |  |  | ✓ |  |  | The person whose own arrangement this is. Blank means the app's own dock or the site's arrangement of it, told apart by `standard`. |
| 3 | `standard` | Standard | Check |  |  | 0 | ✓ |  |  | Owned by the app: exported to `<app>/dock/<app>/<app>.json` and re-imported by migrate. This is the app layer, and the layer the other two are laid over. Ordinarily set via the Export to App action rather than by hand, which is why it is writable only in developer mode -- a standard dock with no exported file is an orphan and gets deleted on the next migrate. |
| 4 | `mount_on` | Mount On | Autocomplete | Installed Applications |  |  |  |  |  | The app this one mounts on, for a companion app -- one with no rail of its own, whose entries live on a host's. Blank on every ordinary dock. An **app name** rather than a Link to a `Dock`: every consumer wants a string, and a pin aimed at a record would be a pin aimed at one of that app's three layers, which means nothing. App-layer only: `depends_on` hides it elsewhere and `validate` blanks it, because hiding a field does not stop an API write. |
| 5 | `items_section` | Dock Items | Section Break |  |  |  |  |  |  |  |
| 6 | `items` | Dock Items | Table | Dock Item |  |  |  |  |  | The ordered entries this layer has an opinion about. Row order is the arrangement; an entry this layer never names keeps its incoming order and follows the ones it does, which is how a newly installed app's modules still reach someone who has already arranged their dock. |

### Document Template

*standalone · naming:Random — module Desk, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `template_name` | Template Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `reference_doctype` | Reference Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `private` | Private | Check |  |  | 0 | ✓ |  |  | When enabled, only you can see and use this template. |
| 4 | `data` | Data | Code | JSON | ✓ |  |  |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 | ✓ |  |  |  |

- **Ported logic** (`services/core/controllers/document_template.js`): hooks [validate]

### Event

*standalone · tracked · naming:Expression — module Desk, service `core`*
- **Naming:** `EV.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `details` | Details | Section Break |  |  |  |  |  |  |  |
| 2 | `subject` | Subject | Small Text |  | ✓ |  | ✓ |  |  |  |
| 3 | `event_category` | Event Category | Select | Event Meeting Call Sent/Received Email Other |  |  |  |  |  |  |
| 4 | `event_type` | Event Type | Select | Private Public | ✓ |  | ✓ |  |  |  |
| 5 | `send_reminder` | Send an email reminder in the morning | Check |  |  | 1 |  |  |  |  |
| 6 | `repeat_this_event` | Repeat this Event | Check |  |  | 0 |  |  |  |  |
| 7 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `starts_on` | Starts on | Datetime |  | ✓ |  |  |  |  |  |
| 9 | `ends_on` | Ends on | Datetime |  |  |  |  |  |  |  |
| 10 | `all_day` | All Day | Check |  |  | 0 |  |  |  |  |
| 11 | `section_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `repeat_on` | Repeat On | Select |  Daily Weekly Monthly Quarterly Half Yearly Yearly |  |  |  |  |  |  |
| 13 | `repeat_till` | Repeat Till | Date |  |  |  |  |  |  | Leave blank to repeat always |
| 14 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `monday` | Monday | Check |  |  | 0 |  |  |  |  |
| 16 | `tuesday` | Tuesday | Check |  |  | 0 |  |  |  |  |
| 17 | `wednesday` | Wednesday | Check |  |  | 0 |  |  |  |  |
| 18 | `thursday` | Thursday | Check |  |  | 0 |  |  |  |  |
| 19 | `friday` | Friday | Check |  |  | 0 |  |  |  |  |
| 20 | `saturday` | Saturday | Check |  |  | 0 |  |  |  |  |
| 21 | `sunday` | Sunday | Check |  |  | 0 |  |  |  |  |
| 22 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 23 | `color` | Color | Color |  |  |  |  |  |  |  |
| 24 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 25 | `event_participants` | Event Participants | Table | Event Participants |  |  |  |  |  |  |
| 26 | `status` | Status | Select | Open Completed Closed Cancelled |  | Open | ✓ |  |  |  |
| 27 | `sb_00` | Google Calendar | Section Break |  |  |  |  |  |  |  |
| 28 | `google_calendar_id` | Google Calendar ID | Data |  |  |  |  |  |  |  |
| 29 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `google_calendar_event_id` | Google Calendar Event ID | Data |  |  |  |  |  |  |  |
| 31 | `sync_with_google_calendar` | Sync with Google Calendar | Check |  |  | 0 |  |  |  |  |
| 32 | `google_calendar` | Google Calendar | Link | Google Calendar |  |  |  |  |  |  |
| 33 | `pulled_from_google_calendar` | Pulled from Google Calendar | Check |  |  | 0 |  |  |  |  |
| 34 | `sender` | Sender | Data | Email |  |  |  |  |  |  |
| 35 | `add_video_conferencing` | Add Video Conferencing | Check |  |  | 0 |  |  |  | via Google Meet |
| 36 | `google_meet_link` | Google Meet Link | Small Text |  |  |  |  |  |  |  |
| 37 | `section_break_jlqd` |  | Section Break |  |  |  |  |  |  |  |
| 38 | `links` | Links | Table | Dynamic Link |  |  |  |  |  |  |
| 39 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 40 | `column_break_pjkw` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `reference_docname` | Reference Doc | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 42 | `section_break_qemp` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `notifications_tab` | Notifications | Tab Break |  |  |  |  |  |  |  |
| 44 | `notifications` | Notifications | Table | Event Notifications |  |  |  |  |  |  |
| 45 | `location` | Location | Data |  |  |  |  |  |  |  |
| 46 | `participants_tab` | Participants | Tab Break |  |  |  |  |  |  |  |
| 47 | `links_tab` | Links | Tab Break |  |  |  |  |  |  |  |
| 48 | `attending` | Attending | Select |  Yes No Maybe |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/event.js`): hooks [validate]

### Form Tour

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Reference Document | Link | DocType |  |  | ✓ |  |  |  |
| 2 | `steps` | Steps | Table | Form Tour Step | ✓ |  |  |  |  |  |
| 3 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `title` | Title | Data |  | ✓ |  |  | ✓ |  |  |
| 5 | `save_on_complete` | Save on Completion | Check |  |  | 0 |  |  |  |  |
| 6 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 7 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 8 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `first_document` | Show First Document Tour | Check |  |  | 0 |  |  |  |  |
| 10 | `include_name_field` | Include Name Field | Check |  |  | 0 |  |  |  |  |
| 11 | `ui_tour` | UI Tour | Check |  |  | 0 |  |  |  |  |
| 12 | `page_route` | Page Route | Small Text |  |  |  |  |  | ✓ |  |
| 13 | `dashboard_name` | Select Dashboard | Link | Dashboard |  |  |  |  |  |  |
| 14 | `view_name` | View | Select | Workspaces List Form Tree Page |  |  |  |  |  |  |
| 15 | `workspace_name` | Select Workspace | Link | Workspace |  |  |  |  |  |  |
| 16 | `page_name` | Select Page | Link | Page |  |  |  |  |  |  |
| 17 | `list_name` | Select List View | Select | List Report Dashboard Kanban Gantt Calendar File Image Inbox Map |  | List |  |  |  |  |
| 18 | `report_name` | Select Report | Link | Report |  |  |  |  |  |  |
| 19 | `track_steps` | Track Steps | Check |  |  | 0 |  |  |  | The next tour will start from where the user left off. |
| 20 | `new_document_form` | New Document Form | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/form_tour.js`): hooks [validate]

### Global Search Settings

*standalone · single · tracked — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `allowed_in_global_search` | Search Priorities | Table | Global Search DocType |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/global_search_settings.js`): hooks [validate]

### Kanban Board

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:kanban_board_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `kanban_board_name` | Kanban Board Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `reference_doctype` | Reference Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `field_name` | Field Name | Select |  | ✓ |  |  |  |  |  |
| 4 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `columns` | Columns | Table | Kanban Board Column |  |  |  |  |  |  |
| 6 | `card_fields` | Card Fields | Table | Kanban Board Field |  |  |  |  |  | Fields shown on each card, in order. Set an Icon to show it on the card (label on hover); leave Icon empty to show the Label text. Leave the table empty to auto-pick. |
| 7 | `preview_fields` | Preview Fields | Table | Kanban Board Field |  |  |  |  |  | Fields shown in the card hover preview, in order. Icon and Label behave the same as Card Fields. Leave empty to use the doctype's preview fields, then card fields. |
| 8 | `group_by_fields` | Swimlanes | Table | Kanban Board Group Field |  |  |  |  |  | Fields the board can group cards by (swimlanes). New boards are pre-filled with the doctype's Select fields (except the column field). Add Link fields to offer more groupings; leave empty to hide the Group button. |
| 9 | `filters` | Filters | Code | JSON |  |  |  |  |  |  |
| 10 | `is_standard` | Is Standard | Select | No Yes |  | No |  |  |  |  |
| 11 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 12 | `private` | Private | Check |  |  | 0 |  |  |  |  |
| 13 | `fields` | Fields | Code | JSON |  |  |  |  |  |  |
| 14 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `show_labels` | Show Labels | Check |  |  | 0 |  |  |  |  |
| 16 | `use_kanban_v2` | Use Kanban v2 (New Experience) | Check |  |  | 0 |  |  |  | Open this board in the new Kanban experience. When off, the classic Kanban is used. Same List / Kanban route either way. |
| 17 | `section_break_new_kanban` | New Kanban | Section Break |  |  |  |  |  |  | Layout and fields used by the new Kanban experience for this board. |
| 18 | `title_field` | Title Field | Autocomplete |  |  |  |  |  |  | Field shown as the card title: ID or a text field. |
| 19 | `show_assigned_to` | Show Assigned To | Check |  |  | 1 |  |  |  | Show the assignee stack and Assign control on cards and in the hover preview. |
| 20 | `show_tags_on_card` | Show Tags on Cards | Check |  |  | 0 |  |  |  | Show document tags on cards (left of footer date), using the standard colored tag style. |
| 21 | `column_break_new_kanban` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `image_field` | Image Field | Autocomplete |  |  |  |  |  |  | Attach Image field shown as a thumbnail before the card title. |
| 23 | `footer_date_field` | Footer Date | Select | Modified Creation |  | Modified |  |  |  | Which timestamp to show in the card footer. |
| 24 | `section_break_new_kanban_fields` | Card and Preview Fields | Section Break |  |  |  |  |  |  |  |
| 25 | `section_break_board_preview` | Board preview | Section Break |  |  |  |  |  |  |  |
| 26 | `board_preview` |  | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/kanban_board.js`): hooks [validate]

### List Filter

*standalone — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `filter_name` | Filter Name | Data |  |  |  |  |  |  |  |
| 2 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 3 | `for_user` | For User | Link | User |  |  |  |  |  |  |
| 4 | `route_signature` | Route Signature | Small Text |  |  |  |  |  |  |  |
| 5 | `filters` | Filters | Long Text |  |  |  |  |  |  |  |
| 6 | `columns` | Columns | Long Text |  |  |  |  |  |  |  |
| 7 | `sort_field` | Sort Field | Data |  |  |  |  |  |  |  |
| 8 | `sort_order` | Sort Order | Data |  |  |  |  |  |  |  |
| 9 | `column_break_mfss` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `section_break_aljf` | Filters | Section Break |  |  |  |  |  |  |  |
| 11 | `section_break_lrva` | Columns | Section Break |  |  |  |  |  |  |  |
| 12 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 13 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 14 | `layout_order` | Layout Order | Int |  |  |  |  |  |  | Set this to decide which position a layout appears in the dropdown |

### List View Settings

*standalone · tracked · naming:Set by user — module Desk, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `disable_count` | Disable Count | Check |  |  | 0 |  |  |  |  |
| 2 | `disable_auto_refresh` | Disable Auto Refresh | Check |  |  | 0 |  |  |  |  |
| 3 | `fields_html` | Fields | HTML |  |  |  |  |  |  |  |
| 4 | `fields` | Fields | Code |  |  |  |  |  | ✓ |  |
| 5 | `disable_comment_count` | Disable Comment Count | Check |  |  | 0 |  |  |  |  |
| 6 | `allow_edit` | Allow Bulk Editing | Check |  |  | 0 |  |  |  | Allow editing even if the doctype has a workflow set up.  Does nothing if a workflow isn't set up. |
| 7 | `disable_automatic_recency_filters` | Disable Automatic Recency Filters | Check |  |  | 0 |  |  |  |  |
| 8 | `disable_scrolling` | Disable Scrolling | Check |  |  | 0 |  |  |  |  |
| 9 | `column_break_oany` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `section_break_evqq` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `show_tags` | Show Tags | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/list_view_settings.js`): hooks [validate]

### Module Onboarding

*standalone · tracked — module Desk, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `module` | Module | Link | Module Def | ✓ |  |  |  |  |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `is_complete` | Is Complete | Check |  |  | 0 |  |  |  |  |
| 6 | `steps` | Steps | Table | Onboarding Step Map | ✓ |  |  |  |  |  |
| 7 | `allow_roles` | Allow Roles | Table MultiSelect | Onboarding Permission | ✓ |  |  |  |  | System managers are allowed by default |

### Note

*standalone · tracked · naming:Random — module Desk, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| Desk User | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `public` | Public | Check |  |  | 0 |  |  |  |  |
| 3 | `notify_on_login` | Notify users with a popup when they log in | Check |  |  | 0 |  |  |  |  |
| 4 | `notify_on_every_login` | Notify Users On Every Login | Check |  |  | 0 |  |  |  | If enabled, users will be notified every time they login. If not enabled, users will only be notified once. |
| 5 | `expire_notification_on` | Expire Notification On | Datetime |  |  |  |  |  |  |  |
| 6 | `content` | Content | Text Editor |  |  |  |  |  |  | Help: To link to another record in the system, use "/desk/note/[Note Name]" as the Link URL. (don't use "http://") |
| 7 | `seen_by_section` | Seen By | Section Break |  |  |  |  |  |  |  |
| 8 | `seen_by` | Seen By Table | Table | Note Seen By |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/note.js`): hooks [validate]

### Notification Log

*standalone — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `notification_section` | Notification | Section Break |  |  |  |  |  |  |  |
| 2 | `type` | Type | Link | Notification Type |  |  | ✓ |  |  |  |
| 3 | `title` | Title | Small Text |  |  |  | ✓ |  |  |  |
| 4 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 5 | `reference_section` | Reference Document | Section Break |  |  |  |  |  |  |  |
| 6 | `document_type` | Document Type | Link | DocType |  |  |  |  |  |  |
| 7 | `document_name` | Document Name | Data |  |  |  |  |  |  |  |
| 8 | `source_doctype` | Source Document Type | Link | DocType |  |  |  |  |  |  |
| 9 | `source_name` | Source Document Name | Dynamic Link | source_doctype |  |  |  |  |  |  |
| 10 | `app` | App | Select |  |  |  |  |  |  | App that produced this notification; used to scope app-specific panels. Derived from the reference document when not set explicitly. |
| 11 | `column_break_ref` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `link` | Link | Small Text |  |  |  |  |  |  |  |
| 13 | `open_reference_document` | Open Reference Document | Button |  |  |  |  |  |  |  |
| 14 | `recipient_section` | Recipient & Status | Section Break |  |  |  |  |  |  |  |
| 15 | `for_user` | For User | Link | User |  |  |  |  |  |  |
| 16 | `from_user` | From User | Link | User |  |  |  |  |  |  |
| 17 | `column_break_rec` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `read` | Read | Check |  |  | 0 |  |  |  |  |
| 19 | `attachment_section` | Attachment | Section Break |  |  |  |  |  |  |  |
| 20 | `attached_file` | Attached File | Code | JSON |  |  |  |  | ✓ |  |
| 21 | `attachment_link` | Attachment Link | HTML |  |  |  |  |  |  |  |
| 22 | `email_section` | Email | Section Break |  |  |  |  |  |  | What the recipient receives by email when this notification fires. Mirrors Title/Description by default; set these to make the email differ from the in-app text. |
| 23 | `subject` | Subject | Text |  |  |  |  |  |  |  |
| 24 | `email_content` | Message | Text Editor |  |  |  |  |  |  |  |
| 25 | `email_header` | Email Header | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/notification_log.js`): hooks [validate]

### Notification Settings

*standalone · tracked · naming:Set by user — module Desk, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| All | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enabled` | Enable System Notification | Check |  |  | 1 |  |  |  |  |
| 2 | `subscribed_documents` | Open Documents | Table MultiSelect | Notification Subscribed Document |  |  |  |  |  |  |
| 3 | `column_break_3` | Email Settings | Section Break |  |  |  |  |  |  |  |
| 4 | `enable_email_notifications` | Enable Email Notifications | Check |  |  | 1 |  |  |  |  |
| 5 | `email_notification_types` | Email me for these notification types | Table MultiSelect | Notification Type Preference |  |  |  |  | ✓ | Receive an email for notifications of these types. Remove a type to stop its emails (in-app notifications are unaffected). |
| 6 | `email_notification_types_html` | Email me for these notification types | HTML |  |  |  |  |  |  |  |
| 7 | `enable_email_mention` | Mentions | Check |  |  | 1 |  |  | ✓ |  |
| 8 | `enable_email_assignment` | Assignments | Check |  |  | 1 |  |  | ✓ |  |
| 9 | `enable_email_share` | Document Share | Check |  |  | 1 |  |  | ✓ |  |
| 10 | `seen` | Seen | Check |  |  | 0 |  |  | ✓ |  |
| 11 | `enable_email_event_reminders` | Event Reminders | Check |  |  | 1 |  |  |  |  |
| 12 | `enable_email_threads_on_assigned_document` | Email Threads on Assigned Document | Check |  |  | 1 |  |  |  | Get notified when an email is received on any of the documents assigned to you. |

### Notification Type

*standalone · tracked — module Desk, service `core`*
- **Naming:** `field:type_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type_name` | Type Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |

### Number Card

*standalone · tracked — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 2 | `function` | Function | Select | Count Sum Average Minimum Maximum |  |  |  |  |  |  |
| 3 | `aggregate_function_based_on` | Aggregate Function Based On | Select |  |  |  |  |  |  |  |
| 4 | `filters_json` | Filters JSON | Code | JSON |  |  |  |  |  |  |
| 5 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 6 | `color` | Color | Color |  |  |  |  |  |  |  |
| 7 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `filters_section` | Filters Section | Section Break |  |  |  |  |  |  |  |
| 9 | `is_public` | Is Public | Check |  |  | 0 |  |  |  | This card will be available to all Users if this is set |
| 10 | `show_percentage_stats` | Show Percentage Stats | Check |  |  | 1 |  |  |  |  |
| 11 | `stats_time_interval` | Stats Time Interval | Select | Daily Weekly Monthly Yearly |  | Daily |  |  |  | Show percentage difference according to this time interval |
| 12 | `stats_section` | Stats | Section Break |  |  |  |  |  |  |  |
| 13 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 14 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 15 | `dynamic_filters_json` | Dynamic Filters JSON | Code | JSON |  |  |  |  |  |  |
| 16 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `dynamic_filters_section` | Dynamic Filters Section | Section Break |  |  |  |  |  |  |  |
| 18 | `type` | Type | Select | Document Type Report Custom |  |  |  |  |  |  |
| 19 | `report_name` | Report Name | Link | Report |  |  |  |  |  |  |
| 20 | `report_field` | Field | Select |  |  |  |  |  |  |  |
| 21 | `method` | Method | Data |  |  |  |  |  |  | Set the path to a whitelisted function that will return the data for the number card in the format:  <pre class="small text-muted"><code> { 	"value": value, 	"fieldtype": "Currency", 	"route_options": {"from_date": "2023-05-23"}, 	"route": ["query-report", "Permitted Documents For User"] }</code></pre> |
| 22 | `custom_configuration_section` | Custom Configuration | Section Break |  |  |  |  |  |  |  |
| 23 | `filters_config` | Filters Configuration | Code | JSON |  |  |  |  |  | Set the filters here. For example: <pre class="small text-muted"><code> [{ 	fieldname: "company", 	label: __("Company"), 	fieldtype: "Link", 	options: "Company", 	default: frappe.defaults.get_user_default("Company"), 	reqd: 1 }, { 	fieldname: "account", 	label: __("Account"), 	fieldtype: "Link", 	options: "Account", 	reqd: 1 }] </code></pre> |
| 24 | `report_function` | Function | Select | Sum Average Minimum Maximum |  |  |  |  |  |  |
| 25 | `parent_document_type` | Parent Document Type | Link | DocType |  |  |  |  |  | The document type selected is a child table, so the parent document type is required. |
| 26 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 27 | `column_break_xtre` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `background_color` | Background Color | Color |  |  |  |  |  |  |  |
| 29 | `show_full_number` | Show Full Number | Check |  |  | 0 |  |  |  | Check to display the full numeric value (e.g., 1,234,567 instead of 1.2M). |

- **Ported logic** (`services/core/controllers/number_card.js`): hooks [validate]

### Onboarding Step

*standalone · tracked · naming:Set by user — module Desk, service `core`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `is_complete` | Is Complete | Check |  |  | 0 | ✓ |  |  |  |
| 2 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `action` | Action | Select | Create Entry Update Settings Show Form Tour View Report Go to Page View Docs Complete Onboarding | ✓ |  |  |  |  |  |
| 6 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `reference_document` | Reference Document | Link | DocType |  |  |  |  |  |  |
| 8 | `reference_report` | Reference Report | Link | Report |  |  |  |  |  |  |
| 9 | `video_url` | Video URL | Data |  |  |  |  |  |  |  |
| 10 | `report_type` | Report Type | Data |  |  |  |  |  |  |  |
| 11 | `is_skipped` | Is Skipped | Check |  |  | 0 | ✓ |  |  |  |
| 12 | `field` | Field | Select |  |  |  |  |  |  |  |
| 13 | `value_to_validate` | Value to Validate | Data |  |  |  |  |  |  | Use % for any non empty value. |
| 14 | `report_description` | Report Description | Data |  |  |  |  |  |  | This will be shown to the user in a dialog after routing to the report |
| 15 | `report_reference_doctype` | Report Reference Doctype | Data |  |  |  |  |  |  |  |
| 16 | `is_single` | Is Single | Check |  |  | 0 |  |  |  |  |
| 17 | `path` | Path | Data |  |  |  |  |  |  | Example: #Tree/Account |
| 18 | `callback_title` | Callback Title | Data |  |  |  |  |  |  |  |
| 19 | `callback_message` | Callback Message | Small Text |  |  |  |  |  |  | This will be shown in a modal after routing |
| 20 | `validate_action` | Validate Field | Check |  |  | 1 |  |  |  |  |
| 21 | `show_full_form` | Show Full Form? | Check |  |  | 0 |  |  |  | Show full form instead of a quick entry modal |
| 22 | `description_section` | Description | Section Break |  |  |  |  |  |  | Description to inform the user about any action that is going to be performed |
| 23 | `description` | Description | Markdown Editor |  |  |  |  |  |  |  |
| 24 | `intro_video_url` | Intro Video URL | Data |  |  |  |  |  |  |  |
| 25 | `action_label` | Action Label | Data |  |  |  |  |  |  |  |
| 26 | `show_form_tour` | Show Form Tour | Check |  |  | 0 |  |  |  |  |
| 27 | `form_tour` | Form Tour | Link | Form Tour |  |  |  |  |  |  |
| 28 | `section_break_ajog` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `route_options` | Route Options | Code |  |  |  |  |  |  |  |
| 30 | `module_onboarding` | Module Onboarding | Link | Module Onboarding |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/onboarding_step.js`): hooks [validate]

### Route History

*standalone — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `route` | Route | Data |  |  |  | ✓ |  |  |  |
| 2 | `user` | User | Link | User |  |  | ✓ |  |  |  |

- **Ported logic** (`services/core/controllers/route_history.js`): hooks [validate]

### Sidebar

*standalone · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `module` | Module | Link | Module Def |  |  | ✓ |  |  | The module this sidebar belongs to. Neither required nor unique: one module may own several sidebars, and which of them answers for the module itself is decided by the name -- the one called after the module -- rather than by a column here. May also be blank, which means the sidebar belongs to its app rather than to any one of the app's modules; such a sidebar is exported to the app's own folder and says which app in `app`. |
| 2 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  | What this sidebar is called, on screen and as its record name (`autoname: field:title`). Defaults to the module's name, and the default is stored -- so a module's own sidebar keeps the name it has always had, and a second sidebar under that module is told apart by being called something else. `unique` on top of that adds one thing the primary key does not: it refuses a second sidebar claiming the title of a row whose name has drifted away from it -- a legacy row, or one written straight to the table. |
| 3 | `header_icon` | Header Icon | Icon | Emojis |  |  |  |  |  |  |
| 4 | `column_break_defn` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `app` | App | Autocomplete | Installed Applications |  |  |  |  |  | The app this sidebar is placed in. Derived from the module when there is one -- a module sits in exactly one app. Author-set when there is not: an app-rooted sidebar has no module to derive it from, and this is then the only thing that says which app ships the file. |
| 6 | `editor_roles` | Roles That Customize For Everyone | Table MultiSelect | Has Role |  |  |  |  |  | Who may customize this sidebar for everyone. Blank means Workspace Manager. An app sets it for a sidebar it draws itself. |
| 7 | `items_section` | Items | Section Break |  |  |  |  |  |  |  |
| 8 | `items` | Items | Table | Sidebar Item |  |  |  |  |  |  |
| 9 | `provenance_section` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `standard` | Standard | Check |  |  | 0 |  |  |  | Owned by an app: exported to its module's folder -- or to the app's own folder when it has no module -- and re-imported by migrate. Set via the Mark as Standard action, not by hand -- a standard sidebar with no exported file is an orphan and gets deleted on the next migrate. Everything else belongs to this site, however it got here. |
| 11 | `column_break_prov` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `merged_from` | Merged From | Long Text |  |  |  |  |  |  | Workspaces whose sidebars were merged to build this one. Read by the module-split tool. |
| 13 | `not_a_desk_shell` | Not a Desk Shell | Check |  |  | 0 |  |  |  | Drawn by its own app outside desk, such as CRM's. Desk gives it no /desk/<title> page and leaves it out of the sidebars it draws; its layers are still customized through Frappe. |
| 14 | `allowed_item_types` | Allowed Item Types | Table MultiSelect | Sidebar Allowed Item Type |  |  |  |  |  | The kinds of item a site or a user may add to this sidebar. Blank means every addable kind Frappe or this sidebar's app ships. |

### Sidebar Item Type

*standalone · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:type_name`
- A kind of sidebar item. Code-owned: an app ships each row as a file beside the code that draws and permits it, so a site cannot create one.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type_name` | Type Name | Data |  | ✓ |  | ✓ | ✓ |  | What an item of this kind is, such as DocType, Report or View. Stored on `Sidebar Item.item_type`. |
| 2 | `module` | Module | Link | Module Def | ✓ |  |  |  |  | The module this row is exported to and imported from. Its app decides which sidebars may add the type: Frappe's types go everywhere, another app's only to that app's sidebars. |
| 3 | `column_break_defn` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `target_doctype` | Target DocType | Link | DocType |  |  | ✓ |  |  | Copied onto an item's blank Link DocType. Blank for kinds whose items choose their own, and for kinds that open nothing. |
| 5 | `permission_rule` | Permission Rule | Select | Readable DocType Permitted Page Derived From Children Always Visible Custom | ✓ |  | ✓ |  |  | Which rule decides whether a user sees an item of this kind. Custom hands every item of the kind to the type's own `can_see`. |
| 6 | `addable` | Addable | Check |  |  | 0 |  |  |  | Whether a site or a user may add an item of this kind to a sidebar. |

### System Console

*standalone · single · tracked — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `console` | Console | Code | Python |  |  |  |  |  | To print output use <code>print(text)</code> |
| 2 | `output` | Output | Code |  |  |  |  |  |  |  |
| 3 | `commit` | Commit | Check |  |  | 0 |  |  |  |  |
| 4 | `execute_section` | Execute | Section Break |  |  |  |  |  |  |  |
| 5 | `database_processes_section` | Database Processes | Section Break |  |  |  |  |  |  |  |
| 6 | `show_processlist` | Show Processlist | Check |  |  | 0 |  |  |  |  |
| 7 | `processlist` | processlist | HTML |  |  |  |  |  |  |  |
| 8 | `type` | Type | Select | Python SQL |  | Python |  |  |  |  |
| 9 | `sql_output` | SQL Output | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/system_console.js`): hooks [—]; whitelisted methods: execute

### System Health Report

*standalone · single — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `background_workers` | Background Workers | Table | System Health Report Workers |  |  |  |  |  |  |
| 2 | `total_background_workers` | Total Background Workers | Int |  |  |  |  |  |  |  |
| 3 | `background_jobs_section` | Background Jobs | Section Break |  |  |  |  |  |  |  |
| 4 | `scheduler_status` | Scheduler Status | Data |  |  |  |  |  |  |  |
| 5 | `queue_status` | Queue Status | Table | System Health Report Queue |  |  |  |  |  |  |
| 6 | `column_break_klex` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `section_break_djoz` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `column_break_wjoz` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `background_jobs_tab` | Report | Tab Break |  |  |  |  |  |  |  |
| 10 | `socketio_ping_check` | SocketIO Ping Check | Select | Fail Pass |  | Fail |  |  |  |  |
| 11 | `column_break_hgay` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `socketio_transport_mode` | SocketIO Transport Mode | Select | Polling Websocket |  |  |  |  |  |  |
| 13 | `outgoing_emails_column` | Outgoing Emails (Last 7 days) | Column Break |  |  |  |  |  |  |  |
| 14 | `failed_emails` | Failed Emails | Int |  |  |  |  |  |  |  |
| 15 | `total_outgoing_emails` | Total Outgoing Emails | Int |  |  |  |  |  |  |  |
| 16 | `pending_emails` | Pending Emails | Int |  |  |  |  |  |  |  |
| 17 | `incoming_emails_last_7_days_column` | Incoming Emails (Last 7 days) | Column Break |  |  |  |  |  |  |  |
| 18 | `unhandled_emails` | Unhandled Emails | Int |  |  |  |  |  |  |  |
| 19 | `handled_emails` | Handled Emails | Int |  |  |  |  |  |  |  |
| 20 | `errors_generated_in_last_1_day_section` | Errors | Section Break |  |  |  |  |  |  |  |
| 21 | `total_errors` | Total Errors (last 1 day) | Int |  |  |  |  |  |  |  |
| 22 | `top_errors` | Top Errors | Table | System Health Report Errors |  |  |  |  |  |  |
| 23 | `database` | Database | Data |  |  |  |  |  |  |  |
| 24 | `db_storage_usage` | Storage Usage (MB) | Float |  |  |  |  |  |  |  |
| 25 | `column_break_auhv` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `top_db_tables` | Storage Usage By Table | Table | System Health Report Tables |  |  |  |  |  |  |
| 27 | `database_version` | Database Version | Data |  |  |  |  |  |  |  |
| 28 | `mariadb_variables_section` | MariaDB Variables | Section Break |  |  |  |  |  |  |  |
| 29 | `bufferpool_size` | Bufferpool Size | Data |  |  |  |  |  |  |  |
| 30 | `binary_logging` | Binary Logging | Data |  |  |  |  |  |  |  |
| 31 | `cache_keys` | Number of keys | Int |  |  |  |  |  |  |  |
| 32 | `cache_memory_usage` | Memory Usage | Data |  |  |  |  |  |  |  |
| 33 | `backups_size` | Backups (MB) | Float |  |  |  |  |  |  |  |
| 34 | `private_files_size` | Private Files (MB) | Float |  |  |  |  |  |  |  |
| 35 | `public_files_size` | Public Files (MB) | Float |  |  |  |  |  |  |  |
| 36 | `storage_usage_column` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `backups_column` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `onsite_backups` | Number of onsite backups | Int |  |  |  |  |  |  |  |
| 39 | `total_users` | Total Users | Int |  |  |  |  |  |  |  |
| 40 | `column_break_yfwd` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `new_users` | New Users (Last 30 days) | Int |  |  |  |  |  |  |  |
| 42 | `failed_logins` | Failed Logins (Last 30 days) | Int |  |  |  |  |  |  |  |
| 43 | `active_sessions` | Active Sessions | Int |  |  |  |  |  |  |  |
| 44 | `last_10_active_users` | Last 10 active users | Code |  |  |  |  |  |  |  |
| 45 | `section_break_udjs` | Emails | Section Break |  |  |  |  |  |  |  |
| 46 | `database_section` | Database | Section Break |  |  |  |  |  |  |  |
| 47 | `cache_section` | Cache | Section Break |  |  |  |  |  |  |  |
| 48 | `column_break_ccov` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `section_break_ryki` | File Storage | Section Break |  |  |  |  |  |  |  |
| 50 | `column_break_vztw` |  | Column Break |  |  |  |  |  |  |  |
| 51 | `column_break_jnkt` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `backups_section` | Backups | Section Break |  |  |  |  |  |  |  |
| 53 | `column_break_luox` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `users_section` | Users | Section Break |  |  |  |  |  |  |  |
| 55 | `realtime_socketio_section` | Realtime (SocketIO) | Section Break |  |  |  |  |  |  |  |
| 56 | `background_jobs_check` | Background Jobs Check | Data |  |  |  |  |  |  |  |
| 57 | `test_job_id` | Test Job ID | Data |  |  |  |  |  | ✓ |  |
| 58 | `column_break_fzke` |  | Column Break |  |  |  |  |  |  |  |
| 59 | `scheduler_section` | Scheduler | Section Break |  |  |  |  |  |  |  |
| 60 | `failing_scheduled_jobs` | Failing Scheduled Jobs (last 7 days) | Table | System Health Report Failing Jobs |  |  |  |  |  |  |
| 61 | `column_break_bxog` |  | Column Break |  |  |  |  |  |  |  |
| 62 | `oldest_unscheduled_job` | Oldest Unscheduled Job | Link | Scheduled Job Type |  |  |  |  |  |  |
| 63 | `section_break_vpuw` |  | Section Break |  |  |  |  |  |  |  |

### Tag

*standalone · naming:Set by user — module Desk, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| All | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 2 | `color` | Color | Select |  Gray Black Blue Green Red Pink Orange Amber Yellow Cyan Teal Violet Purple |  |  |  |  |  |  |
| 3 | `apps` | Apps | Table | Tag App |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/tag.js`): hooks [autoname]

### Tag Link

*standalone — module Desk, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| All | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Document Title | Data |  |  |  |  |  |  |  |
| 2 | `tag` | Document Tag | Link | Tag |  |  | ✓ |  |  |  |
| 3 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 4 | `document_name` | Document Name | Dynamic Link | document_type |  |  | ✓ |  |  |  |

- **Ported logic** (`services/core/controllers/tag_link.js`): hooks [validate]

### ToDo

*standalone · tracked · naming:Random — module Desk, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| All | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description_and_status` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `status` | Status | Select | Open Closed Cancelled |  | Open | ✓ |  |  |  |
| 3 | `priority` | Priority | Select | High Medium Low |  | Medium | ✓ |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `color` | Color | Color |  |  |  |  |  |  |  |
| 6 | `date` | Due Date | Date |  |  | Today | ✓ |  |  |  |
| 7 | `description_section` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Text Editor |  | ✓ |  |  |  |  |  |
| 9 | `section_break_6` | Reference | Section Break |  |  |  |  |  |  |  |
| 10 | `reference_type` | Reference Type | Link | DocType |  |  | ✓ |  |  |  |
| 11 | `reference_name` | Reference Name | Dynamic Link | reference_type |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `role` | Role | Link | Role |  |  |  |  |  |  |
| 14 | `assigned_by` | Assigned By | Link | User |  |  |  |  |  |  |
| 15 | `assigned_by_full_name` | Assigned By Full Name | Read Only |  |  |  |  |  |  |  |
| 16 | `sender` | Sender | Data | Email |  |  |  |  | ✓ |  |
| 17 | `assignment_rule` | Assignment Rule | Link | Assignment Rule |  |  |  |  |  |  |
| 18 | `allocated_to` | Allocated To | Link | User |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/todo.js`): hooks [validate, onUpdate]

### Workspace

*standalone · tracked · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:label`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `tab_break_2` | Dashboards | Tab Break |  |  |  |  |  |  |  |
| 3 | `charts` | Charts | Table | Workspace Chart |  |  |  |  |  |  |
| 4 | `shortcuts` | Shortcuts | Table | Workspace Shortcut |  |  |  |  |  |  |
| 5 | `restrict_to_domain` | Restrict to Domain | Link | Domain |  |  |  |  |  |  |
| 6 | `module` | Module | Link | Module Def | ✓ |  | ✓ |  |  | The module this workspace belongs to. Decides which module's dock entry and sidebar it appears under. |
| 7 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `tab_break_15` | Shortcuts | Tab Break |  |  |  |  |  |  |  |
| 9 | `tab_break_18` | Link Cards | Tab Break |  |  |  |  |  |  |  |
| 10 | `for_user` | For User | Data |  |  |  |  |  |  |  |
| 11 | `hide_custom` | Hide Custom DocTypes and Reports | Check |  |  | 0 |  |  |  | Checking this will hide custom doctypes and reports cards in Links section |
| 12 | `icon` | Icon | Icon |  |  |  |  |  |  |  |
| 13 | `links` | Links | Table | Workspace Link |  |  |  |  |  |  |
| 14 | `public` | Public | Check |  |  | 0 | ✓ |  |  |  |
| 15 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 16 | `parent_page` | Parent Page | Link | Workspace |  |  |  |  |  |  |
| 17 | `content` | Content | Long Text |  |  | [] |  |  | ✓ |  |
| 18 | `sequence_id` | Sequence Id | Float |  |  |  |  |  |  |  |
| 19 | `roles` | Roles | Table | Has Role |  |  |  |  |  |  |
| 20 | `roles_tab` | Roles | Tab Break |  |  |  |  |  |  |  |
| 21 | `quick_lists_tab` | Quick Lists | Tab Break |  |  |  |  |  |  |  |
| 22 | `quick_lists` | Quick Lists | Table | Workspace Quick List |  |  |  |  |  |  |
| 23 | `is_hidden` | Is Hidden | Check |  |  | 0 |  |  |  |  |
| 24 | `number_cards_tab` | Number Cards | Tab Break |  |  |  |  |  |  |  |
| 25 | `number_cards` | Number Cards | Table | Workspace Number Card |  |  |  |  |  |  |
| 26 | `custom_blocks_tab` | Custom Blocks | Tab Break |  |  |  |  |  |  |  |
| 27 | `custom_blocks` | Custom Blocks | Table | Workspace Custom Block |  |  |  |  |  |  |
| 28 | `indicator_color` | Indicator Color | Select | green cyan blue orange yellow gray grey red pink darkgrey purple light-blue |  |  |  |  |  |  |
| 29 | `type` | Type | Select | Workspace Link URL | ✓ | Workspace |  |  |  |  |
| 30 | `link_type` | Link Type | Select | DocType Page Report |  |  |  |  |  |  |
| 31 | `link_to` | Link To | Dynamic Link | link_type |  |  |  |  |  |  |
| 32 | `external_link` | External Link | Data | URL |  |  |  |  |  |  |
| 33 | `standard` | Standard | Check |  |  | 0 |  |  |  |  |
| 34 | `module_onboarding` | Module Onboarding | Link | Module Onboarding |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/workspace.js`): hooks [validate]

### Workspace Sidebar

*standalone · naming:By fieldname — module Desk, service `core`*
- **Naming:** `field:title`
- Archive of the previous navigation. Nothing reads it at runtime; it is kept as the migration's source so the conversion to module sidebars can be run again.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  | ✓ |  |  |
| 2 | `items` | Items | Table | Workspace Sidebar Item |  |  |  |  |  |  |
| 3 | `header_icon` | Header Icon | Icon |  |  |  |  |  |  |  |
| 4 | `app` | App | Autocomplete | Installed Applications |  |  |  |  |  |  |
| 5 | `for_user` | For User | Link | User |  |  |  |  |  |  |
| 6 | `module` | Module | Text |  |  |  |  |  | ✓ |  |
| 7 | `standard` | Standard | Check |  |  | 0 |  |  |  |  |
| 8 | `column_break_pukb` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_vdyo` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `module_onboarding` | Module Onboarding | Link | Module Onboarding |  |  |  |  |  |  |

---

## Child Tables

### Dashboard Chart Field

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `y_field` | Y Field | Select |  |  |  | ✓ |  |  |  |
| 2 | `color` | Color | Color |  |  |  | ✓ |  |  |  |

### Dashboard Chart Link

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `chart` | Chart | Link | Dashboard Chart |  |  | ✓ |  |  |  |
| 2 | `width` | Width | Select | Half Full |  | Half | ✓ |  |  |  |

### Dock Item

*child table — module Desk, service `core`*
- One entry on the dock. `link_type` says what kind of thing it opens, and each kind answers the two questions a click asks -- which page comes up and which shell comes up beside it -- in its own way. A `Sidebar` row *is* the shell: it selects that sidebar and opens its landing route. A `Workspace` row opens a page and derives its shell from the module that owns it. A `URL` row leaves the desk and has no shell at all. Every row also carries its own `icon` and `title`, so the rail reads the way its author wrote it -- blank at an upper layer means inherit. What a row points at *is* its identity, and none of it is stored: re-labelling cannot detach a row from itself, and re-pointing is not an edit but a different row. The same rows at all three layers -- the app's own dock, the site's arrangement and one person's -- told apart by the parent `Dock`, never by the row.

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `link_type` | Link Type | Select |  Sidebar Workspace URL |  |  | ✓ |  |  | What kind of thing this entry opens. Spelled the way `Sidebar Item` spells it, so `frappe.ui.sidebar_item.get_route(row)` takes the two page kinds unchanged. `Sidebar` is a value here because a module entry is an entry like any other: it opens the shell, which is the one destination that is not a page. |
| 2 | `link_to` | Link To | Dynamic Link | link_type |  |  | ✓ |  |  | The record this entry opens, in the doctype `link_type` names. A `Sidebar` target need not exist as a document: most modules have a computed base and no `Sidebar` row at all, so a row of that kind names a shell rather than referencing one, which is why link validation on a `Dock` is a deliberate no-op. |
| 3 | `url` | URL | Data |  |  |  |  |  |  | Where a web address entry goes. A URL row has no shell and is gated by nothing. |
| 4 | `icon` | Icon | Icon | Emojis |  |  |  |  |  | What the rail draws this entry with. Required when the row *adds* an entry, because nothing below it holds one; optional when it references an entry a lower layer already has, where blank means inherit and filled is an override. |
| 5 | `title` | Title | Data |  |  |  | ✓ |  |  | How this entry reads on the rail. Required when the row adds and optional when it references, exactly as `icon` is -- and outside the row's identity, so re-labelling can never detach a row from itself. |
| 6 | `added` | Added | Check |  |  | 0 |  |  |  | This row *is* the entry, rather than an opinion about one a lower layer holds. Stored rather than inferred from the row carrying a body: under partial opinions a reference may carry an icon and no title, so body-presence stops telling the two apart -- and a reference to a row the app has since deleted would resurrect as a label-less button. |
| 7 | `hidden` | Hidden | Check |  |  | 0 | ✓ |  |  | Kept in the row so an explicitly hidden entry stays hidden when its app later adds entries, instead of reappearing because it is simply absent. |

### Event Notifications

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type` | Type | Select | Notification Email |  | Notification | ✓ |  |  |  |
| 2 | `before` | Before | Int |  |  |  | ✓ |  |  |  |
| 3 | `interval` | Interval | Select |  |  |  | ✓ |  |  |  |
| 4 | `time` | Time | Time |  |  |  | ✓ |  |  |  |

### Event Participants

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Reference Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `reference_docname` | Reference Name | Dynamic Link | reference_doctype | ✓ |  | ✓ |  |  |  |
| 3 | `email` | Email | Data | Email |  |  |  |  |  |  |
| 4 | `attending` | Attending | Select |  Yes No Maybe |  |  | ✓ |  |  |  |

### Form Tour Step

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `description` | Description | HTML Editor |  | ✓ |  | ✓ |  |  |  |
| 3 | `fieldname` | Fieldname | Select |  |  |  |  |  |  |  |
| 4 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `position` | Position | Select | Left Left Center Left Bottom Top Top Center Top Right Right Right Center Right Bottom Bottom Bottom Center Bottom Right Mid Center |  | Bottom |  |  |  |  |
| 7 | `next_step_condition` | Next Step Condition | Code | JS |  |  |  |  |  |  |
| 8 | `has_next_condition` | Has Next Condition | Check |  |  | 0 |  |  |  |  |
| 9 | `fieldtype` | Fieldtype | Data |  |  | 0 |  |  |  |  |
| 10 | `is_table_field` | Is Table Field | Check |  |  | 0 |  |  |  |  |
| 11 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `section_break_13` | Hidden Fields | Section Break |  |  |  |  |  | ✓ |  |
| 13 | `child_doctype` | Child Doctype | Data |  |  |  |  |  | ✓ |  |
| 14 | `parent_fieldname` | Parent Field | Select |  |  |  |  |  |  |  |
| 15 | `ui_tour` | UI Tour | Check |  |  | 0 | ✓ |  |  |  |
| 16 | `element_selector` | Element Selector | Data |  |  |  |  |  |  | CSS selector for the element you want to highlight. |
| 17 | `parent_element_selector` | Parent Element Selector | Data |  |  |  |  |  |  | Mozilla doesn't support :has() so you can pass parent selector here as workaround |
| 18 | `next_form_tour` | Next Form Tour | Link | Form Tour |  |  |  |  |  |  |
| 19 | `hide_buttons` | Hide Buttons | Check |  |  | 0 |  |  |  | Hide Previous, Next and Close button on highlight dialog. |
| 20 | `next_on_click` | Next on Click | Check |  |  | 0 |  |  |  | Move to next step when clicked inside highlighted area. |
| 21 | `popover_element` | Popover Element | Check |  |  | 0 |  |  |  | when clicked on element it will focus popover if present. |
| 22 | `offset_x` | Offset X | Int |  |  | 0 |  |  |  |  |
| 23 | `offset_y` | Offset Y | Int |  |  | 0 |  |  |  |  |
| 24 | `modal_trigger` | Modal Trigger | Check |  |  | 0 |  |  |  | Enable if on click opens modal. |
| 25 | `ondemand_description` | Popover or Modal Description | HTML Editor |  |  |  | ✓ |  |  |  |

### Global Search DocType

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 2 | `configure` | Configure | Button |  |  |  | ✓ |  |  |  |

### Kanban Board Column

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `column_name` | Column Name | Data |  |  |  | ✓ |  |  |  |
| 2 | `status` | Status | Select | Active Archived |  | Active | ✓ |  |  |  |
| 3 | `indicator` | Indicator | Select | Blue Cyan Gray Green Light Blue Orange Pink Purple Red Yellow |  | Gray | ✓ |  |  |  |
| 4 | `order` | Order | Code |  |  |  |  |  |  |  |

### Kanban Board Field

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Field | Autocomplete |  | ✓ |  | ✓ |  |  | Field of the board's reference doctype to show on the card. |
| 2 | `icon` | Icon | Icon |  |  |  | ✓ |  |  | Optional. When set, the card shows this icon and the label on hover; when empty, the label is shown directly. |
| 3 | `label` | Label | Data |  |  |  | ✓ |  |  | Shown as the field label, or as the icon tooltip when an icon is set. Auto-filled from the field; edit to override. |

### Kanban Board Group Field

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Field | Autocomplete |  | ✓ |  | ✓ |  |  | Select or Link field of the board's reference doctype to group cards by (swimlanes). |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  | Shown as the group option's name. Auto-filled from the field; edit to override. |

### Note Seen By

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User |  |  | ✓ |  |  |  |

### Notification Subscribed Document

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document` | Document | Link | DocType | ✓ |  | ✓ |  |  |  |

### Notification Type Preference

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `notification_type` | Notification Type | Link | Notification Type | ✓ |  | ✓ |  |  |  |

### Number Card Link

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `card` | Card | Link | Number Card |  |  | ✓ |  |  |  |

### Onboarding Permission

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Link | Role | ✓ |  | ✓ |  |  |  |

### Onboarding Step Map

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `step` | Step | Link | Onboarding Step | ✓ |  | ✓ |  |  |  |
| 2 | `is_optional` | Is Optional | Check |  |  | 0 | ✓ |  |  |  |

### Sidebar Allowed Item Type

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_type` | Item Type | Link | Sidebar Item Type | ✓ |  | ✓ |  |  |  |

### Sidebar Item

*child table · naming:Random — module Desk, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 2 | `item_type` | Item Type | Link | Sidebar Item Type |  |  | ✓ |  |  | What kind of item this is: DocType, Report, Section, View... The kinds are records apps ship (`Sidebar Item Type`). Rows written before it existed said this with `type` and `link_type`, which import still reads. |
| 3 | `link_doctype` | Link DocType | Link | DocType |  |  |  |  |  | The DocType `Link To` names a record of. Filled from the item type when left blank. |
| 4 | `link_to` | Link To | Dynamic Link | link_doctype |  |  | ✓ |  |  |  |
| 5 | `route` | Route | Data |  |  |  |  |  |  | Path inside the page, e.g. "payroll" opens /desk/<page>/payroll. No leading slash, query or fragment. |
| 6 | `icon` | Icon | Icon | Emojis |  |  | ✓ |  |  |  |
| 7 | `child` | Child Item | Check |  |  | 0 | ✓ |  |  |  |
| 8 | `indent` | Indent | Check |  |  | 0 |  |  |  |  |
| 9 | `collapsible` | Collapsible | Check |  |  | 1 |  |  |  |  |
| 10 | `details_section` | Details | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_krzu` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `display_section` | Display | Section Break |  |  |  |  |  |  |  |
| 13 | `collapsible_column` | Collapsible | Column Break |  |  |  |  |  |  |  |
| 14 | `keep_closed` | Keep Closed | Check |  |  | 0 |  |  |  |  |
| 15 | `column_break_jexf` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `url` | URL | Data |  |  |  |  |  |  |  |
| 17 | `show_arrow` | Show Arrow | Check |  |  | 0 |  |  |  |  |
| 18 | `section_break_whjq` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `filters` | Filters | Code | JSON |  |  |  |  |  |  |
| 20 | `route_options` | Route Options | Code | JSON |  |  |  |  |  |  |
| 21 | `navigate_to_tab` | Tab | Autocomplete |  |  |  |  |  |  |  |
| 22 | `filter_area` | Filter Area | HTML |  |  |  |  |  |  |  |
| 23 | `open_in_new_tab` | Open in New Tab | Check |  |  | 1 |  |  |  |  |
| 24 | `is_default_module` | Is Default Module | Check |  |  | 0 |  |  |  | This module is the linked entity's default home — where it opens when nothing else decides — even when another app defines it. A sidebar that already lists the entity still holds you, so this settles cold entry rather than overriding where you are. Flag what you mean to own: a claim is declarative, so set it on the entities your app is about rather than only where you expect the default to disagree with you. Only an app-shipped sidebar may claim. |
| 25 | `customization_section` | Customization | Section Break |  |  |  |  |  |  | Only meaningful on a `Custom Sidebar`, where a row is either a reference to a base item or an item the site or the user added. |
| 26 | `hidden` | Hidden | Check |  |  | 0 |  |  |  | Hide this item. Explicit rather than implied by the row's presence, which is what lets a user's `hidden: 0` un-hide something the site hid. |
| 27 | `added` | Added | Check |  |  | 0 |  |  |  | 0 means this row references a base item: non-empty fields override it, empty fields mean no opinion. 1 means a full item the layer added, rendered as it stands. |
| 28 | `overrides` | Overrides | Code | JSON |  |  |  |  |  | On a customization row: the JSON list of fields this layer sets on the item, so a field not listed follows the layer below. Blank on rows saved before layers stored only their changes, where a non-empty label or icon overrides. |
| 29 | `anchors` | Anchors | Code | JSON |  |  |  |  |  | On a customization row: an ordered JSON list of where this layer puts the item, each naming after, before or parent_key (a section). The first that resolves wins. A layer whose rows carry this stores only its changes; one whose rows do not is a whole arrangement, resolved as it always was. |
| 30 | `provenance_section` |  | Section Break |  |  |  |  |  |  |  |
| 31 | `key` | Key | Data |  |  |  |  |  |  | Which item this row is. On a shipped row, a fixed key the app gives it, such as `leads` or `public_views`: the row is then recognised by it whatever its label or link, so an app may rename a section without detaching what sites and users changed. Blank on a shipped row means it is recognised by its own columns, as before. On a `Custom Sidebar` row, the key of the item a reference names when its columns cannot: a fixed key, or the hash of an unlinked row's type and label. |
| 32 | `type` | Type | Select | Link Section Break Spacer |  | Link |  |  | ✓ | What this row was before item types: Link, Section Break or Spacer. Kept filled from Item Type on every save and import, for code that reads it from a stored row; can be removed on develop with the retired batch in frappe/desk/RETIRING.md. |
| 33 | `link_type` | Link Type | Select | DocType Page Report Workspace Dashboard URL |  | DocType |  |  | ✓ | The kind of link this row was before item types. Blank for an item type with no old equivalent, such as View. Kept filled from Item Type on every save and import, for code that reads it from a stored row; can be removed on develop with the retired batch in frappe/desk/RETIRING.md. |

### System Health Report Errors

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  | ✓ |  |  |  |
| 2 | `occurrences` | Occurrences | Int |  |  |  | ✓ |  |  |  |

### System Health Report Failing Jobs

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `scheduled_job_type` | Scheduled Job Type | Link | Scheduled Job Type |  |  | ✓ |  |  |  |
| 2 | `failure_rate` | Failure Rate | Percent |  |  |  | ✓ |  |  |  |

### System Health Report Queue

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `queue` | Queue | Data |  |  |  | ✓ |  |  |  |
| 2 | `pending_jobs` | Pending Jobs | Int |  |  |  | ✓ |  |  |  |

### System Health Report Tables

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `table` | Table | Data |  |  |  | ✓ |  |  |  |
| 2 | `size` | Size (MB) | Float |  |  |  | ✓ |  |  |  |

### System Health Report Workers

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `queues` | Queues | Data |  |  |  | ✓ |  |  |  |
| 2 | `count` | Count | Int |  |  |  | ✓ |  |  |  |
| 3 | `utilization` | Utilization | Percent |  |  |  | ✓ |  |  |  |
| 4 | `failed_jobs` | Failed Jobs | Int |  |  |  | ✓ |  |  |  |

### Tag App

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `app_name` | App Name | Data |  | ✓ |  | ✓ |  |  |  |

### Workspace Chart

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `chart_name` | Chart Name | Link | Dashboard Chart | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |

### Workspace Custom Block

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `custom_block_name` | Custom Block Name | Link | Custom HTML Block |  |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |

### Workspace Link

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type` | Type | Select | Link Card Break | ✓ | Link | ✓ |  |  |  |
| 2 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `icon` | Icon | Data |  |  |  |  |  |  |  |
| 4 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 5 | `link_details_section` | Link Details | Section Break |  |  |  |  |  |  |  |
| 6 | `link_type` | Link Type | Select | DocType Page Report |  |  | ✓ |  |  |  |
| 7 | `link_to` | Link To | Dynamic Link | link_type |  |  | ✓ |  |  |  |
| 8 | `doctype_layout` | DocType Layout | Link | DocType Layout |  |  |  |  |  | Apply a specific layout when opening this DocType link |
| 9 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `dependencies` | Dependencies | Data |  |  |  |  |  |  |  |
| 11 | `only_for` | Only for | Link | Country |  |  |  |  |  |  |
| 12 | `onboard` | Onboard | Check |  |  | 0 |  |  |  |  |
| 13 | `is_query_report` | Is Query Report | Check |  |  | 0 |  |  |  |  |
| 14 | `link_count` | Link Count | Int |  |  |  |  |  | ✓ |  |
| 15 | `description` | Description | HTML Editor |  |  |  |  |  |  |  |
| 16 | `report_ref_doctype` | Report Ref DocType | Link | DocType |  |  |  |  |  |  |

### Workspace Number Card

*child table — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `number_card_name` | Number Card Name | Link | Number Card | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |

### Workspace Quick List

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 4 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `quick_list_filter` | Quick List Filter | Code | JSON |  |  | ✓ |  |  |  |

### Workspace Shortcut

*child table · tracked — module Desk, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type` | Type | Select | DocType Report Page Dashboard URL | ✓ |  | ✓ |  |  |  |
| 2 | `link_to` | Link To | Dynamic Link | type |  |  | ✓ |  |  |  |
| 3 | `doc_view` | DocType View | Select |  List Report Builder Dashboard Tree New Calendar Kanban Image |  |  | ✓ |  |  | Which view of the associated DocType should this shortcut take you to? |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 6 | `icon` | Icon | Data |  |  |  |  |  |  |  |
| 7 | `restrict_to_domain` | Restrict to Domain | Link | Domain |  |  |  |  |  |  |
| 8 | `section_break_5` | Count Filter | Section Break |  |  |  |  |  |  |  |
| 9 | `stats_filter` | Count Filter | Code | JSON |  |  |  |  |  |  |
| 10 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `color` | Color | Color |  |  |  |  |  |  |  |
| 12 | `format` | Format | Data |  |  |  |  |  |  | For example: {} Open |
| 13 | `url` | URL | Data |  |  |  | ✓ |  |  |  |
| 14 | `kanban_board` | Kanban Board | Link | Kanban Board |  |  |  |  |  |  |
| 15 | `report_ref_doctype` | Report Ref DocType | Link | DocType |  |  |  |  |  |  |

### Workspace Sidebar Item

*child table · naming:Random — module Desk, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type` | Type | Select | Link Section Break Spacer Sidebar Item Group |  | Link | ✓ |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 3 | `link_type` | Link Type | Select | DocType Page Report Workspace Dashboard URL |  | DocType | ✓ |  |  |  |
| 4 | `link_to` | Link To | Dynamic Link | link_type |  |  | ✓ |  |  |  |
| 5 | `icon` | Icon | Icon | Emojis |  |  | ✓ |  |  |  |
| 6 | `child` | Child Item | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `indent` | Indent | Check |  |  | 0 |  |  |  |  |
| 8 | `collapsible` | Collapsible | Check |  |  | 1 |  |  |  |  |
| 9 | `details_section` | Details | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_krzu` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `display_section` | Display | Section Break |  |  |  |  |  |  |  |
| 12 | `collapsible_column` | Collapsible | Column Break |  |  |  |  |  |  |  |
| 13 | `keep_closed` | Keep Closed | Check |  |  | 0 |  |  |  |  |
| 14 | `column_break_jexf` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `url` | URL | Data |  |  |  |  |  |  |  |
| 16 | `show_arrow` | Show Arrow | Check |  |  | 0 |  |  |  |  |
| 17 | `section_break_whjq` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `filters` | Filters | Code | JSON |  |  |  |  |  |  |
| 19 | `route_options` | Route Options | Code | JSON |  |  |  |  |  |  |
| 20 | `navigate_to_tab` | Tab | Autocomplete |  |  |  |  |  |  |  |
| 21 | `filter_area` | Filter Area | HTML |  |  |  |  |  |  |  |
| 22 | `open_in_new_tab` | Open in New Tab | Check |  |  | 1 |  |  |  |  |
| 23 | `default_workspace` | Default Workspace | Check |  |  | 0 |  |  |  |  |
