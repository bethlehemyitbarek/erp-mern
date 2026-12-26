# W31: Custom — Functional Requirements

> ERPNext-MERN · 5 DocTypes (4 standalone, 1 child) · 4 requirements

## Overview

Customization: custom fields, property setters, client scripts, custom roles and workspaces.

## Requirements

### CZ-01: Client Script [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CZ-01 |
| Requirement Name | Client Script |
| Module | Custom / DocType Client Script |
| Priority | P1 |
| Actor | System Manager, Administrator |
| Source | ERPNext Custom module — doctype spec `core/doctypes/client_script.json` + ported controller |
| Python Source | `frappe\frappe\custom\doctype\client_script\client_script.py` — 2 class members, 0 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Client Script records in the Custom module. Each record shall be named per rule `Prompt`. Required fields: `dt` (DocType). References: `dt` → DocType; `module` → Module Def. Flags: `enabled`. The system shall reject the record with `DocType (dt) is required` when the rule fails. The system shall reject the record with `Script is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §Custom. |
| Acceptance Criteria | - GIVEN a new Client Script, WHEN required fields (dt) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Client Script violating the rule, WHEN it is saved, THEN the system blocks with "DocType (dt) is required"<br>- GIVEN a Client Script violating the rule, WHEN it is saved, THEN the system blocks with "Script is required" |
| System Impact | table `client_script` in service `core`; controller `services/core/controllers/client_script.js` |

### CZ-02: Custom Field [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CZ-02 |
| Requirement Name | Custom Field |
| Module | Custom / DocType Custom Field |
| Priority | P1 |
| Actor | Administrator, System Manager |
| Source | ERPNext Custom module — doctype spec `core/doctypes/custom_field.json` + ported controller |
| Python Source | `frappe\frappe\custom\doctype\custom_field\custom_field.py` — 9 class members, 8 module functions; lifecycle hooks pending port: before_insert, on_update, on_trash; whitelisted: get_fields_label, rename_fieldname |
| Description | The system shall maintain Custom Field records in the Custom module. Required fields: `dt` (DocType), `fieldtype` (Field Type). References: `dt` → DocType; `module` → Module Def. Flags: `fetch_if_empty`, `collapsible`, `reqd`, `unique`, `is_virtual`, `read_only`, `ignore_user_permissions`, `hidden`, `print_hide`, `print_hide_if_no_value`, `no_copy`, `ignore_versioning`, `allow_on_submit`, `in_list_view`, `in_standard_filter`, `in_global_search`, `bold`, `report_hide`, `search_index`, `ignore_xss_filter`, `translatable`, `allow_in_quick_entry`, `allow_bulk_edit`, `in_preview`, `hide_seconds`, `hide_days`, `hide_border`, `non_negative`, `is_system_generated`, `is_app_disabled`, `sort_options`, `show_dashboard`, `set_only_once`, `mask`, `make_attachment_public`, `remember_last_selected_value`, `in_import_template`. The system shall reject the record with `DocType (dt) is required` when the rule fails. The system shall reject the record with `Invalid fieldtype` when the rule fails. The system shall reject the record with `Field ${doc.fieldname} already exists on ${doc.dt}` when the rule fails. Reads/writes other doctypes: `Custom Field`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 68 spec fields — see Data Model §Custom. |
| Acceptance Criteria | - GIVEN a new Custom Field, WHEN required fields (dt, fieldtype) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Custom Field violating the rule, WHEN it is saved, THEN the system blocks with "DocType (dt) is required"<br>- GIVEN a Custom Field violating the rule, WHEN it is saved, THEN the system blocks with "Invalid fieldtype"<br>- GIVEN a Custom Field violating the rule, WHEN it is saved, THEN the system blocks with "Field ${doc.fieldname} already exists on ${doc.dt}" |
| System Impact | table `custom_field` in service `core`; controller `services/core/controllers/custom_field.js` |

### CZ-03: Customize Form [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CZ-03 |
| Requirement Name | Customize Form |
| Module | Custom / DocType Customize Form |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Custom module — doctype spec `core/doctypes/customize_form.json` + ported controller |
| Python Source | `frappe\frappe\custom\doctype\customize_form\customize_form.py` — 29 class members, 4 module functions; lifecycle hooks pending port: on_update; whitelisted: get_orphaned_columns, get_link_filters_from_doc_without_customisations |
| Description | The system shall maintain Customize Form records in the Custom module. Each record shall be named per rule `DL.####`. Required fields: `fields` (Fields). References: `doc_type` → DocType; `default_print_format` → Print Format; `default_email_template` → Email Template. Child tables: `fields` (Customize Form Field); `links` (DocType Link); `actions` (DocType Action); `states` (DocType State). Flags: `hide_toolbar`, `allow_copy`, `istable`, `editable_grid`, `quick_entry`, `track_changes`, `track_views`, `allow_auto_repeat`, `allow_import`, `allow_bulk_edit`, `email_append_to`, `show_preview_popup`, `show_title_field_in_link`, `translated_doctype`, `show_image_in_link`, `make_attachments_public`, `force_private_attachments`, `queue_in_background`, `force_re_route_to_default_view`, `is_calendar_and_gantt`, `protect_attached_files`, `enable_upload_first_workflow`, `show_name_in_global_search`. The system shall reject the record with `DocType is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 66 spec fields — see Data Model §Custom. |
| Acceptance Criteria | - GIVEN a new Customize Form, WHEN required fields (fields) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Customize Form violating the rule, WHEN it is saved, THEN the system blocks with "DocType is required" |
| System Impact | table `customize_form` in service `core`; controller `services/core/controllers/customize_form.js` |

### CZ-04: Property Setter [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CZ-04 |
| Requirement Name | Property Setter |
| Module | Custom / DocType Property Setter |
| Priority | P1 |
| Actor | Administrator, System Manager |
| Source | ERPNext Custom module — doctype spec `core/doctypes/property_setter.json` + ported controller |
| Python Source | `frappe\frappe\custom\doctype\property_setter\property_setter.py` — 7 class members, 4 module functions; lifecycle hooks pending port: on_trash, on_update |
| Description | The system shall maintain Property Setter records in the Custom module. Required fields: `doctype_or_field` (Applied On), `doc_type` (DocType), `property` (Property). References: `doc_type` → DocType; `module` → Module Def. Flags: `is_system_generated`, `is_app_disabled`. The system shall reject the record with `doctype_or_field is required` when the rule fails. The system shall reject the record with `doc_type is required` when the rule fails. The system shall reject the record with `property is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 15 spec fields — see Data Model §Custom. |
| Acceptance Criteria | - GIVEN a new Property Setter, WHEN required fields (doctype_or_field, doc_type, property) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Property Setter violating the rule, WHEN it is saved, THEN the system blocks with "doctype_or_field is required"<br>- GIVEN a Property Setter violating the rule, WHEN it is saved, THEN the system blocks with "doc_type is required"<br>- GIVEN a Property Setter violating the rule, WHEN it is saved, THEN the system blocks with "property is required" |
| System Impact | table `property_setter` in service `core`; controller `services/core/controllers/property_setter.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Customize Form Field** (`customize_form_field`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Audit System Hooks | Script Report | Property Setter | .py script | System Manager | not ported |
