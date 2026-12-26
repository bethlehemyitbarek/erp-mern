# W32: Printing — Functional Requirements

> ERPNext-MERN · 9 DocTypes (8 standalone, 1 child) · 8 requirements

## Overview

Printing: print formats, field templates and snippets, settings, styles and headings, letter heads.

## Requirements

### PF-01: Letter Head [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-01 |
| Requirement Name | Letter Head |
| Module | Printing / DocType Letter Head |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/letter_head.json` + ported controller |
| Python Source | `frappe\frappe\printing\doctype\letter_head\letter_head.py` — 9 class members, 0 module functions; lifecycle hooks pending port: on_trash, on_update |
| Description | The system shall maintain Letter Head records in the Printing module. Each record shall be named per rule `field:letter_head_name`. Required fields: `letter_head_name` (Letter Head Name), `standard` (Standard), `letter_head_for` (Letter Head For). References: `module` → Module Def. Flags: `disabled`, `is_default`. The system shall reject the record with `Letter Head Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 30 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a new Letter Head, WHEN required fields (letter_head_name, standard, letter_head_for) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Letter Head violating the rule, WHEN it is saved, THEN the system blocks with "Letter Head Name is required" |
| System Impact | table `letter_head` in service `core`; controller `services/core/controllers/letter_head.js` |

### PF-02: Network Printer Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-02 |
| Requirement Name | Network Printer Settings |
| Module | Printing / DocType Network Printer Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/network_printer_settings.json` |
| Python Source | `frappe\frappe\printing\doctype\network_printer_settings\network_printer_settings.py` — 1 class members, 1 module functions; whitelisted: get_network_printer_settings |
| Description | The system shall maintain Network Printer Settings records in the Printing module. Each record shall be named per rule `Prompt`. Required fields: `server_ip` (Server IP), `port` (Port), `printer_name` (Printer Name). Data model: 4 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a new Network Printer Settings, WHEN required fields (server_ip, port, printer_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `network_printer_settings` in service `core` |

### PF-03: Print Format [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-03 |
| Requirement Name | Print Format |
| Module | Printing / DocType Print Format |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/print_format.json` + ported controller |
| Python Source | `frappe\frappe\printing\doctype\print_format\print_format.py` — 19 class members, 23 module functions; lifecycle hooks pending port: onload, before_save, on_update, after_rename, on_trash; whitelisted: create_custom_format, save_draft, apply_draft, save_version, delete_version, get_versions, get_version_fields, restore_version, discard_draft, make_default |
| Description | The system shall maintain Print Format records in the Printing module. Each record shall be named per rule `Prompt`. Required fields: `standard` (Standard). References: `doc_type` → DocType; `module` → Module Def; `default_print_language` → Language; `report` → Report; `published_by` → User. Child tables: `copies` (Print Format Copy). Flags: `disabled`, `custom_format`, `raw_printing`, `align_labels_right`, `show_section_headings`, `line_breaks`, `print_format_builder`, `absolute_value`, `print_format_builder_beta`, `show_label_colon`. The system shall reject the record with `DocType is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 52 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a new Print Format, WHEN required fields (standard) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Print Format violating the rule, WHEN it is saved, THEN the system blocks with "DocType is required" |
| System Impact | table `print_format` in service `core`; controller `services/core/controllers/print_format.js` |

### PF-04: Print Format Field Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-04 |
| Requirement Name | Print Format Field Template |
| Module | Printing / DocType Print Format Field Template |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/print_format_field_template.json` |
| Python Source | `frappe\frappe\printing\doctype\print_format_field_template\print_format_field_template.py` — 5 class members, 0 module functions; lifecycle hooks pending port: validate, before_insert, on_update |
| Description | The system shall maintain Print Format Field Template records in the Printing module. Each record shall be named per rule `Prompt`. References: `document_type` → DocType; `module` → Module Def. Flags: `standard`. Data model: 8 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a valid Print Format Field Template, WHEN saved, THEN it is persisted and readable via /api/resource/Print Format Field Template |
| System Impact | table `print_format_field_template` in service `core` |

### PF-05: Print Format Snippet [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-05 |
| Requirement Name | Print Format Snippet |
| Module | Printing / DocType Print Format Snippet |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/print_format_snippet.json` |
| Python Source | `frappe\frappe\printing\doctype\print_format_snippet\print_format_snippet.py` — 4 class members, 0 module functions; lifecycle hooks pending port: validate, on_update |
| Description | The system shall maintain Print Format Snippet records in the Printing module. Each record shall be named per rule `Prompt`. Required fields: `snippet_type` (Snippet Type), `content` (Content). References: `document_type` → DocType; `module` → Module Def. Flags: `standard`. Data model: 7 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a new Print Format Snippet, WHEN required fields (snippet_type, content) are missing, THEN the system blocks save with a validation error |
| System Impact | table `print_format_snippet` in service `core` |

### PF-06: Print Heading [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-06 |
| Requirement Name | Print Heading |
| Module | Printing / DocType Print Heading |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/print_heading.json` |
| Python Source | `frappe\frappe\printing\doctype\print_heading\print_heading.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Print Heading records in the Printing module. Each record shall be named per rule `field:print_heading`. Required fields: `print_heading` (Print Heading). Data model: 2 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a new Print Heading, WHEN required fields (print_heading) are missing, THEN the system blocks save with a validation error |
| System Impact | table `print_heading` in service `core` |

### PF-07: Print Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-07 |
| Requirement Name | Print Settings |
| Module | Printing / DocType Print Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/print_settings.json` + ported controller |
| Python Source | `frappe\frappe\printing\doctype\print_settings\print_settings.py` — 2 class members, 1 module functions; lifecycle hooks pending port: on_update; whitelisted: is_print_server_enabled |
| Description | The system shall maintain Print Settings records in the Printing module. References: `print_style` → Print Style. Flags: `send_print_as_pdf`, `repeat_header_footer`, `print_generated_pdf`, `with_letterhead`, `allow_print_for_draft`, `add_draft_heading`, `allow_page_break_inside_tables`, `allow_print_for_cancelled`, `enable_print_server`, `enable_raw_printing`. Business logic hooks executed on the document pipeline: validate. Data model: 28 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a valid Print Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Print Settings |
| System Impact | table `print_settings` in service `core`; controller `services/core/controllers/print_settings.js` |

### PF-08: Print Style [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PF-08 |
| Requirement Name | Print Style |
| Module | Printing / DocType Print Style |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Printing module — doctype spec `core/doctypes/print_style.json` |
| Python Source | `frappe\frappe\printing\doctype\print_style\print_style.py` — 3 class members, 0 module functions; lifecycle hooks pending port: validate, on_update |
| Description | The system shall maintain Print Style records in the Printing module. Each record shall be named per rule `field:print_style_name`. Required fields: `print_style_name` (Print Style Name), `css` (CSS). Flags: `disabled`, `standard`. Data model: 5 spec fields — see Data Model §Printing. |
| Acceptance Criteria | - GIVEN a new Print Style, WHEN required fields (print_style_name, css) are missing, THEN the system blocks save with a validation error |
| System Impact | table `print_style` in service `core` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Print Format Copy** (`print_format_copy`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Page** (4):

- print
- Migrate Print Designer Formats
- Print Format Editor
- Report Print

**Sidebar** (1):

- Printing

**Workspace** (1):

- Printing

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `printing/fieldtypes.py` | 1 | — |
| `printing/layout.py` | 8 | — |
| `printing/print_style_presets.py` | 1 | — |
