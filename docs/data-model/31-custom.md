# SECTION 31: CUSTOM — Data Model

> ERPNext-MERN · 5 tables (4 standalone + 1 child)

31.1 client_script

Description: Client Script — Adds a custom client script to a DocType. Served by the `core` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\custom\doctype\client_script\client_script.py` (+ test file)
- class members (2): on_update [pending], on_trash [pending]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=Prompt · `description`=Adds a custom client script to a DocType · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/user/en/desk/scripting/client-script · `icon`=fa fa-glass · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| dt | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1; oldfieldname=dt; oldfieldtype=Link; set_only_once=1} |
| script | TEXT | Script {oldfieldname=script; oldfieldtype=Code} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| view | VARCHAR(140) | one of: List, Form; default Form {set_only_once=1} |
| module | VARCHAR(140) | FK → module_def |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sample | HTML | Sample |
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_client_script_name (name)
- INDEX ix_client_script_dt (name, dt)
- INDEX ix_client_script_module (name, module)

---

31.2 custom_field

Description: Custom Field — Adds a custom field to a DocType. Served by the `core` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\custom\doctype\custom_field\custom_field.py` (+ test file)
- class members (9): autoname [ported], set_fieldname [method (not ported)], before_insert [pending], validate [ported], on_update [pending], on_trash [pending], validate_insert_after [method (not ported)], get_permission_log_options [method (not ported)], process_field_update [method (not ported)]
- whitelisted server methods (2): get_fields_label, rename_fieldname
- module functions (6): create_custom_field_if_values_exist, create_custom_field, create_custom_fields, get_existing_custom_fields, _update_fieldname_references, delete_custom_fields

