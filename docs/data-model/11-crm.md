# SECTION 11: CRM — Data Model

> ERPNext-MERN · 28 tables (15 standalone + 13 child)

11.1 appointment

Description: Appointment — A meeting booked with a lead or customer.. Served by the `crm` microservice. Naming: format:APMT-{customer_name}-{####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\appointment\appointment.py` (+ test file)
- class members (36): check_if_latest [method (not ported)], validate [ported], validate_schedule [method (not ported)], validate_appointment_with [method (not ported)], validate_calendar_event [method (not ported)], validate_status_update [method (not ported)], validate_backdated_booking [method (not ported)], validate_advanced_booking [method (not ported)], validate_holiday [method (not ported)], validate_slot_timing [method (not ported)], validate_on_slot_grid [method (not ported)], validate_available_time_slot [method (not ported)], before_insert [pending], after_insert [pending], on_update [pending], on_trash [pending], send_confirmation_email [method (not ported)], send_appointment_confirmed_email [method (not ported)], send_email_to_customer [method (not ported)], link_auto_assign_and_create_calendar_event [method (not ported)], reassign_if_agent_busy [method (not ported)], sync_calendar_event [method (not ported)], update_event_and_assignments_status [method (not ported)], link_customer_lead [method (not ported)], find_party_by_email [method (not ported)], find_party_by_contact_email [method (not ported)], create_lead_and_link [method (not ported)], get_assigned_agents [method (not ported)], auto_assign [method (not ported)], get_free_agent [method (not ported)], get_assignee_from_latest_opportunity [method (not ported)], assign_agent [method (not ported)], create_calendar_event [method (not ported)], get_event_participants [method (not ported)], _get_verify_url [method (not ported)], generate_verification_key [method (not ported)]
- module functions (12): get_booking_settings, lock_booking_capacity, is_appointment_scheduling_enabled, get_verification_link_expiry, count_overlapping_appointments, handle_expired_unverified_appointments, _get_agents_sorted_by_asc_workload, get_busy_agents, _check_agent_availability, get_booked_slot_times, _get_appointment_duration, _get_employee_from_user

Doc meta: `actions`=[] · `autoname`=format:APMT-{customer_name}-{####} · `description`=A meeting booked with a lead or customer. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/appointment · `editable_grid`=1 · `icon`=clipboard-clock · `links`=[] · `naming_rule`=Expression (old style) · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer_name | VARCHAR(140) NOT NULL | Name |
| customer_phone_number | VARCHAR(140) | Phone Number |
| customer_skype | VARCHAR(140) | Skype ID |
| customer_details | TEXT | Details |
| scheduled_time | DATETIME(6) NOT NULL | Scheduled Time {search_index=1} |
| status | VARCHAR(140) NOT NULL | one of: Open, Unverified, Closed |
| calendar_event | VARCHAR(140) | FK → event {no_copy=1; read_only=1} |
| customer_email | VARCHAR(140) NOT NULL | Email |
| appointment_with | VARCHAR(140) | FK → doctype |
| party | VARCHAR(140) | FK via appointment_with |
| created_through_portal | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1; set_only_once=1} |
| email_verified | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.created_through_portal === 1;; read_only=1} |
| verification_token | VARCHAR(140) | Verification Token {read_only=1; no_copy=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_details_section | Section Break | Customer Details |
| col_br_2 | Column Break |  |
| linked_docs_section | Section Break | Linked Documents |
| col_br_3 | Column Break |  |
| column_break_xaox | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_appointment_name (name)
- INDEX ix_appointment_scheduled_time_search (scheduled_time)
- INDEX ix_appointment_calendar_event (name, calendar_event)
- INDEX ix_appointment_appointment_with (name, appointment_with)
- INDEX ix_appointment_verification_token_search (verification_token)

---

11.2 appointment_booking_settings

Description: Appointment Booking Settings — CRM module document. Served by the `crm` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\appointment_booking_settings\appointment_booking_settings.py` (+ test file)
- class members (11): validate [ported], validate_appointment_duration [method (not ported)], validate_appointment_scheduling [method (not ported)], validate_availability_of_slots [method (not ported)], validate_no_overlapping_slots [method (not ported)], validate_from_and_to_time [method (not ported)], duration_is_divisible [method (not ported)], validate_holiday_list [method (not ported)], validate_advance_booking_days [method (not ported)], validate_portal_booking [method (not ported)], validate_link_expiry_duration [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/appointment-booking-settings · `editable_grid`=1 · `grid_page_length`=50 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | print | read | share | write | permlevel |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 |  | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| availability_of_slots | Table | Child rows → `appointment_booking_slots` {depends_on=eval:doc.enable_scheduling === 1;; mandatory_depends_on=eval:doc.enable_scheduling === 1;} |
| number_of_agents | INT | Number of Concurrent Appointments {read_only=1} |
| holiday_list | VARCHAR(140) | FK → holiday_list {depends_on=eval:doc.enable_scheduling === 1;; mandatory_depends_on=eval:doc.enable_scheduling === 1;} |
| appointment_duration | INT NOT NULL | default 60 |
| email_reminders | TINYINT(1) NOT NULL DEFAULT 0 | Notify customer and agent via email on the day of the appointment.; default 0 |
| advance_booking_days | INT | default 7 {depends_on=eval:doc.enable_scheduling === 1;; mandatory_depends_on=eval:doc.enable_scheduling === 1;} |
| agent_list | Table MultiSelect | Child rows → `assignment_rule_user` {mandatory_depends_on=eval:doc.enable_scheduling === 1;} |
| enable_scheduling | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {mandatory_depends_on=eval:doc.enable_appointment_portal === 1;} |
| success_redirect_url | VARCHAR(140) | Leave blank for home. This is relative to site URL, for example "about" will redirect to "https://yoursitename.com/about" {permlevel=1} |
| verification_link_expiry_duration | INT | In Minutes (min: 15 mins, max: 60 mins); default 30 {depends_on=eval: doc.enable_scheduling === 1;; mandatory_depends_on=eval:doc.enable_appointment_portal === 1;; max_value=60; min_value=15; non_negative=1; permlevel=1} |
| enable_appointment_portal | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1} |
| action_for_expired_unverified_appointments | VARCHAR(140) | one of: Mark as Closed, Delete Permanently; default Mark as Closed {permlevel=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| agent_detail_section | Section Break | Appointment Scheduling |
| appointment_details_section | Section Break | Appointment Details |
| success_details | Section Break | Appointment Booking Portal Settings |
| column_break_ehiq | Column Break |  |
| column_break_fovk | Column Break |  |
| section_break_bkln | Section Break |  |
| column_break_alwa | Column Break |  |
| column_break_bspp | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_appointment_booking_settings_name (name)
- INDEX ix_appointment_booking_settings_holiday_list (name, holiday_list)

---

11.3 campaign

Description: Campaign — A marketing campaign, to see which leads and sales it brought in.. Served by the `crm` microservice. Naming: naming_series:. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\campaign\campaign.py` (+ test file)
- class members (6): after_insert [pending], on_change [pending], on_trash [pending], sync_utm_campaign [method (not ported)], get_utm_campaign_mirror [method (not ported)], autoname [ported]
- whitelisted server methods (1): get_utm_campaign

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=A marketing campaign, to see which leads and sales it brought in. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/campaign · `icon`=megaphone · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | import | print | read | report | write | share |
|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |
| Sales Master Manager | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| campaign_name | VARCHAR(140) NOT NULL | Campaign Name {oldfieldname=campaign_name; oldfieldtype=Data} |
| naming_series | VARCHAR(140) | one of: SAL-CAM-.YYYY.- {set_only_once=1} |
| campaign_schedules | Table | Child rows → `campaign_email_schedule` |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; width=300px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| campaign | Section Break | Campaign |
| campaign_schedules_section | Section Break | Campaign Schedules |
| description_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_campaign_name (name)

---

11.4 competitor

Description: Competitor — CRM module document. Served by the `crm` microservice. Naming: field:competitor_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\competitor\competitor.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:competitor_name · `editable_grid`=1 · `icon`=swords · `index_web_pages_for_search`=1 · `links`=[{"is_child_table":1,"link_doctype":"Competitor Detail","link_fieldname":"competitor","parent_doctype":"Quotation","table_fieldname":"competitors"}] · `naming_rule`=By fieldname · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (5 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  |  |  |  |  | 1 |  |  |  |
| Sales Manager |  |  |  |  |  | 1 |  |  |  |
| Maintenance Manager |  |  |  |  |  | 1 |  |  |  |
| Maintenance User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| competitor_name | VARCHAR(140) NOT NULL | unique |
| website | VARCHAR(140) | Website {allow_in_quick_entry=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_competitor_name (name)
- UNIQUE INDEX uq_competitor_competitor_name (competitor_name)

---

11.5 contract

Description: Contract — An agreement with a customer, supplier or employee.. Served by the `crm` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: CON-.YYYY.-.#####. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\contract\contract.py` (+ test file)
- class members (22): validate [ported], set_missing_values [method (not ported)], set_template_details [method (not ported)], before_submit [method (not ported)], on_discard [method (not ported)], on_cancel [pending], before_update_after_submit [pending], validate_document_party [method (not ported)], get_document_party [method (not ported)], validate_signature [method (not ported)], validate_signature_unchanged [method (not ported)], validate_fulfilment_terms_unchanged [method (not ported)], validate_dates [method (not ported)], update_contract_status [method (not ported)], update_fulfilment_status [method (not ported)], get_fulfilment_progress [method (not ported)], __init__ [method (not ported)], has_access [method (not ported)], get_criterion [method (not ported)], get_party_criterion [method (not ported)], get_party_types [method (not ported)], get_allowed_parties [method (not ported)]
- module functions (5): get_status, update_status_for_contracts, set_lapsed_fulfilment_status, has_permission, get_permission_query_conditions

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=CON-.YYYY.-.##### · `description`=An agreement with a customer, supplier or employee. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/contract · `editable_grid`=1 · `grid_page_length`=50 · `icon`=signature · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `search_fields`=party_type, party_name, contract_template · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=party_name · `track_changes`=1 · `track_seen`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| party_type | VARCHAR(140) NOT NULL | one of: Customer, Supplier, Employee; default Customer |
| is_signed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1} |
| party_name | VARCHAR(140) NOT NULL | FK via party_type {in_standard_filter=1} |
| party_user | VARCHAR(140) | FK → user |
| status | VARCHAR(140) | one of: Unsigned, Active, Inactive, Cancelled {allow_on_submit=1; in_standard_filter=1; no_copy=1} |
| fulfilment_status | VARCHAR(140) | one of: N/A, Unfulfilled, Partially Fulfilled, Fulfilled, Lapsed {allow_on_submit=1; in_standard_filter=1; no_copy=1} |
| start_date | DATE | Start Date |
| end_date | DATE | End Date |
| signee | VARCHAR(140) | Signee {allow_on_submit=1; in_global_search=1; no_copy=1} |
| signed_on | DATETIME(6) | Signed On {allow_on_submit=1; no_copy=1} |
| ip_address | VARCHAR(140) | IP Address {allow_on_submit=1; no_copy=1; read_only=1} |
| contract_template | VARCHAR(140) | FK → contract_template |
| contract_terms | TEXT NOT NULL | Contract Terms |
| requires_fulfilment | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| fulfilment_deadline | DATE | Fulfilment Deadline {depends_on=eval:doc.requires_fulfilment==1} |
| fulfilment_terms | Table | Child rows → `contract_fulfilment_checklist` {allow_on_submit=1; depends_on=eval:doc.requires_fulfilment==1} |
| document_type | VARCHAR(140) | one of: , Quotation, Project, Sales Order, Purchase Order, Sales Invoice, Purchase Invoice |
| document_name | VARCHAR(140) | FK via document_type {in_global_search=1; in_standard_filter=1} |
| amended_from | VARCHAR(140) | FK → contract {no_copy=1; print_hide=1; read_only=1} |
| signee_company | VARCHAR(500) | Signee (Company) |
| signed_by_company | VARCHAR(140) | FK → user {read_only=1} |
| party_full_name | VARCHAR(140) | Party Full Name {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_party | Column Break |  |
| sb_terms | Section Break | Contract Period |
| cb_date | Column Break |  |
| sb_signee | Section Break | Signee Details |
| cb_user | Column Break |  |
| sb_contract | Section Break | Contract Details |
| sb_fulfilment | Section Break | Fulfilment Details |
| sb_references | Section Break | References |
| cb_links | Column Break |  |
| authorised_by_section | Section Break | Authorised By |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contract_name (name)
- INDEX ix_contract_party_user (name, party_user)
- INDEX ix_contract_contract_template (name, contract_template)
- INDEX ix_contract_amended_from (name, amended_from)
- INDEX ix_contract_signed_by_company (name, signed_by_company)

---

11.6 contract_template

Description: Contract Template — CRM module document. Served by the `crm` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\contract_template\contract_template.py` (+ test file)
- class members (1): validate [ported]
- whitelisted server methods (1): get_contract_template
- module functions (2): get_render_context, render_contract_terms

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `editable_grid`=1 · `icon`=signature · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | unique |
| contract_terms | TEXT | Contract Terms and Conditions |
| requires_fulfilment | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| fulfilment_terms | Table | Child rows → `contract_template_fulfilment_terms` {depends_on=eval:doc.requires_fulfilment==1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_fulfilment | Section Break |  |
| section_break_6 | Section Break |  |
| contract_template_help | HTML | Contract Template Help |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contract_template_name (name)
- UNIQUE INDEX uq_contract_template_title (title)

---

11.7 crm_settings

Description: CRM Settings — How leads, opportunities and appointments work.. Served by the `crm` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\crm_settings\crm_settings.py` (+ test file)
- class members (9): validate [ported], validate_default_valid_till [method (not ported)], validate_enable_opportunity_creation_from_contact_us [method (not ported)], validate_allowed_users [method (not ported)], before_save [pending], on_update [pending], clear_allowed_users [method (not ported)], custom_fields_for_frappe_crm_data_sync [method (not ported)], get_frappe_crm_custom_fields [method (not ported)]

Doc meta: `actions`=[] · `description`=How leads, opportunities and appointments work. · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/crm_settings · `grid_page_length`=50 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | email | print | read | share | write | delete | permlevel |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| campaign_naming_by | VARCHAR(140) | one of: Campaign Name, Naming Series |
| default_valid_till | VARCHAR(140) | Default Quotation Validity Days |
| allow_lead_duplication_based_on_emails | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| auto_creation_of_contact | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| close_opportunity_after_days | INT | Auto close Opportunity Replied after the no. of days mentioned above; default 15 |
| carry_forward_communication_and_comments | TINYINT(1) NOT NULL DEFAULT 0 | All the Comments and Emails will be copied from one document to another newly created document(Lead -> Opportunity -> Quotation) throughout the CRM documents.; default 0 |
| update_timestamp_on_new_communication | TINYINT(1) NOT NULL DEFAULT 0 | Update the modified timestamp on new communications received in Lead & Opportunity.; default 0 |
| enable_opportunity_creation_from_contact_us | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allowed_users | Table MultiSelect | Child rows → `frappe_crm_allowed_user` {permlevel=1} |
| enable_frappe_crm_data_synchronization | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_9 | Column Break |  |
| section_break_5 | Section Break | Lead |
| opportunity_section | Section Break | Opportunity |
| column_break_4 | Column Break |  |
| quotation_section | Section Break | Quotation |
| section_break_13 | Section Break | Activity |
| column_break_junk | Column Break |  |
| frappe_crm_section | Section Break | Frappe CRM |
| column_break_jbzj | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_crm_settings_name (name)

---

11.8 email_campaign

Description: Email Campaign — A series of emails sent to leads or contacts on a schedule.. Served by the `crm` microservice. Naming: format:MAIL-CAMP-{YYYY}-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\email_campaign\email_campaign.py` (+ test file)
- class members (10): validate [ported], validate_recipient_email [method (not ported)], set_date [method (not ported)], get_end_date [method (not ported)], refresh_end_date [method (not ported)], validate_lead [method (not ported)], validate_contact [method (not ported)], validate_not_unsubscribed [method (not ported)], validate_email_campaign_already_exists [method (not ported)], update_status [method (not ported)]
- module functions (5): send_email_to_leads_or_contacts, is_step_sent, send_mail, unsubscribe_recipient, set_email_campaign_status

Doc meta: `actions`=[] · `autoname`=format:MAIL-CAMP-{YYYY}-{#####} · `description`=A series of emails sent to leads or contacts on a schedule. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/email-campaign · `editable_grid`=1 · `icon`=mails · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| campaign_name | VARCHAR(140) NOT NULL | FK → campaign |
| status | VARCHAR(140) | one of: , Scheduled, In Progress, Completed, Unsubscribed {read_only=1} |
| start_date | DATE NOT NULL | Start Date |
| end_date | DATE | End Date {read_only=1} |
| email_campaign_for | VARCHAR(140) NOT NULL | one of: , Lead, Contact, Email Group; default Lead |
| recipient | VARCHAR(140) NOT NULL | FK via email_campaign_for |
| sender | VARCHAR(140) | FK → user; default __user |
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
- UNIQUE INDEX uk_email_campaign_name (name)
- INDEX ix_email_campaign_campaign_name (name, campaign_name)
- INDEX ix_email_campaign_sender (name, sender)

---

11.9 lead

Description: Lead — Someone who might buy from you.. Served by the `crm` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\lead\lead.py` (+ test file)
- class members (26): onload [pending], validate [ported], set_status [method (not ported)], before_insert [pending], after_insert [pending], on_update [pending], on_trash [pending], delete_contact_and_address [method (not ported)], unlink_or_delete [method (not ported)], set_full_name [method (not ported)], set_lead_name [method (not ported)], set_title [method (not ported)], check_email_id_is_unique [method (not ported)], validate_email_id [method (not ported)], link_to_contact [method (not ported)], update_prospect [method (not ported)], remove_link_from_prospect [method (not ported)], get_linked_prospects [method (not ported)], has_customer [method (not ported)], has_opportunity [method (not ported)], has_quotation [method (not ported)], has_lost_quotation [method (not ported)], create_prospect_and_contact [method (not ported)], create_contact [method (not ported)], create_prospect [method (not ported)], get_notification_email [method (not ported)]
- whitelisted server methods (2): get_lead_details, add_lead_to_prospect
- module functions (1): get_leads_with_phone_number

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=Someone who might buy from you. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/lead · `email_append_to`=1 · `grid_page_length`=50 · `icon`=user-plus · `image_field`=image · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=lead_name,lead_owner,status · `sender_field`=email_id · `sender_name_field`=lead_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `subject_field`=title · `title_field`=title

Permissions (7 rows):

| Role | permlevel | read | report | create | email | print | share | write | delete | export | import | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 |  |  |  |  |  |  |  |  |  |
| Sales User |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales Manager | 1 | 1 | 1 |  |  |  |  |  |  |  |  |  |
| Sales User | 1 | 1 | 1 |  |  |  |  |  |  |  |  |  |
| Support Team |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: CRM-LEAD-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; set_only_once=1} |
| lead_name | VARCHAR(140) | Full Name {depends_on=eval:!doc.__islocal; in_global_search=1; oldfieldname=lead_name; oldfieldtype=Data; read_only=1; search_index=1} |
| company_name | VARCHAR(140) | Organization Name {in_global_search=1; in_import_template=1; in_standard_filter=1; mandatory_depends_on=eval: !(doc.first_name); oldfieldname=company_name; oldfieldtype=Data} |
| email_id | VARCHAR(140) | Email {in_global_search=1; in_import_template=1; oldfieldname=email_id; oldfieldtype=Data; search_index=1} |
| lead_owner | VARCHAR(140) | FK → user; default __user {oldfieldname=lead_owner; oldfieldtype=Link; search_index=1} |
| status | VARCHAR(140) NOT NULL | one of: Lead, Open, Replied, Opportunity, Quotation, Lost Quotation, Interested, Converted, Do Not Contact; default Lead {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; search_index=1} |
| salutation | VARCHAR(140) | FK → salutation |
| gender | VARCHAR(140) | FK → gender |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.utm_source == 'Existing Customer'; no_copy=1; oldfieldname=customer; oldfieldtype=Link} |
| image | VARCHAR(500) | Image {print_hide=1} |
| phone | VARCHAR(140) | Phone {oldfieldname=contact_no; oldfieldtype=Data} |
| mobile_no | VARCHAR(140) | Mobile No {in_global_search=1; in_import_template=1; oldfieldname=mobile_no; oldfieldtype=Data} |
| fax | VARCHAR(140) | Fax {oldfieldname=fax; oldfieldtype=Data} |
| type | VARCHAR(140) | one of: , Client, Channel Partner, Consultant {oldfieldname=type; oldfieldtype=Select} |
| market_segment | VARCHAR(140) | FK → market_segment {oldfieldname=market_segment; oldfieldtype=Select} |
| industry | VARCHAR(140) | FK → industry_type {oldfieldname=industry; oldfieldtype=Link} |
| request_type | VARCHAR(140) | one of: , Product Enquiry, Request for Information, Suggestions, Other {oldfieldname=request_type; oldfieldtype=Select} |
| company | VARCHAR(140) | FK → company {oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1} |
| website | VARCHAR(140) | Website {oldfieldname=website; oldfieldtype=Data} |
| territory | VARCHAR(140) | FK → territory {in_import_template=1; in_standard_filter=1; oldfieldname=territory; oldfieldtype=Link; print_hide=1} |
| unsubscribed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| blog_subscriber | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| title | VARCHAR(140) | Title {print_hide=1; read_only=1} |
| language | VARCHAR(140) | FK → language |
| first_name | VARCHAR(140) | First Name {in_import_template=1; mandatory_depends_on=eval: !(doc.company_name)} |
| middle_name | VARCHAR(140) | Middle Name |
| last_name | VARCHAR(140) | Last Name {in_import_template=1} |
| no_of_employees | VARCHAR(140) | one of: 1-10, 11-50, 51-200, 201-500, 501-1000, 1000+ |
| whatsapp_no | VARCHAR(140) | WhatsApp |
| phone_ext | VARCHAR(140) | Phone Ext. |
| qualified_by | VARCHAR(140) | FK → user |
| qualified_on | DATE | Qualified on |
| qualification_status | VARCHAR(140) | one of: Unqualified, In Process, Qualified |
| job_title | VARCHAR(140) | Job Title {in_standard_filter=1} |
| annual_revenue | DECIMAL(18,6) | Annual Revenue |
| notes | Table | Child rows → `crm_note` {no_copy=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| city | VARCHAR(140) | City |
| state | VARCHAR(140) | State/Province |
| country | VARCHAR(140) | FK → country |
| utm_content | VARCHAR(140) | Content {print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {in_import_template=1; oldfieldname=source; oldfieldtype=Select} |
| utm_medium | VARCHAR(140) | FK → utm_medium |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {oldfieldname=campaign_name; oldfieldtype=Link} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (27) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break123 | Column Break |  |
| contact_info_tab | Section Break | Contact Info |
| address_html | HTML | Address HTML |
| column_break2 | Column Break |  |
| contact_html | HTML | Contact HTML |
| column_break_22 | Column Break |  |
| column_break_50 | Column Break |  |
| column_break_16 | Column Break |  |
| qualification_tab | Section Break | Qualification |
| notes_tab | Tab Break | Notes |
| other_info_tab | Section Break | Additional Information |
| column_break_1 | Column Break |  |
| address_section | Section Break | Address & Contacts |
| column_break_64 | Column Break |  |
| column_break_20 | Column Break |  |
| activities_tab | Tab Break | Activities |
| organization_section | Section Break | Organization |
| column_break_28 | Column Break |  |
| column_break_31 | Column Break |  |
| notes_html | HTML | Notes HTML |
| open_activities_html | HTML | Open Activities HTML |
| all_activities_section | Section Break | All Activities |
| all_activities_html | HTML | All Activities HTML |
| column_break_38 | Column Break |  |
| dashboard_tab | Tab Break | Connections |
| column_break_gkxo | Column Break |  |
| utm_analytics_section | Section Break | Analytics |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_lead_name (name)
- INDEX ix_lead_lead_name_search (lead_name)
- INDEX ix_lead_email_id_search (email_id)
- INDEX ix_lead_lead_owner (name, lead_owner)
- INDEX ix_lead_lead_owner_search (lead_owner)
- INDEX ix_lead_status_search (status)
- INDEX ix_lead_salutation (name, salutation)
- INDEX ix_lead_gender (name, gender)
- INDEX ix_lead_customer (name, customer)
- INDEX ix_lead_market_segment (name, market_segment)
- INDEX ix_lead_industry (name, industry)
- INDEX ix_lead_company (name, company)
- INDEX ix_lead_territory (name, territory)
- INDEX ix_lead_language (name, language)
- INDEX ix_lead_qualified_by (name, qualified_by)
- INDEX ix_lead_country (name, country)
- INDEX ix_lead_utm_source (name, utm_source)
- INDEX ix_lead_utm_medium (name, utm_medium)
- INDEX ix_lead_utm_campaign (name, utm_campaign)

---

11.10 market_segment

Description: Market Segment — CRM module document. Served by the `crm` microservice. Naming: field:market_segment. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\market_segment\market_segment.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:market_segment · `editable_grid`=1 · `icon`=chart-pie · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  | 1 |  | 1 | 1 | 1 |  |  |  |
| Sales Master Manager | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| market_segment | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_market_segment_name (name)
- UNIQUE INDEX uq_market_segment_market_segment (market_segment)

---

11.11 opportunity

Description: Opportunity — A potential sale to a lead or customer.. Served by the `crm` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\opportunity\opportunity.py` (+ test file)
- class members (42): onload [pending], add_party_address_and_contact [method (not ported)], after_insert [pending], carry_forward_communication [method (not ported)], validate [ported], on_update [pending], after_delete [method (not ported)], get_source_leads [method (not ported)], update_lead_status [method (not ported)], on_trash [pending], validate_party_specific_items [method (not ported)], validate_opportunity_from [method (not ported)], validate_qty [method (not ported)], validate_status [method (not ported)], validate_status_against_quotations [method (not ported)], get_quotation_status [method (not ported)], set_lost_on [method (not ported)], get_lost_on [method (not ported)], set_status [method (not ported)], map_fields [method (not ported)], set_opportunity_type [method (not ported)], set_exchange_rate [method (not ported)], is_currency_changed_alone [method (not ported)], calculate_totals [method (not ported)], update_prospect [method (not ported)], remove_from_previous_prospect [method (not ported)], make_new_lead_if_required [method (not ported)], declare_enquiry_lost [method (not ported)], has_active_quotation [method (not ported)], has_ordered_quotation [method (not ported)], get_linked_quotations [method (not ported)], has_lost_quotation [method (not ported)], validate_party [method (not ported)], validate_lead [method (not ported)], validate_party_contact_and_address [method (not ported)], is_linked_to_party [method (not ported)], refresh_party_fields [method (not ported)], holds_previous_party_value [method (not ported)], has_party_changed [method (not ported)], validate_cust_name [method (not ported)], validate_item_details [method (not ported)], get_notification_email [method (not ported)]
- whitelisted server methods (2): get_item_details, set_multiple_status
- module functions (3): get_party_prospect, get_party_field_value, auto_close_opportunity

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=A potential sale to a lead or customer. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/opportunity · `editable_grid`=1 · `email_append_to`=1 · `grid_page_length`=50 · `icon`=user-star · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status,transaction_date,party_name,opportunity_type,territory,company · `sender_field`=contact_email · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `subject_field`=title · `timeline_field`=party_name · `title_field`=title · `track_seen`=1 · `track_views`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write | export | import |
|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: CRM-OPP-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; set_only_once=1} |
| opportunity_from | VARCHAR(140) NOT NULL | FK → doctype {in_standard_filter=1; oldfieldname=enquiry_from; oldfieldtype=Select; print_hide=1} |
| party_name | VARCHAR(140) NOT NULL | FK via opportunity_from {bold=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; in_global_search=1; read_only=1} |
| title | VARCHAR(140) | Title {no_copy=1} |
| opportunity_type | VARCHAR(140) | FK → opportunity_type {in_import_template=1; oldfieldname=enquiry_type; oldfieldtype=Select} |
| status | VARCHAR(140) NOT NULL | one of: Open, Quotation, Converted, Lost, Replied, Closed; default Open {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1} |
| order_lost_reason | TEXT | Detailed Reason {no_copy=1; read_only=1} |
| lost_on | DATE | Lost On {no_copy=1; read_only=1} |
| expected_closing | DATE | Expected Closing Date {in_import_template=1; no_copy=1} |
| currency | VARCHAR(140) | FK → currency |
| opportunity_amount | DECIMAL(18,6) | Opportunity Amount {in_import_template=1} |
| sales_stage | VARCHAR(140) | FK → sales_stage; default Prospecting {in_import_template=1} |
| probability | DECIMAL(18,6) | default 100 |
| items | Table | Child rows → `opportunity_item` |
| customer_address | VARCHAR(140) | FK → address {depends_on=eval:doc.party_name; print_hide=1} |
| address_display | TEXT | Address {oldfieldname=address; oldfieldtype=Small Text; read_only=1} |
| territory | VARCHAR(140) | FK → territory {print_hide=1; search_index=1} |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=eval:doc.opportunity_from=='Customer' && doc.party_name; oldfieldname=customer_group; oldfieldtype=Link; print_hide=1; search_index=1} |
| contact_person | VARCHAR(140) | FK → contact {depends_on=eval:doc.party_name; print_hide=1} |
| contact_display | TEXT | Contact {depends_on=eval:doc.opportunity_from=='Customer' && doc.party_name; in_global_search=1; read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {in_global_search=1} |
| contact_mobile | VARCHAR(140) | Contact Mobile {in_global_search=1} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; search_index=1} |
| transaction_date | DATE NOT NULL | default Today {no_copy=1; oldfieldname=transaction_date; oldfieldtype=Date; width=50px} |
| amended_from | VARCHAR(140) | FK → opportunity {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1; width=150px} |
| lost_reasons | Table MultiSelect | Child rows → `opportunity_lost_reason_detail` {depends_on=eval:doc.status==="Lost"; read_only=1} |
| first_response_time | INT | First Response Time {bold=1; no_copy=1; read_only=1} |
| language | VARCHAR(140) | FK → language |
| base_opportunity_amount | DECIMAL(18,6) | Opportunity Amount (Company Currency) {print_hide=1; read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| conversion_rate | DECIMAL(18,6) | Exchange Rate |
| competitors | Table MultiSelect | Child rows → `competitor_detail` {read_only=1} |
| no_of_employees | VARCHAR(140) | one of: 1-10, 11-50, 51-200, 201-500, 501-1000, 1000+ |
| annual_revenue | DECIMAL(18,6) | Annual Revenue |
| industry | VARCHAR(140) | FK → industry_type |
| market_segment | VARCHAR(140) | FK → market_segment |
| opportunity_owner | VARCHAR(140) | FK → user |
| website | VARCHAR(140) | Website |
| whatsapp | VARCHAR(140) | WhatsApp |
| phone | VARCHAR(140) | Phone |
| phone_ext | VARCHAR(140) | Phone Ext. |
| job_title | VARCHAR(140) | Job Title |
| notes | Table | Child rows → `crm_note` {no_copy=1} |
| city | VARCHAR(140) | City |
| state | VARCHAR(140) | State/Province |
| country | VARCHAR(140) | FK → country |
| utm_source | VARCHAR(140) | FK → utm_source {oldfieldname=source; oldfieldtype=Select; print_hide=1} |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {oldfieldname=campaign; oldfieldtype=Link; print_hide=1} |
| utm_medium | VARCHAR(140) | FK → utm_medium {print_hide=1} |
| utm_content | VARCHAR(140) | Content {print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (32) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break0 | Column Break |  |
| section_break_14 | Section Break | Opportunity Value |
| column_break_17 | Column Break |  |
| items_section | Tab Break | Items |
| contact_info | Tab Break | Contacts |
| column_break3 | Column Break |  |
| more_info | Section Break | More Information |
| column_break1 | Column Break |  |
| section_break_32 | Section Break |  |
| column_break_33 | Column Break |  |
| lost_detail_section | Section Break | Lost Reasons |
| column_break_56 | Column Break |  |
| column_break_10 | Column Break |  |
| organization_details_section | Section Break | Organization |
| column_break_23 | Column Break |  |
| address_contact_section | Section Break | Address & Contact |
| column_break_36 | Column Break |  |
| column_break_22 | Column Break |  |
| column_break_31 | Column Break |  |
| primary_contact_section | Section Break | Primary Contact |
| column_break_54 | Column Break |  |
| dashboard_tab | Tab Break | Connections |
| notes_tab | Tab Break | Comments |
| notes_html | HTML | Notes HTML |
| activities_tab | Tab Break | Activities |
| address_html | HTML | Address HTML |
| contact_html | HTML | Contact HTML |
| open_activities_html | HTML | Open Activities HTML |
| all_activities_section | Section Break | All Activities |
| all_activities_html | HTML | All Activities HTML |
| column_break_emai | Column Break |  |
| utm_analytics_section | Section Break | Analytics |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_opportunity_name (name)
- INDEX ix_opportunity_opportunity_from (name, opportunity_from)
- INDEX ix_opportunity_opportunity_type (name, opportunity_type)
- INDEX ix_opportunity_currency (name, currency)
- INDEX ix_opportunity_sales_stage (name, sales_stage)
- INDEX ix_opportunity_customer_address (name, customer_address)
- INDEX ix_opportunity_territory (name, territory)
- INDEX ix_opportunity_territory_search (territory)
- INDEX ix_opportunity_customer_group (name, customer_group)
- INDEX ix_opportunity_customer_group_search (customer_group)
- INDEX ix_opportunity_contact_person (name, contact_person)
- INDEX ix_opportunity_company (name, company)
- INDEX ix_opportunity_company_search (company)
- INDEX ix_opportunity_amended_from (name, amended_from)
- INDEX ix_opportunity_language (name, language)
- INDEX ix_opportunity_industry (name, industry)
- INDEX ix_opportunity_market_segment (name, market_segment)
- INDEX ix_opportunity_opportunity_owner (name, opportunity_owner)
- INDEX ix_opportunity_country (name, country)
- INDEX ix_opportunity_utm_source (name, utm_source)
- INDEX ix_opportunity_utm_campaign (name, utm_campaign)
- INDEX ix_opportunity_utm_medium (name, utm_medium)

---

11.12 opportunity_lost_reason

Description: Opportunity Lost Reason — CRM module document. Served by the `crm` microservice. Naming: field:lost_reason. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\opportunity_lost_reason\opportunity_lost_reason.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:lost_reason · `editable_grid`=1 · `icon`=circle-x · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| lost_reason | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_opportunity_lost_reason_name (name)
- UNIQUE INDEX uq_opportunity_lost_reason_lost_reason (lost_reason)

---

11.13 opportunity_type

Description: Opportunity Type — CRM module document. Served by the `crm` microservice. Naming: Prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\opportunity_type\opportunity_type.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=Prompt · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/opportunity_type · `editable_grid`=1 · `icon`=tag · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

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
- UNIQUE INDEX uk_opportunity_type_name (name)

---

11.14 prospect

Description: Prospect — A company you are trying to win as a customer, with its leads.. Served by the `crm` microservice. Naming: field:company_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\prospect\prospect.py` (+ test file)
- class members (11): onload [pending], validate [ported], validate_leads [method (not ported)], get_source_leads [method (not ported)], throw_lead_in_other_prospect [method (not ported)], on_update [pending], on_trash [pending], after_insert [pending], link_with_lead_contact_and_address [method (not ported)], get_notification_email [method (not ported)], set_missing_values [method (not ported)]
- whitelisted server methods (3): make_customer, make_opportunity, get_opportunities
- module functions (1): validate_not_converted

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_rename`=1 · `autoname`=field:company_name · `description`=A company you are trying to win as a customer, with its leads. · `editable_grid`=1 · `grid_page_length`=50 · `icon`=user-round-search · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=company_name · `track_changes`=1

Permissions (3 rows):

| Role | create | email | export | print | read | report | share | write | delete |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company_name | VARCHAR(140) | unique |
| industry | VARCHAR(140) | FK → industry_type {in_standard_filter=1} |
| market_segment | VARCHAR(140) | FK → market_segment |
| customer_group | VARCHAR(140) | FK → customer_group |
| territory | VARCHAR(140) | FK → territory {in_standard_filter=1} |
| no_of_employees | VARCHAR(140) | one of: 1-10, 11-50, 51-200, 201-500, 501-1000, 1000+ |
| annual_revenue | DECIMAL(18,6) | Annual Revenue |
| fax | VARCHAR(140) | Fax |
| website | VARCHAR(140) | Website |
| prospect_owner | VARCHAR(140) | FK → user |
| company | VARCHAR(140) NOT NULL | FK → company |
| opportunities | Table | Child rows → `prospect_opportunity` |
| leads | Table | Child rows → `prospect_lead` |
| notes | Table | Child rows → `crm_note` {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (17) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| leads_section | Tab Break | Leads |
| address_html | HTML | Address HTML |
| contact_html | HTML | Contact HTML |
| notes_section | Tab Break | Comments |
| address_and_contact_section | Section Break | Address |
| column_break_4 | Column Break |  |
| opportunities_tab | Tab Break | Opportunities |
| activities_tab | Tab Break | Activities |
| notes_html | HTML | Notes HTML |
| contacts_tab | Tab Break | Address & Contact |
| column_break_18 | Column Break |  |
| column_break_16 | Column Break |  |
| overview_tab | Tab Break | Overview |
| open_activities_html | HTML | Open Activities HTML |
| all_activities_section | Section Break | All Activities |
| all_activities_html | HTML | All Activities HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_prospect_name (name)
- UNIQUE INDEX uq_prospect_company_name (company_name)
- INDEX ix_prospect_industry (name, industry)
- INDEX ix_prospect_market_segment (name, market_segment)
- INDEX ix_prospect_customer_group (name, customer_group)
- INDEX ix_prospect_territory (name, territory)
- INDEX ix_prospect_prospect_owner (name, prospect_owner)
- INDEX ix_prospect_company (name, company)

---

11.15 sales_stage

Description: Sales Stage — A step in your sales process, like qualification or negotiation.. Served by the `crm` microservice. Naming: field:stage_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\sales_stage\sales_stage.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:stage_name · `description`=A step in your sales process, like qualification or negotiation. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sales_stage · `editable_grid`=1 · `icon`=milestone · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| stage_name | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_stage_name (name)
- UNIQUE INDEX uq_sales_stage_stage_name (stage_name)

---

## Child Tables

11.16 appointment_booking_slots

Description: Appointment Booking Slots — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\appointment_booking_slots\appointment_booking_slots.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| day_of_week | VARCHAR(140) NOT NULL | one of: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| from_time | TIME NOT NULL | From Time  |
| to_time | TIME NOT NULL | To Time |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_appointment_booking_slots_name (name)

---

11.17 availability_of_slots

Description: Availability Of Slots — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\availability_of_slots\availability_of_slots.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| day_of_week | VARCHAR(140) NOT NULL | one of: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| from_time | TIME NOT NULL | From Time |
| to_time | TIME NOT NULL | To Time |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_availability_of_slots_name (name)

---

11.18 campaign_email_schedule

Description: Campaign Email Schedule — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\campaign_email_schedule\campaign_email_schedule.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| send_after_days | INT NOT NULL | Send After (days) |
| email_template | VARCHAR(140) NOT NULL | FK → email_template |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_campaign_email_schedule_name (name)
- INDEX ix_campaign_email_schedule_email_template (name, email_template)

---

11.19 competitor_detail

Description: Competitor Detail — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\competitor_detail\competitor_detail.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| competitor | VARCHAR(140) NOT NULL | FK → competitor |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_competitor_detail_name (name)
- INDEX ix_competitor_detail_competitor (name, competitor)

---

11.20 contract_fulfilment_checklist

Description: Contract Fulfilment Checklist — child table rows embedded in parent documents. Served by the `crm` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2).

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\contract_fulfilment_checklist\contract_fulfilment_checklist.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `is_submittable`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fulfilled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| requirement | VARCHAR(140) | Requirement |
| notes | TEXT | Notes {allow_on_submit=1} |
| amended_from | VARCHAR(140) | FK → contract_fulfilment_checklist {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_notes | Column Break |  |
| sb_notes | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contract_fulfilment_checklist_name (name)
- INDEX ix_contract_fulfilment_checklist_amended_from (name, amended_from)

---

11.21 contract_template_fulfilment_terms

Description: Contract Template Fulfilment Terms — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\contract_template_fulfilment_terms\contract_template_fulfilment_terms.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| requirement | VARCHAR(140) | Requirement |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contract_template_fulfilment_terms_name (name)

---

11.22 crm_note

Description: CRM Note — child table rows embedded in parent documents. Served by the `crm` microservice. Naming: autoincrement.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\crm_note\crm_note.py`

Doc meta: `actions`=[] · `autoname`=autoincrement · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Autoincrement · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| note | TEXT | Note {columns=5} |
| added_by | VARCHAR(140) | FK → user |
| added_on | DATETIME(6) | Added On |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_crm_note_name (name)
- INDEX ix_crm_note_added_by (name, added_by)

---

11.23 frappe_crm_allowed_user

Description: Frappe CRM Allowed User — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\frappe_crm_allowed_user\frappe_crm_allowed_user.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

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
- UNIQUE INDEX uk_frappe_crm_allowed_user_name (name)
- INDEX ix_frappe_crm_allowed_user_user (name, user)

---

11.24 lost_reason_detail

Description: Lost Reason Detail — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\lost_reason_detail\lost_reason_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| lost_reason | VARCHAR(140) | FK → opportunity_lost_reason |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_lost_reason_detail_name (name)
- INDEX ix_lost_reason_detail_lost_reason (name, lost_reason)

---

11.25 opportunity_item

Description: Opportunity Item — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\opportunity_item\opportunity_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {oldfieldname=item_code; oldfieldtype=Link} |
| qty | DECIMAL(18,6) | default 1 {oldfieldname=qty; oldfieldtype=Currency} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1} |
| uom | VARCHAR(140) | FK → uom {oldfieldname=uom; oldfieldtype=Link} |
| item_name | VARCHAR(140) | Item Name {oldfieldname=item_name; oldfieldtype=Data} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate |
| base_amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) {print_hide=1; read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {read_only=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=basic_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| section_break_6 | Section Break | Description |
| column_break_8 | Column Break |  |
| quantity_and_rate_section | Section Break | Quantity and Rate |
| column_break_16 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_opportunity_item_name (name)
- INDEX ix_opportunity_item_item_code (name, item_code)
- INDEX ix_opportunity_item_item_group (name, item_group)
- INDEX ix_opportunity_item_brand (name, brand)
- INDEX ix_opportunity_item_uom (name, uom)

---

11.26 opportunity_lost_reason_detail

Description: Opportunity Lost Reason Detail — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\opportunity_lost_reason_detail\opportunity_lost_reason_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| lost_reason | VARCHAR(140) | FK → opportunity_lost_reason |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_opportunity_lost_reason_detail_name (name)
- INDEX ix_opportunity_lost_reason_detail_lost_reason (name, lost_reason)

---

11.27 prospect_lead

Description: Prospect Lead — child table rows embedded in parent documents. Served by the `crm` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\prospect_lead\prospect_lead.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| lead | VARCHAR(140) NOT NULL | FK → lead {columns=2} |
| lead_name | VARCHAR(140) | Lead Name {columns=2; fetch_from=lead.lead_name; read_only=1} |
| status | VARCHAR(140) | Status {columns=1; fetch_from=lead.status; read_only=1} |
| email | VARCHAR(140) | Email {columns=2; fetch_from=lead.email_id; read_only=1} |
| mobile_no | VARCHAR(140) | Mobile No {columns=2; fetch_from=lead.mobile_no; read_only=1} |
| lead_owner | VARCHAR(140) | Lead Owner {columns=1; fetch_from=lead.lead_owner} |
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
- UNIQUE INDEX uk_prospect_lead_name (name)
- INDEX ix_prospect_lead_lead (name, lead)

---

11.28 prospect_opportunity

Description: Prospect Opportunity — child table rows embedded in parent documents. Served by the `crm` microservice. Naming: autoincrement.

Sensitivity: Internal

Python source: `erpnext\erpnext\crm\doctype\prospect_opportunity\prospect_opportunity.py`

Doc meta: `actions`=[] · `autoname`=autoincrement · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Autoincrement · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| opportunity | VARCHAR(140) | FK → opportunity {columns=2} |
| amount | DECIMAL(18,6) | Amount {columns=2; fetch_from=opportunity.opportunity_amount} |
| stage | VARCHAR(140) | Stage {columns=2; fetch_from=opportunity.sales_stage} |
| probability | DECIMAL(18,6) | Probability {columns=1; fetch_from=opportunity.probability} |
| expected_closing | DATE | Closing {columns=1; fetch_from=opportunity.expected_closing} |
| currency | VARCHAR(140) | FK → currency {fetch_from=opportunity.currency} |
| deal_owner | VARCHAR(140) | Deal Owner {columns=2; fetch_from=opportunity.opportunity_owner} |
| contact_person | VARCHAR(140) | FK → contact {fetch_from=opportunity.contact_person} |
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
- UNIQUE INDEX uk_prospect_opportunity_name (name)
- INDEX ix_prospect_opportunity_opportunity (name, opportunity)
- INDEX ix_prospect_opportunity_currency (name, currency)
- INDEX ix_prospect_opportunity_contact_person (name, contact_person)

---
