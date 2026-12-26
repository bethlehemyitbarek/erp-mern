# SECTION 1: SETUP — Data Model

> ERPNext-MERN · 40 tables (28 standalone + 12 child)

1.1 authorization_control

Description: Authorization Control — Setup module document. Served by the `setup` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\authorization_control\authorization_control.py` (+ test file)
- class members (5): get_appr_user_role [method (not ported)], validate_auth_rule [method (not ported)], bifurcate_based_on_type [method (not ported)], validate_approving_authority [method (not ported)], get_value_based_rule [method (not ported)]

Doc meta: `actions`=[] · `icon`=shield · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_authorization_control_name (name)

---

1.2 authorization_rule

Description: Authorization Rule — Requires approval for transactions above a limit.. Served by the `setup` microservice. Naming: HR-ARU-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\authorization_rule\authorization_rule.py` (+ test file)
- class members (4): check_duplicate_entry [method (not ported)], validate_rule [method (not ported)], _validate_links [method (not ported)], validate [ported]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=HR-ARU-.##### · `description`=Requires approval for transactions above a limit. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/authorization-rule · `icon`=shield-check · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=transaction,based_on,system_user,system_role,approving_user,approving_role · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| transaction | VARCHAR(140) NOT NULL | one of: , Sales Order, Purchase Order, Quotation, Delivery Note, Sales Invoice, Purchase Invoice, Purchase Receipt {in_standard_filter=1; oldfieldname=transaction; oldfieldtype=Select} |
| based_on | VARCHAR(140) NOT NULL | one of: , Grand Total, Average Discount, Customerwise Discount, Itemwise Discount, Item Group wise Discount, Not Applicable {in_standard_filter=1; oldfieldname=based_on; oldfieldtype=Select} |
| customer_or_item | VARCHAR(140) | one of: Customer, Item, Item Group {read_only=1} |
| master_name | VARCHAR(140) | FK via customer_or_item {oldfieldname=master_name; oldfieldtype=Link} |
| company | VARCHAR(140) | FK → company {oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1} |
| value | DECIMAL(18,6) | Authorized Value {oldfieldname=value; oldfieldtype=Currency} |
| system_role | VARCHAR(140) | FK → role {in_standard_filter=1; oldfieldname=system_role; oldfieldtype=Link} |
| to_emp | VARCHAR(140) | FK → employee {ignore_user_permissions=1; oldfieldname=to_emp; oldfieldtype=Link} |
| system_user | VARCHAR(140) | FK → user {oldfieldname=system_user; oldfieldtype=Link} |
| to_designation | VARCHAR(140) | FK → designation {oldfieldname=to_designation; oldfieldtype=Link} |
| approving_role | VARCHAR(140) | FK → role {oldfieldname=approving_role; oldfieldtype=Link} |
| approving_user | VARCHAR(140) | FK → user {oldfieldname=approving_user; oldfieldtype=Link} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_17 | Section Break |  |
| section_break_7 | Section Break |  |
| column_break_10 | Column Break |  |
| section_break_13 | Section Break |  |
| column_break_15 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_authorization_rule_name (name)
- INDEX ix_authorization_rule_company (name, company)
- INDEX ix_authorization_rule_system_role (name, system_role)
- INDEX ix_authorization_rule_to_emp (name, to_emp)
- INDEX ix_authorization_rule_system_user (name, system_user)
- INDEX ix_authorization_rule_to_designation (name, to_designation)
- INDEX ix_authorization_rule_approving_role (name, approving_role)
- INDEX ix_authorization_rule_approving_user (name, approving_user)

---

1.3 branch

Description: Branch — A branch of your company.. Served by the `setup` microservice. Naming: field:branch. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\branch\branch.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:branch · `description`=A branch of your company. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/branch · `icon`=store · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| branch | VARCHAR(140) NOT NULL | unique {oldfieldname=branch; oldfieldtype=Data} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_branch_name (name)
- UNIQUE INDEX uq_branch_branch (branch)

---

1.4 brand

Description: Brand — A brand your items are sold under.. Served by the `setup` microservice. Naming: field:brand. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\brand\brand.py` (+ test file)
- class members (1): validate [pending]
- module functions (1): get_brand_defaults

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:brand · `description`=A brand your items are sold under. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/brand · `icon`=award · `image_field`=image · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (6 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Sales User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Purchase User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Accounts User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Website Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| brand | VARCHAR(140) NOT NULL | unique {allow_in_quick_entry=1; oldfieldname=brand; oldfieldtype=Data} |
| description | TEXT | Description {in_import_template=1; oldfieldname=description; oldfieldtype=Text; width=300px} |
| brand_defaults | Table | Child rows → `item_default` |
| image | VARCHAR(500) | Image |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| defaults | Section Break | Defaults |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_brand_name (name)
- UNIQUE INDEX uq_brand_brand (brand)

---

1.5 company

Description: Company — A legal entity with its own books, like your business or a subsidiary.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: field:company_name. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\company\company.py` (+ test file)
- class members (38): onload [pending], check_if_transactions_exist [method (not ported)], validate [ported], validate_outstanding_sdbnb_transactions [method (not ported)], validate_sdbnb_configuration [method (not ported)], cant_change_valuation_method [method (not ported)], validate_inventory_account_settings [method (not ported)], validate_warehouses [method (not ported)], validate_abbr [method (not ported)], create_default_tax_template [method (not ported)], validate_default_accounts [method (not ported)], get_default_account [method (not ported)], set_default_account [method (not ported)], is_value_new_or_changed [method (not ported)], validate_default_account [method (not ported)], validate_currency [method (not ported)], on_update [pending], create_default_warehouses [method (not ported)], create_default_accounts [method (not ported)], create_round_off_account [method (not ported)], create_default_departments [method (not ported)], validate_coa_input [method (not ported)], validate_perpetual_inventory [method (not ported)], validate_provisional_account_for_non_stock_items [method (not ported)], set_provisional_expense_visibility [method (not ported)], check_country_change [method (not ported)], set_chart_of_accounts [method (not ported)], validate_parent_company [method (not ported)], set_reporting_currency [method (not ported)], validate_pending_reposts [method (not ported)], set_default_accounts [method (not ported)], _set_default_account [method (not ported)], set_mode_of_payment_account [method (not ported)], create_default_cost_center [method (not ported)], after_rename [pending], abbreviate [method (not ported)], on_trash [pending], check_parent_changed [method (not ported)]
- whitelisted server methods (5): get_children, add_node, get_default_company_address, get_billing_shipping_address, create_transaction_deletion_request
- module functions (9): get_name_with_abbr, install_country_fixtures, update_company_current_month_sales, update_company_monthly_sales, update_transactions_annual_history, cache_companies_monthly_sales_history, _should_refresh_total_monthly_sales, get_all_transactions_annual_history, get_timeline_data

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:company_name · `description`=A legal entity with its own books, like your business or a subsidiary. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/company-setup · `grid_page_length`=50 · `icon`=building-complex · `image_field`=company_logo · `is_tree`=1 · `links`=[] · `naming_rule`=By fieldname · `nsm_parent_field`=parent_company · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (13 rows):