Doc meta: `actions`=[] · `allow_import`=1 · `description`=Adds a custom field to a DocType · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/user/en/basics/doctypes/customize · `grid_page_length`=50 · `icon`=fa fa-glass · `link_display_mode`=Search · `links`=[] · `row_format`=Dynamic · `search_fields`=dt,label,fieldtype,options · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| dt | VARCHAR(140) NOT NULL | FK → doctype {bold=1; in_filter=1; in_standard_filter=1; oldfieldname=dt; oldfieldtype=Link; search_index=1} |
| label | VARCHAR(140) | Label {bold=1; in_filter=1; length=255; no_copy=1; oldfieldname=label; oldfieldtype=Data} |
| fieldname | VARCHAR(140) | Fieldname {in_standard_filter=1; no_copy=1; oldfieldname=fieldname; oldfieldtype=Data; read_only=1} |
| insert_after | VARCHAR(140) | Select the label after which you want to insert new field. {no_copy=1; oldfieldname=insert_after; oldfieldtype=Select} |
| fieldtype | VARCHAR(140) NOT NULL | one of: Autocomplete, Attach, Attach Image, Attachment Gallery, Barcode, Button, Check, Code, Color, Column Break, Currency, Data, Date, Datetime, Duration, Dynamic Link, Float, Fold, Geolocation, Heading, HTML, HTML Editor, Icon, Image, Int, JSON, Link, Long Text, Markdown Editor, Password, Percent, Phone, Read Only, Rating, Section Break, Select, Signature, Small Text, Tab Break, Table, Table MultiSelect, Text, Text Editor, Time, Vue Component; default Data {bold=1; in_filter=1; oldfieldname=fieldtype; oldfieldtype=Select; sort_options=1} |
| precision | VARCHAR(140) | one of: , 0, 1, 2, 3, 4, 5, 6, 7, 8, 9; Set non-standard precision for a Float or Currency field {depends_on=eval:in_list(["Float", "Currency", "Percent"], doc.fieldtype)} |
| options | TEXT | Options {ignore_xss_filter=1; oldfieldname=options; oldfieldtype=Text} |
| fetch_from | TEXT | Fetch From |
| fetch_if_empty | TINYINT(1) NOT NULL DEFAULT 0 | If unchecked, the value will always be re-fetched on save.; default 0 |
| collapsible | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=="Section Break"} |
| collapsible_depends_on | TEXT | Collapsible Depends On {depends_on=eval:doc.fieldtype=="Section Break"} |
| default | TEXT | Default Value {ignore_xss_filter=1; oldfieldname=default; oldfieldtype=Text} |
| depends_on | TEXT | Depends On {length=255} |
| description | TEXT | Field Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| permlevel | INT | default 0 {oldfieldname=permlevel; oldfieldtype=Int} |
| width | VARCHAR(140) | Width {oldfieldname=width; oldfieldtype=Data} |
| columns | INT | Number of columns for a field in a List View or a Grid (Total Columns should be less than 11) |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=reqd; oldfieldtype=Check} |
| unique | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!frappe.model.no_value_type.includes(doc.fieldtype)} |
| is_virtual | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Link'} |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| ignore_user_permissions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype==="Link"} |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| print_hide | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=print_hide; oldfieldtype=Check} |
| print_hide_if_no_value | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Int", "Float", "Currency", "Percent"].indexOf(doc.fieldtype)!==-1} |
| print_width | VARCHAR(140) | Print Width {no_copy=1; print_hide=1} |
| alignment | VARCHAR(140) | one of: , Left, Center, Right {depends_on=eval:['Data', 'Int', 'Float', 'Currency', 'Percent'].includes(doc.fieldtype)} |
| no_copy | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=no_copy; oldfieldtype=Check} |
| ignore_versioning | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.is_virtual} |
| allow_on_submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=allow_on_submit; oldfieldtype=Check} |
| in_list_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| in_standard_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| in_global_search | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(["Data", "Select", "Table", "Text", "Text Editor", "Link", "Small Text", "Long Text", "Read Only", "Heading", "Dynamic Link"].indexOf(doc.fieldtype) !== -1)} |
| bold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| report_hide | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=report_hide; oldfieldtype=Check} |
| search_index | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| ignore_xss_filter | TINYINT(1) NOT NULL DEFAULT 0 | Don't HTML Encode HTML tags like &lt;script&gt; or just characters like &lt; or &gt;, as they could be intentionally used in this field; default 0 |
| translatable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:['Data', 'Select', 'Text', 'Small Text', 'Text Editor'].includes(doc.fieldtype)} |
| length | INT | Length {depends_on=eval:in_list(['Data', 'Link', 'Dynamic Link', 'Password', 'Select', 'Read Only', 'Attach', 'Attach Image', 'Int', 'Float', 'Currency', 'Percent'], doc.fieldtype)} |
| mandatory_depends_on | TEXT | Mandatory Depends On {length=255} |
| read_only_depends_on | TEXT | Read Only Depends On {length=255} |
| allow_in_quick_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Tab Break', 'Table', 'Attachment Gallery'].includes(doc.fieldtype)} |
| allow_bulk_edit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.fieldtype == "Table"} |
| in_preview | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!in_list(['Table', 'Table MultiSelect'], doc.fieldtype);} |
| hide_seconds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Duration'} |
| hide_days | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Duration'} |
| hide_border | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Section Break'} |
| non_negative | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(["Int", "Float", "Currency"], doc.fieldtype)} |
| min_value | DECIMAL(18,6) | Min Value {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| max_value | DECIMAL(18,6) | Max Value {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| module | VARCHAR(140) | FK → module_def |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| is_app_disabled | TINYINT(1) NOT NULL DEFAULT 0 | Set while owner app is disabled.; default 0 {read_only=1} |
| sort_options | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.fieldtype === 'Select'} |
| link_filters | JSON | Filters applied to Link queries and Attachment Gallery files. {depends_on=eval:["Attachment Gallery", "Link"].includes(doc.fieldtype)} |
| show_dashboard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| placeholder | VARCHAR(140) | Placeholder |
| button_color | VARCHAR(140) | one of: , Default, Primary, Info, Success, Warning, Danger {depends_on=eval:doc.fieldtype==="Button"} |
| set_only_once | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| mask | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Select", "Read Only", "Phone", "Percent", "Password", "Link", "Int", "Float", "Dynamic Link", "Duration", "Datetime", "Currency", "Data", "Date"].includes(doc.fieldtype)} |
| make_attachment_public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:['Attach', 'Attach Image', 'Attachment Gallery'].includes(doc.fieldtype)} |
| remember_last_selected_value | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.fieldtype == 'Link')} |
| in_import_template | TINYINT(1) NOT NULL DEFAULT 0 | Enable this option to include the field in the data import template; default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| label_help | HTML | Label Help |
| column_break_6 | Column Break |  |
| options_help | HTML | Options Help |
| section_break_11 | Section Break |  |
| properties | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_field_name (name)
- INDEX ix_custom_field_dt (name, dt)
- INDEX ix_custom_field_dt_search (dt)
- INDEX ix_custom_field_module (name, module)

