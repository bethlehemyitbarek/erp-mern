# SECTION 10: SUPPORT — Data Model

> ERPNext-MERN · 11 tables (6 standalone + 5 child)

10.1 issue

Description: Issue — A problem or question raised by a customer.. Served by the `support` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\issue\issue.py` (+ test file)
- class members (11): validate [ported], before_save [pending], on_update [pending], on_change [pending], restore_staff_only_fields [method (not ported)], set_opening_time [method (not ported)], record_resolution_metrics [method (not ported)], set_lead_contact [method (not ported)], create_communication [method (not ported)], get_timeline_communications [method (not ported)], split_issue [method (not ported)]
- whitelisted server methods (4): set_multiple_status, set_status, make_task, make_issue_from_communication
- module functions (19): get_list_context, get_issue_list, auto_close_tickets, has_website_permission, update_issue, get_customer_email, get_time_in_timedelta, set_first_response_time, reopen_issue_without_sla, is_first_response, calculate_first_response_time, get_time_in_seconds, get_working_hours, is_work_day, is_during_working_hours, get_elapsed_time, calculate_initial_frt, is_before_working_hours, get_holidays

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=A problem or question raised by a customer. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/issue · `email_append_to`=1 · `icon`=ticket · `links`=[] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `recipient_account_field`=email_account · `row_format`=Dynamic · `search_fields`=status,customer,subject,raised_by · `sender_field`=raised_by · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `subject_field`=subject · `timeline_field`=customer · `title_field`=subject · `track_changes`=1 · `track_seen`=1

Permissions (4 rows):

| Role | create | delete | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Support Team | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager |  |  |  |  |  |  |  |  | 1 |
| HR User |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: ISS-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| subject | VARCHAR(140) NOT NULL | Subject {bold=1; in_global_search=1; in_standard_filter=1} |
| customer | VARCHAR(140) | FK → customer {in_global_search=1; in_import_template=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| raised_by | VARCHAR(140) | Raised By (Email) {bold=1; depends_on=eval:doc.__islocal; in_global_search=1; in_import_template=1; oldfieldname=raised_by; oldfieldtype=Data} |
| status | VARCHAR(140) | one of: Open, Replied, On Hold, Resolved, Closed; default Open {in_import_template=1; in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; search_index=1} |
| priority | VARCHAR(140) | FK → issue_priority {in_import_template=1; in_standard_filter=1} |
| issue_type | VARCHAR(140) | FK → issue_type {in_import_template=1} |
| description | TEXT | Description {bold=1; in_import_template=1; oldfieldname=problem_description; oldfieldtype=Text} |
| service_level_agreement | VARCHAR(140) | FK → service_level_agreement |
| response_by | DATETIME(6) | Response By {depends_on=eval: doc.status != 'Replied' && doc.service_level_agreement;; read_only=1} |
| first_responded_on | DATETIME(6) | First Responded On |
| lead | VARCHAR(140) | FK → lead |
| contact | VARCHAR(140) | FK → contact |
| email_account | VARCHAR(140) | FK → email_account |
| customer_name | VARCHAR(140) | Customer Name {bold=1; oldfieldname=customer_name; oldfieldtype=Data; read_only=1} |
| project | VARCHAR(140) | FK → project |
| company | VARCHAR(140) | FK → company {fetch_from=email_account.company; fetch_if_empty=1; print_hide=1} |
| resolution_details | TEXT | Resolution Details {depends_on=eval:!doc.__islocal; no_copy=1; oldfieldname=resolution_details; oldfieldtype=Text} |
| opening_date | DATE | default Today {no_copy=1; oldfieldname=opening_date; oldfieldtype=Date; read_only=1} |
| opening_time | TIME | Opening Time {no_copy=1; oldfieldname=opening_time; oldfieldtype=Time; read_only=1} |
| content_type | VARCHAR(140) | Content Type |
| attachment | VARCHAR(500) | Attachment |
| via_customer_portal | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| service_level_agreement_creation | DATETIME(6) | Service Level Agreement Creation {read_only=1} |
| issue_split_from | VARCHAR(140) | FK → issue {read_only=1} |
| avg_response_time | INT | Average Response Time {bold=1; read_only=1} |
| resolution_time | INT | Resolution Time {read_only=1} |
| user_resolution_time | INT | User Resolution Time {read_only=1} |
| on_hold_since | DATETIME(6) | On Hold Since {read_only=1} |
| total_hold_time | INT | Total Hold Time {read_only=1} |
| agreement_status | VARCHAR(140) | one of: First Response Due, Resolution Due, Fulfilled, Failed; default First Response Due {depends_on=eval: doc.service_level_agreement; read_only=1} |
| first_response_time | INT | First Response Time {bold=1; read_only=1} |
| sla_resolution_by | DATETIME(6) | Resolution By {depends_on=eval: doc.status != 'Replied' && doc.service_level_agreement;; read_only=1} |
| sla_resolution_date | DATETIME(6) | Resolution Date {depends_on=eval:!doc.__islocal; no_copy=1; oldfieldname=resolution_date; oldfieldtype=Date; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| subject_section | Section Break | fa fa-flag |
| cb00 | Column Break |  |
| sb_details | Section Break | Details |
| service_level_section | Section Break | Service Level Agreement Details |
| cb | Column Break | fa fa-pushpin |
| response | Section Break | Response Details |
| additional_info | Section Break | Reference |
| column_break_16 | Column Break |  |
| section_break_19 | Section Break | Resolution Details |
| column_break1 | Column Break |  |
| reset_service_level_agreement | Button | Reset Service Level Agreement |
| column_break_26 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_issue_name (name)
- INDEX ix_issue_customer (name, customer)
- INDEX ix_issue_customer_search (customer)
- INDEX ix_issue_status_search (status)
- INDEX ix_issue_priority (name, priority)
- INDEX ix_issue_issue_type (name, issue_type)
- INDEX ix_issue_service_level_agreement (name, service_level_agreement)
- INDEX ix_issue_lead (name, lead)
- INDEX ix_issue_contact (name, contact)
- INDEX ix_issue_email_account (name, email_account)
- INDEX ix_issue_project (name, project)
- INDEX ix_issue_company (name, company)
- INDEX ix_issue_issue_split_from (name, issue_split_from)

---

10.2 issue_priority

Description: Issue Priority — How urgent an issue is.. Served by the `support` microservice. Naming: Prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\issue_priority\issue_priority.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=How urgent an issue is. · `icon`=flag · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Support Team |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_issue_priority_name (name)

---

10.3 issue_type

Description: Issue Type — A grouping of issues, like billing or technical.. Served by the `support` microservice. Naming: Prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\issue_type\issue_type.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `description`=A grouping of issues, like billing or technical. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/issue-type-and-priority · `editable_grid`=1 · `icon`=tag · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Support Team | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_issue_type_name (name)

---

10.4 service_level_agreement

Description: Service Level Agreement — How fast issues must be answered and resolved.. Served by the `support` microservice. Naming: format:SLA-{document_type}-{service_level}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\service_level_agreement\service_level_agreement.py` (+ test file)
- class members (28): validate [ported], check_priorities [method (not ported)], check_support_and_resolution [method (not ported)], validate_doc [method (not ported)], validate_selected_doctype [method (not ported)], validate_status_field [method (not ported)], validate_condition [method (not ported)], get_service_level_agreement_priority [method (not ported)], before_insert [pending], on_trash [pending], after_insert [pending], on_update [pending], clear_cache [method (not ported)], create_docfields [method (not ported)], create_custom_fields [method (not ported)], reset_field_properties [method (not ported)], is_hold_status [method (not ported)], is_fulfilled_status [method (not ported)], is_open_status [method (not ported)], set_first_response [method (not ported)], calculate_hold_hours [method (not ported)], __init__ [method (not ported)], get [method (not ported)], get_previous_hold_seconds [method (not ported)], get_resumed_hold_seconds [method (not ported)], get_previous_deadline [method (not ported)], get_previous_calendar [method (not ported)], get_previous_deadline_without_hold [method (not ported)]
- whitelisted server methods (3): get_service_level_agreement_filters, reset_service_level_agreement, get_user_time
- module functions (49): check_agreement_status, get_active_service_level_agreement_for, is_valid_today, get_sla_entities, get_selected_or_first, get_context, get_customer_group, get_customer_territory, get_repeated, get_documents_with_active_service_level_agreement, set_documents_with_active_service_level_agreement, apply, stays_resolved, remove_sla_if_applied, process_sla, handle_status_change, get_fulfillment_statuses, get_hold_statuses, update_response_and_resolution_metrics, get_expected_time_for, add_working_seconds, get_working_seconds_between, get_working_seconds_on, get_allotted_seconds, get_support_days, set_resolution_time, get_response_and_resolution_duration, reset_resolution_metrics, on_communication_update, set_response_by, set_resolution_by, get_hold_start, get_current_time, record_assigned_users_on_failure, get_service_level_agreement_fields, update_agreement_status_on_custom_status, update_agreement_status, has_missed_deadline, fail_overdue_agreements, get_overdue_documents, fail_agreement_if_overdue, is_overdue, is_holiday, get_time_in_timedelta, now_datetime, convert_utc_to_user_timezone, get_tz, get_sla_doctypes, add_sla_doctypes

