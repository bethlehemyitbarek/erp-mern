# SECTION 30: DESK — Data Model

> ERPNext-MERN · 69 tables (38 standalone + 31 child)

30.1 bulk_update

Description: Bulk Update — Desk module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\bulk_update\bulk_update.py` (+ test file)
- class members (1): bulk_update [method (not ported)]
- whitelisted server methods (1): submit_cancel_or_update_docs
- module functions (1): _bulk_action

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bulk-update · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype |
| field | VARCHAR(140) NOT NULL | Field |
| update_value | TEXT NOT NULL | Update Value |
| condition | TEXT | SQL Conditions. Example: {"status" : "open", "priority" : "medium"} {bold=1} |
| limit | INT | Max 500 records at a time; default 500 {bold=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bulk_update_name (name)
- INDEX ix_bulk_update_document_type (name, document_type)

---

30.2 calendar_view

Description: Calendar View — Desk module document. Served by the `core` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\calendar_view\calendar_view.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=Prompt · `editable_grid`=1 · `icon`=calendar-days · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| subject_field | VARCHAR(140) NOT NULL | Subject Field |
| start_date_field | VARCHAR(140) NOT NULL | Start Date Field |
| end_date_field | VARCHAR(140) NOT NULL | End Date Field |
| all_day | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_calendar_view_name (name)
- INDEX ix_calendar_view_reference_doctype (name, reference_doctype)

---

30.3 console_log

Description: Console Log — Desk module document. Served by the `core` microservice. Naming: format:Log on {timestamp}.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\console_log\console_log.py` (+ test file)
- class members (1): after_delete [method (not ported)]

Doc meta: `actions`=[] · `autoname`=format:Log on {timestamp} · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| script | TEXT | Script {read_only=1} |
| type | VARCHAR(140) | Type {read_only=1} |
| committed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_console_log_name (name)

---

30.4 custom_html_block

Description: Custom HTML Block — Desk module document. Served by the `core` microservice. Naming: prompt.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\custom_html_block\custom_html_block.py` (+ test file)
- class members (2): validate [pending], validate_private [method (not ported)]
- whitelisted server methods (1): get_custom_blocks_for_user

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=prompt · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | email | export | print | read | report | share | create | delete | if_owner | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |
| Workspace Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| html | TEXT | html |
| script | TEXT | script |
| style | TEXT | style |
| roles | Table | Child rows → `has_role` |
| private | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.private \|\| doc.__unsaved; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| html_section | Section Break | HTML |
| preview_section | Section Break | Preview |
| preview | HTML |  |
| javascript_section | Section Break | Javascript |
| css_section | Section Break | CSS |
| js_message | HTML | JS Message |
| roles_section | Section Break | Roles |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_html_block_name (name)

---

30.5 custom_sidebar

Description: Custom Sidebar — Sidebar intent for a module, at either of the two layers a site has. `user` is what tells them apart: blank is the site layer, curated by a Workspace Manager and applying to everyone; a user's name is that person's own arrangement, which is applied on top and wins. The `Custom *` prefix elsewhere in this repo means site-owned override of app-shipped content, and this doctype knowingly overloads it: with the layers structurally identical there is nothing to gain from a second doctype, and `user` makes the layer unambiguous at a glance. Do not "fix" this by splitting it.. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\custom_sidebar\custom_sidebar.py` (+ test file)
- class members (16): before_validate [pending], validate [pending], check_site_layer_stays [method (not ported)], validate_target [method (not ported)], validate_item_routes [method (not ported)], validate_unique [method (not ported)], drop_private_workspaces [method (not ported)], anchor_the_items [method (not ported)], fixed_keys_named_by [method (not ported)], fixed_keys [method (not ported)], validate_one_row_per_item [method (not ported)], validate_added_item_types [method (not ported)], _validate_links [method (not ported)], on_update [pending], on_trash [pending], clear_customization_cache [method (not ported)]
- whitelisted server methods (8): get_sidebar_layer, get_user_sidebar_layer, get_site_sidebar_layer, save_sidebar_customization, save_site_sidebar, reset_user_sidebar, reset_site_sidebar, reset_to_standard
- module functions (42): kept_key, get_customization, get_layers, check_module, resolve_arrangement, merge_layers, merged_arrangement, merged_for_viewer, without_hidden, layer_arrangement, arrangement_of, resolved_for, unstored_private_items, layer_state, get_resolved_sidebar_items, without_hidden_sections, layer_user, module_payload, save_layer, save_sidebar_layer, write_layer, reduced_layer, refuse_duplicate_items, sent_rows, reset_layer, add_user_sidebar_item, append_once, release_sidebar_layers, layers_holding, forget_layers, remove_workspace_rows, drop_layers_saying_nothing, hides_a_module_layer, relabel_workspace_rows, add_site_sidebar_item, _save_customization, layers_below, base_items, on_doctype_update, has_permission, site_address, get_permission_query_conditions

Doc meta: `actions`=[] · `autoname`=hash · `description`=Sidebar intent for a module, at either of the two layers a site has. `user` is what tells them apart: blank is the site layer, curated by a Workspace Manager and applying to everyone; a user's name is that person's own arrangement, which is applied on top and wins. The `Custom *` prefix elsewhere in this repo means site-owned override of app-shipped content, and this doctype knowingly overloads it: with the layers structurally identical there is nothing to gain from a second doctype, and `user` makes the layer unambiguous at a glance. Do not "fix" this by splitting it. · `documentation`=https://docs.frappe.io/framework/user/en/desk/workspace · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 |  |  | 1 | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sidebar | VARCHAR(140) | FK → sidebar; The sidebar this layer changes. Blank on layers stored before layers were keyed by sidebar: those apply to every sidebar of their module that has no layer of its own. {in_standard_filter=1} |
| module | VARCHAR(140) | FK → module_def; Which module's sidebar this layer arranges, for a layer stored before layers were keyed by sidebar. Set from the sidebar on a layer that has one. {in_standard_filter=1} |
| user | VARCHAR(140) | FK → user; Blank means the site layer, which applies to everyone and is overridden by each user's own arrangement. {in_standard_filter=1} |
| label | VARCHAR(140) | Overrides the dock label for this module. |
| sidebar_items | Table | Child rows → `sidebar_item` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_head | Column Break |  |
| header_icon | Icon | Header Icon |
| items_section | Section Break | Sidebar Items |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_sidebar_name (name)
- INDEX ix_custom_sidebar_sidebar (name, sidebar)
- INDEX ix_custom_sidebar_module (name, module)
- INDEX ix_custom_sidebar_user (name, user)

---

30.6 custom_workspace

Description: Custom Workspace — A site's overrides on a standard (app-shipped) workspace. Site-owned and standard-only: there is no user layer, deliberately -- a private workspace is already yours to edit directly, and a public one is the site's. The merge is split on purpose. Roles, icon, visibility and sequence are a true diff, so an app's later changes to them keep flowing through. Content is a snapshot, so customizing the layout freezes it against app updates: workspace content is nested editor blocks where headings, paragraphs and spacers carry no key at all, and a delta cannot be written against unkeyed prose. Do not "fix" this into one or the other; `reset_workspace_customization` is the escape hatch.. Served by the `core` microservice. Naming: field:workspace.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\custom_workspace\custom_workspace.py` (+ test file)
- class members (5): before_validate [pending], validate [pending], on_update [pending], on_trash [pending], clear_cache [method (not ported)]
- whitelisted server methods (1): reset_workspace_customization
- module functions (13): get_customized_workspace_names, get_customization, effective_roles, apply_customization, _apply_roles, _apply_properties, _apply_content, _append_widgets, upsert_content_customization, _prune_widgets, upsert_property_customization, upsert_settings_customization, _get_or_new

Doc meta: `actions`=[] · `autoname`=field:workspace · `description`=A site's overrides on a standard (app-shipped) workspace. Site-owned and standard-only: there is no user layer, deliberately -- a private workspace is already yours to edit directly, and a public one is the site's. The merge is split on purpose. Roles, icon, visibility and sequence are a true diff, so an app's later changes to them keep flowing through. Content is a snapshot, so customizing the layout freezes it against app updates: workspace content is nested editor blocks where headings, paragraphs and spacers carry no key at all, and a delta cannot be written against unkeyed prose. Do not "fix" this into one or the other; `reset_workspace_customization` is the escape hatch. · `documentation`=https://docs.frappe.io/framework/user/en/desk/workspace · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workspace | VARCHAR(140) NOT NULL | FK → workspace; unique |
| visibility | VARCHAR(140) | one of: Inherit, Visible, Hidden; Override whether the standard workspace is shown. "Inherit" keeps the app-shipped value.; default Inherit |
| added_roles | Table | Child rows → `has_role` |
| removed_roles | Table | Child rows → `has_role` |
| icon | VARCHAR(140) | Leave blank to inherit the app-shipped icon. |
| indicator_color | VARCHAR(140) | one of: , green, cyan, blue, orange, yellow, gray, grey, red, pink, darkgrey, purple, light-blue; Leave blank to inherit the app-shipped color. |
| override_sequence | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| sequence_id | DECIMAL(18,6) | Sidebar Position {depends_on=override_sequence} |
| content | TEXT | The site's editor.js block layout for this workspace, shown verbatim. Once set, the app's later changes to this workspace's layout stop reaching the site; roles, icon and visibility keep updating. Managed by the workspace editor. |
| widgets | TEXT | Item definitions (shortcuts / charts / cards ...) backing blocks the site added, so they can be rendered. Managed by the workspace editor. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| visibility_section | Section Break | Visibility |
| roles_column_break | Column Break |  |
| appearance_section | Section Break | Appearance |
| appearance_column_break | Column Break |  |
| content_section | Section Break | Content |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_workspace_name (name)
- INDEX ix_custom_workspace_workspace (name, workspace)
- UNIQUE INDEX uq_custom_workspace_workspace (workspace)

---

30.7 dashboard

