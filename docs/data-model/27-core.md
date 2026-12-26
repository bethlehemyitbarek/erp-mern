# SECTION 27: CORE — Data Model

> ERPNext-MERN · 116 tables (71 standalone + 45 child)

27.1 access_log

Description: Access Log — Core module document. Served by the `identity` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\access_log\access_log.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]
- module functions (1): make_access_log

Doc meta: `actions`=[] · `autoname`=hash · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/access-log · `editable_grid`=1 · `is_virtual`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_seen`=1

Permissions (1 rows):

| Role | delete | email | export | print | read | report | share |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| export_from | VARCHAR(140) | Export From {read_only=1} |
| user | VARCHAR(140) | FK → user {in_standard_filter=1; read_only=1} |
| timestamp | DATETIME(6) | default Now {read_only=1} |
| reference_document | VARCHAR(140) | Reference Document {in_standard_filter=1; read_only=1} |
| file_type | VARCHAR(140) | File Type {read_only=1} |
| report_name | VARCHAR(140) | Report Name {read_only=1} |
| page | TEXT | HTML Page {read_only=1} |
| method | VARCHAR(140) | Method {read_only=1} |
| filters | TEXT | Filters {depends_on=eval: doc.filters != null; read_only=1} |
| columns | TEXT | Columns / Fields {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| log_data_section | Section Break | Log Data |
| column_break_3 | Column Break |  |
| private_file_section | Section Break | File Information |
| report_information_section | Section Break | Report Information |
| raw_information_log_section | Section Break | RAW Information Log |
| show_report | Button | Show Report |
| show_document | Button | Show Document |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_access_log_name (name)
- INDEX ix_access_log_user (name, user)

---

27.2 activity_log

Description: Activity Log — Keep track of all update feeds. Served by the `identity` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\activity_log\activity_log.py` (+ test file)
- class members (5): before_insert [pending], validate [ported], set_status [method (not ported)], set_ip_address [method (not ported)], clear_old_logs [method (not ported)]
- module functions (2): on_doctype_update, add_authentication_log

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `description`=Keep track of all update feeds · `document_type`=Setup · `icon`=square-activity · `index_web_pages_for_search`=1 · `is_virtual`=1 · `links`=[] · `row_format`=Dynamic · `search_fields`=subject · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=subject · `track_seen`=1

Permissions (1 rows):

| Role | email | read | report | share |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | TEXT NOT NULL | Subject |
| content | TEXT | Message {width=400} |
| communication_date | DATETIME(6) | default Now |
| operation | VARCHAR(140) | one of: , Login, Logout, Impersonate |
| status | VARCHAR(140) | one of: , Success, Failed, Linked, Closed |
| reference_doctype | VARCHAR(140) | FK → doctype |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| timeline_doctype | VARCHAR(140) | FK → doctype |
| timeline_name | VARCHAR(140) | FK via timeline_doctype |
| link_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| link_name | VARCHAR(140) | FK via link_doctype {read_only=1} |
| user | VARCHAR(140) | FK → user; default __user {ignore_user_permissions=1; read_only=1} |
| full_name | VARCHAR(140) | Full Name |
| ip_address | VARCHAR(140) | IP Address |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_8 | Section Break |  |
| column_break_5 | Column Break |  |
| additional_info | Section Break | More Information |
| column_break_7 | Column Break |  |
| reference_section | Section Break | Reference |
| reference_owner | Read Only | Reference Owner |
| column_break_14 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_activity_log_name (name)
- INDEX ix_activity_log_reference_doctype (name, reference_doctype)
- INDEX ix_activity_log_timeline_doctype (name, timeline_doctype)
- INDEX ix_activity_log_link_doctype (name, link_doctype)
- INDEX ix_activity_log_user (name, user)

---

27.3 api_request_log

Description: API Request Log — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\api_request_log\api_request_log.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| path | VARCHAR(140) | Path {in_standard_filter=1} |
| user | VARCHAR(140) | FK → user {in_standard_filter=1} |
| method | VARCHAR(140) | Method {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_api_request_log_name (name)
- INDEX ix_api_request_log_user (name, user)

---

27.4 attachment_queue

Description: Attachment Queue — Core module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\attachment_queue\attachment_queue.py` (+ test file)
- class members (7): validate [pending], notify_update [method (not ported)], validate_document_type [method (not ported)], validate_source_file_type [method (not ported)], link_to_document [method (not ported)], attach_source_file_to [method (not ported)], clear_old_logs [method (not ported)]
- module functions (5): unlink_deleted_document, publish_queue_update, get_file_extension, has_permission, get_permission_query_conditions

Doc meta: `actions`=[] · `autoname`=hash · `link_display_mode`=Search · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| source_file | VARCHAR(500) NOT NULL | Source File |
| document_type | VARCHAR(140) NOT NULL | FK → doctype; The DocType this file is being written into. {search_index=1} |
| created_document | VARCHAR(140) | FK via document_type; The document this file was filed against. {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_document | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_attachment_queue_name (name)
- INDEX ix_attachment_queue_document_type (name, document_type)
- INDEX ix_attachment_queue_document_type_search (document_type)

---

27.5 audit_trail

Description: Audit Trail — Core module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\audit_trail\audit_trail.py` (+ test file)
- class members (8): validate [pending], validate_fields [method (not ported)], validate_document [method (not ported)], compare_document [method (not ported)], get_amended_documents [method (not ported)], get_diff_grid [method (not ported)], get_rows_added_removed_grid [method (not ported)], get_rows_updated_grid [method (not ported)]
- module functions (2): get_field_label, filter_fields_for_gridview

Doc meta: `actions`=[] · `default_view`=List · `documentation`=https://docs.frappe.io/framework/user/en/audit-trail · `editable_grid`=1 · `hide_toolbar`=1 · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | email | print | read | share | write |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doctype_name | VARCHAR(140) NOT NULL | FK → doctype |
| document | VARCHAR(140) NOT NULL | FK via doctype_name |
| start_date | DATE | Start Date |
| end_date | DATE | End Date |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_peck | Column Break |  |
| section_break_gppi | Section Break |  |
| version_table | HTML | version_table |
| rows_added | HTML |  |
| rows_removed | HTML |  |
| rows_added_section | Section Break | Rows Added |
| rows_removed_section | Section Break | Rows Removed |
| section_break_dfrx | Section Break | Date Range |
| column_break_ytzm | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_audit_trail_name (name)
- INDEX ix_audit_trail_doctype_name (name, doctype_name)

---

27.6 background_task

Description: Background Task — Core module document. Served by the `core` microservice. Naming: field:task_id.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\background_task\background_task.py` (+ test file)
- class members (9): __init__ [method (not ported)], before_insert [pending], after_insert [pending], update_stage [method (not ported)], publish_progress [method (not ported)], store_result [method (not ported)], attach_file [method (not ported)], clear_old_logs [method (not ported)], _publish [method (not ported)]
- whitelisted server methods (4): get_recent_tasks, get_cached_task_status, stop_task, retry_task
- module functions (1): handle_internal_doctypes

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:task_id · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Blue","title":"Queued"},{"color":"Orange","title":"Running"},{"color":"Green","title":"Completed"},{"color":"Red","title":"Failed"},{"color":"Gray","title":"Cancelled"}]

Permissions (3 rows):

| Role | delete | email | export | print | read | report | share | write | if_owner | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Desk User |  | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |  |
| System Manager |  |  |  |  | 1 |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| task_id | VARCHAR(140) NOT NULL | unique |
| job_id | VARCHAR(140) | Job ID |
| task_name | VARCHAR(140) NOT NULL | Task Name |
| status | VARCHAR(140) NOT NULL | one of: Queued, Running, Completed, Failed, Cancelled |
| user | VARCHAR(140) NOT NULL | FK → user |
| method | VARCHAR(140) NOT NULL | Method {permlevel=1} |
| arguments | JSON | Arguments {permlevel=1} |
| on_success_callback | VARCHAR(140) | On Success Callback {permlevel=1} |
| on_failure_callback | VARCHAR(140) | On Failure Callback {permlevel=1} |
| result | TEXT | Result |
| exception | TEXT | Exception {permlevel=1} |
| started_at | DATETIME(6) | Started At |
| ended_at | DATETIME(6) | Ended At |
| ref_doctype | VARCHAR(140) | FK → doctype |
| ref_docname | VARCHAR(140) | FK via ref_doctype |
| queue | VARCHAR(140) | Queue |
| progress | DECIMAL(18,6) | Progress |
| stage | VARCHAR(140) | Stage |
| allow_user_cancellation | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| allow_user_retry | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| show_progress_bar | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| is_mapreduce | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| timeout | INT | Timeout {depends_on=eval: doc.timeout} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| status_and_progress_section | Section Break | Status and Progress |
| column_break_ljxx | Column Break |  |
| execution_details_section | Section Break | Execution Details |
| column_break_rnhf | Column Break |  |
| reference_section | Section Break | Reference |
| column_break_him1 | Column Break |  |
| results__errors_section | Section Break | Results |
| arguments_section | Section Break | Arguments |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_background_task_name (name)
- UNIQUE INDEX uq_background_task_task_id (task_id)
- INDEX ix_background_task_user (name, user)
- INDEX ix_background_task_ref_doctype (name, ref_doctype)

---

27.7 comment

Description: Comment — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\comment\comment.py` (+ test file)
- class members (7): after_insert [pending], validate [ported], on_update [pending], on_trash [pending], notify_change [method (not ported)], remove_comment_from_cache [method (not ported)], permitted [method (not ported)]
- module functions (8): on_doctype_update, has_permission, get_permission_query_conditions, get_document_comments, update_comment_in_doc, relink_comment_cache, get_comments_from_parent, update_comments_in_parent

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `icon`=message-circle · `link_display_mode`=Search · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=comment_type · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| comment_type | VARCHAR(140) NOT NULL | one of: Comment, Like, Info, Label, Workflow, Created, Submitted, Cancelled, Updated, Deleted, Assigned, Assignment Completed, Attachment, Attachment Removed, Shared, Unshared, Bot, Relinked, Edit, Tag, Tag Removed; default Comment |
| comment_email | VARCHAR(140) | Comment Email |
| subject | TEXT | Subject |
| comment_by | VARCHAR(140) | Comment By |
| published | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| seen | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| reference_doctype | VARCHAR(140) | FK → doctype |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| reference_owner | VARCHAR(140) | Reference Owner {read_only=1} |
| content | TEXT | Content {ignore_xss_filter=1} |
| ip_address | VARCHAR(140) | IP Address |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| section_break_10 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_comment_name (name)
- INDEX ix_comment_reference_doctype (name, reference_doctype)

---

27.8 communication

Description: Communication — Keeps track of all communications. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\communication\communication.py` (+ test file)
- class members (30): onload [pending], validate [ported], validate_reference [method (not ported)], after_insert [pending], set_signature_in_email_content [method (not ported)], before_save [pending], on_update [pending], on_trash [pending], sender_mailid [method (not ported)], _get_emails_list [method (not ported)], to_list [method (not ported)], cc_list [method (not ported)], bcc_list [method (not ported)], get_attachments [method (not ported)], notify_change [method (not ported)], set_status [method (not ported)], mark_email_as_spam [method (not ported)], find [method (not ported)], find_one_by_filters [method (not ported)], update_db [method (not ported)], set_standard_user_sender [method (not ported)], set_sender_full_name [method (not ported)], set_delivery_status [method (not ported)], date_by_send_time [method (not ported)], parse_email_for_timeline_links [method (not ported)], set_timeline_links [method (not ported)], deduplicate_timeline_links [method (not ported)], add_link [method (not ported)], get_links [method (not ported)], remove_link [method (not ported)]
- module functions (13): on_doctype_update, has_permission, has_email_account_access, get_permission_query_conditions_for_communication, get_user_email_accounts, get_contacts, get_emails, add_contact_links_to_communication, parse_email, get_email_without_link, update_parent_document_on_communication, update_first_response_time, set_avg_response_time

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `default_view`=List · `description`=Keeps track of all communications · `document_type`=Setup · `email_append_to`=1 · `icon`=messages-square · `links`=[] · `make_attachments_public`=1 · `row_format`=Compressed · `search_fields`=subject · `sender_field`=sender · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `subject_field`=subject · `title_field`=subject · `track_changes`=1 · `track_seen`=1

Permissions (5 rows):

| Role | create | delete | email | read | report | share | export | permlevel | print | write | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 2 | 1 | 1 |  |
| Inbox User | 1 | 1 | 1 | 1 |  |  | 1 |  | 1 |  |  |
| All |  | 1 | 1 | 1 |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | TEXT NOT NULL | Subject {in_global_search=1} |
| communication_medium | VARCHAR(140) | one of: , Email, Chat, Phone, SMS, Event, Meeting, Visit, Other {in_standard_filter=1} |
| sender | VARCHAR(140) | From {depends_on=eval:doc.communication_medium==="Email"; in_global_search=1; length=255} |
| recipients | TEXT | To |
| cc | TEXT | CC {depends_on=eval:doc.communication_medium==="Email"} |
| bcc | TEXT | BCC {depends_on=eval:doc.communication_medium==="Email"} |
| phone_no | VARCHAR(140) | Phone No. {depends_on=eval:in_list(["Phone","SMS"],doc.communication_medium)} |
| delivery_status | VARCHAR(140) | one of: , Sent, Bounced, Opened, Marked As Spam, Rejected, Delayed, Soft-Bounced, Clicked, Recipient Unsubscribed, Error, Expired, Sending, Read, Scheduled; Integrations can use this field to set email delivery status |
| content | TEXT | Message {width=400} |
| text_content | TEXT | Text Content |
| communication_type | VARCHAR(140) NOT NULL | one of: Communication, Automated Message; default Communication {in_standard_filter=1; read_only=1} |
| status | VARCHAR(140) NOT NULL | one of: Open, Replied, Closed, Linked {depends_on=eval:doc.communication_type==="Communication"; in_standard_filter=1} |
| sent_or_received | VARCHAR(140) NOT NULL | one of: Sent, Received {depends_on=eval:doc.communication_type==="Communication"; in_standard_filter=1} |
| communication_date | DATETIME(6) | default Now |
| read_receipt | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| sender_full_name | VARCHAR(140) | From Full Name {read_only=1} |
| read_by_recipient | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| read_by_recipient_on | DATETIME(6) | Read by Recipient On {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| email_account | VARCHAR(140) | FK → email_account {depends_on=eval:doc.communication_medium==="Email"; read_only=1} |
| in_reply_to | VARCHAR(140) | FK → communication {read_only=1} |
| user | VARCHAR(140) | FK → user; default __user {ignore_user_permissions=1; read_only=1} |
| unread_notification_sent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| seen | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| _user_tags | VARCHAR(140) | User Tags {no_copy=1; print_hide=1} |
| message_id | TEXT | Message ID {ignore_xss_filter=1; length=995; read_only=1} |
| uid | INT | UID {collapsible=1; length=20; no_copy=1} |
| email_status | VARCHAR(140) | one of: Open, Spam, Trash |
| has_attachment | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| email_template | VARCHAR(140) | FK → email_template {read_only=1} |
| timeline_links | Table | Child rows → `communication_link` {permlevel=2} |
| imap_folder | VARCHAR(140) | IMAP Folder {read_only=1} |
| send_after | DATETIME(6) | Send After |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_10 | Section Break | To and CC |
| column_break_4 | Column Break |  |
| section_break_8 | Section Break |  |
| status_section | Section Break | Status |
| column_break_5 | Column Break |  |
| additional_info | Section Break | More Information |
| column_break_14 | Column Break |  |
| reference_section | Section Break | Reference |
| reference_owner | Read Only | Reference Owner |
| column_break_27 | Column Break |  |
| email_inbox | Section Break | Email Inbox |
| timeline_links_sections | Section Break | Timeline Links |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_communication_name (name)
- INDEX ix_communication_reference_doctype (name, reference_doctype)
- INDEX ix_communication_reference_owner_search (reference_owner)
- INDEX ix_communication_email_account (name, email_account)
- INDEX ix_communication_in_reply_to (name, in_reply_to)
- INDEX ix_communication_user (name, user)
- INDEX ix_communication_email_template (name, email_template)

---

27.9 custom_docperm

Description: Custom DocPerm — Core module document. Served by the `identity` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\custom_docperm\custom_docperm.py` (+ test file)
- class members (4): validate [ported], on_update [pending], on_trash [pending], get_permission_log_options [method (not ported)]
- module functions (1): update_custom_docperm

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `documentation`=https://docs.frappe.io/framework/user/en/basics/users-and-permissions · `editable_grid`=1 · `grid_page_length`=50 · `links`=[] · `naming_rule`=Random · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=parent

Permissions (1 rows):

| Role | create | delete | email | export | import | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) NOT NULL | FK → role {oldfieldname=role; oldfieldtype=Link; print_width=150px; width=150px} |
| if_owner | TINYINT(1) NOT NULL DEFAULT 0 | Apply this rule if the User is the Owner; default 0 |
| permlevel | INT | default 0 {oldfieldname=permlevel; oldfieldtype=Int; print_width=40px; width=40px} |
| read | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {oldfieldname=read; oldfieldtype=Check; print_width=32px; width=32px} |
| write | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=write; oldfieldtype=Check; print_width=32px; width=32px} |
| create | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=create; oldfieldtype=Check; print_width=32px; width=32px} |
| delete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=submit; oldfieldtype=Check; print_width=32px; width=32px} |
| cancel | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=cancel; oldfieldtype=Check; print_width=32px; width=32px} |
| amend | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=amend; oldfieldtype=Check; print_width=32px; width=32px} |
| mask | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=mask; oldfieldtype=Check; print_width=32px; width=32px} |
| report | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_width=32px; width=32px} |
| export | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| import | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| share | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| print | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| email | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| parent | VARCHAR(140) | Reference Document Type {read_only=1; search_index=1} |
| select | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_app_disabled | TINYINT(1) NOT NULL DEFAULT 0 | Set while owner app is disabled.; default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| role_and_level | Section Break | Role and Level |
| column_break_2 | Column Break |  |
| section_break_4 | Section Break | Permissions |
| column_break_8 | Column Break |  |
| additional_permissions | Section Break | Additional Permissions |
| column_break_19 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_docperm_name (name)
- INDEX ix_custom_docperm_role (name, role)
- INDEX ix_custom_docperm_parent_search (parent)

---

27.10 custom_icon

Description: Custom Icon — Core module document. Served by the `core` microservice. Naming: field:icon_name.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\custom_icon\custom_icon.py` (+ test file)
- class members (3): validate [pending], on_update [pending], on_trash [pending]
- whitelisted server methods (1): get_custom_icons
- module functions (5): is_single_svg, get_symbols, clear_symbol_cache, to_symbol, strip_namespaces

Doc meta: `actions`=[] · `autoname`=field:icon_name · `links`=[] · `sort_field`=modified · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| icon_name | VARCHAR(140) NOT NULL | unique |
| svg | TEXT | SVG |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_icon_name (name)
- UNIQUE INDEX uq_custom_icon_icon_name (icon_name)

---

27.11 custom_role

Description: Custom Role — Core module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\custom_role\custom_role.py` (+ test file)
- class members (2): validate [pending], get_permission_log_options [method (not ported)]
- module functions (1): get_custom_allowed_roles

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `documentation`=https://docs.frappe.io/framework/user/en/basics/users-and-permissions · `editable_grid`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| page | VARCHAR(140) | FK → page |
| report | VARCHAR(140) | FK → report |
| roles | Table | Child rows → `has_role` |
| ref_doctype | VARCHAR(140) | Reference Document Type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| permission_rules | Section Break | Permission Rules |
| response | HTML | response |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_custom_role_name (name)
- INDEX ix_custom_role_page (name, page)
- INDEX ix_custom_role_report (name, report)

---

27.12 data_export

