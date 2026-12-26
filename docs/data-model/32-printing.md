# SECTION 32: PRINTING — Data Model

> ERPNext-MERN · 9 tables (8 standalone + 1 child)

32.1 letter_head

Description: Letter Head — Printing module document. Served by the `core` microservice. Naming: field:letter_head_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\letter_head\letter_head.py` (+ test file)
- class members (9): on_trash [pending], validate [ported], validate_disabled_and_default [method (not ported)], set_image [method (not ported)], set_image_as_html [method (not ported)], on_update [pending], set_as_default [method (not ported)], export_letter_head [method (not ported)], validate_standard_letter_head [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:letter_head_name · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/letter-head · `icon`=fa fa-font · `links`=[] · `make_attachments_public`=1 · `max_attachments`=3 · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| letter_head_name | VARCHAR(140) NOT NULL | unique {oldfieldname=letter_head_name; oldfieldtype=Data} |
| source | VARCHAR(140) | one of: Image, HTML |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=disabled; oldfieldtype=Check} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=is_default; oldfieldtype=Check; search_index=1} |
| image | VARCHAR(500) | Image |
| content | TEXT | Letter Head in HTML {depends_on=eval:doc.source==='HTML'; oldfieldname=content; oldfieldtype=Text Editor} |
| footer | TEXT | Footer will display correctly only in PDF {depends_on=eval:doc.footer_source==='HTML'} |
| align | VARCHAR(140) | one of: Left, Right, Center; default Left |
| image_height | DECIMAL(18,6) | Image Height (px) |
| image_width | DECIMAL(18,6) | Image Width (px) |
| footer_image | VARCHAR(500) | Image |
| footer_image_height | DECIMAL(18,6) | Image Height (px) |
| footer_image_width | DECIMAL(18,6) | Image Width (px) |
| footer_align | VARCHAR(140) | one of: Left, Right, Center |
| footer_source | VARCHAR(140) | one of: Image, HTML |
| header_script | TEXT | Header Script {depends_on=eval:doc.source==='HTML'} |
| footer_script | TEXT | Footer Script {depends_on=eval:doc.footer_source==='HTML'} |
| standard | VARCHAR(140) NOT NULL | one of: No, Yes; default No |
| letter_head_for | VARCHAR(140) NOT NULL | one of: DocType, Report; default DocType |
| module | VARCHAR(140) | FK → module_def {depends_on=eval: doc.standard == "Yes"; mandatory_depends_on=eval: doc.standard == "Yes"} |
| custom_css | TEXT | Custom CSS {depends_on=eval:doc.source === 'HTML'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| letter_head_image_section | Section Break | Letter Head Image |
| header_section | Section Break | Header |
| footer_section | Section Break | Footer |
| footer_image_section | Section Break | Footer Image |
| scripts_section | Section Break | Scripts |
| instructions | HTML | Instructions |
| column_break_dpzk | Column Break |  |
| column_break_kfvf | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_letter_head_name (name)
- UNIQUE INDEX uq_letter_head_letter_head_name (letter_head_name)
- INDEX ix_letter_head_is_default_search (is_default)
- INDEX ix_letter_head_module (name, module)

---

32.2 network_printer_settings

Description: Network Printer Settings — Printing module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\network_printer_settings\network_printer_settings.py` (+ test file)
- class members (1): get_printers_list [method (not ported)]
- whitelisted server methods (1): get_network_printer_settings

Doc meta: `actions`=[] · `autoname`=Prompt · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| server_ip | VARCHAR(140) NOT NULL | default localhost |
| port | INT NOT NULL | default 631 |
| printer_name | VARCHAR(140) NOT NULL | Printer Name |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_network_printer_settings_name (name)

---

32.3 print_format

