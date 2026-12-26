# SECTION 19: EMAIL — Data Model

> ERPNext-MERN · 17 tables (13 standalone + 4 child)

19.1 auto_email_report

Description: Auto Email Report — Email module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\auto_email_report\auto_email_report.py` (+ test file)
- class members (15): autoname [pending], validate [ported], validate_user_permission [method (not ported)], sender_email [method (not ported)], validate_emails [method (not ported)], validate_report_count [method (not ported)], validate_report_format [method (not ported)], validate_mandatory_fields [method (not ported)], get_report_content [method (not ported)], get_html_table [method (not ported)], get_file_name [method (not ported)], prepare_dynamic_filters [method (not ported)], set_date_filters [method (not ported)], send [method (not ported)], dynamic_date_filters_set [method (not ported)]
- whitelisted server methods (2): download, send_now
- module functions (6): send_daily, process_auto_email_report, send_monthly, make_links, update_field_types, get_half_year_start

Doc meta: `actions`=[] · `allow_rename`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/auto-email-reports · `editable_grid`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Report Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| report | VARCHAR(140) NOT NULL | FK → report |
| user | VARCHAR(140) NOT NULL | FK → user; default User |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| send_if_data | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| data_modified_till | INT | Zero means send records updated at anytime {depends_on=eval:doc.report_type=='Report Builder'} |
| no_of_rows | INT | default 100 {depends_on=eval:doc.report_type=='Report Builder'} |
| filters | TEXT | Filters |
| filter_meta | TEXT | Filter Meta {read_only=1} |
| from_date_field | VARCHAR(140) | From Date Field |
| to_date_field | VARCHAR(140) | To Date Field |
| dynamic_date_period | VARCHAR(140) | one of: , Daily, Weekly, Monthly, Quarterly, Half Yearly, Yearly |
| email_to | TEXT NOT NULL | For multiple addresses, enter the address on different line. e.g. test@test.com ⏎ test1@test.com |
| day_of_week | VARCHAR(140) | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday; default Monday {depends_on=eval:doc.frequency=='Weekly'} |
| frequency | VARCHAR(140) NOT NULL | one of: Daily, Weekdays, Weekly, Monthly {in_standard_filter=1} |
| format | VARCHAR(140) NOT NULL | one of: HTML, XLSX, CSV, PDF |
| description | TEXT | Message |
| reference_report | VARCHAR(140) | Reference Report {fetch_from=report.reference_report; read_only=1} |
| sender | VARCHAR(140) | FK → email_account |
| use_first_day_of_period | TINYINT(1) NOT NULL DEFAULT 0 | To begin the date range at the start of the chosen period. For example, if 'Year' is selected as the period, the report will start from January 1st of the current year.; default 0 {depends_on=eval: doc.dynamic_date_period != 'Daily'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| report_type | Read Only | Report Type |
| filter_data | Section Break | Filter Data |
| report_filters | Section Break | Report Filters |
| filters_display | HTML | Filters Display |
| dynamic_report_filters_section | Section Break | Dynamic Report Filters |
| column_break_17 | Column Break |  |
| email_settings | Section Break | Email Settings |
| column_break_13 | Column Break |  |
| section_break_15 | Section Break | Message |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_auto_email_report_name (name)
- INDEX ix_auto_email_report_report (name, report)
- INDEX ix_auto_email_report_user (name, user)
- INDEX ix_auto_email_report_sender (name, sender)

---

19.2 document_follow

Description: Document Follow — Email module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\document_follow\document_follow.py` (+ test file)
- module functions (2): get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/document-follow · `editable_grid`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype {search_index=1} |
| ref_docname | VARCHAR(140) NOT NULL | FK via ref_doctype {search_index=1} |
| user | VARCHAR(140) NOT NULL | FK → user {search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_document_follow_name (name)
- INDEX ix_document_follow_ref_doctype (name, ref_doctype)
- INDEX ix_document_follow_ref_doctype_search (ref_doctype)
- INDEX ix_document_follow_ref_docname_search (ref_docname)
- INDEX ix_document_follow_user (name, user)
- INDEX ix_document_follow_user_search (user)

---

19.3 email_account

Description: Email Account — Email module document. Served by the `integrations` microservice. Naming: field:email_account_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_account\email_account.py` (+ test file)
- class members (54): decorator_cache_email_account [method (not ported)], autoname [ported], validate_mandatory_for_service [method (not ported)], validate [ported], validate_frappe_mail_settings [method (not ported)], validate_imap_folders_exist [method (not ported)], validate_smtp_conn [method (not ported)], validate_reply_to_addresses [method (not ported)], validate_dsn [method (not ported)], before_save [pending], on_update [pending], clear_cache [method (not ported)], there_must_be_only_one_default [method (not ported)], get_domain_values [method (not ported)], get_incoming_server [method (not ported)], check_email_server_connection [method (not ported)], _password [method (not ported)], default_sender [method (not ported)], is_exists_in_db [method (not ported)], from_record [method (not ported)], find [method (not ported)], find_one_by_filters [method (not ported)], find_from_config [method (not ported)], create_dummy [method (not ported)], find_outgoing [method (not ported)], find_default_outgoing [method (not ported)], find_incoming [method (not ported)], find_default_incoming [method (not ported)], get_account_details_from_site_config [method (not ported)], get_access_token [method (not ported)], sendmail_config [method (not ported)], get_smtp_server [method (not ported)], _smtp_server_instance [method (not ported)], get_frappe_mail_client [method (not ported)], _frappe_mail_client [method (not ported)], remove_unpicklable_values [method (not ported)], handle_incoming_connect_error [method (not ported)], _disable_broken_incoming_account [method (not ported)], set_failed_attempts_count [method (not ported)], get_failed_attempts_count [method (not ported)], receive [method (not ported)], get_inbound_mails [method (not ported)], handle_bad_emails [method (not ported)], send_auto_reply [method (not ported)], get_unreplied_notification_emails [method (not ported)], on_trash [pending], after_delete [method (not ported)], after_rename [pending], build_email_sync_rule [method (not ported)], check_automatic_linking_email_account [method (not ported)], append_email_to_sent_folder [method (not ported)], get_oauth_token [method (not ported)], add_user_email [method (not ported)], check_db [method (not ported)]
- whitelisted server methods (3): get_append_to, pull_emails, set_email_password
- module functions (9): cache_email_account, notify_unreplied, pull, pull_from_email_account, get_max_email_uid, setup_user_email_inbox, remove_user_email_inbox, get_automatic_email_link, on_doctype_update

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:email_account_name · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/email-account · `icon`=inbox · `index_web_pages_for_search`=1 · `links`=[] · `make_attachments_public`=1 · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | read | write | select |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |  |
| Inbox User |  |  | 1 |  |  |
| Report Manager |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email_id | VARCHAR(140) NOT NULL | Email Address {hide_days=1; hide_seconds=1; in_global_search=1} |
| login_id_is_different | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.service != "Frappe Mail" && !doc.backend_app_flow; hide_days=1; hide_seconds=1} |
| login_id | VARCHAR(140) | Alternative Email ID {depends_on=login_id_is_different; hide_days=1; hide_seconds=1} |
| password | VARCHAR(255) | Password {depends_on=eval: doc.auth_method === "Basic" && doc.service != "Frappe Mail"; hide_days=1; hide_seconds=1} |
| awaiting_password | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.auth_method === "Basic" && doc.service != "Frappe Mail"; hide_days=1; hide_seconds=1} |
| ascii_encode_password | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.auth_method === "Basic" && doc.service != "Frappe Mail"; hide_days=1; hide_seconds=1} |
| email_account_name | VARCHAR(140) | e.g. "Support", "Sales", "Jerry Yang"; unique {hide_days=1; hide_seconds=1} |
| domain | VARCHAR(140) | FK → email_domain {depends_on=eval:!doc.service; hide_days=1; hide_seconds=1; in_standard_filter=1; search_index=1} |
| service | VARCHAR(140) | one of: , Frappe Mail, GMail, Sendgrid, SparkPost, Yahoo Mail, Outlook.com, Yandex.Mail {depends_on=eval:!doc.domain; hide_days=1; hide_seconds=1} |
| enable_incoming | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| use_imap | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=domain.use_imap; hide_days=1; hide_seconds=1} |
| email_server | VARCHAR(140) | e.g. pop.gmail.com / imap.gmail.com {fetch_from=domain.email_server; hide_days=1; hide_seconds=1} |
| use_ssl | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=domain.use_ssl; hide_days=1; hide_seconds=1} |
| attachment_limit | INT | Ignore attachments over this size {fetch_from=domain.attachment_limit; hide_days=1; hide_seconds=1} |
| append_to | VARCHAR(140) | FK → doctype; Append as communication against this DocType (must have fields: "Sender" and "Subject"). These fields can be defined in the email settings section of the appended doctype. {depends_on=eval: !doc.use_imap; hide_days=1; hide_seconds=1; in_standard_filter=1} |
| default_incoming | TINYINT(1) NOT NULL DEFAULT 0 | e.g. replies@yourcomany.com. All replies will come to this inbox.; default 0 {depends_on=enable_incoming; hide_days=1; hide_seconds=1} |
| email_sync_option | VARCHAR(140) | one of: ALL, UNSEEN; default UNSEEN {depends_on=use_imap; hide_days=1; hide_seconds=1} |
| initial_sync_count | VARCHAR(140) | one of: 100, 250, 500; Total number of emails to sync in initial sync process; default 250 {depends_on=use_imap; hide_days=1; hide_seconds=1} |
| notify_if_unreplied | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| unreplied_for_mins | INT | default 30 {depends_on=notify_if_unreplied; hide_days=1; hide_seconds=1} |
| send_notification_to | TEXT | List of email addresses, separated by comma or new line. {depends_on=notify_if_unreplied; hide_days=1; hide_seconds=1; mandatory_depends_on=notify_if_unreplied} |
| enable_outgoing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| smtp_server | VARCHAR(140) | e.g. smtp.gmail.com {fetch_from=domain.smtp_server; hide_days=1; hide_seconds=1} |
| use_tls | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=domain.use_tls; hide_days=1; hide_seconds=1} |
| smtp_port | VARCHAR(140) | If non standard port (e.g. 587). If on Google Cloud, try port 2525. {fetch_from=domain.smtp_port; hide_days=1; hide_seconds=1} |
| default_outgoing | TINYINT(1) NOT NULL DEFAULT 0 | Notifications and bulk mails will be sent from this outgoing server.; default 0 {hide_days=1; hide_seconds=1} |
| always_use_account_email_id_as_sender | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| always_use_account_name_as_sender_name | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| send_unsubscribe_message | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {hide_days=1; hide_seconds=1} |
| track_email_status | TINYINT(1) NOT NULL DEFAULT 0 | Track if your email has been opened by the recipient. <br> Note: If you're sending to multiple recipients, even if 1 recipient reads the email, it'll be considered "Opened"; default 1 {hide_days=1; hide_seconds=1} |
| no_smtp_authentication | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| add_signature | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| signature | TEXT | Signature {depends_on=add_signature; hide_days=1; hide_seconds=1} |
| enable_auto_reply | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| auto_reply_message | TEXT | ProTip: Add <code>Reference: {{ reference_doctype }} {{ reference_name }}</code> to send document reference {depends_on=enable_auto_reply; hide_days=1; hide_seconds=1} |
| footer | TEXT | Footer Content {hide_days=1; hide_seconds=1} |
| uidvalidity | VARCHAR(140) | UIDVALIDITY {hide_days=1; hide_seconds=1; no_copy=1} |
| uidnext | INT | UIDNEXT {hide_days=1; hide_seconds=1; length=20; no_copy=1} |
| enable_automatic_linking | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/erpnext/user/manual/en/linking-emails-to-document; hide_days=1; hide_seconds=1} |
| incoming_port | VARCHAR(140) | If non-standard port (e.g. POP3: 995/110, IMAP: 993/143) {fetch_from=domain.incoming_port; hide_days=1; hide_seconds=1} |
| append_emails_to_sent_folder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.domain && doc.enable_outgoing && doc.enable_incoming && doc.use_imap; hide_days=1; hide_seconds=1} |
| use_ssl_for_outgoing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=domain.use_ssl_for_outgoing; hide_days=1; hide_seconds=1} |
| create_contact | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {hide_days=1; hide_seconds=1} |
| brand_logo | VARCHAR(500) | Brand Logo |
| imap_folder | Table | Child rows → `imap_folder` {depends_on=use_imap} |
| auth_method | VARCHAR(140) | one of: Basic, OAuth; default Basic |
| use_starttls | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.use_imap && !doc.use_ssl; fetch_from=domain.use_starttls} |
| connected_app | VARCHAR(140) | FK → connected_app {depends_on=eval: doc.auth_method === "OAuth"; mandatory_depends_on=eval: doc.auth_method === "OAuth"} |
| connected_user | VARCHAR(140) | FK → user {depends_on=eval: doc.auth_method === "OAuth" && !doc.backend_app_flow; mandatory_depends_on=eval: doc.auth_method === "OAuth" && !doc.backend_app_flow} |
| validate_ssl_certificate | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=use_ssl; fetch_from=domain.use_ssl; hide_days=1; hide_seconds=1} |
| frappe_mail_site | VARCHAR(140) | default https://frappemail.com {depends_on=eval: doc.service == "Frappe Mail"; mandatory_depends_on=eval: doc.service == "Frappe Mail"} |
| api_key | VARCHAR(140) | API Key {depends_on=eval: doc.service == "Frappe Mail" && doc.auth_method == "Basic"; mandatory_depends_on=eval: doc.service == "Frappe Mail" && doc.auth_method == "Basic"} |
| api_secret | VARCHAR(255) | API Secret {depends_on=eval: doc.service == "Frappe Mail" && doc.auth_method == "Basic"; mandatory_depends_on=eval: doc.service == "Frappe Mail" && doc.auth_method == "Basic"} |
| backend_app_flow | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.auth_method === "OAuth"} |
| sent_folder_name | VARCHAR(140) | Sent Folder Name {depends_on=eval:!doc.domain && doc.enable_outgoing && doc.enable_incoming && doc.use_imap; fetch_from=domain.sent_folder_name} |
| always_bcc | VARCHAR(140) | Use this, for example, if all sent emails should also be send to an archive. |
| last_received_at | DATETIME(6) | Last Received At {depends_on=eval: doc.service == "Frappe Mail"} |
| add_x_original_from | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| add_reply_to_header | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| reply_to_addresses | Table | Child rows → `reply_to_address` {depends_on=eval: doc.add_reply_to_header; ignore_xss_filter=1} |
| dsn_notify_type | VARCHAR(140) | one of: , SUCCESS, FAILURE, DELAY, SUCCESS,FAILURE, SUCCESS,FAILURE,DELAY, NEVER; Select which delivery events should trigger a delivery status notification (DSN) from the SMTP server. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (25) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| mailbox_settings | Section Break | Incoming (POP/IMAP) Settings |
| section_break_13 | Column Break |  |
| outgoing_mail_settings | Section Break | Outgoing (SMTP) Settings |
| signature_section | Section Break | Signature |
| auto_reply | Section Break | Auto Reply |
| set_footer | Section Break | Footer |
| section_break_12 | Section Break | Document Linking |
| authentication_column | Section Break | Authentication |
| column_break_10 | Column Break |  |
| column_break_18 | Column Break |  |
| column_break_38 | Column Break |  |
| column_break_3 | Column Break |  |
| account_section | Section Break | Account |
| section_break_25 | Section Break | IMAP Details |
| authorize_api_access | Button | Authorize API Access |
| incoming_popimap_tab | Tab Break | Incoming |
| outgoing_tab | Tab Break | Outgoing |
| column_break_h5pd | Column Break |  |
| section_break_uc6h | Section Break |  |
| column_break_uynb | Column Break |  |
| validate_frappe_mail_settings | Button | Validate Frappe Mail Settings |
| headers_section | Section Break | Headers |
| section_break_jdoz | Section Break |  |
| column_break_wojv | Column Break |  |
| column_break_mcbu | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_account_name (name)
- UNIQUE INDEX uq_email_account_email_account_name (email_account_name)
- INDEX ix_email_account_domain (name, domain)
- INDEX ix_email_account_domain_search (domain)
- INDEX ix_email_account_append_to (name, append_to)
- INDEX ix_email_account_connected_app (name, connected_app)
- INDEX ix_email_account_connected_user (name, connected_user)

---

19.4 email_domain

Description: Email Domain — Email module document. Served by the `integrations` microservice. Naming: field:domain_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_domain\email_domain.py` (+ test file)
- class members (5): decorator [method (not ported)], validate [ported], on_update [pending], validate_incoming_server_conn [method (not ported)], validate_outgoing_server_conn [method (not ported)]
- module functions (2): get_error_message, handle_error

Doc meta: `actions`=[] · `autoname`=field:domain_name · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/email-domain · `icon`=inbox · `links`=[{"link_doctype":"Email Account","link_fieldname":"domain"}] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | read | share | write |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| domain_name | VARCHAR(140) NOT NULL | unique |
| email_server | VARCHAR(140) NOT NULL | e.g. pop.gmail.com / imap.gmail.com |
| use_imap | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| use_ssl | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| use_starttls | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.use_imap && !doc.use_ssl} |
| attachment_limit | INT | Ignore attachments over this size |
| smtp_server | VARCHAR(140) NOT NULL | e.g. smtp.gmail.com |
| use_tls | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| smtp_port | VARCHAR(140) | If non standard port (e.g. 587) |
| incoming_port | VARCHAR(140) | If non-standard port (e.g. POP3: 995/110, IMAP: 993/143) |
| append_emails_to_sent_folder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.use_imap} |
| use_ssl_for_outgoing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| validate_ssl_certificate | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:doc.use_ssl} |
| validate_ssl_certificate_for_outgoing | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:doc.use_ssl} |
| sent_folder_name | VARCHAR(140) | Some mailboxes require a different Sent Folder Name e.g. "INBOX.Sent"; default Sent {depends_on=eval: doc.append_emails_to_sent_folder} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| email_settings | Section Break |  |
| mailbox_settings | Section Break | Incoming Settings |
| outgoing_mail_settings | Section Break | Outgoing Settings |
| column_break_9 | Column Break |  |
| column_break_18 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_domain_name (name)
- UNIQUE INDEX uq_email_domain_domain_name (domain_name)