| Role | create | delete | email | print | read | report | share | write | export | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts User |  |  | 1 | 1 | 1 |  |  |  |  |  |
| Employee |  |  |  |  | 1 |  |  |  |  |  |
| Sales User |  |  |  |  | 1 |  |  |  |  |  |
| Sales Manager |  |  |  |  | 1 |  |  |  |  |  |
| Purchase User |  |  |  |  | 1 |  |  |  |  |  |
| Stock User |  |  |  |  | 1 |  |  |  |  |  |
| Projects User |  |  |  |  | 1 |  |  |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Auditor |  |  |  |  |  |  |  |  |  | 1 |
| HR User |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  | 1 | 1 |  | 1 |  |  |
| Desk User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company_name | VARCHAR(140) NOT NULL | unique {oldfieldname=company_name; oldfieldtype=Data} |
| abbr | VARCHAR(140) NOT NULL | Abbr {oldfieldname=abbr; oldfieldtype=Data; set_only_once=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1} |
| default_finance_book | VARCHAR(140) | FK → finance_book |
| domain | VARCHAR(140) | Domain |
| parent_company | VARCHAR(140) | FK → company {ignore_user_permissions=1} |
| company_logo | VARCHAR(500) | Company Logo |
| company_description | TEXT | Company Description |
| sales_monthly_history | TEXT | Sales Monthly History {no_copy=1; read_only=1} |
| transactions_annual_history | TEXT | Transactions Annual History {no_copy=1; read_only=1} |
| monthly_sales_target | DECIMAL(18,6) | Monthly Sales Target |
| total_monthly_sales | DECIMAL(18,6) | Total Monthly Sales {no_copy=1; read_only=1} |
| default_currency | VARCHAR(140) NOT NULL | FK → currency {ignore_user_permissions=1} |
| default_letter_head | VARCHAR(140) | FK → letter_head |
| default_holiday_list | VARCHAR(140) | FK → holiday_list |
| default_warehouse_for_sales_return | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0]]} |
| country | VARCHAR(140) NOT NULL | FK → country |
| create_chart_of_accounts_based_on | VARCHAR(140) | one of: , Standard Template, Existing Company |
| chart_of_accounts | VARCHAR(140) | Chart Of Accounts Template {depends_on=eval:doc.create_chart_of_accounts_based_on==="Standard Template"; no_copy=1} |
| existing_company | VARCHAR(140) | FK → company {depends_on=eval:doc.create_chart_of_accounts_based_on==="Existing Company"; ignore_user_permissions=1; no_copy=1} |
| tax_id | VARCHAR(140) | Tax ID |
| date_of_establishment | DATE | Date of Establishment |
| default_bank_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1; oldfieldname=default_bank_account; oldfieldtype=Link} |
| default_cash_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| default_receivable_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1; oldfieldname=receivables_group; oldfieldtype=Link} |
| round_off_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| round_off_cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| write_off_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| bank_charges_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| exchange_gain_loss_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| exchange_gain_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| exchange_loss_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| unrealized_exchange_gain_loss_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| allow_account_creation_against_child_company | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parent_company} |
| default_payable_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1; oldfieldname=payables_group; oldfieldtype=Link} |
| default_expense_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| default_income_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| default_deferred_revenue_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| default_deferred_expense_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| credit_limit | DECIMAL(18,6) | Credit Limit {depends_on=eval:!doc.__islocal; oldfieldname=credit_limit; oldfieldtype=Currency} |
| payment_terms | VARCHAR(140) | FK → payment_terms_template |
| enable_perpetual_inventory | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| default_inventory_account | VARCHAR(140) | FK → account |
| stock_adjustment_account | VARCHAR(140) | FK → account {ignore_user_permissions=1; no_copy=1} |
| default_purchase_price_variance_account | VARCHAR(140) | FK → account; Used for items valued at Standard Cost: the difference between the purchase price and the standard rate is booked here. {ignore_user_permissions=1; no_copy=1; show_description_on_click=1} |
| default_manufacturing_variance_account | VARCHAR(140) | FK → account; For Standard Cost items: the Manufacture/Repack consumed cost vs standard rate difference is booked here. {ignore_user_permissions=1; no_copy=1; show_description_on_click=1} |
| stock_received_but_not_billed | VARCHAR(140) | FK → account {ignore_user_permissions=1; no_copy=1} |
| accumulated_depreciation_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| depreciation_expense_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| series_for_depreciation_entry | VARCHAR(140) | Series for Asset Depreciation Entry (Journal Entry) |
| disposal_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| depreciation_cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| capital_work_in_progress_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| asset_received_but_not_billed | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| exception_budget_approver_role | VARCHAR(140) | FK → role |
| date_of_incorporation | DATE | Date of Incorporation |
| date_of_commencement | DATE | Date of Commencement {depends_on=eval:doc.date_of_incorporation} |
| phone_no | VARCHAR(140) | Phone No {oldfieldname=phone_no; oldfieldtype=Data} |
| fax | VARCHAR(140) | Fax {oldfieldname=fax; oldfieldtype=Data} |
| email | VARCHAR(140) | Email {oldfieldname=email; oldfieldtype=Data} |
| website | VARCHAR(140) | Website {oldfieldname=website; oldfieldtype=Data} |
| registration_details | TEXT | Company registration numbers for your reference. Tax numbers etc. {oldfieldname=registration_details; oldfieldtype=Code} |
| lft | INT | Lft {print_hide=1; read_only=1; search_index=1} |
| rgt | INT | Rgt {print_hide=1; read_only=1; search_index=1} |
| old_parent | VARCHAR(140) | old_parent {print_hide=1; read_only=1} |
| default_selling_terms | VARCHAR(140) | FK → terms_and_conditions |
| default_buying_terms | VARCHAR(140) | FK → terms_and_conditions |
| default_in_transit_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0],["Warehouse","warehouse_type","=","Transit"]]} |
| default_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0]]} |
| sample_retention_warehouse | VARCHAR(140) | FK → warehouse {documentation_url=https://docs.frappe.io/erpnext/retain-sample-stock; link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0]]} |
| unrealized_profit_loss_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| default_discount_account | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| enable_provisional_accounting_for_non_stock_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default_provisional_account | VARCHAR(140) | FK → account {ignore_user_permissions=1; no_copy=1} |
| default_advance_received_account | VARCHAR(140) | FK → account; Only 'Payment Entries' made against this advance account are supported. {depends_on=eval:doc.book_advance_payments_in_separate_party_account; documentation_url=https://docs.erpnext.com/docs/user/manual/en/advance-in-separate-party-account; ignore_user_permissions=1; mandatory_depends_on=book_advance_payments_as_liability; no_copy=1} |
| default_advance_paid_account | VARCHAR(140) | FK → account; Only 'Payment Entries' made against this advance account are supported. {depends_on=eval:doc.book_advance_payments_in_separate_party_account; documentation_url=https://docs.erpnext.com/docs/user/manual/en/advance-in-separate-party-account; ignore_user_permissions=1; mandatory_depends_on=book_advance_payments_as_liability; no_copy=1} |
| book_advance_payments_in_separate_party_account | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this option will allow you to record - <br><br> 1. Advances Received in a <b>Liability Account</b> instead of the <b>Asset Account</b><br><br>2. Advances Paid in an <b>Asset Account</b> instead of the <b> Liability Account</b>; default 0 |
| auto_exchange_rate_revaluation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| auto_err_frequency | VARCHAR(140) | one of: Daily, Weekly, Monthly |
| submit_err_jv | TINYINT(1) NOT NULL DEFAULT 0 | Upon enabling this, the JV will be submitted for a different exchange rate.; default 0 |
| reconcile_on_advance_payment_date | TINYINT(1) NOT NULL DEFAULT 0 | If <b>Enabled</b> - Reconciliation happens on the <b>Advance Payment posting date</b><br> If <b>Disabled</b> - Reconciliation happens on oldest of 2 Dates: <b>Invoice Date</b> or the <b>Advance Payment posting date</b><br> ; default 0 {depends_on=eval: doc.book_advance_payments_in_separate_party_account} |
| default_operating_cost_account | VARCHAR(140) | FK → account |
| round_off_for_opening | VARCHAR(140) | FK → account {depends_on=eval:!doc.__islocal; ignore_user_permissions=1; no_copy=1} |
| reconciliation_takes_effect_on | VARCHAR(140) | one of: Advance Payment Date, Oldest Of Invoice Or Advance, Reconciliation Date; default Oldest Of Invoice Or Advance |
| reporting_currency | VARCHAR(140) | FK → currency {print_hide=1; read_only=1} |
| purchase_expense_account | VARCHAR(140) | FK → account |
| purchase_expense_contra_account | VARCHAR(140) | FK → account |
| service_expense_account | VARCHAR(140) | FK → account; For service item |
| expenses_added_to_stock_account | VARCHAR(140) | FK → account |
| expenses_added_to_stock_contra_account | VARCHAR(140) | FK → account |
| enable_item_wise_inventory_account | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will use the inventory account set in the Item Master or Item Group or Brand. Otherwise, it will use the inventory account set in the Warehouse.; default 0 |
| valuation_method | VARCHAR(140) NOT NULL | one of: FIFO, Moving Average, LIFO; default FIFO |
| default_wip_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0]]} |
| default_fg_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0]]} |
| default_scrap_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","is_group","=",0],["Warehouse","disabled","=",0]]} |
| default_sales_contact | VARCHAR(140) | FK → contact |
| accounts_frozen_till_date | DATE | Accounting entries are frozen up to this date. Only users with the specified role can create or modify entries before this date. |
| role_allowed_for_frozen_entries | VARCHAR(140) | FK → role |
| default_letter_head_report | VARCHAR(140) | FK → letter_head |
| disable_sdbnb_in_sr | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=enable_stock_delivered_but_not_billed; no_copy=1} |
| stock_delivered_but_not_billed | VARCHAR(140) | FK → account {depends_on=enable_stock_delivered_but_not_billed; ignore_user_permissions=1; mandatory_depends_on=enable_stock_delivered_but_not_billed; no_copy=1} |
| enable_stock_delivered_but_not_billed | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the value of goods delivered before invoicing will be recorded in the Stock Delivered But Not Billed account.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (42) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| details | Section Break |  |
| cb0 | Column Break |  |
| sales_settings | Section Break | Buying & Selling Settings |
| column_break_goals | Column Break |  |
| default_settings | Section Break | Default Accounts |
| column_break0 | Column Break |  |
| auto_accounting_for_stock_settings | Section Break | Stock Settings |
| column_break_32 | Column Break |  |
| column_break_40 | Column Break |  |
| budget_detail | Section Break | Budget Detail |
| company_info | Section Break | Address & Contact |
| address_html | HTML |  |
| column_break1 | Column Break |  |
| registration_info | Section Break |  |
| warehouse_defaults_section | Section Break | Warehouse Defaults |
| column_break_ware | Column Break |  |
| column_break_26 | Column Break |  |
| fixed_asset_defaults | Section Break | Fixed Asset Defaults |
| section_break_28 | Section Break | Chart of Accounts |
| advance_payments_section | Section Break | Advance Payments |
| column_break_fwcf | Column Break |  |
| exchange_rate_revaluation_settings_section | Section Break | Exchange Rate Revaluation Settings |
| accounts_tab | Tab Break | Accounts |
| buying_and_selling_tab | Tab Break | Buying and Selling |
| stock_tab | Tab Break | Stock and Manufacturing |
| dashboard_tab | Tab Break | Dashboard |
| manufacturing_section | Section Break | Manufacturing |
| exchange_gain__loss_section | Section Break | Exchange Gain / Loss |
| round_off_section | Section Break | Round Off |
| deferred_accounting_section | Section Break | Deferred Accounting |
| column_break_sttp | Column Break |  |
| column_break_jqfo | Column Break |  |
| column_break_dcdl | Column Break |  |
| purchase_expense_section | Section Break | Purchase Expense |
| column_break_ereg | Column Break |  |
| accounts_closing_tab | Tab Break | Accounts Closing |
| column_break_tawz | Column Break |  |
| accounts_closing_section | Section Break |  |
| section_break_soma | Section Break |  |
| column_break_zqmp | Column Break |  |
| stock_expense_section | Section Break | Stock Expense |
| column_break_gthb | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_company_name (name)
- UNIQUE INDEX uq_company_company_name (company_name)
- INDEX ix_company_default_finance_book (name, default_finance_book)
- INDEX ix_company_parent_company (name, parent_company)
- INDEX ix_company_default_currency (name, default_currency)
- INDEX ix_company_default_letter_head (name, default_letter_head)
- INDEX ix_company_default_holiday_list (name, default_holiday_list)
- INDEX ix_company_default_warehouse_for_sales_return (name, default_warehouse_for_sales_return)
- INDEX ix_company_country (name, country)
- INDEX ix_company_existing_company (name, existing_company)
- INDEX ix_company_default_bank_account (name, default_bank_account)
- INDEX ix_company_default_cash_account (name, default_cash_account)
- INDEX ix_company_default_receivable_account (name, default_receivable_account)
- INDEX ix_company_round_off_account (name, round_off_account)
- INDEX ix_company_round_off_cost_center (name, round_off_cost_center)
- INDEX ix_company_write_off_account (name, write_off_account)
- INDEX ix_company_bank_charges_account (name, bank_charges_account)
- INDEX ix_company_exchange_gain_loss_account (name, exchange_gain_loss_account)
- INDEX ix_company_exchange_gain_account (name, exchange_gain_account)
- INDEX ix_company_exchange_loss_account (name, exchange_loss_account)
- INDEX ix_company_unrealized_exchange_gain_loss_account (name, unrealized_exchange_gain_loss_account)
- INDEX ix_company_default_payable_account (name, default_payable_account)
- INDEX ix_company_default_expense_account (name, default_expense_account)
- INDEX ix_company_default_income_account (name, default_income_account)
- INDEX ix_company_default_deferred_revenue_account (name, default_deferred_revenue_account)
- INDEX ix_company_default_deferred_expense_account (name, default_deferred_expense_account)
- INDEX ix_company_cost_center (name, cost_center)
- INDEX ix_company_payment_terms (name, payment_terms)
- INDEX ix_company_default_inventory_account (name, default_inventory_account)
- INDEX ix_company_stock_adjustment_account (name, stock_adjustment_account)
- INDEX ix_company_default_purchase_price_variance_account (name, default_purchase_price_variance_account)
- INDEX ix_company_default_manufacturing_variance_account (name, default_manufacturing_variance_account)
- INDEX ix_company_stock_received_but_not_billed (name, stock_received_but_not_billed)
- INDEX ix_company_accumulated_depreciation_account (name, accumulated_depreciation_account)
- INDEX ix_company_depreciation_expense_account (name, depreciation_expense_account)
- INDEX ix_company_disposal_account (name, disposal_account)
- INDEX ix_company_depreciation_cost_center (name, depreciation_cost_center)
- INDEX ix_company_capital_work_in_progress_account (name, capital_work_in_progress_account)
- INDEX ix_company_asset_received_but_not_billed (name, asset_received_but_not_billed)
- INDEX ix_company_exception_budget_approver_role (name, exception_budget_approver_role)
- INDEX ix_company_lft_search (lft)
- INDEX ix_company_rgt_search (rgt)
- INDEX ix_company_default_selling_terms (name, default_selling_terms)
- INDEX ix_company_default_buying_terms (name, default_buying_terms)
- INDEX ix_company_default_in_transit_warehouse (name, default_in_transit_warehouse)
- INDEX ix_company_default_warehouse (name, default_warehouse)
- INDEX ix_company_sample_retention_warehouse (name, sample_retention_warehouse)
- INDEX ix_company_unrealized_profit_loss_account (name, unrealized_profit_loss_account)
- INDEX ix_company_default_discount_account (name, default_discount_account)
- INDEX ix_company_default_provisional_account (name, default_provisional_account)
- INDEX ix_company_default_advance_received_account (name, default_advance_received_account)
- INDEX ix_company_default_advance_paid_account (name, default_advance_paid_account)
- INDEX ix_company_default_operating_cost_account (name, default_operating_cost_account)
- INDEX ix_company_round_off_for_opening (name, round_off_for_opening)
- INDEX ix_company_reporting_currency (name, reporting_currency)
- INDEX ix_company_purchase_expense_account (name, purchase_expense_account)
- INDEX ix_company_purchase_expense_contra_account (name, purchase_expense_contra_account)
- INDEX ix_company_service_expense_account (name, service_expense_account)
- INDEX ix_company_expenses_added_to_stock_account (name, expenses_added_to_stock_account)
- INDEX ix_company_expenses_added_to_stock_contra_account (name, expenses_added_to_stock_contra_account)
- INDEX ix_company_default_wip_warehouse (name, default_wip_warehouse)
- INDEX ix_company_default_fg_warehouse (name, default_fg_warehouse)
- INDEX ix_company_default_scrap_warehouse (name, default_scrap_warehouse)
- INDEX ix_company_default_sales_contact (name, default_sales_contact)
- INDEX ix_company_role_allowed_for_frozen_entries (name, role_allowed_for_frozen_entries)
- INDEX ix_company_default_letter_head_report (name, default_letter_head_report)
- INDEX ix_company_stock_delivered_but_not_billed (name, stock_delivered_but_not_billed)