Description: Print Format — Printing module document. Served by the `core` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_format\print_format.py` (+ test file)
- class members (19): onload [pending], before_save [pending], get_html [method (not ported)], download_pdf [method (not ported)], validate [ported], validate_paper_size [method (not ported)], validate_copies [method (not ported)], validate_plutoprint_renderer [method (not ported)], validate_typst_renderer [method (not ported)], _validate_typst_block_markup [method (not ported)], _typst_sample_doc [method (not ported)], validate_conditions [method (not ported)], validate_colors [method (not ported)], on_update [pending], clear_default_print_format_if_disabled [method (not ported)], clear_default_print_format [method (not ported)], after_rename [pending], export_doc [method (not ported)], on_trash [pending]
- whitelisted server methods (10): create_custom_format, save_draft, apply_draft, save_version, delete_version, get_versions, get_version_fields, restore_version, discard_draft, make_default
- module functions (13): _iter_conditions, _condition, _draft_payload, _writable_format, _check_draft, _record_version, _require_str, _version_snapshot, printable_sample, can_print_with, throw_pdf_standard_with_copies, get_copy_labels, check_print_format_roles

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/user/en/desk/printing · `icon`=printer · `link_display_mode`=Search · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doc_type | VARCHAR(140) | FK → doctype {depends_on=eval:doc.print_format_for == "DocType"; in_filter=1; in_standard_filter=1; mandatory_depends_on=eval:doc.print_format_for == "DocType"} |
| module | VARCHAR(140) | FK → module_def |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| standard | VARCHAR(140) NOT NULL | one of: No, Yes; Ship as files in an app, tracked in git. Developer mode only; duplicate to edit.; default No {in_filter=1; no_copy=1; oldfieldname=standard; oldfieldtype=Select; search_index=1} |
| custom_format | TINYINT(1) NOT NULL DEFAULT 0 | Write the format by hand in HTML and Jinja.; default 0 {read_only_depends_on=eval:doc.print_format_for==="Report";} |
| roles | Table MultiSelect | Child rows → `has_role` |
| print_format_type | VARCHAR(140) | one of: Jinja, JS; default Jinja {depends_on=custom_format} |
| raw_printing | TINYINT(1) NOT NULL DEFAULT 0 | Send raw ESC/POS commands to a label or thermal printer.; default 0 {depends_on=custom_format} |
| html | TEXT | HTML {depends_on=eval:!doc.raw_printing; mandatory_depends_on=eval:doc.custom_format && !doc.raw_printing; oldfieldname=html; oldfieldtype=Text Editor} |
| raw_commands | TEXT | Any string-based printer languages can be used. Writing raw commands requires knowledge of the printer's native language provided by the printer manufacturer. Please refer to the developer manual provided by the printer manufacturer on how to write their native commands. These commands are rendered on the server side using the Jinja Templating Language. {depends_on=raw_printing; mandatory_depends_on=raw_printing} |
| align_labels_right | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.print_format_builder_beta} |
| show_section_headings | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.print_format_builder_beta} |
| line_breaks | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.print_format_builder_beta} |
| default_print_language | VARCHAR(140) | FK → language |
| font | VARCHAR(140) | Google Font {depends_on=eval:!doc.custom_format} |
| label_color | VARCHAR(20) | Label Color {depends_on=eval:!doc.custom_format} |
| value_color | VARCHAR(20) | Value Color {depends_on=eval:!doc.custom_format} |
| css | TEXT | Custom CSS |
| format_data | TEXT | Format Data |
| classic_format_data | TEXT | Classic Format Data {no_copy=1; read_only=1} |
| print_format_builder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| absolute_value | TINYINT(1) NOT NULL DEFAULT 0 | If checked, negative numeric values of Currency, Quantity or Count would be shown as positive; default 0 {depends_on=doc_type} |
| print_format_builder_beta | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| margin_top | DECIMAL(18,6) | default 15 |
| margin_bottom | DECIMAL(18,6) | default 15 |
| margin_left | DECIMAL(18,6) | default 15 |
| margin_right | DECIMAL(18,6) | default 15 |
| font_size | INT | default 14 |
| page_number | VARCHAR(140) | one of: Hide, Top Left, Top Center, Top Right, Bottom Left, Bottom Center, Bottom Right; default Hide |
| show_label_colon | TINYINT(1) NOT NULL DEFAULT 0 | Show a colon after field labels (e.g. "Name:"), matching the older print style.; default 0 |
| pdf_generator | VARCHAR(140) | one of: chrome, PlutoPrint, Typst; default PlutoPrint |
| paper_size | VARCHAR(140) | one of: , A4, A5, A3, Letter, Legal, Receipt 80 mm, Receipt 58 mm, Custom; Empty uses the size in Print Settings. A receipt size prints one page as tall as the content. {depends_on=eval:!doc.print_format_builder_beta && !doc.raw_printing} |
| paper_width | DECIMAL(18,6) | Paper Width (in mm) {depends_on=eval:doc.paper_size == "Custom" && !doc.print_format_builder_beta && !doc.raw_printing; mandatory_depends_on=eval:doc.paper_size == "Custom" && !doc.print_format_builder_beta && !doc.raw_printing} |
| paper_height | DECIMAL(18,6) | Small sizes such as labels also need small page margins, for example @page { margin: 2mm; } in Custom CSS. {depends_on=eval:doc.paper_size == "Custom" && !doc.print_format_builder_beta && !doc.raw_printing; mandatory_depends_on=eval:doc.paper_size == "Custom" && !doc.print_format_builder_beta && !doc.raw_printing} |
| print_format_for | VARCHAR(140) | one of: DocType, Report; default DocType |
| report | VARCHAR(140) | FK → report {depends_on=eval:doc.print_format_for == "Report"; in_filter=1; in_standard_filter=1; mandatory_depends_on=eval:doc.print_format_for == "Report"} |
| draft_data | TEXT | Draft Data {no_copy=1; read_only=1} |
| published_on | DATETIME(6) | Published On {no_copy=1; read_only=1} |
| published_by | VARCHAR(140) | FK → user {no_copy=1; read_only=1} |
| converted_from | VARCHAR(140) | Converted From {no_copy=1; read_only=1} |
| pdf_standard | VARCHAR(140) | one of: , PDF/A-2b, PDF/A-3b; Bulk PDFs merge several documents and are not PDF/A. {depends_on=eval:doc.pdf_generator === "Typst"} |
| copies | Table | Child rows → `print_format_copy` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| access_section | Section Break | Access |
| section_break_6 | Section Break |  |
| section_break_9 | Section Break | Style Settings |
| column_break_11 | Column Break |  |
| css_section | Section Break |  |
| custom_html_help | HTML | Custom HTML Help |
| section_break_13 | Section Break |  |
| print_format_help | HTML | Print Format Help |
| copies_section | Section Break | Copies |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_format_name (name)
- INDEX ix_print_format_doc_type (name, doc_type)
- INDEX ix_print_format_module (name, module)
- INDEX ix_print_format_standard_search (standard)
- INDEX ix_print_format_default_print_language (name, default_print_language)
- INDEX ix_print_format_report (name, report)
- INDEX ix_print_format_published_by (name, published_by)

---

32.4 print_format_field_template

Description: Print Format Field Template — Printing module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_format_field_template\print_format_field_template.py` (+ test file)
- class members (5): validate [pending], before_insert [pending], on_update [pending], validate_duplicate [method (not ported)], export_doc [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/user/en/desk/printing · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) | FK → doctype; Leave blank to make this template available in all print formats {in_standard_filter=1} |
| field | VARCHAR(140) | Default Template For Field |
| template | TEXT | Template {depends_on=eval:!doc.standard; mandatory_depends_on=eval:!doc.standard} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval:doc.standard; mandatory_depends_on=eval:doc.standard} |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | Load the template from a file in a module instead of the Template field. Requires developer mode.; default 0 {depends_on=eval:frappe.boot.developer_mode} |
| template_file | VARCHAR(140) | Path to the template file inside the app, e.g. templates/print_formats/my_template.html {depends_on=eval:doc.standard; mandatory_depends_on=eval:doc.standard} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_format_field_template_name (name)
- INDEX ix_print_format_field_template_document_type (name, document_type)
- INDEX ix_print_format_field_template_module (name, module)