---

19.5 email_flag_queue

Description: Email Flag Queue — Email module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_flag_queue\email_flag_queue.py` (+ test file)

Doc meta: `actions`=[] · `allow_copy`=1 · `in_create`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | delete | email | export | print | read | report | share |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| is_completed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| communication | VARCHAR(140) | Communication |
| action | VARCHAR(140) | one of: Read, Unread |
| email_account | VARCHAR(140) | Email Account |
| uid | VARCHAR(140) | UID |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_flag_queue_name (name)

---

19.6 email_group

Description: Email Group — Email module document. Served by the `integrations` microservice. Naming: field:title. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_group\email_group.py` (+ test file)
- class members (7): onload [pending], import_from [method (not ported)], update_total_subscribers [method (not ported)], get_total_subscribers [method (not ported)], preview_welcome_url [method (not ported)], get_welcome_url [method (not ported)], on_trash [pending]
- whitelisted server methods (2): import_from, add_subscribers
- module functions (2): send_welcome_email, add_query_params

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:title · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/user/en/email-groups · `icon`=mailbox · `index_web_pages_for_search`=1 · `links`=[{"group":"Members","link_doctype":"Email Group Member","link_fieldname":"email_group"}] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | import | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Newsletter Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique {no_copy=1} |
| total_subscribers | INT | default 0 {read_only=1} |
| confirmation_email_template | VARCHAR(140) | FK → email_template |
| welcome_email_template | VARCHAR(140) | FK → email_template |
| welcome_url | VARCHAR(140) | Redirect to this URL after successful confirmation. |
| add_query_parameters | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=welcome_url} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sign_up_and_confirmation_section | Section Break | Sign Up and Confirmation |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_group_name (name)
- UNIQUE INDEX uq_email_group_title (title)
- INDEX ix_email_group_confirmation_email_template (name, confirmation_email_template)
- INDEX ix_email_group_welcome_email_template (name, welcome_email_template)