---

1.6 currency_exchange

Description: Currency Exchange — The rate to convert one currency into another.. Served by the `setup` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\currency_exchange\currency_exchange.py` (+ test file)
- class members (2): autoname [pending], validate [ported]

Doc meta: `allow_import`=1 · `description`=The rate to convert one currency into another. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/currency-exchange · `icon`=arrow-right-left · `quick_entry`=1 · `sort_field`=name · `sort_order`=DESC

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | if_owner | import | permlevel | print | read | report | set_user_permissions | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 0 | 1 |
| Accounts User | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| date | DATE NOT NULL | Date {set_only_once=1; width=5} |
| from_currency | VARCHAR(140) NOT NULL | FK → currency {in_standard_filter=1; set_only_once=1; width=3} |
| to_currency | VARCHAR(140) NOT NULL | FK → currency {in_standard_filter=1; set_only_once=1; width=3} |
| exchange_rate | DECIMAL(18,6) NOT NULL | Exchange Rate {precision=9; width=3} |
| for_buying | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {set_only_once=1} |
| for_selling | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {set_only_once=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_currency_exchange_name (name)
- INDEX ix_currency_exchange_from_currency (name, from_currency)
- INDEX ix_currency_exchange_to_currency (name, to_currency)

---

1.7 customer_group

Description: Customer Group — Groups customers, for pricing and reporting.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: field:customer_group_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\customer_group\customer_group.py` (+ test file)
- class members (4): validate [ported], validate_currency_for_receivable_and_advance_account [method (not ported)], before_rename [pending], on_update [pending]
- module functions (2): get_parent_customer_groups, on_doctype_update

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:customer_group_name · `default_view`=Tree · `description`=Groups customers, for pricing and reporting. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/customer-group · `icon`=users · `is_tree`=1 · `links`=[] · `naming_rule`=By fieldname · `nsm_parent_field`=parent_customer_group · `row_format`=Dynamic · `search_fields`=parent_customer_group · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `translated_doctype`=1

Permissions (13 rows):

| Role | email | print | read | report | create | delete | export | import | share | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Sales User | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Sales Master Manager |  |  | 1 |  |  |  |  |  |  | 1 | 1 |  |
| Sales User |  |  | 1 |  |  |  |  |  |  |  | 1 |  |
| Sales Manager |  |  | 1 |  |  |  |  |  |  |  | 1 |  |
| Customer |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User | 1 | 1 | 1 | 1 |  |  |  |  | 1 |  |  |  |
| Item Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer_group_name | VARCHAR(140) NOT NULL | unique {no_copy=1; oldfieldname=customer_group_name; oldfieldtype=Data} |
| parent_customer_group | VARCHAR(140) | FK → customer_group {bold=1; ignore_user_permissions=1; in_import_template=1; oldfieldname=parent_customer_group; oldfieldtype=Link} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | Only leaf nodes are allowed in transaction; default 0 {bold=1; in_import_template=1; oldfieldname=is_group; oldfieldtype=Select} |
| default_price_list | VARCHAR(140) | FK → price_list {ignore_user_permissions=1; in_import_template=1} |
| payment_terms | VARCHAR(140) | FK → payment_terms_template {in_import_template=1} |
| lft | INT | lft {no_copy=1; oldfieldname=lft; oldfieldtype=Int; print_hide=1; report_hide=1; search_index=1} |
| rgt | INT | rgt {no_copy=1; oldfieldname=rgt; oldfieldtype=Int; print_hide=1; report_hide=1; search_index=1} |
| old_parent | VARCHAR(140) | FK → customer_group {ignore_user_permissions=1; no_copy=1; oldfieldname=old_parent; oldfieldtype=Data; print_hide=1; report_hide=1} |
| accounts | Table | Child rows → `party_account` {depends_on=eval:!doc.__islocal} |
| credit_limits | Table | Child rows → `customer_credit_limit` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb0 | Column Break |  |
| default_receivable_account | Section Break | Default Accounts |
| credit_limit_section | Section Break | Credit Limits |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customer_group_name (name)
- UNIQUE INDEX uq_customer_group_customer_group_name (customer_group_name)
- INDEX ix_customer_group_parent_customer_group (name, parent_customer_group)
- INDEX ix_customer_group_default_price_list (name, default_price_list)
- INDEX ix_customer_group_payment_terms (name, payment_terms)
- INDEX ix_customer_group_lft_search (lft)
- INDEX ix_customer_group_rgt_search (rgt)
- INDEX ix_customer_group_old_parent (name, old_parent)

---

1.8 department