Description: Dashboard — Desk module document. Served by the `core` microservice. Naming: field:dashboard_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dashboard\dashboard.py` (+ test file)
- class members (5): clear_cache [method (not ported)], on_update [pending], validate [ported], validate_custom_options [method (not ported)], get_html [method (not ported)]
- whitelisted server methods (2): get_permitted_charts, get_permitted_cards
- module functions (4): get_permission_query_conditions, get_non_standard_charts_in_dashboard, get_non_standard_cards_in_dashboard, get_non_standard_warning_message

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:dashboard_name · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/dashboard · `editable_grid`=1 · `icon`=layout-dashboard · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=dashboard_name · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| dashboard_name | VARCHAR(140) NOT NULL | unique |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| charts | Table | Child rows → `dashboard_chart_link` |
| chart_options | TEXT | Set Default Options for all charts on this Dashboard (Ex: "colors": ["#d1d8dd", "#ff5858"]) |
| cards | Table | Child rows → `number_card_link` |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only_depends_on=eval: !frappe.boot.developer_mode} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.is_standard; mandatory_depends_on=eval: doc.is_standard} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dashboard_name (name)
- UNIQUE INDEX uq_dashboard_dashboard_name (dashboard_name)
- INDEX ix_dashboard_module (name, module)

---

30.8 dashboard_chart

Description: Dashboard Chart — Desk module document. Served by the `core` microservice. Naming: field:chart_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dashboard_chart\dashboard_chart.py` (+ test file)
- class members (6): on_update [pending], validate [ported], check_required_field [method (not ported)], check_field_type [method (not ported)], check_document_type [method (not ported)], validate_custom_options [method (not ported)]
- whitelisted server methods (4): create_dashboard_chart, create_report_chart, add_chart_to_dashboard, get_parent_doctypes
- module functions (9): get_permission_query_conditions, has_permission, get, get_chart_config, get_heatmap_chart_config, get_group_by_chart_config, get_aggregate_function, get_result, get_charts_for_user

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:chart_name · `editable_grid`=1 · `icon`=chart-area · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| chart_name | VARCHAR(140) NOT NULL | unique |
| chart_type | VARCHAR(140) | one of: Count, Sum, Average, Group By, Custom, Report {set_only_once=1} |
| source | VARCHAR(140) | FK → dashboard_chart_source {depends_on=eval:doc.chart_type === 'Custom'} |
| document_type | VARCHAR(140) | FK → doctype {depends_on=eval: doc.chart_type !== 'Custom' && doc.chart_type !== 'Report'; mandatory_depends_on=eval: doc.chart_type !== 'Custom' && doc.chart_type !== 'Report'; set_only_once=1} |
| based_on | VARCHAR(140) | Time Series Based On {depends_on=eval: ['Count', 'Sum', 'Average'].includes(doc.chart_type); mandatory_depends_on=eval: ['Count', 'Sum', 'Average'].includes(doc.chart_type)} |
| value_based_on | VARCHAR(140) | Value Based On {depends_on=eval: ['Sum', 'Average'].includes(doc.chart_type) ; mandatory_depends_on=eval: ['Sum', 'Average'].includes(doc.chart_type)} |
| timespan | VARCHAR(140) | one of: Last Year, Last Quarter, Last Month, Last Week, Select Date Range {depends_on=eval: doc.timeseries && doc.type !== 'Heatmap'} |
| time_interval | VARCHAR(140) | one of: Yearly, Quarterly, Monthly, Weekly, Daily {depends_on=eval: doc.timeseries && doc.type !== 'Heatmap'} |
| timeseries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: !['Group By', 'Report'].includes(doc.chart_type) } |
| filters_json | TEXT NOT NULL | Filters JSON |
| type | VARCHAR(140) | one of: Line, Bar, Percentage, Pie, Donut, Heatmap; default Line |
| color | VARCHAR(20) | Color {depends_on=eval: doc.chart_type !== 'Report' && doc.type !== 'Heatmap'} |
| last_synced_on | DATETIME(6) | Last Synced On {read_only=1} |
| group_by_based_on | VARCHAR(140) | Group By Based On {depends_on=eval:doc.chart_type === 'Group By'; mandatory_depends_on=eval:doc.chart_type === 'Group By'} |
| group_by_type | VARCHAR(140) | one of: Count, Sum, Average; default Count {depends_on=eval:doc.chart_type === 'Group By'} |
| aggregate_function_based_on | VARCHAR(140) | Aggregate Function Based On {depends_on=eval: ['Sum', 'Average'].includes(doc.group_by_type); mandatory_depends_on=eval: doc.chart_type === 'Group By' && ['Sum', 'Average'].includes(doc.group_by_type)} |
| number_of_groups | INT | Number of Groups {depends_on=eval:doc.chart_type === 'Group By'} |
| from_date | DATE | From Date {depends_on=eval:doc.timespan === 'Select Date Range'} |
| to_date | DATE | To Date {depends_on=eval:doc.timespan === 'Select Date Range'} |
| x_field | VARCHAR(140) | X Field {depends_on=eval:doc.chart_type == 'Report' && doc.report_name && !doc.use_report_chart; mandatory_depends_on=eval: doc.report_name && !doc.use_report_chart} |
| report_name | VARCHAR(140) | FK → report {depends_on=eval:doc.chart_type === 'Report'; mandatory_depends_on=eval:doc.chart_type === 'Report'; set_only_once=1} |
| y_axis | Table | Child rows → `dashboard_chart_field` {depends_on=eval:doc.chart_type == 'Report' && doc.report_name && !doc.use_report_chart; mandatory_depends_on=eval:doc.report_name && !doc.use_report_chart} |
| custom_options | TEXT | Ex: "colors": ["#d1d8dd", "#ff5858"] |
| is_public | TINYINT(1) NOT NULL DEFAULT 0 | This chart will be available to all Users if this is set; default 0 |
| heatmap_year | VARCHAR(140) | Year {depends_on=eval: doc.type == 'Heatmap'} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only_depends_on=eval: !frappe.boot.developer_mode} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.is_standard; mandatory_depends_on=eval: doc.is_standard} |
| dynamic_filters_json | TEXT | Dynamic Filters JSON |
| use_report_chart | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.report_name} |
| parent_document_type | VARCHAR(140) | FK → doctype; The document type selected is a child table, so the parent document type is required. {depends_on=eval: doc.chart_type !== 'Custom' && doc.chart_type !== 'Report'} |
| roles | Table | Child rows → `has_role` |
| currency | VARCHAR(140) | FK → currency |
| show_values_over_chart | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.type == "Bar" \|\| doc.type == "Line"} |
| empty_state_message | TEXT | Empty State Message |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| filters_section | Section Break | Filters |
| chart_options_section | Section Break | Chart Options |
| column_break_2 | Column Break |  |
| section_break_10 | Section Break |  |
| dynamic_filters_section | Section Break | Dynamic Filters |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dashboard_chart_name (name)
- UNIQUE INDEX uq_dashboard_chart_chart_name (chart_name)
- INDEX ix_dashboard_chart_source (name, source)
- INDEX ix_dashboard_chart_document_type (name, document_type)
- INDEX ix_dashboard_chart_report_name (name, report_name)
- INDEX ix_dashboard_chart_module (name, module)
- INDEX ix_dashboard_chart_parent_document_type (name, parent_document_type)
- INDEX ix_dashboard_chart_currency (name, currency)

---

30.9 dashboard_chart_source

Description: Dashboard Chart Source — Desk module document. Served by the `core` microservice. Naming: field:source_name.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dashboard_chart_source\dashboard_chart_source.py` (+ test file)
- class members (5): on_update [pending], on_trash [pending], read_config [method (not ported)], delete_folder [method (not ported)], get_folder_path [method (not ported)]
- whitelisted server methods (1): get_config

Doc meta: `actions`=[] · `autoname`=field:source_name · `editable_grid`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | email | export | print | read | report | share | create | delete | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Dashboard Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| source_name | VARCHAR(140) NOT NULL | unique |
| module | VARCHAR(140) NOT NULL | FK → module_def |
| timeseries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dashboard_chart_source_name (name)
- UNIQUE INDEX uq_dashboard_chart_source_source_name (source_name)
- INDEX ix_dashboard_chart_source_module (name, module)

---

30.10 dashboard_settings

Description: Dashboard Settings — Desk module document. Served by the `core` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dashboard_settings\dashboard_settings.py` (+ test file)
- whitelisted server methods (2): create_dashboard_settings, save_chart_config
- module functions (2): get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `autoname`=Prompt · `editable_grid`=1 · `in_create`=1 · `links`=[] · `naming_rule`=Set by user · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) | FK → user {read_only=1} |
| chart_config | TEXT | Chart Configuration {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dashboard_settings_name (name)
- INDEX ix_dashboard_settings_user (name, user)

---

30.11 desktop_icon

Description: Desktop Icon — Desk module document. Served by the `core` microservice. Naming: field:label.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\desktop_icon\desktop_icon.py` (+ test file)
- class members (7): validate [pending], on_trash [pending], check_for_restrict_removal [method (not ported)], on_update [pending], after_rename [pending], export_desktop_icon [method (not ported)], delete_desktop_icon_file [method (not ported)]
- whitelisted server methods (1): add_workspace_to_desktop
- module functions (16): delete_desktop_icon_file, get_workspace_names, is_icon_permitted, _has_app_permission, get_roles_by_icon, get_linked_workspace_modules, is_shared_icon, get_private_workspaces, get_desktop_icons, clear_desktop_icons_cache, clear_every_users_desktop_icons, create_desktop_icons_from_workspace, create_desktop_icons_from_installed_apps, create_desktop_icons, import_desktop_icon_fixtures, create_user_icons

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:label · `deprecated`=1 · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=label · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | unique {allow_in_quick_entry=1; translatable=1} |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| link | TEXT | Link {allow_in_quick_entry=1; depends_on=eval: doc.link_type == "External"; max_height=100px} |
| idx | INT | Idx |
| logo_url | VARCHAR(140) | Logo URL |
| icon_type | VARCHAR(140) | one of: Link, Folder, App {allow_in_quick_entry=1} |
| app | VARCHAR(140) | App {depends_on=eval: doc.standard == 1} |
| link_to | VARCHAR(140) | FK via link_type {allow_in_quick_entry=1; depends_on=eval: doc.link_type != "External"} |
| parent_icon | VARCHAR(140) | FK → desktop_icon |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| link_type | VARCHAR(140) | one of: Workspace Sidebar, External {allow_in_quick_entry=1; in_standard_filter=1} |
| roles | Table | Child rows → `has_role` |
| sidebar | VARCHAR(140) | FK → workspace_sidebar |
| icon_image | VARCHAR(500) | Icon Image {allow_in_quick_entry=1} |
| restrict_removal | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| bg_color | VARCHAR(140) | one of: gray, blue |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| icon | Icon | Icon |
| roles_tab | Tab Break | Roles |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_desktop_icon_name (name)
- UNIQUE INDEX uq_desktop_icon_label (label)
- INDEX ix_desktop_icon_parent_icon (name, parent_icon)
- INDEX ix_desktop_icon_sidebar (name, sidebar)

---

30.12 desktop_layout

Description: Desktop Layout — Desk module document. Served by the `core` microservice. Naming: field:user.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\desktop_layout\desktop_layout.py` (+ test file)
- whitelisted server methods (2): save_layout, delete_layout

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:user · `deprecated`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) | FK → user; unique |
| layout | TEXT | Layout |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_desktop_layout_name (name)
- INDEX ix_desktop_layout_user (name, user)
- UNIQUE INDEX uq_desktop_layout_user (user)

---

30.13 desktop_settings

Description: Desktop Settings — Desk module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\desktop_settings\desktop_settings.py` (+ test file)
- class members (1): on_update [pending]
- module functions (3): seed_desktop_icons, get_desktop_page, is_desktop_icons_page

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| icon_style | VARCHAR(140) | one of: Subtle, Solid; default Solid |
| desktop_page | VARCHAR(140) | one of: Apps, Desktop Icons; Apps shows the hook-driven apps screen. Desktop Icons shows the arrangeable desktop icon grid instead.; default Apps |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_desktop_settings_name (name)

---

30.14 dock

Description: Dock — One layer of one app's dock. Three of them share this table, told apart by `app`, `user` and `standard`: the app's own dock, which an app ships as an exported document and a developer authors; the site's arrangement of it, curated by a Workspace Manager and applying to everyone; and one person's own, applied last and winning. A dock belongs to an app, so arranging ERPNext's rail does not touch frappe's -- and a layer is addressed by app plus user rather than by user alone. Same shape at all three, because the rows are identical and the parent is what says whose they are; see `Custom Sidebar`, which layers a sidebar the same way in a table of its own.. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dock\dock.py`
- class members (15): autoname [pending], validate [pending], blank_the_mount [method (not ported)], validate_app_content [method (not ported)], validate_standard [method (not ported)], anchor_the_items [method (not ported)], validate_added_rows [method (not ported)], _validate_links [method (not ported)], on_update [pending], on_trash [pending], clear_dock_cache [method (not ported)], export_dock [method (not ported)], exported_file_path [method (not ported)], is_exported [method (not ported)], sequence [method (not ported)]
- whitelisted server methods (9): mark_as_standard, unmark_as_standard, save_user_dock, save_site_dock, get_user_dock_layer, get_site_dock_layer, save_app_dock, get_app_dock_layer, reset_dock_for_everyone
- module functions (41): on_doctype_update, check_developer_mode, rename_sidebar_rows, remove_sidebar_rows, drop_dock_caches, request_cache_for_docks, dock_records, get_dock_layers, mounted_apps, get_dock, stored_row, points_somewhere, dock_rows, get_app_dock, build_app_dock, get_app_base, get_app_entry_set, apps_screen_sort_key, get_site_dock, get_user_dock, resolve_dock, docked_apps, resolve_app_dock, dock_key, apply_dock_row, rail_entry, overrides, entry_exists, shell_exists, is_reachable, permitted_workspaces, shape_dock_rows, settle_reference, entries_below, destination, add_modules, saved_dock, _save_layer, check_docked_app, has_permission, get_permission_query_conditions

Doc meta: `actions`=[] · `autoname`=hash · `description`=One layer of one app's dock. Three of them share this table, told apart by `app`, `user` and `standard`: the app's own dock, which an app ships as an exported document and a developer authors; the site's arrangement of it, curated by a Workspace Manager and applying to everyone; and one person's own, applied last and winning. A dock belongs to an app, so arranging ERPNext's rail does not touch frappe's -- and a layer is addressed by app plus user rather than by user alone. Same shape at all three, because the rows are identical and the parent is what says whose they are; see `Custom Sidebar`, which layers a sidebar the same way in a table of its own. · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| app | VARCHAR(140) NOT NULL | The app whose dock this layer arranges. Required: a dock belongs to an app, and a layer that named none would be one arrangement spanning every rail. An `Autocomplete` over installed apps rather than a Link, because there is no `App` doctype -- the house spelling, shared with `Sidebar.app` and `Desktop Icon.app`. {in_standard_filter=1} |
| user | VARCHAR(140) | FK → user; The person whose own arrangement this is. Blank means the app's own dock or the site's arrangement of it, told apart by `standard`. {in_standard_filter=1; not_nullable=1} |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | Owned by the app: exported to `<app>/dock/<app>/<app>.json` and re-imported by migrate. This is the app layer, and the layer the other two are laid over. Ordinarily set via the Export to App action rather than by hand, which is why it is writable only in developer mode -- a standard dock with no exported file is an orphan and gets deleted on the next migrate.; default 0 {in_standard_filter=1; read_only_depends_on=eval: !frappe.boot.developer_mode} |
| mount_on | VARCHAR(140) | The app this one mounts on, for a companion app -- one with no rail of its own, whose entries live on a host's. Blank on every ordinary dock. An **app name** rather than a Link to a `Dock`: every consumer wants a string, and a pin aimed at a record would be a pin aimed at one of that app's three layers, which means nothing. App-layer only: `depends_on` hides it elsewhere and `validate` blanks it, because hiding a field does not stop an API write. {depends_on=eval:doc.standard == 1} |
| items | Table | Child rows → `dock_item` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| items_section | Section Break | Dock Items |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dock_name (name)
- INDEX ix_dock_user (name, user)