---

31.3 customize_form

Description: Customize Form — Custom module document. Served by the `core` microservice. Single (one-row settings) document. Naming: DL.####. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\custom\doctype\customize_form\customize_form.py` (+ test file)
- class members (29): on_update [pending], fetch_to_customize [method (not ported)], validate_doctype [method (not ported)], load_properties [method (not ported)], create_auto_repeat_custom_field_if_required [method (not ported)], get_name_translation [method (not ported)], set_name_translation [method (not ported)], clear_existing_doc [method (not ported)], save_customization [method (not ported)], set_property_setters [method (not ported)], set_property_setter_for_field_order [method (not ported)], set_property_setters_for_doctype [method (not ported)], set_property_setters_for_docfield [method (not ported)], allow_property_change [method (not ported)], set_property_setters_for_actions_and_links [method (not ported)], update_order_property_setter [method (not ported)], clear_removed_items [method (not ported)], update_custom_fields [method (not ported)], add_custom_field [method (not ported)], update_in_custom_field [method (not ported)], delete_custom_fields [method (not ported)], make_property_setter [method (not ported)], get_existing_property_value [method (not ported)], validate_fieldtype_change [method (not ported)], validate_fieldtype_length [method (not ported)], reset_to_defaults [method (not ported)], reset_layout [method (not ported)], trim_table [method (not ported)], allow_fieldtype_change [method (not ported)]
- whitelisted server methods (2): get_orphaned_columns, get_link_filters_from_doc_without_customisations
- module functions (2): reset_customization, is_standard_or_system_generated_field

