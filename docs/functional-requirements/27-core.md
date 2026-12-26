# W27: Core — Functional Requirements

> ERPNext-MERN · 116 DocTypes (71 standalone, 45 child) · 71 requirements

## Overview

Platform framework: DocType metadata and customization, files and attachments, comments, versions, tags, notes, todos, events, logs (error, activity, access, audit), reports and prepared reports, dashboards, workspaces and pages, scheduling and RQ jobs, notifications, data import/export, bulk update, document naming rules, print formats, system/security settings, translations and the system console.

## Requirements

### CO-01: Access Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-01 |
| Requirement Name | Access Log |
| Module | Core / DocType Access Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `identity/doctypes/access_log.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\access_log\access_log.py` — 1 class members, 1 module functions |
| Description | The system shall maintain Access Log records in the Core module. References: `user` → User. Business logic hooks executed on the document pipeline: validate. Data model: 17 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Access Log, WHEN saved, THEN it is persisted and readable via /api/resource/Access Log |
| System Impact | table `access_log` in service `identity`; controller `services/identity/controllers/access_log.js` |

### CO-02: Activity Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-02 |
| Requirement Name | Activity Log |
| Module | Core / DocType Activity Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `identity/doctypes/activity_log.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\activity_log\activity_log.py` — 5 class members, 2 module functions; lifecycle hooks pending port: before_insert |
| Description | The system shall maintain Activity Log records in the Core module. Required fields: `subject` (Subject). References: `reference_doctype` → DocType; `timeline_doctype` → DocType; `link_doctype` → DocType; `user` → User. Business logic hooks executed on the document pipeline: validate. Data model: 21 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Activity Log, WHEN required fields (subject) are missing, THEN the system blocks save with a validation error |
| System Impact | table `activity_log` in service `identity`; controller `services/identity/controllers/activity_log.js` |

### CO-03: API Request Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-03 |
| Requirement Name | API Request Log |
| Module | Core / DocType API Request Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/api_request_log.json` |
| Python Source | `frappe\frappe\core\doctype\api_request_log\api_request_log.py` — 1 class members, 0 module functions |
| Description | The system shall maintain API Request Log records in the Core module. References: `user` → User. Data model: 3 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid API Request Log, WHEN saved, THEN it is persisted and readable via /api/resource/API Request Log |
| System Impact | table `api_request_log` in service `core` |

### CO-04: Attachment Queue [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-04 |
| Requirement Name | Attachment Queue |
| Module | Core / DocType Attachment Queue |
| Priority | P2 |
| Actor | System Manager, Desk User |
| Source | ERPNext Core module — doctype spec `core/doctypes/attachment_queue.json` |
| Python Source | `frappe\frappe\core\doctype\attachment_queue\attachment_queue.py` — 7 class members, 5 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Attachment Queue records in the Core module. Required fields: `source_file` (Source File), `document_type` (Target Document Type). References: `document_type` → DocType. Data model: 4 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Attachment Queue, WHEN required fields (source_file, document_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `attachment_queue` in service `core` |

### CO-05: Audit Trail [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-05 |
| Requirement Name | Audit Trail |
| Module | Core / DocType Audit Trail |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/audit_trail.json` |
| Python Source | `frappe\frappe\core\doctype\audit_trail\audit_trail.py` — 8 class members, 2 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Audit Trail records in the Core module. Required fields: `doctype_name` (DocType), `document` (Document). References: `doctype_name` → DocType. Data model: 13 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Audit Trail, WHEN required fields (doctype_name, document) are missing, THEN the system blocks save with a validation error |
| System Impact | table `audit_trail` in service `core` |