---

30.15 document_template

Description: Document Template — Desk module document. Served by the `core` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\document_template\document_template.py` (+ test file)
- class members (4): validate [ported], _validate_duplicate_name [method (not ported)], _validate_and_normalise_data [method (not ported)], _validate_private_conversion [method (not ported)]
- whitelisted server methods (1): get_templates
- module functions (5): _has_user_permissions_on_template_data, _is_system_manager, _get_creatable_doctypes, get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `autoname`=hash · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | if_owner | read | write | email | export | print | report | share |
|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Desk User |  |  |  | 1 |  |  |  |  |  |  |
| System Manager | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| template_name | VARCHAR(140) NOT NULL | Template Name |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype {search_index=1; set_only_once=1} |
| private | TINYINT(1) NOT NULL DEFAULT 0 | When enabled, only you can see and use this template.; default 0 |
| data | TEXT NOT NULL | Data |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_document_template_name (name)
- INDEX ix_document_template_reference_doctype (name, reference_doctype)
- INDEX ix_document_template_reference_doctype_search (reference_doctype)

---

30.16 event

Description: Event — Desk module document. Served by the `core` microservice. Naming: EV.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\event\event.py` (+ test file)
- class members (13): validate [ported], before_save [pending], on_update [pending], delete_removed_participant_communications [method (not ported)], on_trash [pending], sync_communication [method (not ported)], create_communication [method (not ported)], update_communication [method (not ported)], add_participant [method (not ported)], add_participants [method (not ported)], set_participants_email [method (not ported)], remove_event_from_user_settings [method (not ported)], resolve_event [method (not ported)]
- whitelisted server methods (1): update_attending_status
- module functions (8): _is_participant, _participant_condition, get_permission_query_conditions, has_permission, send_event_digest, get_events, delete_events, set_status_of_events

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=EV.##### · `document_type`=Document · `email_append_to`=1 · `grid_page_length`=50 · `icon`=calendar-check · `links`=[] · `naming_rule`=Expression · `read_only`=1 · `row_format`=Dynamic · `sender_field`=sender · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `subject_field`=subject · `title_field`=subject · `track_changes`=1 · `track_seen`=1 · `track_views`=1

Permissions (3 rows):

| Role | create | email | print | read | report | share | write | delete | export | import |
|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All |  | 1 | 1 | 1 | 1 | 1 |  |  | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | TEXT NOT NULL | Subject {in_global_search=1} |
| event_category | VARCHAR(140) | one of: Event, Meeting, Call, Sent/Received Email, Other |
| event_type | VARCHAR(140) NOT NULL | one of: Private, Public {in_standard_filter=1; oldfieldname=event_type; oldfieldtype=Select; search_index=1} |
| send_reminder | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| repeat_this_event | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| starts_on | DATETIME(6) NOT NULL | Starts on |
| ends_on | DATETIME(6) | Ends on |
| all_day | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| repeat_on | VARCHAR(140) | one of: , Daily, Weekly, Monthly, Quarterly, Half Yearly, Yearly {depends_on=repeat_this_event; in_global_search=1} |
| repeat_till | DATE | Leave blank to repeat always {depends_on=repeat_this_event} |
| monday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| tuesday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| wednesday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| thursday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| friday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| saturday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| sunday | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.repeat_this_event && doc.repeat_on==="Weekly"} |
| color | VARCHAR(20) | Color |
| description | TEXT | Description {in_global_search=1; oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| event_participants | Table | Child rows → `event_participants` |
| status | VARCHAR(140) | one of: Open, Completed, Closed, Cancelled; default Open {in_standard_filter=1} |
| google_calendar_id | VARCHAR(140) | Google Calendar ID {fetch_from=google_calendar.google_calendar_id; read_only=1} |
| google_calendar_event_id | VARCHAR(140) | Google Calendar Event ID {length=320; no_copy=1; read_only=1} |
| sync_with_google_calendar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| google_calendar | VARCHAR(140) | FK → google_calendar |
| pulled_from_google_calendar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| sender | VARCHAR(140) | Sender {read_only=1} |
| add_video_conferencing | TINYINT(1) NOT NULL DEFAULT 0 | via Google Meet; default 0 {depends_on=eval:doc.sync_with_google_calendar} |
| google_meet_link | TEXT | Google Meet Link {no_copy=1; read_only=1} |
| links | Table | Child rows → `dynamic_link` |
| reference_doctype | VARCHAR(140) | FK → doctype |
| reference_docname | VARCHAR(140) | FK via reference_doctype |
| notifications | Table | Child rows → `event_notifications` |
| location | VARCHAR(140) | Location |
| attending | VARCHAR(140) | one of: , Yes, No, Maybe |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| details | Section Break | Details |
| column_break_4 | Column Break |  |
| section_break_13 | Section Break |  |
| column_break_16 | Column Break |  |
| section_break_8 | Section Break |  |
| sb_00 | Section Break | Google Calendar |
| cb_00 | Column Break |  |
| section_break_jlqd | Section Break |  |
| column_break_pjkw | Column Break |  |
| section_break_qemp | Section Break |  |
| notifications_tab | Tab Break | Notifications |
| participants_tab | Tab Break | Participants |
| links_tab | Tab Break | Links |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_event_name (name)
- INDEX ix_event_event_type_search (event_type)
- INDEX ix_event_google_calendar (name, google_calendar)
- INDEX ix_event_reference_doctype (name, reference_doctype)

---

30.17 form_tour

Description: Form Tour — Desk module document. Served by the `core` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\form_tour\form_tour.py` (+ test file)
- class members (5): validate [ported], before_save [pending], get_page_route [method (not ported)], on_update [pending], on_trash [pending]
- whitelisted server methods (2): reset_tour, update_user_status
- module functions (1): get_onboarding_ui_tours

Doc meta: `actions`=[] · `autoname`=field:title · `documentation`=https://docs.frappe.io/framework/user/en/form-tours · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) | FK → doctype {depends_on=eval:(!doc.ui_tour \|\| doc.ui_tour && ["Workspaces", "Page", "Tree"].indexOf(doc.view_name) == -1);; mandatory_depends_on=eval:(!doc.ui_tour)} |
| steps | Table | Child rows → `form_tour_step` {depends_on=eval:(doc.ui_tour || doc.reference_doctype)} |
| title | VARCHAR(140) NOT NULL | unique |
| save_on_complete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(!doc.ui_tour)} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.is_standard; fetch_from=reference_doctype.module; fetch_if_empty=1} |
| first_document | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(!doc.ui_tour)} |
| include_name_field | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(!doc.ui_tour && !doc.first_document)} |
| ui_tour | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {set_only_once=1} |
| page_route | TEXT | Page Route |
| dashboard_name | VARCHAR(140) | FK → dashboard {depends_on=eval:(doc.ui_tour && doc.view_name == "List" && doc.list_name == "Dashboard"); fetch_from=.} |
| view_name | VARCHAR(140) | one of: Workspaces, List, Form, Tree, Page {depends_on=ui_tour; mandatory_depends_on=ui_tour} |
| workspace_name | VARCHAR(140) | FK → workspace {depends_on=eval:(doc.ui_tour && doc.view_name == "Workspaces"); fetch_from=.} |
| page_name | VARCHAR(140) | FK → page {depends_on=eval:(doc.ui_tour && doc.view_name == "Page"); fetch_from=.; mandatory_depends_on=eval:(doc.ui_tour && doc.view_name == "Page")} |
| list_name | VARCHAR(140) | one of: List, Report, Dashboard, Kanban, Gantt, Calendar, File, Image, Inbox, Map; default List {depends_on=eval:(doc.ui_tour && doc.view_name == "List"); fetch_from=.; mandatory_depends_on=eval:(doc.ui_tour && doc.view_name == "List")} |
| report_name | VARCHAR(140) | FK → report {depends_on=eval:(doc.ui_tour && doc.view_name == "List" && doc.list_name == "Report"); fetch_from=.} |
| track_steps | TINYINT(1) NOT NULL DEFAULT 0 | The next tour will start from where the user left off.; default 0 {depends_on=ui_tour} |
| new_document_form | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: (doc.ui_tour && doc.view_name == "Form")} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break |  |
| column_break_6 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_form_tour_name (name)
- INDEX ix_form_tour_reference_doctype (name, reference_doctype)
- UNIQUE INDEX uq_form_tour_title (title)
- INDEX ix_form_tour_module (name, module)
- INDEX ix_form_tour_dashboard_name (name, dashboard_name)
- INDEX ix_form_tour_workspace_name (name, workspace_name)
- INDEX ix_form_tour_page_name (name, page_name)
- INDEX ix_form_tour_report_name (name, report_name)

---

30.18 global_search_settings

Description: Global Search Settings — Desk module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\global_search_settings\global_search_settings.py` (+ test file)
- class members (2): validate [ported], get_from_db [method (not ported)]
- whitelisted server methods (3): reset_global_search_settings_doctypes, get_global_search_field_options, update_global_search_fields
- module functions (6): get_doctypes_for_global_search, update_global_search_doctypes, show_message, _eligible_global_search_docfields, _customize_form_stub, _set_global_search_property_setter

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `documentation`=https://docs.frappe.io/erpnext/awesomebar-global-search · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| allowed_in_global_search | Table | Child rows → `global_search_doctype` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_global_search_settings_name (name)

---

30.19 kanban_board

Description: Kanban Board — Desk module document. Served by the `core` microservice. Naming: field:kanban_board_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\kanban_board\kanban_board.py` (+ test file)
- class members (19): validate [ported], validate_standard [method (not ported)], _was_standard [method (not ported)], on_change [pending], on_update [pending], on_trash [pending], remove_export [method (not ported)], before_rename [pending], get_export_path [method (not ported)], export_board [method (not ported)], before_insert [pending], seed_title_and_image_fields [method (not ported)], seed_card_fields [method (not ported)], seed_preview_fields [method (not ported)], seed_group_by_fields [method (not ported)], _seed_field_table [method (not ported)], validate_field_name [method (not ported)], validate_column_name [method (not ported)], _hashable [method (not ported)]
- whitelisted server methods (10): get_kanban_boards, add_column, archive_restore_column, update_order, update_order_for_single_card, add_card, quick_kanban_board, update_column_order, set_indicator, save_settings
- module functions (23): default_title_field, default_image_field, default_card_fieldnames, default_preview_fieldnames, default_group_by_fieldnames, get_permission_query_conditions, has_permission, ensure_kanban_board_permission, get_kanban_reportview_args, get_kanban_board_context, merge_kanban_filters, _kanban_filter_key, column_filter, fetch_kanban_column_cards, get_kanban_column_counts, get_kanban_board_data, validate_kanban_group_by, get_kanban_group_values, set_link_lane_labels, get_kanban_column_page, get_kanban_column_order_and_index, publish_kanban_board_update, get_order_for_column

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=field:kanban_board_name · `editable_grid`=1 · `icon`=square-kanban · `link_display_mode`=Search · `links`=[] · `naming_rule`=By fieldname · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | read | create | delete | if_owner | write | email | export | print | report | share |
|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 |  |  |  |  |  |  |  |  |  |
| Desk User | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |
| System Manager | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| kanban_board_name | VARCHAR(140) NOT NULL | unique |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| field_name | VARCHAR(140) NOT NULL | Field Name |
| columns | Table | Child rows → `kanban_board_column` |
| card_fields | Table | Child rows → `kanban_board_field` |
| preview_fields | Table | Child rows → `kanban_board_field` |
| group_by_fields | Table | Child rows → `kanban_board_group_field` |
| filters | TEXT | Filters {read_only=1} |
| is_standard | VARCHAR(140) | one of: No, Yes; default No {no_copy=1; read_only_depends_on=eval: !frappe.boot.developer_mode} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.is_standard == "Yes"; mandatory_depends_on=eval: doc.is_standard == "Yes"} |
| private | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| fields | TEXT | Fields {read_only=1} |
| show_labels | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| use_kanban_v2 | TINYINT(1) NOT NULL DEFAULT 0 | Open this board in the new Kanban experience. When off, the classic Kanban is used. Same List / Kanban route either way.; default 0 |
| title_field | VARCHAR(140) | Field shown as the card title: ID or a text field. |
| show_assigned_to | TINYINT(1) NOT NULL DEFAULT 0 | Show the assignee stack and Assign control on cards and in the hover preview.; default 1 |
| show_tags_on_card | TINYINT(1) NOT NULL DEFAULT 0 | Show document tags on cards (left of footer date), using the standard colored tag style.; default 0 |
| image_field | VARCHAR(140) | Attach Image field shown as a thumbnail before the card title. |
| footer_date_field | VARCHAR(140) | one of: Modified, Creation; Which timestamp to show in the card footer.; default Modified |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break |  |
| column_break_4 | Column Break |  |
| section_break_new_kanban | Section Break | New Kanban |
| column_break_new_kanban | Column Break |  |
| section_break_new_kanban_fields | Section Break | Card and Preview Fields |
| section_break_board_preview | Section Break | Board preview |
| board_preview | HTML |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_kanban_board_name (name)
- UNIQUE INDEX uq_kanban_board_kanban_board_name (kanban_board_name)
- INDEX ix_kanban_board_reference_doctype (name, reference_doctype)
- INDEX ix_kanban_board_module (name, module)

---

30.20 list_filter

Description: List Filter — Desk module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\list_filter\list_filter.py` (+ test file)
- class members (10): autoname [pending], before_insert [pending], validate [pending], validate_standard [method (not ported)], _was_standard [method (not ported)], before_save [pending], on_update [pending], on_trash [pending], get_export_path [method (not ported)], export_layout [method (not ported)]
- whitelisted server methods (4): update_list_filter, delete_list_filter, update_list_layout, delete_list_layout
- module functions (8): _clean_filter_name, compute_route_signature, _can_edit_global_filter, _can_update_list_filter, _get_valid_filter_fields, _sanitize_filters, _sanitize_columns, _sanitize_sorting

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=funnel · `in_create`=1 · `links`=[] · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| filter_name | VARCHAR(140) | Filter Name |
| reference_doctype | VARCHAR(140) | FK → doctype |
| for_user | VARCHAR(140) | FK → user |
| route_signature | TEXT | Route Signature {read_only=1} |
| filters | TEXT | Filters |
| columns | TEXT | Columns |
| sort_field | VARCHAR(140) | Sort Field |
| sort_order | VARCHAR(140) | Sort Order |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only_depends_on=eval: !frappe.boot.developer_mode} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.is_standard; mandatory_depends_on=eval: doc.is_standard} |
| layout_order | INT | Set this to decide which position a layout appears in the dropdown {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_mfss | Column Break |  |
| section_break_aljf | Section Break | Filters |
| section_break_lrva | Section Break | Columns |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_list_filter_name (name)
- INDEX ix_list_filter_reference_doctype (name, reference_doctype)
- INDEX ix_list_filter_for_user (name, for_user)
- INDEX ix_list_filter_module (name, module)

---

30.21 list_view_settings

Description: List View Settings — Desk module document. Served by the `core` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\list_view_settings\list_view_settings.py` (+ test file)
- whitelisted server methods (2): save_listview_settings, get_default_listview_fields
- module functions (2): set_listview_fields, set_in_list_view_property

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=Prompt · `editable_grid`=1 · `grid_page_length`=50 · `icon`=list · `links`=[] · `naming_rule`=Set by user · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disable_count | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| disable_auto_refresh | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| fields | TEXT | Fields {read_only=1} |
| disable_comment_count | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_edit | TINYINT(1) NOT NULL DEFAULT 0 | Allow editing even if the doctype has a workflow set up.  Does nothing if a workflow isn't set up.; default 0 |
| disable_automatic_recency_filters | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| disable_scrolling | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_tags | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| fields_html | HTML | Fields |
| column_break_oany | Column Break |  |
| section_break_evqq | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_list_view_settings_name (name)

---

30.22 module_onboarding

Description: Module Onboarding — Desk module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\module_onboarding\module_onboarding.py` (+ test file)
- class members (9): on_update [pending], get_steps [method (not ported)], required_steps_done [method (not ported)], get_allowed_roles [method (not ported)], check_completion [method (not ported)], mark_as_completed [method (not ported)], reset_progress [method (not ported)], before_export [method (not ported)], reset_onboarding [method (not ported)]
- module functions (5): update_completion, capture_step_update, capture_onboarding_completed, can_update_step, get_permitted_onboardings

Doc meta: `actions`=[] · `autoname`=Prompt · `editable_grid`=1 · `links`=[] · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| module | VARCHAR(140) NOT NULL | FK → module_def |
| is_complete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| steps | Table | Child rows → `onboarding_step_map` |
| allow_roles | Table MultiSelect | Child rows → `onboarding_permission` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_module_onboarding_name (name)
- INDEX ix_module_onboarding_module (name, module)

---

30.23 note

Description: Note — Desk module document. Served by the `core` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\note\note.py` (+ test file)
- class members (4): validate [ported], before_print [pending], clear_cache [method (not ported)], mark_seen_by [method (not ported)]
- whitelisted server methods (2): mark_as_seen, reset_notes
- module functions (4): get_permission_query_conditions, has_permission, get_unseen_notes, _get_unseen_notes

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `grid_page_length`=50 · `icon`=sticky-note · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (6 rows):

| Role | create | delete | email | export | print | read | report | share | write | permlevel | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| System Manager |  |  |  |  |  | 1 |  |  | 1 | 1 |  |
| System Manager |  |  |  |  |  | 1 |  |  | 1 | 2 |  |
| Desk User |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |
| Desk User | 1 | 1 | 1 |  |  |  |  | 1 | 1 |  | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1; permlevel=1; print_hide=1} |
| notify_on_login | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1; depends_on=public; permlevel=1} |
| notify_on_every_login | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, users will be notified every time they login. If not enabled, users will only be notified once.; default 0 {bold=1; depends_on=notify_on_login; permlevel=1} |
| expire_notification_on | DATETIME(6) | Expire Notification On {depends_on=eval:doc.notify_on_login && doc.public; permlevel=1; search_index=1} |
| content | TEXT | Help: To link to another record in the system, use "/desk/note/[Note Name]" as the Link URL. (don't use "http://") {bold=1; in_global_search=1} |
| seen_by | Table | Child rows → `note_seen_by` {permlevel=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| seen_by_section | Section Break | Seen By |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_note_name (name)
- INDEX ix_note_expire_notification_on_search (expire_notification_on)

---

30.24 notification_log

Description: Notification Log — Desk module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\notification_log\notification_log.py` (+ test file)
- class members (3): before_insert [pending], after_insert [pending], clear_old_logs [method (not ported)]
- whitelisted server methods (4): get_notification_logs, mark_all_as_read, mark_as_read, trigger_indicator_hide
- module functions (16): _resolve_app_for_doctype, get_skip_email_types, get_self_notify_types, get_permission_query_conditions, has_permission, get_title, get_title_html, enqueue_create_notification, make_notification_logs, _notification_exists, _get_user_ids, send_notification_email, get_email_header, format_email_header, _mark_as_read, set_notifications_as_unseen

Doc meta: `actions`=[] · `editable_grid`=1 · `hide_toolbar`=1 · `in_create`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_seen`=1

Permissions (1 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| All | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) | FK → notification_type {in_standard_filter=1} |
| title | TEXT | Title |
| description | TEXT | Description |
| document_type | VARCHAR(140) | FK → doctype |
| document_name | VARCHAR(140) | Document Name {search_index=1} |
| source_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| source_name | VARCHAR(140) | FK via source_doctype {read_only=1} |
| app | VARCHAR(140) | App that produced this notification; used to scope app-specific panels. Derived from the reference document when not set explicitly. {in_standard_filter=1; search_index=1} |
| link | TEXT | Link |
| for_user | VARCHAR(140) | FK → user {read_only=1; search_index=1} |
| from_user | VARCHAR(140) | FK → user {read_only=1} |
| read | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {ignore_user_permissions=1} |
| attached_file | TEXT | Attached File |
| subject | TEXT | Subject |
| email_content | TEXT | Message |
| email_header | VARCHAR(140) | Email Header |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| notification_section | Section Break | Notification |
| reference_section | Section Break | Reference Document |
| column_break_ref | Column Break |  |
| open_reference_document | Button | Open Reference Document |
| recipient_section | Section Break | Recipient & Status |
| column_break_rec | Column Break |  |
| attachment_section | Section Break | Attachment |
| attachment_link | HTML | Attachment Link |
| email_section | Section Break | Email |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_log_name (name)
- INDEX ix_notification_log_type (name, type)
- INDEX ix_notification_log_document_type (name, document_type)
- INDEX ix_notification_log_document_name_search (document_name)
- INDEX ix_notification_log_source_doctype (name, source_doctype)
- INDEX ix_notification_log_app_search (app)
- INDEX ix_notification_log_for_user (name, for_user)
- INDEX ix_notification_log_for_user_search (for_user)
- INDEX ix_notification_log_from_user (name, from_user)

---

30.25 notification_settings

Description: Notification Settings — Desk module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\notification_settings\notification_settings.py` (+ test file)
- class members (1): on_update [pending]
- whitelisted server methods (3): get_emailable_notification_types, get_subscribed_documents, set_seen_value
- module functions (9): is_notifications_enabled, is_email_notifications_enabled, is_email_enabled_for_feature, is_email_notifications_enabled_for_type, create_notification_settings, get_default_email_notification_types, toggle_notifications, get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/notifications · `editable_grid`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| All | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| subscribed_documents | Table MultiSelect | Child rows → `notification_subscribed_document` |
| enable_email_notifications | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| email_notification_types | Table MultiSelect | Child rows → `notification_type_preference` {depends_on=enable_email_notifications} |
| enable_email_mention | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=enable_email_notifications} |
| enable_email_assignment | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=enable_email_notifications} |
| enable_email_share | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=enable_email_notifications} |
| seen | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| enable_email_event_reminders | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=enable_email_notifications} |
| enable_email_threads_on_assigned_document | TINYINT(1) NOT NULL DEFAULT 0 | Get notified when an email is received on any of the documents assigned to you.; default 1 {depends_on=enable_email_notifications} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Section Break | Email Settings |
| email_notification_types_html | HTML | Email me for these notification types |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_settings_name (name)