Doc meta: `actions`=[] · `autoname`=DL.#### · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/customize-form · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=fa fa-glass · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `naming_rule`=Expression (old style) · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=doc_type · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_rule | VARCHAR(140) | one of: , Set by user, By fieldname, By "Naming Series" field, Expression, Expression (old style), Random, By script {length=40} |
| doc_type | VARCHAR(140) | FK → doctype |
| label | VARCHAR(140) | Change Label (via Custom Translation) |
| default_print_format | VARCHAR(140) | FK → print_format |
| max_attachments | INT | Max Attachments |
| hide_toolbar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_copy | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| istable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| editable_grid | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=istable} |
| quick_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| track_changes | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| title_field | VARCHAR(140) | Use this fieldname to generate title |
| image_field | VARCHAR(140) | Must be of type "Attach Image" |
| search_fields | VARCHAR(140) | Fields separated by comma (,) will be included in the "Search By" list of Search dialog box |
| sort_field | VARCHAR(140) | Sort Field |
| sort_order | VARCHAR(140) | one of: ASC, DESC |
| fields | Table | Child rows → `customize_form_field` {allow_bulk_edit=1} |
| track_views | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_auto_repeat | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_import | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_bulk_edit | TINYINT(1) NOT NULL DEFAULT 0 | Enable bulk edit for child table fields in Form view.; default 1 {depends_on=istable} |
| subject_field | VARCHAR(140) | Subject Field {depends_on=email_append_to} |
| sender_field | VARCHAR(140) | Sender Email Field {depends_on=email_append_to; mandatory_depends_on=email_append_to} |
| email_append_to | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_preview_popup | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| links | Table | Child rows → `doctype_link` |
| actions | Table | Child rows → `doctype_action` |
| default_email_template | VARCHAR(140) | FK → email_template |
| autoname | VARCHAR(140) | Naming Options: <ol><li><b>field:[fieldname]</b> - By Field</li><li><b>naming_series:</b> - By Naming Series (field called naming_series must be present)</li><li><b>Prompt</b> - Prompt user for a name</li><li><b>[series]</b> - Series by prefix (separated by a dot); for example PRE.#####</li> <li><b>format:EXAMPLE-{MM}morewords{fieldname1}-{fieldname2}-{#####}</b> - Replace all braced words (fieldnames, date words (DD, MM, YY), series) with their value. Outside braces, any characters can be used.</li></ol> |
| states | Table | Child rows → `doctype_state` |
| show_title_field_in_link | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| translated_doctype | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| link_display_mode | VARCHAR(140) | one of: Search, Select; How Link fields to this DocType load their options. Search: fetch matches as the user types. Select: load the whole list once, without a search box (for short lists). Works only with Enable Combobox Fields (Beta) on in System Settings.; default Search |
| show_image_in_link | TINYINT(1) NOT NULL DEFAULT 0 | Show the Image Field as an avatar in Link field dropdowns. Works only with Enable Combobox Fields (Beta) on in System Settings.; default 0 {depends_on=eval:doc.image_field} |
| make_attachments_public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.force_private_attachments} |
| force_private_attachments | TINYINT(1) NOT NULL DEFAULT 0 | All files attached to this DocType must be private; default 0 |
| queue_in_background | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this will submit documents in background; default 0 |
| default_view | VARCHAR(140) | Default View |
| force_re_route_to_default_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=default_view} |
| is_calendar_and_gantt | TINYINT(1) NOT NULL DEFAULT 0 | Enables Calendar and Gantt views.; default 0 |
| link_filters | JSON | Link Filters |
| sender_name_field | VARCHAR(140) | Sender Name Field {depends_on=email_append_to} |
| grid_page_length | INT | Grid Page Length {depends_on=istable; non_negative=1} |
| protect_attached_files | TINYINT(1) NOT NULL DEFAULT 0 | Users are only able to delete attached files if the document is either in draft or if the document is canceled and they are also able to delete the document.; default 0 |
| enable_upload_first_workflow | TINYINT(1) NOT NULL DEFAULT 0 | Allow users to upload documents first and attach them to a new document using the Upload First workflow.; default 0 {depends_on=eval:!doc.istable} |
| recipient_account_field | VARCHAR(140) | Recipient Account Field {depends_on=email_append_to} |
| rows_threshold_for_grid_search | INT | Rows Threshold for Grid Search {depends_on=istable; non_negative=1} |
| show_name_in_global_search | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (18) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| properties | Section Break |  |
| column_break_5 | Column Break |  |
| section_break_8 | Section Break | List Settings |
| column_break_10 | Column Break |  |
| fields_section_break | Section Break | Fields |
| view_settings_section | Section Break | View Settings |
| column_break_29 | Column Break |  |
| email_settings_section | Section Break | Email Settings |
| document_links_section | Section Break | Document Links |
| document_actions_section | Section Break | Document Actions |
| column_break_26 | Column Break |  |
| naming_section | Section Break | Naming |
| document_states_section | Section Break | Document States |
| form_settings_section | Section Break | Form Settings |
| column_break_21 | Column Break |  |
| form_builder | HTML | Form Builder |
| form_tab | Tab Break | Form |
| details_tab | Tab Break | Details |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customize_form_name (name)
- INDEX ix_customize_form_doc_type (name, doc_type)
- INDEX ix_customize_form_default_print_format (name, default_print_format)
- INDEX ix_customize_form_default_email_template (name, default_email_template)

---

31.4 property_setter