Description: Department — A department of your company.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\department\department.py` (+ test file)
- class members (5): autoname [ported], validate [ported], before_rename [pending], on_update [pending], on_trash [pending]
- whitelisted server methods (2): get_children, add_node
- module functions (2): on_doctype_update, get_abbreviated_name

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `description`=A department of your company. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/department · `icon`=building · `is_tree`=1 · `links`=[] · `nsm_parent_field`=parent_department · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (8 rows):

| Role | create | delete | email | print | read | report | share | write | export | import | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Academics User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Employee |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  |  | 1 |
| Projects Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| department_name | VARCHAR(140) NOT NULL | Department {oldfieldname=department_name; oldfieldtype=Data} |
| parent_department | VARCHAR(140) | FK → department {ignore_user_permissions=1; in_import_template=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1; in_import_template=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| lft | INT | lft {print_hide=1; read_only=1} |
| rgt | INT | rgt {print_hide=1; read_only=1} |
| old_parent | VARCHAR(140) | Old Parent {ignore_user_permissions=1; print_hide=1} |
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
- UNIQUE INDEX uk_department_name (name)
- INDEX ix_department_parent_department (name, parent_department)
- INDEX ix_department_company (name, company)

---

1.9 designation

Description: Designation — A job title, like manager or accountant.. Served by the `setup` microservice. Naming: field:designation_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\designation\designation.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:designation_name · `description`=A job title, like manager or accountant. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/designation · `icon`=id-card · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `translated_doctype`=1

Permissions (3 rows):

| Role | create | email | print | read | report | share | write | delete |
|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  |  | 1 |  |  |  |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| designation_name | VARCHAR(140) NOT NULL | unique {oldfieldname=designation_name; oldfieldtype=Data} |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_designation_name (name)
- UNIQUE INDEX uq_designation_designation_name (designation_name)

---

1.10 driver

Description: Driver — Setup module document. Served by the `setup` microservice. Naming: naming_series:. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\driver\driver.py` (+ test file)
- class members (2): validate [ported], set_transporter_address [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `document_type`=Setup · `editable_grid`=1 · `icon`=car · `links`=[] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=full_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=full_name · `track_changes`=1

Permissions (8 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Fleet Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Delivery User |  |  |  |  | 1 | 1 | 1 |  |  |  |
| Delivery Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Fulfillment User |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: HR-DRI-.YYYY.- |
| full_name | VARCHAR(140) NOT NULL | Full Name |
| status | VARCHAR(140) NOT NULL | one of: Active, Suspended, Left |
| transporter | VARCHAR(140) | FK → supplier; Applicable for external driver {allow_in_quick_entry=1} |
| employee | VARCHAR(140) | FK → employee |
| cell_number | VARCHAR(140) | Cellphone Number |
| license_number | VARCHAR(140) | License Number |
| issuing_date | DATE | Issuing Date |
| expiry_date | DATE | Expiry Date |
| driving_license_category | Table | Child rows → `driving_license_category` |
| address | VARCHAR(140) | FK → address |
| user | VARCHAR(140) | FK → user {read_only_depends_on=employee} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| license_details | Section Break | License Details |
| column_break_8 | Column Break |  |
| column_break_10 | Column Break |  |
| driving_license_categories | Section Break | Driving License Categories |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_driver_name (name)
- INDEX ix_driver_transporter (name, transporter)
- INDEX ix_driver_employee (name, employee)
- INDEX ix_driver_address (name, address)
- INDEX ix_driver_user (name, user)

---

1.11 email_digest

Description: Email Digest — A regular email summing up how the business is doing.. Served by the `setup` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\email_digest\email_digest.py` (+ test file)
- class members (56): __init__ [method (not ported)], validate [ported], get_eligible_recipients [method (not ported)], send [method (not ported)], _send [method (not ported)], send_to_recipient [method (not ported)], can_receive_financial_cards [method (not ported)], get_msg_html [method (not ported)], _get_msg_html [method (not ported)], set_title [method (not ported)], set_style [method (not ported)], get_notifications [method (not ported)], get_calendar_events [method (not ported)], get_todo_list [method (not ported)], get_todo_count [method (not ported)], get_issue_list [method (not ported)], get_issue_count [method (not ported)], get_project_list [method (not ported)], get_project_count [method (not ported)], set_accounting_cards [method (not ported)], _set_accounting_cards [method (not ported)], get_income [method (not ported)], get_income_year_to_date [method (not ported)], get_expense_year_to_date [method (not ported)], get_year_to_date_balance [method (not ported)], get_bank_balance [method (not ported)], get_credit_balance [method (not ported)], get_payables [method (not ported)], get_invoiced_amount [method (not ported)], get_expenses_booked [method (not ported)], get_period_amounts [method (not ported)], get_sales_orders_to_bill [method (not ported)], get_sales_orders_to_deliver [method (not ported)], get_purchase_orders_to_receive [method (not ported)], get_purchase_orders_to_bill [method (not ported)], get_type_balance [method (not ported)], get_roots [method (not ported)], get_root_type_accounts [method (not ported)], get_purchase_order [method (not ported)], get_sales_order [method (not ported)], get_pending_purchase_orders [method (not ported)], get_pending_sales_orders [method (not ported)], get_sales_invoice [method (not ported)], get_purchase_invoice [method (not ported)], get_new_quotations [method (not ported)], get_pending_quotations [method (not ported)], get_summary_of_pending [method (not ported)], get_summary_of_pending_quotations [method (not ported)], get_summary_of_doc [method (not ported)], get_total_on [method (not ported)], get_from_to_date [method (not ported)], set_dates [method (not ported)], get_next_sending [method (not ported)], onload [pending], fmt_money [method (not ported)], get_purchase_orders_items_overdue_list [method (not ported)]
- whitelisted server methods (1): get_digest_msg
- module functions (5): send, get_incomes_expenses_for_period, get_count_for_period, get_digest_fiscal_year, get_future_date_for_calendaer_event

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=A regular email summing up how the business is doing. · `document_type`=System · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/email-digest · `icon`=mail · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | print | read | report | share | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  |  |  |  | 1 |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| frequency | VARCHAR(140) NOT NULL | one of: Daily, Weekly, Monthly {in_standard_filter=1} |
| next_send | VARCHAR(140) | Next email will be sent on: {depends_on=eval:doc.enabled; read_only=1} |
| income | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| expenses_booked | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| income_year_to_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| expense_year_to_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| bank_balance | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| credit_balance | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| invoiced_amount | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| payables | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| sales_orders_to_bill | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| purchase_orders_to_bill | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| sales_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| purchase_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| sales_orders_to_deliver | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| purchase_orders_to_receive | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| sales_invoice | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| purchase_invoice | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| new_quotations | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| pending_quotations | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| issue | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| project | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| purchase_orders_items_overdue | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| calendar_events | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| todo_list | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| notifications | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| add_quote | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| recipients | Table MultiSelect | Child rows → `email_digest_recipient` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| settings | Section Break | Email Digest Settings |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| accounts | Section Break | Accounts |
| accounts_module | Column Break | Profit & Loss |
| column_break_16 | Column Break | Balance Sheet |
| work_in_progress | Column Break | Work in Progress |
| operation | Section Break | Operations |
| column_break_21 | Column Break |  |
| column_break_operation | Column Break |  |
| other | Section Break | Other |
| tools | Column Break | Tools |
| column_break_32 | Column Break |    |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_digest_name (name)
- INDEX ix_email_digest_company (name, company)

---

1.12 employee

Description: Employee — Setup module document. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\employee\employee.py` (+ test file)
- class members (33): autoname [pending], validate [ported], after_rename [pending], set_employee_name [method (not ported)], set_salary_currency [method (not ported)], validate_user_details [method (not ported)], validate_user_access [method (not ported)], validate_auto_user_creation [method (not ported)], update_nsm_model [method (not ported)], on_update [pending], before_insert [pending], after_insert [pending], get_previous_user_id [method (not ported)], release_previous_user [method (not ported)], remove_user_access [method (not ported)], remove_user_permissions [method (not ported)], get_added_company_permission [method (not ported)], update_user_permissions [method (not ported)], update_user [method (not ported)], validate_date [method (not ported)], validate_email [method (not ported)], set_preferred_email [method (not ported)], validate_status [method (not ported)], validate_for_enabled_user_id [method (not ported)], update_user_status [method (not ported)], can_reenable_user [method (not ported)], validate_duplicate_user_id [method (not ported)], validate_reports_to [method (not ported)], validate_department_company [method (not ported)], on_trash [pending], after_delete [method (not ported)], validate_preferred_email [method (not ported)], reset_employee_emails_cache [method (not ported)]
- whitelisted server methods (4): deactivate_sales_person, create_user, get_children, get_contact_details
- module functions (19): get_admin_roles, remove_employee_role, update_preferred_email, validate_employee_role, has_permission, get_permission_query_conditions, get_linked_employee_bounds, is_limited_to_linked_employee, has_employee_user_permission, get_linked_user_email, get_employee_email, get_holiday_list_for_employee, is_holiday, disable_sales_persons, get_all_employee_emails, get_employee_emails, on_doctype_update, has_user_permission_for_employee, _get_contact_details

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/employee · `editable_grid`=1 · `icon`=user · `image_field`=image · `is_tree`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `nsm_parent_field`=reports_to · `row_format`=Dynamic · `search_fields`=employee_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (13 rows):

| Role | email | print | read | report | create | delete | export | import | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Employee | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Fleet Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) | Employee {no_copy=1; print_hide=1; report_hide=1} |
| naming_series | VARCHAR(140) | one of: HR-EMP- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; set_only_once=1} |
| salutation | VARCHAR(140) | FK → salutation {oldfieldname=salutation; oldfieldtype=Select} |
| first_name | VARCHAR(140) NOT NULL | First Name |
| middle_name | VARCHAR(140) | Middle Name {allow_in_quick_entry=1} |
| last_name | VARCHAR(140) | Last Name {allow_in_quick_entry=1; in_import_template=1} |
| employee_name | VARCHAR(140) | Full Name {in_global_search=1; in_standard_filter=1; oldfieldname=employee_name; oldfieldtype=Data; read_only=1} |
| image | VARCHAR(500) | Image {no_copy=1} |
| company | VARCHAR(140) NOT NULL | FK → company {print_hide=1; remember_last_selected_value=1} |
| status | VARCHAR(140) NOT NULL | one of: Active, Inactive, Suspended, Left; default Active {oldfieldname=status; oldfieldtype=Select; search_index=1} |
| employee_number | VARCHAR(140) | Employee Number {in_global_search=1; oldfieldname=employee_number; oldfieldtype=Data} |
| gender | VARCHAR(140) NOT NULL | FK → gender {oldfieldname=gender; oldfieldtype=Select} |
| date_of_birth | DATE NOT NULL | Date of Birth {oldfieldname=date_of_birth; oldfieldtype=Date} |
| date_of_joining | DATE NOT NULL | Date of Joining {oldfieldname=date_of_joining; oldfieldtype=Date} |
| emergency_phone_number | VARCHAR(140) | Emergency Phone {bold=1} |
| person_to_be_contacted | VARCHAR(140) | Emergency Contact Name {bold=1} |
| relation | VARCHAR(140) | Relation |
| user_id | VARCHAR(140) | FK → user; System User (login) ID. If set, it will become default for all HR forms. {ignore_user_permissions=1} |
| create_user_permission | TINYINT(1) NOT NULL DEFAULT 0 | This will restrict user access to other employee records; default 1 {depends_on=eval:doc.user_id \|\| doc.create_user_automatically} |
| create_user_automatically | TINYINT(1) NOT NULL DEFAULT 0 | Creates a User account for this employee using the Preferred, Company, or Personal email.; default 0 {depends_on=eval:doc.__islocal && !doc.user_id; set_only_once=1} |
| scheduled_confirmation_date | DATE | Offer Date {oldfieldname=scheduled_confirmation_date; oldfieldtype=Date} |
| final_confirmation_date | DATE | Confirmation Date {oldfieldname=final_confirmation_date; oldfieldtype=Date} |
| contract_end_date | DATE | Contract End Date {oldfieldname=contract_end_date; oldfieldtype=Date} |
| notice_number_of_days | INT | Notice (days) {oldfieldname=notice_number_of_days; oldfieldtype=Int} |
| date_of_retirement | DATE | Date Of Retirement {oldfieldname=date_of_retirement; oldfieldtype=Date} |
| department | VARCHAR(140) | FK → department {in_import_template=1; in_standard_filter=1; oldfieldname=department; oldfieldtype=Link} |
| designation | VARCHAR(140) | FK → designation {in_import_template=1; oldfieldname=designation; oldfieldtype=Link; search_index=1} |
| reports_to | VARCHAR(140) | FK → employee {ignore_user_permissions=1; in_import_template=1; oldfieldname=reports_to; oldfieldtype=Link} |
| branch | VARCHAR(140) | FK → branch {in_import_template=1; oldfieldname=branch; oldfieldtype=Link} |
| holiday_list | VARCHAR(140) | FK → holiday_list; Applicable Holiday List {ignore_user_permissions=1; in_import_template=1; oldfieldname=holiday_list; oldfieldtype=Link} |
| salary_mode | VARCHAR(140) | one of: , Bank, Cash, Cheque {oldfieldname=salary_mode; oldfieldtype=Select} |
| bank_name | VARCHAR(140) | Bank Name {depends_on=eval:doc.salary_mode == 'Bank'; oldfieldname=bank_name; oldfieldtype=Link} |
| bank_ac_no | VARCHAR(140) | Bank A/C No. {depends_on=eval:doc.salary_mode == 'Bank'; oldfieldname=bank_ac_no; oldfieldtype=Data} |
| cell_number | VARCHAR(140) | Mobile {in_global_search=1; in_import_template=1} |
| prefered_contact_email | VARCHAR(140) | one of: , Company Email, Personal Email, User Email |
| prefered_email | VARCHAR(140) | Preferred Email {read_only=1} |
| company_email | VARCHAR(140) | Provide Email Address registered in company {in_global_search=1; in_import_template=1; oldfieldname=company_email; oldfieldtype=Data} |
| personal_email | VARCHAR(140) | Personal Email {in_global_search=1; in_import_template=1} |
| unsubscribed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| permanent_accommodation_type | VARCHAR(140) | one of: , Rented, Owned |
| permanent_address | TEXT | Permanent Address |
| current_accommodation_type | VARCHAR(140) | one of: , Rented, Owned |
| current_address | TEXT | Current Address |
| bio | TEXT | Short biography for website and other publications. |
| passport_number | VARCHAR(140) | Passport Number |
| date_of_issue | DATE | Date of Issue |
| valid_upto | DATE | Valid Up To |
| place_of_issue | VARCHAR(140) | Place of Issue |
| marital_status | VARCHAR(140) | one of: , Single, Married, Divorced, Widowed |
| blood_group | VARCHAR(140) | one of: , A+, A-, B+, B-, AB+, AB-, O+, O- |
| family_background | TEXT | Here you can maintain family details like name and occupation of parent, spouse and children |
| health_details | TEXT | Here you can maintain height, weight, allergies, medical concerns etc |
| education | Table | Child rows → `employee_education` |
| external_work_history | Table | Child rows → `employee_external_work_history` |
| internal_work_history | Table | Child rows → `employee_internal_work_history` |
| resignation_letter_date | DATE | Resignation Letter Date {oldfieldname=resignation_letter_date; oldfieldtype=Date} |
| relieving_date | DATE | Relieving Date {mandatory_depends_on=eval:doc.status == "Left"; no_copy=1; oldfieldname=relieving_date; oldfieldtype=Date} |
| reason_for_leaving | TEXT | Reason for Leaving {oldfieldname=reason_for_leaving; oldfieldtype=Data} |
| leave_encashed | VARCHAR(140) | one of: , Yes, No {oldfieldname=leave_encashed; oldfieldtype=Select} |
| encashment_date | DATE | Encashment Date {depends_on=eval:doc.leave_encashed =="Yes"; oldfieldname=encashment_date; oldfieldtype=Date} |
| held_on | DATE | Exit Interview Held On {oldfieldname=held_on; oldfieldtype=Date} |
| new_workplace | VARCHAR(140) | New Workplace {oldfieldname=new_workplace; oldfieldtype=Data} |
| feedback | TEXT | Feedback {oldfieldname=feedback; oldfieldtype=Text} |
| lft | INT | lft {read_only=1} |
| rgt | INT | rgt {read_only=1} |
| old_parent | VARCHAR(140) | Old Parent {ignore_user_permissions=1} |
| attendance_device_id | VARCHAR(140) | unique {no_copy=1} |
| salary_currency | VARCHAR(140) | FK → currency |
| ctc | DECIMAL(18,6) | Cost to Company (CTC) |
| iban | VARCHAR(140) | IBAN {depends_on=eval:doc.salary_mode == 'Bank'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (39) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| basic_information | Section Break |  |
| column_break1 | Column Break |  |
| emergency_contact_details | Section Break | Emergency Contact |
| erpnext_user | Section Break | User Details |
| employment_details | Tab Break | Joining |
| col_break_22 | Column Break |  |
| salary_information | Tab Break | Salary |
| contact_details | Tab Break | Address & Contacts |
| column_break4 | Column Break |  |
| personal_details | Tab Break | Personal Details |
| column_break6 | Column Break |  |
| educational_qualification | Section Break | Educational Qualification |
| previous_work_experience | Section Break | Previous Work Experience |
| history_in_company | Section Break | History In Company |
| exit | Tab Break | Exit |
| exit_interview_details | Column Break |  |
| attendance_and_leave_details | Tab Break | Attendance & Leaves |
| column_break_44 | Column Break |  |
| column_break_19 | Column Break |  |
| basic_details_tab | Tab Break | Overview |
| company_details_section | Section Break | Company Details |
| column_break_18 | Column Break |  |
| address_section | Section Break | Address |
| column_break_46 | Column Break |  |
| profile_tab | Tab Break | Profile |
| passport_details_section | Section Break | Passport Details |
| column_break_73 | Column Break |  |
| bank_details_section | Section Break | Bank Details |
| column_break_9 | Column Break |  |
| column_break_25 | Column Break |  |
| connections_tab | Tab Break | Connections |
| column_break_32 | Column Break |  |
| column_break_40 | Column Break |  |
| column_break_55 | Column Break |  |
| column_break_99 | Column Break |  |
| feedback_section | Section Break | Feedback |
| column_break_104 | Column Break |  |
| column_break_heye | Column Break |  |
| column_break_xwnm | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_name (name)
- INDEX ix_employee_salutation (name, salutation)
- INDEX ix_employee_company (name, company)
- INDEX ix_employee_status_search (status)
- INDEX ix_employee_gender (name, gender)
- INDEX ix_employee_user_id (name, user_id)
- INDEX ix_employee_department (name, department)
- INDEX ix_employee_designation (name, designation)
- INDEX ix_employee_designation_search (designation)
- INDEX ix_employee_reports_to (name, reports_to)
- INDEX ix_employee_branch (name, branch)
- INDEX ix_employee_holiday_list (name, holiday_list)
- UNIQUE INDEX uq_employee_attendance_device_id (attendance_device_id)
- INDEX ix_employee_salary_currency (name, salary_currency)

---

1.13 employee_group

Description: Employee Group — Setup module document. Served by the `setup` microservice. Naming: field:employee_group_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\employee_group\employee_group.py` (+ test file)
- class members (1): validate [pending]

Doc meta: `actions`=[] · `autoname`=field:employee_group_name · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/employee-group · `editable_grid`=1 · `icon`=users · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 |
| HR User |  |  |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee_group_name | VARCHAR(140) NOT NULL | unique |
| employee_list | Table | Child rows → `employee_group_table` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_00 | Section Break | Employee |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_group_name (name)
- UNIQUE INDEX uq_employee_group_employee_group_name (employee_group_name)

---

1.14 global_defaults

Description: Global Defaults — Setup module document. Served by the `setup` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\global_defaults\global_defaults.py` (+ test file)
- class members (7): validate [ported], on_update [pending], get_defaults [method (not ported)], toggle_rounded_total [method (not ported)], toggle_in_words [method (not ported)], sync_property_setters [method (not ported)], set_disable_rounded_total_on_pos_profiles [method (not ported)]

Doc meta: `actions`=[] · `allow_copy`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/global-defaults · `grid_page_length`=50 · `icon`=settings · `in_create`=1 · `issingle`=1 · `links`=[] · `read_only`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| default_company | VARCHAR(140) | FK → company {ignore_user_permissions=1} |
| country | VARCHAR(140) | FK → country |
| default_distance_unit | VARCHAR(140) | FK → uom |
| default_currency | VARCHAR(140) NOT NULL | FK → currency; default INR {ignore_user_permissions=1} |
| hide_currency_symbol | TINYINT(1) NOT NULL DEFAULT 0 | Do not show any symbol like $ etc next to currencies.; default 0 |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | If disable, 'Rounded Total' field will not be visible in any transaction; default 0 |
| disable_in_words | TINYINT(1) NOT NULL DEFAULT 0 | If disable, 'In Words' field will not be visible in any transaction; default 0 |
| demo_company | VARCHAR(140) | FK → company {read_only=1} |
| use_posting_datetime_for_naming_documents | TINYINT(1) NOT NULL DEFAULT 0 | When checked, the system will use the posting date of the document for naming instead of the creation date.; default 1 |
| enable_item_search_index | TINYINT(1) NOT NULL DEFAULT 0 | Speeds up Item search on large catalogues. Requires a single app server: the index is a file on that server's disk, and several servers would each answer from a different copy. Building it takes about 20 minutes for 3 million items, and runs in the background.; default 0 {show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_8 | Column Break |  |
| defaults_section | Section Break | Defaults |
| general_settings_section | Section Break | General Settings |
| column_break_hnew | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_global_defaults_name (name)
- INDEX ix_global_defaults_default_company (name, default_company)
- INDEX ix_global_defaults_country (name, country)
- INDEX ix_global_defaults_default_distance_unit (name, default_distance_unit)
- INDEX ix_global_defaults_default_currency (name, default_currency)
- INDEX ix_global_defaults_demo_company (name, demo_company)

---

1.15 holiday_list

Description: Holiday List — The holidays and weekly offs of a company or employee.. Served by the `setup` microservice. Naming: field:holiday_list_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\holiday_list\holiday_list.py` (+ test file)
- class members (11): validate [ported], update_total_holidays [method (not ported)], get_weekly_off_dates [method (not ported)], get_supported_countries [method (not ported)], get_local_holidays [method (not ported)], sort_holidays [method (not ported)], get_holidays [method (not ported)], validate_days [method (not ported)], get_weekly_off_date_list [method (not ported)], clear_table [method (not ported)], validate_duplicate_date [method (not ported)]
- whitelisted server methods (1): get_events
- module functions (3): is_holiday, is_half_holiday, local_country_name

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:holiday_list_name · `description`=The holidays and weekly offs of a company or employee. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/holiday-list · `icon`=calendar-off · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (7 rows):

| Role | create | delete | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR User |  |  |  |  |  |  |  |  | 1 |
| Accounts Manager |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  | 1 |
| Projects Manager |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| holiday_list_name | VARCHAR(140) NOT NULL | unique {oldfieldname=holiday_list_name; oldfieldtype=Data} |
| from_date | DATE NOT NULL | From Date |
| to_date | DATE NOT NULL | To Date |
| total_holidays | DECIMAL(18,6) | Total Holidays {precision=1; read_only=1} |
| weekly_off | VARCHAR(140) | one of: , Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday {in_standard_filter=1; no_copy=1; print_hide=1; report_hide=1} |
| holidays | Table | Child rows → `holiday` {oldfieldname=holiday_list_details; oldfieldtype=Table} |
| color | VARCHAR(20) | Color {print_hide=1} |
| country | VARCHAR(140) | Country |
| subdivision | VARCHAR(140) | Subdivision {depends_on=country} |
| is_half_day | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| add_weekly_holidays | Section Break | Add Weekly Holidays |
| get_weekly_off_dates | Button | Add to Holidays |
| holidays_section | Section Break | Holidays |
| clear_table | Button | Clear Table |
| section_break_9 | Section Break |  |
| add_local_holidays | Section Break | Add Local Holidays |
| get_local_holidays | Button | Add to Holidays |
| column_break_euok | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_holiday_list_name (name)
- UNIQUE INDEX uq_holiday_list_holiday_list_name (holiday_list_name)

---

1.16 incoterm

Description: Incoterm — Setup module document. Served by the `setup` microservice. Naming: field:code. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\incoterm\incoterm.py` (+ test file)
- module functions (1): create_incoterms

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:code · `default_view`=List · `editable_grid`=1 · `icon`=ship · `links`=[{"group":"Selling","link_doctype":"Quotation","link_fieldname":"incoterm"},{"group":"Selling","link_doctype":"Sales Order","link_fieldname":"incoterm"},{"group":"Buying","link_doctype":"Request for Quotation","link_fieldname":"incoterm"},{"group":"Buying","link_doctype":"Supplier Quotation","link_fieldname":"incoterm"},{"group":"Buying","link_doctype":"Purchase Order","link_fieldname":"incoterm"},{"group":"Stock","link_doctype":"Delivery Note","link_fieldname":"incoterm"},{"group":"Stock","link_doctype":"Purchase Receipt","link_fieldname":"incoterm"},{"group":"Stock","link_doctype":"Shipment","link_fieldname":"incoterm"},{"group":"Accounts","link_doctype":"Sales Invoice","link_fieldname":"incoterm"},{"group":"Accounts","link_doctype":"Purchase Invoice","link_fieldname":"incoterm"}] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=name · `sort_order`=ASC · `states`=[] · `title_field`=title · `translated_doctype`=1

Permissions (12 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User |  |  |  |  |  | 1 |  |  |  |  |
| Sales User |  |  |  |  |  | 1 |  |  |  |  |
| Accounts User |  |  |  |  |  | 1 |  |  |  |  |
| Stock User |  |  |  |  |  | 1 |  |  |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| code | VARCHAR(140) NOT NULL | unique {length=3} |
| title | VARCHAR(140) NOT NULL | Title |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_incoterm_name (name)
- UNIQUE INDEX uq_incoterm_code (code)

---

1.17 item_group

Description: Item Group — Groups items, for pricing, defaults and reporting.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: field:item_group_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\item_group\item_group.py` (+ test file)
- class members (6): validate [ported], check_item_tax [method (not ported)], on_update [pending], on_trash [pending], delete_child_item_groups_key [method (not ported)], validate_item_group_defaults [method (not ported)]
- whitelisted server methods (1): get_company_resolved_defaults
- module functions (3): get_child_item_groups, get_item_group_defaults, check_company_defaults_permission

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:item_group_name · `default_view`=Tree · `description`=Groups items, for pricing, defaults and reporting. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/item-group · `icon`=boxes · `image_field`=image · `is_tree`=1 · `links`=[] · `max_attachments`=3 · `naming_rule`=By fieldname · `nsm_parent_field`=parent_item_group · `row_format`=Dynamic · `search_fields`=parent_item_group · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `translated_doctype`=1

Permissions (7 rows):

| Role | email | export | print | read | report | create | delete | import | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |  |
| Stock User | 1 |  | 1 | 1 | 1 |  |  |  |  |  |  |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User | 1 |  | 1 | 1 | 1 |  |  |  |  |  |  |
| Purchase User | 1 |  | 1 | 1 | 1 |  |  |  |  |  |  |
| Accounts User | 1 |  | 1 | 1 | 1 |  |  |  |  |  |  |
| Desk User | 1 | 1 | 1 |  | 1 |  |  |  | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_group_name | VARCHAR(140) NOT NULL | unique {oldfieldname=item_group_name; oldfieldtype=Data} |
| parent_item_group | VARCHAR(140) | FK → item_group {bold=1; ignore_user_permissions=1; in_import_template=1; oldfieldname=parent_item_group; oldfieldtype=Link} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | Only leaf nodes are allowed in transaction; default 0 {bold=1; in_import_template=1; oldfieldname=is_group; oldfieldtype=Select} |
| image | VARCHAR(500) | Image |
| item_group_defaults | Table | Child rows → `item_default` |
| taxes | Table | Child rows → `item_tax` |
| lft | INT | lft {no_copy=1; oldfieldname=lft; oldfieldtype=Int; print_hide=1; search_index=1} |
| rgt | INT | rgt {no_copy=1; oldfieldname=rgt; oldfieldtype=Int; print_hide=1; search_index=1} |
| old_parent | VARCHAR(140) | FK → item_group {ignore_user_permissions=1; no_copy=1; oldfieldname=old_parent; oldfieldtype=Data; print_hide=1; report_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| gs | Section Break | General Settings |
| column_break_5 | Column Break |  |
| defaults | Section Break | Defaults |
| sec_break_taxes | Section Break | Item Tax |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_group_name (name)
- UNIQUE INDEX uq_item_group_item_group_name (item_group_name)
- INDEX ix_item_group_parent_item_group (name, parent_item_group)
- INDEX ix_item_group_lft_search (lft)
- INDEX ix_item_group_rgt_search (rgt)
- INDEX ix_item_group_old_parent (name, old_parent)

---

1.18 party_type

Description: Party Type — Setup module document. Served by the `setup` microservice. Naming: field:party_type. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\party_type\party_type.py` (+ test file)
- class members (1): validate [ported]
- module functions (1): get_party_type

Doc meta: `actions`=[] · `autoname`=field:party_type · `editable_grid`=1 · `icon`=tag · `in_create`=1 · `links`=[] · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| party_type | VARCHAR(140) NOT NULL | FK → doctype; unique |
| account_type | VARCHAR(140) NOT NULL | one of: Payable, Receivable |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_party_type_name (name)
- INDEX ix_party_type_party_type (name, party_type)
- UNIQUE INDEX uq_party_type_party_type (party_type)

---

1.19 quotation_lost_reason

Description: Quotation Lost Reason — Setup module document. Served by the `setup` microservice. Naming: field:order_lost_reason. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\quotation_lost_reason\quotation_lost_reason.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:order_lost_reason · `document_type`=Setup · `icon`=circle-x · `links`=[{"is_child_table":1,"link_doctype":"Quotation Lost Reason Detail","link_fieldname":"lost_reason","parent_doctype":"Quotation","table_fieldname":"lost_reasons"}] · `naming_rule`=By fieldname · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (5 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 |  |  |  | 1 |  |  |  |
| Sales Manager | 1 |  |  |  | 1 |  |  |  |
| Maintenance User |  |  |  |  | 1 |  |  |  |
| Maintenance Manager |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| order_lost_reason | VARCHAR(140) NOT NULL | unique {oldfieldname=order_lost_reason; oldfieldtype=Data} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quotation_lost_reason_name (name)
- UNIQUE INDEX uq_quotation_lost_reason_order_lost_reason (order_lost_reason)

---

1.20 sales_partner

Description: Sales Partner — A distributor, dealer or reseller who sells for you on commission.. Served by the `setup` microservice. Naming: field:partner_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\sales_partner\sales_partner.py` (+ test file)
- class members (6): onload [pending], autoname [pending], validate [ported], validate_route [method (not ported)], validate_targets [method (not ported)], get_context [method (not ported)]
- whitelisted server methods (1): get_commission_rate
- module functions (2): get_list_context, get_published_partners

Doc meta: `actions`=[] · `allow_guest_to_view`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:partner_name · `description`=A distributor, dealer or reseller who sells for you on commission. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sales-partner · `icon`=handshake · `links`=[] · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (12 rows):

| Role | email | print | read | report | create | share | write | select |
|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales User | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| partner_name | VARCHAR(140) NOT NULL | unique {oldfieldname=partner_name; oldfieldtype=Data} |
| partner_type | VARCHAR(140) | FK → sales_partner_type {in_import_template=1; in_standard_filter=1; oldfieldname=partner_type; oldfieldtype=Select} |
| territory | VARCHAR(140) NOT NULL | FK → territory {in_standard_filter=1} |
| commission_rate | DECIMAL(18,6) NOT NULL | Commission Rate {oldfieldname=commission_rate; oldfieldtype=Currency} |
| targets | Table | Child rows → `target_detail` {oldfieldname=partner_target_details; oldfieldtype=Table} |
| show_in_website | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| referral_code | VARCHAR(140) | To Track inbound purchase; unique {length=8} |
| route | VARCHAR(140) | unique |
| logo | VARCHAR(500) | Logo |
| partner_website | VARCHAR(140) | Partner website |
| introduction | TEXT | Introduction |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break0 | Column Break |  |
| address_contacts | Section Break | Address & Contacts |
| address_desc | HTML | Address Desc |
| address_html | HTML | Address HTML |
| column_break1 | Column Break |  |
| contact_desc | HTML | Contact Desc |
| contact_html | HTML | Contact HTML |
| partner_target_details_section_break | Section Break | Sales Partner Target |
| website | Section Break | Website |
| column_break_16 | Column Break |  |
| section_break_17 | Section Break |  |
| column_break_20 | Column Break |  |
| section_break_22 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_partner_name (name)
- UNIQUE INDEX uq_sales_partner_partner_name (partner_name)
- INDEX ix_sales_partner_partner_type (name, partner_type)
- INDEX ix_sales_partner_territory (name, territory)
- UNIQUE INDEX uq_sales_partner_referral_code (referral_code)
- UNIQUE INDEX uq_sales_partner_route (route)

---

1.21 sales_person

Description: Sales Person — Someone who sells for you, with targets and commission.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: field:sales_person_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\sales_person\sales_person.py` (+ test file)
- class members (9): validate [ported], onload [pending], load_dashboard_info [method (not ported)], on_update [pending], validate_sales_person [method (not ported)], get_disable_blocker [method (not ported)], get_email_id [method (not ported)], validate_employee_id [method (not ported)], _fetch_activity [method (not ported)]
- whitelisted server methods (1): get_commission_rate
- module functions (2): on_doctype_update, get_timeline_data

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:sales_person_name · `description`=Someone who sells for you, with targets and commission. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sales-person · `icon`=user-round · `is_tree`=1 · `links`=[] · `naming_rule`=By fieldname · `nsm_parent_field`=parent_sales_person · `row_format`=Dynamic · `search_fields`=parent_sales_person · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (10 rows):

| Role | email | print | read | report | create | delete | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Sales User | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_person_name | VARCHAR(140) NOT NULL | unique {oldfieldname=sales_person_name; oldfieldtype=Data} |
| parent_sales_person | VARCHAR(140) | FK → sales_person; Select company name first. {ignore_user_permissions=1; in_import_template=1; oldfieldname=parent_sales_person; oldfieldtype=Link} |
| commission_rate | DECIMAL(18,6) | Commission Rate {in_import_template=1; print_hide=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=is_group; oldfieldtype=Select} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| employee | VARCHAR(140) | FK → employee {in_import_template=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| lft | INT | lft {no_copy=1; oldfieldname=lft; oldfieldtype=Int; print_hide=1; search_index=1} |
| rgt | INT | rgt {no_copy=1; oldfieldname=rgt; oldfieldtype=Int; print_hide=1; search_index=1} |
| old_parent | VARCHAR(140) | old_parent {no_copy=1; oldfieldname=old_parent; oldfieldtype=Data; print_hide=1} |
| targets | Table | Child rows → `target_detail` {oldfieldname=target_details; oldfieldtype=Table} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| name_and_employee_id | Section Break | Name and Employee ID |
| cb0 | Column Break |  |
| target_details_section_break | Section Break | Sales Person Targets |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_person_name (name)
- UNIQUE INDEX uq_sales_person_sales_person_name (sales_person_name)
- INDEX ix_sales_person_parent_sales_person (name, parent_sales_person)
- INDEX ix_sales_person_employee (name, employee)
- INDEX ix_sales_person_department (name, department)
- INDEX ix_sales_person_lft_search (lft)
- INDEX ix_sales_person_rgt_search (rgt)

---

1.22 supplier_group

Description: Supplier Group — Groups suppliers, for terms and reporting.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: field:supplier_group_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\supplier_group\supplier_group.py` (+ test file)
- class members (4): validate [ported], validate_currency_for_payable_and_advance_account [method (not ported)], on_update [pending], on_trash [pending]
- module functions (1): get_parent_supplier_groups

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:supplier_group_name · `default_view`=Tree · `description`=Groups suppliers, for terms and reporting. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/supplier-group · `icon`=users · `is_tree`=1 · `links`=[] · `naming_rule`=By fieldname · `nsm_parent_field`=parent_supplier_group · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `translated_doctype`=1

Permissions (9 rows):

| Role | email | print | read | report | create | delete | export | import | share | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase Manager | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Purchase User | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Purchase Master Manager |  |  | 1 |  |  |  |  |  |  | 1 | 1 |  |
| Purchase Manager |  |  | 1 |  |  |  |  |  |  |  | 1 |  |
| Purchase User |  |  | 1 |  |  |  |  |  |  |  | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 |  |  |  |  | 1 |  |  |  |
| Sales Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier_group_name | VARCHAR(140) NOT NULL | unique {oldfieldname=supplier_type; oldfieldtype=Data} |
| parent_supplier_group | VARCHAR(140) | FK → supplier_group {bold=1; ignore_user_permissions=1; in_import_template=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | Only leaf nodes are allowed in transaction; default 0 {bold=1; in_import_template=1} |
| payment_terms | VARCHAR(140) | FK → payment_terms_template {in_import_template=1} |
| accounts | Table | Child rows → `party_account` {depends_on=eval:!doc.__islocal} |
| lft | INT | lft {no_copy=1; print_hide=1; report_hide=1; search_index=1} |
| rgt | INT | rgt {no_copy=1; print_hide=1; report_hide=1; search_index=1} |
| old_parent | VARCHAR(140) | FK → supplier_group {ignore_user_permissions=1; no_copy=1; print_hide=1; report_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_credit_limit | Section Break | Credit Limit |
| default_payable_account | Section Break | Default Payable Account |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_group_name (name)
- UNIQUE INDEX uq_supplier_group_supplier_group_name (supplier_group_name)
- INDEX ix_supplier_group_parent_supplier_group (name, parent_supplier_group)
- INDEX ix_supplier_group_payment_terms (name, payment_terms)
- INDEX ix_supplier_group_lft_search (lft)
- INDEX ix_supplier_group_rgt_search (rgt)
- INDEX ix_supplier_group_old_parent (name, old_parent)

---

1.23 terms_and_conditions

Description: Terms and Conditions — Standard terms to add to quotes, orders and invoices.. Served by the `setup` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\terms_and_conditions\terms_and_conditions.py` (+ test file)
- class members (2): validate [ported], get_list [method (not ported)]
- whitelisted server methods (1): get_terms_and_conditions
- module functions (12): get_terms_environment, validate_terms_globals, get_attribute_path, has_global, format_terms_value, get_terms_list, validate_terms_and_conditions, get_default_terms, set_terms, clear_stale_terms, clear_inapplicable_terms, get_terms_module

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:title · `description`=Standard terms to add to quotes, orders and invoices. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/terms-and-conditions · `icon`=file-text · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (13 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  |  |  |  |  | 1 |  |  |  |  |
| Purchase User |  |  |  |  |  |  | 1 |  |  |  |  |
| System Manager | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  |  |  |  |  | 1 |  |  |  |  |
| HR User |  |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager | 1 |  |  |  |  |  | 1 |  |  | 1 |  |
| Accounts User |  |  | 1 | 1 |  | 1 | 1 | 1 | 1 |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique {no_copy=1; oldfieldname=title; oldfieldtype=Data} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| terms | TEXT | Terms and Conditions {allow_in_quick_entry=1; in_global_search=1; oldfieldname=terms; oldfieldtype=Text Editor} |
| selling | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| buying | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| copy_attachments_to_transaction | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| terms_and_conditions_help | HTML | Terms and Conditions Help |
| applicable_modules_section | Section Break | Applicable Modules |
| section_break_7 | Section Break |  |
| column_break_ofhb | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_terms_and_conditions_name (name)
- UNIQUE INDEX uq_terms_and_conditions_title (title)

---

1.24 territory

Description: Territory — A region you sell in, to group customers and set targets.. Served by the `setup` microservice. Nested-set tree (lft/rgt). Naming: field:territory_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\territory\territory.py` (+ test file)
- class members (2): validate [ported], on_update [pending]
- module functions (2): on_doctype_update, restrict_customer_territory_permissions

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:territory_name · `description`=A region you sell in, to group customers and set targets. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/territory · `icon`=map · `is_tree`=1 · `links`=[] · `naming_rule`=By fieldname · `nsm_parent_field`=parent_territory · `row_format`=Dynamic · `search_fields`=parent_territory,territory_manager · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `translated_doctype`=1

Permissions (11 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Sales User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Stock User |  |  |  |  |  |  | 1 |  |  |  |  |
| Maintenance User |  |  |  |  |  |  | 1 |  |  |  |  |
| Customer |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  | 1 |  |  | 1 | 1 | 1 | 1 |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| territory_name | VARCHAR(140) NOT NULL | unique {no_copy=1; oldfieldname=territory_name; oldfieldtype=Data} |
| parent_territory | VARCHAR(140) | FK → territory {bold=1; ignore_user_permissions=1; in_import_template=1; oldfieldname=parent_territory; oldfieldtype=Link} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | Only leaf nodes are allowed in transaction; default 0 {bold=1; in_import_template=1; oldfieldname=is_group; oldfieldtype=Select} |
| territory_manager | VARCHAR(140) | FK → sales_person; For reference {oldfieldname=territory_manager; oldfieldtype=Link; search_index=1} |
| lft | INT | lft {no_copy=1; oldfieldname=lft; oldfieldtype=Int; print_hide=1; search_index=1} |
| rgt | INT | rgt {no_copy=1; oldfieldname=rgt; oldfieldtype=Int; print_hide=1; search_index=1} |
| old_parent | VARCHAR(140) | FK → territory {ignore_user_permissions=1; no_copy=1; oldfieldname=old_parent; oldfieldtype=Data; print_hide=1; report_hide=1} |
| targets | Table | Child rows → `target_detail` {oldfieldname=target_details; oldfieldtype=Table} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb0 | Column Break |  |
| target_details_section_break | Section Break | Territory Targets |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_territory_name (name)
- UNIQUE INDEX uq_territory_territory_name (territory_name)
- INDEX ix_territory_parent_territory (name, parent_territory)
- INDEX ix_territory_territory_manager (name, territory_manager)
- INDEX ix_territory_territory_manager_search (territory_manager)
- INDEX ix_territory_lft_search (lft)
- INDEX ix_territory_rgt_search (rgt)
- INDEX ix_territory_old_parent (name, old_parent)

---

1.25 transaction_deletion_record

Description: Transaction Deletion Record — Deletes a company's transactions, keeping its masters.. Served by the `setup` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: TDL.####. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\transaction_deletion_record\transaction_deletion_record.py` (+ test file)
- class members (52): __init__ [method (not ported)], on_discard [method (not ported)], validate [ported], validate_to_delete_list [method (not ported)], _is_any_doctype_in_deletion_list [method (not ported)], generate_job_name_for_task [method (not ported)], generate_job_name_for_next_tasks [method (not ported)], generate_job_name_for_all_tasks [method (not ported)], before_submit [method (not ported)], reset_task_flags [method (not ported)], before_save [pending], on_submit [pending], on_cancel [pending], _set_deletion_cache [method (not ported)], _clear_deletion_cache [method (not ported)], _get_child_tables [method (not ported)], _get_to_delete_row_infos [method (not ported)], _has_company_field [method (not ported)], _get_company_link_fields [method (not ported)], generate_to_delete_list [method (not ported)], populate_doctype_details [method (not ported)], export_to_delete_template_method [method (not ported)], import_to_delete_template_method [method (not ported)], enqueue_task [method (not ported)], execute_task [method (not ported)], delete_notifications [method (not ported)], populate_doctypes_to_be_ignored_table [method (not ported)], validate_running_task_for_doc [method (not ported)], validate_doc_status [method (not ported)], start_deletion_tasks [method (not ported)], _start_deletion_tasks [method (not ported)], delete_bins [method (not ported)], delete_lead_addresses [method (not ported)], delete_lead_linked_records [method (not ported)], reset_company_values [method (not ported)], initialize_doctypes_to_be_deleted_table [method (not ported)], delete_company_transactions [method (not ported)], get_doctypes_to_be_ignored_list [method (not ported)], get_doctypes_with_company_field [method (not ported)], get_all_child_doctypes [method (not ported)], get_number_of_docs_linked_with_specified_company [method (not ported)], get_company_field [method (not ported)], populate_doctypes_table [method (not ported)], delete_child_tables [method (not ported)], delete_docs_linked_with_specified_company [method (not ported)], get_affected_batches [method (not ported)], recalculate_batch_quantities [method (not ported)], delete_document_references [method (not ported)], delete_version_log [method (not ported)], delete_communications [method (not ported)], delete_comments [method (not ported)], unlink_attachments [method (not ported)]
- whitelisted server methods (5): get_protected_doctypes, get_company_link_fields, get_doctypes_to_be_ignored, export_to_delete_template, process_import_template
- module functions (3): _get_protected_doctypes_internal, is_deletion_doc_running, check_for_running_deletion_job

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=TDL.#### · `description`=Deletes a company's transactions, keeping its masters. · `editable_grid`=1 · `icon`=trash · `in_create`=1 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| doctypes | Table | Child rows → `transaction_deletion_record_details` {depends_on=eval:doc.docstatus > 0 && (!doc.doctypes_to_delete || doc.doctypes_to_delete.length == 0); no_copy=1; read_only=1} |
| doctypes_to_delete | Table | Child rows → `transaction_deletion_record_to_delete` |
| doctypes_to_be_ignored | Table | Child rows → `transaction_deletion_record_item` |
| amended_from | VARCHAR(140) | FK → transaction_deletion_record {no_copy=1; print_hide=1; read_only=1} |
| status | VARCHAR(140) | one of: Queued, Running, Failed, Completed, Cancelled {no_copy=1; read_only=1} |
| delete_bin_data_status | VARCHAR(140) | one of: Pending, Completed, Skipped; default Pending {no_copy=1; read_only=1} |
| delete_leads_and_addresses_status | VARCHAR(140) | one of: Pending, Completed, Skipped; default Pending {no_copy=1; read_only=1} |
| reset_company_default_values_status | VARCHAR(140) | one of: Pending, Completed, Skipped; default Pending {no_copy=1; read_only=1} |
| clear_notifications_status | VARCHAR(140) | one of: Pending, Completed, Skipped; default Pending {no_copy=1; read_only=1} |
| initialize_doctypes_table_status | VARCHAR(140) | one of: Pending, Completed, Skipped; default Pending {no_copy=1; read_only=1} |
| delete_transactions_status | VARCHAR(140) | one of: Pending, Completed, Skipped; default Pending {no_copy=1; read_only=1} |
| error_log | TEXT | Error Log {depends_on=eval: doc.error_log} |
| process_in_single_transaction | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_tbej | Section Break |  |
| tasks_section | Section Break | Tasks |
| column_break_tasks_1 | Column Break |  |
| column_break_tasks_2 | Column Break |  |
| section_break_qpwb | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_transaction_deletion_record_name (name)
- INDEX ix_transaction_deletion_record_company (name, company)
- INDEX ix_transaction_deletion_record_amended_from (name, amended_from)

---

1.26 uom

Description: UOM — A unit you measure items in, like kg or box.. Served by the `setup` microservice. Naming: field:uom_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\uom\uom.py` (+ test file)
- class members (1): before_rename [pending]
- module functions (1): validate_uoms_are_enabled

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:uom_name · `description`=A unit you measure items in, like kg or box. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/uom · `icon`=ruler · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `translated_doctype`=1

Permissions (6 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Stock User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Sales User |  |  | 1 | 1 |  | 1 | 1 | 1 | 1 |  |  |
| Sales Manager |  |  | 1 | 1 |  | 1 | 1 | 1 | 1 |  |  |
| Desk User |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| uom_name | VARCHAR(140) NOT NULL | unique {oldfieldname=uom_name; oldfieldtype=Data} |
| must_be_whole_number | TINYINT(1) NOT NULL DEFAULT 0 | Check this to disallow fractions. (for Nos); default 0 {in_import_template=1} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| symbol | VARCHAR(140) | Symbol |
| common_code | VARCHAR(140) | According to CEFACT/ICG/2010/IC013 or CEFACT/ICG/2010/IC010 {length=3} |
| description | TEXT | Description |
| category | VARCHAR(140) | FK → uom_category {allow_in_quick_entry=1; in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_obth | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_uom_name (name)
- UNIQUE INDEX uq_uom_uom_name (uom_name)
- INDEX ix_uom_category (name, category)

---

1.27 uom_conversion_factor

Description: UOM Conversion Factor — How many of one unit make another, like 1000 g in a kg.. Served by the `setup` microservice. Naming: MAT-UOM-CNV-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\uom_conversion_factor\uom_conversion_factor.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `autoname`=MAT-UOM-CNV-.##### · `description`=How many of one unit make another, like 1000 g in a kg. · `editable_grid`=1 · `icon`=ruler · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| category | VARCHAR(140) NOT NULL | FK → uom_category {in_standard_filter=1} |
| from_uom | VARCHAR(140) NOT NULL | FK → uom {in_standard_filter=1} |
| to_uom | VARCHAR(140) NOT NULL | FK → uom {in_standard_filter=1} |
| value | DECIMAL(18,6) NOT NULL | Value {precision=9} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_2 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_uom_conversion_factor_name (name)
- INDEX ix_uom_conversion_factor_category (name, category)
- INDEX ix_uom_conversion_factor_from_uom (name, from_uom)
- INDEX ix_uom_conversion_factor_to_uom (name, to_uom)

---

1.28 vehicle

Description: Vehicle — Setup module document. Served by the `setup` microservice. Naming: field:license_plate. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\vehicle\vehicle.py` (+ test file)
- class members (1): validate [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:license_plate · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/vehicle · `editable_grid`=1 · `icon`=car · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=license_plate,location,model · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (5 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Fleet Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Delivery User |  |  |  |  | 1 | 1 | 1 |  |  |  |
| Delivery Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Fulfillment User |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| license_plate | VARCHAR(140) NOT NULL | unique {no_copy=1} |
| make | VARCHAR(140) NOT NULL | Make |
| model | VARCHAR(140) NOT NULL | Model {in_standard_filter=1} |
| last_odometer | INT NOT NULL | Odometer Value (Last) {no_copy=1; set_only_once=1} |
| acquisition_date | DATE | Acquisition Date |
| location | VARCHAR(140) | Location |
| chassis_no | VARCHAR(140) | Chassis No |
| vehicle_value | DECIMAL(18,6) | Vehicle Value {print_hide_if_no_value=1} |
| employee | VARCHAR(140) | FK → employee {in_standard_filter=1} |
| insurance_company | VARCHAR(140) | Insurance Company |
| policy_no | VARCHAR(140) | Policy No |
| start_date | DATE | Start Date |
| end_date | DATE | End Date |
| fuel_type | VARCHAR(140) NOT NULL | one of: Petrol, Diesel, Natural Gas, Electric {in_standard_filter=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| carbon_check_date | DATE | Last Carbon Check |
| color | VARCHAR(140) | Color |
| wheels | INT | Wheels |
| doors | INT | Doors |
| amended_from | VARCHAR(140) | FK → vehicle {no_copy=1; print_hide=1; read_only=1} |
| company | VARCHAR(140) | FK → company {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| vehicle_details | Section Break | Details |
| column_break_8 | Column Break |  |
| insurance_details | Section Break | Insurance Details |
| column_break_15 | Column Break |  |
| additional_details | Section Break | Additional Details |
| column_break_21 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_vehicle_name (name)
- UNIQUE INDEX uq_vehicle_license_plate (license_plate)
- INDEX ix_vehicle_employee (name, employee)
- INDEX ix_vehicle_uom (name, uom)
- INDEX ix_vehicle_amended_from (name, amended_from)
- INDEX ix_vehicle_company (name, company)

---

## Child Tables

1.29 driving_license_category

Description: Driving License Category — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\driving_license_category\driving_license_category.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| class | VARCHAR(140) | Driver licence class |
| description | VARCHAR(140) | Description |
| issuing_date | DATE | Issuing Date |
| expiry_date | DATE | Expiry Date |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_driving_license_category_name (name)

---

1.30 email_digest_recipient

Description: Email Digest Recipient — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\email_digest_recipient\email_digest_recipient.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| recipient | VARCHAR(140) NOT NULL | FK → user |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_email_digest_recipient_name (name)
- INDEX ix_email_digest_recipient_recipient (name, recipient)

---

1.31 employee_education

Description: Employee Education — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\employee_education\employee_education.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| school_univ | TEXT | School/University {oldfieldname=school_univ; oldfieldtype=Small Text} |
| qualification | VARCHAR(140) | Qualification {oldfieldname=qualification; oldfieldtype=Data; print_width=100px; width=100px} |
| level | VARCHAR(140) | one of: Graduate, Post Graduate, Under Graduate {oldfieldname=level; oldfieldtype=Select} |
| year_of_passing | INT | Year of Passing {oldfieldname=year_of_passing; oldfieldtype=Int} |
| class_per | VARCHAR(140) | Class / Percentage {oldfieldname=class_per; oldfieldtype=Data} |
| maj_opt_subj | TEXT | Major/Optional Subjects {oldfieldname=maj_opt_subj; oldfieldtype=Text} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_education_name (name)

---

1.32 employee_external_work_history

Description: Employee External Work History — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\employee_external_work_history\employee_external_work_history.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company_name | VARCHAR(140) | Company {oldfieldname=company_name; oldfieldtype=Data} |
| designation | VARCHAR(140) | Designation {oldfieldname=designation; oldfieldtype=Data} |
| salary | DECIMAL(18,6) | Salary {oldfieldname=salary; oldfieldtype=Currency} |
| address | TEXT | Address {oldfieldname=address; oldfieldtype=Small Text} |
| contact | VARCHAR(140) | Contact {oldfieldname=contact; oldfieldtype=Data} |
| total_experience | VARCHAR(140) | Total Experience {oldfieldname=total_experience; oldfieldtype=Data} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_external_work_history_name (name)

---

1.33 employee_group_table

Description: Employee Group Table — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\employee_group_table\employee_group_table.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) | FK → employee |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name} |
| user_id | VARCHAR(140) | ERPNext User ID {fetch_from=employee.user_id; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_group_table_name (name)
- INDEX ix_employee_group_table_employee (name, employee)

---

1.34 employee_internal_work_history

Description: Employee Internal Work History — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\employee_internal_work_history\employee_internal_work_history.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| branch | VARCHAR(140) | FK → branch {oldfieldname=branch; oldfieldtype=Select} |
| department | VARCHAR(140) | FK → department {oldfieldname=department; oldfieldtype=Select} |
| designation | VARCHAR(140) | FK → designation {oldfieldname=designation; oldfieldtype=Select} |
| from_date | DATE | From Date {oldfieldname=from_date; oldfieldtype=Date} |
| to_date | DATE | To Date {oldfieldname=to_date; oldfieldtype=Date} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_internal_work_history_name (name)
- INDEX ix_employee_internal_work_history_branch (name, branch)
- INDEX ix_employee_internal_work_history_department (name, department)
- INDEX ix_employee_internal_work_history_designation (name, designation)

---

1.35 holiday

Description: Holiday — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\holiday\holiday.py`

Doc meta: `actions`=[] · `document_type`=Setup · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| holiday_date | DATE NOT NULL | Date {columns=2; oldfieldname=holiday_date; oldfieldtype=Date} |
| description | TEXT NOT NULL | Description {columns=3; print_width=300px; width=300px} |
| weekly_off | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| is_half_day | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2; in_preview=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_holiday_name (name)

---

1.36 quotation_lost_reason_detail

Description: Quotation Lost Reason Detail — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\quotation_lost_reason_detail\quotation_lost_reason_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| lost_reason | VARCHAR(140) | FK → quotation_lost_reason |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quotation_lost_reason_detail_name (name)
- INDEX ix_quotation_lost_reason_detail_lost_reason (name, lost_reason)

---

1.37 target_detail

Description: Target Detail — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\target_detail\target_detail.py` (+ test file)
- module functions (1): validate_targets

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_group | VARCHAR(140) | FK → item_group {in_filter=1; oldfieldname=item_group; oldfieldtype=Link; search_index=1} |
| fiscal_year | VARCHAR(140) NOT NULL | FK → fiscal_year {in_filter=1; oldfieldname=fiscal_year; oldfieldtype=Select; search_index=1} |
| target_qty | DECIMAL(18,6) | Target Qty {oldfieldname=target_qty; oldfieldtype=Currency} |
| target_amount | DECIMAL(18,6) | Target  Amount {in_filter=1; oldfieldname=target_amount; oldfieldtype=Currency; search_index=1} |
| distribution_id | VARCHAR(140) NOT NULL | FK → monthly_distribution |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_target_detail_name (name)
- INDEX ix_target_detail_item_group (name, item_group)
- INDEX ix_target_detail_item_group_search (item_group)
- INDEX ix_target_detail_fiscal_year (name, fiscal_year)
- INDEX ix_target_detail_fiscal_year_search (fiscal_year)
- INDEX ix_target_detail_target_amount_search (target_amount)
- INDEX ix_target_detail_distribution_id (name, distribution_id)

---

1.38 transaction_deletion_record_item

Description: Transaction Deletion Record Item — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\transaction_deletion_record_item\transaction_deletion_record_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doctype_name | VARCHAR(140) NOT NULL | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_transaction_deletion_record_item_name (name)
- INDEX ix_transaction_deletion_record_item_doctype_name (name, doctype_name)

---

1.39 transaction_deletion_record_to_delete

Description: Transaction Deletion Record To Delete — child table rows embedded in parent documents. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\transaction_deletion_record_to_delete\transaction_deletion_record_to_delete.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doctype_name | VARCHAR(140) | FK → doctype |
| company_field | VARCHAR(140) | Company link field name used for filtering (optional - leave empty to delete all records) |
| document_count | INT | Document Count {read_only=1} |
| child_doctypes | TEXT | Child tables that will also be deleted {read_only=1} |
| deleted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_transaction_deletion_record_to_delete_name (name)
- INDEX ix_transaction_deletion_record_to_delete_doctype_name (name, doctype_name)

---

1.40 website_item_group

Description: Website Item Group — Cross Listing of Item in multiple groups. Served by the `setup` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\setup\doctype\website_item_group\website_item_group.py`

Doc meta: `actions`=[] · `description`=Cross Listing of Item in multiple groups · `document_type`=Other · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_group | VARCHAR(140) NOT NULL | FK → item_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_item_group_name (name)
- INDEX ix_website_item_group_item_group (name, item_group)

---