Doc meta: `actions`=[] · `autoname`=format:SLA-{document_type}-{service_level} · `description`=How fast issues must be answered and resolved. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/service-level-agreement · `editable_grid`=1 · `icon`=signature · `links`=[] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Desk User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| service_level | VARCHAR(140) NOT NULL | Service Level Name {in_standard_filter=1; set_only_once=1} |
| holiday_list | VARCHAR(140) NOT NULL | FK → holiday_list |
| start_date | DATE | Start Date |
| end_date | DATE | End Date |
| support_and_resolution | Table | Child rows → `service_day` |
| priorities | Table | Child rows → `service_level_priority` |
| entity | VARCHAR(140) | FK via entity_type {depends_on=eval: !doc.default_service_level_agreement; in_standard_filter=1} |
| entity_type | VARCHAR(140) | one of: , Customer, Customer Group, Territory {depends_on=eval: !doc.default_service_level_agreement; in_standard_filter=1} |
| default_service_level_agreement | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default_priority | VARCHAR(140) | FK → issue_priority {read_only=1} |
| pause_sla_on | Table | Child rows → `pause_sla_on_status` |
| document_type | VARCHAR(140) NOT NULL | FK → doctype {set_only_once=1} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| sla_fulfilled_on | Table | Child rows → `sla_fulfilled_on_status` |
| apply_sla_for_resolution | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| condition | TEXT | Simple Python Expression, Example: doc.status == 'Open' and doc.issue_type == 'Bug' {depends_on=eval: !doc.default_service_level_agreement; max_height=7rem} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| agreement_details_section | Section Break | Valid From |
| column_break_7 | Column Break |  |
| response_and_resolution_time_section | Section Break | Response and Resolution |
| support_and_resolution_section_break | Section Break | Working Hours |
| status_details | Section Break | Status Details |
| filters_section | Section Break | Assignment Conditions |
| column_break_15 | Column Break |  |
| column_break_22 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_service_level_agreement_name (name)
- INDEX ix_service_level_agreement_holiday_list (name, holiday_list)
- INDEX ix_service_level_agreement_default_priority (name, default_priority)
- INDEX ix_service_level_agreement_document_type (name, document_type)

