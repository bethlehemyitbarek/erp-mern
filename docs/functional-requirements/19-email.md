# W19: Email — Functional Requirements

> ERPNext-MERN · 17 DocTypes (13 standalone, 4 child) · 13 requirements

## Overview

Email subsystem: accounts with SMTP/IMAP, domains, groups, queues, rules, templates, unsubscriptions, unhandled mail and auto email reports.

## Requirements

### EM-01: Auto Email Report [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-01 |
| Requirement Name | Auto Email Report |
| Module | Email / DocType Auto Email Report |
| Priority | P1 |
| Actor | System Manager, Report Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/auto_email_report.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\auto_email_report\auto_email_report.py` — 15 class members, 8 module functions; lifecycle hooks pending port: autoname; whitelisted: download, send_now |
| Description | The system shall maintain Auto Email Report records in the Email module. Required fields: `report` (Report), `user` (Based on Permissions For User), `email_to` (Email To), `frequency` (Frequency), `format` (Format). References: `report` → Report; `user` → User; `sender` → Email Account. Flags: `enabled`, `send_if_data`, `use_first_day_of_period`. The system shall reject the record with `Report is required` when the rule fails. The system shall reject the record with `Email To is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 29 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Auto Email Report, WHEN required fields (report, user, email_to) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Auto Email Report violating the rule, WHEN it is saved, THEN the system blocks with "Report is required"<br>- GIVEN a Auto Email Report violating the rule, WHEN it is saved, THEN the system blocks with "Email To is required" |
| System Impact | table `auto_email_report` in service `integrations`; controller `services/integrations/controllers/auto_email_report.js` |

### EM-02: Document Follow [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-02 |
| Requirement Name | Document Follow |
| Module | Email / DocType Document Follow |
| Priority | P1 |
| Actor | System Manager, Desk User |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/document_follow.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\document_follow\document_follow.py` — 0 class members, 2 module functions |
| Description | The system shall maintain Document Follow records in the Email module. Required fields: `ref_doctype` (Doctype), `ref_docname` (Document Name), `user` (User). References: `ref_doctype` → DocType; `user` → User. The system shall reject the record with `ref_doctype + ref_docname required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Document Follow, WHEN required fields (ref_doctype, ref_docname, user) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Document Follow violating the rule, WHEN it is saved, THEN the system blocks with "ref_doctype + ref_docname required" |
| System Impact | table `document_follow` in service `integrations`; controller `services/integrations/controllers/document_follow.js` |

### EM-03: Email Account [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-03 |
| Requirement Name | Email Account |
| Module | Email / DocType Email Account |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_account.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_account\email_account.py` — 54 class members, 12 module functions; lifecycle hooks pending port: before_save, on_update, on_trash, after_rename; whitelisted: get_append_to, pull_emails, set_email_password |
| Description | The system shall maintain Email Account records in the Email module. Each record shall be named per rule `field:email_account_name`. Required fields: `email_id` (Email Address). References: `domain` → Email Domain; `append_to` → DocType; `connected_app` → Connected App; `connected_user` → User. Child tables: `imap_folder` (IMAP Folder); `reply_to_addresses` (Reply To Address). Flags: `login_id_is_different`, `awaiting_password`, `ascii_encode_password`, `enable_incoming`, `use_imap`, `use_ssl`, `default_incoming`, `notify_if_unreplied`, `enable_outgoing`, `use_tls`, `default_outgoing`, `always_use_account_email_id_as_sender`, `always_use_account_name_as_sender_name`, `send_unsubscribe_message`, `track_email_status`, `no_smtp_authentication`, `add_signature`, `enable_auto_reply`, `enable_automatic_linking`, `append_emails_to_sent_folder`, `use_ssl_for_outgoing`, `create_contact`, `use_starttls`, `validate_ssl_certificate`, `backend_app_flow`, `add_x_original_from`, `add_reply_to_header`. The system shall reject the record with `Email Id is required` when the rule fails. The system shall reject the record with `Invalid email` when the rule fails. The system shall reject the record with `Incoming needs an email server or service` when the rule fails. The system shall reject the record with `Outgoing needs an SMTP server or service` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 86 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Email Account, WHEN required fields (email_id) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Account violating the rule, WHEN it is saved, THEN the system blocks with "Email Id is required"<br>- GIVEN a Email Account violating the rule, WHEN it is saved, THEN the system blocks with "Invalid email"<br>- GIVEN a Email Account violating the rule, WHEN it is saved, THEN the system blocks with "Incoming needs an email server or service"<br>- GIVEN a Email Account violating the rule, WHEN it is saved, THEN the system blocks with "Outgoing needs an SMTP server or service" |
| System Impact | table `email_account` in service `integrations`; controller `services/integrations/controllers/email_account.js` |

### EM-04: Email Domain [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-04 |
| Requirement Name | Email Domain |
| Module | Email / DocType Email Domain |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_domain.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_domain\email_domain.py` — 5 class members, 2 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Email Domain records in the Email module. Each record shall be named per rule `field:domain_name`. Required fields: `domain_name` (Domain Name), `email_server` (Incoming Server), `smtp_server` (Outgoing Server). Flags: `use_imap`, `use_ssl`, `use_starttls`, `use_tls`, `append_emails_to_sent_folder`, `use_ssl_for_outgoing`, `validate_ssl_certificate`, `validate_ssl_certificate_for_outgoing`. The system shall reject the record with `Domain Name is required` when the rule fails. The system shall reject the record with `Invalid port` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 20 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Email Domain, WHEN required fields (domain_name, email_server, smtp_server) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Domain violating the rule, WHEN it is saved, THEN the system blocks with "Domain Name is required"<br>- GIVEN a Email Domain violating the rule, WHEN it is saved, THEN the system blocks with "Invalid port" |
| System Impact | table `email_domain` in service `integrations`; controller `services/integrations/controllers/email_domain.js` |