---

30.26 notification_type

Description: Notification Type — Desk module document. Served by the `core` microservice. Naming: field:type_name.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\notification_type\notification_type.py` (+ test file)
- class members (1): on_trash [pending]
- whitelisted server methods (1): enable_email_for_all_users
- module functions (3): install_notification_types, get_notification_types, seed_type_into_settings

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:type_name · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type_name | VARCHAR(140) NOT NULL | unique |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_type_name (name)
- UNIQUE INDEX uq_notification_type_type_name (type_name)

---

30.27 number_card

Description: Number Card — Desk module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\number_card\number_card.py` (+ test file)
- class members (3): autoname [pending], validate [ported], on_update [pending]
- whitelisted server methods (5): get_result, get_percentage_difference, create_number_card, create_report_number_card, add_card_to_dashboard
- module functions (4): get_permission_query_conditions, has_permission, calculate_previous_result, get_cards_for_user

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `icon`=square-sigma · `links`=[] · `row_format`=Dynamic · `search_fields`=label, document_type · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=label · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Dashboard Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) | FK → doctype {depends_on=eval: ['Document Type', 'Custom'].includes(doc.type); mandatory_depends_on=eval: doc.type == 'Document Type'} |
| function | VARCHAR(140) | one of: Count, Sum, Average, Minimum, Maximum {depends_on=eval: doc.type == 'Document Type'; mandatory_depends_on=eval: doc.type == 'Document Type'} |
| aggregate_function_based_on | VARCHAR(140) | Aggregate Function Based On {depends_on=eval: doc.type === 'Document Type' &&  doc.function !== 'Count'; mandatory_depends_on=eval: doc.type === 'Document Type' && doc.function !== 'Count'} |
| filters_json | TEXT | Filters JSON |
| label | VARCHAR(140) NOT NULL | Label |
| color | VARCHAR(20) | Color |
| is_public | TINYINT(1) NOT NULL DEFAULT 0 | This card will be available to all Users if this is set; default 0 |
| show_percentage_stats | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| stats_time_interval | VARCHAR(140) | one of: Daily, Weekly, Monthly, Yearly; Show percentage difference according to this time interval; default Daily {depends_on=eval: doc.show_percentage_stats} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only_depends_on=eval: !frappe.boot.developer_mode} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.is_standard; mandatory_depends_on=eval: doc.is_standard} |
| dynamic_filters_json | TEXT | Dynamic Filters JSON |
| type | VARCHAR(140) | one of: Document Type, Report, Custom |
| report_name | VARCHAR(140) | FK → report {depends_on=eval: doc.type == 'Report'; mandatory_depends_on=eval: doc.type == 'Report'} |
| report_field | VARCHAR(140) | Field {depends_on=eval: doc.type == 'Report'; mandatory_depends_on=eval: doc.type == 'Report'} |
| method | VARCHAR(140) | Set the path to a whitelisted function that will return the data for the number card in the format:  <pre class="small text-muted"><code> { 	"value": value, 	"fieldtype": "Currency", 	"route_options": {"from_date": "2023-05-23"}, 	"route": ["query-report", "Permitted Documents For User"] }</code></pre> {depends_on=eval: doc.type == 'Custom'; mandatory_depends_on=eval: doc.type == 'Custom'} |
| filters_config | TEXT | Set the filters here. For example: <pre class="small text-muted"><code> [{ 	fieldname: "company", 	label: __("Company"), 	fieldtype: "Link", 	options: "Company", 	default: frappe.defaults.get_user_default("Company"), 	reqd: 1 }, { 	fieldname: "account", 	label: __("Account"), 	fieldtype: "Link", 	options: "Account", 	reqd: 1 }] </code></pre> |
| report_function | VARCHAR(140) | one of: Sum, Average, Minimum, Maximum {depends_on=eval: doc.type == 'Report'; mandatory_depends_on=eval: doc.type == 'Report'} |
| parent_document_type | VARCHAR(140) | FK → doctype; The document type selected is a child table, so the parent document type is required. {depends_on=eval: doc.type === 'Document Type'} |
| currency | VARCHAR(140) | FK → currency |
| background_color | VARCHAR(20) | Background Color |
| show_full_number | TINYINT(1) NOT NULL DEFAULT 0 | Check to display the full numeric value (e.g., 1,234,567 instead of 1.2M).; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| filters_section | Section Break | Filters Section |
| stats_section | Section Break | Stats |
| section_break_16 | Section Break |  |
| dynamic_filters_section | Section Break | Dynamic Filters Section |
| custom_configuration_section | Section Break | Custom Configuration |
| column_break_xtre | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_number_card_name (name)
- INDEX ix_number_card_document_type (name, document_type)
- INDEX ix_number_card_module (name, module)
- INDEX ix_number_card_report_name (name, report_name)
- INDEX ix_number_card_parent_document_type (name, parent_document_type)
- INDEX ix_number_card_currency (name, currency)