Description: Data Export — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: —.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\data_export\data_export.py`

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/data-export · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=download · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| file_type | VARCHAR(140) NOT NULL | one of: Excel, CSV; default CSV |
| export_without_main_header | TINYINT(1) NOT NULL DEFAULT 0 | Export the data without any header notes and column descriptions; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break | Section Break |  |
| filter_list | HTML | Filter List |
| fields_multicheck | HTML | Fields Multicheck |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_data_export_name (name)
- INDEX ix_data_export_reference_doctype (name, reference_doctype)

---

27.13 data_import

Description: Data Import — Core module document. Served by the `core` microservice. Naming: {reference_doctype} Import-.#####. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\data_import\data_import.py` (+ test file)
- class members (16): validate [ported], warn_if_no_column_matches [method (not ported)], clear_stale_template_warnings [method (not ported)], sync_value_mappings_from_import [method (not ported)], set_delimiters_flag [method (not ported)], validate_doctype [method (not ported)], validate_google_sheets_url [method (not ported)], set_payload_count [method (not ported)], get_preview_from_template [method (not ported)], start_import [method (not ported)], export_errored_rows [method (not ported)], export_skipped_rows [method (not ported)], download_import_log [method (not ported)], get_importer [method (not ported)], on_trash [pending], post_process [method (not ported)]
- whitelisted server methods (11): get_preview_from_template, form_start_import, stop_data_import, get_import_fields, download_template, get_export_count, download_errored_template, download_skipped_rows, download_import_log, get_import_status, get_import_logs
- module functions (8): _value_mapping_state, _import_source_fingerprint, start_import, get_import_log_count, import_file, import_doc, export_json, export_csv

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`={reference_doctype} Import-.##### · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/data-import · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=import · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype {set_only_once=1} |
| import_type | VARCHAR(140) NOT NULL | one of: Insert New Records, Update Existing Records, Insert or Update Records; default Insert New Records {set_only_once=1} |
| import_file | VARCHAR(500) | Import File {depends_on=eval:doc.reference_doctype && doc.import_type; read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| template_options | TEXT | Template Options {read_only=1} |
| tree_parent_overrides | TEXT | Per-row parent / is_group overrides for tree DocType imports, keyed by sheet row number. Applied at import time. {read_only=1} |
| value_mappings | Table | Child rows → `data_import_value_mapping` {depends_on=eval:!doc.__islocal && (doc.import_file || doc.google_sheets_url); read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| skipped_rows | Table | Child rows → `data_import_skipped_row` {depends_on=eval:!doc.__islocal && (doc.import_file || doc.google_sheets_url); read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| status | VARCHAR(140) | one of: Pending, In Progress, Success, Partial Success, Error, Timed Out; default Pending {no_copy=1; read_only=1} |
| template_warnings | TEXT | Template Warnings |
| submit_after_import | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {set_only_once=1} |
| mute_emails | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {set_only_once=1} |
| google_sheets_url | VARCHAR(140) | Must be a publicly accessible Google Sheets URL {depends_on=eval:doc.reference_doctype && doc.import_type && !doc.import_file; read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| payload_count | INT | Payload Count {read_only=1} |
| delimiter_options | VARCHAR(140) | If your CSV uses a different delimiter, add that character here, ensuring no spaces or additional characters are included.; default ,;\t\| {depends_on=eval:doc.custom_delimiters && (doc.google_sheets_url \|\| (doc.import_file && doc.import_file.split('.').pop().toLowerCase() === 'csv')); read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| custom_delimiters | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.google_sheets_url \|\| (doc.import_file && doc.import_file.split('.').pop().toLowerCase() === 'csv'); read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| use_csv_sniffer | TINYINT(1) NOT NULL DEFAULT 0 | Use if the default settings don't seem to detect your data correctly; default 0 {depends_on=eval:doc.google_sheets_url \|\| (doc.import_file && doc.import_file.split('.').pop().toLowerCase() === 'csv'); read_only_depends_on=eval: ['Success', 'Partial Success'].includes(doc.status)} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_import_tree_preview | Section Break | Tree Preview |
| import_tree_preview | HTML | Tree Preview |
| import_preview | HTML | Import Preview |
| section_import_preview | Section Break | Preview |
| column_break_5 | Column Break |  |
| value_mappings_section | Section Break | Value Mappings |
| skipped_rows_section | Section Break | Skipped Rows |
| import_log_heading | HTML | Import Log |
| import_log_preview | HTML | Import Log Preview |
| import_warnings_section | Section Break | Import File Errors and Warnings |
| import_warnings | HTML | Import Warnings |
| download_template | Button | Download Template |
| refresh_google_sheet | Button | Refresh Google Sheet |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_data_import_name (name)
- INDEX ix_data_import_reference_doctype (name, reference_doctype)

---

27.14 data_import_log

Description: Data Import Log — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\data_import_log\data_import_log.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `in_create`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| data_import | VARCHAR(140) | FK → data_import |
| docname | VARCHAR(140) | Reference Name |
| exception | TEXT | Exception |
| row_indexes | TEXT | Row Indexes |
| success | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| import_action | VARCHAR(140) | one of: , Insert, Update |
| log_index | INT | Log Index |
| messages | TEXT | Messages |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_data_import_log_name (name)
- INDEX ix_data_import_log_data_import (name, data_import)

---

27.15 deleted_document

Description: Deleted Document — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\deleted_document\deleted_document.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]
- whitelisted server methods (2): restore, bulk_restore

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/how-to-restore-deleted-documents-in-erpnext · `editable_grid`=1 · `icon`=shredder · `in_create`=1 · `links`=[] · `row_format`=Compressed · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=deleted_name · `track_changes`=1

Permissions (1 rows):

| Role | delete | export | read |
|---|---|---|---|
| System Manager | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| deleted_name | VARCHAR(140) | Deleted Name {in_standard_filter=1; read_only=1} |
| deleted_doctype | VARCHAR(140) | Deleted DocType {in_standard_filter=1; read_only=1} |
| restored | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| data | TEXT | Data {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| new_name | Read Only | New Name |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_deleted_document_name (name)

---

27.16 docshare

Description: DocShare — Internal record of document shares. Served by the `core` microservice. Naming: hash. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\docshare\docshare.py` (+ test file)
- class members (8): validate [ported], cascade_permissions_downwards [method (not ported)], get_doc [method (not ported)], validate_user [method (not ported)], check_share_permission [method (not ported)], check_is_submittable [method (not ported)], after_insert [pending], on_trash [pending]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `description`=Internal record of document shares · `document_type`=System · `in_create`=1 · `links`=[] · `naming_rule`=Random · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | export | import | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) | FK → user {search_index=1} |
| share_doctype | VARCHAR(140) NOT NULL | FK → doctype {search_index=1} |
| share_name | VARCHAR(140) NOT NULL | FK via share_doctype {search_index=1} |
| read | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| write | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| share | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| everyone | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {search_index=1} |
| notify_by_email | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {print_hide=1} |
| submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_docshare_name (name)
- INDEX ix_docshare_user (name, user)
- INDEX ix_docshare_user_search (user)
- INDEX ix_docshare_share_doctype (name, share_doctype)
- INDEX ix_docshare_share_doctype_search (share_doctype)
- INDEX ix_docshare_share_name_search (share_name)
- INDEX ix_docshare_everyone_search (everyone)

---

27.17 doctype

Description: DocType — DocType is a Table / Form in the application.. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype\doctype.py` (+ test file)
- class members (95): before_insert [pending], validate [pending], validate_field_name_conflicts [method (not ported)], set_defaults_for_single_and_table [method (not ported)], set_default_in_list_view [method (not ported)], set_default_translatable [method (not ported)], check_indexing_for_dashboard_links [method (not ported)], check_developer_mode [method (not ported)], setup_fields_to_fetch [method (not ported)], update_fields_to_fetch [method (not ported)], validate_document_type [method (not ported)], validate_website [method (not ported)], validate_virtual_doctype_methods [method (not ported)], ensure_minimum_max_attachment_limit [method (not ported)], patch_old_naming_expressions [method (not ported)], change_modified_of_parent [method (not ported)], scrub_field_names [method (not ported)], get_permission_log_options [method (not ported)], on_update [pending], sync_doctype_layouts [method (not ported)], setup_autoincrement_and_sequence [method (not ported)], sync_global_search [method (not ported)], set_base_class_for_controller [method (not ported)], run_module_method [method (not ported)], before_rename [pending], after_rename [pending], clear_cache [method (not ported)], after_delete [method (not ported)], rename_files_and_folders [method (not ported)], rename_inside_controller [method (not ported)], before_reload [method (not ported)], preserve_naming_series_options_in_property_setter [method (not ported)], before_export [method (not ported)], add_removed_permissions [method (not ported)], set_aside_removed_permissions [method (not ported)], before_import [method (not ported)], prepare_for_import [method (not ported)], validate_decimal_lengths [method (not ported)], warn_on_module_change [method (not ported)], export_doc [method (not ported)], make_controller_template [method (not ported)], export_types_to_controller [method (not ported)], make_amendable [method (not ported)], make_repeatable [method (not ported)], validate_nestedset [method (not ported)], add_nestedset_fields [method (not ported)], validate_child_table [method (not ported)], add_child_table_fields [method (not ported)], get_max_idx [method (not ported)], validate_name [method (not ported)], check_pending_migration [method (not ported)], deduplicate_document_links [method (not ported)], get_autoname_before_save [method (not ported)], check_illegal_characters [method (not ported)], check_invalid_fieldnames [method (not ported)], check_unique_fieldname [method (not ported)], check_fieldname_length [method (not ported)], check_illegal_mandatory [method (not ported)], check_link_table_options [method (not ported)], check_hidden_and_mandatory [method (not ported)], check_width [method (not ported)], check_in_list_view [method (not ported)], check_in_global_search [method (not ported)], check_dynamic_link_options [method (not ported)], check_illegal_default [method (not ported)], check_precision [method (not ported)], check_unique_and_text [method (not ported)], check_fold [method (not ported)], check_search_fields [method (not ported)], check_title_field [method (not ported)], check_image_field [method (not ported)], check_is_published_field [method (not ported)], check_timeline_field [method (not ported)], check_sort_field [method (not ported)], check_illegal_depends_on_conditions [method (not ported)], check_table_multiselect_option [method (not ported)], scrub_options_in_select [method (not ported)], validate_fetch_from [method (not ported)], validate_data_field_type [method (not ported)], check_child_table_option [method (not ported)], check_max_height [method (not ported)], get_islands_on_site [method (not ported)], check_vue_component_options [method (not ported)], check_no_of_ratings [method (not ported)], check_decimal_config [method (not ported)], validate_link_filters [method (not ported)], get_txt [method (not ported)], check_atleast_one_set [method (not ported)], check_double [method (not ported)], check_level_zero_is_set [method (not ported)], check_permission_dependency [method (not ported)], remove_rights_for_single [method (not ported)], check_if_submittable [method (not ported)], check_if_importable [method (not ported)], validate_permission_for_all_role [method (not ported)]
- whitelisted server methods (1): get_row_size_utilization
- module functions (19): check_doctype_files_writable, validate_series, validate_empty_name, validate_autoincrement_autoname, change_name_column_type, validate_links_table_fieldnames, _test_connection_query, validate_fields_for_doctype, validate_decimal_length, validate_fields, get_fields_not_allowed_in_list_view, validate_permissions_for_doctype, clear_permissions_cache, validate_permissions, make_module_and_roles, check_fieldname_conflicts, clear_linked_doctype_cache, check_email_append_to, get_field

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=Prompt · `description`=DocType is a Table / Form in the application. · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/user/en/basics/doctypes · `grid_page_length`=50 · `icon`=database · `links`=[{"group":"Views","link_doctype":"Report","link_fieldname":"ref_doctype"},{"group":"Workflow","link_doctype":"Workflow","link_fieldname":"document_type"},{"group":"Workflow","link_doctype":"Notification","link_fieldname":"document_type"},{"group":"Customization","link_doctype":"Custom Field","link_fieldname":"dt"},{"group":"Customization","link_doctype":"Client Script","link_fieldname":"dt"},{"group":"Customization","link_doctype":"Server Script","link_fieldname":"reference_doctype"},{"group":"Workflow","link_doctype":"Webhook","link_fieldname":"webhook_doctype"},{"group":"Views","link_doctype":"Print Format","link_fieldname":"doc_type"},{"group":"Views","link_doctype":"Web Form","link_fieldname":"doc_type"},{"group":"Views","link_doctype":"Calendar View","link_fieldname":"reference_doctype"},{"group":"Views","link_doctype":"Kanban Board","link_fieldname":"reference_doctype"},{"group":"Workflow","link_doctype":"Onboarding Step","link_fieldname":"reference_document"},{"group":"Rules","link_doctype":"Auto Repeat","link_fieldname":"reference_doctype"},{"group":"Rules","link_doctype":"Assignment Rule","link_fieldname":"document_type"}] · `naming_rule`=Set by user · `route`=doctype · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `search_fields`=module · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | write | share |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| module | VARCHAR(140) NOT NULL | FK → module_def {in_standard_filter=1; oldfieldname=module; oldfieldtype=Link; search_index=1} |
| is_submittable | TINYINT(1) NOT NULL DEFAULT 0 | Once submitted, submittable documents cannot be changed. They can only be Cancelled and Amended.; default 0 {depends_on=eval:!doc.istable} |
| istable | TINYINT(1) NOT NULL DEFAULT 0 | Child Tables are shown as a Grid in other DocTypes; default 0 {in_standard_filter=1; oldfieldname=istable; oldfieldtype=Check} |
| issingle | TINYINT(1) NOT NULL DEFAULT 0 | Single Types have only one record no tables associated. Values are stored in tabSingles; default 0 {depends_on=eval:!doc.istable; in_standard_filter=1; oldfieldname=issingle; oldfieldtype=Check; set_only_once=1} |
| editable_grid | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=istable} |
| quick_entry | TINYINT(1) NOT NULL DEFAULT 0 | Open a dialog with mandatory fields to create a new record quickly. There must be at least one mandatory field to show in dialog.; default 0 {depends_on=eval:!doc.istable} |
| track_changes | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, changes to the document are tracked and shown in timeline; default 0 {depends_on=eval:!doc.istable} |
| track_seen | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the document is marked as seen, the first time a user opens it; default 0 {depends_on=eval:!doc.istable} |
| track_views | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, document views are tracked, this can happen multiple times; default 0 {depends_on=eval:!doc.istable} |
| custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| beta | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.istable} |
| deprecated | TINYINT(1) NOT NULL DEFAULT 0 | Marks this DocType as deprecated. It will continue to work, but users will be warned against using it.; default 0 {depends_on=eval:!doc.istable} |
| fields | Table | Child rows → `docfield` {oldfieldname=fields; oldfieldtype=Table} |
| autoname | VARCHAR(140) | Auto Name {oldfieldname=autoname; oldfieldtype=Data} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text} |
| image_field | VARCHAR(140) | Must be of type "Attach Image" |
| timeline_field | VARCHAR(140) | Comments and Communications will be associated with this linked document {depends_on=eval:!doc.istable} |
| max_attachments | INT | Max Attachments {oldfieldname=max_attachments; oldfieldtype=Int} |
| hide_toolbar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=hide_toolbar; oldfieldtype=Check} |
| allow_copy | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=allow_copy; oldfieldtype=Check} |
| allow_rename | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:!doc.issingle; oldfieldname=allow_rename; oldfieldtype=Check} |
| allow_import | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.issingle} |
| allow_events_in_timeline | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_auto_repeat | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| title_field | VARCHAR(140) | Title Field {depends_on=eval:!doc.istable; mandatory_depends_on=eval:doc.show_title_field_in_link} |
| search_fields | VARCHAR(140) | Search Fields {depends_on=eval:!doc.istable; oldfieldname=search_fields; oldfieldtype=Data} |
| default_print_format | VARCHAR(140) | Default Print Format |
| sort_field | VARCHAR(140) | default creation {depends_on=eval:!doc.istable} |
| sort_order | VARCHAR(140) | one of: ASC, DESC; default DESC {depends_on=eval:!doc.istable} |
| document_type | VARCHAR(140) | one of: , Document, Setup, System, Other {oldfieldname=document_type; oldfieldtype=Select} |
| color | VARCHAR(140) | Color |
| show_preview_popup | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_name_in_global_search | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| permissions | Table | Child rows → `docperm` {oldfieldname=permissions; oldfieldtype=Table} |
| restrict_to_domain | VARCHAR(140) | FK → domain |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=read_only; oldfieldtype=Check} |
| in_create | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=in_create; oldfieldtype=Check} |
| has_web_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_guest_to_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=has_web_view} |
| route | VARCHAR(140) | Route {depends_on=eval:!doc.istable} |
| is_published_field | VARCHAR(140) | Is Published Field {depends_on=has_web_view} |
| engine | VARCHAR(140) | one of: InnoDB, MyISAM; default InnoDB {depends_on=eval:!doc.issingle} |
| is_tree | TINYINT(1) NOT NULL DEFAULT 0 | Tree structures are implemented using Nested Set; default 0 {depends_on=eval:!doc.istable} |
| nsm_parent_field | VARCHAR(140) | Parent Field (Tree) {depends_on=is_tree} |
| documentation | VARCHAR(140) | URL for documentation or help |
| actions | Table | Child rows → `doctype_action` |
| links | Table | Child rows → `doctype_link` |
| subject_field | VARCHAR(140) | Subject Field {depends_on=email_append_to} |
| sender_field | VARCHAR(140) | Sender Email Field {depends_on=email_append_to; mandatory_depends_on=email_append_to} |
| email_append_to | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_virtual | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default_email_template | VARCHAR(140) | FK → email_template |
| naming_rule | VARCHAR(140) | one of: , Set by user, Autoincrement, By fieldname, By "Naming Series" field, Expression, Expression (old style), Random, UUID, By script {length=40} |
| migration_hash | VARCHAR(140) | migration_hash |
| states | Table | Child rows → `doctype_state` |
| show_title_field_in_link | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| translated_doctype | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| link_display_mode | VARCHAR(140) | one of: Search, Select; How Link fields to this DocType load their options. Search: fetch matches as the user types. Select: load the whole list once, without a search box (for short lists). Works only with Enable Combobox Fields (Beta) on in System Settings.; default Search |
| show_image_in_link | TINYINT(1) NOT NULL DEFAULT 0 | Show the Image Field as an avatar in Link field dropdowns. Works only with Enable Combobox Fields (Beta) on in System Settings.; default 0 {depends_on=eval:doc.image_field} |
| make_attachments_public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.force_private_attachments} |
| enable_upload_first_workflow | TINYINT(1) NOT NULL DEFAULT 0 | Users can upload a file first and write a document of this DocType from it.; default 0 {depends_on=eval:!doc.istable} |
| force_private_attachments | TINYINT(1) NOT NULL DEFAULT 0 | All files attached to this DocType must be private; default 0 |
| queue_in_background | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this will submit documents in background; default 0 {depends_on=eval: doc.is_submittable} |
| default_view | VARCHAR(140) | Default View |
| force_re_route_to_default_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_calendar_and_gantt | TINYINT(1) NOT NULL DEFAULT 0 | Enables Calendar and Gantt views.; default 0 {depends_on=eval:!doc.istable} |
| sender_name_field | VARCHAR(140) | Sender Name Field {depends_on=email_append_to} |
| row_format | VARCHAR(140) | one of: Dynamic, Compressed; default Dynamic |
| grid_page_length | INT | default 50 {depends_on=istable; non_negative=1} |
| protect_attached_files | TINYINT(1) NOT NULL DEFAULT 0 | Users are only able to delete attached files if the document is either in draft or if the document is canceled and they are also able to delete the document.; default 0 |
| rows_threshold_for_grid_search | INT | default 20 {depends_on=istable; non_negative=1} |
| recipient_account_field | VARCHAR(140) | Recipient Account Field {depends_on=email_append_to} |
| allow_bulk_edit | TINYINT(1) NOT NULL DEFAULT 0 | Enable bulk update of this field across child table rows.; default 1 {depends_on=istable} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (23) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb0 | Section Break |  |
| cb01 | Column Break |  |
| sb1 | Tab Break | Naming |
| form_settings_section | Section Break | Form Settings |
| column_break_23 | Column Break |  |
| view_settings | Section Break | View Settings |
| column_break_29 | Column Break |  |
| icon | Icon | Icon |
| web_view | Tab Break | Web View |
| advanced | Section Break | Advanced |
| actions_section | Tab Break | Actions |
| links_section | Tab Break | Links |
| email_settings_sb | Section Break | Email Settings |
| column_break_51 | Column Break |  |
| document_states_section | Tab Break | States |
| settings_tab | Tab Break | Settings |
| form_builder_tab | Tab Break | Form |
| form_builder | HTML | Form Builder |
| fields_section | Section Break | Fields |
| connections_tab | Tab Break | Connections |
| permissions_tab | Tab Break | Permissions |
| column_break_nexu | Column Break |  |
| fields_tab | Tab Break | Fields |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_name (name)
- INDEX ix_doctype_module (name, module)
- INDEX ix_doctype_module_search (module)
- INDEX ix_doctype_restrict_to_domain (name, restrict_to_domain)
- INDEX ix_doctype_default_email_template (name, default_email_template)

---

27.18 doctype_layout

Description: DocType Layout — Core module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_layout\doctype_layout.py` (+ test file)
- class members (7): prepare_for_import [method (not ported)], on_update [pending], _export_to_doctype_dir [method (not ported)], validate [pending], sync_fields [method (not ported)], add_fields [method (not ported)], remove_fields [method (not ported)]
- whitelisted server methods (1): get_layouts_for_doctype

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=field:title · `documentation`=https://docs.frappe.io/framework/doctypes/doctype-layout · `editable_grid`=1 · `hide_toolbar`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `route`=doctype-layout · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Display name shown in the layout switcher; unique |
| document_type | VARCHAR(140) NOT NULL | FK → doctype {set_only_once=1} |
| is_child_table | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=document_type.istable} |
| fields | Table | Child rows → `doctype_layout_field` |
| child_tables | Table | Child rows → `doctype_layout_child_table` {depends_on=eval:!doc.is_child_table} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | Set for layouts shipped with apps or fixtures; default 0 |
| module | VARCHAR(140) | FK → module_def; Module owning this standard layout {depends_on=is_standard} |
| based_on | VARCHAR(140) | FK → doctype_layout; Inherit field order and properties from another layout of the same DocType |
| default_print_format | VARCHAR(140) | FK → print_format {depends_on=eval:!doc.is_child_table; link_filters=[["Print Format","doc_type","=","eval:doc.document_type"]]} |
| default_email_template | VARCHAR(140) | FK → email_template {depends_on=eval:!doc.is_child_table} |
| condition | TEXT | JavaScript expression evaluated on every form refresh. When truthy, this layout is automatically applied and `doc.doctype_layout` is set. Example: doc.is_return == 1 {depends_on=eval:!doc.is_child_table} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_header | Column Break |  |
| form_builder | HTML | Form Builder |
| section_break_settings | Section Break | Settings |
| column_break_settings | Column Break |  |
| tab_break_details | Tab Break | Details |
| tab_break_form | Tab Break | Parent Layout |
| tab_break_child_layouts | Tab Break | Child Layouts |
| fields_section | Section Break | Fields |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_layout_name (name)
- UNIQUE INDEX uq_doctype_layout_title (title)
- INDEX ix_doctype_layout_document_type (name, document_type)
- INDEX ix_doctype_layout_module (name, module)
- INDEX ix_doctype_layout_based_on (name, based_on)
- INDEX ix_doctype_layout_default_print_format (name, default_print_format)
- INDEX ix_doctype_layout_default_email_template (name, default_email_template)

