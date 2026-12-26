# SECTION 4: SELLING — Data Model

> ERPNext-MERN · 20 tables (12 standalone + 8 child)

4.1 customer

Description: Customer — A company or person you sell goods or services to.. Served by the `selling` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\customer\customer.py` (+ test file)
- class members (34): onload [pending], load_dashboard_info [method (not ported)], before_save [pending], autoname [pending], get_customer_name [method (not ported)], after_insert [pending], validate [ported], validate_lead_not_converted [method (not ported)], get_customer_group_details [method (not ported)], check_customer_group_change [method (not ported)], validate_default_bank_account [method (not ported)], validate_internal_customer [method (not ported)], validate_primary_contact_and_address [method (not ported)], is_linked_to_self [method (not ported)], on_update [pending], add_role_for_user [method (not ported)], update_customer_groups [method (not ported)], create_primary_contact [method (not ported)], lead_has_contact [method (not ported)], create_primary_address [method (not ported)], update_lead_status [method (not ported)], link_lead_records [method (not ported)], link_address_and_contact [method (not ported)], copy_communication [method (not ported)], validate_name_with_customer_group [method (not ported)], validate_prospect_not_converted [method (not ported)], validate_customer_group [method (not ported)], validate_duplicate_credit_limit_company [method (not ported)], validate_credit_limit_on_change [method (not ported)], on_trash [pending], before_rename [pending], after_rename [pending], set_loyalty_program [method (not ported)], get_notification_email [method (not ported)]
- whitelisted server methods (2): get_loyalty_programs, send_emails
- module functions (16): get_nested_links, is_customer_blocked, check_credit_limit, get_credit_controller_users, check_overdue_billing_threshold, get_overdue_billing_threshold, get_customer_overdue_amount, get_outstanding_invoices_for_customer, get_past_due_payable_amounts, get_overdue_portion, get_customer_outstanding, get_sales_order_outstanding, get_credit_limit, is_sales_order_credit_check_bypassed, get_credit_limit_settings, get_customer_primary

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=A company or person you sell goods or services to. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/customer · `icon`=user-round · `image_field`=image · `index_web_pages_for_search`=1 · `links`=[{"group":"Allowed Items","link_doctype":"Party Specific Item","link_fieldname":"party"}] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=customer_group,territory, mobile_no,primary_address, alias · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=customer_name · `track_changes`=1

Permissions (22 rows):

| Role | create | email | print | read | report | share | write | delete | export | import | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Sales Manager |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Sales Master Manager |  |  |  | 1 |  |  | 1 |  |  |  | 1 |  |
| Stock User |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Stock Manager |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Accounts User |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Accounts Manager |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Employee |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Fulfillment User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| HR User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Projects Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Support Team |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: CUST-.YYYY.- {no_copy=1; set_only_once=1} |
| customer_name | VARCHAR(140) NOT NULL | Customer Name {bold=1; in_global_search=1; no_copy=1; oldfieldname=customer_name; oldfieldtype=Data; search_index=1} |
| gender | VARCHAR(140) | FK → gender {depends_on=eval:doc.customer_type == 'Individual'} |
| customer_type | VARCHAR(140) NOT NULL | one of: Company, Individual, Partnership; default Company {oldfieldname=customer_type; oldfieldtype=Select} |
| default_bank_account | VARCHAR(140) | FK → bank_account; Pre-filled on payment entries for this customer. Must be a company account. {show_description_on_click=1} |
| lead_name | VARCHAR(140) | FK → lead {no_copy=1; oldfieldname=lead_name; oldfieldtype=Link; print_hide=1; read_only=1; report_hide=1} |
| image | VARCHAR(500) | Image {print_hide=1} |
| account_manager | VARCHAR(140) | FK → user |
| customer_group | VARCHAR(140) | FK → customer_group {in_import_template=1; in_standard_filter=1; link_filters=[["Customer Group", "is_group", "=", 0]]; oldfieldname=customer_group; oldfieldtype=Link; search_index=1} |
| territory | VARCHAR(140) | FK → territory {in_import_template=1; in_standard_filter=1; oldfieldname=territory; oldfieldtype=Link; print_hide=1} |
| tax_id | VARCHAR(140) | Tax ID {in_global_search=1; in_import_template=1} |
| tax_category | VARCHAR(140) | FK → tax_category; Controls which tax template is auto-applied when this customer is selected on a transaction. {in_import_template=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | Blocks this customer from being used on any new transaction.; default 0 {show_description_on_click=1} |
| is_internal_customer | TINYINT(1) NOT NULL DEFAULT 0 | Mark if this customer represents an internal company. Enables inter-company transactions.; default 0 |
| represents_company | VARCHAR(140) | FK → company; Select the related company that this Customer represents for inter-company transactions.; unique {depends_on=is_internal_customer; ignore_user_permissions=1; show_description_on_click=1} |
| companies | Table | Child rows → `allowed_to_transact_with` {depends_on=eval: doc.is_internal_customer && doc.represents_company} |
| default_currency | VARCHAR(140) | FK → currency; All invoices and orders for this customer will be created in this currency. {ignore_user_permissions=1; in_import_template=1; no_copy=1; show_description_on_click=1} |
| default_price_list | VARCHAR(140) | FK → price_list; Fetched automatically on sales orders and invoices for this customer. {ignore_user_permissions=1; in_import_template=1; link_filters=[["Price List", "selling", "=", 1]]; show_description_on_click=1} |
| language | VARCHAR(140) | FK → language |
| website | VARCHAR(140) | Website |
| customer_primary_contact | VARCHAR(140) | FK → contact; Reselect, if the chosen contact is edited after save {no_copy=1; show_on_timeline=1} |
| customer_primary_address | VARCHAR(140) | FK → address; Reselect, if the chosen address is edited after save {no_copy=1; show_on_timeline=1} |
| primary_address | TEXT | Primary Address {no_copy=1; read_only=1} |
| accounts | Table | Child rows → `party_account` {show_description_on_click=1} |
| payment_terms | VARCHAR(140) | FK → payment_terms_template; Defines when payment is due (e.g. Net 30, 50% advance). Applied automatically on invoices for this customer. {in_import_template=1; show_description_on_click=1} |
| customer_details | TEXT | Internal notes about this customer. Not visible on transactions or the portal. {oldfieldname=customer_details; oldfieldtype=Code} |
| market_segment | VARCHAR(140) | FK → market_segment; Classify the type of market this customer belongs to, used for sales analysis and targeting. {show_description_on_click=1} |
| industry | VARCHAR(140) | FK → industry_type |
| is_frozen | TINYINT(1) NOT NULL DEFAULT 0 | Blocks new transactions and further accounting entries on this customer's account. Only users with the role set in Company's "Roles Allowed to Set and Edit Frozen Account Entries" can transact.; default 0 {show_description_on_click=1} |
| on_hold | TINYINT(1) NOT NULL DEFAULT 0 | Blocks saving or submitting Sales Orders, Delivery Notes, Sales Invoices and POS Invoices for this customer.; default 0 {show_description_on_click=1} |
| release_date | DATE | Leave blank if the Customer is blocked indefinitely {depends_on=eval:doc.on_hold} |
| loyalty_program | VARCHAR(140) | FK → loyalty_program; Loyalty scheme this customer earns points under. Auto-assigned if a matching program exists. {no_copy=1} |
| loyalty_program_tier | VARCHAR(140) | Current tier based on accumulated points. Updated automatically on each invoice. {no_copy=1; read_only=1} |
| default_sales_partner | VARCHAR(140) | FK → sales_partner {ignore_user_permissions=1; oldfieldname=default_sales_partner; oldfieldtype=Link} |
| default_commission_rate | DECIMAL(18,6) | Commission Rate {oldfieldname=default_commission_rate; oldfieldtype=Currency} |
| sales_team | Table | Child rows → `sales_team` {oldfieldname=sales_team; oldfieldtype=Table} |
| customer_pos_id | VARCHAR(140) | Customer POS ID {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| credit_limits | Table | Child rows → `customer_credit_limit` {show_description_on_click=1} |
| so_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| dn_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category; TDS/TCS is calculated at the rate defined here on every payment from this customer. |
| opportunity_name | VARCHAR(140) | FK → opportunity {no_copy=1; print_hide=1; read_only=1} |
| restrict_to_companies | TINYINT(1) NOT NULL DEFAULT 0 | If checked, this Customer is only available for transactions in the companies listed below.; default 0 {permlevel=1} |
| allowed_companies | Table MultiSelect | Child rows → `company_restriction` {depends_on=eval:doc.restrict_to_companies; mandatory_depends_on=eval:doc.restrict_to_companies; permlevel=1} |
| portal_users | Table | Child rows → `portal_user` |
| prospect_name | VARCHAR(140) | FK → prospect {no_copy=1; print_hide=1; read_only=1} |
| supplier_numbers | Table | Child rows → `supplier_number_at_customer` |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group; Select the group first to filter the applicable withholding categories below. |
| alias | VARCHAR(140) | unique {in_global_search=1; no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (52) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| overview_tab | Tab Break | Overview |
| overview_html | HTML | Overview HTML |
| details_tab | Tab Break | Details |
| basic_info | Section Break | fa fa-user |
| column_break0 | Column Break |  |
| address_contacts | Section Break | fa fa-map-marker |
| address_html | HTML | Address HTML |
| column_break1 | Column Break |  |
| contact_html | HTML | Contact HTML |
| primary_address_and_contact_detail | Section Break | Primary Address and Contact |
| mobile_no | Read Only | Mobile No |
| email_id | Read Only | Email Id |
| column_break_26 | Column Break |  |
| default_receivable_accounts | Section Break |  |
| credit_limit_section | Section Break |  |
| block_customer_section | Section Break | Block Customer |
| sales_team_section | Section Break | Sales Partner |
| contact_and_address_tab | Tab Break | Address & Contact |
| settings_tab | Tab Break | Settings |
| company_restrictions_section | Section Break | Company Restrictions |
| sales_team_tab | Tab Break | Sales Team |
| column_break_66 | Column Break |  |
| column_break_21 | Column Break |  |
| column_break_53 | Column Break |  |
| loyalty_points_tab | Section Break | Loyalty Points |
| taxation_section | Section Break |  |
| accounting_tab | Tab Break | Accounting |
| tax_tab | Tab Break | Tax |
| internal_customer_section | Section Break | Internal Customer Accounting |
| column_break_54 | Column Break |  |
| portal_users_tab | Tab Break | Portal Users |
| column_break_nwor | Column Break |  |
| first_name | Read Only | First Name |
| last_name | Read Only | Last Name |
| more_info_tab | Tab Break | More Info |
| references_section | Section Break | References |
| column_break_wlbg | Column Break |  |
| section_break_objq | Section Break |  |
| column_break_hdmn | Column Break |  |
| connections_tab | Tab Break | Connections |
| supplier_numbers_section | Section Break |  |
| section_break_hwkr | Section Break | Defaults |
| column_break_yvyu | Column Break |  |
| default_accounts_column | Column Break |  |
| supplier_numbers_column | Column Break |  |
| section_break_nrvh | Section Break |  |
| credit_limit_column | Column Break |  |
| section_break_ario | Section Break |  |
| items_tab | Tab Break | Items |
| frequently_bought_html | HTML | Frequently Bought HTML |
| party_specific_items_section | Section Break |  |
| party_specific_items_html | HTML | Party Specific Items HTML |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customer_name (name)
- INDEX ix_customer_customer_name_search (customer_name)
- INDEX ix_customer_gender (name, gender)
- INDEX ix_customer_default_bank_account (name, default_bank_account)
- INDEX ix_customer_lead_name (name, lead_name)
- INDEX ix_customer_account_manager (name, account_manager)
- INDEX ix_customer_customer_group (name, customer_group)
- INDEX ix_customer_customer_group_search (customer_group)
- INDEX ix_customer_territory (name, territory)
- INDEX ix_customer_tax_category (name, tax_category)
- INDEX ix_customer_represents_company (name, represents_company)
- UNIQUE INDEX uq_customer_represents_company (represents_company)
- INDEX ix_customer_default_currency (name, default_currency)
- INDEX ix_customer_default_price_list (name, default_price_list)
- INDEX ix_customer_language (name, language)
- INDEX ix_customer_customer_primary_contact (name, customer_primary_contact)
- INDEX ix_customer_customer_primary_address (name, customer_primary_address)
- INDEX ix_customer_payment_terms (name, payment_terms)
- INDEX ix_customer_market_segment (name, market_segment)
- INDEX ix_customer_industry (name, industry)
- INDEX ix_customer_loyalty_program (name, loyalty_program)
- INDEX ix_customer_default_sales_partner (name, default_sales_partner)
- INDEX ix_customer_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_customer_opportunity_name (name, opportunity_name)
- INDEX ix_customer_prospect_name (name, prospect_name)
- INDEX ix_customer_tax_withholding_group (name, tax_withholding_group)
- UNIQUE INDEX uq_customer_alias (alias)

---

4.2 delivery_schedule_item

Description: Delivery Schedule Item — Selling module document. Served by the `selling` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\delivery_schedule_item\delivery_schedule_item.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=item_code

Permissions (3 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {read_only=1} |
| qty | DECIMAL(18,6) | Qty {read_only=1} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {precision=9; read_only=1} |
| stock_qty | DECIMAL(18,6) | Stock Qty {read_only=1} |
| delivery_date | DATE | Delivery Date {read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {read_only=1; search_index=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {read_only=1; search_index=1} |
| warehouse | VARCHAR(140) | FK → warehouse {read_only=1} |
| uom | VARCHAR(140) | FK → uom {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_sfve | Column Break |  |
| section_break_gttb | Section Break |  |
| column_break_gsks | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_delivery_schedule_item_name (name)
- INDEX ix_delivery_schedule_item_item_code (name, item_code)
- INDEX ix_delivery_schedule_item_sales_order (name, sales_order)
- INDEX ix_delivery_schedule_item_sales_order_search (sales_order)
- INDEX ix_delivery_schedule_item_sales_order_item_search (sales_order_item)
- INDEX ix_delivery_schedule_item_warehouse (name, warehouse)
- INDEX ix_delivery_schedule_item_uom (name, uom)
- INDEX ix_delivery_schedule_item_stock_uom (name, stock_uom)

---

4.3 industry_type

Description: Industry Type — Selling module document. Served by the `selling` microservice. Naming: field:industry. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\industry_type\industry_type.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:industry · `document_type`=Setup · `icon`=factory · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `translated_doctype`=1

Permissions (3 rows):

| Role | create | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  | 1 | 1 | 1 | 1 |  |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| industry | VARCHAR(140) NOT NULL | unique {oldfieldname=industry; oldfieldtype=Data} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_industry_type_name (name)
- UNIQUE INDEX uq_industry_type_industry (industry)

---

4.4 installation_note

Description: Installation Note — Selling module document. Served by the `selling` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\installation_note\installation_note.py` (+ test file)
- class members (13): __init__ [method (not ported)], validate [ported], validate_with_previous_doc [method (not ported)], validate_prevdoc_references [method (not ported)], is_serial_no_added [method (not ported)], get_prevdoc_serial_no [method (not ported)], is_serial_no_match [method (not ported)], validate_serial_no [method (not ported)], validate_installation_date [method (not ported)], check_item_table [method (not ported)], on_update [pending], on_submit [pending], on_cancel [pending]