---

30.28 onboarding_step

Description: Onboarding Step — Desk module document. Served by the `core` microservice. Naming: prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\onboarding_step\onboarding_step.py` (+ test file)
- class members (7): validate [ported], before_export [method (not ported)], is_done [method (not ported)], is_work_done [method (not ported)], is_onboarding_done [method (not ported)], get_record_filters [method (not ported)], throw_if_unfinished [method (not ported)]
- whitelisted server methods (1): get_onboarding_steps
- module functions (2): get_step_details, can_import

Doc meta: `actions`=[] · `autoname`=prompt · `editable_grid`=1 · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| is_complete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| title | VARCHAR(140) NOT NULL | Title |
| action | VARCHAR(140) NOT NULL | one of: Create Entry, Update Settings, Show Form Tour, View Report, Go to Page, View Docs, Complete Onboarding |
| reference_document | VARCHAR(140) | FK → doctype {depends_on=eval:doc.action == "Create Entry" \|\| doc.action == "Update Settings" \|\| doc.action == "Create Entry" \|\| doc.action == "Show Form Tour"; mandatory_depends_on=eval:doc.action == "Create Entry" \|\| doc.action == "Update Settings" \|\| doc.action == "Create Entry" \|\| doc.action == "Show Form Tour"} |
| reference_report | VARCHAR(140) | FK → report {depends_on=eval:doc.action == "View Report"; mandatory_depends_on=eval:doc.action == "View Report"} |
| video_url | VARCHAR(140) | Video URL {depends_on=eval:doc.action == "Watch Video"; mandatory_depends_on=eval:doc.action == "Watch Video"} |
| report_type | VARCHAR(140) | Report Type {depends_on=eval:doc.action == "View Report"; fetch_from=reference_report.report_type; read_only=1} |
| is_skipped | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| field | VARCHAR(140) | Field {depends_on=eval:doc.action == "Update Settings" && doc.validate_action; mandatory_depends_on=eval:doc.action == "Update Settings" && doc.validate_action} |
| value_to_validate | VARCHAR(140) | Use % for any non empty value. {depends_on=eval:doc.action == "Update Settings" && doc.validate_action; mandatory_depends_on=eval:doc.action == "Update Settings" && doc.validate_action} |
| report_description | VARCHAR(140) | This will be shown to the user in a dialog after routing to the report {depends_on=eval:doc.action == "View Report"; mandatory_depends_on=eval:doc.action == "View Report"} |
| report_reference_doctype | VARCHAR(140) | Report Reference Doctype {fetch_from=reference_report.ref_doctype; read_only=1} |
| is_single | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.action == "Create Entry" \|\| doc.action == "Update Settings" \|\| doc.action == "Create Entry" \|\| doc.action == "Show Form Tour"; fetch_from=reference_document.issingle} |
| path | VARCHAR(140) | Example: #Tree/Account {depends_on=eval:doc.action == "Go to Page" \|\| doc.action === "View Docs"; mandatory_depends_on=eval:doc.action == "Go to Page"} |
| callback_title | VARCHAR(140) | Callback Title {depends_on=eval:doc.action == "Go to Page"} |
| callback_message | TEXT | This will be shown in a modal after routing {depends_on=eval:doc.action == "Go to Page"} |
| validate_action | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:doc.action == "Update Settings"} |
| show_full_form | TINYINT(1) NOT NULL DEFAULT 0 | Show full form instead of a quick entry modal; default 0 {depends_on=eval:doc.action == "Create Entry"} |
| description | TEXT | Description |
| intro_video_url | VARCHAR(140) | Intro Video URL |
| action_label | VARCHAR(140) | Action Label |
| show_form_tour | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.action=="Create Entry" && doc.show_full_form} |
| form_tour | VARCHAR(140) | FK → form_tour {depends_on=show_form_tour} |
| route_options | TEXT | Route Options |
| module_onboarding | VARCHAR(140) | FK → module_onboarding {depends_on=eval:doc.action == "Complete Onboarding";; mandatory_depends_on=eval:doc.action == "Complete Onboarding";} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_7 | Column Break |  |
| description_section | Section Break | Description |
| section_break_ajog | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_onboarding_step_name (name)
- INDEX ix_onboarding_step_reference_document (name, reference_document)
- INDEX ix_onboarding_step_reference_report (name, reference_report)
- INDEX ix_onboarding_step_form_tour (name, form_tour)
- INDEX ix_onboarding_step_module_onboarding (name, module_onboarding)

---

30.29 route_history

Description: Route History — Desk module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\route_history\route_history.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]
- whitelisted server methods (2): deferred_insert, frequently_visited_links
- module functions (1): _is_permitted_link

Doc meta: `actions`=[] · `allow_copy`=1 · `editable_grid`=1 · `in_create`=1 · `is_virtual`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=route

Permissions (1 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| route | VARCHAR(140) | Route {no_copy=1; read_only=1} |
| user | VARCHAR(140) | FK → user {in_standard_filter=1; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_route_history_name (name)
- INDEX ix_route_history_user (name, user)

---

30.30 sidebar

Description: Sidebar — Desk module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\sidebar\sidebar.py` (+ test file)
- class members (36): prepare_for_import [method (not ported)], before_naming [pending], _validate_links [method (not ported)], before_validate [pending], validate [pending], before_save [pending], set_default_title [method (not ported)], validate_title_is_its_own [method (not ported)], validate_title_is_routable [method (not ported)], validate_title_has_its_own_url [method (not ported)], rename_to_title [method (not ported)], after_rename [pending], clear_cache [method (not ported)], on_trash [pending], validate_item_routes [method (not ported)], validate_item_types [method (not ported)], validate_fixed_keys [method (not ported)], clear_layer_columns [method (not ported)], validate_app_content [method (not ported)], validate_standard [method (not ported)], on_update [pending], remove_previous_export [method (not ported)], export_sidebar [method (not ported)], exported_file_path [method (not ported)], is_exported [method (not ported)], take [method (not ported)], for_modules [method (not ported)], landing [method (not ported)], as_boot_entry [method (not ported)], __init__ [method (not ported)], workspace_owners [method (not ported)], shell_of [method (not ported)], shell_of_app [method (not ported)], listed_in [method (not ported)], page_routes [method (not ported)], resolve [method (not ported)]
- whitelisted server methods (5): mark_as_standard, unmark_as_standard, get_app_sidebar_layer, save_app_sidebar, reset_app_sidebar
- module functions (54): shell_slug, unroutable_characters, shell_holding_slug, routable_title, check_developer_mode, check_shell, get_sidebar, get_module_shell, materialize_base, app_document, app_item, is_linked, linked_entities, validate_item_route, item_key, is_computed_key, unlinked_key, majority_module_of, pick_primary, display_title, merge_items, options_as_filters, build_sidebar, get_module_contents, arrange_contents, generate_items, get_computed_bases, copy_of, get_computed_base, build_computed_base, own_page_icon, clear_computed_base_cache, clear_computed_base_for, resolve_sidebar, resolve_private_sidebar, all_private_rows, get_navigable_modules, get_sidebar_bases, module_of_shell, get_module_base, sidebar_for_module, get_sidebar_items, get_module_workspaces, get_private_workspaces, filter_sidebar_items, attach_report, allowed_added_item, append_derived_items, get_module_landing_route, doctype_landing_route, build_canonical_shells, home_shell, app_of_module, routable_entities

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `documentation`=https://docs.frappe.io/framework/user/en/desk/workspace · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| module | VARCHAR(140) | FK → module_def; The module this sidebar belongs to. Neither required nor unique: one module may own several sidebars, and which of them answers for the module itself is decided by the name -- the one called after the module -- rather than by a column here. May also be blank, which means the sidebar belongs to its app rather than to any one of the app's modules; such a sidebar is exported to the app's own folder and says which app in `app`. |
| title | VARCHAR(140) NOT NULL | What this sidebar is called, on screen and as its record name (`autoname: field:title`). Defaults to the module's name, and the default is stored -- so a module's own sidebar keeps the name it has always had, and a second sidebar under that module is told apart by being called something else. `unique` on top of that adds one thing the primary key does not: it refuses a second sidebar claiming the title of a row whose name has drifted away from it -- a legacy row, or one written straight to the table.; unique |
| app | VARCHAR(140) | The app this sidebar is placed in. Derived from the module when there is one -- a module sits in exactly one app. Author-set when there is not: an app-rooted sidebar has no module to derive it from, and this is then the only thing that says which app ships the file. |
| editor_roles | Table MultiSelect | Child rows → `has_role` |
| items | Table | Child rows → `sidebar_item` |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | Owned by an app: exported to its module's folder -- or to the app's own folder when it has no module -- and re-imported by migrate. Set via the Mark as Standard action, not by hand -- a standard sidebar with no exported file is an orphan and gets deleted on the next migrate. Everything else belongs to this site, however it got here.; default 0 {read_only=1} |
| merged_from | TEXT | Workspaces whose sidebars were merged to build this one. Read by the module-split tool. {read_only=1} |
| not_a_desk_shell | TINYINT(1) NOT NULL DEFAULT 0 | Drawn by its own app outside desk, such as CRM's. Desk gives it no /desk/<title> page and leaves it out of the sidebars it draws; its layers are still customized through Frappe.; default 0 |
| allowed_item_types | Table MultiSelect | Child rows → `sidebar_allowed_item_type` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| header_icon | Icon | Header Icon |
| column_break_defn | Column Break |  |
| items_section | Section Break | Items |
| provenance_section | Section Break |  |
| column_break_prov | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sidebar_name (name)
- INDEX ix_sidebar_module (name, module)
- UNIQUE INDEX uq_sidebar_title (title)

---

30.31 sidebar_item_type

Description: Sidebar Item Type — A kind of sidebar item. Code-owned: an app ships each row as a file beside the code that draws and permits it, so a site cannot create one.. Served by the `core` microservice. Naming: field:type_name.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\sidebar_item_type\sidebar_item_type.py` (+ test file)
- class members (6): validate [pending], validate_app_content [method (not ported)], validate_type_name [method (not ported)], on_update [pending], export_type [method (not ported)], clear_cache [method (not ported)]
- module functions (6): clear_item_types_cache, get_item_types, load_item_types, app_of_type, offered_item_types, sidebar_scope

Doc meta: `actions`=[] · `autoname`=field:type_name · `description`=A kind of sidebar item. Code-owned: an app ships each row as a file beside the code that draws and permits it, so a site cannot create one. · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | export | read | report |
|---|---|---|---|
| System Manager | 1 | 1 | 1 |
| Desk User |  | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type_name | VARCHAR(140) NOT NULL | What an item of this kind is, such as DocType, Report or View. Stored on `Sidebar Item.item_type`.; unique |
| module | VARCHAR(140) NOT NULL | FK → module_def; The module this row is exported to and imported from. Its app decides which sidebars may add the type: Frappe's types go everywhere, another app's only to that app's sidebars. |
| target_doctype | VARCHAR(140) | FK → doctype; Copied onto an item's blank Link DocType. Blank for kinds whose items choose their own, and for kinds that open nothing. |
| permission_rule | VARCHAR(140) NOT NULL | one of: Readable DocType, Permitted Page, Derived From Children, Always Visible, Custom; Which rule decides whether a user sees an item of this kind. Custom hands every item of the kind to the type's own `can_see`. |
| addable | TINYINT(1) NOT NULL DEFAULT 0 | Whether a site or a user may add an item of this kind to a sidebar.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_defn | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sidebar_item_type_name (name)
- UNIQUE INDEX uq_sidebar_item_type_type_name (type_name)
- INDEX ix_sidebar_item_type_module (name, module)
- INDEX ix_sidebar_item_type_target_doctype (name, target_doctype)

---

30.32 system_console

Description: System Console — Desk module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: —.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_console\system_console.py` (+ test file)
- class members (1): run [method (not ported)]
- whitelisted server methods (2): execute_code, show_processlist
- module functions (1): _show_processlist

