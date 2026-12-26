# Module 32: Printing

**9 DocTypes** — 8 standalone, 1 child tables.

## Functional Requirements

Print: print formats (+ field templates/snippets), print settings/styles, headings, letter heads.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Letter Head | doc | `field:letter_head_name` | core | ✓ |
| Network Printer Settings | doc | `Prompt` | core | — |
| Print Format | doc | `Prompt` | core | ✓ |
| Print Format Copy | child | `auto` | core | — |
| Print Format Field Template | doc | `Prompt` | core | — |
| Print Format Snippet | doc | `Prompt` | core | — |
| Print Heading | doc | `field:print_heading` | core | — |
| Print Settings | single | `auto` | core | ✓ |
| Print Style | doc | `field:print_style_name` | core | — |

---

### Letter Head

*standalone · tracked · naming:By fieldname — module Printing, service `core`*
- **Naming:** `field:letter_head_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `letter_head_name` | Letter Head Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `source` | Letter Head Based On | Select | Image HTML |  |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `disabled` | Disabled | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `is_default` | Default Letter Head | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `letter_head_image_section` | Letter Head Image | Section Break |  |  |  |  |  |  |  |
| 7 | `image` | Image | Attach Image |  |  |  |  |  |  |  |
| 8 | `header_section` | Header | Section Break |  |  |  |  |  |  |  |
| 9 | `content` | Header HTML | HTML Editor |  |  |  |  |  |  | Letter Head in HTML |
| 10 | `footer_section` | Footer | Section Break |  |  |  |  |  |  |  |
| 11 | `footer` | Footer HTML | HTML Editor |  |  |  |  |  |  | Footer will display correctly only in PDF |
| 12 | `align` | Align | Select | Left Right Center |  | Left |  |  |  |  |
| 13 | `image_height` | Image Height (px) | Float |  |  |  |  |  |  |  |
| 14 | `image_width` | Image Width (px) | Float |  |  |  |  |  |  |  |
| 15 | `footer_image_section` | Footer Image | Section Break |  |  |  |  |  |  |  |
| 16 | `footer_image` | Image | Attach Image |  |  |  |  |  |  |  |
| 17 | `footer_image_height` | Image Height (px) | Float |  |  |  |  |  |  |  |
| 18 | `footer_image_width` | Image Width (px) | Float |  |  |  |  |  |  |  |
| 19 | `footer_align` | Align | Select | Left Right Center |  |  |  |  |  |  |
| 20 | `footer_source` | Footer Based On | Select | Image HTML |  |  |  |  |  |  |
| 21 | `header_script` | Header Script | Code | Javascript |  |  |  |  |  |  |
| 22 | `footer_script` | Footer Script | Code | Javascript |  |  |  |  |  |  |
| 23 | `scripts_section` | Scripts | Section Break |  |  |  |  |  |  |  |
| 24 | `instructions` | Instructions | HTML |  |  |  |  |  |  |  |
| 25 | `standard` | Standard | Select | No Yes | ✓ | No |  |  |  |  |
| 26 | `letter_head_for` | Letter Head For | Select | DocType Report | ✓ | DocType |  |  |  |  |
| 27 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 28 | `column_break_dpzk` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `column_break_kfvf` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `custom_css` | Custom CSS | Code | CSS |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/letter_head.js`): hooks [validate]

### Network Printer Settings

*standalone · tracked · naming:Set by user — module Printing, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `server_ip` | Server IP | Data |  | ✓ | localhost | ✓ |  |  |  |
| 2 | `port` | Port | Int |  | ✓ | 631 | ✓ |  |  |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `printer_name` | Printer Name | Select |  | ✓ |  |  |  |  |  |

### Print Format

