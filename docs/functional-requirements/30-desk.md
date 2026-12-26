# W30: Desk — Functional Requirements

> ERPNext-MERN · 69 DocTypes (38 standalone, 31 child) · 38 requirements

## Overview

Desk UI metadata: workspaces, sidebars, desktop icons and layouts, list/calendar/kanban views, onboarding and form tours.

## Requirements

### DS-01: Bulk Update [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-01 |
| Requirement Name | Bulk Update |
| Module | Desk / DocType Bulk Update |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/bulk_update.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\bulk_update\bulk_update.py` — 1 class members, 2 module functions; whitelisted: submit_cancel_or_update_docs |
| Description | The system shall maintain Bulk Update records in the Desk module. Required fields: `document_type` (Document Type), `field` (Field), `update_value` (Update Value). References: `document_type` → DocType. The system shall reject the record with `Document Type is required` when the rule fails. The system shall reject the record with `Field is required` when the rule fails. The system shall reject the record with `Doc Names are required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 5 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Bulk Update, WHEN required fields (document_type, field, update_value) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bulk Update violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required"<br>- GIVEN a Bulk Update violating the rule, WHEN it is saved, THEN the system blocks with "Field is required"<br>- GIVEN a Bulk Update violating the rule, WHEN it is saved, THEN the system blocks with "Doc Names are required" |
| System Impact | table `bulk_update` in service `core`; controller `services/core/controllers/bulk_update.js` |

### DS-02: Calendar View [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-02 |
| Requirement Name | Calendar View |
| Module | Desk / DocType Calendar View |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/calendar_view.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\calendar_view\calendar_view.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Calendar View records in the Desk module. Each record shall be named per rule `Prompt`. Required fields: `reference_doctype` (Reference Document Type), `subject_field` (Subject Field), `start_date_field` (Start Date Field), `end_date_field` (End Date Field). References: `reference_doctype` → DocType. Flags: `all_day`. The system shall reject the record with `Reference DocType is required` when the rule fails. The system shall reject the record with `Start and End date fields are required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Calendar View, WHEN required fields (reference_doctype, subject_field, start_date_field) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Calendar View violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType is required"<br>- GIVEN a Calendar View violating the rule, WHEN it is saved, THEN the system blocks with "Start and End date fields are required" |
| System Impact | table `calendar_view` in service `core`; controller `services/core/controllers/calendar_view.js` |

### DS-03: Console Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-03 |
| Requirement Name | Console Log |
| Module | Desk / DocType Console Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/console_log.json` |
| Python Source | `frappe\frappe\desk\doctype\console_log\console_log.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Console Log records in the Desk module. Each record shall be named per rule `format:Log on {timestamp}`. Flags: `committed`. Data model: 3 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Console Log, WHEN saved, THEN it is persisted and readable via /api/resource/Console Log |
| System Impact | table `console_log` in service `core` |

### DS-04: Custom HTML Block [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-04 |
| Requirement Name | Custom HTML Block |
| Module | Desk / DocType Custom HTML Block |
| Priority | P1 |
| Actor | Desk User, System Manager, Workspace Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/custom_html_block.json` |
| Python Source | `frappe\frappe\desk\doctype\custom_html_block\custom_html_block.py` — 2 class members, 1 module functions; lifecycle hooks pending port: validate; whitelisted: get_custom_blocks_for_user |
| Description | The system shall maintain Custom HTML Block records in the Desk module. Each record shall be named per rule `prompt`. Child tables: `roles` (Has Role). Flags: `private`. Data model: 12 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Custom HTML Block, WHEN saved, THEN it is persisted and readable via /api/resource/Custom HTML Block |
| System Impact | table `custom_html_block` in service `core` |

### DS-05: Custom Sidebar [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-05 |
| Requirement Name | Custom Sidebar |
| Module | Desk / DocType Custom Sidebar |
| Priority | P1 |
| Actor | Workspace Manager, Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/custom_sidebar.json` |
| Python Source | `frappe\frappe\desk\doctype\custom_sidebar\custom_sidebar.py` — 16 class members, 50 module functions; lifecycle hooks pending port: before_validate, validate, on_update, on_trash; whitelisted: get_sidebar_layer, get_user_sidebar_layer, get_site_sidebar_layer, save_sidebar_customization, save_site_sidebar, reset_user_sidebar, reset_site_sidebar, reset_to_standard |
| Description | The system shall maintain Custom Sidebar records in the Desk module. References: `sidebar` → Sidebar; `module` → Module Def; `user` → User. Child tables: `sidebar_items` (Sidebar Item). Data model: 8 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Custom Sidebar, WHEN saved, THEN it is persisted and readable via /api/resource/Custom Sidebar |
| System Impact | table `custom_sidebar` in service `core` |

### DS-06: Custom Workspace [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-06 |
| Requirement Name | Custom Workspace |
| Module | Desk / DocType Custom Workspace |
| Priority | P1 |
| Actor | Workspace Manager, System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/custom_workspace.json` |
| Python Source | `frappe\frappe\desk\doctype\custom_workspace\custom_workspace.py` — 5 class members, 14 module functions; lifecycle hooks pending port: before_validate, validate, on_update, on_trash; whitelisted: reset_workspace_customization |
| Description | The system shall maintain Custom Workspace records in the Desk module. Each record shall be named per rule `field:workspace`. Required fields: `workspace` (Workspace). References: `workspace` → Workspace. Child tables: `added_roles` (Has Role); `removed_roles` (Has Role). Flags: `override_sequence`. Data model: 15 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Custom Workspace, WHEN required fields (workspace) are missing, THEN the system blocks save with a validation error |
| System Impact | table `custom_workspace` in service `core` |