Doc meta: `actions`=[{"action":"/app/console-log","action_type":"Route","label":"Logs"},{"action":"frappe.desk.doctype.system_console.system_console.execute_code","action_type":"Server Action","hidden":1,"label":"Execute"}] · `documentation`=https://docs.frappe.io/framework/user/en/desk/scripting/system-console · `editable_grid`=1 · `hide_toolbar`=1 · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | email | print | read | share | write |
|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| console | TEXT | To print output use <code>print(text)</code> |
| output | TEXT | Output {read_only=1} |
| commit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_processlist | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| type | VARCHAR(140) | one of: Python, SQL; default Python |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| execute_section | Section Break | Execute |
| database_processes_section | Section Break | Database Processes |
| processlist | HTML | processlist |
| sql_output | HTML | SQL Output |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_console_name (name)

---

30.33 system_health_report

Description: System Health Report — Desk module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_health_report\system_health_report.py` (+ test file)
- class members (16): suppress_exception [method (not ported)], db_insert [method (not ported)], load_from_db [method (not ported)], fetch_background_jobs [method (not ported)], fetch_scheduler [method (not ported)], fetch_email_stats [method (not ported)], fetch_errors [method (not ported)], fetch_database_details [method (not ported)], fetch_cache_details [method (not ported)], fetch_storage_details [method (not ported)], fetch_user_stats [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]
- module functions (6): no_wait, health_check, get_scheduler_health_status, get_job_status, get_directory_size, _get_directory_size

Doc meta: `actions`=[] · `beta`=1 · `hide_toolbar`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | print | read |
|---|---|---|
| System Manager | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| background_workers | Table | Child rows → `system_health_report_workers` |
| total_background_workers | INT | Total Background Workers {documentation_url=/desk/rq-worker} |
| scheduler_status | VARCHAR(140) | Scheduler Status {documentation_url=/desk/rq-job} |
| queue_status | Table | Child rows → `system_health_report_queue` |
| socketio_ping_check | VARCHAR(140) | one of: Fail, Pass; default Fail |
| socketio_transport_mode | VARCHAR(140) | one of: Polling, Websocket |
| failed_emails | INT | Failed Emails {documentation_url=/desk/email-queue?status=Error} |
| total_outgoing_emails | INT | Total Outgoing Emails |
| pending_emails | INT | Pending Emails {documentation_url=/desk/email-queue?status=Not+Sent} |
| unhandled_emails | INT | Unhandled Emails {documentation_url=/desk/unhandled-email} |
| handled_emails | INT | Handled Emails {documentation_url=/desk/communication?communication_type=Communication&sent_or_received=Received} |
| total_errors | INT | Total Errors (last 1 day) {documentation_url=/desk/error-log} |
| top_errors | Table | Child rows → `system_health_report_errors` |
| database | VARCHAR(140) | Database |
| db_storage_usage | DECIMAL(18,6) | Storage Usage (MB) |
| top_db_tables | Table | Child rows → `system_health_report_tables` {documentation_url=/desk/query-report/Database Storage Usage By Tables} |
| database_version | VARCHAR(140) | Database Version |
| bufferpool_size | VARCHAR(140) | Bufferpool Size |
| binary_logging | VARCHAR(140) | Binary Logging |
| cache_keys | INT | Number of keys |
| cache_memory_usage | VARCHAR(140) | Memory Usage |
| backups_size | DECIMAL(18,6) | Backups (MB) |
| private_files_size | DECIMAL(18,6) | Private Files (MB) |
| public_files_size | DECIMAL(18,6) | Public Files (MB) |
| onsite_backups | INT | Number of onsite backups {documentation_url=/desk/backups} |
| total_users | INT | Total Users {documentation_url=/desk/user} |
| new_users | INT | New Users (Last 30 days) |
| failed_logins | INT | Failed Logins (Last 30 days) {documentation_url=/desk/activity-log?status=Failed&operation=Login} |
| active_sessions | INT | Active Sessions |
| last_10_active_users | TEXT | Last 10 active users |
| background_jobs_check | VARCHAR(140) | Background Jobs Check {documentation_url=/desk/rq-job} |
| test_job_id | VARCHAR(140) | Test Job ID |
| failing_scheduled_jobs | Table | Child rows → `system_health_report_failing_jobs` |
| oldest_unscheduled_job | VARCHAR(140) | FK → scheduled_job_type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (29) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| background_jobs_section | Section Break | Background Jobs |
| column_break_klex | Column Break |  |
| section_break_djoz | Section Break |  |
| column_break_wjoz | Column Break |  |
| background_jobs_tab | Tab Break | Report |
| column_break_hgay | Column Break |  |
| outgoing_emails_column | Column Break | Outgoing Emails (Last 7 days) |
| incoming_emails_last_7_days_column | Column Break | Incoming Emails (Last 7 days) |
| errors_generated_in_last_1_day_section | Section Break | Errors |
| column_break_auhv | Column Break |  |
| mariadb_variables_section | Section Break | MariaDB Variables |
| storage_usage_column | Column Break |  |
| backups_column | Column Break |  |
| column_break_yfwd | Column Break |  |
| section_break_udjs | Section Break | Emails |
| database_section | Section Break | Database |
| cache_section | Section Break | Cache |
| column_break_ccov | Column Break |  |
| section_break_ryki | Section Break | File Storage |
| column_break_vztw | Column Break |  |
| column_break_jnkt | Column Break |  |
| backups_section | Section Break | Backups |
| column_break_luox | Column Break |  |
| users_section | Section Break | Users |
| realtime_socketio_section | Section Break | Realtime (SocketIO) |
| column_break_fzke | Column Break |  |
| scheduler_section | Section Break | Scheduler |
| column_break_bxog | Column Break |  |
| section_break_vpuw | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_health_report_name (name)
- INDEX ix_system_health_report_oldest_unscheduled_job (name, oldest_unscheduled_job)

---

30.34 tag

Description: Tag — Desk module document. Served by the `core` microservice. Naming: Prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\tag\tag.py` (+ test file)
- class members (10): validate [pending], __init__ [method (not ported)], get_tag_fields [method (not ported)], get_tags [method (not ported)], add [method (not ported)], ensure_tag [method (not ported)], remove [method (not ported)], remove_all [method (not ported)], update [method (not ported)], setup [method (not ported)]
- whitelisted server methods (10): add_tag, add_tags, remove_tag, get_tagged_docs, get_tags, get_tags_for_app, get_tag_colors, update_document_tags, get_documents_for_tag, get_tags_list_for_awesomebar
- module functions (7): check_user_tags, desk_tag_color, validate_app, log_tag_changes, delete_tags_for_document, update_tags, stored_tag_name

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=Prompt · `icon`=tag · `link_display_mode`=Search · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT | Description |
| color | VARCHAR(140) | one of: , Gray, Black, Blue, Green, Red, Pink, Orange, Amber, Yellow, Cyan, Teal, Violet, Purple |
| apps | Table | Child rows → `tag_app` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tag_name (name)

---

30.35 tag_link