---

19.7 email_group_member

Description: Email Group Member — Email module document. Served by the `integrations` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_group_member\email_group_member.py` (+ test file)
- class members (2): after_delete [method (not ported)], after_insert [pending]
- module functions (1): after_doctype_insert

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/user/en/email-groups · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=email · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | import | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Newsletter Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email_group | VARCHAR(140) NOT NULL | FK → email_group {in_standard_filter=1; search_index=1} |
| email | VARCHAR(140) NOT NULL | Email {in_global_search=1} |
| unsubscribed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_group_member_name (name)
- INDEX ix_email_group_member_email_group (name, email_group)
- INDEX ix_email_group_member_email_group_search (email_group)
- INDEX ix_email_group_member_unsubscribed_search (unsubscribed)

---

19.8 email_queue

Description: Email Queue — Email Queue records.. Served by the `integrations` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_queue\email_queue.py` (+ test file)
- class members (61): onload [pending], set_recipients [method (not ported)], on_trash [pending], prevent_email_queue_delete [method (not ported)], get_duplicate [method (not ported)], new [method (not ported)], find [method (not ported)], find_one_by_filters [method (not ported)], update_db [method (not ported)], update_status [method (not ported)], redact_message [method (not ported)], cc [method (not ported)], to [method (not ported)], attachments_list [method (not ported)], get_email_account [method (not ported)], is_to_be_sent [method (not ported)], can_send_now [method (not ported)], claim [method (not ported)], send [method (not ported)], clear_old_logs [method (not ported)], __init__ [method (not ported)], fetch_outgoing_server [method (not ported)], __enter__ [method (not ported)], __exit__ [method (not ported)], notify_failed_email [method (not ported)], update_recipient_status_to_sent [method (not ported)], end_read_snapshot [method (not ported)], get_message_object [method (not ported)], message_placeholder [method (not ported)], build_message [method (not ported)], get_tracker_url [method (not ported)], get_tracker_str [method (not ported)], get_tracker_text [method (not ported)], get_unsubscribe_str [method (not ported)], get_receivers_str [method (not ported)], get_recipient_str [method (not ported)], include_attachments [method (not ported)], is_only_reply_to_address [method (not ported)], attachments [method (not ported)], _store_file [method (not ported)], unsubscribe_method [method (not ported)], _get_emails_list [method (not ported)], recipients [method (not ported)], bcc [method (not ported)], send_after [method (not ported)], sender [method (not ported)], email_text_content [method (not ported)], email_html_content [method (not ported)], should_include_unsubscribe_link [method (not ported)], unsubscribe_message [method (not ported)], get_outgoing_email_account [method (not ported)], get_unsubscribed_user_emails [method (not ported)], final_recipients [method (not ported)], final_cc [method (not ported)], final_bcc [method (not ported)], get_attachments [method (not ported)], prepare_email_content [method (not ported)], set_thread_headers [method (not ported)], process [method (not ported)], send_emails [method (not ported)], as_dict [method (not ported)]
- whitelisted server methods (3): retry_sending, send_now, toggle_sending
- module functions (2): on_doctype_update, get_email_retry_limit