### EM-05: Email Flag Queue [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-05 |
| Requirement Name | Email Flag Queue |
| Module | Email / DocType Email Flag Queue |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_flag_queue.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_flag_queue\email_flag_queue.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Email Flag Queue records in the Email module. Flags: `is_completed`. The system shall reject the record with `Communication is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a Email Flag Queue violating the rule, WHEN it is saved, THEN the system blocks with "Communication is required" |
| System Impact | table `email_flag_queue` in service `integrations`; controller `services/integrations/controllers/email_flag_queue.js` |

### EM-06: Email Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-06 |
| Requirement Name | Email Group |
| Module | Email / DocType Email Group |
| Priority | P1 |
| Actor | Newsletter Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_group.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_group\email_group.py` — 7 class members, 4 module functions; lifecycle hooks pending port: onload, on_trash; whitelisted: import_from, add_subscribers |
| Description | The system shall maintain Email Group records in the Email module. Each record shall be named per rule `field:title`. Required fields: `title` (Title). References: `confirmation_email_template` → Email Template; `welcome_email_template` → Email Template. Flags: `add_query_parameters`. The system shall reject the record with `Duplicate member ${m.email}` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 7 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Email Group, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Group violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate member ${m.email}" |
| System Impact | table `email_group` in service `integrations`; controller `services/integrations/controllers/email_group.js` |

### EM-07: Email Group Member [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-07 |
| Requirement Name | Email Group Member |
| Module | Email / DocType Email Group Member |
| Priority | P1 |
| Actor | Newsletter Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_group_member.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_group_member\email_group_member.py` — 2 class members, 1 module functions; lifecycle hooks pending port: after_insert |
| Description | The system shall maintain Email Group Member records in the Email module. Required fields: `email_group` (Email Group), `email` (Email). References: `email_group` → Email Group. Flags: `unsubscribed`. The system shall reject the record with `Email + Group required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Email Group Member, WHEN required fields (email_group, email) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Group Member violating the rule, WHEN it is saved, THEN the system blocks with "Email + Group required" |
| System Impact | table `email_group_member` in service `integrations`; controller `services/integrations/controllers/email_group_member.js` |

### EM-08: Email Queue [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-08 |
| Requirement Name | Email Queue |
| Module | Email / DocType Email Queue |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_queue.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_queue\email_queue.py` — 61 class members, 5 module functions; lifecycle hooks pending port: onload, on_trash; whitelisted: retry_sending, send_now, toggle_sending |
| Description | The system shall maintain Email Queue records in the Email module. References: `reference_doctype` → DocType; `communication` → Communication; `email_account` → Email Account. Child tables: `recipients` (Email Queue Recipient). Flags: `add_unsubscribe_link`, `raw_html`, `redact_message_after_send`. The system shall reject the record with `Queue needs sender + recipients` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 22 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a Email Queue violating the rule, WHEN it is saved, THEN the system blocks with "Queue needs sender + recipients" |
| System Impact | table `email_queue` in service `integrations`; controller `services/integrations/controllers/email_queue.js` |

### EM-09: Email Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-09 |
| Requirement Name | Email Rule |
| Module | Email / DocType Email Rule |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_rule.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_rule\email_rule.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Email Rule records in the Email module. Each record shall be named per rule `field:email_id`. Flags: `is_spam`. The system shall reject the record with `Rule Id is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a Email Rule violating the rule, WHEN it is saved, THEN the system blocks with "Rule Id is required" |
| System Impact | table `email_rule` in service `integrations`; controller `services/integrations/controllers/email_rule.js` |