Description: Tag Link — Desk module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\tag_link\tag_link.py` (+ test file)
- class members (2): clear_cache [method (not ported)], check_db [method (not ported)]
- module functions (3): on_doctype_update, get_permission_query_conditions, has_tags

Doc meta: `actions`=[] · `editable_grid`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Document Title {read_only=1} |
| tag | VARCHAR(140) | FK → tag {in_standard_filter=1; read_only=1} |
| document_type | VARCHAR(140) | FK → doctype {in_standard_filter=1; read_only=1} |
| document_name | VARCHAR(140) | FK via document_type {in_standard_filter=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tag_link_name (name)
- INDEX ix_tag_link_tag (name, tag)
- INDEX ix_tag_link_document_type (name, document_type)

---

30.36 todo

Description: ToDo — Desk module document. Served by the `core` microservice. Naming: hash. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\todo\todo.py` (+ test file)
- class members (7): validate [ported], on_update [pending], on_trash [pending], add_assign_comment [method (not ported)], delete_communication_links [method (not ported)], update_in_reference [method (not ported)], get_owners [method (not ported)]
- whitelisted server methods (1): new_todo
- module functions (3): on_doctype_update, get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/assignments-and-todos · `email_append_to`=1 · `icon`=list-todo · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=description, reference_type, reference_name · `sender_field`=sender · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `subject_field`=description · `title_field`=description · `track_changes`=1 · `track_seen`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write | export |
|---|---|---|---|---|---|---|---|---|---|
| All | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) | one of: Open, Closed, Cancelled; default Open {in_global_search=1; in_standard_filter=1} |
| priority | VARCHAR(140) | one of: High, Medium, Low; default Medium {in_standard_filter=1; oldfieldname=priority; oldfieldtype=Data} |
| color | VARCHAR(20) | Color |
| date | DATE | default Today {allow_in_quick_entry=1; in_standard_filter=1; oldfieldname=date; oldfieldtype=Date} |
| description | TEXT NOT NULL | Description {in_global_search=1; oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| reference_type | VARCHAR(140) | FK → doctype {oldfieldname=reference_type; oldfieldtype=Data} |
| reference_name | VARCHAR(140) | FK via reference_type {oldfieldname=reference_name; oldfieldtype=Data} |
| role | VARCHAR(140) | FK → role {oldfieldname=role; oldfieldtype=Link} |
| assigned_by | VARCHAR(140) | FK → user {ignore_user_permissions=1} |
| sender | VARCHAR(140) | Sender |
| assignment_rule | VARCHAR(140) | FK → assignment_rule {read_only=1} |
| allocated_to | VARCHAR(140) | FK → user {ignore_user_permissions=1; in_global_search=1; in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| description_and_status | Section Break |  |
| column_break_2 | Column Break |  |
| description_section | Section Break |  |
| section_break_6 | Section Break | Reference |
| column_break_10 | Column Break |  |
| assigned_by_full_name | Read Only | Assigned By Full Name |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_todo_name (name)
- INDEX ix_todo_reference_type (name, reference_type)
- INDEX ix_todo_role (name, role)
- INDEX ix_todo_assigned_by (name, assigned_by)
- INDEX ix_todo_assignment_rule (name, assignment_rule)
- INDEX ix_todo_allocated_to (name, allocated_to)

---

30.37 workspace

Description: Workspace — Desk module document. Served by the `core` microservice. Naming: field:label. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace\workspace.py` (+ test file)
- class members (24): before_validate [pending], validate [ported], validate_links [method (not ported)], validate_private_page_is_yours [method (not ported)], validate_shared_page_has_a_module [method (not ported)], get_widget_label_counts [method (not ported)], validate_duplicate_widget_labels [method (not ported)], before_rename [pending], clear_cache [method (not ported)], after_insert [pending], on_update [pending], relabel_sidebar_rows [method (not ported)], resettle_sidebar_rows [method (not ported)], export_workspace [method (not ported)], can_export [method (not ported)], before_export [method (not ported)], on_trash [pending], drop_sidebar_rows [method (not ported)], delete_desktop_icon [method (not ported)], after_delete [method (not ported)], keep_copy_for_restore [method (not ported)], rename_private_workspaces [method (not ported)], get_link_groups [method (not ported)], build_links_table_from_card [method (not ported)]
- whitelisted server methods (9): new_page, save_page, update_page, get_manageable_workspaces, get_workspace_settings, update_workspace_settings, delete_page, get_assignable_modules, set_workspace_module
- module functions (25): disable_saving_as_public, module_page, module_name_is_free, sanitize_content, sanitize_strings, welcome_blocks, make_module_workspace, workspace_payload, can_edit_workspace, get_link_type, get_report_type, ensure_module, triage_module, get_workspace_app, first_module_of_app, add_to_sidebar, add_private_to_sidebar, validate_assignable_module, last_sequence_id, get_page_list, is_workspace_manager, check_workspace_manager, check_layer_keeps_its_owner, has_permission, get_permission_query_conditions

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=field:label · `documentation`=https://docs.frappe.io/framework/user/en/desk/workspace · `editable_grid`=1 · `in_create`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Workspace Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) NOT NULL | unique |
| charts | Table | Child rows → `workspace_chart` |
| shortcuts | Table | Child rows → `workspace_shortcut` |
| restrict_to_domain | VARCHAR(140) | FK → domain {search_index=1} |
| module | VARCHAR(140) NOT NULL | FK → module_def; The module this workspace belongs to. Decides which module's dock entry and sidebar it appears under. {in_standard_filter=1} |
| for_user | VARCHAR(140) | For User |
| hide_custom | TINYINT(1) NOT NULL DEFAULT 0 | Checking this will hide custom doctypes and reports cards in Links section; default 0 |
| links | Table | Child rows → `workspace_link` |
| public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_standard_filter=1; read_only=1; search_index=1} |
| title | VARCHAR(140) NOT NULL | Title |
| parent_page | VARCHAR(140) | FK → workspace |
| content | TEXT | default [] |
| sequence_id | DECIMAL(18,6) | Sequence Id |
| roles | Table | Child rows → `has_role` |
| quick_lists | Table | Child rows → `workspace_quick_list` |
| is_hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| number_cards | Table | Child rows → `workspace_number_card` |
| custom_blocks | Table | Child rows → `workspace_custom_block` |
| indicator_color | VARCHAR(140) | one of: green, cyan, blue, orange, yellow, gray, grey, red, pink, darkgrey, purple, light-blue {depends_on=doc.icon} |
| type | VARCHAR(140) NOT NULL | one of: Workspace, Link, URL; default Workspace |
| link_type | VARCHAR(140) | one of: DocType, Page, Report {depends_on=eval:doc.type=="Link"; mandatory_depends_on=eval:doc.type=="Link"} |
| link_to | VARCHAR(140) | FK via link_type {depends_on=eval:doc.type=="Link"; mandatory_depends_on=eval:doc.type=="Link"} |
| external_link | VARCHAR(140) | External Link {depends_on=eval:doc.type=="URL"; mandatory_depends_on=eval:doc.type=="URL"} |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| module_onboarding | VARCHAR(140) | FK → module_onboarding |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| tab_break_2 | Tab Break | Dashboards |
| column_break_3 | Column Break |  |
| tab_break_15 | Tab Break | Shortcuts |
| tab_break_18 | Tab Break | Link Cards |
| icon | Icon | Icon |
| roles_tab | Tab Break | Roles |
| quick_lists_tab | Tab Break | Quick Lists |
| number_cards_tab | Tab Break | Number Cards |
| custom_blocks_tab | Tab Break | Custom Blocks |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_name (name)
- UNIQUE INDEX uq_workspace_label (label)
- INDEX ix_workspace_restrict_to_domain (name, restrict_to_domain)
- INDEX ix_workspace_restrict_to_domain_search (restrict_to_domain)
- INDEX ix_workspace_module (name, module)
- INDEX ix_workspace_public_search (public)
- INDEX ix_workspace_parent_page (name, parent_page)
- INDEX ix_workspace_module_onboarding (name, module_onboarding)

---

30.38 workspace_sidebar

Description: Workspace Sidebar — Archive of the previous navigation. Nothing reads it at runtime; it is kept as the migration's source so the conversion to module sidebars can be run again.. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_sidebar\workspace_sidebar.py` (+ test file)
- class members (2): validate [pending], refuse_new_rows [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:title · `deprecated`=1 · `documentation`=https://docs.frappe.io/framework/user/en/desk/workspace · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `description`=Archive of the previous navigation. Nothing reads it at runtime; it is kept as the migration's source so the conversion to module sidebars can be run again.

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |
| Desk User | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | unique |
| items | Table | Child rows → `workspace_sidebar_item` {no_copy=1} |
| app | VARCHAR(140) | App {depends_on=eval: doc.standard == 1} |
| for_user | VARCHAR(140) | FK → user |
| module | TEXT | Module |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| module_onboarding | VARCHAR(140) | FK → module_onboarding |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| header_icon | Icon | Header Icon |
| column_break_pukb | Column Break |  |
| section_break_vdyo | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_sidebar_name (name)
- UNIQUE INDEX uq_workspace_sidebar_title (title)
- INDEX ix_workspace_sidebar_for_user (name, for_user)
- INDEX ix_workspace_sidebar_module_onboarding (name, module_onboarding)

---

## Child Tables

30.39 dashboard_chart_field

Description: Dashboard Chart Field — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dashboard_chart_field\dashboard_chart_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| y_field | VARCHAR(140) | Y Field |
| color | VARCHAR(20) | Color |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dashboard_chart_field_name (name)

---

30.40 dashboard_chart_link

Description: Dashboard Chart Link — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dashboard_chart_link\dashboard_chart_link.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| chart | VARCHAR(140) | FK → dashboard_chart {columns=8} |
| width | VARCHAR(140) | one of: Half, Full; default Half |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dashboard_chart_link_name (name)
- INDEX ix_dashboard_chart_link_chart (name, chart)

---

30.41 dock_item

Description: Dock Item — One entry on the dock. `link_type` says what kind of thing it opens, and each kind answers the two questions a click asks -- which page comes up and which shell comes up beside it -- in its own way. A `Sidebar` row *is* the shell: it selects that sidebar and opens its landing route. A `Workspace` row opens a page and derives its shell from the module that owns it. A `URL` row leaves the desk and has no shell at all. Every row also carries its own `icon` and `title`, so the rail reads the way its author wrote it -- blank at an upper layer means inherit. What a row points at *is* its identity, and none of it is stored: re-labelling cannot detach a row from itself, and re-pointing is not an edit but a different row. The same rows at all three layers -- the app's own dock, the site's arrangement and one person's -- told apart by the parent `Dock`, never by the row.. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\dock_item\dock_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `description`=One entry on the dock. `link_type` says what kind of thing it opens, and each kind answers the two questions a click asks -- which page comes up and which shell comes up beside it -- in its own way. A `Sidebar` row *is* the shell: it selects that sidebar and opens its landing route. A `Workspace` row opens a page and derives its shell from the module that owns it. A `URL` row leaves the desk and has no shell at all. Every row also carries its own `icon` and `title`, so the rail reads the way its author wrote it -- blank at an upper layer means inherit. What a row points at *is* its identity, and none of it is stored: re-labelling cannot detach a row from itself, and re-pointing is not an edit but a different row. The same rows at all three layers -- the app's own dock, the site's arrangement and one person's -- told apart by the parent `Dock`, never by the row. · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| link_type | VARCHAR(140) | one of: , Sidebar, Workspace, URL; What kind of thing this entry opens. Spelled the way `Sidebar Item` spells it, so `frappe.ui.sidebar_item.get_route(row)` takes the two page kinds unchanged. `Sidebar` is a value here because a module entry is an entry like any other: it opens the shell, which is the one destination that is not a page. |
| link_to | VARCHAR(140) | FK via link_type; The record this entry opens, in the doctype `link_type` names. A `Sidebar` target need not exist as a document: most modules have a computed base and no `Sidebar` row at all, so a row of that kind names a shell rather than referencing one, which is why link validation on a `Dock` is a deliberate no-op. {depends_on=eval:doc.link_type && doc.link_type != "URL"} |
| url | VARCHAR(140) | Where a web address entry goes. A URL row has no shell and is gated by nothing. {depends_on=eval:doc.link_type == "URL"} |
| title | VARCHAR(140) | How this entry reads on the rail. Required when the row adds and optional when it references, exactly as `icon` is -- and outside the row's identity, so re-labelling can never detach a row from itself. |
| added | TINYINT(1) NOT NULL DEFAULT 0 | This row *is* the entry, rather than an opinion about one a lower layer holds. Stored rather than inferred from the row carrying a body: under partial opinions a reference may carry an icon and no title, so body-presence stops telling the two apart -- and a reference to a row the app has since deleted would resurrect as a label-less button.; default 0 |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | Kept in the row so an explicitly hidden entry stays hidden when its app later adds entries, instead of reappearing because it is simply absent.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| icon | Icon | Icon |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dock_item_name (name)

---

30.42 event_notifications

Description: Event Notifications — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\event_notifications\event_notifications.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) | one of: Notification, Email; default Notification |
| before | INT | Before |
| interval | VARCHAR(140) | Interval |
| time | TIME | Time |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_event_notifications_name (name)

---

30.43 event_participants

Description: Event Participants — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\event_participants\event_participants.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| reference_docname | VARCHAR(140) NOT NULL | FK via reference_doctype |
| email | VARCHAR(140) | Email |
| attending | VARCHAR(140) | one of: , Yes, No, Maybe |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_event_participants_name (name)
- INDEX ix_event_participants_reference_doctype (name, reference_doctype)

---

30.44 form_tour_step

Description: Form Tour Step — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\form_tour_step\form_tour_step.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| description | TEXT NOT NULL | Description {columns=4; ignore_xss_filter=1} |
| fieldname | VARCHAR(140) | Fieldname {depends_on=eval: (!doc.ui_tour && (!doc.is_table_field \|\| (doc.is_table_field && doc.parent_fieldname))); mandatory_depends_on=eval: (!doc.ui_tour)} |
| label | VARCHAR(140) | Label {depends_on=eval:(!doc.ui_tour); read_only=1} |
| position | VARCHAR(140) | one of: Left, Left Center, Left Bottom, Top, Top Center, Top Right, Right, Right Center, Right Bottom, Bottom, Bottom Center, Bottom Right, Mid Center; default Bottom |
| next_step_condition | TEXT | Next Step Condition {depends_on=has_next_condition; oldfieldname=condition} |
| has_next_condition | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(!doc.ui_tour)} |
| fieldtype | VARCHAR(140) | default 0 {depends_on=eval:(!doc.ui_tour); read_only=1} |
| is_table_field | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(!doc.ui_tour)} |
| child_doctype | VARCHAR(140) | Child Doctype {read_only=1} |
| parent_fieldname | VARCHAR(140) | Parent Field {depends_on=eval: (!doc.ui_tour \|\| doc.is_table_field); mandatory_depends_on=is_table_field} |
| ui_tour | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=next_form_tour.ui_tour} |
| element_selector | VARCHAR(140) | CSS selector for the element you want to highlight. {depends_on=eval:(doc.ui_tour); mandatory_depends_on=eval:(doc.ui_tour)} |
| parent_element_selector | VARCHAR(140) | Mozilla doesn't support :has() so you can pass parent selector here as workaround {depends_on=eval:(doc.ui_tour)} |
| next_form_tour | VARCHAR(140) | FK → form_tour {depends_on=eval:(doc.ui_tour)} |
| hide_buttons | TINYINT(1) NOT NULL DEFAULT 0 | Hide Previous, Next and Close button on highlight dialog.; default 0 {depends_on=eval:(doc.ui_tour)} |
| next_on_click | TINYINT(1) NOT NULL DEFAULT 0 | Move to next step when clicked inside highlighted area.; default 0 {depends_on=eval:(doc.ui_tour)} |
| popover_element | TINYINT(1) NOT NULL DEFAULT 0 | when clicked on element it will focus popover if present.; default 0 {depends_on=eval:(doc.ui_tour)} |
| offset_x | INT | default 0 {depends_on=eval:(doc.ui_tour)} |
| offset_y | INT | default 0 {depends_on=eval:(doc.ui_tour)} |
| modal_trigger | TINYINT(1) NOT NULL DEFAULT 0 | Enable if on click opens modal.; default 0 {depends_on=eval:(doc.ui_tour)} |
| ondemand_description | TEXT | Popover or Modal Description {columns=4; depends_on=eval: (doc.popover_element \|\| doc.modal_trigger); ignore_xss_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_2 | Section Break |  |
| section_break_13 | Section Break | Hidden Fields |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_form_tour_step_name (name)
- INDEX ix_form_tour_step_next_form_tour (name, next_form_tour)

---

30.45 global_search_doctype

Description: Global Search DocType — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\global_search_doctype\global_search_doctype.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| configure | Button | Configure |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_global_search_doctype_name (name)
- INDEX ix_global_search_doctype_document_type (name, document_type)

---

30.46 kanban_board_column

Description: Kanban Board Column — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\kanban_board_column\kanban_board_column.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| column_name | VARCHAR(140) | Column Name |
| status | VARCHAR(140) | one of: Active, Archived; default Active |
| indicator | VARCHAR(140) | one of: Blue, Cyan, Gray, Green, Light Blue, Orange, Pink, Purple, Red, Yellow; default Gray |
| order | TEXT | Order |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_kanban_board_column_name (name)

---

30.47 kanban_board_field

Description: Kanban Board Field — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\kanban_board_field\kanban_board_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Field of the board's reference doctype to show on the card. {columns=4} |
| label | VARCHAR(140) | Shown as the field label, or as the icon tooltip when an icon is set. Auto-filled from the field; edit to override. {columns=4} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| icon | Icon | Icon |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_kanban_board_field_name (name)

---

30.48 kanban_board_group_field

Description: Kanban Board Group Field — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\kanban_board_group_field\kanban_board_group_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Select or Link field of the board's reference doctype to group cards by (swimlanes). {columns=6} |
| label | VARCHAR(140) | Shown as the group option's name. Auto-filled from the field; edit to override. {columns=6} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_kanban_board_group_field_name (name)

---

30.49 note_seen_by

Description: Note Seen By — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\note_seen_by\note_seen_by.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) | FK → user {permlevel=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_note_seen_by_name (name)
- INDEX ix_note_seen_by_user (name, user)

---

30.50 notification_subscribed_document

Description: Notification Subscribed Document — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\notification_subscribed_document\notification_subscribed_document.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document | VARCHAR(140) NOT NULL | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_subscribed_document_name (name)
- INDEX ix_notification_subscribed_document_document (name, document)

---

30.51 notification_type_preference

Description: Notification Type Preference — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\notification_type_preference\notification_type_preference.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| notification_type | VARCHAR(140) NOT NULL | FK → notification_type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_type_preference_name (name)
- INDEX ix_notification_type_preference_notification_type (name, notification_type)

---

30.52 number_card_link

Description: Number Card Link — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\number_card_link\number_card_link.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| card | VARCHAR(140) | FK → number_card |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_number_card_link_name (name)
- INDEX ix_number_card_link_card (name, card)

---

30.53 onboarding_permission

Description: Onboarding Permission — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\onboarding_permission\onboarding_permission.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) NOT NULL | FK → role |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_onboarding_permission_name (name)
- INDEX ix_onboarding_permission_role (name, role)