*standalone · naming:Set by user — module Printing, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `doc_type` | DocType | Link | DocType |  |  | ✓ |  |  |  |
| 2 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 3 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `standard` | Standard | Select | No Yes | ✓ | No |  |  |  | Ship as files in an app, tracked in git. Developer mode only; duplicate to edit. |
| 6 | `custom_format` | Custom Format | Check |  |  | 0 |  |  |  | Write the format by hand in HTML and Jinja. |
| 7 | `access_section` | Access | Section Break |  |  |  |  |  |  |  |
| 8 | `roles` | Roles | Table MultiSelect | Has Role |  |  |  |  |  | If set, only users with one of these roles can print with this format. |
| 9 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `print_format_type` | Print Format Type | Select | Jinja JS |  | Jinja |  |  |  |  |
| 11 | `raw_printing` | Raw Printing | Check |  |  | 0 |  |  |  | Send raw ESC/POS commands to a label or thermal printer. |
| 12 | `html` | HTML | Code | Jinja |  |  |  |  |  |  |
| 13 | `raw_commands` | Raw Commands | Code | Jinja |  |  |  |  |  | Any string-based printer languages can be used. Writing raw commands requires knowledge of the printer's native language provided by the printer manufacturer. Please refer to the developer manual provided by the printer manufacturer on how to write their native commands. These commands are rendered on the server side using the Jinja Templating Language. |
| 14 | `section_break_9` | Style Settings | Section Break |  |  |  |  |  |  |  |
| 15 | `align_labels_right` | Align Labels to the Right | Check |  |  | 0 |  |  |  |  |
| 16 | `show_section_headings` | Show Section Headings | Check |  |  | 0 |  |  |  |  |
| 17 | `line_breaks` | Show Line Breaks after Sections | Check |  |  | 0 |  |  |  |  |
| 18 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `default_print_language` | Default Print Language | Link | Language |  |  |  |  |  |  |
| 20 | `font` | Google Font | Data |  |  |  |  |  |  |  |
| 21 | `label_color` | Label Color | Color |  |  |  |  |  |  |  |
| 22 | `value_color` | Value Color | Color |  |  |  |  |  |  |  |
| 23 | `css_section` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `css` | Custom CSS | Code | CSS |  |  |  |  |  |  |
| 25 | `custom_html_help` | Custom HTML Help | HTML | <h3>Custom CSS Help</h3>  <p>Notes:</p>  <ol> <li>All field groups (label + value) are set attributes <code>data-fieldtype</code> and <code>data-fieldname</code></li> <li>All values are given class <code>value</code></li> <li>All Section Breaks are given class <code>section-break</code></li> <li>All Column Breaks are given class <code>column-break</code></li> </ol>  <h4>Examples</h4>  <p>1. Left align integers</p>  <pre><code>[data-fieldtype="Int"] .value { text-align: left; }</code></pre>  <p>1. Add border to sections except the last section</p>  <pre><code>.section-break { padding: 30px 0px; border-bottom: 1px solid #eee; } .section-break:last-child { padding-bottom: 0px; border-bottom: 0px;  }</code></pre>  |  |  |  |  |  |  |
| 26 | `section_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 27 | `print_format_help` | Print Format Help | HTML | <h3>Print Format Help</h3> <hr> <h4>Introduction</h4> <p>Print Formats are rendered on the server side using the Jinja Templating Language. All forms have access to the <code>doc</code> object which contains information about the document that is being formatted. You can also access common utilities via the <code>frappe</code> module.</p> <p>For styling, the Boostrap CSS framework is provided and you can enjoy the full range of classes.</p> <hr> <h4>References</h4> <ol> 	<li><a href="http://jinja.pocoo.org/docs/templates/" target="_blank">Jinja Templating Language</a></li> 	<li><a href="http://getbootstrap.com" target="_blank">Bootstrap CSS Framework</a></li> </ol> <hr> <h4>Example</h4> <pre><code>&lt;h3&gt;{{ doc.select_print_heading or "Invoice" }}&lt;/h3&gt; &lt;div class="row"&gt; 	&lt;div class="col-md-3 text-right"&gt;Customer Name&lt;/div&gt; 	&lt;div class="col-md-9"&gt;{{ doc.customer_name }}&lt;/div&gt; &lt;/div&gt; &lt;div class="row"&gt; 	&lt;div class="col-md-3 text-right"&gt;Date&lt;/div&gt; 	&lt;div class="col-md-9"&gt;{{ doc.get_formatted("invoice_date") }}&lt;/div&gt; &lt;/div&gt; &lt;table class="table table-bordered"&gt; 	&lt;tbody&gt; 		&lt;tr&gt; 			&lt;th&gt;Sr&lt;/th&gt; 			&lt;th&gt;Item Name&lt;/th&gt; 			&lt;th&gt;Description&lt;/th&gt; 			&lt;th class="text-right"&gt;Qty&lt;/th&gt; 			&lt;th class="text-right"&gt;Rate&lt;/th&gt; 			&lt;th class="text-right"&gt;Amount&lt;/th&gt; 		&lt;/tr&gt; 		{%- for row in doc.items -%} 		&lt;tr&gt; 			&lt;td style="width: 3%;"&gt;{{ row.idx }}&lt;/td&gt; 			&lt;td style="width: 20%;"&gt; 				{{ row.item_name }} 				{% if row.item_code != row.item_name -%} 				&lt;br&gt;Item Code: {{ row.item_code}} 				{%- endif %} 			&lt;/td&gt; 			&lt;td style="width: 37%;"&gt; 				&lt;div style="border: 0px;"&gt;{{ row.description }}&lt;/div&gt;&lt;/td&gt; 			&lt;td style="width: 10%; text-align: right;"&gt;{{ row.qty }} {{ row.uom or row.stock_uom }}&lt;/td&gt; 			&lt;td style="width: 15%; text-align: right;"&gt;{{ 				row.get_formatted("rate", doc) }}&lt;/td&gt; 			&lt;td style="width: 15%; text-align: right;"&gt;{{ 				row.get_formatted("amount", doc) }}&lt;/td&gt; 		&lt;/tr&gt; 		{%- endfor -%} 	&lt;/tbody&gt; &lt;/table&gt;</code></pre> <hr> <h4>Common Functions</h4> <table class="table table-bordered"> 	<tbody> 		<tr> 			<td style="width: 30%;"><code>doc.get_formatted("[fieldname]", [parent_doc])</code></td> 			<td>Get document value formatted as Date, Currency, etc. Pass parent <code>doc</code> for currency type fields.</td> 		</tr> 		<tr> 			<td style="width: 30%;"><code>frappe.db.get_value("[doctype]", "[name]", "fieldname")</code></td> 			<td>Get value from another document.</td> 		</tr> 	</tbody> </table>  |  |  |  |  |  |  |
| 28 | `format_data` | Format Data | Code |  |  |  |  |  | ✓ |  |
| 29 | `classic_format_data` | Classic Format Data | Code |  |  |  |  |  | ✓ |  |
| 30 | `print_format_builder` | Print Format Builder (Classic) | Check |  |  | 0 |  |  | ✓ |  |
| 31 | `absolute_value` | Show Absolute Values | Check |  |  | 0 |  |  |  | If checked, negative numeric values of Currency, Quantity or Count would be shown as positive |
| 32 | `print_format_builder_beta` | Print Format Editor | Check |  |  | 0 |  |  | ✓ |  |
| 33 | `margin_top` | Margin Top | Float |  |  | 15 |  |  |  |  |
| 34 | `margin_bottom` | Margin Bottom | Float |  |  | 15 |  |  |  |  |
| 35 | `margin_left` | Margin Left | Float |  |  | 15 |  |  |  |  |
| 36 | `margin_right` | Margin Right | Float |  |  | 15 |  |  |  |  |
| 37 | `font_size` | Font Size | Int |  |  | 14 |  |  | ✓ |  |
| 38 | `page_number` | Page Number | Select | Hide Top Left Top Center Top Right Bottom Left Bottom Center Bottom Right |  | Hide |  |  |  |  |
| 39 | `show_label_colon` | Show Colon After Field Labels | Check |  |  | 0 |  |  |  | Show a colon after field labels (e.g. "Name:"), matching the older print style. |
| 40 | `pdf_generator` | PDF Generator | Select | chrome PlutoPrint Typst |  | PlutoPrint |  |  |  |  |
| 41 | `paper_size` | Paper Size | Select |  A4 A5 A3 Letter Legal Receipt 80 mm Receipt 58 mm Custom |  |  |  |  |  | Empty uses the size in Print Settings. A receipt size prints one page as tall as the content. |
| 42 | `paper_width` | Paper Width (in mm) | Float |  |  |  |  |  |  |  |
| 43 | `paper_height` | Paper Height (in mm) | Float |  |  |  |  |  |  | Small sizes such as labels also need small page margins, for example @page { margin: 2mm; } in Custom CSS. |
| 44 | `print_format_for` | Print Format For | Select | DocType Report |  | DocType |  |  |  |  |
| 45 | `report` | Report | Link | Report |  |  | ✓ |  |  |  |
| 46 | `draft_data` | Draft Data | Code |  |  |  |  |  | ✓ |  |
| 47 | `published_on` | Published On | Datetime |  |  |  |  |  | ✓ |  |
| 48 | `published_by` | Published By | Link | User |  |  |  |  | ✓ |  |
| 49 | `converted_from` | Converted From | Data |  |  |  |  |  | ✓ |  |
| 50 | `pdf_standard` | PDF Standard | Select |  PDF/A-2b PDF/A-3b |  |  |  |  |  | Bulk PDFs merge several documents and are not PDF/A. |
| 51 | `copies_section` | Copies | Section Break |  |  |  |  |  |  |  |
| 52 | `copies` | Copies | Table | Print Format Copy |  |  |  |  |  | Prints one copy per row, with its label available as copy_label |

- **Ported logic** (`services/core/controllers/print_format.js`): hooks [autoname, validate]

### Print Format Field Template

*standalone · tracked · naming:Set by user — module Printing, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  | Leave blank to make this template available in all print formats |
| 2 | `field` | Default Template For Field | Data |  |  |  | ✓ |  |  |  |
| 3 | `template` | Template | Code | HTML |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 7 | `standard` | Standard | Check |  |  | 0 | ✓ |  |  | Load the template from a file in a module instead of the Template field. Requires developer mode. |
| 8 | `template_file` | Template File | Data |  |  |  |  |  |  | Path to the template file inside the app, e.g. templates/print_formats/my_template.html |

### Print Format Snippet

*standalone · tracked · naming:Set by user — module Printing, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `snippet_type` | Snippet Type | Select | Section Field | ✓ | Section | ✓ |  |  |  |
| 2 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  | Leave blank to make this snippet available for all document types |
| 3 | `content` | Content | Code | JSON | ✓ |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 7 | `standard` | Standard | Check |  |  | 0 | ✓ |  |  | Export this snippet to its module so it ships with the app. Requires developer mode. |

### Print Heading

*standalone · naming:By fieldname — module Printing, service `core`*
- **Naming:** `field:print_heading`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `print_heading` | Print Heading | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |

### Print Settings

*standalone · single · tracked — module Printing, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `pdf_settings` | PDF Settings | Section Break |  |  |  |  |  |  |  |
| 2 | `send_print_as_pdf` | Send Print as PDF | Check |  |  | 1 |  |  |  | Send Email Print Attachments as PDF (Recommended) |
| 3 | `repeat_header_footer` | Repeat Header and Footer | Check |  |  | 1 |  |  |  |  |
| 4 | `print_generated_pdf` | Print the PDF | Check |  |  | 0 |  |  |  | The Print button prints the generated PDF instead of the page preview, so the printout matches the downloaded PDF. |
| 5 | `pdf_generator` | PDF Generator | Select | chrome PlutoPrint |  | PlutoPrint |  |  |  | PlutoPrint is light and fast. Formats that use JavaScript or CSS grid print with chrome. |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `pdf_page_size` | PDF Page Size | Select | A0 A1 A2 A3 A4 A5 A6 A7 A8 A9 B0 B1 B2 B3 B4 B5 B6 B7 B8 B9 B10 C5E Comm10E DLE Executive Folio Ledger Legal Letter Tabloid Custom |  | A4 |  |  |  |  |
| 8 | `view_link_in_email` | Page Settings | Section Break |  |  |  |  |  |  |  |
| 9 | `with_letterhead` | Print with letterhead | Check |  |  | 1 |  |  |  |  |
| 10 | `allow_print_for_draft` | Allow Print for Draft | Check |  |  | 1 |  |  |  |  |
| 11 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `add_draft_heading` | Always add "Draft" Heading for printing draft documents | Check |  |  | 1 |  |  |  |  |
| 13 | `allow_page_break_inside_tables` | Allow page break inside tables | Check |  |  | 0 |  |  |  |  |
| 14 | `allow_print_for_cancelled` | Allow Print for Cancelled | Check |  |  | 0 |  |  |  |  |
| 15 | `server_printer` | Print Server | Section Break |  |  |  |  |  |  |  |
| 16 | `enable_print_server` | Enable Print Server | Check |  |  | 0 |  |  |  |  |
| 17 | `raw_printing_section` | Raw Printing | Section Break |  |  |  |  |  |  |  |
| 18 | `enable_raw_printing` | Enable Raw Printing | Check |  |  | 0 |  |  |  |  |
| 19 | `print_style_section` | Print Style | Section Break |  |  |  |  |  |  |  |
| 20 | `print_style` | Print Style | Link | Print Style |  | Redesign | ✓ |  |  |  |
| 21 | `print_style_preview` | Print Style Preview | HTML |  |  |  |  |  |  |  |
| 22 | `section_break_8` | Fonts | Section Break |  |  |  |  |  |  |  |
| 23 | `font` | Font | Select | Default Helvetica Neue Arial Helvetica Inter Verdana Monospace |  | Default |  |  |  |  |
| 24 | `font_size` | Font Size | Float |  |  |  |  |  |  | In points. Default is 9. |
| 25 | `pdf_page_height` | PDF Page Height (in mm) | Float |  |  |  |  |  |  |  |
| 26 | `pdf_page_width` | PDF Page Width (in mm) | Float |  |  |  |  |  |  |  |
| 27 | `max_bulk_print_docs` | Max Bulk Print Documents | Int |  |  | 100 |  |  |  | Maximum number of documents that can be combined into a single bulk PDF export. |
| 28 | `max_concurrent_bulk_exports` | Max Concurrent Bulk Exports Per User | Int |  |  | 5 |  |  |  | Maximum number of bulk PDF export jobs a single user can have queued or running at once. |

- **Ported logic** (`services/core/controllers/print_settings.js`): hooks [validate]

### Print Style

*standalone · tracked — module Printing, service `core`*
- **Naming:** `field:print_style_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `print_style_name` | Print Style Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `disabled` | Disabled | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `standard` | Standard | Check |  |  | 0 |  |  |  |  |
| 4 | `css` | CSS | Code |  | ✓ |  |  |  |  |  |
| 5 | `preview` | Preview | Attach Image |  |  |  |  |  | ✓ |  |

---

## Child Tables

### Print Format Copy

*child table — module Printing, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