### CO-06: Background Task [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-06 |
| Requirement Name | Background Task |
| Module | Core / DocType Background Task |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/background_task.json` |
| Python Source | `frappe\frappe\core\doctype\background_task\background_task.py` — 9 class members, 5 module functions; lifecycle hooks pending port: before_insert, after_insert; whitelisted: get_recent_tasks, get_cached_task_status, stop_task, retry_task |
| Description | The system shall maintain Background Task records in the Core module. Each record shall be named per rule `field:task_id`. Required fields: `task_id` (Task ID), `task_name` (Task Name), `status` (Status), `user` (User), `method` (Method). References: `user` → User; `ref_doctype` → DocType. Flags: `allow_user_cancellation`, `allow_user_retry`, `show_progress_bar`, `is_mapreduce`. Data model: 31 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Background Task, WHEN required fields (task_id, task_name, status) are missing, THEN the system blocks save with a validation error |
| System Impact | table `background_task` in service `core` |

### CO-07: Comment [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-07 |
| Requirement Name | Comment |
| Module | Core / DocType Comment |
| Priority | P1 |
| Actor | System Manager, Website Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/comment.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\comment\comment.py` — 7 class members, 8 module functions; lifecycle hooks pending port: after_insert, on_update, on_trash |
| Description | The system shall maintain Comment records in the Core module. Required fields: `comment_type` (Comment Type). References: `reference_doctype` → DocType. Flags: `published`, `seen`. The system shall reject the record with `Reference DocType + Name are required` when the rule fails. The system shall reject the record with `Comment content is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Comment, WHEN required fields (comment_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Comment violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType + Name are required"<br>- GIVEN a Comment violating the rule, WHEN it is saved, THEN the system blocks with "Comment content is required" |
| System Impact | table `comment` in service `core`; controller `services/core/controllers/comment.js` |

### CO-08: Communication [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-08 |
| Requirement Name | Communication |
| Module | Core / DocType Communication |
| Priority | P1 |
| Actor | System Manager, Inbox User |
| Source | ERPNext Core module — doctype spec `core/doctypes/communication.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\communication\communication.py` — 30 class members, 13 module functions; lifecycle hooks pending port: onload, after_insert, before_save, on_update, on_trash |
| Description | The system shall maintain Communication records in the Core module. Required fields: `subject` (Subject), `communication_type` (Communication Type), `status` (Status), `sent_or_received` (Sent or Received). References: `reference_doctype` → DocType; `email_account` → Email Account; `in_reply_to` → Communication; `user` → User; `email_template` → Email Template. Child tables: `timeline_links` (Communication Link). Flags: `read_receipt`, `read_by_recipient`, `unread_notification_sent`, `seen`, `has_attachment`. The system shall reject the record with `Recipients are required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 46 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Communication, WHEN required fields (subject, communication_type, status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Communication violating the rule, WHEN it is saved, THEN the system blocks with "Recipients are required" |
| System Impact | table `communication` in service `core`; controller `services/core/controllers/communication.js` |

### CO-09: Custom DocPerm [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-09 |
| Requirement Name | Custom DocPerm |
| Module | Core / DocType Custom DocPerm |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `identity/doctypes/custom_docperm.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\custom_docperm\custom_docperm.py` — 4 class members, 1 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Custom DocPerm records in the Core module. Required fields: `role` (Role). References: `role` → Role. Flags: `if_owner`, `read`, `write`, `create`, `delete`, `submit`, `cancel`, `amend`, `mask`, `report`, `export`, `import`, `share`, `print`, `email`, `select`, `is_app_disabled`. The system shall reject the record with `Parent (doctype) is required` when the rule fails. The system shall reject the record with `Role is required` when the rule fails. The system shall reject the record with `Permlevel must be 0-9` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 26 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Custom DocPerm, WHEN required fields (role) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Custom DocPerm violating the rule, WHEN it is saved, THEN the system blocks with "Parent (doctype) is required"<br>- GIVEN a Custom DocPerm violating the rule, WHEN it is saved, THEN the system blocks with "Role is required"<br>- GIVEN a Custom DocPerm violating the rule, WHEN it is saved, THEN the system blocks with "Permlevel must be 0-9" |
| System Impact | table `custom_docperm` in service `identity`; controller `services/identity/controllers/custom_docperm.js` |

### CO-10: Custom Icon [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-10 |
| Requirement Name | Custom Icon |
| Module | Core / DocType Custom Icon |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/custom_icon.json` |
| Python Source | `frappe\frappe\core\doctype\custom_icon\custom_icon.py` — 3 class members, 6 module functions; lifecycle hooks pending port: validate, on_update, on_trash; whitelisted: get_custom_icons |
| Description | The system shall maintain Custom Icon records in the Core module. Each record shall be named per rule `field:icon_name`. Required fields: `icon_name` (Icon Name). Data model: 2 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Custom Icon, WHEN required fields (icon_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `custom_icon` in service `core` |

### CO-11: Custom Role [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-11 |
| Requirement Name | Custom Role |
| Module | Core / DocType Custom Role |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/custom_role.json` |
| Python Source | `frappe\frappe\core\doctype\custom_role\custom_role.py` — 2 class members, 1 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Custom Role records in the Core module. References: `page` → Page; `report` → Report. Child tables: `roles` (Has Role). Data model: 6 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Custom Role, WHEN saved, THEN it is persisted and readable via /api/resource/Custom Role |
| System Impact | table `custom_role` in service `core` |

### CO-12: Data Export [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-12 |
| Requirement Name | Data Export |
| Module | Core / DocType Data Export |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/data_export.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\data_export\data_export.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Data Export records in the Core module. Required fields: `reference_doctype` (Select Doctype), `file_type` (File Type). References: `reference_doctype` → DocType. Flags: `export_without_main_header`. The system shall reject the record with `reference_doctype is required` when the rule fails. Whitelisted methods exposed: exportData (POST /api/method/core.<method>). Data model: 7 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Data Export, WHEN required fields (reference_doctype, file_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Data Export violating the rule, WHEN it is saved, THEN the system blocks with "reference_doctype is required" |
| System Impact | table `data_export` in service `core`; controller `services/core/controllers/data_export.js` |

### CO-13: Data Import [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-13 |
| Requirement Name | Data Import |
| Module | Core / DocType Data Import |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/data_import.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\data_import\data_import.py` — 16 class members, 19 module functions; lifecycle hooks pending port: on_trash; whitelisted: get_preview_from_template, form_start_import, stop_data_import, get_import_fields, download_template, get_export_count, download_errored_template, download_skipped_rows, download_import_log, get_import_status, get_import_logs |
| Description | The system shall maintain Data Import records in the Core module. Each record shall be named per rule `{reference_doctype} Import-.#####`. Required fields: `reference_doctype` (Document Type), `import_type` (Import Type). References: `reference_doctype` → DocType. Child tables: `value_mappings` (Data Import Value Mapping); `skipped_rows` (Data Import Skipped Row). Flags: `submit_after_import`, `mute_emails`, `custom_delimiters`, `use_csv_sniffer`. The system shall reject the record with `Reference DocType is required` when the rule fails. The system shall reject the record with `Import File is required` when the rule fails. The system shall reject the record with `Import file has no content` when the rule fails. The system shall reject the record with `File has no data rows` when the rule fails. Reads/writes other doctypes: `File`. Business logic hooks executed on the document pipeline: validate, onSubmit. Whitelisted methods exposed: startImport (POST /api/method/core.<method>). Data model: 29 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Data Import, WHEN required fields (reference_doctype, import_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Data Import violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType is required"<br>- GIVEN a Data Import violating the rule, WHEN it is saved, THEN the system blocks with "Import File is required"<br>- GIVEN a Data Import violating the rule, WHEN it is saved, THEN the system blocks with "Import file has no content"<br>- GIVEN a Data Import violating the rule, WHEN it is saved, THEN the system blocks with "File has no data rows" |
| System Impact | table `data_import` in service `core`; controller `services/core/controllers/data_import.js` |

### CO-14: Data Import Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-14 |
| Requirement Name | Data Import Log |
| Module | Core / DocType Data Import Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/data_import_log.json` |
| Python Source | `frappe\frappe\core\doctype\data_import_log\data_import_log.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Data Import Log records in the Core module. References: `data_import` → Data Import. Flags: `success`. Data model: 8 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Data Import Log, WHEN saved, THEN it is persisted and readable via /api/resource/Data Import Log |
| System Impact | table `data_import_log` in service `core` |

### CO-15: Deleted Document [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-15 |
| Requirement Name | Deleted Document |
| Module | Core / DocType Deleted Document |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/deleted_document.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\deleted_document\deleted_document.py` — 1 class members, 2 module functions; whitelisted: restore, bulk_restore |
| Description | The system shall maintain Deleted Document records in the Core module. Flags: `restored`. The system shall reject the record with `deleted_doctype + deleted_name are required` when the rule fails. The system shall reject the record with `No data to restore` when the rule fails. Business logic hooks executed on the document pipeline: validate. Whitelisted methods exposed: restore (POST /api/method/core.<method>). Data model: 7 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a Deleted Document violating the rule, WHEN it is saved, THEN the system blocks with "deleted_doctype + deleted_name are required"<br>- GIVEN a Deleted Document violating the rule, WHEN it is saved, THEN the system blocks with "No data to restore" |
| System Impact | table `deleted_document` in service `core`; controller `services/core/controllers/deleted_document.js` |

### CO-16: DocShare [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-16 |
| Requirement Name | DocShare |
| Module | Core / DocType DocShare |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/docshare.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\docshare\docshare.py` — 8 class members, 1 module functions; lifecycle hooks pending port: after_insert, on_trash |
| Description | The system shall maintain DocShare records in the Core module. Required fields: `share_doctype` (Document Type), `share_name` (Document Name). References: `user` → User; `share_doctype` → DocType. Flags: `read`, `write`, `share`, `everyone`, `notify_by_email`, `submit`. The system shall reject the record with `share_doctype + share_name required` when the rule fails. The system shall reject the record with `user is required` when the rule fails. The system shall reject the record with `Cannot share with the owner` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 9 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new DocShare, WHEN required fields (share_doctype, share_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a DocShare violating the rule, WHEN it is saved, THEN the system blocks with "share_doctype + share_name required"<br>- GIVEN a DocShare violating the rule, WHEN it is saved, THEN the system blocks with "user is required"<br>- GIVEN a DocShare violating the rule, WHEN it is saved, THEN the system blocks with "Cannot share with the owner" |
| System Impact | table `docshare` in service `core`; controller `services/core/controllers/docshare.js` |

### CO-17: DocType [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-17 |
| Requirement Name | DocType |
| Module | Core / DocType DocType |
| Priority | P1 |
| Actor | System Manager, Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/doctype.json` |
| Python Source | `frappe\frappe\core\doctype\doctype\doctype.py` — 95 class members, 20 module functions; lifecycle hooks pending port: before_insert, validate, on_update, before_rename, after_rename; whitelisted: get_row_size_utilization |
| Description | The system shall maintain DocType records in the Core module. Each record shall be named per rule `Prompt`. Required fields: `module` (Module). References: `module` → Module Def; `restrict_to_domain` → Domain; `default_email_template` → Email Template. Child tables: `fields` (DocField); `permissions` (DocPerm); `actions` (DocType Action); `links` (DocType Link); `states` (DocType State). Flags: `is_submittable`, `istable`, `issingle`, `editable_grid`, `quick_entry`, `track_changes`, `track_seen`, `track_views`, `custom`, `beta`, `deprecated`, `hide_toolbar`, `allow_copy`, `allow_rename`, `allow_import`, `allow_events_in_timeline`, `allow_auto_repeat`, `show_preview_popup`, `show_name_in_global_search`, `read_only`, `in_create`, `has_web_view`, `allow_guest_to_view`, `is_tree`, `email_append_to`, `is_virtual`, `show_title_field_in_link`, `translated_doctype`, `show_image_in_link`, `make_attachments_public`, `enable_upload_first_workflow`, `force_private_attachments`, `queue_in_background`, `force_re_route_to_default_view`, `is_calendar_and_gantt`, `protect_attached_files`, `allow_bulk_edit`. Data model: 96 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new DocType, WHEN required fields (module) are missing, THEN the system blocks save with a validation error |
| System Impact | table `doctype` in service `core` |

### CO-18: DocType Layout [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-18 |
| Requirement Name | DocType Layout |
| Module | Core / DocType DocType Layout |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/doctype_layout.json` |
| Python Source | `frappe\frappe\core\doctype\doctype_layout\doctype_layout.py` — 7 class members, 1 module functions; lifecycle hooks pending port: on_update, validate; whitelisted: get_layouts_for_doctype |
| Description | The system shall maintain DocType Layout records in the Core module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `document_type` (Document Type). References: `document_type` → DocType; `module` → Module Def; `based_on` → DocType Layout; `default_print_format` → Print Format; `default_email_template` → Email Template. Child tables: `fields` (DocType Layout Field); `child_tables` (DocType Layout Child Table). Flags: `is_child_table`, `is_standard`. Data model: 19 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new DocType Layout, WHEN required fields (title, document_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `doctype_layout` in service `core` |

### CO-19: DocType Settings Map [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-19 |
| Requirement Name | DocType Settings Map |
| Module | Core / DocType DocType Settings Map |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/doctype_settings_map.json` |
| Python Source | `frappe\frappe\core\doctype\doctype_settings_map\doctype_settings_map.py` — 13 class members, 0 module functions; lifecycle hooks pending port: before_naming, autoname, validate, on_update, on_trash |
| Description | The system shall maintain DocType Settings Map records in the Core module. Required fields: `applies_to_doctype` (Applies to DocType). References: `applies_to_doctype` → DocType; `module` → Module Def. Child tables: `mappings` (DocType Settings Map Item). Flags: `is_standard`, `is_active`. Data model: 5 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new DocType Settings Map, WHEN required fields (applies_to_doctype) are missing, THEN the system blocks save with a validation error |
| System Impact | table `doctype_settings_map` in service `core` |

### CO-20: Document Naming Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-20 |
| Requirement Name | Document Naming Rule |
| Module | Core / DocType Document Naming Rule |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/document_naming_rule.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\document_naming_rule\document_naming_rule.py` — 8 class members, 0 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Document Naming Rule records in the Core module. Required fields: `document_type` (Document Type), `prefix` (Prefix), `prefix_digits` (Digits). References: `document_type` → DocType. Child tables: `conditions` (Document Naming Rule Condition). Flags: `disabled`. The system shall reject the record with `Document Type is required` when the rule fails. The system shall reject the record with `Prefix is required` when the rule fails. The system shall reject the record with `Digits must be 1-10` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Document Naming Rule, WHEN required fields (document_type, prefix, prefix_digits) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Document Naming Rule violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required"<br>- GIVEN a Document Naming Rule violating the rule, WHEN it is saved, THEN the system blocks with "Prefix is required"<br>- GIVEN a Document Naming Rule violating the rule, WHEN it is saved, THEN the system blocks with "Digits must be 1-10" |
| System Impact | table `document_naming_rule` in service `core`; controller `services/core/controllers/document_naming_rule.js` |

### CO-21: Document Naming Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-21 |
| Requirement Name | Document Naming Settings |
| Module | Core / DocType Document Naming Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/document_naming_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\document_naming_settings\document_naming_settings.py` — 18 class members, 0 module functions |
| Description | The system shall maintain Document Naming Settings records in the Core module. Required fields: `default_amend_naming` (Default Amendment Naming). Child tables: `amend_naming_override` (Amended Document Naming Settings). Flags: `user_must_always_select`. The system shall reject the record with `Naming rows need document_type` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Document Naming Settings, WHEN required fields (default_amend_naming) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Document Naming Settings violating the rule, WHEN it is saved, THEN the system blocks with "Naming rows need document_type" |
| System Impact | table `document_naming_settings` in service `core`; controller `services/core/controllers/document_naming_settings.js` |

### CO-22: Document Share Key [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-22 |
| Requirement Name | Document Share Key |
| Module | Core / DocType Document Share Key |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/document_share_key.json` |
| Python Source | `frappe\frappe\core\doctype\document_share_key\document_share_key.py` — 1 class members, 1 module functions; lifecycle hooks pending port: before_insert |
| Description | The system shall maintain Document Share Key records in the Core module. References: `reference_doctype` → DocType. Data model: 4 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Document Share Key, WHEN saved, THEN it is persisted and readable via /api/resource/Document Share Key |
| System Impact | table `document_share_key` in service `core` |

### CO-23: Domain [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-23 |
| Requirement Name | Domain |
| Module | Core / DocType Domain |
| Priority | P1 |
| Actor | Administrator, System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/domain.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\domain\domain.py` — 8 class members, 0 module functions |
| Description | The system shall maintain Domain records in the Core module. Each record shall be named per rule `field:domain`. Required fields: `domain` (Domain). Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Domain, WHEN required fields (domain) are missing, THEN the system blocks save with a validation error |
| System Impact | table `domain` in service `core`; controller `services/core/controllers/domain.js` |

### CO-24: Domain Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-24 |
| Requirement Name | Domain Settings |
| Module | Core / DocType Domain Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/domain_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\domain_settings\domain_settings.py` — 5 class members, 2 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Domain Settings records in the Core module. Child tables: `active_domains` (Has Domain). Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Domain Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Domain Settings |
| System Impact | table `domain_settings` in service `core`; controller `services/core/controllers/domain_settings.js` |

### CO-25: DuckDB Sync [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-25 |
| Requirement Name | DuckDB Sync |
| Module | Core / DocType DuckDB Sync |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Sales Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/duckdb_sync.json` |
| Python Source | `frappe\frappe\core\doctype\duckdb_sync\duckdb_sync.py` — 7 class members, 8 module functions; lifecycle hooks pending port: before_save, on_submit, on_cancel, on_trash; whitelisted: is_data_sync_pending, start_data_sync |
| Description | The system shall maintain DuckDB Sync records in the Core module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `doc_type` (Doctype). References: `doc_type` → DocType; `amended_from` → DuckDB Sync. Child tables: `db_tables` (DuckDB Sync Item). Data model: 6 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new DuckDB Sync, WHEN required fields (doc_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted DuckDB Sync, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `duckdb_sync` in service `core` |

### CO-26: Error Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-26 |
| Requirement Name | Error Log |
| Module | Core / DocType Error Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/error_log.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\error_log\error_log.py` — 3 class members, 4 module functions; lifecycle hooks pending port: onload; whitelisted: clear_error_logs, get_queued_error_log_count, flush_error_logs |
| Description | The system shall maintain Error Log records in the Core module. References: `reference_doctype` → DocType. Flags: `seen`. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Error Log, WHEN saved, THEN it is persisted and readable via /api/resource/Error Log |
| System Impact | table `error_log` in service `core`; controller `services/core/controllers/error_log.js` |

### CO-27: File [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-27 |
| Requirement Name | File |
| Module | Core / DocType File |
| Priority | P1 |
| Actor | System Manager, All |
| Source | ERPNext Core module — doctype spec `core/doctypes/file.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\file\file.py` — 63 class members, 9 module functions; lifecycle hooks pending port: before_insert, after_insert, before_validate, before_save, after_rename, on_trash |
| Description | The system shall maintain File records in the Core module. References: `folder` → File; `attached_to_doctype` → DocType; `blob` → File Blob. Flags: `is_private`, `is_home_folder`, `is_attachments_folder`, `is_folder`, `uploaded_to_dropbox`, `uploaded_to_google_drive`. The system shall reject the record with `File needs file_url or file_name` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 25 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a File violating the rule, WHEN it is saved, THEN the system blocks with "File needs file_url or file_name" |
| System Impact | table `file` in service `core`; controller `services/core/controllers/file.js` |

### CO-28: File Blob [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-28 |
| Requirement Name | File Blob |
| Module | Core / DocType File Blob |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/file_blob.json` |
| Python Source | `frappe\frappe\core\doctype\file_blob\file_blob.py` — 1 class members, 0 module functions |
| Description | The system shall maintain File Blob records in the Core module. Required fields: `key` (Key), `checksum` (Checksum (SHA-256)), `driver` (Driver). Flags: `is_private`, `is_on_disk`. Data model: 9 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new File Blob, WHEN required fields (key, checksum, driver) are missing, THEN the system blocks save with a validation error |
| System Impact | table `file_blob` in service `core` |

### CO-29: Installed Applications [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-29 |
| Requirement Name | Installed Applications |
| Module | Core / DocType Installed Applications |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/installed_applications.json` |
| Python Source | `frappe\frappe\core\doctype\installed_applications\installed_applications.py` — 3 class members, 10 module functions; whitelisted: update_installed_apps_order, set_app_state, get_installed_app_order |
| Description | The system shall maintain Installed Applications records in the Core module. Child tables: `installed_applications` (Installed Application). Data model: 1 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Installed Applications, WHEN saved, THEN it is persisted and readable via /api/resource/Installed Applications |
| System Impact | table `installed_applications` in service `core` |

### CO-30: Language [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-30 |
| Requirement Name | Language |
| Module | Core / DocType Language |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/language.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\language\language.py` — 4 class members, 2 module functions; lifecycle hooks pending port: validate, before_rename, on_update |
| Description | The system shall maintain Language records in the Core module. Each record shall be named per rule `field:language_code`. Required fields: `language_code` (Language Code), `language_name` (Language Name). References: `based_on` → Language. Flags: `enabled`. Business logic hooks executed on the document pipeline: autoname. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Language, WHEN required fields (language_code, language_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `language` in service `core`; controller `services/core/controllers/language.js` |

### CO-31: Log Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-31 |
| Requirement Name | Log Settings |
| Module | Core / DocType Log Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/log_settings.json` |
| Python Source | `frappe\frappe\core\doctype\log_settings\log_settings.py` — 7 class members, 5 module functions; lifecycle hooks pending port: validate; whitelisted: has_unseen_error_log |
| Description | The system shall maintain Log Settings records in the Core module. Child tables: `logs_to_clear` (Logs To Clear). Data model: 1 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Log Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Log Settings |
| System Impact | table `log_settings` in service `core` |

### CO-32: MapReduce Job [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-32 |
| Requirement Name | MapReduce Job |
| Module | Core / DocType MapReduce Job |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/mapreduce_job.json` |
| Python Source | `frappe\frappe\core\doctype\mapreduce_job\mapreduce_job.py` — 5 class members, 12 module functions; lifecycle hooks pending port: before_insert, on_submit, on_trash, on_cancel; whitelisted: start_execution, force_retry, pause_execution, get_progress |
| Description | The system shall maintain MapReduce Job records in the Core module. Each record shall be named per rule `autoincrement`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `map` (Map Function), `reduce` (Reduce Function), `data` (Data), `job_name` (Job Name). References: `amended_from` → MapReduce Job; `document_type` → DocType. Flags: `callback_executed`. Data model: 13 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new MapReduce Job, WHEN required fields (map, reduce, data) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted MapReduce Job, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `mapreduce_job` in service `core` |

### CO-33: MapReduce Task [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-33 |
| Requirement Name | MapReduce Task |
| Module | Core / DocType MapReduce Task |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/mapreduce_task.json` |
| Python Source | `frappe\frappe\core\doctype\mapreduce_task\mapreduce_task.py` — 0 class members, 1 module functions |
| Description | The system shall maintain MapReduce Task records in the Core module. Each record shall be named per rule `autoincrement`. References: `master` → MapReduce Job. Data model: 8 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid MapReduce Task, WHEN saved, THEN it is persisted and readable via /api/resource/MapReduce Task |
| System Impact | table `mapreduce_task` in service `core` |

### CO-34: Module Def [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-34 |
| Requirement Name | Module Def |
| Module | Core / DocType Module Def |
| Priority | P1 |
| Actor | Administrator, System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/module_def.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\module_def\module_def.py` — 9 class members, 2 module functions; lifecycle hooks pending port: after_insert, on_update, on_trash, before_rename; whitelisted: get_installed_apps |
| Description | The system shall maintain Module Def records in the Core module. Each record shall be named per rule `field:module_name`. Required fields: `module_name` (Module Name). References: `restrict_to_domain` → Domain; `package` → Package. Flags: `custom`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 9 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Module Def, WHEN required fields (module_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `module_def` in service `core`; controller `services/core/controllers/module_def.js` |

### CO-35: Module Profile [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-35 |
| Requirement Name | Module Profile |
| Module | Core / DocType Module Profile |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `identity/doctypes/module_profile.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\module_profile\module_profile.py` — 4 class members, 0 module functions; lifecycle hooks pending port: onload, on_update |
| Description | The system shall maintain Module Profile records in the Core module. Each record shall be named per rule `field:module_profile_name`. Required fields: `module_profile_name` (Module Profile Name). Child tables: `block_modules` (Block Module). The system shall reject the record with `Module Profile name is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 3 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Module Profile, WHEN required fields (module_profile_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Module Profile violating the rule, WHEN it is saved, THEN the system blocks with "Module Profile name is required" |
| System Impact | table `module_profile` in service `identity`; controller `services/identity/controllers/module_profile.js` |

### CO-36: Navbar Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-36 |
| Requirement Name | Navbar Settings |
| Module | Core / DocType Navbar Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/navbar_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\navbar_settings\navbar_settings.py` — 1 class members, 4 module functions |
| Description | The system shall maintain Navbar Settings records in the Core module. Child tables: `settings_dropdown` (Navbar Item); `help_dropdown` (Navbar Item). Flags: `dismissible_announcement_widget`. The system shall reject the record with `Navbar rows need item_label` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 9 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a Navbar Settings violating the rule, WHEN it is saved, THEN the system blocks with "Navbar rows need item_label" |
| System Impact | table `navbar_settings` in service `core`; controller `services/core/controllers/navbar_settings.js` |

### CO-37: Package [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-37 |
| Requirement Name | Package |
| Module | Core / DocType Package |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/package.json` |
| Python Source | `frappe\frappe\core\doctype\package\package.py` — 1 class members, 1 module functions; lifecycle hooks pending port: validate; whitelisted: get_license_text |
| Description | The system shall maintain Package records in the Core module. Each record shall be named per rule `Prompt`. Required fields: `package_name` (Package Name). Data model: 4 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Package, WHEN required fields (package_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `package` in service `core` |

### CO-38: Package Import [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-38 |
| Requirement Name | Package Import |
| Module | Core / DocType Package Import |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/package_import.json` |
| Python Source | `frappe\frappe\core\doctype\package_import\package_import.py` — 2 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Package Import records in the Core module. Each record shall be named per rule `format:Package Import at {creation}`. Flags: `activate`, `force`. Data model: 4 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Package Import, WHEN saved, THEN it is persisted and readable via /api/resource/Package Import |
| System Impact | table `package_import` in service `core` |

### CO-39: Package Release [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-39 |
| Requirement Name | Package Release |
| Module | Core / DocType Package Release |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/package_release.json` |
| Python Source | `frappe\frappe\core\doctype\package_release\package_release.py` — 7 class members, 0 module functions; lifecycle hooks pending port: autoname, validate |
| Description | The system shall maintain Package Release records in the Core module. Required fields: `package` (Package). References: `package` → Package. Flags: `publish`. Data model: 9 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Package Release, WHEN required fields (package) are missing, THEN the system blocks save with a validation error |
| System Impact | table `package_release` in service `core` |

### CO-40: Page [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-40 |
| Requirement Name | Page |
| Module | Core / DocType Page |
| Priority | P1 |
| Actor | Administrator, System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/page.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\page\page.py` — 15 class members, 2 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Page records in the Core module. Each record shall be named per rule `field:page_name`. Required fields: `page_name` (Page Name), `module` (Module), `standard` (Standard). References: `module` → Module Def; `restrict_to_domain` → Domain. Child tables: `roles` (Has Role). Flags: `system_page`, `shared_page`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 14 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Page, WHEN required fields (page_name, module, standard) are missing, THEN the system blocks save with a validation error |
| System Impact | table `page` in service `core`; controller `services/core/controllers/page.js` |

### CO-41: Patch Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-41 |
| Requirement Name | Patch Log |
| Module | Core / DocType Patch Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/patch_log.json` |
| Python Source | `frappe\frappe\core\doctype\patch_log\patch_log.py` — 0 class members, 1 module functions |
| Description | The system shall maintain Patch Log records in the Core module. Flags: `skipped`. Data model: 3 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Patch Log, WHEN saved, THEN it is persisted and readable via /api/resource/Patch Log |
| System Impact | table `patch_log` in service `core` |

### CO-42: Permission Inspector [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-42 |
| Requirement Name | Permission Inspector |
| Module | Core / DocType Permission Inspector |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/permission_inspector.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\permission_inspector\permission_inspector.py` — 10 class members, 1 module functions; lifecycle hooks pending port: onload; whitelisted: inspect |
| Description | The system shall maintain Permission Inspector records in the Core module. Required fields: `ref_doctype` (DocType), `user` (User). References: `ref_doctype` → DocType; `user` → User. The system shall reject the record with `doc_type + docname required` when the rule fails. Whitelisted methods exposed: read (POST /api/method/core.<method>). Data model: 11 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Permission Inspector, WHEN required fields (ref_doctype, user) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Permission Inspector violating the rule, WHEN it is saved, THEN the system blocks with "doc_type + docname required" |
| System Impact | table `permission_inspector` in service `core`; controller `services/core/controllers/permission_inspector.js` |

### CO-43: Permission Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-43 |
| Requirement Name | Permission Log |
| Module | Core / DocType Permission Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/permission_log.json` |
| Python Source | `frappe\frappe\core\doctype\permission_log\permission_log.py` — 2 class members, 11 module functions |
| Description | The system shall maintain Permission Log records in the Core module. Required fields: `for_doctype` (For DocType), `for_document` (For Document). References: `changed_by` → User; `for_doctype` → DocType; `reference_type` → DocType. Data model: 15 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Permission Log, WHEN required fields (for_doctype, for_document) are missing, THEN the system blocks save with a validation error |
| System Impact | table `permission_log` in service `core` |

### CO-44: Permission Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-44 |
| Requirement Name | Permission Type |
| Module | Core / DocType Permission Type |
| Priority | P1 |
| Actor | Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/permission_type.json` |
| Python Source | `frappe\frappe\core\doctype\permission_type\permission_type.py` — 12 class members, 1 module functions; lifecycle hooks pending port: autoname, before_insert, validate, on_update, on_trash |
| Description | The system shall maintain Permission Type records in the Core module. Required fields: `perm_type` (Permission Type), `doc_type` (Applies To (DocType)). References: `doc_type` → DocType. Data model: 2 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Permission Type, WHEN required fields (perm_type, doc_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `permission_type` in service `core` |

### CO-45: Prepared Report [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-45 |
| Requirement Name | Prepared Report |
| Module | Core / DocType Prepared Report |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/prepared_report.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\prepared_report\prepared_report.py` — 7 class members, 18 module functions; lifecycle hooks pending port: before_insert, on_trash, after_insert; whitelisted: make_prepared_report, stop_prepared_report, get_reports_in_queued_state, delete_prepared_reports, enqueue_json_to_csv_conversion |
| Description | The system shall maintain Prepared Report records in the Core module. Required fields: `report_name` (Report Name). The system shall reject the record with `Report Name is required` when the rule fails. Reads/writes other doctypes: `Report`. Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 13 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Prepared Report, WHEN required fields (report_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Prepared Report violating the rule, WHEN it is saved, THEN the system blocks with "Report Name is required" |
| System Impact | table `prepared_report` in service `core`; controller `services/core/controllers/prepared_report.js` |

### CO-46: Recorder [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-46 |
| Requirement Name | Recorder |
| Module | Core / DocType Recorder |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/recorder.json` |
| Python Source | `frappe\frappe\core\doctype\recorder\recorder.py` — 9 class members, 12 module functions; whitelisted: add_indexes, optimize |
| Description | The system shall maintain Recorder records in the Core module. Child tables: `sql_queries` (Recorder Query); `timeline` (Recorder Event); `suggested_indexes` (Recorder Suggested Index). Data model: 22 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Recorder, WHEN saved, THEN it is persisted and readable via /api/resource/Recorder |
| System Impact | table `recorder` in service `core` |

### CO-47: Report [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-47 |
| Requirement Name | Report |
| Module | Core / DocType Report |
| Priority | P1 |
| Actor | Administrator, System Manager, Report Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/report.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\report\report.py` — 40 class members, 13 module functions; lifecycle hooks pending port: before_insert, on_update, on_trash |
| Description | The system shall maintain Report records in the Core module. Each record shall be named per rule `field:report_name`. Required fields: `report_name` (Report Name), `ref_doctype` (Ref DocType), `is_standard` (Is Standard), `report_type` (Report Type). References: `ref_doctype` → DocType; `module` → Module Def; `default_print_format` → Print Format; `default_letter_head` → Letter Head. Child tables: `roles` (Has Role); `filters` (Report Filter); `columns` (Report Column); `doctype_to_sync` (Doctype To Sync). Flags: `add_total_row`, `disabled`, `prepared_report`, `generate_csv`, `add_translate_data`, `site_print_defaults`, `disable_prepared_report_automation`, `snapshot_report`, `validate_filters`. The system shall reject the record with `Report Name is required` when the rule fails. The system shall reject the record with `Reference DocType is required` when the rule fails. The system shall reject the record with `Query Reports need a query` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 35 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Report, WHEN required fields (report_name, ref_doctype, is_standard) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Report violating the rule, WHEN it is saved, THEN the system blocks with "Report Name is required"<br>- GIVEN a Report violating the rule, WHEN it is saved, THEN the system blocks with "Reference DocType is required"<br>- GIVEN a Report violating the rule, WHEN it is saved, THEN the system blocks with "Query Reports need a query" |
| System Impact | table `report` in service `core`; controller `services/core/controllers/report.js` |

### CO-48: Role [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-48 |
| Requirement Name | Role |
| Module | Core / DocType Role |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `identity/doctypes/role.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\role\role.py` — 10 class members, 4 module functions; lifecycle hooks pending port: before_rename, after_insert, on_update |
| Description | The system shall maintain Role records in the Core module. Each record shall be named per rule `field:role_name`. Required fields: `role_name` (Role Name). References: `restrict_to_domain` → Domain. Flags: `disabled`, `is_custom`, `desk_access`, `two_factor_auth`. The system shall reject the record with `Role Name is required` when the rule fails. The system shall reject the record with `Cannot disable ${doc.role_name}` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 20 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Role, WHEN required fields (role_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Role violating the rule, WHEN it is saved, THEN the system blocks with "Role Name is required"<br>- GIVEN a Role violating the rule, WHEN it is saved, THEN the system blocks with "Cannot disable ${doc.role_name}" |
| System Impact | table `role` in service `identity`; controller `services/identity/controllers/role.js` |

### CO-49: Role Permission for Page and Report [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-49 |
| Requirement Name | Role Permission for Page and Report |
| Module | Core / DocType Role Permission for Page and Report |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/role_permission_for_page_and_report.json` |
| Python Source | `frappe\frappe\core\doctype\role_permission_for_page_and_report\role_permission_for_page_and_report.py` — 12 class members, 0 module functions |
| Description | The system shall maintain Role Permission for Page and Report records in the Core module. Required fields: `set_role_for` (Set Role For). References: `page` → Page; `report` → Report. Child tables: `roles` (Has Role). Flags: `enable_prepared_report`. Data model: 8 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Role Permission for Page and Report, WHEN required fields (set_role_for) are missing, THEN the system blocks save with a validation error |
| System Impact | table `role_permission_for_page_and_report` in service `core` |

### CO-50: Role Profile [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-50 |
| Requirement Name | Role Profile |
| Module | Core / DocType Role Profile |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `identity/doctypes/role_profile.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\role_profile\role_profile.py` — 4 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Role Profile records in the Core module. Each record shall be named per rule `role_profile`. Required fields: `role_profile` (Role Name). Child tables: `roles` (Has Role). The system shall reject the record with `Role Profile name is required` when the rule fails. The system shall reject the record with `Duplicate role ${r.role}` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 3 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Role Profile, WHEN required fields (role_profile) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Role Profile violating the rule, WHEN it is saved, THEN the system blocks with "Role Profile name is required"<br>- GIVEN a Role Profile violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate role ${r.role}" |
| System Impact | table `role_profile` in service `identity`; controller `services/identity/controllers/role_profile.js` |

### CO-51: RQ Job [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-51 |
| Requirement Name | RQ Job |
| Module | Core / DocType RQ Job |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/rq_job.json` |
| Python Source | `frappe\frappe\core\doctype\rq_job\rq_job.py` — 12 class members, 14 module functions; whitelisted: remove_failed_jobs, stop_job, get_custom_queues |
| Description | The system shall maintain RQ Job records in the Core module. Each record shall be named per rule `field:job_id`. Data model: 15 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid RQ Job, WHEN saved, THEN it is persisted and readable via /api/resource/RQ Job |
| System Impact | table `rq_job` in service `core` |

### CO-52: RQ Worker [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-52 |
| Requirement Name | RQ Worker |
| Module | Core / DocType RQ Worker |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/rq_worker.json` |
| Python Source | `frappe\frappe\core\doctype\rq_worker\rq_worker.py` — 7 class members, 2 module functions |
| Description | The system shall maintain RQ Worker records in the Core module. References: `current_job_id` → RQ Job. Data model: 16 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid RQ Worker, WHEN saved, THEN it is persisted and readable via /api/resource/RQ Worker |
| System Impact | table `rq_worker` in service `core` |

### CO-53: Scheduled Job Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-53 |
| Requirement Name | Scheduled Job Log |
| Module | Core / DocType Scheduled Job Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/scheduled_job_log.json` |
| Python Source | `frappe\frappe\core\doctype\scheduled_job_log\scheduled_job_log.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Scheduled Job Log records in the Core module. Required fields: `status` (Status), `scheduled_job_type` (Scheduled Job). References: `scheduled_job_type` → Scheduled Job Type. Data model: 4 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Scheduled Job Log, WHEN required fields (status, scheduled_job_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `scheduled_job_log` in service `core` |

### CO-54: Scheduled Job Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-54 |
| Requirement Name | Scheduled Job Type |
| Module | Core / DocType Scheduled Job Type |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/scheduled_job_type.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\scheduled_job_type\scheduled_job_type.py` — 14 class members, 14 module functions; lifecycle hooks pending port: on_trash; whitelisted: execute_event, skip_next_execution |
| Description | The system shall maintain Scheduled Job Type records in the Core module. Required fields: `method` (Method), `frequency` (Frequency). References: `server_script` → Server Script; `scheduler_event` → Scheduler Event. Flags: `stopped`, `create_log`. The system shall reject the record with `Method is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Scheduled Job Type, WHEN required fields (method, frequency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Scheduled Job Type violating the rule, WHEN it is saved, THEN the system blocks with "Method is required" |
| System Impact | table `scheduled_job_type` in service `core`; controller `services/core/controllers/scheduled_job_type.js` |

### CO-55: Scheduler Event [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-55 |
| Requirement Name | Scheduler Event |
| Module | Core / DocType Scheduler Event |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/scheduler_event.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\scheduler_event\scheduler_event.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Scheduler Event records in the Core module. Required fields: `scheduled_against` (Scheduled Against). References: `scheduled_against` → DocType. The system shall reject the record with `scheduled_against is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Scheduler Event, WHEN required fields (scheduled_against) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Scheduler Event violating the rule, WHEN it is saved, THEN the system blocks with "scheduled_against is required" |
| System Impact | table `scheduler_event` in service `core`; controller `services/core/controllers/scheduler_event.js` |

### CO-56: Security Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-56 |
| Requirement Name | Security Settings |
| Module | Core / DocType Security Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/security_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\security_settings\security_settings.py` — 10 class members, 0 module functions |
| Description | The system shall maintain Security Settings records in the Core module. Child tables: `public_contacts` (Security Settings Contact). The system shall reject the record with `Session expiry must be >= 60 seconds` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a Security Settings violating the rule, WHEN it is saved, THEN the system blocks with "Session expiry must be >= 60 seconds" |
| System Impact | table `security_settings` in service `core`; controller `services/core/controllers/security_settings.js` |

### CO-57: Server Script [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-57 |
| Requirement Name | Server Script |
| Module | Core / DocType Server Script |
| Priority | P1 |
| Actor | Script Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/server_script.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\server_script\server_script.py` — 18 class members, 3 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: enabled |
| Description | The system shall maintain Server Script records in the Core module. Each record shall be named per rule `Prompt`. Required fields: `script_type` (Script Type), `script` (Script). References: `reference_doctype` → DocType; `module` → Module Def. Child tables: `variables` (Server Script Variable). Flags: `allow_guest`, `disabled`, `enable_rate_limit`, `allow_website_user`. The system shall reject the record with `Script Type is required` when the rule fails. The system shall reject the record with `Script is required` when the rule fails. The system shall reject the record with `Script contains disallowed constructs (fs/eval/require/etc.)` when the rule fails. The system shall reject the record with `API method name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 22 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Server Script, WHEN required fields (script_type, script) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Server Script violating the rule, WHEN it is saved, THEN the system blocks with "Script Type is required"<br>- GIVEN a Server Script violating the rule, WHEN it is saved, THEN the system blocks with "Script is required"<br>- GIVEN a Server Script violating the rule, WHEN it is saved, THEN the system blocks with "Script contains disallowed constructs (fs/eval/require/etc.)"<br>- GIVEN a Server Script violating the rule, WHEN it is saved, THEN the system blocks with "API method name is required" |
| System Impact | table `server_script` in service `core`; controller `services/core/controllers/server_script.js` |

### CO-58: Session Default Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-58 |
| Requirement Name | Session Default Settings |
| Module | Core / DocType Session Default Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/session_default_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\session_default_settings\session_default_settings.py` — 0 class members, 3 module functions; whitelisted: get_session_default_values, set_session_default_values |
| Description | The system shall maintain Session Default Settings records in the Core module. Child tables: `session_defaults` (Session Default). The system shall reject the record with `Session default rows need ref_doctype` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a Session Default Settings violating the rule, WHEN it is saved, THEN the system blocks with "Session default rows need ref_doctype" |
| System Impact | table `session_default_settings` in service `core`; controller `services/core/controllers/session_default_settings.js` |

### CO-59: SMS Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-59 |
| Requirement Name | SMS Log |
| Module | Core / DocType SMS Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/sms_log.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\sms_log\sms_log.py` — 0 class members, 0 module functions |
| Description | The system shall maintain SMS Log records in the Core module. Each record shall be named per rule `SYS-SMS-.#####`. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid SMS Log, WHEN saved, THEN it is persisted and readable via /api/resource/SMS Log |
| System Impact | table `sms_log` in service `core`; controller `services/core/controllers/sms_log.js` |

### CO-60: SMS Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-60 |
| Requirement Name | SMS Settings |
| Module | Core / DocType SMS Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/sms_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\sms_settings\sms_settings.py` — 0 class members, 9 module functions; whitelisted: get_contact_number, send_sms |
| Description | The system shall maintain SMS Settings records in the Core module. Required fields: `sms_gateway_url` (SMS Gateway URL), `message_parameter` (Message Parameter), `receiver_parameter` (Receiver Parameter). Child tables: `parameters` (SMS Parameter); `allowed_roles` (Has Role). Flags: `use_post`. The system shall reject the record with `SMS Gateway URL is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new SMS Settings, WHEN required fields (sms_gateway_url, message_parameter, receiver_parameter) are missing, THEN the system blocks save with a validation error<br>- GIVEN a SMS Settings violating the rule, WHEN it is saved, THEN the system blocks with "SMS Gateway URL is required" |
| System Impact | table `sms_settings` in service `core`; controller `services/core/controllers/sms_settings.js` |

### CO-61: Submission Queue [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-61 |
| Requirement Name | Submission Queue |
| Module | Core / DocType Submission Queue |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/submission_queue.json` |
| Python Source | `frappe\frappe\core\doctype\submission_queue\submission_queue.py` — 12 class members, 3 module functions; lifecycle hooks pending port: after_insert; whitelisted: get_latest_submissions |
| Description | The system shall maintain Submission Queue records in the Core module. References: `job_id` → RQ Job; `ref_doctype` → DocType. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid Submission Queue, WHEN saved, THEN it is persisted and readable via /api/resource/Submission Queue |
| System Impact | table `submission_queue` in service `core` |

### CO-62: Success Action [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-62 |
| Requirement Name | Success Action |
| Module | Core / DocType Success Action |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/success_action.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\success_action\success_action.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Success Action records in the Core module. Each record shall be named per rule `field:ref_doctype`. Required fields: `ref_doctype` (Reference Document Type), `first_success_message` (First Success Message), `message` (Message). References: `ref_doctype` → DocType. The system shall reject the record with `Message is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Success Action, WHEN required fields (ref_doctype, first_success_message, message) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Success Action violating the rule, WHEN it is saved, THEN the system blocks with "Message is required" |
| System Impact | table `success_action` in service `core`; controller `services/core/controllers/success_action.js` |

### CO-63: System Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-63 |
| Requirement Name | System Settings |
| Module | Core / DocType System Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/system_settings.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\system_settings\system_settings.py` — 10 class members, 8 module functions; lifecycle hooks pending port: on_update; whitelisted: load |
| Description | The system shall maintain System Settings records in the Core module. Required fields: `language` (Language), `time_zone` (Time Zone), `date_format` (Date Format), `time_format` (Time Format), `number_format` (Number Format). References: `country` → Country; `language` → Language; `welcome_email_template` → Email Template; `reset_password_template` → Email Template; `currency` → Currency. Flags: `setup_complete`, `enable_scheduler`, `apply_strict_user_permissions`, `deny_multiple_sessions`, `allow_login_using_mobile_number`, `allow_login_using_user_name`, `allow_error_traceback`, `enable_password_policy`, `enable_two_factor_auth`, `bypass_2fa_for_retricted_ip_users`, `bypass_restrict_ip_check_if_2fa_enabled`, `disable_standard_email_footer`, `hide_footer_in_auto_email_reports`, `allow_guests_to_upload_files`, `logout_on_password_reset`, `enable_onboarding`, `attach_view_link`, `strip_exif_metadata_from_uploaded_images`, `encrypt_backup`, `disable_system_update_notification`, `disable_change_log_notification`, `disable_user_pass_login`, `login_with_email_link`, `disable_document_sharing`, `enable_telemetry`, `force_web_capture_mode_for_uploads`, `store_attached_pdf_document`, `use_number_format_from_currency`, `hide_empty_read_only_fields`, `show_absolute_datetime_in_timeline`, `log_api_requests`, `disable_product_suggestion`, `only_allow_system_managers_to_upload_public_files`, `allow_clearing_link_fields`, `enable_combobox_link_field`, `enable_snapshot_reports`, `sync_in_batch`, `use_classic_charts`, `enable_mcp`, `disallow_email_change`, `allow_multiple_accounts`. The system shall reject the record with `Password reset limit cannot be negative` when the rule fails. The system shall reject the record with `Max file size cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 133 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new System Settings, WHEN required fields (language, time_zone, date_format) are missing, THEN the system blocks save with a validation error<br>- GIVEN a System Settings violating the rule, WHEN it is saved, THEN the system blocks with "Password reset limit cannot be negative"<br>- GIVEN a System Settings violating the rule, WHEN it is saved, THEN the system blocks with "Max file size cannot be negative" |
| System Impact | table `system_settings` in service `core`; controller `services/core/controllers/system_settings.js` |

### CO-64: Translation [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-64 |
| Requirement Name | Translation |
| Module | Core / DocType Translation |
| Priority | P1 |
| Actor | System Manager, Translator |
| Source | ERPNext Core module — doctype spec `core/doctypes/translation.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\translation\translation.py` — 3 class members, 1 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Translation records in the Core module. Required fields: `language` (Language), `source_text` (Source Text), `translated_text` (Translated Text). References: `language` → Language. Flags: `contributed`. The system shall reject the record with `Source + Target text required` when the rule fails. The system shall reject the record with `Language is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Translation, WHEN required fields (language, source_text, translated_text) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Translation violating the rule, WHEN it is saved, THEN the system blocks with "Source + Target text required"<br>- GIVEN a Translation violating the rule, WHEN it is saved, THEN the system blocks with "Language is required" |
| System Impact | table `translation` in service `core`; controller `services/core/controllers/translation.js` |

### CO-65: User [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-65 |
| Requirement Name | User |
| Module | Core / DocType User |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `identity/doctypes/user.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\user\user.py` — 71 class members, 59 module functions; lifecycle hooks pending port: autoname, onload, before_insert, after_insert, on_update, on_trash, before_rename, after_rename; whitelisted: get_timezones, get_all_roles, get_current_user_roles, get_perm_info, has_email_account, get_email_awaiting, verify_password, confirm_email_change, change_password, get_module_profile, generate_keys, switch_theme, impersonate, bulk_add_roles, bulk_remove_roles |
| Description | The system shall maintain User records in the Core module. Required fields: `email` (Email), `first_name` (First Name). References: `language` → Language; `role_profile_name` → Role Profile; `gender` → Gender; `user_type` → User Type; `module_profile` → Module Profile; `default_workspace` → Workspace. Child tables: `roles` (Has Role); `user_emails` (User Email); `block_modules` (Block Module); `defaults` (DefaultValue); `social_logins` (User Social Login); `active_sessions` (User Session Display). Flags: `enabled`, `send_welcome_email`, `unsubscribed`, `mute_sounds`, `logout_all_sessions`, `document_follow_notify`, `thread_notify`, `send_me_a_copy`, `send_read_receipt`, `allowed_in_mentions`, `bypass_restrict_ip_check_if_2fa_enabled`, `follow_created_documents`, `follow_commented_documents`, `follow_liked_documents`, `follow_shared_documents`, `follow_assigned_documents`, `search_bar`, `notifications`, `show_my_space`, `bulk_actions`, `view_switcher`, `form_sidebar`, `timeline`, `dashboard`, `show_absolute_datetime_in_timeline`, `report_split_view`, `form_navigation_buttons`. The system shall reject the record with `Email is required` when the rule fails. The system shall reject the record with `Invalid email` when the rule fails. The system shall reject the record with `Duplicate role ${r.role}` when the rule fails. Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 111 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new User, WHEN required fields (email, first_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a User violating the rule, WHEN it is saved, THEN the system blocks with "Email is required"<br>- GIVEN a User violating the rule, WHEN it is saved, THEN the system blocks with "Invalid email"<br>- GIVEN a User violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate role ${r.role}" |
| System Impact | table `user` in service `identity`; controller `services/identity/controllers/user.js` |

### CO-66: User Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-66 |
| Requirement Name | User Group |
| Module | Core / DocType User Group |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/user_group.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\user_group\user_group.py` — 2 class members, 0 module functions; lifecycle hooks pending port: after_insert, on_trash |
| Description | The system shall maintain User Group records in the Core module. Each record shall be named per rule `Prompt`. Required fields: `user_group_members` (User Group Members). The system shall reject the record with `Duplicate member ${m.user}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new User Group, WHEN required fields (user_group_members) are missing, THEN the system blocks save with a validation error<br>- GIVEN a User Group violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate member ${m.user}" |
| System Impact | table `user_group` in service `core`; controller `services/core/controllers/user_group.js` |

### CO-67: User Invitation [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-67 |
| Requirement Name | User Invitation |
| Module | Core / DocType User Invitation |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/user_invitation.json` |
| Python Source | `frappe\frappe\core\doctype\user_invitation\user_invitation.py` — 18 class members, 6 module functions; lifecycle hooks pending port: before_insert, after_insert |
| Description | The system shall maintain User Invitation records in the Core module. Required fields: `email` (Email), `app_name` (App Name), `redirect_to_path` (Redirect To Path), `roles` (Roles). References: `invited_by` → User; `user` → User. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new User Invitation, WHEN required fields (email, app_name, redirect_to_path) are missing, THEN the system blocks save with a validation error |
| System Impact | table `user_invitation` in service `core` |

### CO-68: User Permission [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-68 |
| Requirement Name | User Permission |
| Module | Core / DocType User Permission |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Core module — doctype spec `identity/doctypes/user_permission.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\user_permission\user_permission.py` — 8 class members, 14 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: get_current_user_permissions, check_applicable_doc_perm, get_user_permission_list, add_user_permissions |
| Description | The system shall maintain User Permission records in the Core module. Required fields: `user` (User), `allow` (Allow), `for_value` (For Value). References: `user` → User; `allow` → DocType; `applicable_for` → DocType. Flags: `is_default`, `apply_to_all_doctypes`, `hide_descendants`. The system shall reject the record with `User is required` when the rule fails. The system shall reject the record with `Allow (doctype) is required` when the rule fails. The system shall reject the record with `For Value is required` when the rule fails. The system shall reject the record with `This User Permission already exists` when the rule fails. Reads/writes other doctypes: `User Permission`. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new User Permission, WHEN required fields (user, allow, for_value) are missing, THEN the system blocks save with a validation error<br>- GIVEN a User Permission violating the rule, WHEN it is saved, THEN the system blocks with "User is required"<br>- GIVEN a User Permission violating the rule, WHEN it is saved, THEN the system blocks with "Allow (doctype) is required"<br>- GIVEN a User Permission violating the rule, WHEN it is saved, THEN the system blocks with "For Value is required"<br>- GIVEN a User Permission violating the rule, WHEN it is saved, THEN the system blocks with "This User Permission already exists" |
| System Impact | table `user_permission` in service `identity`; controller `services/identity/controllers/user_permission.js` |

### CO-69: User Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-69 |
| Requirement Name | User Type |
| Module | Core / DocType User Type |
| Priority | P1 |
| Actor | Administrator, System Manager |
| Source | ERPNext Core module — doctype spec `core/doctypes/user_type.json` |
| Python Source | `frappe\frappe\core\doctype\user_type\user_type.py` — 15 class members, 6 module functions; lifecycle hooks pending port: validate, on_update, on_trash; whitelisted: get_user_id |
| Description | The system shall maintain User Type records in the Core module. Each record shall be named per rule `Prompt`. References: `role` → Role; `apply_user_permission_on` → DocType. Child tables: `user_doctypes` (User Document Type); `select_doctypes` (User Select Document Type); `user_type_modules` (User Type Module); `custom_select_doctypes` (User Select Document Type). Flags: `is_standard`. Data model: 12 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a valid User Type, WHEN saved, THEN it is persisted and readable via /api/resource/User Type |
| System Impact | table `user_type` in service `core` |

### CO-70: Version [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-70 |
| Requirement Name | Version |
| Module | Core / DocType Version |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/version.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\version\version.py` — 7 class members, 6 module functions; lifecycle hooks pending port: onload |
| Description | The system shall maintain Version records in the Core module. Required fields: `ref_doctype` (DocType), `docname` (Document Name). References: `ref_doctype` → DocType. The system shall reject the record with `ref_doctype + docname are required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a new Version, WHEN required fields (ref_doctype, docname) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Version violating the rule, WHEN it is saved, THEN the system blocks with "ref_doctype + docname are required" |
| System Impact | table `version` in service `core`; controller `services/core/controllers/version.js` |

### CO-71: View Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CO-71 |
| Requirement Name | View Log |
| Module | Core / DocType View Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Core module — doctype spec `core/doctypes/view_log.json` + ported controller |
| Python Source | `frappe\frappe\core\doctype\view_log\view_log.py` — 1 class members, 0 module functions |
| Description | The system shall maintain View Log records in the Core module. References: `reference_doctype` → DocType. The system shall reject the record with `reference_doctype + reference_name required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Core. |
| Acceptance Criteria | - GIVEN a View Log violating the rule, WHEN it is saved, THEN the system blocks with "reference_doctype + reference_name required" |
| System Impact | table `view_log` in service `core`; controller `services/core/controllers/view_log.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Amended Document Naming Settings** (`amended_document_naming_settings`) — child rows
- **Block Module** (`block_module`) — child rows
- **Communication Link** (`communication_link`) — child rows
- **Data Import Skipped Row** (`data_import_skipped_row`) — child rows
- **Data Import Value Mapping** (`data_import_value_mapping`) — child rows
- **DefaultValue** (`defaultvalue`) — child rows
- **DocField** (`docfield`) — child rows
- **DocPerm** (`docperm`) — child rows
- **DocType Action** (`doctype_action`) — child rows
- **DocType Layout Child Table** (`doctype_layout_child_table`) — child rows
- **DocType Layout Field** (`doctype_layout_field`) — child rows
- **DocType Link** (`doctype_link`) — child rows
- **DocType Settings Map Item** (`doctype_settings_map_item`) — child rows
- **DocType State** (`doctype_state`) — child rows
- **Doctype To Sync** (`doctype_to_sync`) — child rows
- **Document Naming Rule Condition** (`document_naming_rule_condition`) — child rows
- **DuckDB Sync Item** (`duckdb_sync_item`) — child rows
- **Dynamic Link** (`dynamic_link`) — child rows
- **Has Domain** (`has_domain`) — child rows
- **Has Role** (`has_role`) — child rows
- **Installed Application** (`installed_application`) — child rows
- **Log Setting User** (`log_setting_user`) — child rows
- **Logs To Clear** (`logs_to_clear`) — child rows
- **MCP Access Role** (`mcp_access_role`) — child rows
- **Navbar Item** (`navbar_item`) — child rows
- **Recorder Event** (`recorder_event`) — child rows
- **Recorder Query** (`recorder_query`) — child rows
- **Recorder Suggested Index** (`recorder_suggested_index`) — child rows
- **Report Column** (`report_column`) — child rows
- **Report Filter** (`report_filter`) — child rows
- **Security Settings Contact** (`security_settings_contact`) — child rows
- **Security Settings Language** (`security_settings_language`) — child rows
- **Server Script Variable** (`server_script_variable`) — child rows
- **Session Default** (`session_default`) — child rows
- **SMS Parameter** (`sms_parameter`) — child rows
- **User Document Type** (`user_document_type`) — child rows
- **User Email** (`user_email`) — child rows
- **User Group Member** (`user_group_member`) — child rows
- **User Role** (`user_role`) — child rows
- **User Role Profile** (`user_role_profile`) — child rows
- **User Select Document Type** (`user_select_document_type`) — child rows
- **User Session Display** (`user_session_display`) — child rows
- **User Social Login** (`user_social_login`) — child rows
- **User Type Module** (`user_type_module`) — child rows
- **User Workspaces** (`user_workspaces`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (2):

- Background Job Activity
- Notifications By Type

**Dock** (3):

- erpnext
- frappe
- hrms

**Number Card** (4):

- Active RQ Worker
- Error Logs
- Failed Scheduled Jobs
- Scheduled Jobs

**Onboarding Step** (127):

- Add the bank account you use
- Review your chart of accounts
- Get your books ready
- Track what your business owns
- Order from your suppliers
- Settle employee expenses
- Manage time off
- Plan and run production
- Run your first payroll
- Review performance
- Plan and deliver projects
- Keep quality in check
- Hire your first employee
- Make your first sale
- Track attendance and shifts
- Keep track of your stock
- Deduct the right tax
- Welcome and see off employees
- Enter a supplier's bill
- Pay a one-off amount
- Send an appointment letter
- Appraise an employee
- Start an appraisal cycle
- Build an appraisal template
- Set up an asset category
- Add an asset item
- Schedule its upkeep
- Hand it to a person or place
- Mark attendance
- Request attendance
- Write its bill of materials
- Add an item you buy
- Add a customer
- Ship to a customer
- Add your employees
- Give an employee an advance
- Choose flexible benefits
- Write a boarding checklist
- Record a check-in
- Preboard a new hire
- Give feedback
- Handle an exit
- Declare tax exemptions
- Submit proof of exemptions
- Record an asset you already own
- Approve an expense claim
- Add a product you make
- Set a goal
- Set up a gratuity rule
- Set your holidays
- Add income tax slabs
- Schedule an interview
- Add an item you stock
- Add an applicant
- Make an offer
- Open a job
- Post a journal entry
- Add a key result area
- Give an employee leave
- Approve a leave request
- Bundle leave types into a policy
- Add a leave type
- Plan maintenance visits
- Log a problem
- Enter the stock you have today
- Get paid
- Run payroll
- Set your payroll period
- Plan production from your orders
- Start a project
- Reuse it as a template
- Enter their bill
- Place a purchase order
- Receive goods from a supplier
- Set a quality goal
- Inspect goods coming in or going out
- Decide what to check
- Write down how the work is done
- Review how a goal is going
- Quote a price
- Add a raw material
- Add a salary component
- Build a salary structure
- Assign it to an employee
- Send your first invoice
- Confirm a sales order
- Add an item you sell
- Assign a shift
- Define a shift
- Add a supplier
- Record a supplier's quote
- Break it into tasks
- Log time against it
- Schedule a training
- Plan a training program
- Plan a work trip
- Plan a work order
- Finish making it
- Invite your team
- Move stock between warehouses
- Match your bank statement
- Pay the employee back
- Pay your supplier
- Review your taxes
- Review your warehouses
- Check what you owe
- Follow up on unpaid invoices
- Compare scores across a cycle
- Check its depreciation
- Know what you own and owe
- Spot delayed tasks
- Look at your workforce
- Check leave balances
- See everything you own
- Trace every posting
- Check each employee's tax
- Check the month's attendance
- Check your profit
- Track progress and costs
- Track your orders
- Track hiring against your plan
- Review the salary register
- Spot your best sellers
- Check your stock levels
- Follow every movement
- See what is still owed
- See how production is going

**Page** (3):

- Components
- Dashboard
- Role Permissions Manager

**Permission Type** (1):

- user_impersonate

**Print Format** (3):

- Cheque Printing Format
- Drop Shipping Format
- Payment Receipt Voucher

**Print Style** (5):

- Classic
- Modern
- Monochrome
- Redesign
- Striped

**Report** (5):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Database Storage Usage By Tables | Script Report | Error Log | .py script | System Manager | not ported |
| Document Share Report | Report Builder | DocShare | meta | System Manager | not ported |
| Permitted Documents For User | Script Report | User | .py script | System Manager | not ported |
| Prepared Report Analytics | Script Report | Prepared Report | .py script | System Manager | not ported |
| User Doctype Permissions | Script Report | User | .py script | System Manager | not ported |

**Web Form** (1):

- Update Profile

**Web Template** (10):

- Hero with Right Image
- Section with CTA
- Section with Embed
- Section with Image Grid
- Section with Small CTA
- Section with Tabs
- Slideshow
- Standard Footer
- Standard Navbar
- Testimonial

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `core/apifile.py` | 14 | unzip_file, get_attached_images, get_files_in_folder, get_files_by_search_text, create_new_folder, move_file, zip_files, get_spreadsheet_preview |
| `core/apiuser_invitation.py` | 7 | invite_by_email, cancel_invitation, resend_invitation, get_pending_invitations |
| `core/notifications.py` | 3 | — |
| `core/utils.py` | 9 | — |