---

10.5 support_settings

Description: Support Settings — Support module document. Served by the `support` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\support_settings\support_settings.py` (+ test file)

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/support-settings · `editable_grid`=1 · `grid_page_length`=50 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| close_issue_after_days | INT | Set this value to 0 to disable the feature.; default 7 {non_negative=1} |
| get_started_sections | TEXT | Get Started Sections |
| show_latest_forum_posts | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| forum_url | VARCHAR(140) | Forum URL |
| get_latest_query | VARCHAR(140) | Get Latest Query |
| response_key_list | VARCHAR(140) | Response Key List |
| post_title_key | VARCHAR(140) | Post Title Key |
| post_description_key | VARCHAR(140) | Post Description Key |
| post_route_key | VARCHAR(140) | Post Route Key |
| post_route_string | VARCHAR(140) | Post Route String |
| search_apis | Table | Child rows → `support_search_source` |
| track_service_level_agreement | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_resetting_service_level_agreement | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.track_service_level_agreement;} |
| greeting_title | VARCHAR(140) | default We're here to help |
| greeting_subtitle | VARCHAR(140) | default Browse help topics |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| issues_sb | Section Break | Issues |
| portal_sb | Section Break | Support Portal |
| forum_sb | Section Break | Forum Posts |
| column_break_10 | Column Break |  |
| search_apis_sb | Section Break | Search APIs |
| sb_00 | Section Break | Service Level Agreements |
| column_break_19 | Column Break |  |
| greetings_section_section | Section Break | Greetings Section |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_support_settings_name (name)

---

10.6 warranty_claim

Description: Warranty Claim — A customer's claim to repair or replace an item under warranty.. Served by the `support` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\warranty_claim\warranty_claim.py` (+ test file)
- class members (9): validate [ported], set_resolution [method (not ported)], set_warranty_amc_status [method (not ported)], validate_serial_no [method (not ported)], warn_if_serial_no_not_delivered_to_customer [method (not ported)], get_serial_no_ownership_warning [method (not ported)], validate_no_active_visits [method (not ported)], on_update [pending], _update_links [method (not ported)]
- whitelisted server methods (1): make_maintenance_visit

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=A customer's claim to repair or replace an item under warranty. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/warranty-claim · `icon`=shield-alert · `links`=[] · `naming_rule`=By "Naming Series" field · `search_fields`=status,customer,customer_name,territory · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name