### EM-10: Email Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-10 |
| Requirement Name | Email Template |
| Module | Email / DocType Email Template |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_template.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_template\email_template.py` — 6 class members, 2 module functions; whitelisted: get_email_template |
| Description | The system shall maintain Email Template records in the Email module. Each record shall be named per rule `Prompt`. Required fields: `subject` (Subject). References: `reference_doctype` → DocType. Flags: `use_html`. The system shall reject the record with `Name required` when the rule fails. The system shall reject the record with `Response body required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Email Template, WHEN required fields (subject) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Template violating the rule, WHEN it is saved, THEN the system blocks with "Name required"<br>- GIVEN a Email Template violating the rule, WHEN it is saved, THEN the system blocks with "Response body required" |
| System Impact | table `email_template` in service `integrations`; controller `services/integrations/controllers/email_template.js` |

### EM-11: Email Unsubscribe [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-11 |
| Requirement Name | Email Unsubscribe |
| Module | Email / DocType Email Unsubscribe |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/email_unsubscribe.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\email_unsubscribe\email_unsubscribe.py` — 2 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Email Unsubscribe records in the Email module. Required fields: `email` (Email). References: `reference_doctype` → DocType. Flags: `global_unsubscribe`. The system shall reject the record with `Email is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Email Unsubscribe, WHEN required fields (email) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Unsubscribe violating the rule, WHEN it is saved, THEN the system blocks with "Email is required" |
| System Impact | table `email_unsubscribe` in service `integrations`; controller `services/integrations/controllers/email_unsubscribe.js` |

### EM-12: Notification [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-12 |
| Requirement Name | Notification |
| Module | Email / DocType Notification |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/notification.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\notification\notification.py` — 34 class members, 21 module functions; lifecycle hooks pending port: onload, autoname, before_save, on_update, on_trash; whitelisted: get_documents_for_today |
| Description | The system shall maintain Notification records in the Email module. Each record shall be named per rule `Prompt`. Required fields: `channel` (Channel), `document_type` (Document Type), `event` (Send Alert On). References: `notification_webhook_url` → Notification Webhook URL; `document_type` → DocType; `module` → Module Def; `sender` → Email Account; `email_template` → Email Template; `print_format` → Print Format; `notification_type` → Notification Type. Child tables: `recipients` (Notification Recipient). Flags: `enabled`, `is_standard`, `attach_print`, `send_system_notification`, `send_to_all_assignees`. The system shall reject the record with `Document Type is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 47 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a new Notification, WHEN required fields (channel, document_type, event) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Notification violating the rule, WHEN it is saved, THEN the system blocks with "Document Type is required" |
| System Impact | table `notification` in service `integrations`; controller `services/integrations/controllers/notification.js` |

### EM-13: Unhandled Email [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | EM-13 |
| Requirement Name | Unhandled Email |
| Module | Email / DocType Unhandled Email |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Email module — doctype spec `integrations/doctypes/unhandled_email.json` + ported controller |
| Python Source | `frappe\frappe\email\doctype\unhandled_email\unhandled_email.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Unhandled Email records in the Email module. References: `email_account` → Email Account. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Email. |
| Acceptance Criteria | - GIVEN a valid Unhandled Email, WHEN saved, THEN it is persisted and readable via /api/resource/Unhandled Email |
| System Impact | table `unhandled_email` in service `integrations`; controller `services/integrations/controllers/unhandled_email.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Email Queue Recipient** (`email_queue_recipient`) — child rows
- **IMAP Folder** (`imap_folder`) — child rows
- **Notification Recipient** (`notification_recipient`) — child rows
- **Reply To Address** (`reply_to_address`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Sidebar** (1):

- Email

**Workspace** (1):

- Email

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `email/email_body.py` | 17 | get_email_html |
| `email/frappemail.py` | 2 | — |
| `email/inbox.py` | 7 | create_email_flag_queue, mark_as_closed_open, move_email, mark_as_trash, mark_as_spam |
| `email/queue.py` | 9 | — |
| `email/test_email_body.py` | 1 | — |
| `email/test_smtp.py` | 2 | — |
| `email/utils.py` | 4 | — |