Doc meta: `actions`=[] · `autoname`=hash · `description`=Email Queue records. · `document_type`=System · `icon`=mail-clock · `in_create`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Compressed · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | delete | email | print | read | report |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sender | VARCHAR(140) | Sender {ignore_xss_filter=1} |
| recipients | Table | Child rows → `email_queue_recipient` |
| show_as_cc | TEXT | Show as cc |
| message | TEXT | Message |
| status | VARCHAR(140) | one of: Not Sent, Sending, Sent, Partially Sent, Error; default Not Sent {in_standard_filter=1} |
| error | TEXT | Error {depends_on=eval:doc.error} |
| message_id | TEXT | Message ID {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| reference_name | VARCHAR(140) | Reference DocName {read_only=1; search_index=1} |
| communication | VARCHAR(140) | FK → communication {search_index=1} |
| send_after | DATETIME(6) | Send After {no_copy=1; read_only=1} |
| priority | INT | default 1 {read_only=1} |
| add_unsubscribe_link | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| unsubscribe_method | VARCHAR(140) | Unsubscribe Method |
| email_read_tracker_url | TEXT | Email Read Tracker URL {read_only=1} |
| expose_recipients | VARCHAR(140) | Expose Recipients |
| attachments | TEXT | Attachments {read_only=1} |
| retry | INT | default 0 {read_only=1} |
| email_account | VARCHAR(140) | FK → email_account |
| unsubscribe_params | TEXT | Unsubscribe Params {read_only=1} |
| raw_html | TINYINT(1) NOT NULL DEFAULT 0 | Raw HTML emails are rendered as complete Jinja templates. Otherwise, emails are wrapped in the standard.html email template, which inserts brand_logo, header and footer.; default 0 {read_only=1} |
| redact_message_after_send | TINYINT(1) NOT NULL DEFAULT 0 | Replace the message body with a placeholder once the email has been sent, so that sensitive content like password reset links is not retained in the queue.; default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_queue_name (name)
- INDEX ix_email_queue_reference_doctype (name, reference_doctype)
- INDEX ix_email_queue_reference_name_search (reference_name)
- INDEX ix_email_queue_communication (name, communication)
- INDEX ix_email_queue_communication_search (communication)
- INDEX ix_email_queue_email_account (name, email_account)

---

19.9 email_rule

Description: Email Rule — Email module document. Served by the `integrations` microservice. Naming: field:email_id. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_rule\email_rule.py` (+ test file)

Doc meta: `actions`=[] · `allow_copy`=1 · `autoname`=field:email_id · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email_id | VARCHAR(140) | unique |
| is_spam | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_rule_name (name)
- UNIQUE INDEX uq_email_rule_email_id (email_id)

---

19.10 email_template

Description: Email Template — Email module document. Served by the `integrations` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_template\email_template.py` (+ test file)
- class members (6): response_ [method (not ported)], validate [ported], get_formatted_subject [method (not ported)], get_formatted_response [method (not ported)], get_formatted_email [method (not ported)], inject_email_account [method (not ported)]
- whitelisted server methods (1): get_email_template
- module functions (1): get_email_templates

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/email-template · `icon`=fa fa-comment · `links`=[] · `naming_rule`=Set by user · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | read | create | delete | email | export | import | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 |  |  |  |  |  |  |  |  |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | VARCHAR(140) NOT NULL | Subject |
| reference_doctype | VARCHAR(140) | FK → doctype |
| response | TEXT | Response {depends_on=eval:!doc.use_html; mandatory_depends_on=eval:!doc.use_html} |
| use_html | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| response_html | TEXT | Response {depends_on=eval:doc.use_html} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_4 | Section Break |  |
| email_reply_help | HTML | Email Reply Help |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_template_name (name)
- INDEX ix_email_template_reference_doctype (name, reference_doctype)

---

19.11 email_unsubscribe

Description: Email Unsubscribe — Email module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_unsubscribe\email_unsubscribe.py` (+ test file)
- class members (2): validate [ported], on_update [pending]

Doc meta: `actions`=[] · `document_type`=System · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email | VARCHAR(140) NOT NULL | Email {search_index=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| global_unsubscribe | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_unsubscribe_name (name)
- INDEX ix_email_unsubscribe_email_search (email)
- INDEX ix_email_unsubscribe_reference_doctype (name, reference_doctype)

---

19.12 notification

Description: Notification — Email module document. Served by the `integrations` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\notification\notification.py` (+ test file)
- class members (34): prepare_for_import [method (not ported)], onload [pending], autoname [pending], preview_meets_condition [method (not ported)], preview_message [method (not ported)], preview_subject [method (not ported)], before_save [pending], validate [ported], clear_cache [method (not ported)], on_update [pending], validate_standard [method (not ported)], remove_invalid_condition [method (not ported)], validate_condition [method (not ported)], validate_filters [method (not ported)], validate_forbidden_document_types [method (not ported)], get_documents_for_today [method (not ported)], get_documents_for_this_moment [method (not ported)], queue_send [method (not ported)], send [method (not ported)], send_notification_by_channel [method (not ported)], get_email_template_content [method (not ported)], create_system_notification [method (not ported)], send_an_email [method (not ported)], send_webhook_message [method (not ported)], send_sms [method (not ported)], get_mobile_no [method (not ported)], get_list_of_recipients [method (not ported)], get_receiver_list [method (not ported)], get_attachment [method (not ported)], get_print [method (not ported)], get_template [method (not ported)], load_standard_properties [method (not ported)], on_trash [pending], delete_notification_folder [method (not ported)]
- whitelisted server methods (1): get_documents_for_today
- module functions (20): get_context, clear_notification_cache, trigger_offset_alerts, trigger_daily_alerts, get_scheduled_notifications, trigger_notifications, evaluate_alert, get_comments_for_context, truncate, get_condition_context, get_context, get_assignees, _is_user_field, get_emails_from_template, get_reference_doctype, get_reference_name, _parse_receiver_by_document_field, create_notifications, get_notification_templates, install_notification_templates

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `document_type`=System · `documentation`=https://docs.frappe.io/framework/notifications · `grid_page_length`=50 · `icon`=bell-dot · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=subject · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | export | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| channel | VARCHAR(140) NOT NULL | one of: Email, Webhook, System Notification, SMS; default Email {depends_on=eval: !doc.disable_channel; set_only_once=1} |
| notification_webhook_url | VARCHAR(140) | FK → notification_webhook_url; Add a <a href="/desk/notification-webhook-url">Notification Webhook URL</a> provided by your notification service. {depends_on=eval:doc.channel=='Webhook'; mandatory_depends_on=eval:doc.channel=='Webhook'} |
| filters | TEXT | Filters {read_only=1} |
| document_type | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1; search_index=1} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| module | VARCHAR(140) | FK → module_def {depends_on=is_standard; in_standard_filter=1} |
| event | VARCHAR(140) NOT NULL | one of: , New, Save, Submit, Cancel, Days After, Days Before, Minutes After, Minutes Before, Value Change, Method {search_index=1} |
| method | VARCHAR(140) | Trigger on valid methods like "before_insert", "after_update", etc (will depend on the DocType selected) {depends_on=eval:doc.event=='Method'} |
| date_changed | VARCHAR(140) | Send alert if date matches this field's value {depends_on=eval:doc.document_type && (doc.event=="Days After" \|\| doc.event=="Days Before")} |
| days_in_advance | INT | Send days before or after the reference date; default 0 {depends_on=eval:doc.document_type && (doc.event=="Days After" \|\| doc.event=="Days Before")} |
| value_changed | VARCHAR(140) | Send alert if this field's value changes {depends_on=eval:doc.document_type && doc.event=="Value Change"} |
| sender | VARCHAR(140) | FK → email_account {depends_on=eval: doc.channel == 'Email'} |
| sender_email | VARCHAR(140) | Sender Email {read_only=1} |
| condition | TEXT | Optional: The alert will be sent if this expression is true {depends_on=eval:doc.condition_type==="Python"; ignore_xss_filter=1} |
| set_property_after_alert | VARCHAR(140) | Set Property After Alert |
| property_value | VARCHAR(140) | Value To Be Set |
| recipients | Table | Child rows → `notification_recipient` {mandatory_depends_on=eval:doc.channel!=='Webhook' && !doc.send_to_all_assignees} |
| email_template | VARCHAR(140) | FK → email_template; Send this notification's content from an Email Template instead of Subject/Message. {depends_on=eval: doc.channel == 'Email'} |
| subject | VARCHAR(140) | For a dynamic subject, use Jinja tags like this: <code>{{ doc.name }} Delivered</code> {depends_on=eval: in_list(['Email', 'Webhook', 'System Notification'], doc.channel) && !doc.email_template; ignore_xss_filter=1; mandatory_depends_on=eval: in_list(['Email', 'Webhook', 'System Notification'], doc.channel) && !doc.email_template} |
| message | TEXT | default Add your message here {depends_on=eval: !doc.email_template; ignore_xss_filter=1} |
| attach_print | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| print_format | VARCHAR(140) | FK → print_format {depends_on=attach_print} |
| send_system_notification | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the notification will show up in the notifications dropdown on the top right corner of the navigation bar.; default 0 {depends_on=eval: doc.channel !== 'System Notification'} |
| notification_type | VARCHAR(140) | FK → notification_type; Category for the in-app notification. Used for filtering and per-user email preferences.; default Alert {depends_on=eval: doc.channel === 'System Notification' \|\| doc.send_system_notification} |
| send_to_all_assignees | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.channel == 'Email'} |
| message_type | VARCHAR(140) | one of: Markdown, HTML, Plain Text; default Markdown {depends_on=is_standard} |
| datetime_changed | VARCHAR(140) | Send alert if datetime matches this field's value {depends_on=eval:doc.document_type && (doc.event=="Minutes After" \|\| doc.event=="Minutes Before")} |
| minutes_offset | INT | Send <b>at the earliest</b> this number of minutes before or after the reference datetime. The actual sending may be delayed by up to 5 minutes due to the scheduler's trigger cadence.; default 0 {depends_on=eval:doc.document_type && (doc.event=="Minutes After" \|\| doc.event=="Minutes Before")} |
| datetime_last_run | DATETIME(6) | Last Run {depends_on=eval:doc.document_type && (doc.event=="Minutes After" \|\| doc.event=="Minutes Before"); read_only=1} |
| condition_type | VARCHAR(140) | one of: Python, Filters; default Python |
| attach_files | VARCHAR(140) | one of: , From Field, All |
| from_attach_field | VARCHAR(140) | From Attach Field {depends_on=eval:doc.attach_files === "From Field"; mandatory_depends_on=eval:doc.attach_files === "From Field"} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| col_break_1 | Column Break |  |
| section_break_9 | Section Break |  |
| column_break_6 | Column Break |  |
| html_7 | HTML | <p><strong>{{ __("Condition Examples") }}:</strong></p> <pre><code class="language-python">doc.status=="Open"<br>doc.due_date==nowdate()<br>doc.total &gt; 40000 </code></pre>  |
| property_section | Section Break | Set Property After Alert |
| column_break_5 | Section Break | Recipients |
| message_sb | Section Break | Content |
| message_examples | HTML | Message Examples |
| view_properties | Button | View Properties (via Customize Form) |
| column_break_25 | Section Break | Attachment Settings |
| filters_editor | HTML | Filters Editor |
| filters_section | Section Break | Filters |
| column_break_llcs | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_name (name)
- INDEX ix_notification_notification_webhook_url (name, notification_webhook_url)
- INDEX ix_notification_document_type (name, document_type)
- INDEX ix_notification_document_type_search (document_type)
- INDEX ix_notification_module (name, module)
- INDEX ix_notification_event_search (event)
- INDEX ix_notification_sender (name, sender)
- INDEX ix_notification_email_template (name, email_template)
- INDEX ix_notification_print_format (name, print_format)
- INDEX ix_notification_notification_type (name, notification_type)