### DS-07: Dashboard [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-07 |
| Requirement Name | Dashboard |
| Module | Desk / DocType Dashboard |
| Priority | P1 |
| Actor | System Manager, Dashboard Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/dashboard.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\dashboard\dashboard.py` — 5 class members, 6 module functions; lifecycle hooks pending port: on_update; whitelisted: get_permitted_charts, get_permitted_cards |
| Description | The system shall maintain Dashboard records in the Desk module. Each record shall be named per rule `field:dashboard_name`. Required fields: `dashboard_name` (Dashboard Name). References: `module` → Module Def. Child tables: `charts` (Dashboard Chart Link); `cards` (Number Card Link). Flags: `is_default`, `is_standard`. The system shall reject the record with `Dashboard Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Dashboard, WHEN required fields (dashboard_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Dashboard violating the rule, WHEN it is saved, THEN the system blocks with "Dashboard Name is required" |
| System Impact | table `dashboard` in service `core`; controller `services/core/controllers/dashboard.js` |

### DS-08: Dashboard Chart [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-08 |
| Requirement Name | Dashboard Chart |
| Module | Desk / DocType Dashboard Chart |
| Priority | P1 |
| Actor | System Manager, Dashboard Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/dashboard_chart.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\dashboard_chart\dashboard_chart.py` — 6 class members, 13 module functions; lifecycle hooks pending port: on_update; whitelisted: create_dashboard_chart, create_report_chart, add_chart_to_dashboard, get_parent_doctypes |
| Description | The system shall maintain Dashboard Chart records in the Desk module. Each record shall be named per rule `field:chart_name`. Required fields: `chart_name` (Chart Name), `filters_json` (Filters JSON). References: `source` → Dashboard Chart Source; `document_type` → DocType; `report_name` → Report; `module` → Module Def; `parent_document_type` → DocType; `currency` → Currency. Child tables: `y_axis` (Dashboard Chart Field); `roles` (Has Role). Flags: `timeseries`, `is_public`, `is_standard`, `use_report_chart`, `show_values_over_chart`. The system shall reject the record with `Chart Name is required` when the rule fails. The system shall reject the record with `Custom charts need a source` when the rule fails. The system shall reject the record with `Document Type or Source is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 40 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Dashboard Chart, WHEN required fields (chart_name, filters_json) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Dashboard Chart violating the rule, WHEN it is saved, THEN the system blocks with "Chart Name is required"<br>- GIVEN a Dashboard Chart violating the rule, WHEN it is saved, THEN the system blocks with "Custom charts need a source"<br>- GIVEN a Dashboard Chart violating the rule, WHEN it is saved, THEN the system blocks with "Document Type or Source is required" |
| System Impact | table `dashboard_chart` in service `core`; controller `services/core/controllers/dashboard_chart.js` |

### DS-09: Dashboard Chart Source [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-09 |
| Requirement Name | Dashboard Chart Source |
| Module | Desk / DocType Dashboard Chart Source |
| Priority | P1 |
| Actor | Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/dashboard_chart_source.json` |
| Python Source | `frappe\frappe\desk\doctype\dashboard_chart_source\dashboard_chart_source.py` — 5 class members, 1 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: get_config |
| Description | The system shall maintain Dashboard Chart Source records in the Desk module. Each record shall be named per rule `field:source_name`. Required fields: `source_name` (Source Name), `module` (Module). References: `module` → Module Def. Flags: `timeseries`. Data model: 3 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Dashboard Chart Source, WHEN required fields (source_name, module) are missing, THEN the system blocks save with a validation error |
| System Impact | table `dashboard_chart_source` in service `core` |

### DS-10: Dashboard Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-10 |
| Requirement Name | Dashboard Settings |
| Module | Desk / DocType Dashboard Settings |
| Priority | P2 |
| Actor | Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/dashboard_settings.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\dashboard_settings\dashboard_settings.py` — 0 class members, 4 module functions; whitelisted: create_dashboard_settings, save_chart_config |
| Description | The system shall maintain Dashboard Settings records in the Desk module. Each record shall be named per rule `Prompt`. References: `user` → User. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Dashboard Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Dashboard Settings |
| System Impact | table `dashboard_settings` in service `core`; controller `services/core/controllers/dashboard_settings.js` |

### DS-11: Desktop Icon [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-11 |
| Requirement Name | Desktop Icon |
| Module | Desk / DocType Desktop Icon |
| Priority | P1 |
| Actor | System Manager, Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/desktop_icon.json` |
| Python Source | `frappe\frappe\desk\doctype\desktop_icon\desktop_icon.py` — 7 class members, 17 module functions; lifecycle hooks pending port: validate, on_trash, on_update, after_rename; whitelisted: add_workspace_to_desktop |
| Description | The system shall maintain Desktop Icon records in the Desk module. Each record shall be named per rule `field:label`. References: `parent_icon` → Desktop Icon; `sidebar` → Workspace Sidebar. Child tables: `roles` (Has Role). Flags: `standard`, `hidden`, `restrict_removal`. Data model: 19 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Desktop Icon, WHEN saved, THEN it is persisted and readable via /api/resource/Desktop Icon |
| System Impact | table `desktop_icon` in service `core` |

### DS-12: Desktop Layout [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-12 |
| Requirement Name | Desktop Layout |
| Module | Desk / DocType Desktop Layout |
| Priority | P1 |
| Actor | System Manager, Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/desktop_layout.json` |
| Python Source | `frappe\frappe\desk\doctype\desktop_layout\desktop_layout.py` — 0 class members, 2 module functions; whitelisted: save_layout, delete_layout |
| Description | The system shall maintain Desktop Layout records in the Desk module. Each record shall be named per rule `field:user`. References: `user` → User. Data model: 2 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Desktop Layout, WHEN saved, THEN it is persisted and readable via /api/resource/Desktop Layout |
| System Impact | table `desktop_layout` in service `core` |

### DS-13: Desktop Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-13 |
| Requirement Name | Desktop Settings |
| Module | Desk / DocType Desktop Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/desktop_settings.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\desktop_settings\desktop_settings.py` — 1 class members, 3 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Desktop Settings records in the Desk module. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Desktop Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Desktop Settings |
| System Impact | table `desktop_settings` in service `core`; controller `services/core/controllers/desktop_settings.js` |

### DS-14: Dock [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-14 |
| Requirement Name | Dock |
| Module | Desk / DocType Dock |
| Priority | P1 |
| Actor | Workspace Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/dock.json` |
| Python Source | `frappe\frappe\desk\doctype\dock\dock.py` — 15 class members, 50 module functions; lifecycle hooks pending port: autoname, validate, on_update, on_trash; whitelisted: mark_as_standard, unmark_as_standard, save_user_dock, save_site_dock, get_user_dock_layer, get_site_dock_layer, save_app_dock, get_app_dock_layer, reset_dock_for_everyone |
| Description | The system shall maintain Dock records in the Desk module. Required fields: `app` (App). References: `user` → User. Child tables: `items` (Dock Item). Flags: `standard`. Data model: 6 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Dock, WHEN required fields (app) are missing, THEN the system blocks save with a validation error |
| System Impact | table `dock` in service `core` |

### DS-15: Document Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-15 |
| Requirement Name | Document Template |
| Module | Desk / DocType Document Template |
| Priority | P1 |
| Actor | Desk User, System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/document_template.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\document_template\document_template.py` — 4 class members, 6 module functions; whitelisted: get_templates |
| Description | The system shall maintain Document Template records in the Desk module. Required fields: `template_name` (Template Name), `reference_doctype` (Reference Document Type), `data` (Data). References: `reference_doctype` → DocType. Flags: `private`, `disabled`. The system shall reject the record with `Template Name is required` when the rule fails. The system shall reject the record with `Document Type is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Document Template, WHEN required fields (template_name, reference_doctype, data) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Document Template violating the rule, WHEN it is saved, THEN the system blocks with "Template Name is required"<br>- GIVEN a Document Template violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required" |
| System Impact | table `document_template` in service `core`; controller `services/core/controllers/document_template.js` |

### DS-16: Event [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-16 |
| Requirement Name | Event |
| Module | Desk / DocType Event |
| Priority | P1 |
| Actor | Desk User, System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/event.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\event\event.py` — 13 class members, 9 module functions; lifecycle hooks pending port: before_save, on_update, on_trash; whitelisted: update_attending_status |
| Description | The system shall maintain Event records in the Desk module. Each record shall be named per rule `EV.#####`. Required fields: `subject` (Subject), `event_type` (Event Type), `starts_on` (Starts on). References: `google_calendar` → Google Calendar; `reference_doctype` → DocType. Child tables: `event_participants` (Event Participants); `links` (Dynamic Link); `notifications` (Event Notifications). Flags: `send_reminder`, `repeat_this_event`, `all_day`, `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`, `sunday`, `sync_with_google_calendar`, `pulled_from_google_calendar`, `add_video_conferencing`. The system shall reject the record with `Starts On is required` when the rule fails. The system shall reject the record with `Ends On cannot be before Starts On` when the rule fails. The system shall reject the record with `Repeat On is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 48 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Event, WHEN required fields (subject, event_type, starts_on) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Event violating the rule, WHEN it is saved, THEN the system blocks with "Starts On is required"<br>- GIVEN a Event violating the rule, WHEN it is saved, THEN the system blocks with "Ends On cannot be before Starts On"<br>- GIVEN a Event violating the rule, WHEN it is saved, THEN the system blocks with "Repeat On is required" |
| System Impact | table `event` in service `core`; controller `services/core/controllers/event.js` |

### DS-17: Form Tour [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-17 |
| Requirement Name | Form Tour |
| Module | Desk / DocType Form Tour |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/form_tour.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\form_tour\form_tour.py` — 5 class members, 3 module functions; lifecycle hooks pending port: before_save, on_update, on_trash; whitelisted: reset_tour, update_user_status |
| Description | The system shall maintain Form Tour records in the Desk module. Each record shall be named per rule `field:title`. Required fields: `steps` (Steps), `title` (Title). References: `reference_doctype` → DocType; `module` → Module Def; `dashboard_name` → Dashboard; `workspace_name` → Workspace; `page_name` → Page; `report_name` → Report. Child tables: `steps` (Form Tour Step). Flags: `save_on_complete`, `is_standard`, `first_document`, `include_name_field`, `ui_tour`, `track_steps`, `new_document_form`. The system shall reject the record with `Reference DocType is required` when the rule fails. The system shall reject the record with `Form Tour needs steps` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 20 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Form Tour, WHEN required fields (steps, title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Form Tour violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType is required"<br>- GIVEN a Form Tour violating the rule, WHEN it is saved, THEN the system blocks with "Form Tour needs steps" |
| System Impact | table `form_tour` in service `core`; controller `services/core/controllers/form_tour.js` |

### DS-18: Global Search Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-18 |
| Requirement Name | Global Search Settings |
| Module | Desk / DocType Global Search Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/global_search_settings.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\global_search_settings\global_search_settings.py` — 2 class members, 9 module functions; whitelisted: reset_global_search_settings_doctypes, get_global_search_field_options, update_global_search_fields |
| Description | The system shall maintain Global Search Settings records in the Desk module. Child tables: `allowed_in_global_search` (Global Search DocType). The system shall reject the record with `Search rows need document_type` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a Global Search Settings violating the rule, WHEN it is saved, THEN the system blocks with "Search rows need document_type" |
| System Impact | table `global_search_settings` in service `core`; controller `services/core/controllers/global_search_settings.js` |

### DS-19: Kanban Board [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-19 |
| Requirement Name | Kanban Board |
| Module | Desk / DocType Kanban Board |
| Priority | P1 |
| Actor | Desk User, System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/kanban_board.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\kanban_board\kanban_board.py` — 19 class members, 33 module functions; lifecycle hooks pending port: on_change, on_update, on_trash, before_rename, before_insert; whitelisted: get_kanban_boards, add_column, archive_restore_column, update_order, update_order_for_single_card, add_card, quick_kanban_board, update_column_order, set_indicator, save_settings |
| Description | The system shall maintain Kanban Board records in the Desk module. Each record shall be named per rule `field:kanban_board_name`. Required fields: `kanban_board_name` (Kanban Board Name), `reference_doctype` (Reference Document Type), `field_name` (Field Name). References: `reference_doctype` → DocType; `module` → Module Def. Child tables: `columns` (Kanban Board Column); `card_fields` (Kanban Board Field); `preview_fields` (Kanban Board Field); `group_by_fields` (Kanban Board Group Field). Flags: `private`, `show_labels`, `use_kanban_v2`, `show_assigned_to`, `show_tags_on_card`. The system shall reject the record with `Reference DocType is required` when the rule fails. The system shall reject the record with `Duplicate column names` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 26 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Kanban Board, WHEN required fields (kanban_board_name, reference_doctype, field_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Kanban Board violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType is required"<br>- GIVEN a Kanban Board violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate column names" |
| System Impact | table `kanban_board` in service `core`; controller `services/core/controllers/kanban_board.js` |

### DS-20: List Filter [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-20 |
| Requirement Name | List Filter |
| Module | Desk / DocType List Filter |
| Priority | P1 |
| Actor | Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/list_filter.json` |
| Python Source | `frappe\frappe\desk\doctype\list_filter\list_filter.py` — 10 class members, 12 module functions; lifecycle hooks pending port: autoname, before_insert, validate, before_save, on_update, on_trash; whitelisted: update_list_filter, delete_list_filter, update_list_layout, delete_list_layout |
| Description | The system shall maintain List Filter records in the Desk module. References: `reference_doctype` → DocType; `for_user` → User; `module` → Module Def. Flags: `is_standard`. Data model: 14 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid List Filter, WHEN saved, THEN it is persisted and readable via /api/resource/List Filter |
| System Impact | table `list_filter` in service `core` |

### DS-21: List View Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-21 |
| Requirement Name | List View Settings |
| Module | Desk / DocType List View Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/list_view_settings.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\list_view_settings\list_view_settings.py` — 0 class members, 4 module functions; whitelisted: save_listview_settings, get_default_listview_fields |
| Description | The system shall maintain List View Settings records in the Desk module. Each record shall be named per rule `Prompt`. Flags: `disable_count`, `disable_auto_refresh`, `disable_comment_count`, `allow_edit`, `disable_automatic_recency_filters`, `disable_scrolling`, `show_tags`. The system shall reject the record with `DocType is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a List View Settings violating the rule, WHEN it is saved, THEN the system blocks with "DocType is required" |
| System Impact | table `list_view_settings` in service `core`; controller `services/core/controllers/list_view_settings.js` |

### DS-22: Module Onboarding [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-22 |
| Requirement Name | Module Onboarding |
| Module | Desk / DocType Module Onboarding |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/module_onboarding.json` |
| Python Source | `frappe\frappe\desk\doctype\module_onboarding\module_onboarding.py` — 9 class members, 5 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Module Onboarding records in the Desk module. Each record shall be named per rule `Prompt`. Required fields: `title` (Title), `module` (Module), `steps` (Steps), `allow_roles` (Allow Roles). References: `module` → Module Def. Child tables: `steps` (Onboarding Step Map). Flags: `is_complete`. Data model: 7 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Module Onboarding, WHEN required fields (title, module, steps) are missing, THEN the system blocks save with a validation error |
| System Impact | table `module_onboarding` in service `core` |

### DS-23: Note [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-23 |
| Requirement Name | Note |
| Module | Desk / DocType Note |
| Priority | P1 |
| Actor | System Manager, Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/note.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\note\note.py` — 4 class members, 6 module functions; lifecycle hooks pending port: before_print; whitelisted: mark_as_seen, reset_notes |
| Description | The system shall maintain Note records in the Desk module. Required fields: `title` (Title). Child tables: `seen_by` (Note Seen By). Flags: `public`, `notify_on_login`, `notify_on_every_login`. The system shall reject the record with `Title is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Note, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Note violating the rule, WHEN it is saved, THEN the system blocks with "Title is required" |
| System Impact | table `note` in service `core`; controller `services/core/controllers/note.js` |

### DS-24: Notification Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-24 |
| Requirement Name | Notification Log |
| Module | Desk / DocType Notification Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/notification_log.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\notification_log\notification_log.py` — 3 class members, 20 module functions; lifecycle hooks pending port: before_insert, after_insert; whitelisted: get_notification_logs, mark_all_as_read, mark_as_read, trigger_indicator_hide |
| Description | The system shall maintain Notification Log records in the Desk module. References: `type` → Notification Type; `document_type` → DocType; `source_doctype` → DocType; `for_user` → User; `from_user` → User. Flags: `read`. Business logic hooks executed on the document pipeline: validate. Data model: 25 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Notification Log, WHEN saved, THEN it is persisted and readable via /api/resource/Notification Log |
| System Impact | table `notification_log` in service `core`; controller `services/core/controllers/notification_log.js` |

### DS-25: Notification Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-25 |
| Requirement Name | Notification Settings |
| Module | Desk / DocType Notification Settings |
| Priority | P2 |
| Actor | All |
| Source | ERPNext Desk module — doctype spec `core/doctypes/notification_settings.json` |
| Python Source | `frappe\frappe\desk\doctype\notification_settings\notification_settings.py` — 1 class members, 12 module functions; lifecycle hooks pending port: on_update; whitelisted: get_emailable_notification_types, get_subscribed_documents, set_seen_value |
| Description | The system shall maintain Notification Settings records in the Desk module. Each record shall be named per rule `Prompt`. Flags: `enabled`, `enable_email_notifications`, `enable_email_mention`, `enable_email_assignment`, `enable_email_share`, `seen`, `enable_email_event_reminders`, `enable_email_threads_on_assigned_document`. Data model: 12 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Notification Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Notification Settings |
| System Impact | table `notification_settings` in service `core` |

### DS-26: Notification Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-26 |
| Requirement Name | Notification Type |
| Module | Desk / DocType Notification Type |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/notification_type.json` |
| Python Source | `frappe\frappe\desk\doctype\notification_type\notification_type.py` — 1 class members, 4 module functions; lifecycle hooks pending port: on_trash; whitelisted: enable_email_for_all_users |
| Description | The system shall maintain Notification Type records in the Desk module. Each record shall be named per rule `field:type_name`. Required fields: `type_name` (Type Name). Flags: `enabled`. Data model: 2 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Notification Type, WHEN required fields (type_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `notification_type` in service `core` |

### DS-27: Number Card [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-27 |
| Requirement Name | Number Card |
| Module | Desk / DocType Number Card |
| Priority | P1 |
| Actor | System Manager, Dashboard Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/number_card.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\number_card\number_card.py` — 3 class members, 9 module functions; lifecycle hooks pending port: autoname, on_update; whitelisted: get_result, get_percentage_difference, create_number_card, create_report_number_card, add_card_to_dashboard |
| Description | The system shall maintain Number Card records in the Desk module. Required fields: `label` (Label). References: `document_type` → DocType; `module` → Module Def; `report_name` → Report; `parent_document_type` → DocType; `currency` → Currency. Flags: `is_public`, `show_percentage_stats`, `is_standard`, `show_full_number`. The system shall reject the record with `Label is required` when the rule fails. The system shall reject the record with `aggregate_function_based_on is required for non-Count functions` when the rule fails. The system shall reject the record with `Document Type is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 29 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Number Card, WHEN required fields (label) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Number Card violating the rule, WHEN it is saved, THEN the system blocks with "Label is required"<br>- GIVEN a Number Card violating the rule, WHEN it is saved, THEN the system blocks with "aggregate_function_based_on is required for non-Count functions"<br>- GIVEN a Number Card violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required" |
| System Impact | table `number_card` in service `core`; controller `services/core/controllers/number_card.js` |

### DS-28: Onboarding Step [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-28 |
| Requirement Name | Onboarding Step |
| Module | Desk / DocType Onboarding Step |
| Priority | P1 |
| Actor | Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/onboarding_step.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\onboarding_step\onboarding_step.py` — 7 class members, 3 module functions; whitelisted: get_onboarding_steps |
| Description | The system shall maintain Onboarding Step records in the Desk module. Each record shall be named per rule `prompt`. Required fields: `title` (Title), `action` (Action). References: `reference_document` → DocType; `reference_report` → Report; `form_tour` → Form Tour; `module_onboarding` → Module Onboarding. Flags: `is_complete`, `is_skipped`, `is_single`, `validate_action`, `show_full_form`, `show_form_tour`. The system shall reject the record with `Title is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 30 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Onboarding Step, WHEN required fields (title, action) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Onboarding Step violating the rule, WHEN it is saved, THEN the system blocks with "Title is required" |
| System Impact | table `onboarding_step` in service `core`; controller `services/core/controllers/onboarding_step.js` |

### DS-29: Route History [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-29 |
| Requirement Name | Route History |
| Module | Desk / DocType Route History |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/route_history.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\route_history\route_history.py` — 1 class members, 3 module functions; whitelisted: deferred_insert, frequently_visited_links |
| Description | The system shall maintain Route History records in the Desk module. References: `user` → User. The system shall reject the record with `route is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a Route History violating the rule, WHEN it is saved, THEN the system blocks with "route is required" |
| System Impact | table `route_history` in service `core`; controller `services/core/controllers/route_history.js` |

### DS-30: Sidebar [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-30 |
| Requirement Name | Sidebar |
| Module | Desk / DocType Sidebar |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/sidebar.json` |
| Python Source | `frappe\frappe\desk\doctype\sidebar\sidebar.py` — 36 class members, 59 module functions; lifecycle hooks pending port: before_naming, before_validate, validate, before_save, after_rename, on_trash, on_update; whitelisted: mark_as_standard, unmark_as_standard, get_app_sidebar_layer, save_app_sidebar, reset_app_sidebar |
| Description | The system shall maintain Sidebar records in the Desk module. Each record shall be named per rule `field:title`. Required fields: `title` (Title). References: `module` → Module Def. Child tables: `items` (Sidebar Item). Flags: `standard`, `not_a_desk_shell`. Data model: 14 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Sidebar, WHEN required fields (title) are missing, THEN the system blocks save with a validation error |
| System Impact | table `sidebar` in service `core` |

### DS-31: Sidebar Item Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-31 |
| Requirement Name | Sidebar Item Type |
| Module | Desk / DocType Sidebar Item Type |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/sidebar_item_type.json` |
| Python Source | `frappe\frappe\desk\doctype\sidebar_item_type\sidebar_item_type.py` — 6 class members, 6 module functions; lifecycle hooks pending port: validate, on_update |
| Description | The system shall maintain Sidebar Item Type records in the Desk module. Each record shall be named per rule `field:type_name`. Required fields: `type_name` (Type Name), `module` (Module), `permission_rule` (Permission Rule). References: `module` → Module Def; `target_doctype` → DocType. Flags: `addable`. Data model: 6 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Sidebar Item Type, WHEN required fields (type_name, module, permission_rule) are missing, THEN the system blocks save with a validation error |
| System Impact | table `sidebar_item_type` in service `core` |

### DS-32: System Console [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-32 |
| Requirement Name | System Console |
| Module | Desk / DocType System Console |
| Priority | P2 |
| Actor | Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/system_console.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\system_console\system_console.py` — 1 class members, 3 module functions; whitelisted: execute_code, show_processlist |
| Description | The system shall maintain System Console records in the Desk module. Flags: `commit`, `show_processlist`. The system shall reject the record with `Console is empty` when the rule fails. The system shall reject the record with `Disallowed construct in console` when the rule fails. Whitelisted methods exposed: execute (POST /api/method/core.<method>). Data model: 9 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a System Console violating the rule, WHEN it is saved, THEN the system blocks with "Console is empty"<br>- GIVEN a System Console violating the rule, WHEN it is saved, THEN the system blocks with "Disallowed construct in console" |
| System Impact | table `system_console` in service `core`; controller `services/core/controllers/system_console.js` |

### DS-33: System Health Report [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-33 |
| Requirement Name | System Health Report |
| Module | Desk / DocType System Health Report |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/system_health_report.json` |
| Python Source | `frappe\frappe\desk\doctype\system_health_report\system_health_report.py` — 16 class members, 6 module functions |
| Description | The system shall maintain System Health Report records in the Desk module. References: `oldest_unscheduled_job` → Scheduled Job Type. Child tables: `background_workers` (System Health Report Workers); `queue_status` (System Health Report Queue); `top_errors` (System Health Report Errors); `top_db_tables` (System Health Report Tables); `failing_scheduled_jobs` (System Health Report Failing Jobs). Data model: 63 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid System Health Report, WHEN saved, THEN it is persisted and readable via /api/resource/System Health Report |
| System Impact | table `system_health_report` in service `core` |

### DS-34: Tag [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-34 |
| Requirement Name | Tag |
| Module | Desk / DocType Tag |
| Priority | P1 |
| Actor | System Manager, All |
| Source | ERPNext Desk module — doctype spec `core/doctypes/tag.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\tag\tag.py` — 10 class members, 17 module functions; lifecycle hooks pending port: validate; whitelisted: add_tag, add_tags, remove_tag, get_tagged_docs, get_tags, get_tags_for_app, get_tag_colors, update_document_tags, get_documents_for_tag, get_tags_list_for_awesomebar |
| Description | The system shall maintain Tag records in the Desk module. Each record shall be named per rule `Prompt`. Child tables: `apps` (Tag App). Business logic hooks executed on the document pipeline: autoname. Data model: 3 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Tag, WHEN saved, THEN it is persisted and readable via /api/resource/Tag |
| System Impact | table `tag` in service `core`; controller `services/core/controllers/tag.js` |

### DS-35: Tag Link [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-35 |
| Requirement Name | Tag Link |
| Module | Desk / DocType Tag Link |
| Priority | P1 |
| Actor | System Manager, All |
| Source | ERPNext Desk module — doctype spec `core/doctypes/tag_link.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\tag_link\tag_link.py` — 2 class members, 3 module functions |
| Description | The system shall maintain Tag Link records in the Desk module. References: `tag` → Tag; `document_type` → DocType. The system shall reject the record with `document_type + document_name required` when the rule fails. The system shall reject the record with `tag is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a Tag Link violating the rule, WHEN it is saved, THEN the system blocks with "document_type + document_name required"<br>- GIVEN a Tag Link violating the rule, WHEN it is saved, THEN the system blocks with "tag is required" |
| System Impact | table `tag_link` in service `core`; controller `services/core/controllers/tag_link.js` |

### DS-36: ToDo [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-36 |
| Requirement Name | ToDo |
| Module | Desk / DocType ToDo |
| Priority | P1 |
| Actor | All, System Manager |
| Source | ERPNext Desk module — doctype spec `core/doctypes/todo.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\todo\todo.py` — 7 class members, 4 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: new_todo |
| Description | The system shall maintain ToDo records in the Desk module. Required fields: `description` (Description). References: `reference_type` → DocType; `role` → Role; `assigned_by` → User; `assignment_rule` → Assignment Rule; `allocated_to` → User. The system shall reject the record with `Description is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 18 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new ToDo, WHEN required fields (description) are missing, THEN the system blocks save with a validation error<br>- GIVEN a ToDo violating the rule, WHEN it is saved, THEN the system blocks with "Description is required" |
| System Impact | table `todo` in service `core`; controller `services/core/controllers/todo.js` |

### DS-37: Workspace [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-37 |
| Requirement Name | Workspace |
| Module | Desk / DocType Workspace |
| Priority | P1 |
| Actor | Workspace Manager, Desk User |
| Source | ERPNext Desk module — doctype spec `core/doctypes/workspace.json` + ported controller |
| Python Source | `frappe\frappe\desk\doctype\workspace\workspace.py` — 24 class members, 34 module functions; lifecycle hooks pending port: before_validate, before_rename, after_insert, on_update, on_trash; whitelisted: new_page, save_page, update_page, get_manageable_workspaces, get_workspace_settings, update_workspace_settings, delete_page, get_assignable_modules, set_workspace_module |
| Description | The system shall maintain Workspace records in the Desk module. Each record shall be named per rule `field:label`. Required fields: `label` (Name), `module` (Module), `title` (Title), `type` (Type). References: `restrict_to_domain` → Domain; `module` → Module Def; `parent_page` → Workspace; `module_onboarding` → Module Onboarding. Child tables: `charts` (Workspace Chart); `shortcuts` (Workspace Shortcut); `links` (Workspace Link); `roles` (Has Role); `quick_lists` (Workspace Quick List); `number_cards` (Workspace Number Card); `custom_blocks` (Workspace Custom Block). Flags: `hide_custom`, `public`, `is_hidden`, `standard`. The system shall reject the record with `Label is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 34 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a new Workspace, WHEN required fields (label, module, title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Workspace violating the rule, WHEN it is saved, THEN the system blocks with "Label is required" |
| System Impact | table `workspace` in service `core`; controller `services/core/controllers/workspace.js` |

### DS-38: Workspace Sidebar [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | DS-38 |
| Requirement Name | Workspace Sidebar |
| Module | Desk / DocType Workspace Sidebar |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Desk module — doctype spec `core/doctypes/workspace_sidebar.json` |
| Python Source | `frappe\frappe\desk\doctype\workspace_sidebar\workspace_sidebar.py` — 2 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Workspace Sidebar records in the Desk module. Each record shall be named per rule `field:title`. References: `for_user` → User; `module_onboarding` → Module Onboarding. Child tables: `items` (Workspace Sidebar Item). Flags: `standard`. Data model: 10 spec fields — see Data Model §Desk. |
| Acceptance Criteria | - GIVEN a valid Workspace Sidebar, WHEN saved, THEN it is persisted and readable via /api/resource/Workspace Sidebar |
| System Impact | table `workspace_sidebar` in service `core` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Dashboard Chart Field** (`dashboard_chart_field`) — child rows
- **Dashboard Chart Link** (`dashboard_chart_link`) — child rows
- **Dock Item** (`dock_item`) — One entry on the dock. `link_type` says what kind of thing it opens, and each kind answers the two questions a click asks -- which page comes up and which shell comes up beside it -- in its own way. A `Sidebar` row *is* the shell: it selects that sidebar and opens its landing route. A `Workspace` row opens a page and derives its shell from the module that owns it. A `URL` row leaves the desk and has no shell at all. Every row also carries its own `icon` and `title`, so the rail reads the way its author wrote it -- blank at an upper layer means inherit. What a row points at *is* its identity, and none of it is stored: re-labelling cannot detach a row from itself, and re-pointing is not an edit but a different row. The same rows at all three layers -- the app's own dock, the site's arrangement and one person's -- told apart by the parent `Dock`, never by the row.
- **Event Notifications** (`event_notifications`) — child rows
- **Event Participants** (`event_participants`) — child rows
- **Form Tour Step** (`form_tour_step`) — child rows
- **Global Search DocType** (`global_search_doctype`) — child rows
- **Kanban Board Column** (`kanban_board_column`) — child rows
- **Kanban Board Field** (`kanban_board_field`) — child rows
- **Kanban Board Group Field** (`kanban_board_group_field`) — child rows
- **Note Seen By** (`note_seen_by`) — child rows
- **Notification Subscribed Document** (`notification_subscribed_document`) — child rows
- **Notification Type Preference** (`notification_type_preference`) — child rows
- **Number Card Link** (`number_card_link`) — child rows
- **Onboarding Permission** (`onboarding_permission`) — child rows
- **Onboarding Step Map** (`onboarding_step_map`) — child rows
- **Sidebar Allowed Item Type** (`sidebar_allowed_item_type`) — child rows
- **Sidebar Item** (`sidebar_item`) — child rows
- **System Health Report Errors** (`system_health_report_errors`) — child rows
- **System Health Report Failing Jobs** (`system_health_report_failing_jobs`) — child rows
- **System Health Report Queue** (`system_health_report_queue`) — child rows
- **System Health Report Tables** (`system_health_report_tables`) — child rows
- **System Health Report Workers** (`system_health_report_workers`) — child rows
- **Tag App** (`tag_app`) — child rows
- **Workspace Chart** (`workspace_chart`) — child rows
- **Workspace Custom Block** (`workspace_custom_block`) — child rows
- **Workspace Link** (`workspace_link`) — child rows
- **Workspace Number Card** (`workspace_number_card`) — child rows
- **Workspace Quick List** (`workspace_quick_list`) — child rows
- **Workspace Shortcut** (`workspace_shortcut`) — child rows
- **Workspace Sidebar Item** (`workspace_sidebar_item`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (3):

- Email Activity
- Login
- Login Activity

**Number Card** (5):

- Failed Login Attempts
- Published Web Forms
- Published Web Pages
- Total Website Users
- Users

**Page** (7):

- Download Backups
- Desktop
- Notifications
- Profile
- Search
- Setup Wizard
- Restore Workspace Edits

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| ToDo | Script Report | ToDo | .py script | System Manager | not ported |

**Sidebar Item Type** (9):

- Dashboard
- DocType
- Page
- Report
- Section
- Spacer
- URL
- View
- Workspace

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `desk/calendar.py` | 3 | update_event, get_events |
| `desk/desk_page.py` | 2 | — |
| `desk/desktop.py` | 15 | update_onboarding_step, get_installed_apps |
| `desk/doc_preview.py` | 1 | get_preview |
| `desk/gantt.py` | 30 | update_task, save_dates, undo_moves, get_titles, get_date_changes, get_calendar |
| `desk/layers.py` | 16 | — |
| `desk/like.py` | 4 | toggle_like |
| `desk/link_preview.py` | 1 | — |
| `desk/link_title.py` | 6 | — |
| `desk/listview.py` | 6 | get_list_settings, set_list_settings, get_assignee_groups, get_group_by_count |
| `desk/notifications.py` | 24 | get_notification_info |
| `desk/query_report.py` | 33 | export_query, save_report |
| `desk/reportview.py` | 55 | save_report, delete_report, delete_items |
| `desk/search.py` | 23 | search_widget, get_names_for_mentions, awesomebar_search, get_link_title |
| `desk/test_gantt.py` | 5 | — |
| `desk/treeview.py` | 5 | get_all_nodes, get_children, add_node |
| `desk/utils.py` | 10 | — |