---

30.54 onboarding_step_map

Description: Onboarding Step Map — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\onboarding_step_map\onboarding_step_map.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| step | VARCHAR(140) NOT NULL | FK → onboarding_step |
| is_optional | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_onboarding_step_map_name (name)
- INDEX ix_onboarding_step_map_step (name, step)

---

30.55 sidebar_allowed_item_type

Description: Sidebar Allowed Item Type — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\sidebar_allowed_item_type\sidebar_allowed_item_type.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_type | VARCHAR(140) NOT NULL | FK → sidebar_item_type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sidebar_allowed_item_type_name (name)
- INDEX ix_sidebar_allowed_item_type_item_type (name, item_type)

---

30.56 sidebar_item

Description: Sidebar Item — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\sidebar_item\sidebar_item.py`
- class members (1): __setup__ [method (not ported)]
- module functions (9): set_item_columns, old_columns_edited, set_item_type, set_legacy_columns, as_item_type_columns, item_type_columns, payload_columns, as_payload_shape, as_payload_row

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | Label |
| item_type | VARCHAR(140) | FK → sidebar_item_type; What kind of item this is: DocType, Report, Section, View... The kinds are records apps ship (`Sidebar Item Type`). Rows written before it existed said this with `type` and `link_type`, which import still reads. |
| link_doctype | VARCHAR(140) | FK → doctype; The DocType `Link To` names a record of. Filled from the item type when left blank. {depends_on=eval: doc.link_to \|\| !['URL', 'Section', 'Spacer'].includes(doc.item_type); fetch_from=item_type.target_doctype; fetch_if_empty=1} |
| link_to | VARCHAR(140) | FK via link_doctype {depends_on=eval: !['URL', 'Section', 'Spacer'].includes(doc.item_type)} |
| route | VARCHAR(140) | Path inside the page, e.g. "payroll" opens /desk/<page>/payroll. No leading slash, query or fragment. {depends_on=eval: doc.item_type == "Page"} |
| child | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| indent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.item_type == "Section"} |
| collapsible | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.item_type == "Section"} |
| keep_closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.item_type == "Section"} |
| url | VARCHAR(140) | URL {depends_on=eval: doc.item_type == "URL"} |
| show_arrow | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.indent == 1} |
| filters | TEXT | Filters |
| route_options | TEXT | Route Options |
| navigate_to_tab | VARCHAR(140) | Tab {depends_on=eval: doc.item_type == "DocType" && doc.link_to} |
| open_in_new_tab | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:doc.item_type === "URL";} |
| is_default_module | TINYINT(1) NOT NULL DEFAULT 0 | This module is the linked entity's default home — where it opens when nothing else decides — even when another app defines it. A sidebar that already lists the entity still holds you, so this settles cold entry rather than overriding where you are. Flag what you mean to own: a claim is declarative, so set it on the entities your app is about rather than only where you expect the default to disagree with you. Only an app-shipped sidebar may claim.; default 0 |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | Hide this item. Explicit rather than implied by the row's presence, which is what lets a user's `hidden: 0` un-hide something the site hid.; default 0 |
| added | TINYINT(1) NOT NULL DEFAULT 0 | 0 means this row references a base item: non-empty fields override it, empty fields mean no opinion. 1 means a full item the layer added, rendered as it stands.; default 0 |
| overrides | TEXT | On a customization row: the JSON list of fields this layer sets on the item, so a field not listed follows the layer below. Blank on rows saved before layers stored only their changes, where a non-empty label or icon overrides. |
| anchors | TEXT | On a customization row: an ordered JSON list of where this layer puts the item, each naming after, before or parent_key (a section). The first that resolves wins. A layer whose rows carry this stores only its changes; one whose rows do not is a whole arrangement, resolved as it always was. |
| key | VARCHAR(140) | Which item this row is. On a shipped row, a fixed key the app gives it, such as `leads` or `public_views`: the row is then recognised by it whatever its label or link, so an app may rename a section without detaching what sites and users changed. Blank on a shipped row means it is recognised by its own columns, as before. On a `Custom Sidebar` row, the key of the item a reference names when its columns cannot: a fixed key, or the hash of an unlinked row's type and label. {read_only=1} |
| type | VARCHAR(140) | one of: Link, Section Break, Spacer; What this row was before item types: Link, Section Break or Spacer. Kept filled from Item Type on every save and import, for code that reads it from a stored row; can be removed on develop with the retired batch in frappe/desk/RETIRING.md.; default Link {read_only=1} |
| link_type | VARCHAR(140) | one of: DocType, Page, Report, Workspace, Dashboard, URL; The kind of link this row was before item types. Blank for an item type with no old equivalent, such as View. Kept filled from Item Type on every save and import, for code that reads it from a stored row; can be removed on develop with the retired batch in frappe/desk/RETIRING.md.; default DocType {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| icon | Icon | Icon |
| details_section | Section Break | Details |
| column_break_krzu | Column Break |  |
| display_section | Section Break | Display |
| collapsible_column | Column Break | Collapsible |
| column_break_jexf | Column Break |  |
| section_break_whjq | Section Break |  |
| filter_area | HTML | Filter Area |
| customization_section | Section Break | Customization |
| provenance_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sidebar_item_name (name)
- INDEX ix_sidebar_item_item_type (name, item_type)
- INDEX ix_sidebar_item_link_doctype (name, link_doctype)

---

30.57 system_health_report_errors

Description: System Health Report Errors — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_health_report_errors\system_health_report_errors.py`
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title |
| occurrences | INT | Occurrences |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_health_report_errors_name (name)

---

30.58 system_health_report_failing_jobs

Description: System Health Report Failing Jobs — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_health_report_failing_jobs\system_health_report_failing_jobs.py`
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| scheduled_job_type | VARCHAR(140) | FK → scheduled_job_type |
| failure_rate | DECIMAL(18,6) | Failure Rate |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_health_report_failing_jobs_name (name)
- INDEX ix_system_health_report_failing_jobs_scheduled_job_type (name, scheduled_job_type)

---

30.59 system_health_report_queue

Description: System Health Report Queue — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_health_report_queue\system_health_report_queue.py`
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| queue | VARCHAR(140) | Queue |
| pending_jobs | INT | Pending Jobs |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_health_report_queue_name (name)

---

30.60 system_health_report_tables

Description: System Health Report Tables — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_health_report_tables\system_health_report_tables.py`
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| table | VARCHAR(140) | Table |
| size | DECIMAL(18,6) | Size (MB) |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_health_report_tables_name (name)

---

30.61 system_health_report_workers

Description: System Health Report Workers — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\system_health_report_workers\system_health_report_workers.py`
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| queues | VARCHAR(140) | Queues |
| count | INT | Count |
| utilization | DECIMAL(18,6) | Utilization |
| failed_jobs | INT | Failed Jobs |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_health_report_workers_name (name)

---

30.62 tag_app

Description: Tag App — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\tag_app\tag_app.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `link_display_mode`=Search · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| app_name | VARCHAR(140) NOT NULL | App Name |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tag_app_name (name)

---

30.63 workspace_chart

Description: Workspace Chart — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_chart\workspace_chart.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| chart_name | VARCHAR(140) NOT NULL | FK → dashboard_chart |
| label | VARCHAR(140) | Label |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_chart_name (name)
- INDEX ix_workspace_chart_chart_name (name, chart_name)

---

30.64 workspace_custom_block

Description: Workspace Custom Block — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_custom_block\workspace_custom_block.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| custom_block_name | VARCHAR(140) | FK → custom_html_block |
| label | VARCHAR(140) | Label |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_custom_block_name (name)
- INDEX ix_workspace_custom_block_custom_block_name (name, custom_block_name)

---

30.65 workspace_link

Description: Workspace Link — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_link\workspace_link.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) NOT NULL | one of: Link, Card Break; default Link |
| label | VARCHAR(140) NOT NULL | Label |
| icon | VARCHAR(140) | Icon {depends_on=eval:doc.type == "Card Break"} |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.type == "Card Break"} |
| link_type | VARCHAR(140) | one of: DocType, Page, Report {mandatory_depends_on=eval:doc.type=="Link"; read_only_depends_on=eval:doc.type!="Link"} |
| link_to | VARCHAR(140) | FK via link_type {mandatory_depends_on=eval:doc.type=="Link"; read_only_depends_on=eval:doc.type!="Link"} |
| doctype_layout | VARCHAR(140) | FK → doctype_layout; Apply a specific layout when opening this DocType link {depends_on=eval:doc.link_type == "DocType"} |
| dependencies | VARCHAR(140) | Dependencies |
| only_for | VARCHAR(140) | FK → country |
| onboard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_query_report | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.link_type == "Report"} |
| link_count | INT | Link Count {depends_on=eval:doc.type == "Card Break"} |
| description | TEXT | Description {depends_on=eval:doc.type == "Card Break"; max_height=7rem} |
| report_ref_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| link_details_section | Section Break | Link Details |
| column_break_7 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_link_name (name)
- INDEX ix_workspace_link_doctype_layout (name, doctype_layout)
- INDEX ix_workspace_link_only_for (name, only_for)
- INDEX ix_workspace_link_report_ref_doctype (name, report_ref_doctype)

---

30.66 workspace_number_card

Description: Workspace Number Card — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_number_card\workspace_number_card.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| number_card_name | VARCHAR(140) NOT NULL | FK → number_card |
| label | VARCHAR(140) | Label |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_number_card_name (name)
- INDEX ix_workspace_number_card_number_card_name (name, number_card_name)

---

30.67 workspace_quick_list

Description: Workspace Quick List — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_quick_list\workspace_quick_list.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype |
| label | VARCHAR(140) NOT NULL | Label |
| quick_list_filter | TEXT | Quick List Filter |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_1 | Column Break |  |
| section_break_4 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_quick_list_name (name)
- INDEX ix_workspace_quick_list_document_type (name, document_type)

---

30.68 workspace_shortcut

Description: Workspace Shortcut — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_shortcut\workspace_shortcut.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) NOT NULL | one of: DocType, Report, Page, Dashboard, URL |
| link_to | VARCHAR(140) | FK via type {depends_on=eval:doc.type != "URL"} |
| doc_view | VARCHAR(140) | one of: , List, Report Builder, Dashboard, Tree, New, Calendar, Kanban, Image; Which view of the associated DocType should this shortcut take you to? {depends_on=eval:doc.type == "DocType"} |
| label | VARCHAR(140) NOT NULL | Label |
| icon | VARCHAR(140) | Icon {depends_on=eval:frappe.boot.developer_mode} |
| restrict_to_domain | VARCHAR(140) | FK → domain {depends_on=eval:frappe.boot.developer_mode} |
| stats_filter | TEXT | Count Filter |
| color | VARCHAR(20) | Color |
| format | VARCHAR(140) | For example: {} Open |
| url | VARCHAR(140) | URL {depends_on=eval:doc.type == "URL"} |
| kanban_board | VARCHAR(140) | FK → kanban_board {depends_on=eval:doc.doc_view == "Kanban"} |
| report_ref_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_5 | Section Break | Count Filter |
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_shortcut_name (name)
- INDEX ix_workspace_shortcut_restrict_to_domain (name, restrict_to_domain)
- INDEX ix_workspace_shortcut_kanban_board (name, kanban_board)
- INDEX ix_workspace_shortcut_report_ref_doctype (name, report_ref_doctype)

---

30.69 workspace_sidebar_item

Description: Workspace Sidebar Item — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\desk\doctype\workspace_sidebar_item\workspace_sidebar_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) | one of: Link, Section Break, Spacer, Sidebar Item Group; default Link |
| label | VARCHAR(140) | Label |
| link_type | VARCHAR(140) | one of: DocType, Page, Report, Workspace, Dashboard, URL; default DocType {depends_on=eval: doc.type == 'Link'} |
| link_to | VARCHAR(140) | FK via link_type {depends_on=eval: doc.link_type != "URL" && doc.type == 'Link'} |
| child | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| indent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.type == "Section Break"} |
| collapsible | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.type == "Section Break"} |
| keep_closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.type == "Section Break"} |
| url | VARCHAR(140) | URL {depends_on=eval: doc.link_type == "URL"} |
| show_arrow | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.indent == 1} |
| filters | TEXT | Filters |
| route_options | TEXT | Route Options |
| navigate_to_tab | VARCHAR(140) | Tab {depends_on=eval: doc.link_type == "DocType" && doc.link_to} |
| open_in_new_tab | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:doc.link_type === "URL";} |
| default_workspace | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| icon | Icon | Icon |
| details_section | Section Break | Details |
| column_break_krzu | Column Break |  |
| display_section | Section Break | Display |
| collapsible_column | Column Break | Collapsible |
| column_break_jexf | Column Break |  |
| section_break_whjq | Section Break |  |
| filter_area | HTML | Filter Area |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workspace_sidebar_item_name (name)

---