---

27.19 doctype_settings_map

Description: DocType Settings Map — Settings from Single doctypes applied to a doctype, with one standard and one custom record shown in DocType Settings → General.. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_settings_map\doctype_settings_map.py` (+ test file)
- class members (13): before_naming [pending], _set_default_module [method (not ported)], autoname [pending], validate [pending], on_update [pending], export_doc [method (not ported)], get_export_path [method (not ported)], on_trash [pending], delete_export_file [method (not ported)], _guard_standard [method (not ported)], _validate_unique_per_doctype [method (not ported)], _enforce_single_active [method (not ported)], _set_sibling_active [method (not ported)]

Doc meta: `actions`=[] · `description`=Settings from Single doctypes applied to a doctype, with one standard and one custom record shown in DocType Settings → General. · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| applies_to_doctype | VARCHAR(140) NOT NULL | FK → doctype; The DocType these settings apply to. {in_standard_filter=1; set_only_once=1} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | Standard maps are shipped with an app and can only be changed in Developer Mode. Leave unchecked for user-created (custom) maps.; default 0 {in_standard_filter=1; set_only_once=1} |
| module | VARCHAR(140) | FK → module_def {depends_on=is_standard; mandatory_depends_on=is_standard} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | When active, this map is used for its doctype. An active custom map overrides the standard one.; default 1 {in_standard_filter=1} |
| mappings | Table | Child rows → `doctype_settings_map_item` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_settings_map_name (name)
- INDEX ix_doctype_settings_map_applies_to_doctype (name, applies_to_doctype)
- INDEX ix_doctype_settings_map_module (name, module)

---

27.20 document_naming_rule

Description: Document Naming Rule — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\document_naming_rule\document_naming_rule.py` (+ test file)
- class members (8): validate [ported], clear_doctype_map [method (not ported)], on_update [pending], on_trash [pending], validate_fields_in_conditions [method (not ported)], validate_duplicate [method (not ported)], apply [method (not ported)], matches [method (not ported)]

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/document-naming · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=priority · `sort_order`=DESC · `states`=[] · `title_field`=document_type · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| prefix | VARCHAR(140) NOT NULL | Prefix {mandatory_depends_on=eval:doc.naming_by==="Numbered"} |
| counter | INT | Counters are tracked per resolved prefix in the Series doctype. This field is retained for reference only.; default 0 {no_copy=1; read_only=1} |
| prefix_digits | INT NOT NULL | Example: 00001; default 5 {mandatory_depends_on=eval:doc.naming_by==="Numbered"} |
| conditions | Table | Child rows → `document_naming_rule_condition` |
| priority | INT | Rules with higher priority number will be applied first. {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| naming_section | Section Break | Naming |
| section_break_3 | Section Break | Rule Conditions |
| column_break_xfqa | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_document_naming_rule_name (name)
- INDEX ix_document_naming_rule_document_type (name, document_type)

---

27.21 document_naming_settings

Description: Document Naming Settings — Configure various aspects of how document naming works like naming series, current counter.. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\document_naming_settings\document_naming_settings.py` (+ test file)
- class members (18): get_transactions_and_prefixes [method (not ported)], _get_transactions [method (not ported)], _get_prefixes [method (not ported)], _evaluate_and_clean_templates [method (not ported)], get_options_list [method (not ported)], update_series [method (not ported)], validate_set_series [method (not ported)], set_series_options_in_meta [method (not ported)], update_naming_series_property_setter [method (not ported)], check_duplicate [method (not ported)], validate_series_name [method (not ported)], get_options [method (not ported)], get_current [method (not ported)], update_amendment_rule [method (not ported)], update_series_start [method (not ported)], create_version_log_for_change [method (not ported)], preview_series [method (not ported)], _fetch_last_doc_if_available [method (not ported)]

Doc meta: `actions`=[] · `description`=Configure various aspects of how document naming works like naming series, current counter. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/document-naming-settings · `hide_toolbar`=1 · `icon`=fa fa-sort-by-order · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user_must_always_select | TINYINT(1) NOT NULL DEFAULT 0 | Check this if you want to force the user to select a series before saving. There will be no default if you check this.; default 0 {depends_on=transaction_type} |
| prefix | VARCHAR(140) | Prefix |
| current_value | INT | This is the number of the last created transaction with this prefix |
| naming_series_options | TEXT | Series List for this Transaction {depends_on=transaction_type} |
| try_naming_series | VARCHAR(140) | Get a preview of generated names with a series. {depends_on=transaction_type} |
| transaction_type | VARCHAR(140) | Select Transaction |
| series_preview | TEXT | Preview of generated names {read_only=1} |
| default_amend_naming | VARCHAR(140) NOT NULL | one of: Amend Counter, Default Naming; default Amend Counter |
| amend_naming_override | Table | Child rows → `amended_document_naming_settings` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| setup_series | Section Break | Setup Series for transactions |
| help_html | HTML | Help HTML |
| update | Button | Update |
| update_series | Section Break | Update Series Counter |
| update_series_start | Button | Update Series Number |
| column_break_9 | Column Break |  |
| naming_series_tab | Tab Break | Naming Series |
| amended_documents_section | Section Break | Amended Documents |
| update_amendment_naming | Button | Update Amendment Naming |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_document_naming_settings_name (name)

---

27.22 document_share_key

Description: Document Share Key — Core module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\document_share_key\document_share_key.py` (+ test file)
- class members (1): before_insert [pending]
- module functions (1): is_expired

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=hash · `editable_grid`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) | FK → doctype {read_only=1; search_index=1} |
| reference_docname | VARCHAR(140) | FK via reference_doctype {read_only=1; search_index=1} |
| key | VARCHAR(140) | Key {read_only=1} |
| expires_on | DATE | Expires On {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_document_share_key_name (name)
- INDEX ix_document_share_key_reference_doctype (name, reference_doctype)
- INDEX ix_document_share_key_reference_doctype_search (reference_doctype)
- INDEX ix_document_share_key_reference_docname_search (reference_docname)

---

27.23 domain

Description: Domain — Core module document. Served by the `core` microservice. Naming: field:domain. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\domain\domain.py` (+ test file)
- class members (8): setup_domain [method (not ported)], remove_domain [method (not ported)], remove_custom_field [method (not ported)], setup_roles [method (not ported)], setup_data [method (not ported)], get_domain_data [method (not ported)], setup_properties [method (not ported)], set_values [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:domain · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=domain · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=domain

Permissions (3 rows):

| Role | create | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Workspace Manager |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| domain | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_domain_name (name)
- UNIQUE INDEX uq_domain_domain (domain)

---

27.24 domain_settings

Description: Domain Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\domain_settings\domain_settings.py`
- class members (5): set_active_domains [method (not ported)], on_update [pending], restrict_roles_and_modules [method (not ported)], _get_active_domains [method (not ported)], _get_active_modules [method (not ported)]
- module functions (2): get_active_domains, get_active_modules

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/domain-settings · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| active_domains | Table | Child rows → `has_domain` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| active_domains_sb | Section Break | Active Domains |
| domains_html | HTML | Domains HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_domain_settings_name (name)

---

27.25 duckdb_sync

Description: DuckDB Sync — Core module document. Served by the `core` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2).

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\duckdb_sync\duckdb_sync.py` (+ test file)
- class members (7): before_save [pending], on_submit [pending], get_duckdb_conn [method (not ported)], sync_schema [method (not ported)], on_cancel [pending], on_trash [pending], clear_old_logs [method (not ported)]
- whitelisted server methods (2): is_data_sync_pending, start_data_sync
- module functions (6): sync_using_pyarrow, as_dsn_value, as_sql_literal, get_attach_query, sync_using_extension, sync_data_to_duckdb

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=doc_type

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| db_tables | Table | Child rows → `duckdb_sync_item` |
| doc_type | VARCHAR(140) NOT NULL | FK → doctype |
| amended_from | VARCHAR(140) | FK → duckdb_sync {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| filename | VARCHAR(140) | Filename {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_mylv | Column Break |  |
| section_break_ohzq | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_duckdb_sync_name (name)
- INDEX ix_duckdb_sync_doc_type (name, doc_type)
- INDEX ix_duckdb_sync_amended_from (name, amended_from)
- INDEX ix_duckdb_sync_amended_from_search (amended_from)

---

27.26 error_log

Description: Error Log — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\error_log\error_log.py` (+ test file)
- class members (3): validate [ported], onload [pending], clear_old_logs [method (not ported)]
- whitelisted server methods (3): clear_error_logs, get_queued_error_log_count, flush_error_logs
- module functions (1): get_fingerprint_stats

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=System · `icon`=triangle-alert · `in_create`=1 · `is_virtual`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=method

