# SECTION 36: STUDIO — Data Model

> ERPNext-MERN · 7 tables (4 standalone + 3 child)

36.1 studio_app

Description: Studio App — Studio module document. Served by the `core` microservice. Naming: field:app_name.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_app\studio_app.py` (+ test file)
- class members (46): render [method (not ported)], can_render_for_guest [method (not ported)], can_render [method (not ported)], find_app_for_path [method (not ported)], update_context [method (not ported)], use_studio_renderer [method (not ported)], is_preview [method (not ported)], get_context [method (not ported)], get_router_file [method (not ported)], get_boot [method (not ported)], autoname [pending], folder_name [method (not ported)], is_published [method (not ported)], is_website_published [method (not ported)], pages [method (not ported)], components [method (not ported)], standard_pages [method (not ported)], before_insert [pending], validate [pending], on_update [pending], on_trash [pending], delete_app_folder [method (not ported)], delete_app_build [method (not ported)], get_build_path [method (not ported)], before_rename [pending], after_rename [pending], move_export_to [method (not ported)], generate_app_build [method (not ported)], build_app_bundle [method (not ported)], publish_app [method (not ported)], unpublish_app [method (not ported)], get_assets_from_manifest [method (not ported)], enable_app_export [method (not ported)], get_discarded_export_files [method (not ported)], disable_app_export [method (not ported)], export_app [method (not ported)], create_app_folder [method (not ported)], write_tsconfig [method (not ported)], export_studio_pages [method (not ported)], collect_files [method (not ported)], read_exported_file [method (not ported)], write_files [method (not ported)], write_exported_files [method (not ported)], find_vue_component [method (not ported)], resolve_file_path [method (not ported)], get_folder_path [method (not ported)]
- module functions (8): get_desktop_apps, validate_app_name, move_folder, resolve_imports, resolve_module, custom_vue_component_names, get_vite_dev_server_port, get_vite_dev_server_host

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:app_name · `beta`=1 · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"Studio Page","link_fieldname":"studio_app"},{"link_doctype":"Studio App File","link_fieldname":"studio_app"}] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=app_title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| route | VARCHAR(140) | Route {in_standard_filter=1} |
| app_home | VARCHAR(140) | FK → studio_page |
| favicon | VARCHAR(500) | Shown in the browser tab and as the app's icon on the desktop. Use a square PNG or SVG |
| show_on_desktop | TINYINT(1) NOT NULL DEFAULT 0 | Show this app on the desktop and in the app switcher; default 1 |
| app_name | VARCHAR(140) | unique |
| app_title | VARCHAR(140) NOT NULL | App Title |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| frappe_app | VARCHAR(140) | Frappe App (for export) {depends_on=is_standard; mandatory_depends_on=is_standard} |
| folder_name | VARCHAR(140) | The folder of the app in the studio folder of its Frappe app {is_virtual=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_aroi | Column Break |  |
| export_section | Section Break | Export |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_app_name (name)
- INDEX ix_studio_app_app_home (name, app_home)
- UNIQUE INDEX uq_studio_app_app_name (app_name)

---

36.2 studio_app_file

Description: Studio App File — Studio module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_app_file\studio_app_file.py`
- class members (4): validate [pending], validate_unique_path [method (not ported)], on_update [pending], after_delete [method (not ported)]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `autoname`=hash · `beta`=1 · `grid_page_length`=50 · `link_display_mode`=Search · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=file_path · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| studio_app | VARCHAR(140) NOT NULL | FK → studio_app {in_standard_filter=1; search_index=1} |
| file_path | VARCHAR(140) NOT NULL | File Path {length=255} |
| content | TEXT | Content {ignore_xss_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_app_file_name (name)
- INDEX ix_studio_app_file_studio_app (name, studio_app)
- INDEX ix_studio_app_file_studio_app_search (studio_app)

---

36.3 studio_component

Description: Studio Component — Studio module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_component\studio_component.py` (+ test file)
- class members (22): autoname [pending], before_export [method (not ported)], before_validate [pending], validate [pending], validate_legacy_inputs [method (not ported)], validate_no_app_dependencies [method (not ported)], set_app [method (not ported)], get_usages [method (not ported)], is_in_blocks [method (not ported)], validate_not_used [method (not ported)], before_rename [pending], after_rename [pending], rename_references [method (not ported)], get_referencing_docs [method (not ported)], on_update [pending], on_trash [pending], export_to_folder [method (not ported)], write_script_file [method (not ported)], get_script_file_path [method (not ported)], get_file_stem [method (not ported)], get_export_folders [method (not ported)], delete_files [method (not ported)]
- module functions (14): rename_component_files, rename_component_in_blocks, get_app_vue_components, validate_component_id, delete_component_files, mark_components_standard, get_input_values, get_component_name, get_component_id, find_component, get_components_for_blocks, extract_component_names, get_nested_component_names, fetch_component_batch

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `beta`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By script · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=component_name

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| component_name | VARCHAR(140) | Component Name |
| component_id | VARCHAR(140) | Component ID {no_copy=1; read_only=1} |
| inputs | Table | Child rows → `studio_component_input` {read_only=1} |
| block | TEXT | Block {ignore_xss_filter=1} |
| is_disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | Exported to the app's files; default 0 {no_copy=1; read_only=1} |
| script | TEXT | The script of the component. Its default export declares the props, the emits and the setup function, as in a Vue component. |
| studio_app | VARCHAR(140) | FK → studio_app; The app that owns the component. A component without an app is available in every app. {search_index=1; set_only_once=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| interface_tab | Tab Break | Interface |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_component_name (name)
- INDEX ix_studio_component_studio_app (name, studio_app)
- INDEX ix_studio_component_studio_app_search (studio_app)

---

36.4 studio_page

Description: Studio Page — Studio module document. Served by the `core` microservice. Naming: field:page_name.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_page\studio_page.py` (+ test file)
- class members (43): autoname [pending], before_insert [pending], after_insert [pending], before_validate [pending], validate [pending], validate_page_title [method (not ported)], on_update [pending], export_page [method (not ported)], export_script_to_file [method (not ported)], write_script_file [method (not ported)], restore_script_from_file [method (not ported)], get_copy [method (not ported)], get_dependencies [method (not ported)], get_app_files [method (not ported)], get_app [method (not ported)], get_script_source [method (not ported)], has_script_file [method (not ported)], relocate_on_retitle [method (not ported)], has_blocks [method (not ported)], on_trash [pending], validate_variables [method (not ported)], process_resources [method (not ported)], validate_resources [method (not ported)], set_resource_json_fields [method (not ported)], before_export [method (not ported)], before_import [method (not ported)], get_export_docname [method (not ported)], save_draft [method (not ported)], save_page_field [method (not ported)], reject_if_stale [method (not ported)], publish [method (not ported)], get_unresolved_variants [method (not ported)], unpublish [method (not ported)], revert [method (not ported)], validate_export_stem_is_free [method (not ported)], validate_route_is_free [method (not ported)], get_folder_path [method (not ported)], export_components [method (not ported)], delete_unused_component_files [method (not ported)], get_components [method (not ported)], get_component_folder_path [method (not ported)], get_file_name [method (not ported)], get_script_file_path [method (not ported)]
- module functions (7): get_blocks, keep_variant, keep_component_variant, replace_variants_block, child_lists, get_app_page, get_page

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:page_name · `beta`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=page_title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| page_name | VARCHAR(140) | unique |
| page_title | VARCHAR(140) | Title {in_standard_filter=1} |
| tab_title | VARCHAR(140) | Defaults to the page title. Use {{ }} for dynamic data {ignore_xss_filter=1} |
| route | VARCHAR(140) | Route {ignore_xss_filter=1; in_standard_filter=1} |
| blocks | TEXT | Blocks {ignore_xss_filter=1} |
| published | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_standard_filter=1} |
| allow_guest | TINYINT(1) NOT NULL DEFAULT 0 | Render this page for logged-out visitors. Its layout and script become publicly readable; data it fetches depends on the data source permissions; default 0 {in_standard_filter=1} |
| draft_blocks | TEXT | Draft Blocks {ignore_xss_filter=1} |
| resources | Table | Child rows → `studio_page_resource` |
| variables | Table | Child rows → `studio_page_variable` |
| studio_app | VARCHAR(140) | FK → studio_app {in_standard_filter=1; search_index=1} |
| script | TEXT | Page Script |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=studio_app.is_standard; read_only=1} |
| frappe_app | VARCHAR(140) | Frappe App (for export) {depends_on=is_standard; fetch_from=studio_app.frappe_app; mandatory_depends_on=is_standard; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_zpqw | Column Break |  |
| section_break_qtyt | Section Break |  |
| data_tab | Tab Break | Data |
| scripts_tab | Tab Break | Scripts |
| export_tab | Tab Break | Export |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_page_name (name)
- UNIQUE INDEX uq_studio_page_page_name (page_name)
- INDEX ix_studio_page_studio_app (name, studio_app)
- INDEX ix_studio_page_studio_app_search (studio_app)

---

## Child Tables

36.5 studio_component_input

Description: Studio Component Input — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_component_input\studio_component_input.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| input_name | VARCHAR(140) NOT NULL | Input Name |
| type | VARCHAR(140) NOT NULL | Type |
| description | TEXT | Description |
| options | TEXT | Options |
| required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default | TEXT | Default Value {max_height=100px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_lmzs | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_component_input_name (name)

---

36.6 studio_page_resource

Description: Studio Page Resource — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_page_resource\studio_page_resource.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| resource_type | VARCHAR(140) NOT NULL | one of: Document List, Document, API Resource |
| fields | JSON | Fields {max_height=100px} |
| document_type | VARCHAR(140) | FK → doctype |
| document_name | VARCHAR(140) | Document Name {depends_on=eval:!doc.fetch_document_using_filters} |
| url | VARCHAR(140) | API URL |
| method | VARCHAR(140) | one of: GET, POST, PUT, DELETE; default GET |
| params | JSON | API Parameters {max_height=100px} |
| transform | TEXT | Transform |
| filters | JSON | Filters {max_height=100px} |
| limit | INT | Limit {depends_on=eval:doc.resource_type=='Document List'} |
| whitelisted_methods | JSON | Whitelisted Methods {max_height=100px} |
| fetch_document_using_filters | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| resource_name | VARCHAR(140) NOT NULL | Resource Name {in_standard_filter=1} |
| sort_field | VARCHAR(140) | Sort Field |
| sort_order | VARCHAR(140) | one of: , ASC, DESC |
| on_success | TEXT | On Success |
| on_error | TEXT | On Error |
| auto | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| document_resource_section | Section Break | Document Resource |
| api_resource_section | Section Break | API Resource |
| column_break_cvbv | Column Break |  |
| transform_section | Section Break |  |
| section_break_jlam | Section Break |  |
| column_break_mkdu | Column Break |  |
| on_success_error_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_page_resource_name (name)
- INDEX ix_studio_page_resource_document_type (name, document_type)

---

36.7 studio_page_variable

Description: Studio Page Variable — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\studio\doctype\studio_page_variable\studio_page_variable.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| variable_name | VARCHAR(140) NOT NULL | Variable Name |
| variable_type | VARCHAR(140) | one of: String, Number, Boolean, Object |
| initial_value | TEXT | Initial Value {max_height=150px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_studio_page_variable_name (name)

---