---

19.13 unhandled_email

Description: Unhandled Email — Email module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\unhandled_email\unhandled_email.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]

Doc meta: `actions`=[] · `document_type`=Setup · `in_create`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | read |
|---|---|
| System Manager | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email_account | VARCHAR(140) | FK → email_account |
| uid | VARCHAR(140) | UID |
| reason | TEXT | Reason |
| message_id | TEXT | Message-id |
| raw | TEXT | Raw Email |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_unhandled_email_name (name)
- INDEX ix_unhandled_email_email_account (name, email_account)

---

## Child Tables

19.14 email_queue_recipient

Description: Email Queue Recipient — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\email_queue_recipient\email_queue_recipient.py`
- class members (3): is_mail_to_be_sent [method (not ported)], is_mail_sent [method (not ported)], update_db [method (not ported)]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| recipient | VARCHAR(140) | Recipient |
| status | VARCHAR(140) | one of: , Not Sent, Sent; default Not Sent {search_index=1} |
| error | TEXT | Error |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_queue_recipient_name (name)
- INDEX ix_email_queue_recipient_status_search (status)

---

19.15 imap_folder

Description: IMAP Folder — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\imap_folder\imap_folder.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| folder_name | VARCHAR(140) NOT NULL | Folder Name |
| append_to | VARCHAR(140) | FK → doctype |
| uidvalidity | VARCHAR(140) | UIDVALIDITY |
| uidnext | VARCHAR(140) | UIDNEXT |
| sync_from_uid | INT | Sync From UID {length=20} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_imap_folder_name (name)
- INDEX ix_imap_folder_append_to (name, append_to)

---

19.16 notification_recipient

Description: Notification Recipient — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\notification_recipient\notification_recipient.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cc | TEXT | Optional: Always send to these ids. Each Email Address on a new row {depends_on=eval:parent.channel=='Email'} |
| bcc | TEXT | BCC {depends_on=eval:parent.channel=='Email'} |
| condition | VARCHAR(140) | Expression, Optional |
| receiver_by_document_field | VARCHAR(140) | Receiver By Document Field |
| receiver_by_role | VARCHAR(140) | FK → role |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_recipient_name (name)
- INDEX ix_notification_recipient_receiver_by_role (name, receiver_by_role)

---

19.17 reply_to_address

Description: Reply To Address — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\email\doctype\reply_to_address\reply_to_address.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| _name | VARCHAR(140) | Name |
| email | VARCHAR(140) NOT NULL | Email |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_xtxq | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_reply_to_address_name (name)

---