Permissions (1 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| seen | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| method | VARCHAR(140) | Title {read_only=1} |
| error | TEXT | Error {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1; read_only=1} |
| reference_name | VARCHAR(140) | Reference Name {in_standard_filter=1; read_only=1; search_index=1} |
| trace_id | VARCHAR(140) | Trace ID {read_only=1} |
| metadata | TEXT | Metadata {read_only=1} |
| fingerprint | VARCHAR(140) | Fingerprint {search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| fingerprint_stats | HTML | Fingerprint Stats |
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |
| section_break_ayos | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_error_log_name (name)
- INDEX ix_error_log_reference_doctype (name, reference_doctype)
- INDEX ix_error_log_reference_name_search (reference_name)
- INDEX ix_error_log_fingerprint_search (fingerprint)

---

27.27 file

Description: File — Core module document. Served by the `core` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\file\file.py` (+ test file)
- class members (63): resolve_controller [method (not ported)], __init__ [method (not ported)], is_remote_file [method (not ported)], autoname [ported], before_insert [pending], after_insert [pending], create_attachment_copy [method (not ported)], before_validate [pending], validate [ported], validate_attachment_change [method (not ported)], validate_attachment_references [method (not ported)], enforce_public_file_restrictions [method (not ported)], normalize_file_url [method (not ported)], get_site_url_prefix [method (not ported)], validate_private_file_access [method (not ported)], before_save [pending], validate_blob_reference [method (not ported)], revive_linked_blob [method (not ported)], validate_blob_access [method (not ported)], after_rename [pending], on_trash [pending], get_name_based_on_parent_folder [method (not ported)], get_successors [method (not ported)], update_attached_to_field [method (not ported)], fetch_attached_to_field [method (not ported)], validate_attachment_limit [method (not ported)], validate_remote_file [method (not ported)], set_folder_name [method (not ported)], set_file_type [method (not ported)], validate_file_extension [method (not ported)], check_content [method (not ported)], set_file_name [method (not ported)], make_thumbnail [method (not ported)], get_stored_image [method (not ported)], validate_empty_folder [method (not ported)], validate_protected_file [method (not ported)], validate_not_referenced_in_attach_field [method (not ported)], unzip [method (not ported)], get_content [method (not ported)], save_file [method (not ported)], check_max_file_size [method (not ported)], is_downloadable [method (not ported)], get_extension [method (not ported)], create_attachment_record [method (not ported)], add_comment_in_reference_doc [method (not ported)], set_is_private [method (not ported)], validate_file_url_matches_record [method (not ported)], optimize_file [method (not ported)], unique_url [method (not ported)], zip_files [method (not ported)], _ingest_new_content [method (not ported)], _read_content [method (not ported)], _open_stored_bytes [method (not ported)], _store_content [method (not ported)], _stash_original_content [method (not ported)], get_full_path [method (not ported)], exists_on_disk [method (not ported)], validate_file_path [method (not ported)], validate_file_url [method (not ported)], validate_file_on_disk [method (not ported)], handle_is_private_changed [method (not ported)], _delete_file_on_disk [method (not ported)], _storage_not_resolved [method (not ported)]
- module functions (9): _restore_resolved_file_class, on_doctype_update, has_permission, _without_unreadable_attachments, get_permission_query_conditions, _scoped_attachment_condition, _split_doctypes_by_owner_constraint, _split_doctypes_by_user_permissions, _get_user_permission_field_conditions

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `default_view`=File · `documentation`=https://docs.frappe.io/framework/user/en/desk/attachments · `force_re_route_to_default_view`=1 · `icon`=file · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=file_name · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | import | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 | 1 |  |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| file_name | VARCHAR(140) | File Name {in_global_search=1; oldfieldname=file_name; oldfieldtype=Data; read_only=1} |
| is_private | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.is_folder} |
| is_home_folder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {search_index=1} |
| is_attachments_folder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| file_size | INT | File Size {length=20; read_only=1} |
| file_url | TEXT | File URL {depends_on=eval:!doc.is_folder; read_only=1} |
| thumbnail_url | TEXT | Thumbnail URL {read_only=1} |
| folder | VARCHAR(140) | FK → file {length=255; read_only=1} |
| is_folder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| attached_to_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1; read_only=1} |
| attached_to_name | VARCHAR(140) | Attached To Name {read_only=1} |
| attached_to_field | VARCHAR(140) | Attached To Field {read_only=1} |
| old_parent | VARCHAR(140) | old_parent |
| content_hash | VARCHAR(140) | Content Hash {read_only=1} |
| blob | VARCHAR(140) | FK → file_blob {read_only=1; search_index=1} |
| uploaded_to_dropbox | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| uploaded_to_google_drive | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| file_type | VARCHAR(140) | File Type {in_standard_filter=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| preview | Section Break | Preview |
| preview_html | HTML | Preview HTML |
| section_break_5 | Section Break |  |
| column_break_5 | Column Break |  |
| section_break_8 | Section Break |  |
| column_break_10 | Column Break |  |
| column_break_7jmm | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_file_name (name)
- INDEX ix_file_is_home_folder_search (is_home_folder)
- INDEX ix_file_folder (name, folder)
- INDEX ix_file_attached_to_doctype (name, attached_to_doctype)
- INDEX ix_file_blob (name, blob)
- INDEX ix_file_blob_search (blob)

---

27.28 file_blob

Description: File Blob — Core module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\file_blob\file_blob.py` (+ test file)
- class members (1): is_on_disk [method (not ported)]

Doc meta: `actions`=[] · `autoname`=hash · `in_create`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | delete | export | read | report |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | VARCHAR(140) NOT NULL | Key {length=512; read_only=1; search_index=1} |
| checksum | VARCHAR(140) NOT NULL | Checksum (SHA-256) {read_only=1; search_index=1} |
| file_size | INT | File Size {length=20; read_only=1} |
| mime_type | VARCHAR(140) | MIME Type {read_only=1} |
| driver | VARCHAR(140) NOT NULL | Driver {in_standard_filter=1; read_only=1; search_index=1} |
| is_private | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| status | VARCHAR(140) | one of: Pending, Ready; default Pending {in_standard_filter=1; read_only=1} |
| is_on_disk | TINYINT(1) NOT NULL DEFAULT 0 | The blob's bytes are on this site's disk: a local file, or a cached copy.; default 0 {is_virtual=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_blob | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_file_blob_name (name)
- INDEX ix_file_blob_key_search (key)
- INDEX ix_file_blob_checksum_search (checksum)
- INDEX ix_file_blob_driver_search (driver)

---

27.29 installed_applications

Description: Installed Applications — Core module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\installed_applications\installed_applications.py` (+ test file)
- class members (3): update_versions [method (not ported)], get_app_wise_setup_details [method (not ported)], reload_doc_if_required [method (not ported)]
- whitelisted server methods (3): update_installed_apps_order, set_app_state, get_installed_app_order
- module functions (7): has_non_admin_user, has_company, _create_version_log_for_change, get_setup_wizard_completed_apps, get_setup_wizard_not_required_apps, get_apps_with_incomplete_dependencies, get_setup_wizard_pending_apps

Doc meta: `actions`=[] · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| installed_applications | Table | Child rows → `installed_application` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_installed_applications_name (name)

---

27.30 language

Description: Language — Core module document. Served by the `core` microservice. Naming: field:language_code. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\language\language.py` (+ test file)
- class members (4): validate [pending], before_rename [pending], on_update [pending], update_user_defaults [method (not ported)]
- module functions (2): validate_with_regex, sync_languages

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=field:language_code · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/user/en/python-api/language · `icon`=languages · `in_create`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `search_fields`=language_name · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=language_name · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | read | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |
| All |  |  | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| language_code | VARCHAR(140) NOT NULL | unique |
| language_name | VARCHAR(140) NOT NULL | Language Name {set_only_once=1} |
| flag | VARCHAR(140) | Flag |
| based_on | VARCHAR(140) | FK → language |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| date_format | VARCHAR(140) | one of: , yyyy-mm-dd, dd-mm-yyyy, dd/mm/yyyy, dd.mm.yyyy, mm/dd/yyyy, mm-dd-yyyy |
| time_format | VARCHAR(140) | one of: , HH:mm:ss, HH:mm |
| number_format | VARCHAR(140) | one of: , #,###.##, #.###,##, # ###.##, # ###,##, #'###.##, #, ###.##, #,##,###.##, #,###.###, #.###, #,### |
| first_day_of_the_week | VARCHAR(140) | one of: , Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_rtth | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_language_name (name)
- UNIQUE INDEX uq_language_language_code (language_code)
- INDEX ix_language_based_on (name, based_on)

---

27.31 log_settings

Description: Log Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\log_settings\log_settings.py` (+ test file)
- class members (7): clear_old_logs [method (not ported)], validate [pending], remove_unsupported_doctypes [method (not ported)], _deduplicate_entries [method (not ported)], add_default_logtypes [method (not ported)], clear_logs [method (not ported)], register_doctype [method (not ported)]
- whitelisted server methods (1): has_unseen_error_log
- module functions (4): _supports_log_clearing, run_log_clean_up, get_log_doctypes, clear_log_table

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| logs_to_clear | Table | Child rows → `logs_to_clear` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_log_settings_name (name)

---

27.32 mapreduce_job

Description: MapReduce Job — Core module document. Served by the `core` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: autoincrement.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\mapreduce_job\mapreduce_job.py` (+ test file)
- class members (5): before_insert [pending], on_submit [pending], on_trash [pending], on_cancel [pending], clear_old_logs [method (not ported)]
- whitelisted server methods (4): start_execution, force_retry, pause_execution, get_progress
- module functions (8): create_tasks, task_execution_flow, execute_callback, atomically_schedule_tasks, pause_tasks, _create_dummy_bg_task, _stub, publish_progress_to_bg_task

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=autoincrement · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Autoincrement · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=job_name

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amended_from | VARCHAR(140) | FK → mapreduce_job {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| map | VARCHAR(140) NOT NULL | Each element of data will be passed to this function {show_description_on_click=1} |
| reduce | VARCHAR(140) NOT NULL | Result from Map function will be passed to this function {show_description_on_click=1} |
| data | JSON NOT NULL | Data |
| result | JSON | Result {depends_on=eval: doc.result; no_copy=1; read_only=1} |
| document_type | VARCHAR(140) | FK → doctype {in_standard_filter=1; no_copy=1; read_only=1} |
| document_name | VARCHAR(140) | FK via document_type {in_standard_filter=1; no_copy=1; read_only=1} |
| callback | VARCHAR(140) | Executed only once all elements of data is processed.  {show_description_on_click=1} |
| callback_executed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| job_name | VARCHAR(140) NOT NULL | Job Name {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_ruuv | Section Break |  |
| column_break_gjhv | Column Break |  |
| section_break_vjfs | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_mapreduce_job_name (name)
- INDEX ix_mapreduce_job_amended_from (name, amended_from)
- INDEX ix_mapreduce_job_amended_from_search (amended_from)
- INDEX ix_mapreduce_job_document_type (name, document_type)

---

27.33 mapreduce_task

Description: MapReduce Task — Core module document. Served by the `core` microservice. Naming: autoincrement.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\mapreduce_task\mapreduce_task.py` (+ test file)
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=autoincrement · `grid_page_length`=50 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Autoincrement · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| master | VARCHAR(140) | FK → mapreduce_job {in_standard_filter=1; read_only=1} |
| status | VARCHAR(140) | one of: Queued, Running, Paused, Completed, Canceled {in_standard_filter=1; read_only=1} |
| map | VARCHAR(140) | Map {read_only=1} |
| reduce | VARCHAR(140) | Reduce {read_only=1} |
| map_partial | JSON | Partial result from map {read_only=1} |
| chunk | JSON | Chunk {in_standard_filter=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_psfv | Column Break |  |
| section_break_qxav | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_mapreduce_task_name (name)
- INDEX ix_mapreduce_task_master (name, master)

---

27.34 module_def

Description: Module Def — Core module document. Served by the `core` microservice. Naming: field:module_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\module_def\module_def.py` (+ test file)
- class members (9): validate [ported], validate_placement [method (not ported)], after_insert [pending], on_update [pending], create_modules_folder [method (not ported)], add_to_modules_txt [method (not ported)], on_trash [pending], delete_module_from_file [method (not ported)], before_rename [pending]
- whitelisted server methods (1): get_installed_apps
- module functions (1): clear_module_cache

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=field:module_name · `documentation`=https://docs.frappe.io/framework/user/en/basics/doctypes/modules · `icon`=fa fa-sitemap · `links`=[{"group":"DocType","link_doctype":"DocType","link_fieldname":"module"},{"group":"DocType","link_doctype":"Client Script","link_fieldname":"module"},{"group":"DocType","link_doctype":"Server Script","link_fieldname":"module"},{"group":"Website","link_doctype":"Web Page","link_fieldname":"module"},{"group":"Website","link_doctype":"Web Template","link_fieldname":"module"},{"group":"Website","link_doctype":"Website Theme","link_fieldname":"module"},{"group":"Website","link_doctype":"Web Form","link_fieldname":"module"},{"group":"Customization","link_doctype":"Workspace","link_fieldname":"module"},{"group":"Customization","link_doctype":"Custom Field","link_fieldname":"module"},{"group":"Customization","link_doctype":"Property Setter","link_fieldname":"module"},{"group":"Customization","link_doctype":"Print Format","link_fieldname":"module"},{"group":"Customization","link_doctype":"Notification","link_fieldname":"module"},{"group":"DocType","link_doctype":"Sidebar","link_fieldname":"module"}] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | print | read | report | select | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 |  |  | 1 | 1 | 1 |  | 1 |
| All |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| module_name | VARCHAR(140) NOT NULL | unique {oldfieldname=module_name; oldfieldtype=Data} |
| app_name | VARCHAR(140) | The app whose dock lists this module. A custom module may leave it empty and stand on its own. {in_standard_filter=1; mandatory_depends_on=eval:!doc.custom; search_index=1} |
| restrict_to_domain | VARCHAR(140) | FK → domain |
| custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| package | VARCHAR(140) | FK → package {depends_on=custom} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| connections_tab | Tab Break | Connections |
| details_tab | Tab Break | Details |
| column_break_giia | Column Break |  |
| section_break_dnma | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_module_def_name (name)
- UNIQUE INDEX uq_module_def_module_name (module_name)
- INDEX ix_module_def_app_name_search (app_name)
- INDEX ix_module_def_restrict_to_domain (name, restrict_to_domain)
- INDEX ix_module_def_package (name, package)

---

27.35 module_profile

Description: Module Profile — Core module document. Served by the `identity` microservice. Naming: field:module_profile_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\module_profile\module_profile.py` (+ test file)
- class members (4): onload [pending], get_permission_log_options [method (not ported)], on_update [pending], update_all_users [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:module_profile_name · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"User","link_fieldname":"module_profile"}] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| module_profile_name | VARCHAR(140) NOT NULL | unique |
| block_modules | Table | Child rows → `block_module` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| module_html | HTML | Module HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_module_profile_name (name)
- UNIQUE INDEX uq_module_profile_module_profile_name (module_profile_name)

---

27.36 navbar_settings

Description: Navbar Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\navbar_settings\navbar_settings.py` (+ test file)
- class members (1): validate [ported]
- module functions (4): get_app_logo, get_navbar_settings, sync_standard_items, sync_table

Doc meta: `actions`=[] · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| app_logo | VARCHAR(500) | Application Logo |
| settings_dropdown | Table | Child rows → `navbar_item` |
| help_dropdown | Table | Child rows → `navbar_item` |
| announcement_widget | TEXT | These announcements will appear inside an alert below the Navbar. {max_height=10em} |
| announcement_widget_color | VARCHAR(20) | Widget Color |
| dismissible_announcement_widget | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_2 | Section Break | Dropdowns |
| logo_section | Section Break | Application Logo |
| announcements_section | Section Break | Announcements |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_navbar_settings_name (name)

---

27.37 package

Description: Package — Core module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\package\package.py` (+ test file)
- class members (1): validate [pending]
- whitelisted server methods (1): get_license_text

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/user/en/guides/deployment/packages · `editable_grid`=1 · `icon`=boxes · `index_web_pages_for_search`=1 · `links`=[{"group":"Modules","link_doctype":"Module Def","link_fieldname":"package"},{"group":"Release","link_doctype":"Package Release","link_fieldname":"package"}] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| readme | TEXT | Readme |
| package_name | VARCHAR(140) NOT NULL | Package Name |
| license_type | VARCHAR(140) | one of: , MIT License, GNU General Public License, GNU Affero General Public License |
| license | TEXT | License |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_package_name (name)

---

27.38 package_import

Description: Package Import — Core module document. Served by the `core` microservice. Naming: format:Package Import at {creation}.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\package_import\package_import.py` (+ test file)
- class members (2): validate [pending], import_package [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=format:Package Import at {creation} · `documentation`=https://docs.frappe.io/framework/user/en/guides/deployment/packages · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| attach_package | VARCHAR(500) | Attach Package |
| activate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| log | TEXT | Log {read_only=1} |
| force | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_package_import_name (name)

---

27.39 package_release

Description: Package Release — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\package_release\package_release.py` (+ test file)
- class members (7): set_version [method (not ported)], autoname [pending], validate [pending], export_files [method (not ported)], export_modules [method (not ported)], export_package_files [method (not ported)], make_tarfile [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `documentation`=https://docs.frappe.io/framework/user/en/guides/deployment/packages · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By script · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| package | VARCHAR(140) NOT NULL | FK → package |
| major | INT | Major |
| minor | INT | Minor |
| patch | INT | Patch {no_copy=1} |
| path | TEXT | Path {read_only=1} |
| release_notes | TEXT | Release Notes |
| publish | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_7 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_package_release_name (name)
- INDEX ix_package_release_package (name, package)

---

27.40 page

Description: Page — Core module document. Served by the `core` microservice. Naming: field:page_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\page\page.py` (+ test file)
- class members (15): autoname [ported], validate [ported], validate_shell [method (not ported)], validate_island [method (not ported)], get_folder_path [method (not ported)], get_permission_log_options [method (not ported)], on_update [pending], write_island_boilerplate [method (not ported)], as_dict [method (not ported)], get_island_name [method (not ported)], clear_cache [method (not ported)], on_trash [pending], delete_folder_with_contents [method (not ported)], is_permitted [method (not ported)], load_assets [method (not ported)]
- module functions (2): delete_custom_role, as_js_string

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:page_name · `document_type`=System · `documentation`=https://docs.frappe.io/framework/user/en/api/page · `icon`=file · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager |  |  | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| system_page | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| page_name | VARCHAR(140) NOT NULL | unique {oldfieldname=page_name; oldfieldtype=Data} |
| title | VARCHAR(140) | Title {no_copy=1} |
| type | VARCHAR(140) | one of: , Frappe UI {in_standard_filter=1} |
| island | VARCHAR(140) | An island the app builds, by the name its build registers. Leave it empty and the island is built from this page's folder. {depends_on=eval:doc.type == 'Frappe UI'} |
| icon | VARCHAR(140) | icon |
| module | VARCHAR(140) NOT NULL | FK → module_def {in_standard_filter=1; oldfieldname=module; oldfieldtype=Select} |
| restrict_to_domain | VARCHAR(140) | FK → domain |
| standard | VARCHAR(140) NOT NULL | one of: Yes, No {oldfieldname=standard; oldfieldtype=Select; search_index=1} |
| roles | Table | Child rows → `has_role` {depends_on=eval:doc.standard == 'Yes'; oldfieldname=roles; oldfieldtype=Table} |
| shared_page | TINYINT(1) NOT NULL DEFAULT 0 | Opens in whichever sidebar is on screen instead of switching to its module's. For pages that act on a document from anywhere, such as Print.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| page_html | Section Break | Page HTML |
| column_break0 | Column Break |  |
| section_break0 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_page_name (name)
- UNIQUE INDEX uq_page_page_name (page_name)
- INDEX ix_page_module (name, module)
- INDEX ix_page_restrict_to_domain (name, restrict_to_domain)
- INDEX ix_page_standard_search (standard)

---

27.41 patch_log

Description: Patch Log — List of patches executed. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\patch_log\patch_log.py` (+ test file)
- module functions (1): before_migrate

Doc meta: `actions`=[] · `autoname`=hash · `description`=List of patches executed · `document_type`=System · `icon`=fa fa-cog · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=patch · `track_changes`=1

Permissions (2 rows):

| Role | email | print | read | report | export |
|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 |  |
| System Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| patch | TEXT | Patch {read_only=1} |
| skipped | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| traceback | TEXT | Traceback {depends_on=eval:doc.skipped == 1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_patch_log_name (name)

---

27.42 permission_inspector

Description: Permission Inspector — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: —.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\permission_inspector\permission_inspector.py` (+ test file)
- class members (10): onload [pending], debug [method (not ported)], has_access [method (not ported)], load_from_db [method (not ported)], db_insert [method (not ported)], db_update [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], delete [method (not ported)]
- whitelisted server methods (1): inspect

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | read | write |
|---|---|---|
| System Manager | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| docname | VARCHAR(140) | FK via ref_doctype |
| user | VARCHAR(140) NOT NULL | FK → user |
| output | TEXT | Output {read_only=1} |
| permission_type | VARCHAR(140) | one of: read, write, create, delete, submit, cancel, select, amend, print, email, report, import, export, share |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_mcqo | Column Break |  |
| column_break_xbrd | Column Break |  |
| section_break_hkjp | Section Break | Raw Log |
| column_break_nvaa | Column Break |  |
| result_section | Section Break |  |
| result | HTML | Result |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_permission_inspector_name (name)
- INDEX ix_permission_inspector_ref_doctype (name, ref_doctype)
- INDEX ix_permission_inspector_user (name, user)

---

27.43 permission_log

Description: Permission Log — Core module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\permission_log\permission_log.py` (+ test file)
- class members (2): changed_at [method (not ported)], filter_child_docs [method (not ported)]
- module functions (11): make_perm_log, insert_perm_log, get_timeline_content, describe_log, describe_row_changes, format_rows, format_value, format_timeline_text, get_changes, get_changes_diff, get_filtered_changes

Doc meta: `actions`=[] · `autoname`=hash · `default_view`=List · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=modified · `sort_order`=DESC · `states`=[{"color":"Yellow","title":"Updated"},{"color":"Red","title":"Removed"},{"color":"Green","title":"Added"},{"color":"Blue","title":"Reset"}] · `title_field`=changed_by

Permissions (1 rows):

| Role | read | report |
|---|---|---|
| System Manager | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| changed_by | VARCHAR(140) | FK → user {read_only=1} |
| changed_at | DATETIME(6) | Changed at {is_virtual=1; read_only=1} |
| changes | TEXT | changes |
| for_doctype | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1; read_only=1} |
| for_document | VARCHAR(140) NOT NULL | FK via for_doctype {in_standard_filter=1; read_only=1; search_index=1} |
| reference_type | VARCHAR(140) | FK → doctype {in_standard_filter=1; read_only=1} |
| reference | VARCHAR(140) | FK via reference_type {in_standard_filter=1; read_only=1} |
| status | VARCHAR(140) | one of: Updated, Removed, Added, Reset |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| changed_values | HTML | Changes |
| column_break_gvuy | Column Break |  |
| section_break_ttv7 | Section Break |  |
| column_break_acow | Column Break |  |
| section_break_mt9x | Section Break |  |
| section_break_6gd5 | Section Break | More Info |
| column_break_8nk0 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_permission_log_name (name)
- INDEX ix_permission_log_changed_by (name, changed_by)
- INDEX ix_permission_log_for_doctype (name, for_doctype)
- INDEX ix_permission_log_for_document_search (for_document)
- INDEX ix_permission_log_reference_type (name, reference_type)

---

27.44 permission_type

Description: Permission Type — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\permission_type\permission_type.py` (+ test file)
- class members (12): autoname [pending], before_insert [pending], validate [pending], can_write [method (not ported)], should_export [method (not ported)], get_folder_path [method (not ported)], on_update [pending], before_export [method (not ported)], create_custom_field [method (not ported)], on_trash [pending], delete_custom_field [method (not ported)], custom_field_exists [method (not ported)]
- module functions (1): get_doctype_ptype_map

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/framework/permission-types · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| perm_type | VARCHAR(140) NOT NULL | Permission Type |
| doc_type | VARCHAR(140) NOT NULL | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_permission_type_name (name)
- INDEX ix_permission_type_doc_type (name, doc_type)

---

27.45 prepared_report

Description: Prepared Report — Core module document. Served by the `core` microservice. Naming: hash. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\prepared_report\prepared_report.py` (+ test file)
- class members (7): queued_by [method (not ported)], queued_at [method (not ported)], clear_old_logs [method (not ported)], before_insert [pending], on_trash [pending], after_insert [pending], get_prepared_data [method (not ported)]
- whitelisted server methods (5): make_prepared_report, stop_prepared_report, get_reports_in_queued_state, delete_prepared_reports, enqueue_json_to_csv_conversion
- module functions (13): generate_report, notify_report_status, _save_error, update_job_id, process_filters_for_prepared_report, get_last_processed_prepared_report, expire_stalled_report, create_json_gz_file, download_attachment, get_permission_query_condition, has_permission, _enqueue_json_to_csv_conversion, convert_json_to_csv

Doc meta: `actions`=[] · `autoname`=hash · `documentation`=https://docs.frappe.io/erpnext/prepared-report · `editable_grid`=1 · `in_create`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Blue","title":"Queued"},{"color":"Red","title":"Error"},{"color":"Green","title":"Completed"},{"color":"Red","title":"Cancelled"}] · `title_field`=report_name

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Prepared Report User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| report_name | VARCHAR(140) NOT NULL | Report Name {read_only=1; search_index=1} |
| status | VARCHAR(140) | one of: Error, Queued, Completed, Started, Cancelled; default Queued {in_standard_filter=1; read_only=1; search_index=1} |
| report_end_time | DATETIME(6) | Finished At {read_only=1} |
| error_message | TEXT | Error Message {no_copy=1; print_hide=1; read_only=1} |
| filters | TEXT | Filters {read_only=1} |
| job_id | VARCHAR(140) | Job ID {no_copy=1; read_only=1} |
| queued_by | VARCHAR(140) | Queued By {is_virtual=1; read_only=1} |
| queued_at | DATETIME(6) | Queued At {is_virtual=1; read_only=1} |
| peak_memory_usage | INT | Peak Memory Usage {print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_7 | Section Break |  |
| filters_sb | Section Break | Filters |
| filter_values | HTML | Filter Values |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_prepared_report_name (name)
- INDEX ix_prepared_report_report_name_search (report_name)
- INDEX ix_prepared_report_status_search (status)

---

27.46 recorder

Description: Recorder — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\recorder\recorder.py` (+ test file)
- class members (9): load_from_db [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_filtered_requests [method (not ported)], get_stats [method (not ported)], delete [method (not ported)], db_insert [method (not ported)], db_update [method (not ported)], update_cardinality [method (not ported)]
- whitelisted server methods (2): add_indexes, optimize
- module functions (10): serialize_request, _add_index, _optimize, _optimize_query, _fetch_table_stats, _fetch_table_indexes, _fetch_postgres_table_indexes, _fetch_mariadb_table_indexes, _get_column_cardinality, get_doctype_name

Doc meta: `actions`=[] · `default_view`=List · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=monitor-cog · `in_create`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=duration · `sort_order`=DESC · `states`=[] · `title_field`=path

Permissions (1 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| path | VARCHAR(140) | Path {in_standard_filter=1} |
| cmd | VARCHAR(140) | CMD {depends_on=eval:doc.event_type=="HTTP Request"; in_standard_filter=1} |
| duration | DECIMAL(18,6) | Duration |
| time | DATETIME(6) | Time |
| number_of_queries | INT | Number of Queries |
| time_in_queries | DECIMAL(18,6) | Time in Queries |
| number_of_events | INT | Number of Events |
| request_headers | TEXT | Request Headers {depends_on=eval:doc.event_type=="HTTP Request"} |
| form_dict | TEXT | Form Dict {depends_on=eval:doc.event_type=="HTTP Request"} |
| method | VARCHAR(140) | one of: GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS {depends_on=eval:doc.event_type=="HTTP Request"; in_standard_filter=1} |
| sql_queries | Table | Child rows → `recorder_query` |
| event_type | VARCHAR(140) | Event Type |
| apps_involved | VARCHAR(140) | Apps Involved {read_only=1} |
| timeline | Table | Child rows → `recorder_event` {read_only=1} |
| profile | TEXT | cProfile Output {read_only=1} |
| suggested_indexes | Table | Child rows → `recorder_suggested_index` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_qo53 | Column Break |  |
| section_break_1skt | Section Break |  |
| section_break_sgro | Section Break |  |
| section_break_9jhm | Section Break |  |
| section_break_timeline | Section Break | Timeline |
| section_break_optn | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_recorder_name (name)

---

27.47 report

Description: Report — Core module document. Served by the `core` microservice. Naming: field:report_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\report\report.py` (+ test file)
- class members (40): validate [ported], validate_filter_rows [method (not ported)], validate_list_filter_types [method (not ported)], before_insert [pending], on_update [pending], before_export [method (not ported)], on_trash [pending], clear_cache [method (not ported)], update_report_cache [method (not ported)], delete_report_folder [method (not ported)], get_permission_log_options [method (not ported)], get_columns [method (not ported)], set_doctype_roles [method (not ported)], is_permitted [method (not ported)], update_report_json [method (not ported)], export_doc [method (not ported)], create_report_py [method (not ported)], execute_query_report [method (not ported)], execute_script_report [method (not ported)], get_module_method [method (not ported)], execute_module [method (not ported)], execute_script [method (not ported)], execute_snapshot_report [method (not ported)], get_data [method (not ported)], run_query_report [method (not ported)], run_standard_report [method (not ported)], _format [method (not ported)], get_standard_report_columns [method (not ported)], get_standard_report_filters [method (not ported)], get_standard_report_order_by [method (not ported)], build_standard_report_columns [method (not ported)], build_data_dict [method (not ported)], validate_standard_report [method (not ported)], validate_default_print_format [method (not ported)], validate_default_letter_head [method (not ported)], set_print_defaults [method (not ported)], toggle_disable [method (not ported)], get_validated_filters [method (not ported)], get_xlsx_styles_from_module [method (not ported)], get_formatter_from_module [method (not ported)]
- module functions (13): get_filter_default, get_link_user_default, get_validated_value, get_validated_number, get_validated_date, validate_link_value, has_link_permission, is_prepared_report_enabled, get_report_module_dotted_path, get_group_by_field, enable_prepared_report, get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `autoname`=field:report_name · `document_type`=System · `documentation`=https://docs.frappe.io/framework/user/en/desk/reports/script-report · `icon`=sheet · `link_display_mode`=Search · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Report Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  | 1 | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| report_name | VARCHAR(140) NOT NULL | unique |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1} |
| reference_report | VARCHAR(140) | Reference Report |
| is_standard | VARCHAR(140) NOT NULL | one of: No, Yes {in_standard_filter=1} |
| module | VARCHAR(140) | FK → module_def {fetch_from=ref_doctype.module; fetch_if_empty=1} |
| documentation_url | VARCHAR(140) | Documentation URL |
| description | TEXT | What the report shows and which questions it answers |
| add_total_row | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.report_type !== "Report Builder"} |
| report_type | VARCHAR(140) NOT NULL | one of: Report Builder, Query Report, Script Report, Custom Report |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| query | TEXT | Query {depends_on=eval:doc.report_type=="Query Report"} |
| javascript | TEXT | JavaScript Format: frappe.query_reports['REPORTNAME'] = {} {depends_on=eval:doc.report_type=="Script Report" && doc.is_standard==="No"} |
| json | TEXT | JSON {depends_on=eval:doc.report_type=="Report Builder" \|\| "Custom Report"; read_only=1} |
| roles | Table | Child rows → `has_role` |
| prepared_report | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| generate_csv | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.prepared_report == 1} |
| report_script | TEXT | Filters will be accessible via <code>filters</code>. <br><br>Send output as <code>result = [result]</code>, or for old style <code>data = [columns], [result]</code> {depends_on=eval:doc.report_type==="Script Report" && doc.is_standard==="No"} |
| filters | Table | Child rows → `report_filter` {depends_on=eval:!["Custom Report", "Report Builder"].includes(doc.report_type)} |
| columns | Table | Child rows → `report_column` {depends_on=eval:!["Custom Report", "Report Builder"].includes(doc.report_type)} |
| timeout | INT | Specify a custom timeout, default timeout is 1500 seconds {depends_on=prepared_report} |
| add_translate_data | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default_print_format | VARCHAR(140) | FK → print_format |
| site_print_defaults | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| default_letter_head | VARCHAR(140) | FK → letter_head {ignore_user_permissions=1} |
| disable_prepared_report_automation | TINYINT(1) NOT NULL DEFAULT 0 | If checked, <i>Prepared Report</i> will not be enabled automatically on slow runs.; default 0 {depends_on=eval:doc.report_type === "Script Report"} |
| doctype_to_sync | Table | Child rows → `doctype_to_sync` {depends_on=eval: doc.snapshot_report} |
| snapshot_report | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| validate_filters | TINYINT(1) NOT NULL DEFAULT 0 | Use only the filters in this table and check their values on the server before the report runs; default 0 {depends_on=eval:!["Custom Report", "Report Builder"].includes(doc.report_type)} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_6 | Section Break | Query / Script |
| permission_rules | Section Break |  |
| filters_section | Section Break | Filters |
| columns_section | Section Break | Columns |
| client_code_section | Section Break | Client Code |
| section_break_tljw | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_report_name (name)
- UNIQUE INDEX uq_report_report_name (report_name)
- INDEX ix_report_ref_doctype (name, ref_doctype)
- INDEX ix_report_module (name, module)
- INDEX ix_report_default_print_format (name, default_print_format)
- INDEX ix_report_default_letter_head (name, default_letter_head)

---

27.48 role

Description: Role — Core module document. Served by the `identity` microservice. Naming: field:role_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\role\role.py` (+ test file)
- class members (10): before_rename [pending], after_insert [pending], validate [ported], disable_role [method (not ported)], validate_homepage [method (not ported)], set_desk_properties [method (not ported)], remove_roles [method (not ported)], on_update [pending], update_user_type_on_change [method (not ported)], replicate_role [method (not ported)]
- module functions (4): get_info_based_on_role, get_user_info, get_users, role_query

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:role_name · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/role-and-role-profile · `icon`=shield-user · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role_name | VARCHAR(140) NOT NULL | unique {oldfieldname=role_name; oldfieldtype=Data} |
| home_page | VARCHAR(140) | Route: Example "/desk" |
| restrict_to_domain | VARCHAR(140) | FK → domain |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | If disabled, this role will be removed from all users.; default 0 |
| is_custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| desk_access | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| two_factor_auth | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| role_profiles_section | Section Break | Role Profiles |
| role_profiles_html | HTML | Role Profiles |
| users_tab | Tab Break | Users |
| users_html | HTML | Users |
| document_tab | Tab Break | Documents |
| document_permissions_html | HTML | Document Permissions |
| report_tab | Tab Break | Reports |
| report_roles_html | HTML | Reports |
| pages_tab | Tab Break | Pages |
| page_roles_html | HTML | Pages |
| workspace_tab | Tab Break | Workspaces |
| workspace_roles_html | HTML | Workspaces |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_role_name (name)
- UNIQUE INDEX uq_role_role_name (role_name)
- INDEX ix_role_restrict_to_domain (name, restrict_to_domain)

---

27.49 role_permission_for_page_and_report

Description: Role Permission for Page and Report — Core module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\role_permission_for_page_and_report\role_permission_for_page_and_report.py` (+ test file)
- class members (12): set_report_page_data [method (not ported)], set_custom_roles [method (not ported)], check_prepared_report_disabled [method (not ported)], get_standard_roles [method (not ported)], validate_target [method (not ported)], reset_roles [method (not ported)], update_report_page_data [method (not ported)], update_custom_roles [method (not ported)], update_disable_prepared_report [method (not ported)], get_args [method (not ported)], get_roles [method (not ported)], update_status [method (not ported)]

Doc meta: `actions`=[] · `allow_copy`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/role-permission-for-page-and-report · `editable_grid`=1 · `hide_toolbar`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| set_role_for | VARCHAR(140) NOT NULL | one of: , Page, Report |
| page | VARCHAR(140) | FK → page {depends_on=eval:doc.set_role_for == 'Page'} |
| report | VARCHAR(140) | FK → report {depends_on=eval:doc.set_role_for == 'Report'} |
| roles | Table | Child rows → `has_role` {read_only=1} |
| enable_prepared_report | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=report} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| roles_permission | Section Break | Allow Roles |
| roles_html | HTML | Roles Html |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_role_permission_for_page_and_report_name (name)
- INDEX ix_role_permission_for_page_and_report_page (name, page)
- INDEX ix_role_permission_for_page_and_report_report (name, report)

---

27.50 role_profile

Description: Role Profile — Core module document. Served by the `identity` microservice. Naming: role_profile. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\role_profile\role_profile.py` (+ test file)
- class members (4): autoname [ported], on_update [pending], update_all_users [method (not ported)], get_permission_log_options [method (not ported)]

Doc meta: `actions`=[] · `autoname`=role_profile · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/role-and-role-profile · `editable_grid`=1 · `grid_page_length`=50 · `links`=[{"link_doctype":"User","link_fieldname":"role_profile","table_fieldname":"role_profiles"}] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=role_profile · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role_profile | VARCHAR(140) NOT NULL | unique |
| roles | Table | Child rows → `has_role` {permlevel=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| roles_html | HTML | Roles HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_role_profile_name (name)
- UNIQUE INDEX uq_role_profile_role_profile (role_profile)

---

27.51 rq_job

Description: RQ Job — Core module document. Served by the `core` microservice. Naming: field:job_id.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\rq_job\rq_job.py` (+ test file)
- class members (12): wrapper [method (not ported)], load_from_db [method (not ported)], job [method (not ported)], get_list [method (not ported)], get_matching_job_ids [method (not ported)], delete [method (not ported)], stop_job [method (not ported)], cancel [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], db_insert [method (not ported)], db_update [method (not ported)]
- whitelisted server methods (3): remove_failed_jobs, stop_job, get_custom_queues
- module functions (11): check_permissions, serialize_job, for_current_site, filter_current_site_jobs, _eval_filters, has_filter_value, get_job_name, get_job_status, filter_job_ids_by_field, fetch_job_ids, get_all_queued_jobs

Doc meta: `actions`=[] · `allow_copy`=1 · `autoname`=field:job_id · `editable_grid`=1 · `hide_toolbar`=1 · `in_create`=1 · `is_virtual`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Yellow","title":"queued"},{"color":"Blue","title":"started"},{"color":"Red","title":"failed"},{"color":"Green","title":"finished"},{"color":"Orange","title":"cancelled"}] · `title_field`=job_name

Permissions (2 rows):

| Role | email | export | print | read | report | share | delete |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| queue | VARCHAR(140) | one of: default, short, long {in_standard_filter=1} |
| status | VARCHAR(140) | one of: queued, started, finished, failed, deferred, scheduled, canceled {in_standard_filter=1} |
| job_id | VARCHAR(140) | unique |
| exc_info | TEXT | Exception |
| job_name | VARCHAR(140) | Job Name |
| arguments | TEXT | Arguments |
| timeout | INT | Timeout |
| time_taken | INT | Time Taken |
| started_at | DATETIME(6) | Started At |
| ended_at | DATETIME(6) | Ended At |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| job_info_section | Section Break | Job Info |
| job_status_section | Section Break | Job Status |
| column_break_5 | Column Break |  |
| column_break_11 | Column Break |  |
| exception_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_rq_job_name (name)
- UNIQUE INDEX uq_rq_job_job_id (job_id)

---

27.52 rq_worker

Description: RQ Worker — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\rq_worker\rq_worker.py` (+ test file)
- class members (7): load_from_db [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], db_insert [method (not ported)], db_update [method (not ported)], delete [method (not ported)]
- module functions (2): serialize_worker, compute_utilization

Doc meta: `actions`=[] · `allow_copy`=1 · `editable_grid`=1 · `hide_toolbar`=1 · `in_create`=1 · `is_virtual`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Blue","title":"idle"},{"color":"Yellow","title":"busy"}] · `title_field`=pid

Permissions (1 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| worker_name | VARCHAR(140) | unique |
| status | VARCHAR(140) | Status |
| current_job_id | VARCHAR(140) | FK → rq_job |
| pid | VARCHAR(140) | PID |
| last_heartbeat | DATETIME(6) | Last Heartbeat |
| birth_date | DATETIME(6) | Start Time |
| successful_job_count | INT | Successful Job Count |
| failed_job_count | INT | Failed Job Count |
| total_working_time | INT | Total Working Time |
| queue | VARCHAR(140) | Queue(s) |
| queue_type | VARCHAR(140) | one of: default, long, short |
| utilization_percent | DECIMAL(18,6) | Utilization % |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| worker_information_section | Section Break | Worker Information |
| statistics_section | Section Break | Statistics |
| column_break_4 | Column Break |  |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_rq_worker_name (name)
- UNIQUE INDEX uq_rq_worker_worker_name (worker_name)
- INDEX ix_rq_worker_current_job_id (name, current_job_id)

---

27.53 scheduled_job_log

Description: Scheduled Job Log — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\scheduled_job_log\scheduled_job_log.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=scheduled_job_type

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) NOT NULL | one of: Scheduled, Complete, Failed {in_standard_filter=1; read_only=1} |
| details | TEXT | Details {read_only=1} |
| scheduled_job_type | VARCHAR(140) NOT NULL | FK → scheduled_job_type {in_standard_filter=1; read_only=1} |
| debug_log | TEXT | Debug Log {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_scheduled_job_log_name (name)
- INDEX ix_scheduled_job_log_scheduled_job_type (name, scheduled_job_type)

---

27.54 scheduled_job_type

Description: Scheduled Job Type — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\scheduled_job_type\scheduled_job_type.py` (+ test file)
- class members (14): validate [ported], is_app_disabled [method (not ported)], enqueue [method (not ported)], is_event_due [method (not ported)], is_job_in_queue [method (not ported)], rq_job_id [method (not ported)], next_execution [method (not ported)], get_next_execution [method (not ported)], execute [method (not ported)], log_status [method (not ported)], update_scheduler_log [method (not ported)], get_queue_name [method (not ported)], on_trash [pending], event_exists [method (not ported)]
- whitelisted server methods (2): execute_event, skip_next_execution
- module functions (12): run_scheduled_job, sync_jobs, _collect_scheduler_events, get_scheduler_events, insert_events, insert_cron_jobs, insert_event_jobs, insert_single_event, clear_events, get_disabled_app_job_methods, get_permission_query_conditions, on_doctype_update

Doc meta: `actions`=[{"action":"frappe.core.doctype.scheduled_job_type.scheduled_job_type.execute_event","action_type":"Server Action","group":"Actions","label":"Execute"},{"action":"frappe.core.doctype.scheduled_job_type.scheduled_job_type.skip_next_execution","action_type":"Server Action","group":"Actions","label":"Skip Next Execution"}] · `editable_grid`=1 · `in_create`=1 · `links`=[{"link_doctype":"Scheduled Job Log","link_fieldname":"scheduled_job_type"}] · `quick_entry`=1 · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=method · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| method | VARCHAR(140) NOT NULL | Method {read_only=1; search_index=1} |
| stopped | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| create_log | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(["All", "Cron"].includes(doc.frequency) \|\| doc.server_script)} |
| last_execution | DATETIME(6) | Last Execution {read_only=1} |
| cron_format | VARCHAR(140) | <pre>*  *  *  *  * ┬  ┬  ┬  ┬  ┬ │  │  │  │  │ │  │  │  │  └ day of week (0 - 6) (0 is Sunday) │  │  │  └───── month (1 - 12) │  │  └────────── day of month (1 - 31) │  └─────────────── hour (0 - 23) └──────────────────── minute (0 - 59)  ---  * - Any value / - Step values </pre>  {allow_in_quick_entry=1; depends_on=eval:doc.frequency==='Cron'; not_nullable=1; read_only=1} |
| queue | VARCHAR(140) | one of: , default, short, long; If unset, cron jobs run on the default queue. {depends_on=eval:doc.frequency==='Cron'; read_only_depends_on=eval:doc.server_script} |
| frequency | VARCHAR(140) NOT NULL | one of: All, Hourly, Hourly Long, Hourly Maintenance, Daily, Daily Long, Daily Maintenance, Weekly, Weekly Long, Monthly, Monthly Long, Cron, Yearly, Annual {in_standard_filter=1; read_only=1} |
| server_script | VARCHAR(140) | FK → server_script {read_only=1; search_index=1} |
| next_execution | DATETIME(6) | Next Execution {is_virtual=1; read_only=1} |
| scheduler_event | VARCHAR(140) | FK → scheduler_event {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| status_section | Section Break | Status |
| column_break_9 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_scheduled_job_type_name (name)
- INDEX ix_scheduled_job_type_method_search (method)
- INDEX ix_scheduled_job_type_server_script (name, server_script)
- INDEX ix_scheduled_job_type_server_script_search (server_script)
- INDEX ix_scheduled_job_type_scheduler_event (name, scheduler_event)

---

27.55 scheduler_event

Description: Scheduler Event — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\scheduler_event\scheduler_event.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| scheduled_against | VARCHAR(140) NOT NULL | FK → doctype |
| method | VARCHAR(140) | Method |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_scheduler_event_name (name)
- INDEX ix_scheduler_event_scheduled_against (name, scheduled_against)

---

27.56 security_settings

Description: Security Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\security_settings\security_settings.py` (+ test file)
- class members (10): security_txt [method (not ported)], public_policy_section [method (not ported)], public_contacts_section [method (not ported)], public_languages_section [method (not ported)], public_expires_section [method (not ported)], with_protocol [method (not ported)], validate [ported], validate_public_policy [method (not ported)], validate_public_contacts [method (not ported)], validate_expires [method (not ported)]

Doc meta: `actions`=[] · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| public_expires | DATETIME(6) | Date after which this security.txt should be considered stale. Expires timestamp is converted to UTC. |
| public_contacts | Table | Child rows → `security_settings_contact` |
| public_languages | Table MultiSelect | Child rows → `security_settings_language` |
| public_policy | VARCHAR(140) | Guidelines and policies on vulnerability reporting. Defaults to `https://frappe.io/security` |
| security_txt | TEXT | Preview {is_virtual=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| securitytxt_section | Section Break | Security.txt |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_security_settings_name (name)

---

27.57 server_script

Description: Server Script — Core module document. Served by the `core` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\server_script\server_script.py` (+ test file)
- class members (18): validate [ported], on_update [pending], clear_cache [method (not ported)], on_trash [pending], get_code_fields [method (not ported)], validate_variables [method (not ported)], validate_guest_rate_limit [method (not ported)], scheduled_jobs [method (not ported)], sync_scheduled_job_type [method (not ported)], check_if_compilable_in_restricted_context [method (not ported)], execute_method [method (not ported)], execute_doc [method (not ported)], execute_scheduled_method [method (not ported)], get_permission_query_conditions [method (not ported)], execute_workflow_task [method (not ported)], run_script [method (not ported)], __init__ [method (not ported)], __getattr__ [method (not ported)]
- whitelisted server methods (1): enabled
- module functions (2): get_autocompletion_items, execute_api_server_script

Doc meta: `actions`=[] · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/user/en/desk/scripting/server-script · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"Scheduled Job Type","link_fieldname":"server_script"}] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Script Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| script_type | VARCHAR(140) NOT NULL | one of: DocType Event, Scheduler Event, Permission Query, API, Workflow Task {in_standard_filter=1} |
| script | TEXT NOT NULL | Script |
| reference_doctype | VARCHAR(140) | FK → doctype {depends_on=eval:['DocType Event', 'Permission Query'].includes(doc.script_type); in_standard_filter=1; search_index=1} |
| doctype_event | VARCHAR(140) | one of: Before Insert, Before Validate, Before Save, After Insert, After Save, Before Rename, After Rename, Before Submit, After Submit, Before Cancel, After Cancel, Before Discard, After Discard, Before Delete, After Delete, Before Save (Submitted Document), After Save (Submitted Document), Before Print, After Communication Relink, On Payment Authorization, On Payment Paid, On Payment Failed, On Payment Charge Processed, On Payment Mandate Charge Processed, On Payment Mandate Acquisition Processed {depends_on=eval:doc.script_type==='DocType Event'} |
| api_method | VARCHAR(140) | API Method {depends_on=eval:doc.script_type==='API'} |
| allow_guest | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.script_type==='API'} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| event_frequency | VARCHAR(140) | one of: All, Hourly, Daily, Weekly, Monthly, Yearly, Hourly Long, Daily Long, Weekly Long, Monthly Long, Cron {depends_on=eval:doc.script_type == "Scheduler Event"; mandatory_depends_on=eval:doc.script_type == "Scheduler Event"} |
| module | VARCHAR(140) | FK → module_def {search_index=1} |
| enable_rate_limit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| rate_limit_count | INT | default 5 {depends_on=enable_rate_limit} |
| rate_limit_seconds | INT | default 86400 {depends_on=enable_rate_limit} |
| cron_format | VARCHAR(140) | <pre>*  *  *  *  * ┬  ┬  ┬  ┬  ┬ │  │  │  │  │ │  │  │  │  └ day of week (0 - 6) (0 is Sunday) │  │  │  └───── month (1 - 12) │  │  └────────── day of month (1 - 31) │  └─────────────── hour (0 - 23) └──────────────────── minute (0 - 59)  ---  * - Any value / - Step values </pre>  {depends_on=eval:doc.script_type === "Scheduler Event" && doc.event_frequency === 'Cron'} |
| queue | VARCHAR(140) | one of: , default, short, long; If unset, cron jobs run on the default queue. {depends_on=eval:doc.script_type === "Scheduler Event" && doc.event_frequency === 'Cron'} |
| variables | Table | Child rows → `server_script_variable` |
| allow_website_user | TINYINT(1) NOT NULL DEFAULT 0 | Allow Website Users (portal users) to call this API. Implied by Allow Guest.; default 0 {depends_on=eval:doc.script_type==='API' && !doc.allow_guest} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_8 | Section Break |  |
| help_section | Section Break | Help |
| help_html | HTML |  |
| rate_limiting_section | Section Break | Rate Limiting |
| variables_section | Section Break | Environment Variables |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_server_script_name (name)
- INDEX ix_server_script_reference_doctype (name, reference_doctype)
- INDEX ix_server_script_reference_doctype_search (reference_doctype)
- INDEX ix_server_script_module (name, module)
- INDEX ix_server_script_module_search (module)

---

27.58 session_default_settings

Description: Session Default Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\session_default_settings\session_default_settings.py` (+ test file)
- whitelisted server methods (2): get_session_default_values, set_session_default_values
- module functions (1): clear_session_defaults

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/session-defaults · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| session_defaults | Table | Child rows → `session_default` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_session_default_settings_name (name)

---

27.59 sms_log

Description: SMS Log — Core module document. Served by the `core` microservice. Naming: SYS-SMS-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\sms_log\sms_log.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=SYS-SMS-.##### · `icon`=fa fa-mobile-phone · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | email | print | read | report |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sender_name | VARCHAR(140) | Sender Name {read_only=1} |
| sent_on | DATE | Sent On {read_only=1} |
| message | TEXT | Message {read_only=1} |
| no_of_requested_sms | INT | No of Requested SMS {read_only=1} |
| requested_numbers | TEXT | Requested Numbers {read_only=1} |
| no_of_sent_sms | INT | No of Sent SMS {read_only=1} |
| sent_to | TEXT | Sent To {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break0 | Column Break |  |
| sec_break1 | Section Break | Simple |
| column_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sms_log_name (name)

---

27.60 sms_settings

Description: SMS Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\sms_settings\sms_settings.py` (+ test file)
- whitelisted server methods (2): get_contact_number, send_sms
- module functions (7): validate_receiver_nos, check_sms_permission, _send_sms, send_via_gateway, get_headers, send_request, create_sms_log

Doc meta: `actions`=[] · `allow_copy`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sms-setting · `icon`=fa fa-cog · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sms_gateway_url | TEXT NOT NULL | Eg. smsgateway.com/api/send_sms.cgi |
| message_parameter | VARCHAR(140) NOT NULL | Enter url parameter for message |
| receiver_parameter | VARCHAR(140) NOT NULL | Enter url parameter for receiver nos |
| parameters | Table | Child rows → `sms_parameter` |
| use_post | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allowed_roles | Table | Child rows → `has_role` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| static_parameters_section | Column Break |  |
| allowed_roles_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sms_settings_name (name)

---

27.61 submission_queue

Description: Submission Queue — Core module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\submission_queue\submission_queue.py` (+ test file)
- class members (12): created_at [method (not ported)], enqueued_by [method (not ported)], queued_doc [method (not ported)], clear_old_logs [method (not ported)], insert [method (not ported)], lock [method (not ported)], unlock [method (not ported)], update_job_id [method (not ported)], after_insert [pending], background_submission [method (not ported)], notify [method (not ported)], unlock_doc [method (not ported)]
- whitelisted server methods (1): get_latest_submissions
- module functions (2): queue_submission, format_tb

Doc meta: `actions`=[] · `autoname`=hash · `beta`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Blue","title":"Queued"},{"color":"Red","title":"Failed"},{"color":"Green","title":"Finished"}]

Permissions (2 rows):

| Role | email | export | print | read | report | share | if_owner |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| job_id | VARCHAR(140) | FK → rq_job {read_only=1} |
| ref_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| ref_docname | VARCHAR(140) | FK via ref_doctype {read_only=1; search_index=1} |
| status | VARCHAR(140) | one of: Queued, Finished, Failed {read_only=1} |
| enqueued_by | VARCHAR(140) | Enqueued By {is_virtual=1; read_only=1} |
| ended_at | DATETIME(6) | Ended At {read_only=1} |
| created_at | DATETIME(6) | Created At {is_virtual=1; read_only=1} |
| exception | TEXT | Exception {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| section_break_8 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_submission_queue_name (name)
- INDEX ix_submission_queue_job_id (name, job_id)
- INDEX ix_submission_queue_ref_doctype (name, ref_doctype)
- INDEX ix_submission_queue_ref_docname_search (ref_docname)

---

27.62 success_action

Description: Success Action — Core module document. Served by the `core` microservice. Naming: field:ref_doctype. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\success_action\success_action.py`

Doc meta: `actions`=[] · `autoname`=field:ref_doctype · `editable_grid`=1 · `hide_toolbar`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype; unique |
| first_success_message | VARCHAR(140) NOT NULL | default Congratulations on first creations |
| message | VARCHAR(140) NOT NULL | default Successfully created |
| next_actions | VARCHAR(140) | next_actions |
| action_timeout | INT | default 7 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| next_actions_html | HTML | Next Actions HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_success_action_name (name)
- INDEX ix_success_action_ref_doctype (name, ref_doctype)
- UNIQUE INDEX uq_success_action_ref_doctype (ref_doctype)

---

27.63 system_settings

Description: System Settings — Core module document. Served by the `core` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\system_settings\system_settings.py` (+ test file)
- class members (10): validate [ported], validate_otp_sms_template [method (not ported)], validate_max_accounts_per_browser [method (not ported)], validate_user_pass_login [method (not ported)], validate_backup_limit [method (not ported)], validate_file_extensions [method (not ported)], on_update [pending], set_defaults [method (not ported)], validate_snapshot_reports [method (not ported)], validate_submission_queue_timeout [method (not ported)]
- whitelisted server methods (1): load
- module functions (7): update_last_reset_password_date, get_system_settings, clear_system_settings_cache, sync_system_settings, disable_duckdb_cron_job, enable_duckdb_cron_job, snapshot_report_scheduler

Doc meta: `actions`=[] · `document_type`=System · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/system-settings · `icon`=fa fa-cog · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| country | VARCHAR(140) | FK → country |
| language | VARCHAR(140) NOT NULL | FK → language |
| time_zone | VARCHAR(140) NOT NULL | Time Zone {read_only=1} |
| setup_complete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| date_format | VARCHAR(140) NOT NULL | one of: yyyy-mm-dd, dd-mm-yyyy, dd/mm/yyyy, dd.mm.yyyy, mm/dd/yyyy, mm-dd-yyyy |
| time_format | VARCHAR(140) NOT NULL | one of: HH:mm:ss, HH:mm; default HH:mm:ss |
| number_format | VARCHAR(140) NOT NULL | one of: #,###.##, #.###,##, # ###.##, # ###,##, #'###.##, #, ###.##, #,##,###.##, #,###.###, #.###, #,### |
| float_precision | VARCHAR(140) | one of: , 2, 3, 4, 5, 6, 7, 8, 9 |
| currency_precision | VARCHAR(140) | one of: , 0, 1, 2, 3, 4, 5, 6, 7, 8, 9; If not set, the currency precision will depend on number format |
| backup_limit | INT | Older backups will be automatically deleted; default 3 |
| enable_scheduler | TINYINT(1) NOT NULL DEFAULT 0 | Run scheduled jobs only if checked; default 0 |
| submission_queue_timeout | INT | Maximum time in seconds that a document queued for submission or cancellation can run in the background. Cannot be more than 3600 seconds (1 hour).; default 600 {non_negative=1; show_description_on_click=1} |
| apply_strict_user_permissions | TINYINT(1) NOT NULL DEFAULT 0 | If Apply Strict User Permission is checked and User Permission is defined for a DocType for a User, then all the documents where value of the link is blank, will not be shown to that User; default 0 |
| session_expiry | VARCHAR(140) | Example: Setting this to 24:00 will log out a user if they are not active for 24:00 hours.; default 170:00 |
| deny_multiple_sessions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_login_using_mobile_number | TINYINT(1) NOT NULL DEFAULT 0 | User can login using Email id or Mobile number; default 0 |
| allow_login_using_user_name | TINYINT(1) NOT NULL DEFAULT 0 | User can login using Email id or User Name; default 0 |
| allow_error_traceback | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| force_user_to_reset_password | INT | In Days |
| enable_password_policy | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the password strength will be enforced based on the Minimum Password Score value. A value of 1 being very weak and 4 being very strong.; default 1 |
| minimum_password_score | VARCHAR(140) | one of: 1, 2, 3, 4; 0 - too guessable: risky password. <br> 1 - very guessable: protection from throttled online attacks.  <br> 2 - somewhat guessable: protection from unthrottled online attacks. <br> 3 - safely unguessable: moderate protection from offline slow-hash scenario. <br> 4 - very unguessable: strong protection from offline slow-hash scenario.; default 2 {depends_on=eval:doc.enable_password_policy==1} |
| allow_consecutive_login_attempts | INT | default 10 |
| allow_login_after_fail | INT | In seconds; default 60 |
| enable_two_factor_auth | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| bypass_2fa_for_retricted_ip_users | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, users who login from Restricted IP Address, won't be prompted for Two Factor Auth; default 0 {depends_on=enable_two_factor_auth} |
| bypass_restrict_ip_check_if_2fa_enabled | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, all users can login from any IP Address using Two Factor Auth. This can also be set only for specific user(s) in User Page; default 0 {depends_on=enable_two_factor_auth} |
| two_factor_method | VARCHAR(140) | one of: OTP App, SMS, Email; Choose authentication method to be used by all users; default OTP App {depends_on=enable_two_factor_auth} |
| otp_issuer_name | VARCHAR(140) | default Frappe Framework {depends_on=enable_two_factor_auth} |
| email_footer_address | TEXT | Your organization name and address for the email footer. |
| disable_standard_email_footer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| hide_footer_in_auto_email_reports | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_guests_to_upload_files | TINYINT(1) NOT NULL DEFAULT 0 | When enabled this will allow guests to upload files to your application, You can enable this if you wish to collect files from user without having them to log in, for example in job applications web form.; default 0 |
| dormant_days | INT | Will run scheduled jobs only once a day for inactive sites. Set it to 0 to avoid automatically disabling the scheduler.; default 4 |
| password_reset_limit | INT | Hourly rate limit for generating password reset links; default 3 |
| logout_on_password_reset | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| enable_onboarding | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| attach_view_link | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| app_name | VARCHAR(140) | The application name will be used in the Login page.; default Frappe |
| strip_exif_metadata_from_uploaded_images | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| encrypt_backup | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| disable_system_update_notification | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| first_day_of_the_week | VARCHAR(140) | one of: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday; default Sunday |
| document_share_key_expiry | INT | Number of days after which the document Web View link shared on email will be expired; default 30 |
| max_auto_email_report_per_user | INT | default 20 |
| disable_change_log_notification | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| reset_password_link_expiry_duration | INT | default 1200 {non_negative=1} |
| email_retry_limit | INT | default 3 |
| disable_user_pass_login | TINYINT(1) NOT NULL DEFAULT 0 | Make sure to configure a Social Login Key before disabling to prevent lockout; default 0 |
| login_with_email_link | TINYINT(1) NOT NULL DEFAULT 0 | Allow users to log in without a password, using a login link sent to their email; default 1 |
| login_with_email_link_expiry | INT | default 10 {depends_on=login_with_email_link} |
| rounding_method | VARCHAR(140) | one of: Banker's Rounding (legacy), Banker's Rounding, Commercial Rounding; default Banker's Rounding (legacy) |
| disable_document_sharing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| enable_telemetry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| welcome_email_template | VARCHAR(140) | FK → email_template |
| reset_password_template | VARCHAR(140) | FK → email_template |
| force_web_capture_mode_for_uploads | TINYINT(1) NOT NULL DEFAULT 0 | When uploading files, force the use of the web-based image capture. If this is unchecked, the default behavior is to use the mobile native camera when use from a mobile is detected.; default 0 |
| max_file_size | INT | Max File Size (MB) {non_negative=1} |
| allowed_file_extensions | TEXT | Provide a list of allowed file extensions for file uploads. Each line should contain one allowed file type. If unset, all file extensions are allowed. Example: <br>CSV<br>JPG<br>PNG |
| link_field_results_limit | INT | default 10 {non_negative=1} |
| store_attached_pdf_document | TINYINT(1) NOT NULL DEFAULT 0 | When sending document using email, store the PDF on Communication. Warning: This can increase your storage usage.; default 1 |
| default_app | VARCHAR(140) | Redirect to the selected app after login |
| rate_limit_email_link_login | INT | You can set a high value here if multiple users will be logging in from the same network. {depends_on=login_with_email_link} |
| use_number_format_from_currency | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| currency | VARCHAR(140) | FK → currency; Default display currency |
| hide_empty_read_only_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| max_report_rows | INT | This value specifies the max number of rows that can be rendered in report view.; default 100000 |
| show_absolute_datetime_in_timeline | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| log_api_requests | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| delete_background_exported_reports_after | INT | Defines how long exported reports sent via email are kept in the system. Older files will be automatically deleted.; default 48 {non_negative=1} |
| max_signups_allowed_per_hour | INT | default 300 {non_negative=1} |
| show_external_link_warning | VARCHAR(140) | one of: Never, Ask, Always; default Never |
| otp_sms_template | TEXT | OTP placeholder should be defined as <code>{{ otp }}</code>  {depends_on=eval:doc.enable_two_factor_auth==1 && doc.two_factor_method=="SMS"} |
| disable_product_suggestion | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| only_allow_system_managers_to_upload_public_files | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, only System Managers can upload public files. Other users can't see the checkbox <i>Is Private</i> in the upload dialog.; default 0 |
| allow_clearing_link_fields | TINYINT(1) NOT NULL DEFAULT 0 | Adds a clear (×) button to Link fields, and to Autocomplete fields when Combobox fields are on. Link fields in Select mode always have it.; default 0 |
| enable_combobox_link_field | TINYINT(1) NOT NULL DEFAULT 0 | Use the new Combobox for Link, Autocomplete and MultiSelect fields.; default 0 |
| allowed_doctypes_for_guest_uploads | TEXT | Provide a list of allowed Doctypes for file uploads. Each line should contain one allowed Doctype. If unset, uploads to all doctypes are allowed. Example: <br>User<br>Item<br>Quotation {depends_on=eval:doc.allow_guests_to_upload_files == 1} |
| frequency | VARCHAR(140) | one of: Daily, Weekly; default Weekly {depends_on=eval: doc.enable_snapshot_reports} |
| sync_timeout | INT | Sync Timeout (Seconds) {depends_on=eval: doc.enable_snapshot_reports} |
| enable_snapshot_reports | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/framework/user/en/desk/reports/script-report#snapshot-reports} |
| sync_in_batch | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.enable_snapshot_reports} |
| max_zip_extract_size | INT | Maximum total size a ZIP archive is allowed to expand to when extracted. {non_negative=1} |
| use_classic_charts | TINYINT(1) NOT NULL DEFAULT 0 | Draw charts the way earlier versions did. Sites updated from an earlier version start with this on.; default 0 |
| enable_mcp | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| server_name | VARCHAR(140) | Name shown to AI clients. Defaults to the site's host name. |
| agent_instructions | TEXT | Tell AI agents what this site is for and how your team uses it. Agents receive this text when they connect. |
| additional_mcp_roles | Table MultiSelect | Child rows → `mcp_access_role` |
| disallow_email_change | TINYINT(1) NOT NULL DEFAULT 0 | System Managers can still change any user's email.; default 0 |
| allow_multiple_accounts | TINYINT(1) NOT NULL DEFAULT 0 | Users can add accounts from the user menu and switch between them without signing in again.; default 0 |
| max_accounts_per_browser | INT | default 5 {depends_on=allow_multiple_accounts; non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (43) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| localization | Section Break |  |
| column_break_3 | Column Break |  |
| date_and_number_format | Section Break | Date and Number Format |
| column_break_7 | Column Break |  |
| sec_backup_limit | Section Break |  |
| background_workers | Section Break | Background Workers |
| permissions | Section Break | Permissions |
| security | Section Break |  |
| password_settings | Section Break | Password |
| column_break_31 | Column Break |  |
| brute_force_security | Section Break | Brute Force Security |
| column_break_34 | Column Break |  |
| two_factor_authentication | Section Break | Two Factor Authentication |
| email | Section Break |  |
| column_break_18 | Column Break |  |
| column_break_21 | Column Break |  |
| prepared_report_section | Section Break | Reports |
| system_updates_section | Section Break |  |
| telemetry_section | Section Break | Telemetry |
| files_section | Section Break |  |
| column_break_uqma | Column Break |  |
| security_tab | Tab Break | Login |
| email_tab | Tab Break | Email |
| files_tab | Tab Break | Files |
| updates_tab | Tab Break | Display |
| backups_tab | Tab Break | Backups |
| advanced_tab | Tab Break | Advanced |
| password_tab | Tab Break | Password |
| column_break_txqh | Column Break |  |
| login_methods_section | Section Break | Login Methods |
| column_break_uhqk | Column Break |  |
| search_section | Section Break | Search |
| app_tab | Tab Break | App |
| api_logging_section | Section Break | API Logging |
| column_break_odhl | Column Break |  |
| column_break_bzfr | Column Break |  |
| column_break_ewhs | Column Break |  |
| column_break_nebx | Column Break |  |
| snapshot_reports_section | Section Break | Snapshot Reports |
| ai_agents_tab | Tab Break | AI Agents |
| mcp_section | Section Break | MCP Settings |
| frappectl_section | Section Break | frappectl |
| frappectl_help | HTML |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_system_settings_name (name)
- INDEX ix_system_settings_country (name, country)
- INDEX ix_system_settings_language (name, language)
- INDEX ix_system_settings_welcome_email_template (name, welcome_email_template)
- INDEX ix_system_settings_reset_password_template (name, reset_password_template)
- INDEX ix_system_settings_currency (name, currency)

---

27.64 translation

Description: Translation — Core module document. Served by the `core` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\translation\translation.py` (+ test file)
- class members (3): validate [ported], on_update [pending], on_trash [pending]
- module functions (1): clear_user_translation_cache

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=hash · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/user/en/translations · `icon`=languages · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=source_text · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Translator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| language | VARCHAR(140) NOT NULL | FK → language {search_index=1} |
| context | VARCHAR(140) | Context |
| contributed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| contribution_status | VARCHAR(140) | one of: , Pending, Verified, Rejected {depends_on=doc.contributed; read_only=1} |
| contribution_docname | VARCHAR(140) | Contribution Document Name {read_only=1} |
| source_text | TEXT NOT NULL | If your data is in HTML, please copy paste the exact HTML code with the tags. |
| translated_text | TEXT NOT NULL | Translated Text |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_4 | Section Break |  |
| column_break_6 | Column Break |  |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_translation_name (name)
- INDEX ix_translation_language (name, language)
- INDEX ix_translation_language_search (language)

---

27.65 user

Description: User — Someone who can log in to your site.. Served by the `identity` microservice. Naming: hash. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user\user.py` (+ test file)
- class members (71): active_sessions [method (not ported)], __setup__ [method (not ported)], autoname [pending], _email_as_id_in_test [method (not ported)], onload [pending], before_insert [pending], after_insert [pending], validate [ported], disable_email_fields_if_user_disabled [method (not ported)], populate_role_profile_roles [method (not ported)], move_role_profile_name_to_role_profiles [method (not ported)], sync_role_profile_name [method (not ported)], validate_allowed_modules [method (not ported)], validate_user_image [method (not ported)], _previous_email [method (not ported)], on_update [pending], has_website_permission [method (not ported)], clean_name [method (not ported)], set_full_name [method (not ported)], check_enable_disable [method (not ported)], end_sessions [method (not ported)], set_new_password [method (not ported)], set_system_user [method (not ported)], set_roles_and_modules_based_on_user_type [method (not ported)], has_desk_access [method (not ported)], share_with_self [method (not ported)], send_password_notification [method (not ported)], validate_reset_password [method (not ported)], _reset_password [method (not ported)], get_fullname [method (not ported)], password_reset_mail [method (not ported)], send_welcome_mail_to_user [method (not ported)], send_login_mail [method (not ported)], on_trash [pending], before_rename [pending], validate_rename [method (not ported)], validate_no_pending_owner_sweep [method (not ported)], validate_email [method (not ported)], validate_email_type [method (not ported)], validate_email_change_allowed [method (not ported)], validate_email_is_not_another_users_id [method (not ported)], validate_id_is_not_another_users_email [method (not ported)], validate_email_domain [method (not ported)], after_rename [pending], append_roles [method (not ported)], add_roles [method (not ported)], remove_roles [method (not ported)], remove_all_roles_for_guest [method (not ported)], remove_disabled_roles [method (not ported)], ensure_unique_roles [method (not ported)], ensure_unique_role_profiles [method (not ported)], validate_username [method (not ported)], free_username [method (not ported)], db_insert [method (not ported)], password_strength_test [method (not ported)], suggest_username [method (not ported)], username_exists [method (not ported)], get_blocked_modules [method (not ported)], validate_user_email_inbox [method (not ported)], get_social_login_userid [method (not ported)], set_social_login_userid [method (not ported)], set_frappe_social_login_userid [method (not ported)], get_restricted_ip_list [method (not ported)], is_ip_in_restricted_networks [method (not ported)], find_by_credentials [method (not ported)], set_time_zone [method (not ported)], get_permission_log_options [method (not ported)], check_roles_added [method (not ported)], validate_ip_addr [method (not ported)], rank [method (not ported)], _get_enabled_users [method (not ported)]
- whitelisted server methods (15): get_timezones, get_all_roles, get_current_user_roles, get_perm_info, has_email_account, get_email_awaiting, verify_password, confirm_email_change, change_password, get_module_profile, generate_keys, switch_theme, impersonate, bulk_add_roles, bulk_remove_roles
- module functions (44): email_as_user_id_in_tests, _get_timezones, update_password, test_password_strength, ask_pass_update, _get_user_for_update_password, rewrite_owner_fields, _name_ranges, reset_user_data, get_signup_limit, sign_up, needs_password_setup, set_first_password, reset_password, request_email_change, _start_email_change, _validate_email_change, _validate_ldap_email_change, _can_request_email_change, _can_send_email, _send_email_change_code, _check_email_change_codes, _email_change_cache_key, user_query, get_total_users, get_system_users, get_active_users, get_website_users, get_active_website_users, get_permission_query_conditions, has_permission, notify_admin_access_to_system_manager, handle_password_test_fail, log_out_after_commit, _log_out_pending_users, throttle_user_creation, create_contact, get_user_contact, get_restricted_ip_list, get_enabled_users, clear_session, _validate_bulk_role_args, _assign_roles, _unassign_roles

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `description`=Someone who can log in to your site. · `documentation`=https://docs.frappe.io/framework/user/en/basics/users-and-permissions · `icon`=user-round · `image_field`=user_image · `link_display_mode`=Search · `links`=[{"group":"Profile","link_doctype":"Contact","link_fieldname":"user"},{"group":"Logs","link_doctype":"Access Log","link_fieldname":"user"},{"group":"Logs","link_doctype":"Activity Log","link_fieldname":"user"},{"group":"Logs","link_doctype":"Route History","link_fieldname":"user"},{"group":"Settings","link_doctype":"User Permission","link_fieldname":"user"},{"group":"Settings","link_doctype":"Document Follow","link_fieldname":"user"},{"group":"Activity","link_doctype":"Communication","link_fieldname":"user"},{"group":"Activity","link_doctype":"ToDo","link_fieldname":"allocated_to"},{"group":"Integrations","link_doctype":"Token Cache","link_fieldname":"user"}] · `make_attachments_public`=1 · `naming_rule`=Random · `quick_entry`=1 · `route`=user · `row_format`=Dynamic · `search_fields`=full_name,email · `show_image_in_link`=1 · `show_name_in_global_search`=1 · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=full_name · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| System Manager |  |  |  |  |  |  | 1 |  |  | 1 | 1 |  |
| Desk User |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {oldfieldname=enabled; oldfieldtype=Check; read_only=1} |
| email | VARCHAR(140) NOT NULL | unique {in_standard_filter=1; no_copy=1; oldfieldname=email; oldfieldtype=Data} |
| first_name | VARCHAR(140) NOT NULL | First Name {oldfieldname=first_name; oldfieldtype=Data} |
| middle_name | VARCHAR(140) | Middle Name {oldfieldname=middle_name; oldfieldtype=Data} |
| last_name | VARCHAR(140) | Last Name {bold=1; in_import_template=1; oldfieldname=last_name; oldfieldtype=Data} |
| full_name | VARCHAR(140) | Full Name {in_global_search=1; in_standard_filter=1; read_only=1; search_index=1} |
| send_welcome_email | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {bold=1; depends_on=eval:doc.__islocal; in_import_template=1} |
| unsubscribed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| username | VARCHAR(140) | unique {in_global_search=1; in_standard_filter=1} |
| language | VARCHAR(140) | FK → language |
| time_zone | VARCHAR(140) | Time Zone |
| user_image | VARCHAR(500) | Get your globally recognized avatar from Gravatar.com {no_copy=1; print_hide=1} |
| role_profile_name | VARCHAR(140) | FK → role_profile {permlevel=1} |
| roles | Table | Child rows → `has_role` {permlevel=1; print_hide=1; read_only=1} |
| gender | VARCHAR(140) | FK → gender {oldfieldname=gender; oldfieldtype=Select} |
| phone | VARCHAR(140) | Phone |
| mobile_no | VARCHAR(140) | unique {in_import_template=1} |
| birth_date | DATE | Birth Date {no_copy=1; oldfieldname=birth_date; oldfieldtype=Date} |
| location | VARCHAR(140) | Location {no_copy=1} |
| interest | TEXT | Interests |
| bio | TEXT | Bio {no_copy=1} |
| mute_sounds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| new_password | VARCHAR(255) | Set New Password {no_copy=1} |
| logout_all_sessions | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| reset_password_key | VARCHAR(140) | Reset Password Key {no_copy=1; permlevel=1; print_hide=1; read_only=1} |
| last_password_reset_date | DATE | Last Password Reset Date {no_copy=1; print_hide=1; read_only=1} |
| redirect_url | TEXT | Redirect URL |
| document_follow_notify | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| document_follow_frequency | VARCHAR(140) | one of: Hourly, Daily, Weekly; default Daily {depends_on=eval:(doc.document_follow_notify== 1)} |
| thread_notify | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| send_me_a_copy | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| send_read_receipt | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allowed_in_mentions | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| email_signature | TEXT | Email Signature {no_copy=1} |
| user_emails | Table | Child rows → `user_email` {permlevel=1} |
| block_modules | Table | Child rows → `block_module` {permlevel=1} |
| home_settings | TEXT | Home Settings |
| defaults | Table | Child rows → `defaultvalue` {no_copy=1} |
| simultaneous_sessions | INT | default 2 |
| user_type | VARCHAR(140) | FK → user_type; If the user has any role checked, then the user becomes a "System User". "System User" has access to the desktop; default System User {bold=1; in_import_template=1; in_standard_filter=1; oldfieldname=user_type; oldfieldtype=Select; permlevel=1} |
| login_after | INT | Allow user to login only after this hour (0-24) {permlevel=1} |
| login_before | INT | Allow user to login only before this hour (0-24) {permlevel=1} |
| restrict_ip | TEXT | Allow this user to log in only from these networks, in CIDR notation. Separate multiple networks with commas, e.g. 10.0.0.0/24, 203.0.113.7/32, 2001:db8::/32. A single address is saved as /32 (IPv4) or /128 (IPv6). {permlevel=1} |
| bypass_restrict_ip_check_if_2fa_enabled | TINYINT(1) NOT NULL DEFAULT 0 | If enabled,  user can login from any IP Address using Two Factor Auth, this can also be set for all users in System Settings; default 0 {depends_on=eval:doc.restrict_ip && doc.restrict_ip.length} |
| last_active | DATETIME(6) | Last Active {no_copy=1; read_only=1; search_index=1} |
| last_known_versions | TEXT | Stores the JSON of last known versions of various installed apps. It is used to show release notes. {read_only=1} |
| social_logins | Table | Child rows → `user_social_login` |
| api_key | VARCHAR(140) | API Key cannot be regenerated; unique {no_copy=1; permlevel=1; read_only=1} |
| api_secret | VARCHAR(255) | API Secret {permlevel=1; read_only=1} |
| desk_theme | VARCHAR(140) | one of: Light, Dark, Automatic |
| module_profile | VARCHAR(140) | FK → module_profile |
| last_reset_password_key_generated_on | DATETIME(6) | Stores the datetime when the last reset password key was generated. {permlevel=1; read_only=1} |
| follow_created_documents | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.document_follow_notify== 1)} |
| follow_commented_documents | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.document_follow_notify== 1)} |
| follow_liked_documents | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.document_follow_notify== 1)} |
| follow_shared_documents | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.document_follow_notify== 1)} |
| follow_assigned_documents | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.document_follow_notify== 1)} |
| onboarding_status | TEXT | default {} |
| role_profiles | Table MultiSelect | Child rows → `user_role_profile` {allow_in_quick_entry=1; permlevel=1} |
| default_workspace | VARCHAR(140) | FK → workspace; If left empty, the default workspace will be the last visited workspace |
| code_editor_type | VARCHAR(140) | one of: vscode, vim, emacs; default vscode |
| default_app | VARCHAR(140) | Redirect to the selected app after login |
| search_bar | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| notifications | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| show_my_space | TINYINT(1) NOT NULL DEFAULT 0 | Add a link to your own private workspaces in the user menu.; default 0 |
| dock_mode | VARCHAR(140) | one of: Floating, Pinned; Pinned sits beside the sidebar. Floating slides in from the left edge.; default Pinned |
| bulk_actions | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {permlevel=1} |
| view_switcher | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| form_sidebar | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| timeline | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| dashboard | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| show_absolute_datetime_in_timeline | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| report_split_view | TINYINT(1) NOT NULL DEFAULT 0 | Open linked documents in a side panel instead of navigating away from the report.; default 1 |
| active_sessions | Table | Child rows → `user_session_display` {depends_on=eval:doc.name == frappe.session.user; is_virtual=1} |
| form_navigation_buttons | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (36) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break | Basic Info |
| column_break0 | Column Break |  |
| sb1 | Section Break | Roles |
| roles_html | HTML | Roles HTML |
| short_bio | Tab Break | More Information |
| column_break_22 | Column Break |  |
| change_password | Section Break | Change Password |
| document_follow_notifications_section | Section Break | Document Follow |
| email_settings | Section Break | Email |
| sb_allow_modules | Section Break | Allow Modules |
| modules_html | HTML | Modules HTML |
| sb2 | Section Break | Defaults |
| sb3 | Section Break | Security Settings |
| column_break1 | Column Break |  |
| last_login | Read Only | Last Login |
| last_ip | Read Only | Last IP |
| third_party_authentication | Section Break | Third Party Authentication |
| api_access | Section Break | API Access |
| generate_keys | Button | Generate Keys |
| column_break_65 | Column Break |  |
| column_break_11 | Column Break |  |
| column_break_26 | Column Break |  |
| section_break_63 | Column Break |  |
| column_break_75 | Column Break |  |
| user_details_tab | Tab Break | User Details |
| roles_permissions_tab | Tab Break | Roles & Permissions |
| settings_tab | Tab Break | Settings |
| connections_tab | Tab Break | Connections |
| desk_settings_section | Section Break | Desk Settings |
| workspace_section | Section Break | Workspace |
| app_section | Section Break | App |
| navigation_settings_section | Section Break | Navigation Settings |
| list_settings_section | Section Break | List Settings |
| form_settings_section | Section Break | Form Settings |
| report_settings_section | Section Break | Report Settings |
| sessions_tab | Tab Break | Sessions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_name (name)
- UNIQUE INDEX uq_user_email (email)
- INDEX ix_user_full_name_search (full_name)
- UNIQUE INDEX uq_user_username (username)
- INDEX ix_user_language (name, language)
- INDEX ix_user_role_profile_name (name, role_profile_name)
- INDEX ix_user_gender (name, gender)
- UNIQUE INDEX uq_user_mobile_no (mobile_no)
- INDEX ix_user_user_type (name, user_type)
- INDEX ix_user_last_active_search (last_active)
- UNIQUE INDEX uq_user_api_key (api_key)
- INDEX ix_user_module_profile (name, module_profile)
- INDEX ix_user_default_workspace (name, default_workspace)

---

27.66 user_group

Description: User Group — Core module document. Served by the `core` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_group\user_group.py` (+ test file)
- class members (2): after_insert [pending], on_trash [pending]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=Prompt · `editable_grid`=1 · `icon`=user-round-group · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user_group_members | Table MultiSelect | Child rows → `user_group_member` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_group_name (name)

---

27.67 user_invitation

Description: User Invitation — Core module document. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_invitation\user_invitation.py` (+ test file)
- class members (18): before_insert [pending], after_insert [pending], accept [method (not ported)], cancel_invite [method (not ported)], expire [method (not ported)], _validate_invite [method (not ported)], send_invitation_mail [method (not ported)], _accept [method (not ported)], _upsert_user [method (not ported)], _run_after_accept_hooks [method (not ported)], _get_email_title [method (not ported)], _validate_app_name [method (not ported)], _get_allowed_roles [method (not ported)], _validate_roles [method (not ported)], _validate_email [method (not ported)], get_redirect_to_path [method (not ported)], validate_app_name [method (not ported)], validate_role [method (not ported)]
- module functions (6): mark_expired_invitations, get_allowed_apps, get_permission_query_conditions, has_permission, get_user_roles, get_user

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Green","title":"Accepted"},{"color":"Orange","title":"Pending"},{"color":"Yellow","title":"Expired"},{"color":"Red","title":"Cancelled"}]

Permissions (1 rows):

| Role | create | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email | VARCHAR(140) NOT NULL | Email {set_only_once=1} |
| invited_by | VARCHAR(140) | FK → user {read_only=1} |
| status | VARCHAR(140) | one of: Pending, Accepted, Expired, Cancelled; default Pending {read_only=1} |
| email_sent_at | DATETIME(6) | Email Sent At {read_only=1} |
| accepted_at | DATETIME(6) | Accepted At {read_only=1} |
| user | VARCHAR(140) | FK → user {read_only=1} |
| app_name | VARCHAR(140) NOT NULL | App Name {set_only_once=1} |
| redirect_to_path | VARCHAR(140) NOT NULL | Redirect To Path {read_only_depends_on=eval:doc.status!=="Pending"} |
| key | VARCHAR(140) | Key {read_only=1} |
| roles | Table MultiSelect | Child rows → `user_role` {read_only_depends_on=eval:Boolean(doc.creation)} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_invitation_name (name)
- INDEX ix_user_invitation_invited_by (name, invited_by)
- INDEX ix_user_invitation_user (name, user)

---

27.68 user_permission

Description: User Permission — Core module document. Served by the `identity` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_permission\user_permission.py` (+ test file)
- class members (8): validate [ported], on_update [pending], on_trash [pending], validate_user_permission [method (not ported)], validate_default_permission [method (not ported)], get_permission_log_options [method (not ported)], add_doc_to_perm [method (not ported)], clear [method (not ported)]
- whitelisted server methods (4): get_current_user_permissions, check_applicable_doc_perm, get_user_permission_list, add_user_permissions
- module functions (10): send_user_permissions, get_user_permissions, clear_descendant_user_permissions, user_permission_exists, get_applicable_for_doctype_list, get_permitted_documents, insert_user_perm, remove_applicable, remove_apply_to_all, update_applicable

Doc meta: `actions`=[] · `allow_import`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/user-permissions · `editable_grid`=1 · `grid_page_length`=50 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=user · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user {in_standard_filter=1; search_index=1} |
| allow | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1; search_index=1} |
| for_value | VARCHAR(140) NOT NULL | FK via allow {in_standard_filter=1} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| apply_to_all_doctypes | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| applicable_for | VARCHAR(140) | FK → doctype {depends_on=eval:!doc.apply_to_all_doctypes} |
| hide_descendants | TINYINT(1) NOT NULL DEFAULT 0 | Hide descendant records of <b>For Value</b>.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| advanced_control_section | Section Break | Advanced Control |
| column_break_9 | Column Break |  |
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_permission_name (name)
- INDEX ix_user_permission_user (name, user)
- INDEX ix_user_permission_user_search (user)
- INDEX ix_user_permission_allow (name, allow)
- INDEX ix_user_permission_allow_search (allow)
- INDEX ix_user_permission_applicable_for (name, applicable_for)

---

27.69 user_type

Description: User Type — Core module document. Served by the `core` microservice. Naming: Prompt.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_type\user_type.py` (+ test file)
- class members (15): validate [pending], validate_mandatory_for_custom_type [method (not ported)], clear_cache [method (not ported)], on_update [pending], on_trash [pending], set_modules [method (not ported)], update_users [method (not ported)], update_roles_in_user [method (not ported)], update_modules_in_user [method (not ported)], add_role_permissions_for_user_doctypes [method (not ported)], add_select_perm_doctypes [method (not ported)], prepare_select_perm_doctypes [method (not ported)], add_role_permissions_for_select_doctypes [method (not ported)], add_role_permissions_for_file [method (not ported)], remove_permission_for_deleted_doctypes [method (not ported)]
- whitelisted server methods (1): get_user_id
- module functions (5): add_role_permissions, get_non_standard_user_types, get_user_linked_doctypes, user_linked_with_permission_on_doctype, apply_permissions_for_non_standard_user_type

Doc meta: `actions`=[] · `autoname`=Prompt · `documentation`=https://docs.frappe.io/framework/user/en/basics/users-and-permissions · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: frappe.boot.developer_mode; read_only_depends_on=eval: !frappe.boot.developer_mode} |
| user_doctypes | Table | Child rows → `user_document_type` {depends_on=eval: !doc.is_standard; mandatory_depends_on=eval: !doc.is_standard} |
| role | VARCHAR(140) | FK → role {depends_on=eval: !doc.is_standard; mandatory_depends_on=eval: !doc.is_standard} |
| select_doctypes | Table | Child rows → `user_select_document_type` {read_only=1} |
| apply_user_permission_on | VARCHAR(140) | FK → doctype; Can only list down the document types which has been linked to the User document type. {depends_on=eval: !doc.is_standard; mandatory_depends_on=eval: !doc.is_standard} |
| user_id_field | VARCHAR(140) | User Id Field {depends_on=apply_user_permission_on; mandatory_depends_on=eval: !doc.is_standard} |
| user_type_modules | Table | Child rows → `user_type_module` {no_copy=1; print_hide=1; read_only=1} |
| custom_select_doctypes | Table | Child rows → `user_select_document_type` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_2 | Section Break | Document Types and Permissions |
| column_break_4 | Column Break |  |
| section_break_6 | Section Break |  |
| allowed_modules_section | Section Break | Allowed Modules |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_type_name (name)
- INDEX ix_user_type_role (name, role)
- INDEX ix_user_type_apply_user_permission_on (name, apply_user_permission_on)

---

27.70 version

Description: Version — Core module document. Served by the `core` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\version\version.py` (+ test file)
- class members (7): update_version_info [method (not ported)], set_session_context [method (not ported)], set_diff [method (not ported)], for_insert [method (not ported)], get_data [method (not ported)], onload [pending], get_row_data [method (not ported)]
- module functions (6): has_agent, get_diff, on_doctype_update, _generate_html_diff, _should_generate_html_diff, _as_string

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Setup · `icon`=rotate-ccw-clock · `in_create`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Compressed · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=docname · `track_changes`=1

Permissions (2 rows):

| Role | export | read | report | delete |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 |  |
| Administrator |  | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| docname | VARCHAR(140) NOT NULL | Document Name |
| data | TEXT | Data |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_4 | Section Break |  |
| table_html | HTML | Table HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_version_name (name)
- INDEX ix_version_ref_doctype (name, ref_doctype)

---

27.71 view_log

Description: View Log — Core module document. Served by the `core` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\view_log\view_log.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Compressed · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| viewed_by | VARCHAR(140) | Viewed By {set_only_once=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {set_only_once=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype {search_index=1; set_only_once=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_view_log_name (name)
- INDEX ix_view_log_reference_doctype (name, reference_doctype)
- INDEX ix_view_log_reference_name_search (reference_name)

---

## Child Tables

27.72 amended_document_naming_settings

Description: Amended Document Naming Settings — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\amended_document_naming_settings\amended_document_naming_settings.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| action | VARCHAR(140) NOT NULL | one of: Amend Counter, Default Naming; default Amend Counter |
| document_type | VARCHAR(140) NOT NULL | FK → doctype; unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_amended_document_naming_settings_name (name)
- INDEX ix_amended_document_naming_settings_document_type (name, document_type)
- UNIQUE INDEX uq_amended_document_naming_settings_document_type (document_type)

---

27.73 block_module

Description: Block Module — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\block_module\block_module.py`

Doc meta: `actions`=[] · `document_type`=Other · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| module | VARCHAR(140) NOT NULL | Module |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_block_module_name (name)

---

27.74 communication_link

Description: Communication Link — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\communication_link\communication_link.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| link_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| link_name | VARCHAR(140) NOT NULL | FK via link_doctype |
| communication_date | DATETIME(6) | Communication Date {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| link_title | Read Only | Link Title |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_communication_link_name (name)
- INDEX ix_communication_link_link_doctype (name, link_doctype)

---

27.75 data_import_skipped_row

Description: Data Import Skipped Row — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\data_import_skipped_row\data_import_skipped_row.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| row_number | INT NOT NULL | Row Number {read_only=1} |
| row_data | TEXT NOT NULL | Row Data {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_data_import_skipped_row_name (name)

---

27.76 data_import_value_mapping

Description: Data Import Value Mapping — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\data_import_value_mapping\data_import_value_mapping.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| column_label | VARCHAR(140) | Column {read_only=1} |
| source_value | VARCHAR(140) NOT NULL | Value in File {read_only=1} |
| no_of_rows | VARCHAR(140) | No. of Rows {read_only=1} |
| row_numbers | TEXT | Row Numbers {read_only=1} |
| target_value | VARCHAR(140) | Map To |
| create_new | TINYINT(1) NOT NULL DEFAULT 0 | Create a record named after the file's value when the import runs.; default 0 |
| can_create | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| column | INT NOT NULL | Column {read_only=1} |
| fieldname | VARCHAR(140) NOT NULL | Fieldname {read_only=1} |
| parent_field | VARCHAR(140) | Parent Field {read_only=1} |
| fieldtype | VARCHAR(140) NOT NULL | one of: Select, Link {read_only=1} |
| link_doctype | VARCHAR(140) | FK → doctype {depends_on=eval:doc.fieldtype=='Link'; read_only=1} |
| select_options | TEXT | Select Options |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_data_import_value_mapping_name (name)
- INDEX ix_data_import_value_mapping_link_doctype (name, link_doctype)

---

27.77 defaultvalue

Description: DefaultValue — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\defaultvalue\defaultvalue.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| defkey | VARCHAR(140) NOT NULL | Key {oldfieldname=defkey; oldfieldtype=Data; print_width=200px; width=200px} |
| defvalue | TEXT | Value {oldfieldname=defvalue; oldfieldtype=Text; print_width=200px; width=200px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_defaultvalue_name (name)

---

27.78 docfield

Description: DocField — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\docfield\docfield.py`
- class members (3): get_link_doctype [method (not ported)], get_select_options [method (not ported)], __repr__ [method (not ported)]

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | Label {bold=1; length=255; oldfieldname=label; oldfieldtype=Data; print_width=163; search_index=1; width=163} |
| fieldtype | VARCHAR(140) NOT NULL | one of: Autocomplete, Attach, Attach Image, Attachment Gallery, Barcode, Button, Check, Code, Color, Column Break, Currency, Data, Date, Datetime, Duration, Dynamic Link, Float, Fold, Geolocation, Heading, HTML, HTML Editor, Icon, Image, Int, JSON, Link, Long Text, Markdown Editor, Password, Percent, Phone, Read Only, Rating, Section Break, Select, Signature, Small Text, Tab Break, Table, Table MultiSelect, Text, Text Editor, Time, Vue Component; default Data {bold=1; oldfieldname=fieldtype; oldfieldtype=Select; search_index=1} |
| fieldname | VARCHAR(140) | Name {bold=1; oldfieldname=fieldname; oldfieldtype=Data; search_index=1} |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Section Break', 'Column Break', 'Button', 'HTML', 'Attachment Gallery'].includes(doc.fieldtype); oldfieldname=reqd; oldfieldtype=Check; print_width=50px; width=50px} |
| precision | VARCHAR(140) | one of: , 0, 1, 2, 3, 4, 5, 6, 7, 8, 9; Set non-standard precision for a Float, Currency or Percent field {depends_on=eval:in_list(["Float", "Currency", "Percent"], doc.fieldtype); print_hide=1} |
| length | INT | Length {depends_on=eval:in_list(['Data', 'Link', 'Dynamic Link', 'Password', 'Select', 'Read Only', 'Attach', 'Attach Image', 'Int', 'Float', 'Currency', 'Percent'], doc.fieldtype)} |
| search_index | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!frappe.model.no_value_type.includes(doc.fieldtype); oldfieldname=search_index; oldfieldtype=Check; print_width=50px; width=50px} |
| in_list_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery' && (!doc.is_virtual); print_width=70px; width=70px} |
| in_standard_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| in_global_search | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(["Data", "Select", "Table", "Text", "Text Editor", "Link", "Small Text", "Long Text", "Read Only", "Heading", "Dynamic Link"].indexOf(doc.fieldtype) !== -1)} |
| in_preview | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Table', 'Table MultiSelect', 'Attachment Gallery'].includes(doc.fieldtype)} |
| allow_in_quick_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Tab Break', 'Table', 'Attachment Gallery'].includes(doc.fieldtype)} |
| bold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| translatable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:['Data', 'Select', 'Text', 'Small Text', 'Text Editor'].includes(doc.fieldtype)} |
| collapsible | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype==="Section Break"; length=255} |
| collapsible_depends_on | TEXT | Collapsible Depends On (JS) {depends_on=eval:doc.fieldtype=="Section Break" && doc.collapsible; max_height=3rem} |
| options | TEXT | Options {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; ignore_xss_filter=1; oldfieldname=options; oldfieldtype=Text} |
| default | TEXT | Default {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; ignore_xss_filter=1; max_height=3rem; oldfieldname=default; oldfieldtype=Text} |
| fetch_from | TEXT | Fetch From |
| fetch_if_empty | TINYINT(1) NOT NULL DEFAULT 0 | If unchecked, the value will always be re-fetched on save.; default 0 |
| depends_on | TEXT | Display Depends On (JS) {length=255; max_height=3rem; oldfieldname=depends_on; oldfieldtype=Data} |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=hidden; oldfieldtype=Check; print_width=50px; width=50px} |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_width=50px; width=50px} |
| unique | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!frappe.model.no_value_type.includes(doc.fieldtype)} |
| set_only_once | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| allow_bulk_edit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.fieldtype == "Table"} |
| permlevel | INT | default 0 {depends_on=eval:!in_list(['Section Break', 'Column Break', 'Tab Break'], doc.fieldtype); oldfieldname=permlevel; oldfieldtype=Int; print_width=50px; width=50px} |
| ignore_user_permissions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Link", "Dynamic Link", "Table MultiSelect"].includes(doc.fieldtype)} |
| allow_on_submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: parent.is_submittable \|\| parent.istable; oldfieldname=allow_on_submit; oldfieldtype=Check; print_width=50px; width=50px} |
| report_hide | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=report_hide; oldfieldtype=Check; print_width=50px; width=50px} |
| remember_last_selected_value | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.fieldtype == 'Link')} |
| ignore_xss_filter | TINYINT(1) NOT NULL DEFAULT 0 | Don't encode HTML tags like &lt;script&gt; or just characters like &lt; or &gt;, as they could be intentionally used in this field; default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| in_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=in_filter; oldfieldtype=Check; print_width=50px; width=50px} |
| no_copy | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=no_copy; oldfieldtype=Check; print_width=50px; width=50px} |
| ignore_versioning | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: (parent.track_changes \|\| parent.istable) && !doc.is_virtual} |
| print_hide | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; oldfieldname=print_hide; oldfieldtype=Check; print_width=50px; width=50px} |
| print_hide_if_no_value | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Int", "Float", "Currency", "Percent"].indexOf(doc.fieldtype)!==-1} |
| print_width | VARCHAR(140) | Print Width {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; length=10} |
| width | VARCHAR(140) | Width {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; length=10; oldfieldname=width; oldfieldtype=Data; print_width=50px; width=50px} |
| columns | INT | Number of columns for a field in a List View or a Grid (Total Columns should be less than 11) {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| oldfieldname | VARCHAR(140) | oldfieldname {oldfieldname=oldfieldname; oldfieldtype=Data} |
| oldfieldtype | VARCHAR(140) | oldfieldtype {oldfieldname=oldfieldtype; oldfieldtype=Data} |
| mandatory_depends_on | TEXT | Mandatory Depends On (JS) {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; max_height=3rem} |
| read_only_depends_on | TEXT | Read Only Depends On (JS) {max_height=3rem} |
| alignment | VARCHAR(140) | one of: , Left, Center, Right {depends_on=eval:in_list(["Data", "Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| hide_days | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Duration'} |
| hide_seconds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Duration'} |
| hide_border | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype=='Section Break'} |
| non_negative | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| min_value | DECIMAL(18,6) | Min Value {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| max_value | DECIMAL(18,6) | Max Value {depends_on=eval:in_list(["Int", "Float", "Currency", "Percent"], doc.fieldtype)} |
| max_height | VARCHAR(140) | Max Height {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'; length=10} |
| show_dashboard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype==="Tab Break"} |
| is_virtual | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Link', 'Attachment Gallery'].includes(doc.fieldtype)} |
| documentation_url | VARCHAR(140) | Documentation URL {depends_on=eval:!['Tab Break', 'Section Break', 'Column Break', 'Button', 'HTML', 'Attachment Gallery'].includes(doc.fieldtype)} |
| sort_options | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.fieldtype === 'Select'} |
| link_filters | JSON | Filters applied to Link queries and Attachment Gallery files. {depends_on=eval:['Attachment Gallery', 'Link'].includes(doc.fieldtype)} |
| not_nullable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Check', 'Currency', 'Float', 'Int', 'Percent', 'Rating', 'Select'].includes(doc.fieldtype) && !frappe.model.no_value_type.includes(doc.fieldtype)} |
| show_on_timeline | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery' && (doc.hidden)} |
| placeholder | VARCHAR(140) | Placeholder {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| make_attachment_public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:['Attach', 'Attach Image', 'Attachment Gallery'].includes(doc.fieldtype)} |
| sticky | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!['Table', 'Table MultiSelect', 'Attachment Gallery'].includes(doc.fieldtype)} |
| mask | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:["Select", "Read Only", "Phone", "Percent", "Password", "Link", "Int", "Float", "Dynamic Link", "Duration", "Datetime", "Currency", "Data", "Date"].includes(doc.fieldtype)} |
| button_color | VARCHAR(140) | one of: , Default, Primary, Info, Success, Warning, Danger {depends_on=eval:doc.fieldtype==="Button"} |
| show_description_on_click | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| in_import_template | TINYINT(1) NOT NULL DEFAULT 0 | Enable this option to include the field in the data import template; default 0 {depends_on=eval:doc.fieldtype !== 'Attachment Gallery'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| label_and_type | Section Break |  |
| column_break_6 | Column Break |  |
| permissions | Section Break | Permissions |
| column_break_13 | Column Break |  |
| display | Section Break | Display |
| column_break_22 | Column Break |  |
| column_break_38 | Column Break |  |
| column_break_18 | Column Break |  |
| defaults_section | Section Break | Defaults |
| visibility_section | Section Break | Visibility |
| column_break_28 | Column Break |  |
| constraints_section | Section Break | Constraints |
| list__search_settings_section | Section Break | List / Search Settings |
| column_break_35 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_docfield_name (name)
- INDEX ix_docfield_label_search (label)
- INDEX ix_docfield_fieldtype_search (fieldtype)
- INDEX ix_docfield_fieldname_search (fieldname)

---

27.79 docperm

Description: DocPerm — child table rows embedded in parent documents. Served by the `identity` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\docperm\docperm.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) NOT NULL | FK → role {oldfieldname=role; oldfieldtype=Link; print_width=150px; width=150px} |
| if_owner | TINYINT(1) NOT NULL DEFAULT 0 | Apply this rule if the User is the Owner; default 0 |
| permlevel | INT | default 0 {oldfieldname=permlevel; oldfieldtype=Int; print_width=40px; width=40px} |
| read | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {oldfieldname=read; oldfieldtype=Check; print_width=32px; width=32px} |
| write | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {oldfieldname=write; oldfieldtype=Check; print_width=32px; width=32px} |
| create | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {oldfieldname=create; oldfieldtype=Check; print_width=32px; width=32px} |
| delete | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=submit; oldfieldtype=Check; print_width=32px; width=32px} |
| cancel | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=cancel; oldfieldtype=Check; print_width=32px; width=32px} |
| amend | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=amend; oldfieldtype=Check; print_width=32px; width=32px} |
| report | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {print_width=32px; width=32px} |
| export | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| import | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| share | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| print | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| email | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| select | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| mask | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| sync_to_custom_permissions | TINYINT(1) NOT NULL DEFAULT 0 | Changes to this rule also reach sites that have customized this DocType's permissions.; default 0 {show_description_on_click=1} |
| deleted | TINYINT(1) NOT NULL DEFAULT 0 | Removes this rule from sites that customized it. The rule is kept only in the JSON file.; default 0 {depends_on=eval:doc.sync_to_custom_permissions; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| role_and_level | Section Break | Role and Level |
| column_break_2 | Column Break |  |
| section_break_4 | Section Break | Permissions |
| column_break_8 | Column Break |  |
| additional_permissions | Section Break | Additional Permissions |
| column_break_19 | Column Break |  |
| sync_section | Section Break | Sync |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_docperm_name (name)
- INDEX ix_docperm_role (name, role)

---

27.80 doctype_action

Description: DocType Action — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_action\doctype_action.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) NOT NULL | Label {columns=2} |
| group | VARCHAR(140) | Group |
| action_type | VARCHAR(140) NOT NULL | one of: Server Action, Route {columns=2} |
| action | TEXT NOT NULL | Action / Route {columns=4} |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_action_name (name)

---

27.81 doctype_layout_child_table

Description: DocType Layout Child Table — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_layout_child_table\doctype_layout_child_table.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| table_fieldname | VARCHAR(140) NOT NULL | Table Field |
| child_layout | VARCHAR(140) NOT NULL | FK → doctype_layout {link_filters=[["DocType Layout","is_child_table","=",1]]} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_layout_child_table_name (name)
- INDEX ix_doctype_layout_child_table_child_layout (name, child_layout)

---

27.82 doctype_layout_field

Description: DocType Layout Field — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_layout_field\doctype_layout_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Fieldname |
| label | VARCHAR(140) | Label |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default | TEXT | Default Value |
| description | TEXT | Description Override |
| bold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_in_quick_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| in_list_view | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| in_standard_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| depends_on | TEXT | Depends On |
| mandatory_depends_on | TEXT | Mandatory Depends On |
| read_only_depends_on | TEXT | Read Only Depends On |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_overrides | Column Break |  |
| section_break_conditions | Section Break | Conditions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_layout_field_name (name)

---

27.83 doctype_link

Description: DocType Link — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_link\doctype_link.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| link_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| link_fieldname | VARCHAR(140) NOT NULL | Link Fieldname |
| group | VARCHAR(140) | Group |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| parent_doctype | VARCHAR(140) | FK → doctype {depends_on=is_child_table; mandatory_depends_on=is_child_table} |
| is_child_table | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=link_doctype.istable; read_only=1} |
| table_fieldname | VARCHAR(140) | Table Fieldname |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_link_name (name)
- INDEX ix_doctype_link_link_doctype (name, link_doctype)
- INDEX ix_doctype_link_parent_doctype (name, parent_doctype)

---

27.84 doctype_settings_map_item

Description: DocType Settings Map Item — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_settings_map_item\doctype_settings_map_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| settings_doctype | VARCHAR(140) NOT NULL | FK → doctype; A Single (Settings) doctype. {columns=4} |
| setting_field | VARCHAR(140) NOT NULL | Fieldname on the Settings DocType to surface for this doctype. {columns=4} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_settings_map_item_name (name)
- INDEX ix_doctype_settings_map_item_settings_doctype (name, settings_doctype)

---

27.85 doctype_state

Description: DocType State — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_state\doctype_state.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| color | VARCHAR(140) NOT NULL | one of: Blue, Cyan, Gray, Green, Light Blue, Orange, Pink, Purple, Red, Yellow; default Blue |
| custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_state_name (name)

---

27.86 doctype_to_sync

Description: Doctype To Sync — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\doctype_to_sync\doctype_to_sync.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doc_type | VARCHAR(140) | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_doctype_to_sync_name (name)
- INDEX ix_doctype_to_sync_doc_type (name, doc_type)

---

27.87 document_naming_rule_condition

Description: Document Naming Rule Condition — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\document_naming_rule_condition\document_naming_rule_condition.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| field | VARCHAR(140) NOT NULL | Field |
| condition | VARCHAR(140) NOT NULL | one of: =, !=, >, <, >=, <= |
| value | VARCHAR(140) NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_document_naming_rule_condition_name (name)

---

27.88 duckdb_sync_item

Description: DuckDB Sync Item — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\duckdb_sync_item\duckdb_sync_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| table | VARCHAR(140) | Table |
| synced | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_kodk | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_duckdb_sync_item_name (name)

---

27.89 dynamic_link

Description: Dynamic Link — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\dynamic_link\dynamic_link.py`
- module functions (2): on_doctype_update, deduplicate_dynamic_links

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| link_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| link_name | VARCHAR(140) NOT NULL | FK via link_doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| link_title | Read Only | Link Title |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dynamic_link_name (name)
- INDEX ix_dynamic_link_link_doctype (name, link_doctype)

---

27.90 has_domain

Description: Has Domain — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\has_domain\has_domain.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| domain | VARCHAR(140) | FK → domain |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_has_domain_name (name)
- INDEX ix_has_domain_domain (name, domain)

---

27.91 has_role

Description: Has Role — child table rows embedded in parent documents. Served by the `identity` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\has_role\has_role.py`
- class members (1): before_insert [pending]

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) | FK → role {oldfieldname=role; oldfieldtype=Link} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_has_role_name (name)
- INDEX ix_has_role_role (name, role)

---

27.92 installed_application

Description: Installed Application — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\installed_application\installed_application.py`

Doc meta: `actions`=[] · `grid_page_length`=50 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| git_branch | VARCHAR(140) | Git Branch {columns=2; read_only=1} |
| app_name | VARCHAR(140) NOT NULL | Application Name {columns=2; read_only=1} |
| app_version | VARCHAR(140) | Application Version {columns=2; read_only=1} |
| has_setup_wizard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| is_setup_complete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_gfzc | Column Break |  |
| disable_application | Button | Disable Application |
| enable_application | Button | Enable Application |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_installed_application_name (name)

---

27.93 log_setting_user

Description: Log Setting User — child table rows embedded in parent documents. Served by the `core` microservice. Naming: field:user.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\log_setting_user\log_setting_user.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=field:user · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user; unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_log_setting_user_name (name)
- INDEX ix_log_setting_user_user (name, user)
- UNIQUE INDEX uq_log_setting_user_user (user)

---

27.94 logs_to_clear

Description: Logs To Clear — child table rows embedded in parent documents. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\logs_to_clear\logs_to_clear.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| days | INT NOT NULL | default 30 {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_logs_to_clear_name (name)
- INDEX ix_logs_to_clear_ref_doctype (name, ref_doctype)

---

27.95 mcp_access_role

Description: MCP Access Role — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\mcp_access_role\mcp_access_role.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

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
- UNIQUE INDEX uk_mcp_access_role_name (name)
- INDEX ix_mcp_access_role_role (name, role)

---

27.96 navbar_item

Description: Navbar Item — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\navbar_item\navbar_item.py` (+ test file)

Doc meta: `actions`=[] · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_label | VARCHAR(140) | Item Label {columns=2; mandatory_depends_on=eval:doc.item_type == 'Route' \|\| doc.item_type == 'Action'} |
| item_type | VARCHAR(140) | one of: Route, Action, Separator {columns=2; read_only_depends_on=eval:doc.is_standard} |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| route | VARCHAR(140) | Route {columns=4; depends_on=eval:doc.item_type == 'Route'; mandatory_depends_on=eval:doc.item_type == 'Route'; read_only_depends_on=eval:doc.is_standard} |
| action | VARCHAR(140) | Action {depends_on=eval:doc.item_type == 'Action'; mandatory_depends_on=eval:doc.item_type == 'Action'; read_only_depends_on=eval:doc.is_standard} |
| condition | TEXT | Condition |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_dtwu | Column Break |  |
| icon | Icon | Icon |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_navbar_item_name (name)

---

27.97 recorder_event

Description: Recorder Event — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\recorder_event\recorder_event.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | Method {columns=4; read_only=1} |
| ref_doctype | VARCHAR(140) | DocType {columns=2; read_only=1} |
| ref_name | VARCHAR(140) | Document {read_only=1} |
| apps | VARCHAR(140) | Apps {columns=2; read_only=1} |
| queries | INT | Queries {columns=1; read_only=1} |
| duration | DECIMAL(18,6) | Duration (ms) {columns=1; read_only=1} |
| method | VARCHAR(140) | Raw Method {read_only=1} |
| depth | INT | Depth {read_only=1} |
| seq | INT | Sequence {read_only=1} |
| handlers | TEXT | Handlers {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_recorder_event_name (name)

---

27.98 recorder_query

Description: Recorder Query — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\recorder_query\recorder_query.py` (+ test file)
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], delete [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| query | VARCHAR(140) | Query {length=2} |
| normalized_query | VARCHAR(140) | Normalized Query |
| duration | DECIMAL(18,6) | Duration {columns=1} |
| exact_copies | INT | Exact Copies {columns=1} |
| normalized_copies | INT | Normalized Copies {columns=1} |
| stack | TEXT | stack {print_hide=1} |
| explain_result | TEXT | explain_result {print_hide=1} |
| index | INT | Index {columns=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_qmju | Column Break |  |
| section_break_dygy | Section Break |  |
| stack_html | HTML | Stack Trace |
| section_break_kvkb | Section Break |  |
| sql_explain_html | HTML | SQL Explain |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_recorder_query_name (name)

---

27.99 recorder_suggested_index

Description: Recorder Suggested Index — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\recorder_suggested_index\recorder_suggested_index.py`
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| table | VARCHAR(140) | Table |
| column | VARCHAR(140) | Column |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_recorder_suggested_index_name (name)

---

27.100 report_column

Description: Report Column — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\report_column\report_column.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Fieldname |
| label | VARCHAR(140) NOT NULL | Label |
| fieldtype | VARCHAR(140) NOT NULL | one of: Check, Currency, Data, Date, Datetime, Duration, Dynamic Link, Float, Fold, Int, Link, Select, Time |
| options | VARCHAR(140) | Options |
| width | INT | Width |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_report_column_name (name)

---

27.101 report_filter

Description: Report Filter — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\report_filter\report_filter.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `link_display_mode`=Search · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Fieldname {columns=2} |
| label | VARCHAR(140) NOT NULL | Label {columns=2} |
| fieldtype | VARCHAR(140) NOT NULL | one of: Autocomplete, Check, Currency, Data, Date, DateRange, Datetime, Dynamic Link, Float, Fold, Int, Link, MultiSelectList, Select, Time {columns=2} |
| mandatory | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=1} |
| options | TEXT | Options {columns=2} |
| wildcard_filter | TINYINT(1) NOT NULL DEFAULT 0 | Will add "%" before and after the query; default 0 |
| default | TEXT | Default |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_urrx | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_report_filter_name (name)

---

27.102 security_settings_contact

Description: Security Settings Contact — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\security_settings_contact\security_settings_contact.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) NOT NULL | one of: Website, Email, Phone |
| contact | VARCHAR(140) NOT NULL | Contact |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_security_settings_contact_name (name)

---

27.103 security_settings_language

Description: Security Settings Language — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\security_settings_language\security_settings_language.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| language | VARCHAR(140) NOT NULL | FK → language |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_security_settings_language_name (name)
- INDEX ix_security_settings_language_language (name, language)

---

27.104 server_script_variable

Description: Server Script Variable — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\server_script_variable\server_script_variable.py`
- class members (1): get_password [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | VARCHAR(140) NOT NULL | Key |
| value | VARCHAR(255) NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_server_script_variable_name (name)

---

27.105 session_default

Description: Session Default — child table rows embedded in parent documents. Served by the `identity` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\session_default\session_default.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ref_doctype | VARCHAR(140) NOT NULL | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_session_default_name (name)
- INDEX ix_session_default_ref_doctype (name, ref_doctype)

---

27.106 sms_parameter

Description: SMS Parameter — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\sms_parameter\sms_parameter.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parameter | VARCHAR(140) NOT NULL | Parameter {print_width=150px; width=150px} |
| value | VARCHAR(140) NOT NULL | Value {print_width=150px; length=255; width=150px} |
| header | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sms_parameter_name (name)

---

27.107 user_document_type

Description: User Document Type — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_document_type\user_document_type.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype |
| read | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| write | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| create | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=document_type.custom; read_only=1} |
| submit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| cancel | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| amend | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| delete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| email | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| share | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| print | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| permissions_section | Section Break | Role Permissions |
| column_break_2 | Column Break |  |
| column_break_8 | Column Break |  |
| additional_permissions_section | Section Break | Additional Permissions |
| column_break_fjuk | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_document_type_name (name)
- INDEX ix_user_document_type_document_type (name, document_type)

---

27.108 user_email

Description: User Email — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_email\user_email.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email_account | VARCHAR(140) NOT NULL | FK → email_account |
| email_id | VARCHAR(140) | Email ID {fetch_from=email_account.email_id; read_only=1} |
| awaiting_password | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=email_account.awaiting_password; read_only=1} |
| enable_outgoing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=email_account.enable_outgoing; read_only=1} |
| used_oauth | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_email_name (name)
- INDEX ix_user_email_email_account (name, email_account)

---

27.109 user_group_member

Description: User Group Member — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_group_member\user_group_member.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_group_member_name (name)
- INDEX ix_user_group_member_user (name, user)

---

27.110 user_role

Description: User Role — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_role\user_role.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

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
- UNIQUE INDEX uk_user_role_name (name)
- INDEX ix_user_role_role (name, role)

---

27.111 user_role_profile

Description: User Role Profile — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_role_profile\user_role_profile.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role_profile | VARCHAR(140) | FK → role_profile |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_role_profile_name (name)
- INDEX ix_user_role_profile_role_profile (name, role_profile)

---

27.112 user_select_document_type

Description: User Select Document Type — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_select_document_type\user_select_document_type.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_select_document_type_name (name)
- INDEX ix_user_select_document_type_document_type (name, document_type)

---

27.113 user_session_display

Description: User Session Display — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_session_display\user_session_display.py`
- class members (4): db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| id | VARCHAR(140) | ID |
| ip_address | VARCHAR(140) | IP Address |
| session_created | DATETIME(6) | Session Created |
| last_updated | DATETIME(6) | Last Updated |
| user_agent | TEXT | User Agent |
| is_current | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sign_out | Button | Sign Out |
| column_break_cjgl | Column Break |  |
| actions_section | Section Break | Actions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_session_display_name (name)

---

27.114 user_social_login

Description: User Social Login — child table rows embedded in parent documents. Served by the `identity` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_social_login\user_social_login.py`
- class members (2): validate [pending], disallow_frappe_userid_change [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| provider | VARCHAR(140) | Provider {read_only=1} |
| username | VARCHAR(140) | Username {read_only=1} |
| userid | VARCHAR(140) | User ID {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_0 | Section Break |  |
| column_break_0 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_social_login_name (name)

---

27.115 user_type_module

Description: User Type Module — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_type_module\user_type_module.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| module | VARCHAR(140) NOT NULL | FK → module_def |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_type_module_name (name)
- INDEX ix_user_type_module_module (name, module)

---

27.116 user_workspaces

Description: User Workspaces — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\core\doctype\user_workspaces\user_workspaces.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workspace | VARCHAR(140) | FK → workspace |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_user_workspaces_name (name)
- INDEX ix_user_workspaces_workspace (name, workspace)

---