---

32.5 print_format_snippet

Description: Print Format Snippet — Printing module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_format_snippet\print_format_snippet.py` (+ test file)
- class members (4): validate [pending], validate_content [method (not ported)], on_update [pending], export_doc [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/user/en/desk/printing · `links`=[] · `naming_rule`=Set by user · `sort_field`=name · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | export | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| snippet_type | VARCHAR(140) NOT NULL | one of: Section, Field; default Section {in_standard_filter=1} |
| document_type | VARCHAR(140) | FK → doctype; Leave blank to make this snippet available for all document types {in_standard_filter=1} |
| content | TEXT NOT NULL | Content |
| module | VARCHAR(140) | FK → module_def {depends_on=eval:doc.standard; mandatory_depends_on=eval:doc.standard} |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | Export this snippet to its module so it ships with the app. Requires developer mode.; default 0 {depends_on=eval:frappe.boot.developer_mode} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_format_snippet_name (name)
- INDEX ix_print_format_snippet_document_type (name, document_type)
- INDEX ix_print_format_snippet_module (name, module)

---

32.6 print_heading

Description: Print Heading — Printing module document. Served by the `core` microservice. Naming: field:print_heading.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_heading\print_heading.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:print_heading · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/print-headings · `icon`=fa fa-font · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=print_heading · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| print_heading | VARCHAR(140) NOT NULL | unique {allow_on_submit=1; in_filter=1; oldfieldname=print_heading; oldfieldtype=Data} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; width=300px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_heading_name (name)
- UNIQUE INDEX uq_print_heading_print_heading (print_heading)

---

32.7 print_settings

Description: Print Settings — Printing module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_settings\print_settings.py` (+ test file)
- class members (2): validate [ported], on_update [pending]
- whitelisted server methods (1): is_print_server_enabled