Permissions (1 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: SER-WRN-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; set_only_once=1} |
| status | VARCHAR(140) NOT NULL | one of: , Open, Closed, Work In Progress, Cancelled; default Open {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; search_index=1} |
| complaint_date | DATE NOT NULL | default Today {oldfieldname=complaint_date; oldfieldtype=Date; search_index=1} |
| serial_no | VARCHAR(140) | FK → serial_no {search_index=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer {in_global_search=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| complaint | TEXT NOT NULL | Issue {no_copy=1; oldfieldname=complaint; oldfieldtype=Small Text} |
| item_code | VARCHAR(140) | FK → item {fetch_from=serial_no.item_code; fetch_if_empty=1; in_standard_filter=1; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| item_name | VARCHAR(140) | Item Name {depends_on=eval:doc.item_code; fetch_from=item_code.item_name; oldfieldname=item_name; oldfieldtype=Data; read_only=1} |
| description | TEXT | Description {depends_on=eval:doc.item_code; fetch_from=item_code.description; oldfieldname=description; oldfieldtype=Small Text; read_only=1; width=300px} |
| warranty_amc_status | VARCHAR(140) | one of: , Under Warranty, Out of Warranty, Under AMC, Out of AMC {fetch_from=serial_no.maintenance_status; fetch_if_empty=1; search_index=1} |
| warranty_expiry_date | DATE | Warranty Expiry Date {fetch_from=serial_no.warranty_expiry_date; fetch_if_empty=1} |
| amc_expiry_date | DATE | AMC Expiry Date {fetch_from=serial_no.amc_expiry_date; fetch_if_empty=1} |
| resolution_date | DATETIME(6) | Resolution Date {no_copy=1; oldfieldname=resolution_date; oldfieldtype=Date; search_index=1} |
| resolved_by | VARCHAR(140) | FK → user {ignore_user_permissions=1; no_copy=1; oldfieldname=resolved_by; oldfieldtype=Link; search_index=1} |
| resolution_details | TEXT | Resolution Details {no_copy=1; oldfieldname=resolution_details; oldfieldtype=Text} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; depends_on=customer; fetch_from=customer.customer_name; in_global_search=1; read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| contact_display | TEXT | Contact {depends_on=customer; in_global_search=1; read_only=1} |
| contact_mobile | VARCHAR(140) | Mobile No {depends_on=customer; read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {depends_on=customer; read_only=1} |
| territory | VARCHAR(140) | FK → territory {depends_on=customer; oldfieldname=territory; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=customer; print_hide=1; read_only=1} |
| customer_address | VARCHAR(140) | FK → address {print_hide=1} |
| address_display | TEXT | Address {depends_on=customer; read_only=1} |
| service_address | TEXT | If different than customer address {depends_on=customer; oldfieldname=service_address; oldfieldtype=Small Text} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; search_index=1} |
| complaint_raised_by | VARCHAR(140) | Raised By {oldfieldname=complaint_raised_by; oldfieldtype=Data} |
| from_company | VARCHAR(140) | From Company {oldfieldname=from_company; oldfieldtype=Data} |
| amended_from | VARCHAR(140) | FK → warranty_claim {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; width=150px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break0 | Column Break |  |
| section_break_7 | Section Break |  |
| issue_details | Section Break | Item and Warranty Details |
| column_break1 | Column Break |  |
| resolution_section | Section Break | Resolution |
| contact_info | Section Break | Customer Details |
| col_break4 | Column Break |  |
| more_info | Section Break | More Information |
| col_break6 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_warranty_claim_name (name)
- INDEX ix_warranty_claim_status_search (status)
- INDEX ix_warranty_claim_complaint_date_search (complaint_date)
- INDEX ix_warranty_claim_serial_no (name, serial_no)
- INDEX ix_warranty_claim_serial_no_search (serial_no)
- INDEX ix_warranty_claim_customer (name, customer)
- INDEX ix_warranty_claim_customer_search (customer)
- INDEX ix_warranty_claim_item_code (name, item_code)
- INDEX ix_warranty_claim_item_code_search (item_code)
- INDEX ix_warranty_claim_warranty_amc_status_search (warranty_amc_status)
- INDEX ix_warranty_claim_resolution_date_search (resolution_date)
- INDEX ix_warranty_claim_resolved_by (name, resolved_by)
- INDEX ix_warranty_claim_resolved_by_search (resolved_by)
- INDEX ix_warranty_claim_contact_person (name, contact_person)
- INDEX ix_warranty_claim_territory (name, territory)
- INDEX ix_warranty_claim_territory_search (territory)
- INDEX ix_warranty_claim_customer_group (name, customer_group)
- INDEX ix_warranty_claim_customer_address (name, customer_address)
- INDEX ix_warranty_claim_company (name, company)
- INDEX ix_warranty_claim_company_search (company)
- INDEX ix_warranty_claim_amended_from (name, amended_from)

---

## Child Tables

10.7 pause_sla_on_status

Description: Pause SLA On Status — child table rows embedded in parent documents. Served by the `support` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\pause_sla_on_status\pause_sla_on_status.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) NOT NULL | Status |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pause_sla_on_status_name (name)

---

10.8 service_day

Description: Service Day — child table rows embedded in parent documents. Served by the `support` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\service_day\service_day.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workday | VARCHAR(140) NOT NULL | one of: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday |
| start_time | TIME NOT NULL | Start Time |
| end_time | TIME NOT NULL | End Time |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_2 | Section Break |  |
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_service_day_name (name)

---

10.9 service_level_priority

Description: Service Level Priority — child table rows embedded in parent documents. Served by the `support` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\service_level_priority\service_level_priority.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| priority | VARCHAR(140) NOT NULL | FK → issue_priority {columns=2} |
| resolution_time | INT | Resolution Time {columns=2; hide_days=1; hide_seconds=1} |
| default_priority | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=1} |
| response_time | INT NOT NULL | First Response Time {columns=2; hide_days=1; hide_seconds=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break |  |
| cb_00 | Column Break |  |
| cb_01 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_service_level_priority_name (name)
- INDEX ix_service_level_priority_priority (name, priority)

---

10.10 sla_fulfilled_on_status

Description: SLA Fulfilled On Status — child table rows embedded in parent documents. Served by the `support` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\sla_fulfilled_on_status\sla_fulfilled_on_status.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) NOT NULL | Status |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sla_fulfilled_on_status_name (name)

---

10.11 support_search_source

Description: Support Search Source — child table rows embedded in parent documents. Served by the `support` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\support\doctype\support_search_source\support_search_source.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| source_name | VARCHAR(140) | Source Name |
| source_type | VARCHAR(140) NOT NULL | one of: API, Link |
| base_url | VARCHAR(140) | Base URL |
| query_route | VARCHAR(140) | Query Route String |
| search_term_param_name | VARCHAR(140) | Search Term Param Name |
| response_result_key_path | VARCHAR(140) | Response Result Key Path |
| post_route | VARCHAR(140) | Post Route String |
| post_route_key_list | VARCHAR(140) | Post Route Key List |
| post_title_key | VARCHAR(140) | Post Title Key |
| post_description_key | VARCHAR(140) | Post Description Key |
| source_doctype | VARCHAR(140) | FK → doctype |
| result_title_field | VARCHAR(140) | Result Title Field |
| result_preview_field | VARCHAR(140) | Result Preview Field |
| result_route_field | VARCHAR(140) | Result Route Field |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| api_sb | Section Break | API |
| query_options_sb | Section Break | Query Options |
| cb_1 | Column Break |  |
| response_options_sb | Section Break | Response Options |
| response_post_cb | Column Break |  |
| link_options_sb | Section Break | Link Options |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_support_search_source_name (name)
- INDEX ix_support_search_source_source_doctype (name, source_doctype)

---