Description: Property Setter — Property Setter overrides a standard DocType or Field property. Served by the `core` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\custom\doctype\property_setter\property_setter.py` (+ test file)
- class members (7): autoname [ported], validate [ported], on_trash [pending], validate_fieldtype_change [method (not ported)], validate_decimal_length [method (not ported)], on_update [pending], get_permission_log_options [method (not ported)]
- module functions (4): make_property_setter, delete_property_setter, bulk_delete_property_setters, _delete_property_setters

Doc meta: `actions`=[] · `description`=Property Setter overrides a standard DocType or Field property · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/user/en/basics/doctypes/customize · `icon`=fa fa-glass · `index_web_pages_for_search`=1 · `links`=[] · `search_fields`=doc_type,property · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doctype_or_field | VARCHAR(140) NOT NULL | one of: , DocField, DocType, DocType Link, DocType Action, DocType State {in_standard_filter=1; read_only_depends_on=eval:!doc.__islocal} |
| value | TEXT | New value to be set |
| doc_type | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1; search_index=1} |
| field_name | VARCHAR(140) | ID (name) of the entity whose property is to be set {depends_on=eval:doc.doctype_or_field=='DocField'; in_standard_filter=1; search_index=1} |
| property | VARCHAR(140) NOT NULL | Property {in_standard_filter=1; search_index=1} |
| property_type | VARCHAR(140) | Property Type |
| default_value | VARCHAR(140) | Default Value |
| row_name | VARCHAR(140) | For DocType Link / DocType Action / DocType State {depends_on=eval:['DocType Link', 'DocType Action', 'DocType State'].includes(doc.doctype_or_field); mandatory_depends_on=eval:['DocType Link', 'DocType Action', 'DocType State'].includes(doc.doctype_or_field)} |
| module | VARCHAR(140) | FK → module_def |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| is_app_disabled | TINYINT(1) NOT NULL DEFAULT 0 | Set while owner app is disabled.; default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| help | HTML | Help |
| sb0 | Section Break |  |
| column_break0 | Column Break |  |
| section_break_9 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_property_setter_name (name)
- INDEX ix_property_setter_doc_type (name, doc_type)
- INDEX ix_property_setter_doc_type_search (doc_type)
- INDEX ix_property_setter_field_name_search (field_name)
- INDEX ix_property_setter_property_search (property)
- INDEX ix_property_setter_module (name, module)

---

## Child Tables

31.5 customize_form_field

Description: Customize Form Field — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\custom\doctype\customize_form_field\customize_form_field.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | Label {length=255; oldfieldname=label; oldfieldtype=Data; search_index=1} |
| fieldtype | VARCHAR(140) NOT NULL | one of: Autocomplete, Attach, Attach Image, Attachment Gallery, Barcode, Button, Check, Code, Color, Column Break, Currency, Data, Date, Datetime, Duration, Dynamic Link, Float, Fold, Geolocation, Heading, HTML, HTML Editor, Icon, Image, Int, JSON, Link, Long Text, Markdown Editor, Password, Percent, Phone, Rating, Read Only, Section Break, Select, Signature, Small Text, Tab Break, Table, Table MultiSelect, Text, Text Editor, Time, Vue Component; default Data {oldfieldname=fieldtype; oldfieldtype=Select; search_index=1; sort_options=1} |
| fieldname | VARCHAR(140) | Name {oldfieldname=fieldname; oldfieldtype=Data; read_only=1; search_index=1} |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Section Break', 'Column Break', 'Button', 'HTML', 'Attachment Gallery'].includes(doc.fieldtype); oldfieldname=reqd; oldfieldtype=Check; print_width=50px; width=50px} |
| unique | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!frappe.model.no_value_type.includes(doc.fieldtype)} |
| is_virtual | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Link', 'Attachment Gallery'].includes(doc.fieldtype)} |
| in_list_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery' && (!doc.is_virtual)} |
| in_standard_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| in_global_search | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(["Data", "Select", "Table", "Text", "Text Editor", "Link", "Small Text", "Long Text", "Read Only", "Heading", "Dynamic Link"].indexOf(doc.fieldtype) !== -1)} |
| bold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| translatable | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:['Data', 'Select', 'Text', 'Small Text', 'Text Editor'].includes(doc.fieldtype)} |
| precision | VARCHAR(140) | one of: , 0, 1, 2, 3, 4, 5, 6, 7, 8, 9; Set non-standard precision for a Float or Currency field {depends_on=eval:in_list(["Float", "Currency", "Percent"], doc.fieldtype)} |
| length | INT | Length {depends_on=eval:in_list(['Data', 'Link', 'Dynamic Link', 'Password', 'Select', 'Read Only', 'Attach', 'Attach Image', 'Float', 'Currency', 'Percent'], doc.fieldtype)} |
| options | TEXT | Options {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=options; oldfieldtype=Text} |
| fetch_from | TEXT | Fetch From |
| fetch_if_empty | TINYINT(1) NOT NULL DEFAULT 0 | If unchecked, the value will always be re-fetched on save.; default 0 |
| depends_on | TEXT | This field will appear only if the fieldname defined here has value OR the rules are true (examples): myfield eval:doc.myfield=='My Value' eval:doc.age&gt;18 {oldfieldname=depends_on; oldfieldtype=Data} |
| permlevel | INT | default 0 {depends_on=eval:!in_list(['Section Break', 'Column Break', 'Tab Break'], doc.fieldtype); oldfieldname=permlevel; oldfieldtype=Int} |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=hidden; oldfieldtype=Check; print_width=50px; width=50px} |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| collapsible | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=="Section Break"} |
| allow_bulk_edit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.fieldtype == "Table"} |
| make_attachment_public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:['Attach', 'Attach Image', 'Attachment Gallery'].includes(doc.fieldtype)} |
| collapsible_depends_on | TEXT | Collapsible Depends On {depends_on=eval:doc.fieldtype=="Section Break"} |
| ignore_user_permissions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_on_submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=allow_on_submit; oldfieldtype=Check} |
| report_hide | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=report_hide; oldfieldtype=Check} |
| in_import_template | TINYINT(1) NOT NULL DEFAULT 0 | Enable this option to include the field in the data import template; default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| remember_last_selected_value | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.fieldtype == 'Link')} |
| default | TEXT | Default {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=default; oldfieldtype=Text} |
| in_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=in_filter; oldfieldtype=Check; print_width=50px; width=50px} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| print_hide | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=print_hide; oldfieldtype=Check} |
| print_hide_if_no_value | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Int", "Float", "Currency", "Percent"].indexOf(doc.fieldtype)!==-1} |
| print_width | VARCHAR(140) | Print Width of the field, if the field is a column in a table {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; print_width=50px; width=50px} |
| alignment | VARCHAR(140) | one of: , Left, Center, Right {depends_on=eval:in_list(['Data', 'Int', 'Float', 'Currency', 'Percent'], doc.fieldtype)} |
| columns | INT | Number of columns for a field in a Grid (Total Columns in a grid should be less than 11) {depends_on=eval:doc.fieldtype !== 'Attachment Gallery' && (parent.istable)} |
| width | VARCHAR(140) | Width {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=width; oldfieldtype=Data; print_width=50px; width=50px} |
| is_custom_field | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| allow_in_quick_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Tab Break', 'Table', 'Attachment Gallery'].includes(doc.fieldtype)} |
| mandatory_depends_on | TEXT | Mandatory Depends On {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| read_only_depends_on | TEXT | Read Only Depends On |
| in_preview | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Table', 'Table MultiSelect', 'Attachment Gallery'].includes(doc.fieldtype)} |
| hide_seconds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Duration'} |
| hide_days | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Duration'} |
| hide_border | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Section Break'} |
| non_negative | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(["Int", "Float", "Currency"], doc.fieldtype)} |
| min_value | DECIMAL(18,6) | Min Value {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| max_value | DECIMAL(18,6) | Max Value {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| show_dashboard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Tab Break'} |
| no_copy | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| ignore_versioning | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: (parent.track_changes \|\| parent.istable) && !doc.is_virtual} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| ignore_xss_filter | TINYINT(1) NOT NULL DEFAULT 0 | Don't encode HTML tags like &lt;script&gt; or just characters like &lt; or &gt;, as they could be intentionally used in this field; default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| sort_options | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.fieldtype === 'Select'} |
| link_filters | JSON | Filters applied to Link queries and Attachment Gallery files. {depends_on=eval:['Attachment Gallery', 'Link'].includes(doc.fieldtype)} |
| placeholder | VARCHAR(140) | Placeholder {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| button_color | VARCHAR(140) | one of: , Default, Primary, Info, Success, Warning, Danger {depends_on=eval:doc.fieldtype==="Button"} |
| mask | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Select", "Read Only", "Phone", "Percent", "Password", "Link", "Int", "Float", "Dynamic Link", "Duration", "Datetime", "Currency", "Data", "Date"].includes(doc.fieldtype)} |
| set_only_once | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| label_and_type | Section Break | Label and Type |
| column_break_7 | Column Break |  |
| permissions | Section Break | Permissions |
| column_break_14 | Column Break |  |
| display | Section Break | Display |
| column_break_21 | Column Break |  |
| property_depends_on_section | Section Break | Property Depends On |
| column_break_33 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customize_form_field_name (name)
- INDEX ix_customize_form_field_label_search (label)
- INDEX ix_customize_form_field_fieldtype_search (fieldtype)
- INDEX ix_customize_form_field_fieldname_search (fieldname)

---