Doc meta: `actions`=[] · `document_type`=System · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/print-settings · `icon`=fa fa-cog · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| send_print_as_pdf | TINYINT(1) NOT NULL DEFAULT 0 | Send Email Print Attachments as PDF (Recommended); default 1 |
| repeat_header_footer | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| print_generated_pdf | TINYINT(1) NOT NULL DEFAULT 0 | The Print button prints the generated PDF instead of the page preview, so the printout matches the downloaded PDF.; default 0 |
| pdf_generator | VARCHAR(140) | one of: chrome, PlutoPrint; PlutoPrint is light and fast. Formats that use JavaScript or CSS grid print with chrome.; default PlutoPrint |
| pdf_page_size | VARCHAR(140) | one of: A0, A1, A2, A3, A4, A5, A6, A7, A8, A9, B0, B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, C5E, Comm10E, DLE, Executive, Folio, Ledger, Legal, Letter, Tabloid, Custom; default A4 |
| with_letterhead | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| allow_print_for_draft | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| add_draft_heading | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| allow_page_break_inside_tables | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_print_for_cancelled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| enable_print_server | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=enable_print_server; mandatory_depends_on=enable_print_server} |
| enable_raw_printing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| print_style | VARCHAR(140) | FK → print_style; default Redesign |
| font | VARCHAR(140) | one of: Default, Helvetica Neue, Arial, Helvetica, Inter, Verdana, Monospace; default Default |
| font_size | DECIMAL(18,6) | In points. Default is 9. |
| pdf_page_height | DECIMAL(18,6) | PDF Page Height (in mm) {depends_on=eval:doc.pdf_page_size == "Custom"} |
| pdf_page_width | DECIMAL(18,6) | PDF Page Width (in mm) {depends_on=eval:doc.pdf_page_size == "Custom"} |
| max_bulk_print_docs | INT | Maximum number of documents that can be combined into a single bulk PDF export.; default 100 {non_negative=1} |
| max_concurrent_bulk_exports | INT | Maximum number of bulk PDF export jobs a single user can have queued or running at once.; default 5 {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| pdf_settings | Section Break | PDF Settings |
| column_break_4 | Column Break |  |
| view_link_in_email | Section Break | Page Settings |
| column_break_10 | Column Break |  |
| server_printer | Section Break | Print Server |
| raw_printing_section | Section Break | Raw Printing |
| print_style_section | Section Break | Print Style |
| print_style_preview | HTML | Print Style Preview |
| section_break_8 | Section Break | Fonts |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_settings_name (name)
- INDEX ix_print_settings_print_style (name, print_style)

---

32.8 print_style

Description: Print Style — Printing module document. Served by the `core` microservice. Naming: field:print_style_name.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_style\print_style.py` (+ test file)
- class members (3): validate [pending], on_update [pending], export_doc [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:print_style_name · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/print-style · `editable_grid`=1 · `image_field`=preview · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| print_style_name | VARCHAR(140) NOT NULL | unique |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| css | TEXT NOT NULL | CSS |
| preview | VARCHAR(500) | Preview |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_style_name (name)
- UNIQUE INDEX uq_print_style_print_style_name (print_style_name)

---

## Child Tables

32.9 print_format_copy

Description: Print Format Copy — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\printing\doctype\print_format_copy\print_format_copy.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `link_display_mode`=Search · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) NOT NULL | Label |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_print_format_copy_name (name)

---