Doc meta: `actions`=[] · `autoname`=naming_series: · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/installation-note · `icon`=wrench · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  |  |  |  |  | 1 | 1 |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-INS-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; set_only_once=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer {in_global_search=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| customer_address | VARCHAR(140) | FK → address {depends_on=customer; print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {depends_on=customer; print_hide=1} |
| customer_name | VARCHAR(140) | Name {bold=1; oldfieldname=customer_name; oldfieldtype=Data; read_only=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_display | TEXT | Contact {in_global_search=1; read_only=1} |
| contact_mobile | TEXT | Mobile No {depends_on=customer; in_global_search=1; read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {depends_on=customer; print_hide=1; read_only=1} |
| territory | VARCHAR(140) NOT NULL | FK → territory {depends_on=customer; print_hide=1; search_index=1} |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=customer; print_hide=1} |
| inst_date | DATE NOT NULL | Installation Date {oldfieldname=inst_date; oldfieldtype=Date; search_index=1} |
| inst_time | TIME | Installation Time {oldfieldname=inst_time; oldfieldtype=Time} |
| status | VARCHAR(140) NOT NULL | one of: Draft, Submitted, Cancelled; default Draft {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Select; print_hide=1; remember_last_selected_value=1} |
| amended_from | VARCHAR(140) | FK → installation_note {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1} |
| remarks | TEXT | Remarks {oldfieldname=remarks; oldfieldtype=Small Text; print_hide=1} |
| items | Table | Child rows → `installation_note_item` {oldfieldname=installed_item_details; oldfieldtype=Table} |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| installation_note | Section Break | Installation Note |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| item_details | Section Break | Simple |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_installation_note_name (name)
- INDEX ix_installation_note_customer (name, customer)
- INDEX ix_installation_note_customer_search (customer)
- INDEX ix_installation_note_customer_address (name, customer_address)
- INDEX ix_installation_note_contact_person (name, contact_person)
- INDEX ix_installation_note_territory (name, territory)
- INDEX ix_installation_note_territory_search (territory)
- INDEX ix_installation_note_customer_group (name, customer_group)
- INDEX ix_installation_note_inst_date_search (inst_date)
- INDEX ix_installation_note_company (name, company)
- INDEX ix_installation_note_amended_from (name, amended_from)
- INDEX ix_installation_note_project (name, project)

---

4.5 party_specific_item

Description: Party Specific Item — Selling module document. Served by the `selling` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\party_specific_item\party_specific_item.py` (+ test file)
- class members (1): validate [ported]
- whitelisted server methods (2): get_frequently_ordered_items, get_party_specific_items
- module functions (11): get_allowed_items_condition, get_rules_condition, get_item_group_subtree_query, party_item_query, get_party_rules, get_group_ancestors, validate_party, get_items_ranked_by_orders, get_order_history, get_order_hint, count_rule_items

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/party_specific_item · `editable_grid`=1 · `icon`=package · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=party · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| party_type | VARCHAR(140) NOT NULL | one of: Customer, Customer Group, Supplier, Supplier Group |
| party | VARCHAR(140) NOT NULL | FK via party_type |
| restrict_based_on | VARCHAR(140) NOT NULL | one of: Item, Item Group, Brand |
| based_on_value | VARCHAR(140) NOT NULL | FK via restrict_based_on |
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
- UNIQUE INDEX uk_party_specific_item_name (name)

---

4.6 product_bundle

Description: Product Bundle — Sells several items together as one item.. Served by the `selling` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\product_bundle\product_bundle.py` (+ test file)
- class members (13): autoname [pending], validate [ported], on_submit [pending], on_cancel [pending], on_update_after_submit [pending], make_active [method (not ported)], on_trash [pending], validate_main_item [method (not ported)], validate_child_items [method (not ported)], validate_not_nested [method (not ported)], validate_child_items_uom [method (not ported)], validate_child_items_qty_non_zero [method (not ported)], post_process [method (not ported)]
- whitelisted server methods (1): make_new_version
- module functions (4): build_bundle_name, get_next_version_index, get_active_product_bundle, get_new_item_code

Doc meta: `actions`=[] · `allow_import`=1 · `description`=Sells several items together as one item. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/product-bundle · `icon`=boxes · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `search_fields`=new_item_code,description · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (9 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| new_item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; in_standard_filter=1; no_copy=1; oldfieldname=new_item_code; oldfieldtype=Data} |
| description | VARCHAR(140) | Description |
| items | Table | Child rows → `product_bundle_item` {oldfieldname=sales_bom_items; oldfieldtype=Table} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | Only one version of a Product Bundle can be active at a time for a given Parent Item. Activating a version deactivates the previously active one.; default 1 {allow_on_submit=1; no_copy=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | A disabled Product Bundle cannot be selected in transactions.; default 0 {allow_on_submit=1; in_standard_filter=1; no_copy=1} |
| amended_from | VARCHAR(140) | FK → product_bundle {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| basic_section | Section Break |  |
| item_section | Section Break | Items |
| section_break_4 | Section Break |  |
| about | HTML | <h3>About Product Bundle</h3>  <p>Aggregate group of <b>Items</b> into another <b>Item</b>. This is useful if you are bundling a certain <b>Items</b> into a package and you maintain stock of the packed <b>Items</b> and not the aggregate <b>Item</b>.</p> <p>The package <b>Item</b> will have <code>Is Stock Item</code> as <b>No</b> and <code>Is Sales Item</code> as <b>Yes</b>.</p> <h4>Example:</h4> <p>If you are selling Laptops and Backpacks separately and have a special price if the customer buys both, then the Laptop + Backpack will be a new Product Bundle Item.</p> |
| column_break_eonk | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_product_bundle_name (name)
- INDEX ix_product_bundle_new_item_code (name, new_item_code)
- INDEX ix_product_bundle_amended_from (name, amended_from)

---

4.7 proforma_invoice

Description: Proforma Invoice — Selling module document. Served by the `selling` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\proforma_invoice\proforma_invoice.py` (+ test file)
- class members (18): validate [ported], validate_sales_order [method (not ported)], validate_duplicate_lines [method (not ported)], set_item_values [method (not ported)], set_rate_and_amount [method (not ported)], validate_amended_doc [method (not ported)], before_submit [method (not ported)], on_submit [pending], on_cancel [pending], set_total_qty [method (not ported)], clear_generated_values [method (not ported)], generate_and_attach_pdf [method (not ported)], render_pdf [method (not ported)], get_sales_order_copy [method (not ported)], get_order_share [method (not ported)], get_email_content [method (not ported)], __init__ [method (not ported)], calculate_item_values [method (not ported)]
- whitelisted server methods (3): get_sales_order_items, make_proforma_invoice, send_proforma_email
- module functions (4): get_proformed_totals, set_proforma_line, prorate_fixed_charges, validate_feature_enabled

Doc meta: `actions`=[] · `autoname`=naming_series: · `documentation`=https://docs.frappe.io/erpnext/proforma-invoice · `icon`=file-text · `in_create`=1 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=customer_name

Permissions (2 rows):

| Role | cancel | create | delete | email | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: PRO-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| sales_order | VARCHAR(140) NOT NULL | FK → sales_order {in_standard_filter=1; read_only=1} |
| customer | VARCHAR(140) | FK → customer {fetch_from=sales_order.customer; in_standard_filter=1; read_only=1} |
| customer_name | VARCHAR(140) | Customer Name {fetch_from=customer.customer_name; in_global_search=1; read_only=1} |
| proforma_date | DATE NOT NULL | default Today |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=sales_order.company; read_only=1} |
| currency | VARCHAR(140) | FK → currency {fetch_from=sales_order.currency; print_hide=1; read_only=1} |
| based_on | VARCHAR(140) | one of: Quantity, Amount; default Quantity {read_only=1} |
| hide_item_qty | TINYINT(1) NOT NULL DEFAULT 0 | Hide the item quantity and rate on the printed proforma.; default 0 {depends_on=eval:doc.based_on=="Amount"; read_only=1} |
| items | Table | Child rows → `proforma_invoice_item` |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {read_only=1} |
| print_format | VARCHAR(140) | FK → print_format {read_only=1} |
| letter_head | VARCHAR(140) | FK → letter_head {read_only=1} |
| proforma_pdf | VARCHAR(500) | Proforma PDF {no_copy=1; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Issued, Cancelled; default Draft {in_standard_filter=1; no_copy=1; read_only=1} |
| sent_on | DATETIME(6) | Sent On {no_copy=1; read_only=1} |
| emailed_to | TEXT | Emailed To {no_copy=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → proforma_invoice {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| details_section | Section Break | Details |
| column_break_header | Column Break |  |
| items_section | Section Break | Items |
| totals_section | Section Break |  |
| column_break_totals | Column Break |  |
| print_section | Section Break | Print Settings |
| column_break_print | Column Break |  |
| status_section | Section Break | Status |
| column_break_status | Column Break |  |
| column_break_fukr | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_proforma_invoice_name (name)
- INDEX ix_proforma_invoice_sales_order (name, sales_order)
- INDEX ix_proforma_invoice_customer (name, customer)
- INDEX ix_proforma_invoice_company (name, company)
- INDEX ix_proforma_invoice_currency (name, currency)
- INDEX ix_proforma_invoice_print_format (name, print_format)
- INDEX ix_proforma_invoice_letter_head (name, letter_head)
- INDEX ix_proforma_invoice_amended_from (name, amended_from)

---

4.8 quotation

Description: Quotation — Prices you offer a customer or lead.. Served by the `selling` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\quotation\quotation.py` (+ test file)
- class members (46): autoname [pending], get_next_revision_index [method (not ported)], onload [pending], set_indicator [method (not ported)], before_validate [pending], validate [ported], after_insert [pending], before_submit [method (not ported)], set_default_valid_till [method (not ported)], validate_valid_till [method (not ported)], validate_lead [method (not ported)], validate_revision [method (not ported)], validate_revision_matches_original [method (not ported)], has_party_of [method (not ported)], set_has_alternative_item [method (not ported)], set_has_unit_price_items [method (not ported)], get_ordered_status [method (not ported)], get_valid_items [method (not ported)], is_fully_ordered [method (not ported)], is_partially_ordered [method (not ported)], update_lead [method (not ported)], set_customer_name [method (not ported)], update_opportunity [method (not ported)], update_opportunity_status [method (not ported)], declare_enquiry_lost [method (not ported)], before_update_after_submit [pending], on_update_after_submit [pending], on_submit [pending], deactivate_other_versions [method (not ported)], set_other_versions_as_lost [method (not ported)], has_ordered_versions [method (not ported)], has_versions_to_set_as_lost [method (not ported)], update_other_versions [method (not ported)], update_latest_revision [method (not ported)], update_versions [method (not ported)], is_latest_version [method (not ported)], get_newer_versions [method (not ported)], validate_can_be_revised [method (not ported)], get_other_versions [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], reactivate_latest_version [method (not ported)], carry_forward_communication [method (not ported)], print_other_charges [method (not ported)], on_recurring [pending], get_rows_with_alternatives [method (not ported)]
- whitelisted server methods (1): get_open_count
- module functions (3): get_version_order, get_list_context, set_expired_status

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=Prices you offer a customer or lead. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quotation · `editable_grid`=1 · `icon`=file-text · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status,transaction_date,party_name,order_type · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=party_name · `title_field`=customer_name

Permissions (8 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel | export | import |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Sales User |  |  |  |  |  |  | 1 | 1 |  |  |  | 1 |  |  |
| Sales Manager |  |  |  |  |  |  | 1 | 1 |  |  | 1 | 1 |  |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 | 1 |
| Maintenance Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Maintenance Manager |  |  |  |  |  |  | 1 | 1 |  |  |  | 1 |  |  |
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Maintenance User |  |  |  |  |  |  | 1 | 1 |  |  |  | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: SAL-QTN-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| quotation_to | VARCHAR(140) NOT NULL | FK → doctype; default Customer {in_standard_filter=1; oldfieldname=quotation_to; oldfieldtype=Select; print_hide=1} |
| party_name | VARCHAR(140) | FK via quotation_to {bold=1; in_import_template=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; in_global_search=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → quotation {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1; width=150px} |
| revision_of | VARCHAR(140) | FK → quotation {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| is_latest_revision | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; width=150px} |
| transaction_date | DATE NOT NULL | default Today {in_standard_filter=1; no_copy=1; oldfieldname=transaction_date; oldfieldtype=Date; search_index=1; width=100px} |
| valid_till | DATE | Valid Till {in_import_template=1} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {allow_on_submit=1; depends_on=eval:doc.docstatus==1; no_copy=1; read_only_depends_on=eval:doc.status=="Lost"} |
| order_type | VARCHAR(140) NOT NULL | one of: , Sales, Maintenance, Shopping Cart; default Sales {in_standard_filter=1; oldfieldname=order_type; oldfieldtype=Select; print_hide=1} |
| customer_address | VARCHAR(140) | FK → address {print_hide=1} |
| address_display | TEXT | Address {oldfieldname=customer_address; oldfieldtype=Small Text; read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {oldfieldname=contact_person; oldfieldtype=Link; print_hide=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {print_hide=1; read_only=1} |
| shipping_address_name | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address | TEXT | Shipping Address {print_hide=1; read_only=1} |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=eval:(doc.quotation_to=='Customer' && doc.party_name); oldfieldname=customer_group; oldfieldtype=Link; print_hide=1} |
| territory | VARCHAR(140) | FK → territory {print_hide=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1; width=100px} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which customer's currency is converted to company's base currency {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1; width=100px} |
| selling_price_list | VARCHAR(140) NOT NULL | FK → price_list {oldfieldname=price_list_name; oldfieldtype=Select; print_hide=1; width=100px} |
| price_list_currency | VARCHAR(140) NOT NULL | FK → currency {print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Price list currency is converted to company's base currency {precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1; print_hide=1} |
| items | Table | Child rows → `quotation_item` {allow_bulk_edit=1; oldfieldname=quotation_details; oldfieldtype=Table; width=40px} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) | Net Total (Company Currency) {oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=100px} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category {print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {oldfieldtype=Button; print_hide=1} |
| taxes_and_charges | VARCHAR(140) | FK → sales_taxes_and_charges_template {oldfieldname=charge; oldfieldtype=Link; print_hide=1} |
| taxes | Table | Child rows → `sales_taxes_and_charges` {oldfieldname=other_charges; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {oldfieldname=other_charges_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| coupon_code | VARCHAR(140) | FK → coupon_code |
| referral_sales_partner | VARCHAR(140) | FK → sales_partner |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=200px} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=200px} |
| grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total_export; oldfieldtype=Currency; read_only=1; width=200px} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {bold=1; oldfieldname=rounded_total_export; oldfieldtype=Currency; read_only=1; width=200px} |
| in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words_export; oldfieldtype=Data; print_hide=1; read_only=1; width=200px} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template {print_hide=1} |
| payment_schedule | Table | Child rows → `payment_schedule` {no_copy=1; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1; report_hide=1} |
| terms | TEXT | Term Details {oldfieldname=terms; oldfieldtype=Text Editor} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| language | VARCHAR(140) | FK → language {print_hide=1; read_only=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| order_lost_reason | TEXT | Detailed Reason {allow_on_submit=1; depends_on=eval:doc.status=='Lost'; no_copy=1; oldfieldname=order_lost_reason; oldfieldtype=Small Text; print_hide=1} |
| status | VARCHAR(140) NOT NULL | one of: Draft, Open, Replied, Partially Ordered, Ordered, Lost, Cancelled, Expired; default Draft {no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; read_only=1} |
| enq_det | TEXT | Opportunity Item {oldfieldname=enq_det; oldfieldtype=Text; print_hide=1; read_only=1} |
| supplier_quotation | VARCHAR(140) | FK → supplier_quotation |
| opportunity | VARCHAR(140) | FK → opportunity {print_hide=1; read_only=1} |
| lost_reasons | Table MultiSelect | Child rows → `quotation_lost_reason_detail` {allow_on_submit=1; no_copy=1; read_only=1} |
| packed_items | Table | Child rows → `packed_item` {print_hide=1} |
| competitors | Table MultiSelect | Child rows → `competitor_detail` {allow_on_submit=1} |
| company_address | VARCHAR(140) | FK → address |
| company_address_display | TEXT | Company Address {read_only=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {oldfieldname=campaign; oldfieldtype=Link; print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {oldfieldname=source; oldfieldtype=Select; print_hide=1} |
| utm_medium | VARCHAR(140) | FK → utm_medium {print_hide=1} |
| utm_content | VARCHAR(140) | Content {print_hide=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| company_contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| has_unit_price_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1; print_hide=1} |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (46) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_section | Section Break | fa fa-user |
| column_break1 | Column Break |  |
| col_break98 | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break2 | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| pricing_rule_details | Section Break | Pricing Rules |
| sec_break23 | Section Break |  |
| column_break_28 | Column Break |  |
| taxes_section | Section Break | Taxes and Charges |
| column_break_34 | Column Break |  |
| section_break_36 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| section_break_39 | Section Break |  |
| column_break_42 | Column Break |  |
| column_break_46 | Column Break |  |
| payment_schedule_section | Section Break | Payment Terms |
| terms_section_break | Section Break | Terms and Conditions |
| print_settings | Section Break | Print Settings |
| column_break_73 | Column Break |  |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| bundle_items_section | Section Break | Bundle Items |
| address_and_contact_tab | Tab Break | Address & Contact |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| column_break_7 | Column Break |  |
| column_break_31 | Column Break |  |
| column_break_36 | Column Break |  |
| billing_address_section | Section Break | Billing Address |
| shipping_address_section | Section Break | Shipping Address |
| column_break_81 | Column Break |  |
| company_address_section | Section Break | Company Address |
| column_break_87 | Column Break |  |
| lost_reasons_section | Section Break | Lost Reasons |
| column_break_117 | Column Break |  |
| additional_info_section | Section Break | Additional Info |
| column_break_108 | Column Break |  |
| additional_discount_section | Section Break | Additional Discount |
| totals_section | Section Break | Totals |
| base_totals_section | Section Break | Totals (Company Currency) |
| column_break_vyhp | Column Break |  |
| column_break_bffp | Column Break |  |
| column_break_fozg | Column Break |  |
| utm_analytics_section | Section Break | UTM Analytics |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quotation_name (name)
- INDEX ix_quotation_quotation_to (name, quotation_to)
- INDEX ix_quotation_party_name_search (party_name)
- INDEX ix_quotation_amended_from (name, amended_from)
- INDEX ix_quotation_revision_of (name, revision_of)
- INDEX ix_quotation_revision_of_search (revision_of)
- INDEX ix_quotation_company (name, company)
- INDEX ix_quotation_transaction_date_search (transaction_date)
- INDEX ix_quotation_customer_address (name, customer_address)
- INDEX ix_quotation_contact_person (name, contact_person)
- INDEX ix_quotation_shipping_address_name (name, shipping_address_name)
- INDEX ix_quotation_customer_group (name, customer_group)
- INDEX ix_quotation_territory (name, territory)
- INDEX ix_quotation_currency (name, currency)
- INDEX ix_quotation_selling_price_list (name, selling_price_list)
- INDEX ix_quotation_price_list_currency (name, price_list_currency)
- INDEX ix_quotation_tax_category (name, tax_category)
- INDEX ix_quotation_shipping_rule (name, shipping_rule)
- INDEX ix_quotation_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_quotation_coupon_code (name, coupon_code)
- INDEX ix_quotation_referral_sales_partner (name, referral_sales_partner)
- INDEX ix_quotation_payment_terms_template (name, payment_terms_template)
- INDEX ix_quotation_tc_name (name, tc_name)
- INDEX ix_quotation_letter_head (name, letter_head)
- INDEX ix_quotation_select_print_heading (name, select_print_heading)
- INDEX ix_quotation_language (name, language)
- INDEX ix_quotation_auto_repeat (name, auto_repeat)
- INDEX ix_quotation_supplier_quotation (name, supplier_quotation)
- INDEX ix_quotation_opportunity (name, opportunity)
- INDEX ix_quotation_company_address (name, company_address)
- INDEX ix_quotation_incoterm (name, incoterm)
- INDEX ix_quotation_utm_campaign (name, utm_campaign)
- INDEX ix_quotation_utm_source (name, utm_source)
- INDEX ix_quotation_utm_medium (name, utm_medium)
- INDEX ix_quotation_company_contact_person (name, company_contact_person)

---

4.9 sales_order

Description: Sales Order — A customer's confirmed order.. Served by the `selling` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\sales_order\sales_order.py` (+ test file)
- class members (51): __init__ [method (not ported)], onload [pending], set_proforma_onload [method (not ported)], can_update_items [method (not ported)], has_over_deliverable_rows [method (not ported)], before_validate [pending], validate [ported], set_has_unit_price_items [method (not ported)], validate_po [method (not ported)], validate_for_items [method (not ported)], product_bundle_has_stock_item [method (not ported)], set_skip_delivery [method (not ported)], delivery_not_required [method (not ported)], set_delivery_progress [method (not ported)], requires_delivery [method (not ported)], validate_sales_mntc_quotation [method (not ported)], validate_delivery_date [method (not ported)], validate_proj_cust [method (not ported)], validate_warehouse [method (not ported)], validate_with_previous_doc [method (not ported)], validate_maintain_same_rate [method (not ported)], update_enquiry_status [method (not ported)], update_prevdoc_status [method (not ported)], update_ordered_qty_in_quotation_for_removed_items [method (not ported)], validate_drop_ship [method (not ported)], on_submit [pending], on_cancel [pending], on_trash [pending], update_project [method (not ported)], get_projects [method (not ported)], check_credit_limit [method (not ported)], check_nextdoc_docstatus [method (not ported)], update_status [method (not ported)], on_item_close_status_change [method (not ported)], is_item_closable [method (not ported)], validate_item_close [method (not ported)], update_reserved_qty [method (not ported)], on_update_after_submit [pending], before_update_after_submit [pending], validate_supplier_after_submit [method (not ported)], update_delivery_status [method (not ported)], update_picking_status [method (not ported)], update_billing_percentage [method (not ported)], set_indicator [method (not ported)], on_recurring [pending], has_unreserved_stock [method (not ported)], create_stock_reservation_entries [method (not ported)], cancel_stock_reservation_entries [method (not ported)], set_missing_values [method (not ported)], get_delivery_schedule [method (not ported)], create_delivery_schedule [method (not ported)]
- whitelisted server methods (6): is_enable_cutoff_date_on_bulk_delivery_note_creation, close_or_unclose_sales_orders, get_events, update_status, get_work_order_items, get_stock_reservation_status
- module functions (10): get_list_context, update_produced_qty_in_so_item, get_work_order_qty_by_row, get_credit_note_return_criterion, get_billed_qty_query, get_pending_qty_criterion, get_qty_billed_below_amount_criterion, get_potentially_billable_item_criterion, has_potentially_billable_items, get_potentially_billable_sales_orders

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=A customer's confirmed order. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sales-order · `editable_grid`=1 · `enable_upload_first_workflow`=1 · `grid_page_length`=50 · `icon`=shopping-cart · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status,transaction_date,customer,customer_name, territory,order_type,company · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name · `track_changes`=1 · `track_seen`=1

Permissions (8 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | export | import | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Accounts User |  |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Stock User |  |  |  |  |  |  | 1 | 1 |  |  |  |  |  |  |  |
| Sales Manager |  |  |  |  |  |  | 1 |  |  |  | 1 |  |  | 1 |  |
| Projects Manager |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: SAL-ORD-.YYYY.- {hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer {bold=1; hide_days=1; hide_seconds=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; fetch_from=customer.customer_name; hide_days=1; hide_seconds=1; in_global_search=1; read_only=1} |
| order_type | VARCHAR(140) NOT NULL | one of: , Sales, Maintenance, Shopping Cart; default Sales {hide_days=1; hide_seconds=1; oldfieldname=order_type; oldfieldtype=Select; print_hide=1} |
| amended_from | VARCHAR(140) | FK → sales_order {hide_days=1; hide_seconds=1; ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1; width=150px} |
| company | VARCHAR(140) NOT NULL | FK → company {hide_days=1; hide_seconds=1; in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; width=150px} |
| transaction_date | DATE NOT NULL | default Today {hide_days=1; hide_seconds=1; in_standard_filter=1; no_copy=1; oldfieldname=transaction_date; oldfieldtype=Date; search_index=1; width=160px} |
| delivery_date | DATE | Delivery Date {allow_on_submit=1; hide_days=1; hide_seconds=1; in_import_template=1; no_copy=1} |
| po_no | VARCHAR(140) | Customer's Purchase Order {allow_on_submit=1; hide_days=1; hide_seconds=1; in_global_search=1; oldfieldname=po_no; oldfieldtype=Data; width=100px} |
| po_date | DATE | Customer's Purchase Order Date {allow_on_submit=1; depends_on=eval:doc.po_no; hide_days=1; hide_seconds=1; oldfieldname=po_date; oldfieldtype=Date; width=100px} |
| tax_id | VARCHAR(140) | Tax Id {fetch_from=customer.tax_id; hide_days=1; hide_seconds=1; read_only=1; width=100px} |
| customer_address | VARCHAR(140) | FK → address {hide_days=1; hide_seconds=1; print_hide=1} |
| address_display | TEXT | Address {allow_on_submit=1; hide_days=1; hide_seconds=1; read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {hide_days=1; hide_seconds=1; print_hide=1} |
| contact_display | TEXT | Contact {hide_days=1; hide_seconds=1; read_only=1} |
| contact_mobile | TEXT | Mobile No {hide_days=1; hide_seconds=1; read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| company_address_display | TEXT | Company Address {hide_days=1; hide_seconds=1; read_only=1} |
| company_address | VARCHAR(140) | FK → address {hide_days=1; hide_seconds=1} |
| shipping_address_name | VARCHAR(140) | FK → address {hide_days=1; hide_seconds=1; print_hide=1} |
| shipping_address | TEXT | Shipping Address {allow_on_submit=1; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| shipping_contact_person | VARCHAR(140) | FK → contact {hide_days=1; hide_seconds=1; print_hide=1} |
| shipping_contact_display | TEXT | Shipping Contact {fetch_from=shipping_contact_person.full_name; hide_days=1; hide_seconds=1; read_only=1} |
| shipping_contact_mobile | TEXT | Shipping Contact Mobile No {fetch_from=shipping_contact_person.mobile_no; hide_days=1; hide_seconds=1; read_only=1} |
| shipping_contact_email | VARCHAR(140) | Shipping Contact Email {fetch_from=shipping_contact_person.email_id; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| customer_group | VARCHAR(140) | FK → customer_group {hide_days=1; hide_seconds=1; print_hide=1} |
| territory | VARCHAR(140) | FK → territory {hide_days=1; hide_seconds=1; print_hide=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {hide_days=1; hide_seconds=1; oldfieldname=currency; oldfieldtype=Select; print_hide=1; read_only_depends_on=eval:doc.inter_company_order_reference; width=100px} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which customer's currency is converted to company's base currency {hide_days=1; hide_seconds=1; oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1; width=100px} |
| selling_price_list | VARCHAR(140) NOT NULL | FK → price_list {hide_days=1; hide_seconds=1; oldfieldname=price_list_name; oldfieldtype=Select; print_hide=1; width=100px} |
| price_list_currency | VARCHAR(140) NOT NULL | FK → currency {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Price list currency is converted to company's base currency {hide_days=1; hide_seconds=1; precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1; permlevel=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {hide_days=1; hide_seconds=1; print_hide=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode {hide_days=1; hide_seconds=1} |
| items | Table | Child rows → `sales_order_item` {allow_bulk_edit=1; hide_days=1; hide_seconds=1; oldfieldname=sales_order_details; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {hide_days=1; hide_seconds=1; read_only=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {hide_days=1; hide_seconds=1; read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) | Net Total (Company Currency) {hide_days=1; hide_seconds=1; oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=150px} |
| total | DECIMAL(18,6) | Total {hide_days=1; hide_seconds=1; read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category {hide_days=1; hide_seconds=1; print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {hide_days=1; hide_seconds=1; oldfieldtype=Button; print_hide=1} |
| taxes_and_charges | VARCHAR(140) | FK → sales_taxes_and_charges_template {hide_days=1; hide_seconds=1; oldfieldname=charge; oldfieldtype=Link; print_hide=1} |
| taxes | Table | Child rows → `sales_taxes_and_charges` {hide_days=1; hide_seconds=1; oldfieldname=other_charges; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {hide_days=1; hide_seconds=1; no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {hide_days=1; hide_seconds=1; oldfieldname=other_charges_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=150px} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| loyalty_points | INT | Loyalty Points {hide_days=1; hide_seconds=1; read_only=1} |
| loyalty_amount | DECIMAL(18,6) | Loyalty Amount {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| coupon_code | VARCHAR(140) | FK → coupon_code {hide_days=1; hide_seconds=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {hide_days=1; hide_seconds=1; print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {hide_days=1; hide_seconds=1; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Applying a Discount Amount? When this Sales Order is partially fulfilled through multiple Delivery Notes and Sales Invoices, the Discount Amount is allocated on a FIFO basis. The earlier transactions receive a larger share of the discount. To spread the discount proportionally across item prices, use Additional Discount Percentage instead. {hide_days=1; hide_seconds=1; print_hide=1; show_description_on_click=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total {hide_days=1; hide_seconds=1; oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=150px} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1; width=150px} |
| base_in_words | VARCHAR(140) | In Words will be visible once you save the Sales Order. {hide_days=1; hide_seconds=1; length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1; width=200px} |
| grand_total | DECIMAL(18,6) | Grand Total {hide_days=1; hide_seconds=1; oldfieldname=grand_total_export; oldfieldtype=Currency; read_only=1; width=150px} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {bold=1; depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; oldfieldname=rounded_total_export; oldfieldtype=Currency; read_only=1; width=150px} |
| in_words | VARCHAR(140) | In Words {hide_days=1; hide_seconds=1; length=240; oldfieldname=in_words_export; oldfieldtype=Data; read_only=1; width=200px} |
| advance_paid | DECIMAL(18,6) | Advance Paid {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| packed_items | Table | Child rows → `packed_item` {depends_on=packed_items; hide_days=1; hide_seconds=1; print_hide=1} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template {hide_days=1; hide_seconds=1; print_hide=1} |
| payment_schedule | Table | Child rows → `payment_schedule` {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {hide_days=1; hide_seconds=1; oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions Details {hide_days=1; hide_seconds=1; oldfieldname=terms; oldfieldtype=Text Editor} |
| inter_company_order_reference | VARCHAR(140) | FK → purchase_order {hide_days=1; hide_seconds=1; no_copy=1; read_only=1; search_index=1} |
| project | VARCHAR(140) | FK → project {hide_days=1; hide_seconds=1; oldfieldname=project; oldfieldtype=Link; search_index=1} |
| party_account_currency | VARCHAR(140) | FK → currency {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| language | VARCHAR(140) | FK → language {fetch_from=customer.language; fetch_if_empty=1; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; hide_days=1; hide_seconds=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; hide_days=1; hide_seconds=1; print_hide=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, On Hold, To Pay, To Deliver and Bill, To Bill, To Deliver, Completed, Cancelled, Closed; default Draft {hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; read_only=1; search_index=1; width=100px} |
| delivery_status | VARCHAR(140) | one of: Not Delivered, Fully Delivered, Partly Delivered, Closed, Not Applicable {hide_days=1; hide_seconds=1; in_standard_filter=1; no_copy=1; print_hide=1} |
| per_delivered | DECIMAL(18,6) | % of materials delivered against this Sales Order {depends_on=eval:!doc.__islocal && !doc.skip_delivery_note_creation; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=per_delivered; oldfieldtype=Currency; print_hide=1; read_only=1; width=100px} |
| per_billed | DECIMAL(18,6) | % of materials billed against this Sales Order {depends_on=eval:!doc.__islocal; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=per_billed; oldfieldtype=Currency; print_hide=1; read_only=1; width=100px} |
| billing_status | VARCHAR(140) | one of: Not Billed, Fully Billed, Partly Billed, Closed {hide_days=1; hide_seconds=1; in_standard_filter=1; no_copy=1; print_hide=1} |
| sales_partner | VARCHAR(140) | FK → sales_partner {hide_days=1; hide_seconds=1; oldfieldname=sales_partner; oldfieldtype=Link; print_hide=1; width=150px} |
| commission_rate | DECIMAL(18,6) | Commission Rate {depends_on=eval:doc.sales_partner; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=commission_rate; oldfieldtype=Currency; print_hide=1; width=100px} |
| total_commission | DECIMAL(18,6) | Total Commission {depends_on=eval:doc.sales_partner; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=total_commission; oldfieldtype=Currency; print_hide=1} |
| sales_team | Table | Child rows → `sales_team` {allow_on_submit=1; hide_days=1; hide_seconds=1; oldfieldname=sales_team; oldfieldtype=Table; print_hide=1} |
| from_date | DATE | From Date {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1} |
| to_date | DATE | To Date {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {hide_days=1; hide_seconds=1; no_copy=1} |
| contact_phone | VARCHAR(140) | Phone {hide_days=1; hide_seconds=1; read_only=1} |
| is_internal_customer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=customer.is_internal_customer; read_only=1} |
| represents_company | VARCHAR(140) | FK → company {fetch_from=customer.represents_company; ignore_user_permissions=1; read_only=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=grand_total} |
| dispatch_address_name | VARCHAR(140) | FK → address {allow_on_submit=1; print_hide=1} |
| dispatch_address | TEXT | Dispatch Address {allow_on_submit=1; depends_on=dispatch_address_name; read_only=1} |
| amount_eligible_for_commission | DECIMAL(18,6) | Amount Eligible for Commission {allow_on_submit=1; depends_on=eval:doc.sales_partner; no_copy=1; read_only=1} |
| per_picked | DECIMAL(18,6) | % Picked {no_copy=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | If checked, Stock will be reserved on <b>Submit</b>; default 0 {depends_on=eval: ((doc.docstatus == 0 \|\| doc.reserve_stock) && !doc.is_subcontracted); no_copy=1; print_hide=1; report_hide=1} |
| advance_payment_status | VARCHAR(140) | one of: Not Requested, Requested, Partially Paid, Fully Paid {hide_days=1; hide_seconds=1; in_standard_filter=1; no_copy=1; print_hide=1} |
| utm_medium | VARCHAR(140) | FK → utm_medium {print_hide=1} |
| utm_content | VARCHAR(140) | Content {print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {hide_days=1; hide_seconds=1; oldfieldname=source; oldfieldtype=Select; print_hide=1} |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {hide_days=1; hide_seconds=1; oldfieldname=campaign; oldfieldtype=Link; print_hide=1} |
| company_contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| skip_delivery_note | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| has_unit_price_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1; print_hide=1} |
| transaction_time | TIME | default Now {depends_on=is_internal_customer; mandatory_depends_on=is_internal_customer} |
| ignore_default_payment_terms_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (60) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_section | Section Break | fa fa-user |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| contact_info | Tab Break | Address & Contact |
| col_break46 | Section Break | Company Address |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break2 | Column Break |  |
| sec_warehouse | Section Break | Items |
| items_section | Section Break | fa fa-shopping-cart |
| pricing_rule_details | Section Break | Pricing Rules |
| section_break_31 | Section Break |  |
| column_break_33a | Column Break |  |
| column_break_33 | Column Break |  |
| taxes_section | Section Break | Taxes |
| column_break_38 | Column Break |  |
| section_break_40 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| section_break_43 | Section Break |  |
| column_break_46 | Column Break |  |
| loyalty_points_redemption | Section Break | Loyalty Points |
| column_break_50 | Column Break |  |
| packing_list | Section Break | Packing List |
| payment_schedule_section | Tab Break | Terms |
| terms_section_break | Section Break | Terms & Conditions |
| more_info | Tab Break | More Info |
| printing_details | Section Break | Print Settings |
| column_break4 | Column Break |  |
| section_break_78 | Section Break | Status |
| column_break_81 | Column Break |  |
| sales_team_section_break | Section Break | Commission |
| column_break7 | Column Break |  |
| section_break1 | Section Break | Sales Team |
| column_break_108 | Column Break |  |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| column_break_7 | Column Break |  |
| column_break_28 | Column Break |  |
| column_break_49 | Column Break |  |
| proforma_tab | Tab Break | Proforma |
| proforma_html | HTML | Proforma Invoices |
| connections_tab | Tab Break | Connections |
| payment_terms_section | Section Break | Payment Terms |
| column_break_116 | Column Break |  |
| billing_address_column | Section Break | Billing Address |
| shipping_address_column | Section Break | Shipping Address |
| column_break_93 | Column Break |  |
| column_break_84 | Column Break |  |
| column_break_92 | Column Break |  |
| additional_info_section | Section Break | Additional Info |
| column_break_yvzv | Column Break |  |
| totals_section | Section Break | Totals |
| base_totals_section | Section Break | Totals (Company Currency) |
| column_break_nuxg | Column Break |  |
| column_break_bgfw | Column Break |  |
| section_break_efew | Section Break |  |
| additional_discount_section | Section Break | Additional Discount |
| column_break_ijxt | Column Break |  |
| utm_analytics_section | Section Break | UTM Analytics |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_order_name (name)
- INDEX ix_sales_order_customer (name, customer)
- INDEX ix_sales_order_customer_search (customer)
- INDEX ix_sales_order_amended_from (name, amended_from)
- INDEX ix_sales_order_company (name, company)
- INDEX ix_sales_order_transaction_date_search (transaction_date)
- INDEX ix_sales_order_customer_address (name, customer_address)
- INDEX ix_sales_order_contact_person (name, contact_person)
- INDEX ix_sales_order_company_address (name, company_address)
- INDEX ix_sales_order_shipping_address_name (name, shipping_address_name)
- INDEX ix_sales_order_shipping_contact_person (name, shipping_contact_person)
- INDEX ix_sales_order_customer_group (name, customer_group)
- INDEX ix_sales_order_territory (name, territory)
- INDEX ix_sales_order_currency (name, currency)
- INDEX ix_sales_order_selling_price_list (name, selling_price_list)
- INDEX ix_sales_order_price_list_currency (name, price_list_currency)
- INDEX ix_sales_order_set_warehouse (name, set_warehouse)
- INDEX ix_sales_order_tax_category (name, tax_category)
- INDEX ix_sales_order_shipping_rule (name, shipping_rule)
- INDEX ix_sales_order_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_sales_order_coupon_code (name, coupon_code)
- INDEX ix_sales_order_payment_terms_template (name, payment_terms_template)
- INDEX ix_sales_order_tc_name (name, tc_name)
- INDEX ix_sales_order_inter_company_order_reference (name, inter_company_order_reference)
- INDEX ix_sales_order_inter_company_order_reference_search (inter_company_order_reference)
- INDEX ix_sales_order_project (name, project)
- INDEX ix_sales_order_project_search (project)
- INDEX ix_sales_order_party_account_currency (name, party_account_currency)
- INDEX ix_sales_order_language (name, language)
- INDEX ix_sales_order_letter_head (name, letter_head)
- INDEX ix_sales_order_select_print_heading (name, select_print_heading)
- INDEX ix_sales_order_status_search (status)
- INDEX ix_sales_order_sales_partner (name, sales_partner)
- INDEX ix_sales_order_auto_repeat (name, auto_repeat)
- INDEX ix_sales_order_represents_company (name, represents_company)
- INDEX ix_sales_order_dispatch_address_name (name, dispatch_address_name)
- INDEX ix_sales_order_cost_center (name, cost_center)
- INDEX ix_sales_order_incoterm (name, incoterm)
- INDEX ix_sales_order_utm_medium (name, utm_medium)
- INDEX ix_sales_order_utm_source (name, utm_source)
- INDEX ix_sales_order_utm_campaign (name, utm_campaign)
- INDEX ix_sales_order_company_contact_person (name, company_contact_person)

---

4.10 sales_partner_type

Description: Sales Partner Type — Selling module document. Served by the `selling` microservice. Naming: field:sales_partner_type. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\sales_partner_type\sales_partner_type.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=field:sales_partner_type · `editable_grid`=1 · `icon`=handshake · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_partner_type | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_partner_type_name (name)
- UNIQUE INDEX uq_sales_partner_type_sales_partner_type (sales_partner_type)

---

4.11 selling_settings

Description: Selling Settings — How quotations, sales orders and pricing work.. Served by the `selling` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\selling_settings\selling_settings.py` (+ test file)
- class members (7): on_update [pending], validate [ported], update_customer_naming_settings [method (not ported)], validate_fallback_to_default_price_list [method (not ported)], toggle_hide_tax_id [method (not ported)], toggle_editable_rate_for_bundle_items [method (not ported)], toggle_discount_accounting_fields [method (not ported)]
- module functions (2): toggle_tracking_sales_commissions_section, toggle_utm_analytics_section

Doc meta: `actions`=[] · `description`=How quotations, sales orders and pricing work. · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/selling-settings · `grid_page_length`=50 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cust_master_name | VARCHAR(140) | one of: Customer Name, Naming Series, Auto Name; default Customer Name |
| customer_group | VARCHAR(140) | FK → customer_group {documentation_url=https://docs.frappe.io/erpnext/selling-settings#2-default-customer-group; link_filters=[["Customer Group", "is_group", "=", 0]]} |
| territory | VARCHAR(140) | FK → territory {documentation_url=https://docs.frappe.io/erpnext/selling-settings#3-default-territory} |
| selling_price_list | VARCHAR(140) | FK → price_list {link_filters=[["Price List", "selling", "=", 1]]} |
| so_required | VARCHAR(140) | one of: No, Yes |
| dn_required | VARCHAR(140) | one of: No, Yes |
| skip_delivery_note_for_service_items | TINYINT(1) NOT NULL DEFAULT 0 | Non-stock items will not require a Delivery Note. Sales Orders will be marked as Completed once all stock items are delivered and the order is fully billed; default 0 |
| sales_update_frequency | VARCHAR(140) NOT NULL | one of: Monthly, Each Transaction, Daily; The frequency at which project progress and company transaction details will be updated. Set it to daily or monthly if you post a lot of transactions. Daily refreshes nightly; Monthly refreshes on the 1st of each month.; default Daily |
| maintain_same_sales_rate | TINYINT(1) NOT NULL DEFAULT 0 | Warn or stop if Item rate is changed in Delivery Notes and Sales Invoices generated from a Sales Order.; default 0 {bold=1} |
| editable_price_list_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1} |
| allow_multiple_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_against_multiple_purchase_orders | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| validate_selling_price | TINYINT(1) NOT NULL DEFAULT 0 | Enable this to block transactions where the selling price is less than the purchase or valuation rate; default 0 |
| hide_tax_id | TINYINT(1) NOT NULL DEFAULT 0 | Most Customers have a unique Tax ID that is fetched into selling transactions. Enable this setting if you do not want Customer Tax IDs to appear in sales transactions.; default 0 {show_description_on_click=1} |
| maintain_same_rate_action | VARCHAR(140) | one of: Stop, Warn; default Stop {depends_on=maintain_same_sales_rate; mandatory_depends_on=maintain_same_sales_rate} |
| role_to_override_stop_action | VARCHAR(140) | FK → role {depends_on=eval: doc.maintain_same_sales_rate && doc.maintain_same_rate_action == 'Stop'} |
| editable_bundle_item_rates | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this will do the following: <ul style="padding-left:16px"> <li>Make the rate column of all Packed/Bundle Items tables editable.</li> <li>Calculate the prices of all <a href="/desk/product-bundle" rel="noopener noreferrer">Product Bundles</a> in the Items table, based on the prices of its child Items, specified in the Packed/Bundle Items table. </li> </ul> Note: If this is enabled, updating the rate of the Product Bundle in the Items table will not change its price. It will get reset to the price based on its Child Items on saving the doc.; default 0 {documentation_url=https://docs.frappe.io/erpnext/selling-settings#7-calculate-product-bundle-price-based-on-child-items-rates; show_description_on_click=1} |
| enable_discount_accounting | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, additional ledger entries will be made for discounts in a separate Discount Account; default 0 |
| allow_sales_order_creation_for_expired_quotation | TINYINT(1) NOT NULL DEFAULT 0 | This allows creation of sales orders from quotations that have passed their expiration date, providing flexibility in processing orders despite outdated quotes.; default 0 |
| dont_reserve_sales_order_qty_on_sales_return | TINYINT(1) NOT NULL DEFAULT 0 | Prevents the automatic reservation of stock quantities from sales orders when processing sales returns.; default 0 |
| allow_negative_rates_for_items | TINYINT(1) NOT NULL DEFAULT 0 | Enable this option to permit the use of negative rates for items in sales transactions. This setting is useful for applying substantial discounts, processing refunds or returns, and handling special promotional pricing.; default 0 {show_description_on_click=1} |
| blanket_order_allowance | DECIMAL(18,6) | Percentage you are allowed to sell beyond the Blanket Order quantity. |
| enable_cutoff_date_on_bulk_delivery_note_creation | TINYINT(1) NOT NULL DEFAULT 0 | When enabled, it adds a cutoff date filter to Delivery Notes created in bulk from Sales Orders. This allows you to process orders only with a transaction date up to the specified cutoff date, which is useful for period-end processing and batch fulfillment.; default 0 |
| allow_zero_qty_in_sales_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_zero_qty_in_quotation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_delivery_of_overproduced_qty | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, system will allow user to deliver the entire quantity of the finished goods produced against the Subcontracting Inward Order. If disabled, system will allow delivery of only the ordered quantity.; default 0 |
| fallback_to_default_price_list | TINYINT(1) NOT NULL DEFAULT 0 | If no Item Price is found for an item in the Price List set in the transaction, prices from the Default Price List will be fetched.; default 0 |
| use_legacy_js_reactivity | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| set_zero_rate_for_expired_batch | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, system will set incoming rate as zero for stand-alone credit notes with expired batch item.; default 0 |
| enable_tracking_sales_commissions | TINYINT(1) NOT NULL DEFAULT 0 | Manage sales partner's and sales team's commissions; default 0 |
| enable_utm | TINYINT(1) NOT NULL DEFAULT 0 | Enable Urchin Tracking Module parameters in Quotation, Sales Order, Sales Invoice, POS Invoice, Lead,  and Delivery Note.; default 0 {documentation_url=https://en.wikipedia.org/wiki/UTM_parameters} |
| deliver_secondary_items | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the Secondary Items generated against a Finished Good will also be added in the Stock Entry when delivering that Finished Good.; default 0 |
| enable_proforma_invoice | TINYINT(1) NOT NULL DEFAULT 0 | Allow issuing Proforma Invoices against a Sales Order.; default 0 |
| default_proforma_print_format | VARCHAR(140) | FK → print_format; Default print format used when generating a Proforma Invoice PDF. {depends_on=enable_proforma_invoice} |
| proforma_email_template | VARCHAR(140) | FK → email_template; Subject and message used when emailing a Proforma Invoice. The template gets the Proforma Invoice as doc, e.g. {{ doc.customer_name }}. Leave empty to send the default text. {depends_on=enable_proforma_invoice} |
| naming_series_details | TEXT | Naming Series options {is_virtual=1; read_only=1} |
| load_customer_overview | TINYINT(1) NOT NULL DEFAULT 0 | When off, the Overview tab on a customer shows a Load Overview button and loads only when clicked.; default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (26) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| customer_defaults_section | Section Break |  |
| column_break_4 | Column Break |  |
| item_price_settings_section | Section Break |  |
| sales_transactions_settings_section | Section Break | Transaction Settings |
| experimental_section | Section Break | Experimental |
| section_break_zwh6 | Section Break |  |
| column_break_mla9 | Column Break |  |
| item_price_tab | Tab Break | Pricing |
| transaction_tab | Tab Break | Transaction |
| subcontracting_inward_tab | Tab Break | Subcontracting Inward |
| section_break_avhb | Section Break |  |
| proforma_invoice_section | Section Break | Proforma Invoice |
| customer_defaults_tab | Tab Break | Customer Defaults |
| section_break_lpfl | Section Break |  |
| column_break_hkqv | Column Break |  |
| section_break_htyx | Section Break |  |
| advanced_features_tab | Tab Break | Advanced Features |
| section_break_zero_qty | Section Break | Zero-Quantity Line Items |
| section_break_jcmi | Section Break |  |
| column_break_zwvf | Column Break |  |
| blanket_orders_section | Section Break | Blanket Orders |
| configure | Button | Configure Series |
| default_naming_tab | Tab Break | Document Naming |
| transaction_naming_html | HTML |  |
| customer_overview_section | Section Break | Customer Overview |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_selling_settings_name (name)
- INDEX ix_selling_settings_customer_group (name, customer_group)
- INDEX ix_selling_settings_territory (name, territory)
- INDEX ix_selling_settings_selling_price_list (name, selling_price_list)
- INDEX ix_selling_settings_role_to_override_stop_action (name, role_to_override_stop_action)
- INDEX ix_selling_settings_default_proforma_print_format (name, default_proforma_print_format)
- INDEX ix_selling_settings_proforma_email_template (name, proforma_email_template)

---

4.12 sms_center

Description: SMS Center — Selling module document. Served by the `selling` microservice. Single (one-row settings) document. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\sms_center\sms_center.py` (+ test file)
- class members (7): create_receiver_list [method (not ported)], get_contact_query_for_all_contacts [method (not ported)], get_contact_query_for_all_open_leads [method (not ported)], get_contact_query_for_all_active_employee [method (not ported)], get_contact_query_for_all_sales_person [method (not ported)], get_receiver_nos [method (not ported)], send_sms [method (not ported)]

Doc meta: `actions`=[] · `allow_copy`=1 · `icon`=message-square · `issingle`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| send_to | VARCHAR(140) | one of: , All Contact, All Customer Contact, All Supplier Contact, All Sales Partner Contact, All Lead (Open), All Employee (Active), All Sales Person |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.send_to=='All Customer Contact'} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.send_to=='All Supplier Contact'} |
| sales_partner | VARCHAR(140) | FK → sales_partner {depends_on=eval:doc.send_to=='All Sales Partner Contact'} |
| department | VARCHAR(140) | FK → department {depends_on=eval:doc.send_to=='All Employee (Active)'} |
| branch | VARCHAR(140) | FK → branch {depends_on=eval:doc.send_to=='All Employee (Active)'} |
| receiver_list | TEXT | Receiver List |
| message | TEXT NOT NULL | Messages greater than 160 characters will be split into multiple messages |
| total_characters | INT | Total Characters {read_only=1} |
| total_messages | INT | Total Message(s) {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| create_receiver_list | Button | Create Receiver List |
| column_break9 | Column Break |  |
| send_sms | Button | Send SMS |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sms_center_name (name)
- INDEX ix_sms_center_customer (name, customer)
- INDEX ix_sms_center_supplier (name, supplier)
- INDEX ix_sms_center_sales_partner (name, sales_partner)
- INDEX ix_sms_center_department (name, department)
- INDEX ix_sms_center_branch (name, branch)

---

## Child Tables

4.13 customer_credit_limit

Description: Customer Credit Limit — child table rows embedded in parent documents. Served by the `selling` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\customer_credit_limit\customer_credit_limit.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| credit_limit | DECIMAL(18,6) | Credit Limit {columns=3} |
| overdue_billing_threshold | DECIMAL(18,6) | New Sales Invoices are blocked when the customer's overdue amount exceeds this. Requires 'Restrict Customer Over Billing' in Accounts Settings. {columns=3} |
| company | VARCHAR(140) | FK → company {columns=4} |
| bypass_credit_limit_check | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=3} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customer_credit_limit_name (name)
- INDEX ix_customer_credit_limit_company (name, company)

---

4.14 installation_note_item

Description: Installation Note Item — child table rows embedded in parent documents. Served by the `selling` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\installation_note_item\installation_note_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; oldfieldname=item_code; oldfieldtype=Link} |
| serial_no | TEXT | Serial No {no_copy=1; oldfieldname=serial_no; oldfieldtype=Small Text; print_hide=1; print_width=180px; width=180px} |
| qty | DECIMAL(18,6) NOT NULL | Installed Qty {oldfieldname=qty; oldfieldtype=Currency} |
| description | TEXT | Description {in_global_search=1; oldfieldname=description; oldfieldtype=Data; print_width=300px; read_only=1; width=300px} |
| prevdoc_detail_docname | VARCHAR(140) | Against Document Detail No {no_copy=1; oldfieldname=prevdoc_detail_docname; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| prevdoc_docname | VARCHAR(140) | Against Document No {no_copy=1; oldfieldname=prevdoc_docname; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| prevdoc_doctype | VARCHAR(140) | Document Type {no_copy=1; oldfieldname=prevdoc_doctype; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_installation_note_item_name (name)
- INDEX ix_installation_note_item_item_code (name, item_code)
- INDEX ix_installation_note_item_prevdoc_docname_search (prevdoc_docname)
- INDEX ix_installation_note_item_prevdoc_doctype_search (prevdoc_doctype)
- INDEX ix_installation_note_item_serial_and_batch_bundle (name, serial_and_batch_bundle)

---

4.15 product_bundle_item

Description: Product Bundle Item — child table rows embedded in parent documents. Served by the `selling` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\product_bundle_item\product_bundle_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; link_filters=[["Item","has_variants","=",0]]; oldfieldname=item_code; oldfieldtype=Link} |
| qty | DECIMAL(18,6) NOT NULL | Qty {oldfieldname=qty; oldfieldtype=Currency} |
| description | TEXT | Description {fetch_from=item_code.description; fetch_if_empty=1; oldfieldname=description; oldfieldtype=Text; print_width=300px} |
| rate | DECIMAL(18,6) | Rate {oldfieldname=rate; oldfieldtype=Currency; print_hide=1} |
| uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; fetch_if_empty=1; oldfieldname=uom; oldfieldtype=Link; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_product_bundle_item_name (name)
- INDEX ix_product_bundle_item_item_code (name, item_code)
- INDEX ix_product_bundle_item_uom (name, uom)

---

4.16 proforma_invoice_item

Description: Proforma Invoice Item — child table rows embedded in parent documents. Served by the `selling` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\proforma_invoice_item\proforma_invoice_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=4} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| description | TEXT | Description |
| qty | DECIMAL(18,6) NOT NULL | Quantity {columns=2} |
| uom | VARCHAR(140) | FK → uom {read_only=1} |
| rate | DECIMAL(18,6) | Rate {columns=2; read_only=1} |
| amount | DECIMAL(18,6) | Amount {columns=2; read_only=1} |
| so_detail | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_qty | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_proforma_invoice_item_name (name)
- INDEX ix_proforma_invoice_item_item_code (name, item_code)
- INDEX ix_proforma_invoice_item_uom (name, uom)

---

4.17 quotation_item

Description: Quotation Item — child table rows embedded in parent documents. Served by the `selling` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\quotation_item\quotation_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {bold=1; columns=4; in_import_template=1; oldfieldname=item_code; oldfieldtype=Link; print_width=150px; search_index=1; width=150px} |
| is_product_bundle | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle {depends_on=eval:doc.is_product_bundle} |
| customer_item_code | VARCHAR(140) | Customer's Item Code {print_hide=1; read_only=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1; print_width=150px; width=150px} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {bold=1; columns=2; oldfieldname=qty; oldfieldtype=Currency; print_width=100px; width=100px} |
| stock_uom | VARCHAR(140) | FK → uom {oldfieldname=stock_uom; oldfieldtype=Data; print_hide=1; print_width=100px; read_only=1; width=100px} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {precision=9; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty as per Stock UOM {no_copy=1; print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {oldfieldname=ref_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {oldfieldname=base_ref_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| discount_percentage | DECIMAL(18,6) | Discount (%) on Price List Rate with Margin {depends_on=price_list_rate; oldfieldname=adj_rate; oldfieldtype=Float; print_hide=1; print_width=100px; width=100px} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) | Rate {bold=1; columns=2; in_import_template=1; oldfieldname=export_rate; oldfieldtype=Currency; print_width=100px; width=100px} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| amount | DECIMAL(18,6) | Amount {columns=2; oldfieldname=export_amount; oldfieldtype=Currency; print_width=100px; read_only=1; width=100px} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_rate | DECIMAL(18,6) | Rate (Company Currency) {oldfieldname=basic_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1; read_only=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom {read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {print_hide=1; report_hide=1} |
| projected_qty | DECIMAL(18,6) | Projected Qty {allow_on_submit=1; print_hide=1; read_only=1; report_hide=1} |
| actual_qty | DECIMAL(18,6) | Qty (Warehouse) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| prevdoc_doctype | VARCHAR(140) | FK → doctype {no_copy=1; oldfieldname=prevdoc_doctype; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| prevdoc_docname | VARCHAR(140) | FK via prevdoc_doctype {no_copy=1; oldfieldname=prevdoc_docname; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| item_tax_rate | TEXT | Item Tax Rate {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1; report_hide=1} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1; report_hide=1} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; print_width=150px; read_only=1; width=150px} |
| additional_notes | TEXT | Additional Notes |
| blanket_order | VARCHAR(140) | FK → blanket_order {depends_on=eval:doc.against_blanket_order; no_copy=1; print_hide=1} |
| blanket_order_rate | DECIMAL(18,6) | Blanket Order Rate {depends_on=eval:doc.against_blanket_order; no_copy=1; print_hide=1; read_only=1} |
| against_blanket_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| gross_profit | DECIMAL(18,6) | Gross Profit {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; read_only=1} |
| is_alternative | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| has_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| company_total_stock | DECIMAL(18,6) | Qty (Company) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| ordered_qty | DECIMAL(18,6) NOT NULL | default 0 {no_copy=1; non_negative=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (23) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| section_break_5 | Section Break | Description |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| section_break_16 | Section Break |  |
| discount_and_margin | Section Break | Discount and Margin |
| column_break_18 | Column Break |  |
| section_break1 | Section Break |  |
| col_break3 | Column Break |  |
| item_weight_details | Section Break | Item Weight Details |
| column_break_20 | Column Break |  |
| item_balance | Section Break | Planning |
| column_break_30 | Column Break |  |
| stock_balance | Button | Stock Balance |
| reference | Section Break | Warehouse and Reference |
| col_break4 | Column Break |  |
| shopping_cart_section | Section Break | Shopping Cart |
| section_break_61 | Section Break |  |
| image_section | Section Break | Image |
| section_break_43 | Section Break |  |
| column_break_45 | Column Break |  |
| available_quantity_section | Section Break | Available Quantity |
| column_break_ylrv | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quotation_item_name (name)
- INDEX ix_quotation_item_item_code (name, item_code)
- INDEX ix_quotation_item_item_code_search (item_code)
- INDEX ix_quotation_item_product_bundle (name, product_bundle)
- INDEX ix_quotation_item_stock_uom (name, stock_uom)
- INDEX ix_quotation_item_uom (name, uom)
- INDEX ix_quotation_item_weight_uom (name, weight_uom)
- INDEX ix_quotation_item_warehouse (name, warehouse)
- INDEX ix_quotation_item_prevdoc_doctype (name, prevdoc_doctype)
- INDEX ix_quotation_item_item_tax_template (name, item_tax_template)
- INDEX ix_quotation_item_item_group (name, item_group)
- INDEX ix_quotation_item_brand (name, brand)
- INDEX ix_quotation_item_blanket_order (name, blanket_order)

---

4.18 sales_order_item

Description: Sales Order Item — child table rows embedded in parent documents. Served by the `selling` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\sales_order_item\sales_order_item.py`
- class members (1): max_deliverable_qty [method (not ported)]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=3; oldfieldname=item_code; oldfieldtype=Link; print_width=150px; width=150px} |
| is_product_bundle | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle {depends_on=eval:doc.is_product_bundle; read_only_depends_on=eval:doc.quotation_item} |
| customer_item_code | VARCHAR(140) | Customer's Item Code {print_hide=1; read_only=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1; print_width=150; width=150} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| delivery_date | DATE | Delivery Date {allow_on_submit=1; columns=2; no_copy=1; print_hide=1} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {columns=1; non_negative=1; oldfieldname=qty; oldfieldtype=Currency; print_width=100px; width=100px} |
| stock_uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=stock_uom; oldfieldtype=Data; print_width=70px; read_only=1; width=70px} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; precision=9; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty as per Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {oldfieldname=ref_rate; oldfieldtype=Currency; print_hide=1; print_width=70px; read_only=1; width=70px} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {oldfieldname=base_ref_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| discount_percentage | DECIMAL(18,6) | Discount (%) on Price List Rate with Margin {depends_on=price_list_rate; oldfieldname=adj_rate; oldfieldtype=Float; print_hide=1; print_width=70px; width=70px} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate; print_hide=1} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) | Rate {columns=2; depends_on=eval: doc.type != ""; in_import_template=1; oldfieldname=export_rate; oldfieldtype=Currency; print_width=100px; width=100px} |
| amount | DECIMAL(18,6) | Amount {columns=2; oldfieldname=export_amount; oldfieldtype=Currency; print_width=100px; read_only=1; width=100px} |
| base_rate | DECIMAL(18,6) | Basic Rate (Company Currency) {oldfieldname=basic_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| skip_delivery | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| supplier | VARCHAR(140) | FK → supplier {allow_on_submit=1; print_hide=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom |
| warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.delivered_by_supplier!=1; oldfieldname=reserved_warehouse; oldfieldtype=Link; print_hide=1; print_width=150px; width=150px} |
| target_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.delivered_by_supplier!=1; ignore_user_permissions=1; no_copy=1; print_hide=1} |
| prevdoc_docname | VARCHAR(140) | FK → quotation {no_copy=1; oldfieldname=prevdoc_docname; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| billed_amt | DECIMAL(18,6) | Billed Amt {no_copy=1; print_hide=1; read_only=1} |
| closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| gross_profit | DECIMAL(18,6) | Gross Profit {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| blanket_order | VARCHAR(140) | FK → blanket_order {depends_on=eval:doc.against_blanket_order; no_copy=1; search_index=1} |
| blanket_order_rate | DECIMAL(18,6) | Blanket Order Rate {depends_on=eval:doc.against_blanket_order; no_copy=1; print_hide=1; read_only=1} |
| projected_qty | DECIMAL(18,6) | Projected Qty {allow_on_submit=1; no_copy=1; oldfieldname=projected_qty; oldfieldtype=Currency; print_hide=1; print_width=70px; read_only=1; width=70px} |
| actual_qty | DECIMAL(18,6) | Qty (Warehouse) {allow_on_submit=1; no_copy=1; print_hide=1; print_width=70px; read_only=1; width=70px} |
| ordered_qty | DECIMAL(18,6) | Ordered Qty {no_copy=1; print_hide=1; read_only=1} |
| delivered_qty | DECIMAL(18,6) | Delivered Qty {no_copy=1; oldfieldname=delivered_qty; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| work_order_qty | DECIMAL(18,6) | Work Order Qty {no_copy=1; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty {depends_on=returned_qty; no_copy=1; print_hide=1; read_only=1} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1; report_hide=1} |
| planned_qty | DECIMAL(18,6) | For Production {no_copy=1; oldfieldname=planned_qty; oldfieldtype=Currency; print_hide=1; print_width=50px; read_only=1; report_hide=1; width=50px} |
| produced_qty | DECIMAL(18,6) | For Production {oldfieldname=produced_qty; oldfieldtype=Currency; print_hide=1; print_width=50px; read_only=1; report_hide=1; width=50px} |
| item_tax_rate | TEXT | Item Tax Rate {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1; report_hide=1} |
| transaction_date | DATE | Used for Production Plan {oldfieldname=transaction_date; oldfieldtype=Date; print_hide=1; read_only=1; report_hide=1} |
| additional_notes | TEXT | Additional Notes |
| against_blanket_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| bom_no | VARCHAR(140) | FK → bom {no_copy=1; print_hide=1} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| grant_commission | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.grant_commission; print_hide=1; read_only=1} |
| picked_qty | DECIMAL(18,6) | Picked Qty (in Stock UOM) {no_copy=1; print_hide=1; read_only=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {print_hide=1; read_only=1; search_index=1} |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {print_hide=1; read_only=1} |
| quotation_item | VARCHAR(140) | quotation_item {no_copy=1; read_only=1; search_index=1} |
| material_request | VARCHAR(140) | FK → material_request {search_index=1} |
| material_request_item | VARCHAR(140) | Material Request Item |
| reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {allow_on_submit=1; depends_on=eval:(doc.is_stock_item && !parent.is_subcontracted); print_hide=1; report_hide=1} |
| stock_reserved_qty | DECIMAL(18,6) | default 0 {depends_on=eval: doc.stock_reserved_qty; no_copy=1; non_negative=1; print_hide=1; read_only=1; report_hide=1} |
| production_plan_qty | DECIMAL(18,6) | Production Plan Qty {no_copy=1; print_hide=1; read_only=1} |
| is_stock_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.is_stock_item; print_hide=1; report_hide=1} |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount {print_hide=1} |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| company_total_stock | DECIMAL(18,6) | Qty (Company) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {allow_on_submit=1; print_hide=1; print_width=120px; width=120px} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1; search_index=1} |
| subcontracted_qty | DECIMAL(18,6) | default 0 {allow_on_submit=1; depends_on=eval:parent.is_subcontracted; no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| fg_item | VARCHAR(140) | FK → item {depends_on=eval:parent.is_subcontracted; mandatory_depends_on=eval:parent.is_subcontracted} |
| fg_item_qty | DECIMAL(18,6) | Finished Good Qty {depends_on=eval:parent.is_subcontracted; mandatory_depends_on=eval:parent.is_subcontracted; print_hide=1} |
| requested_qty | DECIMAL(18,6) | Requested Qty {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (30) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| section_break_5 | Section Break | Description |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| section_break_16 | Section Break |  |
| discount_and_margin | Section Break | Discount and Margin |
| column_break_19 | Column Break |  |
| section_break_simple1 | Section Break |  |
| col_break3 | Column Break |  |
| section_break_24 | Section Break |  |
| column_break_27 | Column Break |  |
| drop_ship_section | Section Break | Drop Ship |
| item_weight_details | Section Break | Item Weight Details |
| column_break_21 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse and Reference |
| col_break4 | Column Break |  |
| section_break_63 | Section Break |  |
| planning_section | Section Break | Planning |
| column_break_69 | Column Break |  |
| image_section | Section Break | Image |
| shopping_cart_section | Section Break | Shopping Cart |
| manufacturing_section_section | Section Break | Manufacturing Section |
| inter_transfer_reference_section | Section Break | Inter Transfer Reference |
| column_break_89 | Column Break |  |
| column_break_jpky | Column Break |  |
| available_quantity_section | Section Break | Available Quantity |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| column_break_ihdh | Column Break |  |
| sales_order_schedule_section | Section Break | Sales Order Schedule |
| add_schedule | Button | Add Schedule |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_order_item_name (name)
- INDEX ix_sales_order_item_item_code (name, item_code)
- INDEX ix_sales_order_item_product_bundle (name, product_bundle)
- INDEX ix_sales_order_item_stock_uom (name, stock_uom)
- INDEX ix_sales_order_item_uom (name, uom)
- INDEX ix_sales_order_item_supplier (name, supplier)
- INDEX ix_sales_order_item_weight_uom (name, weight_uom)
- INDEX ix_sales_order_item_warehouse (name, warehouse)
- INDEX ix_sales_order_item_target_warehouse (name, target_warehouse)
- INDEX ix_sales_order_item_prevdoc_docname (name, prevdoc_docname)
- INDEX ix_sales_order_item_prevdoc_docname_search (prevdoc_docname)
- INDEX ix_sales_order_item_brand (name, brand)
- INDEX ix_sales_order_item_item_group (name, item_group)
- INDEX ix_sales_order_item_blanket_order (name, blanket_order)
- INDEX ix_sales_order_item_blanket_order_search (blanket_order)
- INDEX ix_sales_order_item_item_tax_template (name, item_tax_template)
- INDEX ix_sales_order_item_bom_no (name, bom_no)
- INDEX ix_sales_order_item_purchase_order (name, purchase_order)
- INDEX ix_sales_order_item_purchase_order_search (purchase_order)
- INDEX ix_sales_order_item_quotation_item_search (quotation_item)
- INDEX ix_sales_order_item_material_request (name, material_request)
- INDEX ix_sales_order_item_material_request_search (material_request)
- INDEX ix_sales_order_item_cost_center (name, cost_center)
- INDEX ix_sales_order_item_project (name, project)
- INDEX ix_sales_order_item_project_search (project)
- INDEX ix_sales_order_item_fg_item (name, fg_item)

---

4.19 sales_team

Description: Sales Team — child table rows embedded in parent documents. Served by the `selling` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\sales_team\sales_team.py`

Doc meta: `actions`=[] · `document_type`=Setup · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_person | VARCHAR(140) NOT NULL | FK → sales_person {allow_on_submit=1; oldfieldname=sales_person; oldfieldtype=Link; print_width=200px; search_index=1; width=200px} |
| contact_no | VARCHAR(140) | Contact No. {allow_on_submit=1; oldfieldname=contact_no; oldfieldtype=Data; print_width=100px; width=100px} |
| allocated_percentage | DECIMAL(18,6) | Contribution (%) {allow_on_submit=1; oldfieldname=allocated_percentage; oldfieldtype=Currency; print_width=100px; width=100px} |
| allocated_amount | DECIMAL(18,6) | Contribution to Net Total {allow_on_submit=1; oldfieldname=allocated_amount; oldfieldtype=Currency; print_width=120px; read_only=1; width=120px} |
| commission_rate | DECIMAL(18,6) | Commission Rate {allow_on_submit=1; read_only=1} |
| incentives | DECIMAL(18,6) | Incentives {allow_on_submit=1; oldfieldname=incentives; oldfieldtype=Currency} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_team_name (name)
- INDEX ix_sales_team_sales_person (name, sales_person)
- INDEX ix_sales_team_sales_person_search (sales_person)

---

4.20 supplier_number_at_customer

Description: Supplier Number At Customer — child table rows embedded in parent documents. Served by the `selling` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\selling\doctype\supplier_number_at_customer\supplier_number_at_customer.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| supplier_number | VARCHAR(140) | Supplier Number |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_number_at_customer_name (name)
- INDEX ix_supplier_number_at_customer_company (name, company)

---
