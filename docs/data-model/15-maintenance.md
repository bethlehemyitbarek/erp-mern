# SECTION 15: MAINTENANCE — Data Model

> ERPNext-MERN · 5 tables (2 standalone + 3 child)

15.1 maintenance_schedule

Description: Maintenance Schedule — Planned visits to service what a customer bought.. Served by the `maintenance` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\maintenance\doctype\maintenance_schedule\maintenance_schedule.py` (+ test file)
- class members (26): generate_schedule [method (not ported)], validate_end_date_visits [method (not ported)], on_submit [pending], create_schedule_list [method (not ported)], get_holidays [method (not ported)], validate_schedule_date_for_holiday_list [method (not ported)], validate_maintenance_detail [method (not ported)], validate_sales_order [method (not ported)], validate_items_table_change [method (not ported)], validate_no_of_visits [method (not ported)], validate [ported], validate_serial_no_bundle [method (not ported)], on_update [pending], get_serial_nos_with_row_amc_date [method (not ported)], update_amc_date [method (not ported)], validate_serial_no [method (not ported)], get_delivery_dates [method (not ported)], validate_schedule [method (not ported)], check_serial_no_added [method (not ported)], on_cancel [pending], get_other_amc_expiry_dates [method (not ported)], on_trash [pending], get_pending_data [method (not ported)], condition [method (not ported)], update_status_and_detail [method (not ported)], update_serial [method (not ported)]
- whitelisted server methods (2): get_serial_nos_from_schedule, make_maintenance_visit
- module functions (4): validate_serial_no_for_customer, get_legacy_delivery_dates, get_schedule_serial_ids, get_serial_no_query

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Planned visits to service what a customer bought. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/maintenance-schedule · `icon`=calendar-check · `is_submittable`=1 · `links`=[{"group":"Visits","link_doctype":"Maintenance Visit","link_fieldname":"maintenance_schedule"}] · `naming_rule`=By "Naming Series" field · `search_fields`=status,customer,customer_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Maintenance Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Maintenance User |  |  |  |  |  |  | 1 |  |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-MSH-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| customer | VARCHAR(140) | FK → customer {in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Submitted, Cancelled; default Draft {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; read_only=1} |
| transaction_date | DATE NOT NULL | Transaction Date {oldfieldname=transaction_date; oldfieldtype=Date} |
| items | Table | Child rows → `maintenance_schedule_item` {oldfieldname=item_maintenance_detail; oldfieldtype=Table} |
| schedules | Table | Child rows → `maintenance_schedule_detail` {oldfieldname=schedules; oldfieldtype=Table} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; depends_on=customer; in_global_search=1; oldfieldname=customer_name; oldfieldtype=Data; read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {depends_on=customer; print_hide=1} |
| contact_mobile | VARCHAR(140) | Mobile No {depends_on=customer; read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {depends_on=customer; print_hide=1; read_only=1} |
| contact_display | TEXT | Contact {in_global_search=1; read_only=1} |
| customer_address | VARCHAR(140) | FK → address {depends_on=customer; print_hide=1} |
| address_display | TEXT | Address {read_only=1} |
| territory | VARCHAR(140) | FK → territory {depends_on=customer; oldfieldname=territory; oldfieldtype=Link} |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=customer} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1} |
| amended_from | VARCHAR(140) | FK → maintenance_schedule {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_details | Section Break | fa fa-user |
| column_break0 | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| schedule | Section Break | Schedule |
| generate_schedule | Button | Generate Schedule |
| contact_info | Section Break | Contact Info |
| column_break_17 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_maintenance_schedule_name (name)
- INDEX ix_maintenance_schedule_customer (name, customer)
- INDEX ix_maintenance_schedule_customer_search (customer)
- INDEX ix_maintenance_schedule_contact_person (name, contact_person)
- INDEX ix_maintenance_schedule_customer_address (name, customer_address)
- INDEX ix_maintenance_schedule_territory (name, territory)
- INDEX ix_maintenance_schedule_customer_group (name, customer_group)
- INDEX ix_maintenance_schedule_company (name, company)
- INDEX ix_maintenance_schedule_amended_from (name, amended_from)

---

15.2 maintenance_visit

Description: Maintenance Visit — A visit to service or repair what a customer bought.. Served by the `maintenance` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\maintenance\doctype\maintenance_visit\maintenance_visit.py` (+ test file)
- class members (17): validate_serial_no [method (not ported)], validate_purpose_table [method (not ported)], get_schedule_details [method (not ported)], validate_maintenance_date [method (not ported)], validate_schedule_details [method (not ported)], validate_schedule_customer [method (not ported)], validate_warranty_claims [method (not ported)], validate_schedule_rows [method (not ported)], validate [ported], update_status_and_actual_date [method (not ported)], get_submitted_schedule_visits [method (not ported)], update_customer_issue [method (not ported)], is_superseded_by_completed_visit [method (not ported)], check_if_last_visit [method (not ported)], on_submit [pending], on_cancel [pending], on_update [pending]
- module functions (5): get_user_of_sales_person, was_delivered_to, has_delivery_to, get_bundle_deliveries, get_legacy_deliveries

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=A visit to service or repair what a customer bought. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/maintenance-visit · `icon`=wrench · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `search_fields`=status,maintenance_type,customer,customer_name,mntc_date,company · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Maintenance Manager |  |  | 1 |  |  |  | 1 |  |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-MVS-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer {in_global_search=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; in_global_search=1; read_only=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_display | TEXT | Contact {in_global_search=1; read_only=1} |
| contact_mobile | VARCHAR(140) | Mobile No {read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {read_only=1} |
| mntc_date | DATE NOT NULL | default Today {no_copy=1; oldfieldname=mntc_date; oldfieldtype=Date} |
| mntc_time | TIME | Maintenance Time {no_copy=1; oldfieldname=mntc_time; oldfieldtype=Time} |
| completion_status | VARCHAR(140) NOT NULL | one of: , Partially Completed, Fully Completed {in_standard_filter=1; oldfieldname=completion_status; oldfieldtype=Select} |
| maintenance_type | VARCHAR(140) NOT NULL | one of: , Scheduled, Unscheduled, Breakdown; default Unscheduled {in_standard_filter=1; oldfieldname=maintenance_type; oldfieldtype=Select} |
| purposes | Table | Child rows → `maintenance_visit_purpose` {oldfieldname=maintenance_visit_details; oldfieldtype=Table} |
| customer_feedback | TEXT | Customer Feedback {oldfieldname=customer_feedback; oldfieldtype=Small Text} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Cancelled, Submitted; default Draft {no_copy=1; oldfieldname=status; oldfieldtype=Data; read_only=1} |
| amended_from | VARCHAR(140) | FK → maintenance_visit {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1; width=150px} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Select; print_hide=1; remember_last_selected_value=1} |
| customer_address | VARCHAR(140) | FK → address {print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| territory | VARCHAR(140) | FK → territory {print_hide=1} |
| customer_group | VARCHAR(140) | FK → customer_group {print_hide=1} |
| maintenance_schedule | VARCHAR(140) | FK → maintenance_schedule {read_only=1} |
| maintenance_schedule_detail | VARCHAR(140) | FK → maintenance_schedule_detail |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_details | Section Break | fa fa-user |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| maintenance_details | Section Break | fa fa-wrench |
| column_break_14 | Column Break |  |
| section_break0 | Section Break | fa fa-wrench |
| more_info | Section Break | More Information |
| col_break3 | Column Break |  |
| contact_info_section | Section Break | Contact Info |
| col_break4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_maintenance_visit_name (name)
- INDEX ix_maintenance_visit_customer (name, customer)
- INDEX ix_maintenance_visit_amended_from (name, amended_from)
- INDEX ix_maintenance_visit_company (name, company)
- INDEX ix_maintenance_visit_customer_address (name, customer_address)
- INDEX ix_maintenance_visit_contact_person (name, contact_person)
- INDEX ix_maintenance_visit_territory (name, territory)
- INDEX ix_maintenance_visit_customer_group (name, customer_group)
- INDEX ix_maintenance_visit_maintenance_schedule (name, maintenance_schedule)
- INDEX ix_maintenance_visit_maintenance_schedule_detail (name, maintenance_schedule_detail)

---

## Child Tables

15.3 maintenance_schedule_detail

Description: Maintenance Schedule Detail — child table rows embedded in parent documents. Served by the `maintenance` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\maintenance\doctype\maintenance_schedule_detail\maintenance_schedule_detail.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {columns=2; oldfieldname=item_code; oldfieldtype=Link; read_only=1; search_index=1} |
| item_name | VARCHAR(140) | Item Name {in_global_search=1; oldfieldname=item_name; oldfieldtype=Data; read_only=1} |
| scheduled_date | DATE NOT NULL | Scheduled Date {columns=2; oldfieldname=scheduled_date; oldfieldtype=Date; search_index=1} |
| actual_date | DATE | Actual Date {no_copy=1; oldfieldname=actual_date; oldfieldtype=Date; print_hide=1; read_only=1; report_hide=1} |
| sales_person | VARCHAR(140) | FK → sales_person {allow_on_submit=1; columns=2; oldfieldname=incharge_name; oldfieldtype=Link; read_only_depends_on=eval:doc.completion_status != "Pending"} |
| serial_no | TEXT | Serial No {oldfieldname=serial_no; oldfieldtype=Small Text; print_width=160px; read_only=1; width=160px} |
| completion_status | VARCHAR(140) | one of: Pending, Partially Completed, Fully Completed; default Pending {allow_on_submit=1; columns=2} |
| item_reference | VARCHAR(140) | FK → maintenance_schedule_item {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_10 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_maintenance_schedule_detail_name (name)
- INDEX ix_maintenance_schedule_detail_item_code (name, item_code)
- INDEX ix_maintenance_schedule_detail_item_code_search (item_code)
- INDEX ix_maintenance_schedule_detail_scheduled_date_search (scheduled_date)
- INDEX ix_maintenance_schedule_detail_sales_person (name, sales_person)
- INDEX ix_maintenance_schedule_detail_item_reference (name, item_reference)

---

15.4 maintenance_schedule_item

Description: Maintenance Schedule Item — child table rows embedded in parent documents. Served by the `maintenance` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\maintenance\doctype\maintenance_schedule_item\maintenance_schedule_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=2; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| item_name | VARCHAR(140) | Item Name {columns=1; fetch_from=item_code.item_name; in_global_search=1; oldfieldname=item_name; oldfieldtype=Data; read_only=1} |
| description | TEXT | Description {fetch_from=item_code.description; oldfieldname=description; oldfieldtype=Data; print_width=300px; read_only=1; width=300px} |
| start_date | DATE NOT NULL | Start Date {columns=2; oldfieldname=start_date; oldfieldtype=Date; search_index=1} |
| end_date | DATE NOT NULL | End Date {columns=2; oldfieldname=end_date; oldfieldtype=Date; search_index=1} |
| periodicity | VARCHAR(140) | one of: , Weekly, Monthly, Quarterly, Half Yearly, Yearly, Random {columns=1; oldfieldname=periodicity; oldfieldtype=Select} |
| no_of_visits | INT NOT NULL | No of Visits {columns=1; oldfieldname=no_of_visits; oldfieldtype=Int} |
| sales_person | VARCHAR(140) | FK → sales_person {oldfieldname=incharge_name; oldfieldtype=Link} |
| serial_no | TEXT | Serial No {oldfieldname=serial_no; oldfieldtype=Small Text; read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {no_copy=1; oldfieldname=prevdoc_docname; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| schedule_details | Section Break |  |
| reference | Section Break | Reference |
| column_break_4 | Column Break |  |
| column_break_10 | Column Break |  |
| column_break_ugqr | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_maintenance_schedule_item_name (name)
- INDEX ix_maintenance_schedule_item_item_code (name, item_code)
- INDEX ix_maintenance_schedule_item_item_code_search (item_code)
- INDEX ix_maintenance_schedule_item_start_date_search (start_date)
- INDEX ix_maintenance_schedule_item_end_date_search (end_date)
- INDEX ix_maintenance_schedule_item_sales_person (name, sales_person)
- INDEX ix_maintenance_schedule_item_sales_order (name, sales_order)
- INDEX ix_maintenance_schedule_item_sales_order_search (sales_order)
- INDEX ix_maintenance_schedule_item_serial_and_batch_bundle (name, serial_and_batch_bundle)

---

15.5 maintenance_visit_purpose

Description: Maintenance Visit Purpose — child table rows embedded in parent documents. Served by the `maintenance` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\maintenance\doctype\maintenance_visit_purpose\maintenance_visit_purpose.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {oldfieldname=item_code; oldfieldtype=Link} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; in_global_search=1; oldfieldname=item_name; oldfieldtype=Data; read_only=1} |
| serial_no | VARCHAR(140) | FK → serial_no {oldfieldname=serial_no; oldfieldtype=Small Text} |
| description | TEXT | Description {fetch_from=item_code.description; fetch_if_empty=1; oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| service_person | VARCHAR(140) NOT NULL | FK → sales_person {oldfieldname=service_person; oldfieldtype=Link} |
| work_done | TEXT NOT NULL | Work Done {oldfieldname=work_done; oldfieldtype=Small Text} |
| prevdoc_doctype | VARCHAR(140) | FK → doctype |
| prevdoc_docname | VARCHAR(140) | FK via prevdoc_doctype |
| maintenance_schedule_detail | VARCHAR(140) | Maintenance Schedule Detail |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| work_details | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_maintenance_visit_purpose_name (name)
- INDEX ix_maintenance_visit_purpose_item_code (name, item_code)
- INDEX ix_maintenance_visit_purpose_serial_no (name, serial_no)
- INDEX ix_maintenance_visit_purpose_service_person (name, service_person)
- INDEX ix_maintenance_visit_purpose_prevdoc_doctype (name, prevdoc_doctype)

---
