# SECTION 2: ACCOUNTS — Data Model

> ERPNext-MERN · 190 tables (91 standalone + 99 child)

2.1 account

Description: Account — A ledger in your chart of accounts that entries are posted to.. Served by the `accounts` microservice. Nested-set tree (lft/rgt). Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\account\account.py` (+ test file)
- class members (29): on_update [pending], onload [pending], is_allowed_to_set_frozen_value [method (not ported)], autoname [ported], validate [ported], validate_parent_child_account_type [method (not ported)], validate_parent [method (not ported)], set_root_and_report_type [method (not ported)], validate_report_type_change [method (not ported)], validate_receivable_payable_account_type [method (not ported)], validate_stock_account_type_change [method (not ported)], stock_ledger_entry_exists [method (not ported)], validate_root_details [method (not ported)], validate_root_company_and_sync_account_to_children [method (not ported)], validate_disabled [method (not ported)], validate_group_or_ledger [method (not ported)], validate_default_accounts_in_company [method (not ported)], validate_frozen_accounts_modifier [method (not ported)], validate_balance_must_be_debit_or_credit [method (not ported)], validate_account_currency [method (not ported)], validate_account_number [method (not ported)], create_account_for_child_company [method (not ported)], convert_group_to_ledger [method (not ported)], convert_ledger_to_group [method (not ported)], check_gle_exists [method (not ported)], check_if_child_exists [method (not ported)], validate_mandatory [method (not ported)], on_trash [pending], generator [method (not ported)]
- whitelisted server methods (3): update_account_number, merge_account, get_root_company
- module functions (16): get_parent_account, get_blocking_period_closing_voucher, has_closing_balance, get_account_currency, on_doctype_update, get_account_autoname, validate_rename_in_child_company, update_child_company_account_number, set_account_name_and_number, validate_accounts_can_be_merged, validate_balance_after_merge, get_balance_after_merge, get_merge_properties, sync_update_account_number_in_child, _ensure_idle_system, get_company_default_account_fields

Doc meta: `actions`=[] · `allow_copy`=1 · `allow_import`=1 · `default_view`=Tree · `description`=A ledger in your chart of accounts that entries are posted to. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/chart-of-accounts · `icon`=vault · `is_tree`=1 · `links`=[] · `nsm_parent_field`=parent_account · `row_format`=Dynamic · `search_fields`=account_number · `show_name_in_global_search`=1 · `show_preview_popup`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (17 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Auditor |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Sales User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Purchase User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR User |  |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account_name | VARCHAR(140) NOT NULL | Account Name {no_copy=1; oldfieldname=account_name; oldfieldtype=Data} |
| account_number | VARCHAR(140) | Account Number {in_import_template=1; in_standard_filter=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=parent_account.company; fetch_if_empty=1; in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1; set_only_once=1} |
| root_type | VARCHAR(140) | one of: , Asset, Liability, Income, Expense, Equity {in_standard_filter=1; read_only=1} |
| report_type | VARCHAR(140) | one of: , Balance Sheet, Profit and Loss {in_standard_filter=1; read_only=1} |
| account_currency | VARCHAR(140) | FK → currency {depends_on=eval:doc.is_group==0; in_import_template=1} |
| parent_account | VARCHAR(140) NOT NULL | FK → account {ignore_user_permissions=1; in_preview=1; oldfieldname=parent_account; oldfieldtype=Link; search_index=1} |
| account_type | VARCHAR(140) | one of: , Accumulated Depreciation, Asset Received But Not Billed, Bank, Cash, Chargeable, Capital Work in Progress, Cost of Goods Sold, Current Asset, Current Liability, Depreciation, Direct Expense, Direct Income, Equity, Expense Account, Expenses Included In Asset Valuation, Expenses Included In Valuation, Fixed Asset, Income Account, Indirect Expense, Indirect Income, Liability, Payable, Receivable, Round Off, Round Off for Opening, Stock, Stock Adjustment, Stock Received But Not Billed, Stock Delivered But Not Billed, Service Received But Not Billed, Tax, Temporary; Setting Account Type helps in selecting this Account in transactions. {in_import_template=1; in_preview=1; in_standard_filter=1; oldfieldname=account_type; oldfieldtype=Select; search_index=1} |
| tax_rate | DECIMAL(18,6) | Rate at which this tax is applied {oldfieldname=tax_rate; oldfieldtype=Currency} |
| freeze_account | VARCHAR(140) | one of: No, Yes; If the account is frozen, entries are allowed to restricted users. {oldfieldname=freeze_account; oldfieldtype=Select} |
| balance_must_be | VARCHAR(140) | one of: , Debit, Credit |
| lft | INT | Lft {print_hide=1; read_only=1; search_index=1} |
| rgt | INT | Rgt {print_hide=1; read_only=1; search_index=1} |
| old_parent | VARCHAR(140) | Old Parent {print_hide=1; read_only=1} |
| include_in_gross | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.report_type == 'Profit and Loss' && !doc.is_group)} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| account_category | VARCHAR(140) | FK → account_category; Used with Financial Report Template |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| properties | Section Break |  |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_account_name (name)
- INDEX ix_account_company (name, company)
- INDEX ix_account_account_currency (name, account_currency)
- INDEX ix_account_parent_account (name, parent_account)
- INDEX ix_account_parent_account_search (parent_account)
- INDEX ix_account_account_type_search (account_type)
- INDEX ix_account_lft_search (lft)
- INDEX ix_account_rgt_search (rgt)
- INDEX ix_account_account_category (name, account_category)

---

2.2 account_category

Description: Account Category — Groups accounts into the lines your financial statements show.. Served by the `accounts` microservice. Naming: field:account_category_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\account_category\account_category.py` (+ test file)
- class members (1): after_rename [pending]
- module functions (2): import_account_categories, create_account_categories

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:account_category_name · `description`=Groups accounts into the lines your financial statements show. · `grid_page_length`=50 · `icon`=folder-tree · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"Account","link_fieldname":"account_category"}] · `naming_rule`=By fieldname · `row_format`=Dynamic · `search_fields`=account_category_name, root_type · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account_category_name | VARCHAR(140) NOT NULL | unique {in_standard_filter=1} |
| description | TEXT | Description |
| root_type | VARCHAR(140) | one of: , Asset, Liability, Income, Expense, Equity {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_qluu | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_account_category_name (name)
- UNIQUE INDEX uq_account_category_account_category_name (account_category_name)

---

2.3 account_closing_balance

Description: Account Closing Balance — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\account_closing_balance\account_closing_balance.py` (+ test file)
- module functions (8): make_closing_entries, get_closing_balance_row, aggregate_with_last_account_closing_balance, generate_key, get_previous_closing_entries, set_amount_in_reporting_currency, get_reporting_currency_exchange_rate, set_amount_with_exchange_rate

Doc meta: `actions`=[] · `default_view`=List · `document_type`=Document · `is_submittable`=1 · `icon`=scale · `in_create`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | email | export | print | read | report |
|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 |
| Auditor |  | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| closing_date | DATE | Closing Date {in_filter=1; oldfieldname=posting_date; oldfieldtype=Date; search_index=1} |
| account | VARCHAR(140) | FK → account {in_filter=1; in_standard_filter=1; oldfieldname=account; oldfieldtype=Link; search_index=1} |
| cost_center | VARCHAR(140) | FK → cost_center {in_filter=1; oldfieldname=cost_center; oldfieldtype=Link} |
| debit | DECIMAL(18,6) | Debit Amount {oldfieldname=debit; oldfieldtype=Currency} |
| credit | DECIMAL(18,6) | Credit Amount {oldfieldname=credit; oldfieldtype=Currency} |
| account_currency | VARCHAR(140) | FK → currency |
| debit_in_account_currency | DECIMAL(18,6) | Debit Amount in Account Currency |
| credit_in_account_currency | DECIMAL(18,6) | Credit Amount in Account Currency |
| project | VARCHAR(140) | FK → project |
| company | VARCHAR(140) | FK → company {in_filter=1; in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; search_index=1} |
| finance_book | VARCHAR(140) | FK → finance_book |
| period_closing_voucher | VARCHAR(140) | FK → period_closing_voucher {in_standard_filter=1; search_index=1} |
| is_period_closing_voucher_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| debit_in_reporting_currency | DECIMAL(18,6) | Debit Amount in Reporting Currency |
| credit_in_reporting_currency | DECIMAL(18,6) | Credit Amount in Reporting Currency |
| reporting_currency_exchange_rate | DECIMAL(18,6) | Reporting Currency Exchange Rate {precision=9} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_account_closing_balance_name (name)
- INDEX ix_account_closing_balance_closing_date_search (closing_date)
- INDEX ix_account_closing_balance_account (name, account)
- INDEX ix_account_closing_balance_account_search (account)
- INDEX ix_account_closing_balance_cost_center (name, cost_center)
- INDEX ix_account_closing_balance_account_currency (name, account_currency)
- INDEX ix_account_closing_balance_project (name, project)
- INDEX ix_account_closing_balance_company (name, company)
- INDEX ix_account_closing_balance_company_search (company)
- INDEX ix_account_closing_balance_finance_book (name, finance_book)
- INDEX ix_account_closing_balance_period_closing_voucher (name, period_closing_voucher)
- INDEX ix_account_closing_balance_period_closing_voucher_search (period_closing_voucher)

---

2.4 accounting_dimension

Description: Accounting Dimension — An extra way to tag entries, like branch or region, beyond cost centers.. Served by the `accounts` microservice. Naming: field:label. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\accounting_dimension\accounting_dimension.py` (+ test file)
- class members (9): before_insert [pending], validate [ported], validate_doctype [method (not ported)], validate_document_type_change [method (not ported)], validate_fieldname_conflict [method (not ported)], validate_dimension_defaults [method (not ported)], on_update [pending], on_trash [pending], set_fieldname_and_label [method (not ported)]
- whitelisted server methods (2): disable_dimension, get_dimensions_for_user
- module functions (15): make_dimension_in_accounting_doctypes, add_dimension_to_budget_doctype, delete_accounting_dimension, update_dimension_filter_options, toggle_disabling, get_doctypes_with_dimensions, get_accounting_dimensions, get_checks_for_pl_and_bs_accounts, get_dimension_with_children, get_dimension_filter_values, get_dimension_filter_condition, get_dimension_filter_sql_condition, get_dimensions, create_accounting_dimensions_for_doctype, get_dimension_fieldname

Doc meta: `actions`=[] · `autoname`=field:label · `description`=An extra way to tag entries, like branch or region, beyond cost centers. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/accounting-dimensions · `icon`=layers · `links`=[] · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | unique |
| fieldname | VARCHAR(140) | Fieldname |
| document_type | VARCHAR(140) NOT NULL | FK → doctype {read_only_depends_on=eval:!doc.__islocal; search_index=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| dimension_defaults | Table | Child rows → `accounting_dimension_detail` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_accounting_dimension_name (name)
- UNIQUE INDEX uq_accounting_dimension_label (label)
- INDEX ix_accounting_dimension_document_type (name, document_type)
- INDEX ix_accounting_dimension_document_type_search (document_type)

---

2.5 accounting_dimension_filter

Description: Accounting Dimension Filter — Accounts module document. Served by the `accounts` microservice. Naming: format:{accounting_dimension}-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\accounting_dimension_filter\accounting_dimension_filter.py` (+ test file)
- class members (4): before_save [pending], validate [ported], validate_ledger_accounts [method (not ported)], validate_applicable_accounts [method (not ported)]
- module functions (3): get_dimension_filter_map, get_dimension_label, build_map

Doc meta: `actions`=[] · `autoname`=format:{accounting_dimension}-{#####} · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/accounting-dimension-filter · `editable_grid`=1 · `icon`=funnel · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| accounting_dimension | VARCHAR(140) NOT NULL | one of: , Cost Center, Project |
| allow_or_restrict | VARCHAR(140) NOT NULL | one of: Allow, Restrict {depends_on=eval:doc.apply_restriction_on_values == 1;} |
| accounts | Table | Child rows → `applicable_on_account` |
| dimensions | Table | Child rows → `allowed_dimension` {depends_on=eval:doc.accounting_dimension && doc.apply_restriction_on_values; mandatory_depends_on=eval:doc.apply_restriction_on_values == 1;} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| company | VARCHAR(140) NOT NULL | FK → company |
| apply_restriction_on_values | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| fieldname | VARCHAR(140) | Fieldname |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_6 | Column Break |  |
| dimension_filter_help | HTML | Dimension Filter Help |
| section_break_10 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_accounting_dimension_filter_name (name)
- INDEX ix_accounting_dimension_filter_company (name, company)

---

2.6 accounting_period

Description: Accounting Period — A date range you can close so no one posts into it.. Served by the `accounts` microservice. Naming: field:period_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\accounting_period\accounting_period.py` (+ test file)
- class members (7): validate [ported], validate_dates [method (not ported)], before_insert [pending], autoname [ported], validate_overlap [method (not ported)], get_doctypes_for_closing [method (not ported)], bootstrap_doctypes_for_closing [method (not ported)]
- module functions (1): validate_accounting_period_on_doc_save

Doc meta: `actions`=[] · `autoname`=field:period_name · `description`=A date range you can close so no one posts into it. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/accounting-period · `editable_grid`=1 · `icon`=calendar-range · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| period_name | VARCHAR(140) NOT NULL | unique |
| start_date | DATE NOT NULL | Start Date |
| end_date | DATE NOT NULL | End Date |
| company | VARCHAR(140) NOT NULL | FK → company |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| closed_documents | Table | Child rows → `closed_document` |
| exempted_role | VARCHAR(140) | FK → role; Role allowed to bypass period restrictions. {link_filters=[["Role","disabled","=",0]]} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_7 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_accounting_period_name (name)
- UNIQUE INDEX uq_accounting_period_period_name (period_name)
- INDEX ix_accounting_period_company (name, company)
- INDEX ix_accounting_period_exempted_role (name, exempted_role)

---

2.7 accounts_settings

Description: Accounts Settings — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\accounts_settings\accounts_settings.py` (+ test file)
- class members (6): validate [ported], validate_stale_days [method (not ported)], enable_payment_schedule_in_print [method (not ported)], validate_and_sync_auto_reconcile_config [method (not ported)], validate_auto_tax_settings [method (not ported)], update_property_for_accounting_dimension [method (not ported)]
- whitelisted server methods (1): get_posting_date_confirmation
- module functions (7): toggle_accounting_dimension_sections, toggle_sales_discount_section, toggle_loyalty_point_program_section, toggle_subscription_sections, toggle_overdue_billing_threshold_field, create_property_setter_for_hiding_field, set_allow_on_submit_for_dimension_fields

Doc meta: `actions`=[] · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/accounts-settings · `editable_grid`=1 · `grid_page_length`=50 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  |  |  | 1 |  |  |
| Purchase User |  |  |  | 1 |  |  |
| Accounts User |  |  |  | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| determine_address_tax_category_from | VARCHAR(140) | one of: Billing Address, Shipping Address; Address used to determine Tax Category in transactions; default Billing Address |
| credit_controller | VARCHAR(140) | FK → role |
| check_supplier_invoice_uniqueness | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this ensures each Purchase Invoice has a unique value in Supplier Invoice No. field within a particular fiscal year; default 0 |
| make_payment_via_journal_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| unlink_payment_on_cancellation_of_invoice | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {documentation_url=https://docs.frappe.io/erpnext/accounts-settings#4-unlink-payment-on-cancellation-of-invoice} |
| unlink_advance_payment_on_cancelation_of_order | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {documentation_url=https://docs.frappe.io/erpnext/accounts-settings#8-unlink-advance-payment-on-cancellation-of-order} |
| book_asset_depreciation_entry_automatically | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| add_taxes_from_item_tax_template | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| show_inclusive_tax_in_print | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_payment_schedule_in_print | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_stale | TINYINT(1) NOT NULL DEFAULT 0 | System will use the latest saved Currency Exchange rate on or before the transaction date, however old it is. <br> Uncheck to ignore rates older than Stale Days and fetch a fresh rate from the exchange rate provider instead.; default 1 {show_description_on_click=1} |
| stale_days | INT | default 1 {depends_on=eval:doc.allow_stale==0} |
| automatically_fetch_payment_terms | TINYINT(1) NOT NULL DEFAULT 0 | Payment Terms from orders will be fetched into the invoices as is; default 0 |
| over_billing_allowance | DECIMAL(18,6) | The percentage you are allowed to bill more against the amount ordered. For example, if the order value is $100 for an item and tolerance is set as 10%, then you are allowed to bill up to $110  {non_negative=1} |
| automatically_process_deferred_accounting_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| book_deferred_entries_via_journal_entry | TINYINT(1) NOT NULL DEFAULT 0 | If this is unchecked, direct GL entries will be created to book deferred revenue or expense; default 0 |
| submit_journal_entries | TINYINT(1) NOT NULL DEFAULT 0 | If this is unchecked Journal Entries will be saved in a Draft state and will have to be submitted manually; default 0 {depends_on=eval:doc.book_deferred_entries_via_journal_entry} |
| book_deferred_entries_based_on | VARCHAR(140) | one of: Days, Months; If "Months" is selected, a fixed amount will be booked as deferred revenue or expense for each month irrespective of the number of days in a month. It will be prorated if deferred revenue or expense is not booked for an entire month; default Days |
| delete_linked_ledger_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| role_allowed_to_over_bill | VARCHAR(140) | FK → role; Users with this role are allowed to over bill above the allowance percentage {depends_on=eval: doc.over_billing_allowance > 0} |
| enable_overdue_billing_threshold | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this option prevents the creation of a new Sales Invoice when the customer has an overdue limit set and their outstanding overdue amount exceeds that limit.; default 0 |
| role_allowed_to_bypass_overdue_billing | VARCHAR(140) | FK → role; Users with this role can still submit invoices for customers who have crossed their Overdue Limit. {depends_on=eval:doc.enable_overdue_billing_threshold} |
| enable_common_party_accounting | TINYINT(1) NOT NULL DEFAULT 0 | Learn about <a href="https://docs.frappe.io/erpnext/user/manual/en/common_party_accounting" rel="noopener noreferrer">Common Party</a>; default 0 |
| allow_multi_currency_invoices_against_single_party_account | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this will allow creation of multi-currency invoices against single party account in company currency; default 0 |
| show_balance_in_coa | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| book_tax_discount_loss | TINYINT(1) NOT NULL DEFAULT 0 | Split Early Payment Discount Loss into Income and Tax Loss; default 0 |
| merge_similar_account_heads | TINYINT(1) NOT NULL DEFAULT 0 | Merge rows with the same account head in the ledger for Journal Entries and Payment Entries only.; default 0 |
| auto_reconcile_payments | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_taxes_as_table_in_print | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| enable_party_matching | TINYINT(1) NOT NULL DEFAULT 0 | Auto match and set the Party in Bank Transactions; default 0 |
| enable_fuzzy_matching | TINYINT(1) NOT NULL DEFAULT 0 | Approximately match the description/party name against parties; default 0 {depends_on=enable_party_matching} |
| ignore_account_closing_balance | TINYINT(1) NOT NULL DEFAULT 0 | Financial reports will be generated using GL Entry doctypes (should be enabled if Period Closing Voucher is not posted for all years sequentially or missing) ; default 0 |
| round_row_wise_tax | TINYINT(1) NOT NULL DEFAULT 0 | Tax Amount will be rounded on a row(items) level; default 0 |
| general_ledger_remarks_length | INT | Truncates 'Remarks' column to set character length; default 0 |
| receivable_payable_remarks_length | INT | Truncates 'Remarks' column to set character length; default 0 |
| enable_immutable_ledger | TINYINT(1) NOT NULL DEFAULT 0 | On enabling this cancellation entries will be posted on the actual cancellation date and reports will consider cancelled entries as well; default 0 |
| calculate_depr_using_total_days | TINYINT(1) NOT NULL DEFAULT 0 | Enable this option to calculate daily depreciation by considering the total number of days in the entire depreciation period, (including leap years) while using daily pro-rata based depreciation; default 0 |
| create_pr_in_draft_status | TINYINT(1) NOT NULL DEFAULT 0 | Payment Requests made from Sales / Purchase Invoice will be put in Draft explicitly; default 1 |
| auto_reconciliation_job_trigger | INT | Interval should be between 1 to 59 MInutes; default 15 |
| reconciliation_queue_size | INT | Documents Processed on each trigger. Queue Size should be between 5 and 100; default 5 |
| ignore_is_opening_check_for_reporting | TINYINT(1) NOT NULL DEFAULT 0 | Ignores legacy Is Opening field in GL Entry that allows adding opening balance post the system is in use while generating reports; default 0 |
| exchange_gain_loss_posting_date | VARCHAR(140) | one of: Invoice, Payment, Reconciliation Date; Only applies for Normal Payments; default Payment |
| receivable_payable_fetch_method | VARCHAR(140) | one of: Buffered Cursor, UnBuffered Cursor; default Buffered Cursor |
| maintain_same_internal_transaction_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| maintain_same_rate_action | VARCHAR(140) | one of: Stop, Warn; default Stop {depends_on=maintain_same_internal_transaction_rate; mandatory_depends_on=maintain_same_internal_transaction_rate} |
| role_to_override_stop_action | VARCHAR(140) | FK → role {depends_on=eval: doc.maintain_same_internal_transaction_rate && doc.maintain_same_rate_action == 'Stop'} |
| confirm_before_resetting_posting_date | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, user will be alerted before resetting posting date to current date in relevant transactions; default 1 |
| allow_pegged_currencies_exchange_rates | TINYINT(1) NOT NULL DEFAULT 0 | System will do an implicit conversion using the pegged currency. <br> Ex: Instead of AED -&gt; INR, system will do AED -&gt; USD -&gt; INR using the pegged exchange rate of AED against USD.; default 0 {documentation_url=/app/pegged-currencies/Pegged Currencies} |
| add_taxes_from_taxes_and_charges_template | TINYINT(1) NOT NULL DEFAULT 0 | If no taxes are set, and Taxes and Charges Template is selected, the system will automatically apply the taxes from the chosen template.; default 0 |
| fetch_valuation_rate_for_internal_transaction | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| use_legacy_budget_controller | TINYINT(1) NOT NULL DEFAULT 0 | Enable this if you are experiencing issues with the new budget controller. Uses the older budget validation logic; default 0 |
| use_legacy_controller_for_pcv | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| pcv_job_timeout | INT | Timeout (in seconds) for each background job enqueued by Process Period Closing Voucher; default 3600 {depends_on=eval: !doc.use_legacy_controller_for_pcv} |
| role_to_notify_on_depreciation_failure | VARCHAR(140) | FK → role; Users with this role will be notified if the asset depreciation gets failed |
| default_ageing_range | VARCHAR(140) | default 30, 60, 90, 120 |
| enable_discounts_and_margin | TINYINT(1) NOT NULL DEFAULT 0 | Apply discounts and margins on products; default 0 |
| enable_loyalty_point_program | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/erpnext/loyalty-program} |
| enable_accounting_dimensions | TINYINT(1) NOT NULL DEFAULT 0 | Enable cost center, projects and other custom accounting dimensions; default 0 |
| enable_subscription | TINYINT(1) NOT NULL DEFAULT 0 | Enable Subscription tracking in invoice; default 1 |
| fetch_payment_schedule_in_payment_request | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| transfer_match_days | INT | Number of days to consider for matching transfers across bank accounts; default 3 {non_negative=1} |
| automatically_run_rules_on_unreconciled_transactions | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, rule matching algorithm will run every hour; default 1 |
| repost_allowed_types | Table | Child rows → `repost_allowed_types` |
| preview_mode | TINYINT(1) NOT NULL DEFAULT 0 | Runs a preview check on save before submission without making any actual changes.; default 0 |
| book_stock_expense_gl_entries | TINYINT(1) NOT NULL DEFAULT 0 | Books Purchase Expense and Expenses Added To Stock account pairs against stock value. On enabling this, the accounts become mandatory in Company or Item Defaults for Purchase Receipt, Purchase Invoice, Stock Entry, Stock Reconciliation and Landed Cost Voucher; default 0 |
| disable_include_dimensions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (47) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| print_settings | Section Break | Print Settings |
| currency_exchange_section | Section Break | Currency Exchange Settings |
| deferred_accounting_settings_section | Section Break | Deferred Accounting Settings |
| column_break_18 | Column Break |  |
| period_closing_settings_section | Section Break |  |
| accounts_transactions_settings_section | Section Break |  |
| column_break_11 | Column Break |  |
| tax_settings_section | Section Break | Tax Settings |
| column_break_19 | Column Break |  |
| enable_features_section | Section Break | Invoice Cancellation |
| column_break_13 | Column Break |  |
| column_break_25 | Column Break |  |
| asset_settings_section | Section Break | Asset Settings |
| invoicing_settings_tab | Tab Break | Credit Limits |
| assets_tab | Tab Break | Assets |
| closing_settings_tab | Tab Break | Accounts Closing |
| invoice_and_billing_tab | Tab Break | Invoice and Billing |
| invoicing_features_section | Section Break | Invoicing Features |
| column_break_17 | Column Break |  |
| tab_break_dpet | Tab Break | Others |
| journals_section | Section Break | Journals |
| section_break_jpd0 | Section Break | Payment Reconciliation Settings |
| reports_tab | Tab Break | Reports |
| column_break_lvjk | Column Break |  |
| remarks_section | Section Break | General Ledger Report |
| column_break_gjcc | Column Break |  |
| column_break_yuug | Column Break |  |
| column_break_resa | Column Break |  |
| accounts_receivable_payable_tuning_section | Section Break | Accounts Receivable / Payable Report |
| legacy_section | Section Break | Legacy Fields |
| item_price_settings_section | Section Break | Item Price Settings |
| column_break_feyo | Column Break |  |
| column_break_ntmi | Column Break |  |
| chart_of_accounts_section | Section Break | Chart of Accounts |
| banking_section | Section Break | Banking |
| payment_request_section | Section Break | Payment Request |
| budget_section | Section Break | Budget |
| analytics_section | Section Break | Analytical Accounting |
| column_break_vtnr | Column Break |  |
| payments_tab | Tab Break | Payments |
| payment_options_section | Section Break | Payment Options |
| column_break_ctam | Column Break |  |
| repost_section | Section Break | Repost |
| document_naming_tab | Tab Break | Document Naming |
| transaction_naming_html | HTML |  |
| column_break_mfor | Column Break |  |
| stock_expense_section | Section Break | Stock Expense Accounting |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_accounts_settings_name (name)
- INDEX ix_accounts_settings_credit_controller (name, credit_controller)
- INDEX ix_accounts_settings_role_allowed_to_over_bill (name, role_allowed_to_over_bill)
- INDEX ix_accounts_settings_role_allowed_to_bypass_overdue_billing (name, role_allowed_to_bypass_overdue_billing)
- INDEX ix_accounts_settings_role_to_override_stop_action (name, role_to_override_stop_action)
- INDEX ix_accounts_settings_role_to_notify_on_depreciation_failure (name, role_to_notify_on_depreciation_failure)

---

2.8 advance_payment_ledger_entry

Description: Advance Payment Ledger Entry — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\advance_payment_ledger_entry\advance_payment_ledger_entry.py` (+ test file)
- class members (1): on_update [pending]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_rename`=1 · `icon`=book-open · `is_submittable`=1 · `grid_page_length`=50 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| voucher_type | VARCHAR(140) | FK → doctype {read_only=1} |
| voucher_no | VARCHAR(140) | FK via voucher_type {read_only=1} |
| against_voucher_type | VARCHAR(140) | FK → doctype {read_only=1} |
| against_voucher_no | VARCHAR(140) | FK via against_voucher_type {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| currency | VARCHAR(140) | FK → currency {read_only=1} |
| event | VARCHAR(140) | Event {read_only=1} |
| company | VARCHAR(140) | FK → company {read_only=1} |
| delinked | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {depends_on=base_amount; read_only=1} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate {depends_on=exchange_rate; precision=9; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_advance_payment_ledger_entry_name (name)
- INDEX ix_advance_payment_ledger_entry_voucher_type (name, voucher_type)
- INDEX ix_advance_payment_ledger_entry_against_voucher_type (name, against_voucher_type)
- INDEX ix_advance_payment_ledger_entry_currency (name, currency)
- INDEX ix_advance_payment_ledger_entry_company (name, company)

---

2.9 bank

Description: Bank — A bank you or your customers and suppliers hold accounts with.. Served by the `accounts` microservice. Naming: field:bank_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank\bank.py` (+ test file)
- class members (2): onload [pending], on_trash [pending]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:bank_name · `description`=A bank you or your customers and suppliers hold accounts with. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bank · `editable_grid`=1 · `icon`=landmark · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bank_name | VARCHAR(140) NOT NULL | unique |
| swift_number | VARCHAR(140) | unique {allow_in_quick_entry=1; in_import_template=1; in_standard_filter=1} |
| website | VARCHAR(140) | Website |
| bank_transaction_mapping | Table | Child rows → `bank_transaction_mapping` |
| plaid_access_token | VARCHAR(255) | Plaid Access Token {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| bank_details_section | Section Break | Bank Details |
| column_break_1 | Column Break |  |
| address_and_contact | Section Break | Address and Contact |
| address_html | HTML | Address HTML |
| column_break_13 | Column Break |  |
| contact_html | HTML | Contact HTML |
| data_import_configuration_section | Section Break | Data Import Configuration |
| section_break_4 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_name (name)
- UNIQUE INDEX uq_bank_bank_name (bank_name)
- UNIQUE INDEX uq_bank_swift_number (swift_number)
- INDEX ix_bank_column_break_1_search (column_break_1)

---

2.10 bank_account

Description: Bank Account — A bank account of yours or of a customer or supplier.. Served by the `accounts` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_account\bank_account.py` (+ test file)
- class members (7): onload [pending], autoname [pending], on_trash [pending], validate [ported], validate_is_company_account [method (not ported)], validate_account [method (not ported)], update_default_bank_account [method (not ported)]
- whitelisted server methods (4): get_bank_account_details, get_list, get_closing_balance_as_per_statement, set_closing_balance_as_per_statement
- module functions (3): get_party_bank_account, get_default_company_bank_account, _set_closing_balance_as_per_statement

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `description`=A bank account of yours or of a customer or supplier. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bank-account · `grid_page_length`=50 · `icon`=credit-card · `links`=[{"group":"Transactions","link_doctype":"Payment Request","link_fieldname":"bank_account"},{"group":"Transactions","link_doctype":"Payment Order","link_fieldname":"bank_account"},{"group":"Transactions","link_doctype":"Bank Guarantee","link_fieldname":"bank_account"},{"group":"Transactions","link_doctype":"Bank Transaction","link_fieldname":"bank_account"},{"group":"Accounting","link_doctype":"Payment Entry","link_fieldname":"bank_account"},{"group":"Accounting","link_doctype":"Journal Entry","link_fieldname":"bank_account"},{"group":"Party","link_doctype":"Customer","link_fieldname":"default_bank_account"},{"group":"Party","link_doctype":"Supplier","link_fieldname":"default_bank_account"}] · `row_format`=Dynamic · `search_fields`=bank,account · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (6 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account_name | VARCHAR(140) NOT NULL | Account Name {in_global_search=1; in_standard_filter=1} |
| account | VARCHAR(140) | FK → account {depends_on=is_company_account; in_import_template=1; mandatory_depends_on=is_company_account} |
| bank | VARCHAR(140) NOT NULL | FK → bank |
| account_type | VARCHAR(140) | FK → bank_account_type {in_import_template=1} |
| account_subtype | VARCHAR(140) | FK → bank_account_subtype |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_company_account | TINYINT(1) NOT NULL DEFAULT 0 | Setting the account as a Company Account is necessary for Bank Reconciliation; default 0 {in_import_template=1} |
| company | VARCHAR(140) | FK → company {depends_on=is_company_account; in_import_template=1; in_standard_filter=1; mandatory_depends_on=is_company_account} |
| party_type | VARCHAR(140) | FK → doctype {in_import_template=1} |
| party | VARCHAR(140) | FK via party_type {in_import_template=1} |
| iban | VARCHAR(140) | IBAN {in_import_template=1; length=34} |
| bank_account_no | VARCHAR(140) | Bank Account No {in_import_template=1; length=30} |
| statement_password | VARCHAR(255) | Password used to open password-protected PDF statements for this account. Stored encrypted. |
| integration_id | VARCHAR(140) | unique {no_copy=1; read_only=1} |
| last_integration_date | DATE | Change this date manually to setup the next synchronization start date |
| mask | VARCHAR(140) | Mask {read_only=1} |
| branch_code | VARCHAR(140) | Branch Code {in_global_search=1; in_import_template=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_credit_card | TINYINT(1) NOT NULL DEFAULT 0 | If checked, journal entries made using bank reconciliation will be of type "Credit Card Entry"; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_7 | Column Break |  |
| section_break_11 | Section Break | Party Details |
| column_break_14 | Column Break |  |
| account_details_section | Section Break | Account Details |
| column_break_12 | Column Break |  |
| address_and_contact | Section Break | Address and Contact |
| address_html | HTML | Address HTML |
| column_break_13 | Column Break |  |
| contact_html | HTML | Contact HTML |
| integration_details_section | Section Break | Integration Details |
| column_break_27 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_account_name (name)
- INDEX ix_bank_account_account (name, account)
- INDEX ix_bank_account_bank (name, bank)
- INDEX ix_bank_account_account_type (name, account_type)
- INDEX ix_bank_account_account_subtype (name, account_subtype)
- INDEX ix_bank_account_column_break_7_search (column_break_7)
- INDEX ix_bank_account_company (name, company)
- INDEX ix_bank_account_party_type (name, party_type)
- UNIQUE INDEX uq_bank_account_integration_id (integration_id)

---

2.11 bank_account_balance

Description: Bank Account Balance — Accounts module document. Served by the `accounts` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_account_balance\bank_account_balance.py` (+ test file)
- class members (1): validate [ported]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `grid_page_length`=50 · `icon`=wallet · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bank_account | VARCHAR(140) NOT NULL | FK → bank_account |
| date | DATE NOT NULL | Date |
| balance | DECIMAL(18,6) NOT NULL | Balance |
| company | VARCHAR(140) | FK → company {fetch_from=bank_account.company; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_account_balance_name (name)
- INDEX ix_bank_account_balance_bank_account (name, bank_account)
- INDEX ix_bank_account_balance_company (name, company)

---

2.12 bank_account_subtype

Description: Bank Account Subtype — A finer grouping of bank accounts, like savings or current.. Served by the `accounts` microservice. Naming: field:account_subtype. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_account_subtype\bank_account_subtype.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:account_subtype · `description`=A finer grouping of bank accounts, like savings or current. · `editable_grid`=1 · `icon`=credit-card · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account_subtype | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_account_subtype_name (name)
- UNIQUE INDEX uq_bank_account_subtype_account_subtype (account_subtype)

---

2.13 bank_account_type

Description: Bank Account Type — A grouping of bank accounts, like checking or credit card.. Served by the `accounts` microservice. Naming: field:account_type. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_account_type\bank_account_type.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:account_type · `description`=A grouping of bank accounts, like checking or credit card. · `editable_grid`=1 · `icon`=credit-card · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account_type | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_account_type_name (name)
- UNIQUE INDEX uq_bank_account_type_account_type (account_type)

---

2.14 bank_clearance

Description: Bank Clearance — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_clearance\bank_clearance.py` (+ test file)
- class members (3): get_payment_entries [method (not ported)], get_entries_for_account [method (not ported)], update_clearance_date [method (not ported)]
- module functions (4): set_clearance_date, validate_clearance_date, has_clearance_date_changed, get_payment_entries_for_bank_clearance

Doc meta: `actions`=[] · `allow_copy`=1 · `document_type`=Document · `hide_toolbar`=1 · `icon`=badge-check · `issingle`=1 · `links`=[] · `quick_entry`=1 · `read_only`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account {fetch_from=bank_account.account; fetch_if_empty=1} |
| account_currency | VARCHAR(140) | FK → currency {print_hide=1} |
| from_date | DATE NOT NULL | From Date |
| to_date | DATE NOT NULL | To Date |
| bank_account | VARCHAR(140) | FK → bank_account; Select the Bank Account to reconcile. |
| include_reconciled_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| include_pos_transactions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| payment_entries | Table | Child rows → `bank_clearance_detail` {allow_bulk_edit=1} |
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
- UNIQUE INDEX uk_bank_clearance_name (name)
- INDEX ix_bank_clearance_account (name, account)
- INDEX ix_bank_clearance_account_currency (name, account_currency)
- INDEX ix_bank_clearance_bank_account (name, bank_account)

---

2.15 bank_guarantee

Description: Bank Guarantee — A guarantee a bank gives on your behalf, or on a customer's or supplier's.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: ACC-BG-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_guarantee\bank_guarantee.py` (+ test file)
- class members (2): validate [ported], on_submit [pending]
- whitelisted server methods (1): get_voucher_details

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=ACC-BG-.YYYY.-.##### · `description`=A guarantee a bank gives on your behalf, or on a customer's or supplier's. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bank-guarantee · `editable_grid`=1 · `grid_page_length`=50 · `icon`=shield-check · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=customer · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=customer

Permissions (2 rows):

| Role | create | email | export | print | read | report | share | submit | write | cancel | delete |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bg_type | VARCHAR(140) NOT NULL | one of: , Receiving, Providing |
| reference_doctype | VARCHAR(140) | FK → doctype |
| reference_docname | VARCHAR(140) | FK via reference_doctype |
| customer | VARCHAR(140) | FK → customer {depends_on=eval: doc.reference_doctype == "Sales Order"} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval: doc.reference_doctype == "Purchase Order"} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount |
| start_date | DATE NOT NULL | Start Date |
| validity | INT | Validity in Days |
| end_date | DATE | End Date {read_only=1} |
| bank | VARCHAR(140) | FK → bank |
| bank_account | VARCHAR(140) | FK → bank_account |
| account | VARCHAR(140) | FK → account {read_only=1} |
| bank_account_no | VARCHAR(140) | Bank Account No {read_only=1} |
| iban | VARCHAR(140) | IBAN {read_only=1} |
| branch_code | VARCHAR(140) | Branch Code {read_only=1} |
| swift_number | VARCHAR(140) | SWIFT number {read_only=1} |
| more_information | TEXT | Clauses and Conditions |
| bank_guarantee_number | VARCHAR(140) | unique |
| name_of_beneficiary | VARCHAR(140) | Name of Beneficiary |
| margin_money | DECIMAL(18,6) | Margin Money |
| charges | DECIMAL(18,6) | Charges Incurred |
| fixed_deposit_number | VARCHAR(140) | Fixed Deposit Number |
| amended_from | VARCHAR(140) | FK → bank_guarantee {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| bank_account_info | Section Break | Bank Account Info |
| column_break_17 | Column Break |  |
| section_break_14 | Section Break |  |
| margin_details | Section Break | Other Details |
| column_break_19 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_guarantee_name (name)
- INDEX ix_bank_guarantee_reference_doctype (name, reference_doctype)
- INDEX ix_bank_guarantee_customer (name, customer)
- INDEX ix_bank_guarantee_supplier (name, supplier)
- INDEX ix_bank_guarantee_project (name, project)
- INDEX ix_bank_guarantee_bank (name, bank)
- INDEX ix_bank_guarantee_bank_account (name, bank_account)
- INDEX ix_bank_guarantee_account (name, account)
- UNIQUE INDEX uq_bank_guarantee_bank_guarantee_number (bank_guarantee_number)
- INDEX ix_bank_guarantee_amended_from (name, amended_from)

---

2.16 bank_reconciliation_tool

Description: Bank Reconciliation Tool — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_reconciliation_tool\bank_reconciliation_tool.py` (+ test file)
- whitelisted server methods (19): get_bank_transactions, get_account_balance, get_account_opening_balance, update_bank_transaction, create_journal_entry_bts, create_payment_entry_bts, get_older_unreconciled_transactions, update_clearance_date, clear_clearing_date, create_bulk_internal_transfer, create_internal_transfer, create_bulk_bank_entry_and_reconcile, create_bank_entry_and_reconcile, create_bulk_payment_entry_and_reconcile, create_payment_entry_and_reconcile, search_for_transfer_transaction, auto_reconcile_vouchers, reconcile_vouchers, get_linked_payments
- module functions (18): set_multi_currency_amounts, start_auto_reconcile, get_writable_linked_vouchers, get_auto_reconcile_message, get_reconcilable_doctypes, _reconcile_vouchers, _get_linked_payments, validate_date_range, subtract_allocations, get_allocated_amount, check_matching, get_queries, get_matching_queries, get_bt_matching_query, get_pe_matching_query, get_je_matching_query, get_si_matching_query, get_pi_matching_query

Doc meta: `actions`=[] · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=arrow-left-right · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company {ignore_user_permissions=1} |
| bank_account | VARCHAR(140) | FK → bank_account |
| bank_statement_from_date | DATE | From Date {depends_on=eval: doc.bank_account && !doc.filter_by_reference_date} |
| bank_statement_to_date | DATE | To Date {depends_on=eval: doc.bank_account && !doc.filter_by_reference_date} |
| account_opening_balance | DECIMAL(18,6) | Account Opening Balance {depends_on=eval: doc.bank_statement_from_date; read_only=1} |
| bank_statement_closing_balance | DECIMAL(18,6) | Closing Balance {depends_on=eval: doc.bank_statement_to_date} |
| from_reference_date | DATE | From Reference Date {depends_on=eval:doc.filter_by_reference_date} |
| to_reference_date | DATE | To Reference Date {depends_on=eval:doc.filter_by_reference_date} |
| filter_by_reference_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| account_currency | VARCHAR(140) | FK → currency |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_1 | Column Break |  |
| column_break_2 | Column Break |  |
| section_break_1 | Section Break | Reconcile |
| reconciliation_tool_cards | HTML |  |
| reconciliation_tool_dt | HTML |  |
| no_bank_transactions | HTML | <div class="text-muted text-center">No Matching Bank Transactions Found</div> |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_reconciliation_tool_name (name)
- INDEX ix_bank_reconciliation_tool_company (name, company)
- INDEX ix_bank_reconciliation_tool_bank_account (name, bank_account)
- INDEX ix_bank_reconciliation_tool_account_currency (name, account_currency)

---

2.17 bank_statement_import

Description: Bank Statement Import — Bring in a bank statement to match its lines against your books.. Served by the `accounts` microservice. Naming: format:Bank Statement Import on {creation}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_statement_import\bank_statement_import.py` (+ test file)
- class members (4): __init__ [method (not ported)], validate [ported], start_import [method (not ported)], replace_statement_number [method (not ported)]
- whitelisted server methods (8): convert_mt940_to_csv, get_preview_from_template, form_start_import, download_errored_template, download_import_log, get_import_status, get_import_logs, upload_bank_statement
- module functions (10): preprocess_mt940_content, get_transaction_reference, is_mt940_format, parse_data_from_template, start_import, update_mapping_db, add_bank_account, write_files, write_xlsx, get_accessible_file

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=format:Bank Statement Import on {creation} · `description`=Bring in a bank statement to match its lines against your books. · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=file-down · `links`=[] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {set_only_once=1} |
| bank_account | VARCHAR(140) NOT NULL | FK → bank_account {set_only_once=1} |
| bank | VARCHAR(140) | FK → bank {depends_on=eval:doc.bank_account; fetch_from=bank_account.bank; read_only=1; set_only_once=1} |
| import_file | VARCHAR(500) | Import File {depends_on=eval:!doc.__islocal} |
| template_options | TEXT | Template Options {read_only=1} |
| status | VARCHAR(140) | one of: Pending, Success, Partial Success, Error; default Pending {read_only=1} |
| template_warnings | TEXT | Template Warnings |
| show_failed_logs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| google_sheets_url | VARCHAR(140) | Must be a publicly accessible Google Sheets URL and adding Bank Account column is necessary for importing via Google Sheets {depends_on=eval:!doc.__islocal && !doc.import_file } |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype; default Bank Transaction {set_only_once=1} |
| import_type | VARCHAR(140) NOT NULL | one of: , Insert New Records, Update Existing Records; default Insert New Records {set_only_once=1} |
| submit_after_import | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {set_only_once=1} |
| mute_emails | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {set_only_once=1} |
| custom_delimiters | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| delimiter_options | VARCHAR(140) | If your CSV uses a different delimiter, add that character here, ensuring no spaces or additional characters are included.; default ,;\t\| {depends_on=custom_delimiters} |
| use_csv_sniffer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| import_mt940_fromat | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| download_template | Button | Download Template |
| import_preview | HTML | Import Preview |
| section_import_preview | Section Break | Preview |
| import_log_section | Section Break | Import Log |
| import_log_preview | HTML | Import Log Preview |
| import_warnings_section | Section Break | Import File Errors and Warnings |
| import_warnings | HTML | Import Warnings |
| html_5 | HTML | <h5 class="text-muted uppercase">Or</h5> |
| refresh_google_sheet | Button | Refresh Google Sheet |
| column_break_4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_statement_import_name (name)
- INDEX ix_bank_statement_import_company (name, company)
- INDEX ix_bank_statement_import_bank_account (name, bank_account)
- INDEX ix_bank_statement_import_bank (name, bank)
- INDEX ix_bank_statement_import_reference_doctype (name, reference_doctype)

---

2.18 bank_statement_import_log

Description: Bank Statement Import Log — Accounts module document. Served by the `accounts` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_statement_import_log\bank_statement_import_log.py` (+ test file)
- class members (31): before_validate [pending], set_currency [method (not ported)], validate [ported], before_insert [pending], after_insert [pending], set_file_properties [method (not ported)], recompute_properties [method (not ported)], set_total_debits_and_credits [method (not ported)], get_file_doc [method (not ported)], get_file_extension [method (not ported)], is_pdf [method (not ported)], get_statement_password [method (not ported)], get_data [method (not ported)], set_header_row_index [method (not ported)], set_column_mapping [method (not ported)], set_column_mapping_from_columns [method (not ported)], apply_column_mapping [method (not ported)], apply_header_index [method (not ported)], get_transaction_rows [method (not ported)], set_closing_balance [method (not ported)], get_final_transactions [method (not ported)], get_pdf_tables [method (not ported)], prepare_pdf_tables [method (not ported)], attach_pdf_page_images [method (not ported)], save_page_image [method (not ported)], get_pdf_final_transactions [method (not ported)], set_pdf_summary [method (not ported)], apply_pdf_tables [method (not ported)], insert_transactions [method (not ported)], cell [method (not ported)], parse_amount [method (not ported)]
- whitelisted server methods (6): get_statement_details, update_pdf_tables, reextract_pdf_table, set_pdf_table_header, update_column_mapping, set_header_index
- module functions (16): detect_header_row, detect_column_mapping, is_meaningful_mapping, guess_column_mapping_by_content, extract_transaction_rows, compute_final_transactions, build_table_transactions, should_include_table, _clean_cell, extract_pdf_tables, extract_table_in_bbox, render_pdf_pages, get_float_amount, get_amount_cr_dr_marker, get_file_properties, check_for_conflicts

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=hash · `grid_page_length`=50 · `icon`=file-clock · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bank_account | VARCHAR(140) NOT NULL | FK → bank_account {link_filters=[["Bank Account","is_company_account","=",1]]} |
| number_of_transactions | INT | Number of Transactions {non_negative=1; read_only=1} |
| closing_balance | DECIMAL(18,6) | Closing Balance |
| start_date | DATE | Start Date {in_standard_filter=1; read_only=1} |
| end_date | DATE | End Date {in_standard_filter=1; read_only=1} |
| file | VARCHAR(500) NOT NULL | File |
| detected_date_format | VARCHAR(140) | Detected Date Format {read_only=1} |
| detected_amount_format | VARCHAR(140) | one of: Separate columns for withdrawal and deposit, Amount column has "CR"/"DR" values, Amount column has positive/negative values, Transaction type column has "CR"/"DR" values, Transaction type column has "Deposit"/"Withdrawal" values, Transaction type column has "C"/"D" values {read_only=1} |
| detected_header_index | INT | Detected Header Index {read_only=1} |
| detected_transaction_starting_index | INT | Detected Transaction Starting Index {read_only=1} |
| detected_transaction_ending_index | INT | Detected Transaction Ending Index {read_only=1} |
| column_mapping | Table | Child rows → `bank_statement_import_log_column_map` |
| pdf_tables | JSON | Per-table extraction data for PDF statements (rows, bbox, page image, column mapping). Edited via the banking app. {read_only=1} |
| status | VARCHAR(140) | one of: Not Started, Completed; default Not Started {read_only=1} |
| currency | VARCHAR(140) | FK → currency {read_only=1} |
| total_debits | DECIMAL(18,6) | Total Debits {read_only=1} |
| total_credits | DECIMAL(18,6) | Total Credits {read_only=1} |
| total_debit_transactions | INT | Total Debit Transactions {non_negative=1; read_only=1} |
| total_credit_transactions | INT | Total Credit Transactions {non_negative=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_zhdv | Column Break |  |
| statement_format_section | Section Break | Statement Format |
| section_break_yulq | Section Break |  |
| section_break_xomd | Section Break |  |
| column_break_mydu | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_statement_import_log_name (name)
- INDEX ix_bank_statement_import_log_bank_account (name, bank_account)
- INDEX ix_bank_statement_import_log_currency (name, currency)

---

2.19 bank_transaction

Description: Bank Transaction — A line from your bank statement, ready to be matched with a payment.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_transaction\bank_transaction.py` (+ test file)
- class members (21): before_validate [pending], on_discard [method (not ported)], validate [ported], validate_currency [method (not ported)], set_status [method (not ported)], validate_duplicate_references [method (not ported)], update_allocated_amount [method (not ported)], delink_old_payment_entries [method (not ported)], before_submit [method (not ported)], before_update_after_submit [pending], on_cancel [pending], add_payment_entries [method (not ported)], allocate_payment_entries [method (not ported)], remove_payment_entries [method (not ported)], remove_payment_entry [method (not ported)], delink_payment_entry [method (not ported)], clear_linked_payment_entry [method (not ported)], update_linked_bank_transaction [method (not ported)], auto_set_party [method (not ported)], validate_included_fee [method (not ported)], handle_excluded_fee [method (not ported)]
- whitelisted server methods (3): get_doctypes_for_bank_reconciliation, unreconcile_transaction, unreconcile_transaction_entry
- module functions (5): get_clearance_details, get_related_bank_gl_entries, get_total_allocated_amount, get_reconciled_bank_transactions, remove_from_bank_transaction

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=A line from your bank statement, ready to be matched with a payment. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bank-transaction · `editable_grid`=1 · `grid_page_length`=50 · `icon`=arrow-left-right · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=date · `sort_order`=DESC · `states`=[] · `title_field`=bank_account · `track_changes`=1

Permissions (3 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-BTN-.YYYY.-; default ACC-BTN-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| date | DATE | Date |
| status | VARCHAR(140) | one of: , Pending, Settled, Unreconciled, Reconciled, Cancelled; default Pending {in_standard_filter=1} |
| bank_account | VARCHAR(140) | FK → bank_account {in_standard_filter=1} |
| company | VARCHAR(140) | FK → company {fetch_from=bank_account.company; in_standard_filter=1; read_only=1} |
| currency | VARCHAR(140) | FK → currency |
| description | TEXT | Description |
| reference_number | TEXT | Reference Number {allow_on_submit=1} |
| transaction_id | VARCHAR(140) | Transaction ID {read_only=1} |
| payment_entries | Table | Child rows → `bank_transaction_payments` {allow_on_submit=1} |
| allocated_amount | DECIMAL(18,6) | Allocated Amount {allow_on_submit=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → bank_transaction {no_copy=1; print_hide=1; read_only=1} |
| unallocated_amount | DECIMAL(18,6) | Unallocated Amount {allow_on_submit=1; read_only=1} |
| party_type | VARCHAR(140) | FK → doctype {allow_on_submit=1} |
| party | VARCHAR(140) | FK via party_type {allow_on_submit=1} |
| deposit | DECIMAL(18,6) | Deposit {oldfieldname=debit} |
| withdrawal | DECIMAL(18,6) | Withdrawal {oldfieldname=credit} |
| transaction_type | VARCHAR(140) | Transaction Type {length=50} |
| bank_party_name | VARCHAR(140) | Party Name/Account Holder (Bank Statement) |
| bank_party_iban | VARCHAR(140) | Party IBAN (Bank Statement) |
| bank_party_account_number | VARCHAR(140) | Party Account No. (Bank Statement) |
| included_fee | DECIMAL(18,6) | Included Fee {non_negative=1} |
| excluded_fee | DECIMAL(18,6) | On save, the Excluded Fee will be converted to an Included Fee. {non_negative=1} |
| is_rule_evaluated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; read_only=1} |
| matched_transaction_rule | VARCHAR(140) | FK → bank_transaction_rule {allow_on_submit=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_7 | Column Break |  |
| section_break_10 | Section Break |  |
| section_break_14 | Section Break |  |
| section_break_18 | Section Break |  |
| column_break_17 | Column Break |  |
| party_section | Section Break | Payment From / To |
| column_break_10 | Column Break |  |
| column_break_3czf | Column Break |  |
| column_break_oufv | Column Break |  |
| extended_bank_statement_section | Section Break | Extended Bank Statement |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_transaction_name (name)
- INDEX ix_bank_transaction_bank_account (name, bank_account)
- INDEX ix_bank_transaction_company (name, company)
- INDEX ix_bank_transaction_currency (name, currency)
- INDEX ix_bank_transaction_amended_from (name, amended_from)
- INDEX ix_bank_transaction_party_type (name, party_type)
- INDEX ix_bank_transaction_matched_transaction_rule (name, matched_transaction_rule)

---

2.20 bank_transaction_rule

Description: Bank Transaction Rule — Accounts module document. Served by the `accounts` microservice. Naming: field:rule_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_transaction_rule\bank_transaction_rule.py` (+ test file)
- class members (6): before_insert [pending], validate [ported], on_trash [pending], after_delete [method (not ported)], evaluate_rule [method (not ported)], matches_description_regex [method (not ported)]
- whitelisted server methods (1): run_rule_evaluation
- module functions (4): _is_expr_eval_formula, validate_amount_formula, scheduler_run_rule_evaluation, _run_rule_evaluation

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:rule_name · `grid_page_length`=50 · `icon`=zap · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| rule_name | VARCHAR(140) NOT NULL | unique |
| transaction_type | VARCHAR(140) NOT NULL | one of: Any, Withdrawal, Deposit; default Any |
| min_amount | DECIMAL(18,6) | Min Amount {non_negative=1} |
| max_amount | DECIMAL(18,6) | Max Amount {non_negative=1} |
| rule_description | TEXT | Rule Description |
| description_rules | Table | Child rows → `bank_transaction_rule_description_conditions` |
| classify_as | VARCHAR(140) NOT NULL | one of: Bank Entry, Payment Entry, Transfer |
| account | VARCHAR(140) | FK → account |
| party_type | VARCHAR(140) | FK → doctype |
| party | VARCHAR(140) | FK via party_type |
| priority | INT NOT NULL | Priority |
| company | VARCHAR(140) NOT NULL | FK → company |
| bank_entry_type | VARCHAR(140) | one of: Single Account, Multiple Accounts |
| accounts | Table | Child rows → `bank_transaction_rule_accounts` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_zcez | Column Break |  |
| section_break_licn | Section Break |  |
| action_section | Section Break | Action |
| column_break_jdyr | Column Break |  |
| section_break_zdro | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_transaction_rule_name (name)
- UNIQUE INDEX uq_bank_transaction_rule_rule_name (rule_name)
- INDEX ix_bank_transaction_rule_account (name, account)
- INDEX ix_bank_transaction_rule_party_type (name, party_type)
- INDEX ix_bank_transaction_rule_company (name, company)

---

2.21 bisect_accounting_statements

Description: Bisect Accounting Statements — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bisect_accounting_statements\bisect_accounting_statements.py` (+ test file)
- class members (13): validate [ported], validate_dates [method (not ported)], bfs [method (not ported)], dfs [method (not ported)], build_tree [method (not ported)], get_report_summary [method (not ported)], update_node [method (not ported)], current_node_has_summary_info [method (not ported)], fetch_summary_info_from_current_node [method (not ported)], fetch_or_calculate [method (not ported)], bisect_left [method (not ported)], bisect_right [method (not ported)], move_up [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `default_view`=List · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=split · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| from_date | DATETIME(6) | From Date |
| to_date | DATETIME(6) | To Date |
| algorithm | VARCHAR(140) | one of: BFS, DFS; default BFS |
| current_node | VARCHAR(140) | FK → bisect_nodes |
| current_from_date | DATETIME(6) | current_from_date {read_only=1} |
| current_to_date | DATETIME(6) | current_to_date {read_only=1} |
| p_l_summary | DECIMAL(18,6) | p_l_summary {read_only=1} |
| b_s_summary | DECIMAL(18,6) | b_s_summary {read_only=1} |
| difference | DECIMAL(18,6) | difference {read_only=1} |
| company | VARCHAR(140) | FK → company |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (17) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_qxbi | Column Break |  |
| column_break_iwny | Column Break |  |
| section_break_hmsy | Section Break |  |
| column_break_uqyd | Column Break |  |
| section_break_hbyo | Section Break |  |
| column_break_aivo | Column Break |  |
| column_break_gvwx | Column Break |  |
| column_break_hcam | Column Break |  |
| section_break_ngid | Section Break |  |
| section_break_8ph9 | Section Break |  |
| bisect_heatmap | HTML | Heatmap |
| heading_cppb | Heading | Profit and Loss Summary |
| balance_sheet_summary | Heading | Balance Sheet Summary |
| difference_heading | Heading | Difference |
| bisecting_from | Heading | Bisecting From |
| bisecting_to | Heading | Bisecting To |
| section_break_cvfg | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bisect_accounting_statements_name (name)
- INDEX ix_bisect_accounting_statements_current_node (name, current_node)
- INDEX ix_bisect_accounting_statements_company (name, company)

---

2.22 bisect_nodes

Description: Bisect Nodes — Accounts module document. Served by the `accounts` microservice. Naming: autoincrement. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bisect_nodes\bisect_nodes.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=autoincrement · `default_view`=List · `editable_grid`=1 · `icon`=git-branch · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Autoincrement · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| root | VARCHAR(140) | FK → bisect_nodes |
| left_child | VARCHAR(140) | FK → bisect_nodes |
| right_child | VARCHAR(140) | FK → bisect_nodes |
| period_from_date | DATETIME(6) | Period_from_date |
| period_to_date | DATETIME(6) | Period To Date |
| difference | DECIMAL(18,6) | Difference |
| balance_sheet_summary | DECIMAL(18,6) | Balance Sheet Summary |
| profit_loss_summary | DECIMAL(18,6) | Profit and Loss Summary |
| generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bisect_nodes_name (name)
- INDEX ix_bisect_nodes_root (name, root)
- INDEX ix_bisect_nodes_left_child (name, left_child)
- INDEX ix_bisect_nodes_right_child (name, right_child)

---

2.23 budget

Description: Budget — How much a cost center or project may spend over a fiscal year.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\budget\budget.py` (+ test file)
- class members (27): validate [ported], validate_budget_amount [method (not ported)], validate_fiscal_year [method (not ported)], validate_fiscal_year_company [method (not ported)], set_fiscal_year_dates [method (not ported)], validate_duplicate [method (not ported)], validate_account [method (not ported)], set_null_value [method (not ported)], validate_applicable_for [method (not ported)], validate_existing_expenses [method (not ported)], before_save [pending], before_update_after_submit [pending], before_cancel [method (not ported)], keep_commitment_version [method (not ported)], on_update [pending], allocate_budget [method (not ported)], _should_skip_allocation [method (not ported)], _should_recalculate_manual_distribution [method (not ported)], _is_only_budget_amount_changed [method (not ported)], _recalculate_manual_distribution [method (not ported)], should_regenerate_budget_distribution [method (not ported)], _regenerate_distribution [method (not ported)], get_budget_periods [method (not ported)], get_period_end [method (not ported)], get_month_increment [method (not ported)], add_allocated_amount [method (not ported)], validate_distribution_totals [method (not ported)]
- whitelisted server methods (1): revise_budget
- module functions (16): validate_expense_against_budget, validate_budget_records, claim_budgets, has_stop_action, compare_expense_with_budget, get_expense_breakup, get_actions, get_requested_amount, get_ordered_amount, get_unbilled_order_amount, get_other_condition, get_actual_expense, get_accumulated_monthly_budget, get_item_details, get_expense_cost_center, get_fiscal_year_date_range

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=How much a cost center or project may spend over a fiscal year. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/budgeting · `editable_grid`=1 · `grid_page_length`=50 · `icon`=piggy-bank · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| budget_against | VARCHAR(140) NOT NULL | one of: , Cost Center, Project; default Cost Center {in_standard_filter=1; read_only_depends_on=eval: doc.revision_of} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; read_only_depends_on=eval: doc.revision_of} |
| cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:doc.budget_against == 'Cost Center'; in_global_search=1; in_standard_filter=1; read_only_depends_on=eval: doc.revision_of} |
| project | VARCHAR(140) | FK → project {depends_on=eval:doc.budget_against == 'Project'; in_standard_filter=1; read_only_depends_on=eval: doc.revision_of} |
| amended_from | VARCHAR(140) | FK → budget {no_copy=1; print_hide=1; read_only=1} |
| applicable_on_material_request | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| action_if_annual_budget_exceeded_on_mr | VARCHAR(140) | one of: , Stop, Warn, Ignore; default Stop {allow_on_submit=1; depends_on=eval:doc.applicable_on_material_request == 1} |
| action_if_accumulated_monthly_budget_exceeded_on_mr | VARCHAR(140) | one of: , Stop, Warn, Ignore; default Warn {allow_on_submit=1; depends_on=eval:doc.applicable_on_material_request == 1} |
| applicable_on_purchase_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| action_if_annual_budget_exceeded_on_po | VARCHAR(140) | one of: , Stop, Warn, Ignore; default Stop {allow_on_submit=1; depends_on=eval:doc.applicable_on_purchase_order == 1} |
| action_if_accumulated_monthly_budget_exceeded_on_po | VARCHAR(140) | one of: , Stop, Warn, Ignore; default Warn {allow_on_submit=1; depends_on=eval:doc.applicable_on_purchase_order == 1} |
| applicable_on_booking_actual_expenses | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| action_if_annual_budget_exceeded | VARCHAR(140) | one of: , Stop, Warn, Ignore; default Stop {allow_on_submit=1; depends_on=eval:doc.applicable_on_booking_actual_expenses == 1} |
| action_if_accumulated_monthly_budget_exceeded | VARCHAR(140) | one of: , Stop, Warn, Ignore; default Warn {allow_on_submit=1; depends_on=eval:doc.applicable_on_booking_actual_expenses == 1} |
| naming_series | VARCHAR(140) NOT NULL | one of: BUDGET-.########; default BUDGET-.######## {no_copy=1; print_hide=1; set_only_once=1} |
| applicable_on_cumulative_expense | TINYINT(1) NOT NULL DEFAULT 0 | (Purchase Order + Material Request + Actual Expense); default 0 |
| action_if_annual_exceeded_on_cumulative_expense | VARCHAR(140) | one of: , Stop, Warn, Ignore {depends_on=eval:doc.applicable_on_cumulative_expense == 1} |
| action_if_accumulated_monthly_exceeded_on_cumulative_expense | VARCHAR(140) | one of: , Stop, Warn, Ignore {depends_on=eval:doc.applicable_on_cumulative_expense == 1} |
| budget_distribution | Table | Child rows → `budget_distribution` |
| account | VARCHAR(140) NOT NULL | FK → account {read_only_depends_on=eval: doc.revision_of} |
| budget_amount | DECIMAL(18,6) NOT NULL | Budget Amount |
| revision_of | VARCHAR(140) | Revision Of {no_copy=1; read_only=1} |
| commitment_version | INT | default 0 {no_copy=1; read_only=1} |
| distribute_equally | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| from_fiscal_year | VARCHAR(140) NOT NULL | FK → fiscal_year {read_only_depends_on=eval: doc.revision_of} |
| to_fiscal_year | VARCHAR(140) NOT NULL | FK → fiscal_year {read_only_depends_on=eval: doc.revision_of} |
| budget_start_date | DATE | Budget Start Date |
| budget_end_date | DATE | Budget End Date |
| distribution_frequency | VARCHAR(140) NOT NULL | one of: Monthly, Quarterly, Half-Yearly, Yearly; default Monthly {read_only_depends_on=eval: doc.revision_of} |
| budget_distribution_total | DECIMAL(18,6) | Budget Distribution Total {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break | Control Action |
| column_break_13 | Column Break |  |
| section_break_16 | Section Break |  |
| control_action_for_cumulative_expense_section | Section Break | Control Action for Cumulative Expense |
| section_break_fpdt | Section Break |  |
| section_break_kkan | Section Break |  |
| section_break_nwug | Section Break |  |
| section_break_wkqb | Section Break |  |
| column_break_paum | Column Break |  |
| column_break_nwor | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_budget_name (name)
- INDEX ix_budget_company (name, company)
- INDEX ix_budget_cost_center (name, cost_center)
- INDEX ix_budget_project (name, project)
- INDEX ix_budget_amended_from (name, amended_from)
- INDEX ix_budget_account (name, account)
- INDEX ix_budget_from_fiscal_year (name, from_fiscal_year)
- INDEX ix_budget_to_fiscal_year (name, to_fiscal_year)

---

2.24 cashier_closing

Description: Cashier Closing — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\cashier_closing\cashier_closing.py` (+ test file)
- class members (5): validate [ported], before_save [pending], get_outstanding [method (not ported)], make_calculations [method (not ported)], validate_time [method (not ported)]

Doc meta: `actions`=[] · `autoname`=naming_series: · `editable_grid`=1 · `icon`=lock · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: POS-CLO-; default POS-CLO- {in_filter=1; in_global_search=1; in_standard_filter=1; read_only=1} |
| user | VARCHAR(140) NOT NULL | FK → user {in_filter=1; in_standard_filter=1; read_only=1} |
| date | DATE | default Today {in_filter=1; in_standard_filter=1; read_only=1} |
| from_time | TIME NOT NULL | From Time {in_filter=1; in_standard_filter=1} |
| time | TIME NOT NULL | To Time {in_filter=1; in_standard_filter=1} |
| expense | DECIMAL(18,6) | default 0.00 {in_filter=1} |
| custody | DECIMAL(18,6) | default 0.00 {in_filter=1} |
| returns | DECIMAL(18,6) | default 0.00 {in_filter=1; precision=2} |
| outstanding_amount | DECIMAL(18,6) | default 0.00 {read_only=1} |
| payments | Table | Child rows → `cashier_closing_payments` {in_filter=1} |
| net_amount | DECIMAL(18,6) | Net Amount {in_filter=1; in_standard_filter=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → cashier_closing {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_cashier_closing_name (name)
- INDEX ix_cashier_closing_user (name, user)
- INDEX ix_cashier_closing_amended_from (name, amended_from)

---

2.25 chart_of_accounts_importer

Description: Chart of Accounts Importer — Bring in your chart of accounts from a spreadsheet.. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\chart_of_accounts_importer\chart_of_accounts_importer.py` (+ test file)
- class members (2): validate [ported], return_parent [method (not ported)]
- whitelisted server methods (4): validate_company, import_coa, get_coa, download_template
- module functions (19): validate_columns, get_file, generate_data_from_csv, generate_data_from_excel, generate_data_from_rows, build_forest, build_response_as_excel, get_template, get_sample_template, validate_accounts, validate_root, validate_missing_roots, get_root_types, get_report_type, get_mandatory_group_accounts, get_mandatory_account_types, unset_existing_data, validate_user_perms, set_default_accounts

Doc meta: `actions`=[] · `allow_copy`=1 · `description`=Bring in your chart of accounts from a spreadsheet. · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/chart-of-accounts-importer · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=file-input · `in_create`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| import_file | VARCHAR(500) | Attach custom Chart of Accounts file {depends_on=company} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| chart_preview | Section Break | Chart Preview |
| chart_tree | HTML | Chart Tree |
| download_template | Button | Download Template |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_chart_of_accounts_importer_name (name)
- INDEX ix_chart_of_accounts_importer_company (name, company)

---

2.26 cheque_print_template

Description: Cheque Print Template — Where each detail goes when you print on your bank's cheque.. Served by the `accounts` microservice. Naming: field:bank_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\cheque_print_template\cheque_print_template.py` (+ test file)
- whitelisted server methods (1): create_or_update_cheque_print_format
- module functions (2): get_cheque_print_format_signature, update_existing_cheque_print_formats

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=field:bank_name · `description`=Where each detail goes when you print on your bank's cheque. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/cheque-print-template · `icon`=printer · `links`=[] · `max_attachments`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| System Manager |  |  |  |  |  | 1 |  |  | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| has_print_format | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; permlevel=1; print_hide=1; read_only=1} |
| print_format_creation | DATETIME(6) | Print Format Creation {no_copy=1; permlevel=1; print_hide=1; read_only=1} |
| bank_name | VARCHAR(140) NOT NULL | unique {no_copy=1} |
| cheque_size | VARCHAR(140) | one of: , Regular, A4; default Regular |
| starting_position_from_top_edge | DECIMAL(18,6) | Starting position from top edge {depends_on=eval:doc.cheque_size=="A4"; precision=2} |
| cheque_width | DECIMAL(18,6) | default 20.00 {precision=2} |
| cheque_height | DECIMAL(18,6) | default 9.00 {precision=2} |
| scanned_cheque | VARCHAR(500) | Scanned Cheque |
| is_account_payable | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| acc_pay_dist_from_top_edge | DECIMAL(18,6) | default 1.00 {depends_on=eval:doc.is_account_payable; precision=2} |
| acc_pay_dist_from_left_edge | DECIMAL(18,6) | default 9.00 {depends_on=eval:doc.is_account_payable; precision=2} |
| message_to_show | VARCHAR(140) | default Acc. Payee {depends_on=eval:doc.is_account_payable} |
| date_dist_from_top_edge | DECIMAL(18,6) | default 1.00 {precision=2} |
| date_dist_from_left_edge | DECIMAL(18,6) | default 15.00 {precision=2} |
| payer_name_from_top_edge | DECIMAL(18,6) | default 2.00 {precision=2} |
| payer_name_from_left_edge | DECIMAL(18,6) | default 3.00 {precision=2} |
| amt_in_words_from_top_edge | DECIMAL(18,6) | default 3.00 {precision=2} |
| amt_in_words_from_left_edge | DECIMAL(18,6) | default 4.00 {precision=2} |
| amt_in_word_width | DECIMAL(18,6) | default 15.00 {precision=2} |
| amt_in_words_line_spacing | DECIMAL(18,6) | default 0.50 {precision=2} |
| amt_in_figures_from_top_edge | DECIMAL(18,6) | default 3.50 {precision=2} |
| amt_in_figures_from_left_edge | DECIMAL(18,6) | default 16.00 {precision=2} |
| acc_no_dist_from_top_edge | DECIMAL(18,6) | default 5.00 {precision=2} |
| acc_no_dist_from_left_edge | DECIMAL(18,6) | default 4.00 {precision=2} |
| signatory_from_top_edge | DECIMAL(18,6) | default 6.00 {precision=2} |
| signatory_from_left_edge | DECIMAL(18,6) | default 15.00 {precision=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| settings | HTML | <div> <h3> All dimensions in centimeter only </h3> </div> |
| primary_settings | Section Break | Primary Settings |
| column_break_5 | Column Break |  |
| date_and_payer_settings | Section Break |  |
| date_settings | HTML | Date Settings |
| payer_settings | Column Break | Payer Settings |
| amount_in_words_and_figure_settings | Section Break |  |
| html_19 | HTML | <label class="control-label" style="margin-bottom: 0px;">Amount In Words</label> |
| amount_in_figure | Column Break | Amount In Figure |
| account_number_and_signatory_settings | Section Break |  |
| account_no_settings | HTML | <label class="control-label" style="margin-bottom: 0px;">Account Number Settings</label> |
| signatory_position | Column Break | Signatory Position |
| preview | Section Break | Preview |
| cheque_print_preview | HTML |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_cheque_print_template_name (name)
- UNIQUE INDEX uq_cheque_print_template_bank_name (bank_name)

---

2.27 cost_center

Description: Cost Center — A part of your business you track income and expenses for, like a branch or product line.. Served by the `accounts` microservice. Nested-set tree (lft/rgt). Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\cost_center\cost_center.py` (+ test file)
- class members (15): autoname [ported], validate [ported], validate_changes [method (not ported)], validate_mandatory [method (not ported)], validate_parent_cost_center [method (not ported)], convert_group_to_ledger [method (not ported)], convert_ledger_to_group [method (not ported)], validate_group_to_ledger [method (not ported)], validate_ledger_to_group [method (not ported)], check_gle_exists [method (not ported)], check_if_child_exists [method (not ported)], if_allocation_exists_against_cost_center [method (not ported)], check_if_part_of_cost_center_allocation [method (not ported)], before_rename [pending], after_rename [pending]
- module functions (2): on_doctype_update, get_name_with_number

Doc meta: `actions`=[] · `allow_copy`=1 · `allow_import`=1 · `default_view`=Tree · `description`=A part of your business you track income and expenses for, like a branch or product line. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/cost-center · `icon`=chart-pie · `is_tree`=1 · `links`=[] · `nsm_parent_field`=parent_cost_center · `row_format`=Dynamic · `search_fields`=parent_cost_center, is_group · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (20 rows):

| Role | create | delete | email | print | read | report | share | write | export | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Auditor |  |  |  |  | 1 | 1 |  |  | 1 |  |
| Accounts User |  |  | 1 | 1 | 1 | 1 |  |  |  |  |
| Sales User |  |  |  |  | 1 |  |  |  |  |  |
| Purchase User |  |  |  |  | 1 |  |  |  |  |  |
| Employee |  |  | 1 | 1 |  | 1 | 1 |  | 1 | 1 |
| HR User |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  | 1 |
| Projects Manager |  |  |  |  |  |  |  |  |  | 1 |
| Projects User |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cost_center_name | VARCHAR(140) NOT NULL | Cost Center Name {no_copy=1; oldfieldname=cost_center_name; oldfieldtype=Data} |
| cost_center_number | VARCHAR(140) | Cost Center Number {in_import_template=1; in_standard_filter=1; read_only_depends_on=eval:!doc.__islocal} |
| parent_cost_center | VARCHAR(140) NOT NULL | FK → cost_center {ignore_user_permissions=1; oldfieldname=parent_cost_center; oldfieldtype=Link} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company_name; oldfieldtype=Link; remember_last_selected_value=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1} |
| lft | INT | lft {no_copy=1; oldfieldname=lft; oldfieldtype=Int; print_hide=1; report_hide=1; search_index=1} |
| rgt | INT | rgt {no_copy=1; oldfieldname=rgt; oldfieldtype=Int; print_hide=1; report_hide=1; search_index=1} |
| old_parent | VARCHAR(140) | FK → cost_center {ignore_user_permissions=1; no_copy=1; oldfieldname=old_parent; oldfieldtype=Data; print_hide=1; report_hide=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb0 | Section Break |  |
| cb0 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_cost_center_name (name)
- INDEX ix_cost_center_parent_cost_center (name, parent_cost_center)
- INDEX ix_cost_center_company (name, company)
- INDEX ix_cost_center_lft_search (lft)
- INDEX ix_cost_center_rgt_search (rgt)
- INDEX ix_cost_center_old_parent (name, old_parent)

---

2.28 cost_center_allocation

Description: Cost Center Allocation — Splits one cost center's amounts across others by percentage.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: CC-ALLOC-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\cost_center_allocation\cost_center_allocation.py` (+ test file)
- class members (12): __init__ [method (not ported)], validate [ported], validate_allocation_percentages [method (not ported)], validate_total_allocation_percentage [method (not ported)], validate_from_date_based_on_existing_gle [method (not ported)], validate_duplicate_allocation [method (not ported)], validate_backdated_allocation [method (not ported)], validate_cost_centers [method (not ported)], get_cost_center_error [method (not ported)], validate_main_cost_center [method (not ported)], validate_child_cost_centers [method (not ported)], clear_cache [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=CC-ALLOC-.##### · `description`=Splits one cost center's amounts across others by percentage. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/cost_center_allocation · `editable_grid`=1 · `icon`=chart-pie · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| main_cost_center | VARCHAR(140) NOT NULL | FK → cost_center |
| valid_from | DATE NOT NULL | default Today |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=main_cost_center.company} |
| allocation_percentages | Table | Child rows → `cost_center_allocation_percentage` |
| amended_from | VARCHAR(140) | FK → cost_center_allocation {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_cost_center_allocation_name (name)
- INDEX ix_cost_center_allocation_main_cost_center (name, main_cost_center)
- INDEX ix_cost_center_allocation_company (name, company)
- INDEX ix_cost_center_allocation_amended_from (name, amended_from)

---

2.29 coupon_code

Description: Coupon Code — A code customers enter to get a discount from a pricing rule.. Served by the `accounts` microservice. Naming: field:coupon_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\coupon_code\coupon_code.py` (+ test file)
- class members (3): autoname [pending], validate [ported], validate_pricing_rule [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:coupon_name · `description`=A code customers enter to get a discount from a pricing rule. · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/coupon-code · `editable_grid`=1 · `icon`=ticket-percent · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=coupon_name · `track_changes`=1

Permissions (6 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Maintenance Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| coupon_name | VARCHAR(140) NOT NULL | e.g. "Summer Holiday 2019 Offer 20"; unique |
| coupon_type | VARCHAR(140) NOT NULL | one of: Promotional, Gift Card |
| customer | VARCHAR(140) | FK → customer {depends_on=eval: doc.coupon_type == "Gift Card"} |
| coupon_code | VARCHAR(140) | unique e.g. SAVE20  To be used to get discount; unique {no_copy=1; set_only_once=1} |
| pricing_rule | VARCHAR(140) | FK → pricing_rule {depends_on=eval: !doc.from_external_ecomm_platform; mandatory_depends_on=eval: !doc.from_external_ecomm_platform} |
| valid_from | DATE | Valid From |
| valid_upto | DATE | Valid Up To |
| maximum_use | INT | Maximum Use {depends_on=eval: doc.coupon_type == "Promotional"} |
| used | INT | default 0 {no_copy=1; read_only=1} |
| description | TEXT | Coupon Description |
| amended_from | VARCHAR(140) | FK → coupon_code {no_copy=1; print_hide=1; read_only=1} |
| from_external_ecomm_platform | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| uses | Section Break | Validity and Usage |
| column_break_11 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_coupon_code_name (name)
- UNIQUE INDEX uq_coupon_code_coupon_name (coupon_name)
- INDEX ix_coupon_code_customer (name, customer)
- UNIQUE INDEX uq_coupon_code_coupon_code (coupon_code)
- INDEX ix_coupon_code_pricing_rule (name, pricing_rule)
- INDEX ix_coupon_code_amended_from (name, amended_from)

---

2.30 currency_exchange_settings

Description: Currency Exchange Settings — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\currency_exchange_settings\currency_exchange_settings.py` (+ test file)
- class members (7): validate [ported], on_update [pending], set_parameters_and_result [method (not ported)], check_provider [method (not ported)], get_test_args [method (not ported)], validate_parameters [method (not ported)], validate_result [method (not ported)]
- whitelisted server methods (1): get_api_endpoint
- module functions (4): get_error_reason, get_result_value, get_auth_params, remove_access_key

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/currency-exchange-settings · `editable_grid`=1 · `icon`=refresh-cw · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| api_endpoint | VARCHAR(140) NOT NULL | API Endpoint {read_only_depends_on=eval: doc.service_provider != "Custom"} |
| url | VARCHAR(140) | Example URL {read_only=1} |
| req_params | Table | Child rows → `currency_exchange_settings_details` {read_only_depends_on=eval: doc.service_provider != "Custom"} |
| result_key | Table | Child rows → `currency_exchange_settings_result` {read_only_depends_on=eval: doc.service_provider != "Custom"} |
| service_provider | VARCHAR(140) NOT NULL | one of: frankfurter.dev, exchangerate.host, frankfurter.dev - v2, Custom |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| access_key | VARCHAR(255) | Access Key {depends_on=eval:doc.service_provider == 'exchangerate.host';} |
| use_http | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.service_provider != "Custom"} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| api_details_section | Section Break | API Details |
| column_break_3 | Column Break |  |
| help | HTML | Help |
| section_break_2 | Section Break | Request Parameters |
| column_break_4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_currency_exchange_settings_name (name)

---

2.31 dunning

Description: Dunning — A reminder to a customer about an overdue invoice.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\dunning\dunning.py` (+ test file)
- class members (17): validate [ported], validate_currency [method (not ported)], before_submit [method (not ported)], set_dunning_fee [method (not ported)], validate_overdue_payment_references [method (not ported)], validate_overdue_payments [method (not ported)], get_paid_dunning_dates [method (not ported)], validate_totals [method (not ported)], set_party_details [method (not ported)], set_dunning_level [method (not ported)], get_unpaid_base_dunning_amount [method (not ported)], get_settled_successor [method (not ported)], get_unpaid_dunning_amount [method (not ported)], get_unpaid_overdue_payments [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], get_dunning_letter_text [method (not ported)]
- module functions (12): get_invoice_outstanding, get_payment_schedule_outstanding, update_linked_dunnings, update_dunnings_linked_to_payment, update_superseded_dunnings, set_dunning_status, get_paid_dunning_amount, get_paid_dunning_amounts, get_earlier_dunning_rows, get_invoices_with_payment_schedules, get_current_outstanding, get_related_dunnings

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_events_in_timeline`=1 · `autoname`=naming_series: · `description`=A reminder to a customer about an overdue invoice. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/dunning · `icon`=bell-ring · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=customer_name · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| naming_series | VARCHAR(140) | one of: DUNN-.MM.-.YY.-; default DUNN-.MM.-.YY.- {print_hide=1} |
| customer_name | VARCHAR(140) | Customer Name {fetch_from=customer.customer_name; read_only=1} |
| posting_date | DATE NOT NULL | default Today |
| dunning_type | VARCHAR(140) | FK → dunning_type {in_standard_filter=1} |
| dunning_fee | DECIMAL(18,6) | Dunning Fee {precision=2} |
| language | VARCHAR(140) | FK → language {print_hide=1} |
| letter_head | VARCHAR(140) | FK → letter_head {print_hide=1} |
| amended_from | VARCHAR(140) | FK → dunning {no_copy=1; print_hide=1; read_only=1} |
| body_text | TEXT | Body Text |
| closing_text | TEXT | Closing Text |
| posting_time | TIME | Posting Time |
| rate_of_interest | DECIMAL(18,6) | default 0 {fetch_from=dunning_type.rate_of_interest; fetch_if_empty=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| company_address_display | TEXT | Company Address Display {read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {read_only=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer |
| grand_total | DECIMAL(18,6) | default 0 {precision=2; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Resolved, Unresolved, Cancelled; default Draft {allow_on_submit=1; in_standard_filter=1; read_only=1} |
| superseded_by | VARCHAR(140) | FK → dunning {no_copy=1; print_hide=1; read_only=1} |
| income_account | VARCHAR(140) | FK → account; For dunning fee and interest {fetch_from=dunning_type.income_account; print_hide=1} |
| overdue_payments | Table | Child rows → `overdue_payment` |
| total_interest | DECIMAL(18,6) | default 0 {precision=2; read_only=1} |
| total_outstanding | DECIMAL(18,6) | Total Outstanding {read_only=1} |
| customer_address | VARCHAR(140) | FK → address {print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| dunning_amount | DECIMAL(18,6) | default 0 {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center {fetch_from=dunning_type.cost_center; print_hide=1} |
| spacer | VARCHAR(140) | Spacer {print_hide=1; read_only=1; report_hide=1} |
| company_address | VARCHAR(140) | FK → address {print_hide=1} |
| currency | VARCHAR(140) | FK → currency |
| conversion_rate | DECIMAL(18,6) | Conversion Rate |
| base_dunning_amount | DECIMAL(18,6) | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (20) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_12 | Section Break |  |
| column_break_17 | Column Break |  |
| column_break_22 | Column Break |  |
| address_and_contact_section | Section Break |  |
| section_break_28 | Section Break |  |
| accounting_details_section | Section Break | Accounting Details |
| printing_settings_section | Section Break | Printing Settings |
| section_break_32 | Section Break |  |
| column_break_33 | Column Break |  |
| column_break_16 | Column Break |  |
| section_break_9 | Section Break | Currency |
| column_break_11 | Column Break |  |
| column_break_48 | Column Break |  |
| address_and_contact_tab | Tab Break | Address & Contact |
| column_break_vodj | Column Break |  |
| section_break_xban | Section Break |  |
| column_break_lqmf | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dunning_name (name)
- INDEX ix_dunning_company (name, company)
- INDEX ix_dunning_dunning_type (name, dunning_type)
- INDEX ix_dunning_language (name, language)
- INDEX ix_dunning_letter_head (name, letter_head)
- INDEX ix_dunning_amended_from (name, amended_from)
- INDEX ix_dunning_customer (name, customer)
- INDEX ix_dunning_superseded_by (name, superseded_by)
- INDEX ix_dunning_income_account (name, income_account)
- INDEX ix_dunning_customer_address (name, customer_address)
- INDEX ix_dunning_contact_person (name, contact_person)
- INDEX ix_dunning_cost_center (name, cost_center)
- INDEX ix_dunning_company_address (name, company_address)
- INDEX ix_dunning_currency (name, currency)

---

2.32 dunning_type

Description: Dunning Type — The wording and fee for a kind of payment reminder.. Served by the `accounts` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\dunning_type\dunning_type.py` (+ test file)
- class members (9): autoname [pending], validate [ported], validate_dunning_letter_text [method (not ported)], validate_income_account [method (not ported)], validate_cost_center [method (not ported)], validate_languages [method (not ported)], validate_is_default_language [method (not ported)], validate_dunning_letter_text_templates [method (not ported)], set_default_dunning_type [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `description`=The wording and fee for a kind of payment reminder. · `editable_grid`=1 · `icon`=bell · `link_display_mode`=Search · `links`=[{"link_doctype":"Dunning","link_fieldname":"dunning_type"}] · `naming_rule`=By script · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| dunning_type | VARCHAR(140) NOT NULL | unique |
| dunning_fee | DECIMAL(18,6) | Dunning Fee |
| dunning_letter_text | Table | Child rows → `dunning_letter_text` |
| rate_of_interest | DECIMAL(18,6) | Rate of Interest (%) Yearly |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| income_account | VARCHAR(140) | FK → account |
| cost_center | VARCHAR(140) | FK → cost_center |
| company | VARCHAR(140) NOT NULL | FK → company |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| text_block_section | Section Break | Dunning Letter |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_9 | Section Break | Accounting Details |
| column_break_3 | Column Break |  |
| column_break_13 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dunning_type_name (name)
- UNIQUE INDEX uq_dunning_type_dunning_type (dunning_type)
- INDEX ix_dunning_type_income_account (name, income_account)
- INDEX ix_dunning_type_cost_center (name, cost_center)
- INDEX ix_dunning_type_company (name, company)

---

2.33 exchange_rate_revaluation

Description: Exchange Rate Revaluation — Restates foreign currency balances at today's exchange rate.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: ACC-ERR-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\exchange_rate_revaluation\exchange_rate_revaluation.py` (+ test file)
- class members (18): validate [ported], validate_rounding_loss_allowance [method (not ported)], set_total_gain_loss [method (not ported)], validate_mandatory [method (not ported)], before_submit [method (not ported)], remove_accounts_without_gain_loss [method (not ported)], on_cancel [pending], check_journal_and_reversal [method (not ported)], fetch_and_calculate_accounts_data [method (not ported)], get_accounts_data [method (not ported)], get_account_balance_from_gle [method (not ported)], calculate_new_account_balance [method (not ported)], throw_invalid_response_message [method (not ported)], get_for_unrealized_gain_loss_account [method (not ported)], make_jv_entries [method (not ported)], make_jv_for_zero_balance [method (not ported)], make_jv_for_revaluation [method (not ported)], make_reverse_journal [method (not ported)]
- whitelisted server methods (1): get_account_details
- module functions (1): calculate_exchange_rate_using_last_gle

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=ACC-ERR-.YYYY.-.##### · `description`=Restates foreign currency balances at today's exchange rate. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/exchange-rate-revaluation · `editable_grid`=1 · `icon`=arrow-right-left · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE NOT NULL | default Today |
| company | VARCHAR(140) NOT NULL | FK → company |
| accounts | Table | Child rows → `exchange_rate_revaluation_account` {no_copy=1} |
| amended_from | VARCHAR(140) | FK → exchange_rate_revaluation {no_copy=1; print_hide=1; read_only=1} |
| gain_loss_unbooked | DECIMAL(18,6) | Gain/Loss from Revaluation {read_only=1} |
| gain_loss_booked | DECIMAL(18,6) | Gain/Loss accumulated in foreign currency account. Accounts with '0' balance in either Base or Account currency {read_only=1} |
| total_gain_loss | DECIMAL(18,6) | Total Gain/Loss {read_only=1} |
| rounding_loss_allowance | DECIMAL(18,6) | Only values between [0,1) are allowed. Like {0.00, 0.04, 0.09, ...} Ex: If allowance is set at 0.07, accounts that have balance of 0.07 in either of the currencies will be considered as zero balance account; default 0.05 {precision=9} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| get_entries | Button | Get Entries |
| section_break_6 | Section Break |  |
| column_break_10 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_exchange_rate_revaluation_name (name)
- INDEX ix_exchange_rate_revaluation_company (name, company)
- INDEX ix_exchange_rate_revaluation_amended_from (name, amended_from)

---

2.34 finance_book

Description: Finance Book — A separate set of books, for example to depreciate assets under another rule.. Served by the `accounts` microservice. Naming: field:finance_book_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\finance_book\finance_book.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:finance_book_name · `description`=A separate set of books, for example to depreciate assets under another rule. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/finance-book · `editable_grid`=1 · `icon`=book · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=finance_book_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `track_seen`=1

Permissions (6 rows):

| Role | email | export | print | read | report | share | create | delete | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Auditor | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| HR Manager |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| finance_book_name | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_finance_book_name (name)
- UNIQUE INDEX uq_finance_book_finance_book_name (finance_book_name)

---

2.35 financial_report_template

Description: Financial Report Template — The rows and formulas of a custom financial statement.. Served by the `accounts` microservice. Naming: field:template_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\financial_report_template\financial_report_template.py` (+ test file)
- class members (8): before_validate [pending], clear_hidden_fields [method (not ported)], validate [ported], on_update [pending], on_trash [pending], _export_template [method (not ported)], _delete_template [method (not ported)], _export_account_categories [method (not ported)]
- module functions (2): sync_financial_report_templates, _sync_templates_for

Doc meta: `actions`=[] · `autoname`=field:template_name · `description`=The rows and formulas of a custom financial statement. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/financial-report-template · `grid_page_length`=50 · `icon`=file-spreadsheet · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=template_name

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  |  |  |  | 1 |  |  |  |
| Auditor |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| template_name | VARCHAR(140) NOT NULL | Descriptive name for your template (e.g., 'Standard P&L', 'Detailed Balance Sheet'); unique |
| report_type | VARCHAR(140) NOT NULL | one of: , Profit and Loss Statement, Balance Sheet, Cash Flow, Custom Financial Statement; Type of financial statement this template generates {in_standard_filter=1} |
| module | VARCHAR(140) | FK → module_def {depends_on=eval:frappe.boot.developer_mode} |
| rows | Table | Child rows → `financial_report_row` {allow_bulk_edit=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | Disable template to prevent use in reports; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_lvnq | Column Break |  |
| section_break_fvlw | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_financial_report_template_name (name)
- UNIQUE INDEX uq_financial_report_template_template_name (template_name)
- INDEX ix_financial_report_template_module (name, module)

---

2.36 fiscal_year

Description: Fiscal Year — The year your books are kept and closed for.. Served by the `accounts` microservice. Naming: field:year. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\fiscal_year\fiscal_year.py` (+ test file)
- class members (6): validate [ported], on_update [pending], on_trash [pending], clear_fiscal_year_cache [method (not ported)], validate_dates [method (not ported)], validate_overlap [method (not ported)]
- module functions (2): auto_create_fiscal_year, get_from_and_to_date

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:year · `description`=The year your books are kept and closed for. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/fiscal-year · `icon`=calendar · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=name · `sort_order`=DESC · `states`=[]

Permissions (10 rows):

| Role | create | delete | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  |  |  | 1 |  |  |  |  |
| Purchase User |  |  |  |  | 1 |  |  |  |  |
| Accounts User |  |  |  |  | 1 |  |  |  |  |
| Stock User |  |  |  |  | 1 |  |  |  |  |
| Employee |  |  |  |  | 1 |  |  |  |  |
| Accounts Manager |  |  |  |  | 1 |  |  |  |  |
| Stock Manager |  |  |  |  | 1 |  |  |  |  |
| Auditor |  |  |  |  | 1 |  |  |  |  |
| Sales Master Manager |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| year | VARCHAR(140) NOT NULL | For e.g. 2012, 2012-13; unique {oldfieldname=year; oldfieldtype=Data} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| year_start_date | DATE NOT NULL | Year Start Date {no_copy=1; oldfieldname=year_start_date; oldfieldtype=Date; set_only_once=1} |
| year_end_date | DATE NOT NULL | Year End Date {no_copy=1; set_only_once=1} |
| companies | Table | Child rows → `fiscal_year_company` |
| auto_created | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| is_short_year | TINYINT(1) NOT NULL DEFAULT 0 | More/Less than 12 months.; default 0 {set_only_once=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_fiscal_year_name (name)
- UNIQUE INDEX uq_fiscal_year_year (year)

---

2.37 gl_entry

Description: GL Entry — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: hash. Ported controller: validate, beforeInsert.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\gl_entry\gl_entry.py` (+ test file)
- class members (14): autoname [pending], validate [ported], on_update [pending], check_mandatory [method (not ported)], pl_must_have_cost_center [method (not ported)], validate_dimensions_for_pl_and_bs [method (not ported)], check_pl_account [method (not ported)], validate_account_details [method (not ported)], validate_cost_center [method (not ported)], validate_party [method (not ported)], validate_currency [method (not ported)], set_amount_in_reporting_currency [method (not ported)], validate_and_set_fiscal_year [method (not ported)], on_cancel [pending]
- module functions (5): validate_balance_type, update_outstanding_amt, validate_frozen_account, update_against_account, on_doctype_update

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `is_submittable`=1 · `icon`=book-open · `in_create`=1 · `links`=[] · `naming_rule`=Expression (old style) · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=voucher_no,account,posting_date,against_voucher · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | email | export | print | read | report |
|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 |
| Auditor |  | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE | Posting Date {in_filter=1; oldfieldname=posting_date; oldfieldtype=Date} |
| transaction_date | DATE | Transaction Date {oldfieldname=transaction_date; oldfieldtype=Date} |
| account | VARCHAR(140) | FK → account {in_filter=1; in_standard_filter=1; oldfieldname=account; oldfieldtype=Link; search_index=1} |
| party_type | VARCHAR(140) | FK → doctype |
| party | VARCHAR(140) | FK via party_type {in_standard_filter=1; search_index=1} |
| cost_center | VARCHAR(140) | FK → cost_center {in_filter=1; oldfieldname=cost_center; oldfieldtype=Link; search_index=1} |
| debit | DECIMAL(18,6) | Debit Amount {oldfieldname=debit; oldfieldtype=Currency} |
| credit | DECIMAL(18,6) | Credit Amount {oldfieldname=credit; oldfieldtype=Currency} |
| account_currency | VARCHAR(140) | FK → currency |
| debit_in_account_currency | DECIMAL(18,6) | Debit Amount in Account Currency |
| credit_in_account_currency | DECIMAL(18,6) | Credit Amount in Account Currency |
| against | TEXT | Against {in_filter=1; oldfieldname=against; oldfieldtype=Text} |
| against_voucher_type | VARCHAR(140) | FK → doctype {oldfieldname=against_voucher_type; oldfieldtype=Data} |
| against_voucher | VARCHAR(140) | FK via against_voucher_type {in_filter=1; oldfieldname=against_voucher; oldfieldtype=Data; search_index=1} |
| voucher_type | VARCHAR(140) | FK → doctype {in_filter=1; oldfieldname=voucher_type; oldfieldtype=Select} |
| voucher_no | VARCHAR(140) | FK via voucher_type {in_filter=1; in_standard_filter=1; oldfieldname=voucher_no; oldfieldtype=Data; search_index=1} |
| voucher_detail_no | VARCHAR(140) | Voucher Detail No {read_only=1; search_index=1} |
| project | VARCHAR(140) | FK → project |
| remarks | TEXT | Remarks {in_filter=1; no_copy=1; oldfieldname=remarks; oldfieldtype=Text} |
| is_opening | VARCHAR(140) | one of: No, Yes {in_filter=1; oldfieldname=is_opening; oldfieldtype=Select} |
| is_advance | VARCHAR(140) | one of: No, Yes {oldfieldname=is_advance; oldfieldtype=Select} |
| fiscal_year | VARCHAR(140) | FK → fiscal_year {in_filter=1; oldfieldname=fiscal_year; oldfieldtype=Select} |
| company | VARCHAR(140) | FK → company {in_filter=1; oldfieldname=company; oldfieldtype=Link; search_index=1} |
| finance_book | VARCHAR(140) | FK → finance_book |
| due_date | DATE | Due Date |
| is_cancelled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| transaction_currency | VARCHAR(140) | FK → currency |
| transaction_exchange_rate | DECIMAL(18,6) | Transaction Exchange Rate {precision=9} |
| debit_in_transaction_currency | DECIMAL(18,6) | Debit Amount in Transaction Currency |
| credit_in_transaction_currency | DECIMAL(18,6) | Credit Amount in Transaction Currency |
| voucher_subtype | TEXT | Voucher Subtype |
| debit_in_reporting_currency | DECIMAL(18,6) | Debit Amount in Reporting Currency |
| credit_in_reporting_currency | DECIMAL(18,6) | Credit Amount in Reporting Currency |
| reporting_currency_exchange_rate | DECIMAL(18,6) | Reporting Currency Exchange Rate {precision=9} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| dates_section | Section Break | Dates |
| column_break_avko | Column Break |  |
| account_details_section | Section Break | Account Details |
| column_break_ifvf | Column Break |  |
| transaction_details_section | Section Break | Transaction Details |
| amounts_section | Section Break | Amounts |
| column_break_dpsx | Column Break |  |
| more_info_section | Section Break | More Info |
| column_break_bm1w | Column Break |  |
| dimensions_section | Section Break | Dimensions |
| column_break_lmnm | Column Break |  |
| column_break_8abq | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_gl_entry_name (name)
- INDEX ix_gl_entry_account (name, account)
- INDEX ix_gl_entry_account_search (account)
- INDEX ix_gl_entry_party_type (name, party_type)
- INDEX ix_gl_entry_party_search (party)
- INDEX ix_gl_entry_cost_center (name, cost_center)
- INDEX ix_gl_entry_cost_center_search (cost_center)
- INDEX ix_gl_entry_account_currency (name, account_currency)
- INDEX ix_gl_entry_against_voucher_type (name, against_voucher_type)
- INDEX ix_gl_entry_against_voucher_search (against_voucher)
- INDEX ix_gl_entry_voucher_type (name, voucher_type)
- INDEX ix_gl_entry_voucher_no_search (voucher_no)
- INDEX ix_gl_entry_voucher_detail_no_search (voucher_detail_no)
- INDEX ix_gl_entry_project (name, project)
- INDEX ix_gl_entry_fiscal_year (name, fiscal_year)
- INDEX ix_gl_entry_company (name, company)
- INDEX ix_gl_entry_company_search (company)
- INDEX ix_gl_entry_finance_book (name, finance_book)
- INDEX ix_gl_entry_transaction_currency (name, transaction_currency)

---

2.38 invoice_discounting

Description: Invoice Discounting — Raise money against unpaid sales invoices.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: ACC-INV-DISC-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\invoice_discounting\invoice_discounting.py` (+ test file)
- class members (13): validate [ported], set_end_date [method (not ported)], validate_mandatory [method (not ported)], validate_invoices [method (not ported)], get_sales_invoices [method (not ported)], calculate_total_amount [method (not ported)], on_submit [pending], on_cancel [pending], set_status [method (not ported)], update_sales_invoice [method (not ported)], make_gl_entries [method (not ported)], create_disbursement_entry [method (not ported)], close_loan [method (not ported)]
- whitelisted server methods (1): get_invoices
- module functions (1): get_party_account_based_on_invoice_discounting

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=ACC-INV-DISC-.YYYY.-.##### · `description`=Raise money against unpaid sales invoices. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/invoice_discounting · `editable_grid`=1 · `icon`=ticket-percent · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE NOT NULL | default Today |
| loan_start_date | DATE | Loan Start Date |
| loan_period | INT | Loan Period (Days) |
| loan_end_date | DATE | Loan End Date {no_copy=1; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Sanctioned, Disbursed, Settled, Cancelled {no_copy=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| invoices | Table | Child rows → `discounted_invoice` |
| total_amount | DECIMAL(18,6) | Total Amount {read_only=1} |
| bank_charges | DECIMAL(18,6) | Bank Charges |
| short_term_loan | VARCHAR(140) NOT NULL | FK → account |
| bank_account | VARCHAR(140) NOT NULL | FK → account |
| bank_charges_account | VARCHAR(140) NOT NULL | FK → account |
| accounts_receivable_credit | VARCHAR(140) NOT NULL | FK → account |
| accounts_receivable_discounted | VARCHAR(140) NOT NULL | FK → account |
| accounts_receivable_unpaid | VARCHAR(140) NOT NULL | FK → account |
| amended_from | VARCHAR(140) | FK → invoice_discounting {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |
| section_break_7 | Section Break |  |
| column_break_9 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_15 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_invoice_discounting_name (name)
- INDEX ix_invoice_discounting_company (name, company)
- INDEX ix_invoice_discounting_short_term_loan (name, short_term_loan)
- INDEX ix_invoice_discounting_bank_account (name, bank_account)
- INDEX ix_invoice_discounting_bank_charges_account (name, bank_charges_account)
- INDEX ix_invoice_discounting_accounts_receivable_credit (name, accounts_receivable_credit)
- INDEX ix_invoice_discounting_accounts_receivable_discounted (name, accounts_receivable_discounted)
- INDEX ix_invoice_discounting_accounts_receivable_unpaid (name, accounts_receivable_unpaid)
- INDEX ix_invoice_discounting_amended_from (name, amended_from)

---

2.39 item_tax_template

Description: Item Tax Template — Tax rates for items that are taxed differently from the rest.. Served by the `accounts` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\item_tax_template\item_tax_template.py` (+ test file)
- class members (4): validate [ported], set_zero_rate_for_not_applicable_tax [method (not ported)], autoname [ported], validate_tax_accounts [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `description`=Tax rates for items that are taxed differently from the rest. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/item-tax-template · `editable_grid`=1 · `icon`=circle-percent · `links`=[] · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (15 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  | 1 |
| Item Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {in_filter=1; no_copy=1} |
| taxes | Table | Child rows → `item_tax_template_detail` |
| company | VARCHAR(140) NOT NULL | FK → company {in_filter=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_tax_template_name (name)
- INDEX ix_item_tax_template_company (name, company)

---

2.40 journal_entry

Description: Journal Entry — A direct entry in your books, for anything without its own form.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\journal_entry\journal_entry.py` (+ test file)
- class members (62): __init__ [method (not ported)], validate [ported], validate_account_company [method (not ported)], validate_advance_accounts [method (not ported)], validate_for_repost [method (not ported)], submit [method (not ported)], before_cancel [method (not ported)], cancel [method (not ported)], before_submit [method (not ported)], on_submit [pending], get_balance_for_periodic_accounting [method (not ported)], _append_periodic_difference_rows [method (not ported)], validate_company_for_periodic_accounting [method (not ported)], get_stock_accounts_for_periodic_accounting [method (not ported)], on_update_after_submit [pending], on_cancel [pending], on_discard [method (not ported)], on_trash [pending], update_payment_order_requests [method (not ported)], sync_payment_schedules [method (not ported)], get_title [method (not ported)], validate_inter_company_accounts [method (not ported)], validate_stock_accounts [method (not ported)], update_inter_company_jv [method (not ported)], update_invoice_discounting [method (not ported)], _get_next_invoice_discounting_status [method (not ported)], _validate_invoice_discounting_status [method (not ported)], unlink_advance_entry_reference [method (not ported)], unlink_inter_company_jv [method (not ported)], validate_party [method (not ported)], check_credit_limit [method (not ported)], validate_cheque_info [method (not ported)], validate_entries_for_advance [method (not ported)], system_generated_gain_loss [method (not ported)], validate_against_jv [method (not ported)], _validate_jv_reference [method (not ported)], _validate_jv_reference_direction [method (not ported)], _get_against_jv_entries [method (not ported)], set_against_account [method (not ported)], validate_debit_credit_amount [method (not ported)], validate_total_debit_and_credit [method (not ported)], set_total_debit_credit [method (not ported)], validate_multi_currency [method (not ported)], set_amounts_in_company_currency [method (not ported)], set_exchange_rate [method (not ported)], _set_row_exchange_rate [method (not ported)], create_remarks [method (not ported)], _get_cheque_remark [method (not ported)], _get_reference_remark [method (not ported)], _get_bill_remark [method (not ported)], set_print_format_fields [method (not ported)], _get_party_and_bank_amounts [method (not ported)], set_total_amount [method (not ported)], build_gl_map [method (not ported)], make_gl_entries [method (not ported)], get_balance [method (not ported)], _apply_difference_to_blank_row [method (not ported)], get_outstanding_invoices [method (not ported)], _append_outstanding_invoice_row [method (not ported)], get_values [method (not ported)], validate_credit_debit_note [method (not ported)], validate_empty_accounts_table [method (not ported)]
- whitelisted server methods (5): get_default_bank_cash_account, get_outstanding, get_party_account_and_currency, get_account_details_and_party_type, get_exchange_rate
- module functions (3): get_against_jv, _get_journal_entry_outstanding, _get_invoice_outstanding

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=A direct entry in your books, for anything without its own form. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/journal-entry · `enable_upload_first_workflow`=1 · `icon`=notebook-pen · `is_submittable`=1 · `link_display_mode`=Search · `links`=[{"is_child_table":1,"link_doctype":"Bank Transaction Payments","link_fieldname":"payment_entry","parent_doctype":"Bank Transaction","table_fieldname":"payment_entries"}] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=voucher_type,posting_date, due_date, cheque_no · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | export | import |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor |  |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| voucher_type | VARCHAR(140) NOT NULL | one of: Journal Entry, Inter Company Journal Entry, Bank Entry, Cash Entry, Credit Card Entry, Debit Note, Credit Note, Contra Entry, Excise Entry, Write Off Entry, Opening Entry, Depreciation Entry, Asset Disposal, Periodic Accounting Entry, Exchange Rate Revaluation, Exchange Gain Or Loss, Deferred Revenue, Deferred Expense; default Journal Entry {in_standard_filter=1; oldfieldname=voucher_type; oldfieldtype=Select; search_index=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-JV-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| posting_date | DATE NOT NULL | Posting Date {no_copy=1; oldfieldname=posting_date; oldfieldtype=Date; search_index=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; search_index=1} |
| finance_book | VARCHAR(140) | FK → finance_book {read_only=1} |
| accounts | Table | Child rows → `journal_entry_account` {oldfieldname=entries; oldfieldtype=Table} |
| cheque_no | VARCHAR(140) | Reference Number {in_global_search=1; in_import_template=1; mandatory_depends_on=eval:doc.voucher_type == "Bank Entry"; no_copy=1; oldfieldname=cheque_no; oldfieldtype=Data; search_index=1} |
| cheque_date | DATE | Reference Date {in_import_template=1; mandatory_depends_on=eval:doc.voucher_type == "Bank Entry"; no_copy=1; oldfieldname=cheque_date; oldfieldtype=Date; search_index=1} |
| user_remark | TEXT | User Remark {no_copy=1; oldfieldname=user_remark; oldfieldtype=Small Text; print_hide=1} |
| total_debit | DECIMAL(18,6) | Total Debit {no_copy=1; oldfieldname=total_debit; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_credit | DECIMAL(18,6) | Total Credit {no_copy=1; oldfieldname=total_credit; oldfieldtype=Currency; print_hide=1; read_only=1} |
| difference | DECIMAL(18,6) | Difference (Dr - Cr) {depends_on=difference; no_copy=1; oldfieldname=difference; oldfieldtype=Currency; print_hide=1; read_only=1} |
| multi_currency | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| total_amount_currency | VARCHAR(140) | FK → currency {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| total_amount | DECIMAL(18,6) | Total Amount {bold=1; no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| total_amount_in_words | VARCHAR(140) | Total Amount in Words {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| clearance_date | DATE | Clearance Date {no_copy=1; oldfieldname=clearance_date; oldfieldtype=Date; read_only=1; search_index=1} |
| remark | TEXT | Remark {in_global_search=1; in_import_template=1; no_copy=1; oldfieldname=remark; oldfieldtype=Small Text; read_only_depends_on=eval: !doc.custom_remark} |
| inter_company_journal_entry_reference | VARCHAR(140) | FK → journal_entry {depends_on=eval:doc.voucher_type== "Inter Company Journal Entry"; read_only=1; search_index=1} |
| bill_no | VARCHAR(140) | Bill No {oldfieldname=bill_no; oldfieldtype=Data; print_hide=1} |
| bill_date | DATE | Bill Date {oldfieldname=bill_date; oldfieldtype=Date; print_hide=1} |
| due_date | DATE | Due Date {oldfieldname=due_date; oldfieldtype=Date} |
| write_off_based_on | VARCHAR(140) | one of: Accounts Receivable, Accounts Payable; default Accounts Receivable {depends_on=eval:doc.voucher_type == 'Write Off Entry'; print_hide=1; report_hide=1} |
| write_off_amount | DECIMAL(18,6) | Write Off Amount {depends_on=eval:doc.voucher_type == 'Write Off Entry'; print_hide=1; report_hide=1} |
| pay_to_recd_from | VARCHAR(140) | Pay To / Recd From {allow_on_submit=1; no_copy=1; report_hide=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment |
| payment_order | VARCHAR(140) | FK → payment_order {no_copy=1; print_hide=1; read_only=1} |
| is_opening | VARCHAR(140) | one of: No, Yes; default No {in_import_template=1; oldfieldname=is_opening; oldfieldtype=Select; print_hide=1; search_index=1} |
| stock_entry | VARCHAR(140) | FK → stock_entry {depends_on=eval:in_list(["Credit Note", "Debit Note"], doc.voucher_type); read_only=1; search_index=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → journal_entry {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Link; print_hide=1; read_only=1} |
| from_template | VARCHAR(140) | FK → journal_entry_template {no_copy=1; print_hide=1; report_hide=1} |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {depends_on=eval:doc.apply_tds; mandatory_depends_on=eval:doc.apply_tds} |
| apply_tds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:['Credit Note', 'Debit Note'].includes(doc.voucher_type)} |
| reversal_of | VARCHAR(140) | FK → journal_entry {depends_on=eval:doc.docstatus; read_only=1; search_index=1} |
| process_deferred_accounting | VARCHAR(140) | FK → process_deferred_accounting {read_only=1} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.is_system_generated == 1;; no_copy=1; read_only=1} |
| periodic_entry_difference_account | VARCHAR(140) | FK → account {depends_on=eval:doc.voucher_type === "Periodic Accounting Entry"; mandatory_depends_on=eval:doc.voucher_type === "Periodic Accounting Entry"} |
| for_all_stock_asset_accounts | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| stock_asset_account | VARCHAR(140) | FK → account {depends_on=eval:doc.for_all_stock_asset_accounts === 0} |
| party_not_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group |
| ignore_tax_withholding_threshold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| override_tax_withholding_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| tax_withholding_entries | Table | Child rows → `tax_withholding_entry` {read_only_depends_on=eval: !doc.override_tax_withholding_entries} |
| custom_remark | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (25) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| entry_type_and_date | Section Break | fa fa-flag |
| column_break1 | Column Break |  |
| 2_add_edit_gl_entries | Section Break | fa fa-table |
| section_break99 | Section Break |  |
| get_balance | Button | Make Difference Entry |
| reference | Section Break | Reference |
| column_break98 | Column Break |  |
| write_off | Section Break | Write Off |
| get_outstanding_invoices | Button | Get Outstanding Invoices |
| column_break_30 | Column Break |  |
| printing_settings | Section Break | Printing Settings |
| column_break_35 | Column Break |  |
| addtional_info | Section Break | Additional Info |
| column_break3 | Column Break |  |
| section_break_tcvw | Section Break | Periodic Accounting |
| column_break_wpau | Column Break |  |
| get_balance_for_periodic_accounting | Button | Get Balance |
| section_tax_withholding_entry | Section Break |  |
| more_info_tab | Tab Break | More Info |
| section_break_ouaq | Section Break |  |
| column_break_cixu | Column Break |  |
| column_break_oizh | Column Break |  |
| column_break_isfa | Column Break |  |
| tax_withholding_tab | Tab Break | Tax Withholding |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_journal_entry_name (name)
- INDEX ix_journal_entry_voucher_type_search (voucher_type)
- INDEX ix_journal_entry_posting_date_search (posting_date)
- INDEX ix_journal_entry_company (name, company)
- INDEX ix_journal_entry_company_search (company)
- INDEX ix_journal_entry_finance_book (name, finance_book)
- INDEX ix_journal_entry_cheque_no_search (cheque_no)
- INDEX ix_journal_entry_cheque_date_search (cheque_date)
- INDEX ix_journal_entry_total_amount_currency (name, total_amount_currency)
- INDEX ix_journal_entry_clearance_date_search (clearance_date)
- INDEX ix_journal_entry_inter_company_journal_entry_reference (name, inter_company_journal_entry_reference)
- INDEX ix_journal_entry_inter_company_journal_entry_reference_search (inter_company_journal_entry_reference)
- INDEX ix_journal_entry_letter_head (name, letter_head)
- INDEX ix_journal_entry_select_print_heading (name, select_print_heading)
- INDEX ix_journal_entry_mode_of_payment (name, mode_of_payment)
- INDEX ix_journal_entry_payment_order (name, payment_order)
- INDEX ix_journal_entry_is_opening_search (is_opening)
- INDEX ix_journal_entry_stock_entry (name, stock_entry)
- INDEX ix_journal_entry_stock_entry_search (stock_entry)
- INDEX ix_journal_entry_auto_repeat (name, auto_repeat)
- INDEX ix_journal_entry_amended_from (name, amended_from)
- INDEX ix_journal_entry_from_template (name, from_template)
- INDEX ix_journal_entry_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_journal_entry_reversal_of (name, reversal_of)
- INDEX ix_journal_entry_reversal_of_search (reversal_of)
- INDEX ix_journal_entry_process_deferred_accounting (name, process_deferred_accounting)
- INDEX ix_journal_entry_periodic_entry_difference_account (name, periodic_entry_difference_account)
- INDEX ix_journal_entry_stock_asset_account (name, stock_asset_account)
- INDEX ix_journal_entry_tax_withholding_group (name, tax_withholding_group)

---

2.41 journal_entry_template

Description: Journal Entry Template — A saved set of accounts to start journal entries from.. Served by the `accounts` microservice. Naming: field:template_title. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\journal_entry_template\journal_entry_template.py` (+ test file)
- class members (3): validate [ported], validate_account_company [method (not ported)], validate_party [method (not ported)]
- whitelisted server methods (1): get_naming_series

Doc meta: `actions`=[] · `autoname`=field:template_title · `description`=A saved set of accounts to start journal entries from. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/journal-entry-template · `editable_grid`=1 · `icon`=notebook-text · `links`=[] · `search_fields`=voucher_type, company · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=template_title · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| voucher_type | VARCHAR(140) NOT NULL | one of: Journal Entry, Inter Company Journal Entry, Bank Entry, Cash Entry, Credit Card Entry, Debit Note, Credit Note, Contra Entry, Excise Entry, Write Off Entry, Opening Entry, Depreciation Entry, Exchange Rate Revaluation |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| is_opening | VARCHAR(140) | one of: No, Yes; default No |
| accounts | Table | Child rows → `journal_entry_template_account` |
| naming_series | VARCHAR(140) NOT NULL | Series {no_copy=1; print_hide=1; set_only_once=1} |
| template_title | VARCHAR(140) NOT NULL | unique |
| multi_currency | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_1 | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_3 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_journal_entry_template_name (name)
- INDEX ix_journal_entry_template_company (name, company)
- UNIQUE INDEX uq_journal_entry_template_template_title (template_title)

---

2.42 ledger_health

Description: Ledger Health — Accounts module document. Served by the `accounts` microservice. Naming: autoincrement. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\ledger_health\ledger_health.py` (+ test file)
- module functions (3): update_ledger_health, get_kept_and_stale_ledger_health, get_vouchers_in_scan

Doc meta: `actions`=[] · `autoname`=autoincrement · `icon`=heart-pulse · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Autoincrement · `read_only`=1 · `sort_field`=modified · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| voucher_type | VARCHAR(140) | Voucher Type |
| voucher_no | VARCHAR(140) | Voucher No |
| debit_credit_mismatch | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| checked_on | DATETIME(6) | Checked On |
| general_and_payment_ledger_mismatch | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ledger_health_name (name)

---

2.43 ledger_health_monitor

Description: Ledger Health Monitor — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\ledger_health_monitor\ledger_health_monitor.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `hide_toolbar`=1 · `icon`=activity · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable_health_monitor | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| debit_credit_mismatch | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| general_and_payment_ledger_mismatch | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| monitor_for_last_x_days | INT NOT NULL | default 60 |
| companies | Table | Child rows → `ledger_health_monitor_company` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| monitor_section | Section Break | Configuration |
| section_break_xdsp | Section Break | Companies |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ledger_health_monitor_name (name)

---

2.44 ledger_merge

Description: Ledger Merge — Combine two or more accounts into one.. Served by the `accounts` microservice. Naming: format:{account_name} merger on {creation}. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\ledger_merge\ledger_merge.py` (+ test file)
- class members (1): start_merge [method (not ported)]
- whitelisted server methods (1): form_start_merge
- module functions (1): start_merge

Doc meta: `actions`=[] · `autoname`=format:{account_name} merger on {creation} · `description`=Combine two or more accounts into one. · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=merge · `links`=[] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account {depends_on=root_type; set_only_once=1} |
| merge_accounts | Table | Child rows → `ledger_merge_accounts` |
| company | VARCHAR(140) NOT NULL | FK → company {set_only_once=1} |
| status | VARCHAR(140) | one of: Pending, Success, Partial Success, Error {read_only=1} |
| root_type | VARCHAR(140) NOT NULL | one of: , Asset, Liability, Income, Expense, Equity {set_only_once=1} |
| account_name | VARCHAR(140) NOT NULL | Account Name {depends_on=account; fetch_from=account.account_name; fetch_if_empty=1; read_only=1} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=account; fetch_from=account.is_group; read_only=1} |
| account_type | VARCHAR(140) | Account Type {depends_on=eval:doc.account && !doc.is_group; fetch_from=account.account_type; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_1 | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ledger_merge_name (name)
- INDEX ix_ledger_merge_account (name, account)
- INDEX ix_ledger_merge_company (name, company)

---

2.45 loyalty_point_entry

Description: Loyalty Point Entry — Points a customer earned or spent under a loyalty program.. Served by the `accounts` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\loyalty_point_entry\loyalty_point_entry.py` (+ test file)
- module functions (2): get_loyalty_point_entries, get_redemption_details

Doc meta: `actions`=[] · `description`=Points a customer earned or spent under a loyalty program. · `editable_grid`=1 · `icon`=star · `in_create`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=customer · `track_changes`=1

Permissions (3 rows):

| Role | email | export | print | read | report |
|---|---|---|---|---|---|
| Auditor | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| loyalty_program | VARCHAR(140) NOT NULL | FK → loyalty_program |
| loyalty_program_tier | VARCHAR(140) | Loyalty Program Tier |
| customer | VARCHAR(140) NOT NULL | FK → customer |
| redeem_against | VARCHAR(140) | FK → loyalty_point_entry |
| loyalty_points | INT NOT NULL | Loyalty Points |
| purchase_amount | DECIMAL(18,6) | Purchase Amount |
| expiry_date | DATE NOT NULL | Expiry Date |
| posting_date | DATE NOT NULL | Posting Date |
| company | VARCHAR(140) NOT NULL | FK → company |
| invoice_type | VARCHAR(140) NOT NULL | FK → doctype |
| invoice | VARCHAR(140) | FK via invoice_type |
| discretionary_reason | VARCHAR(140) | Discretionary Reason |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_loyalty_point_entry_name (name)
- INDEX ix_loyalty_point_entry_loyalty_program (name, loyalty_program)
- INDEX ix_loyalty_point_entry_customer (name, customer)
- INDEX ix_loyalty_point_entry_redeem_against (name, redeem_against)
- INDEX ix_loyalty_point_entry_company (name, company)
- INDEX ix_loyalty_point_entry_invoice_type (name, invoice_type)

---

2.46 loyalty_program

Description: Loyalty Program — Rewards customers with points they can spend on later purchases.. Served by the `accounts` microservice. Naming: field:loyalty_program_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\loyalty_program\loyalty_program.py` (+ test file)
- class members (2): validate [ported], validate_lowest_tier [method (not ported)]
- whitelisted server methods (3): get_loyalty_program_details_with_points, get_loyalty_program_details, get_redeemption_factor
- module functions (6): get_loyalty_details, is_portal_user_of_customer, validate_desk_access, validate_loyalty_points, get_loyalty_program, get_loyalty_amount

Doc meta: `actions`=[] · `autoname`=field:loyalty_program_name · `description`=Rewards customers with points they can spend on later purchases. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/loyalty-program · `editable_grid`=1 · `icon`=gift · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| loyalty_program_name | VARCHAR(140) NOT NULL | unique |
| loyalty_program_type | VARCHAR(140) | one of: Single Tier Program, Multiple Tier Program |
| from_date | DATE NOT NULL | From Date |
| to_date | DATE | To Date |
| customer_group | VARCHAR(140) | FK → customer_group |
| customer_territory | VARCHAR(140) | FK → territory |
| auto_opt_in | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| collection_rules | Table | Child rows → `loyalty_program_collection` |
| conversion_factor | DECIMAL(18,6) | 1 Loyalty Points = How much base currency? |
| expiry_duration | INT | Expiry Duration (in days) |
| expense_account | VARCHAR(140) | FK → account |
| cost_center | VARCHAR(140) | FK → cost_center |
| company | VARCHAR(140) | FK → company |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_7 | Column Break |  |
| rules | Section Break | Collection Tier |
| redemption | Section Break | Redemption |
| column_break_10 | Column Break |  |
| help_section | Section Break | Help Section |
| loyalty_program_help | HTML | Loyalty Program Help |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_loyalty_program_name (name)
- UNIQUE INDEX uq_loyalty_program_loyalty_program_name (loyalty_program_name)
- INDEX ix_loyalty_program_customer_group (name, customer_group)
- INDEX ix_loyalty_program_customer_territory (name, customer_territory)
- INDEX ix_loyalty_program_expense_account (name, expense_account)
- INDEX ix_loyalty_program_cost_center (name, cost_center)
- INDEX ix_loyalty_program_company (name, company)
- INDEX ix_loyalty_program_project (name, project)

---

2.47 mode_of_payment

Description: Mode of Payment — A way you pay or get paid, like cash, bank transfer or card.. Served by the `accounts` microservice. Naming: field:mode_of_payment. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\mode_of_payment\mode_of_payment.py` (+ test file)
- class members (4): validate [ported], validate_repeating_companies [method (not ported)], validate_accounts [method (not ported)], validate_pos_mode_of_payment [method (not ported)]
- module functions (1): validate_enabled_mode_of_payment

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:mode_of_payment · `description`=A way you pay or get paid, like cash, bank transfer or card. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/mode-of-payment · `icon`=wallet · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `translated_doctype`=1

Permissions (10 rows):

| Role | create | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  |  | 1 | 1 |  |  |  |
| HR User |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| mode_of_payment | VARCHAR(140) NOT NULL | unique {oldfieldname=mode_of_payment; oldfieldtype=Data} |
| type | VARCHAR(140) | one of: Cash, Bank, General, Phone {in_import_template=1; in_standard_filter=1} |
| accounts | Table | Child rows → `mode_of_payment_account` |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_mode_of_payment_name (name)
- UNIQUE INDEX uq_mode_of_payment_mode_of_payment (mode_of_payment)

---

2.48 monthly_distribution

Description: Monthly Distribution — Spreads a yearly budget or target across months for seasonal businesses.. Served by the `accounts` microservice. Naming: field:distribution_id. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\monthly_distribution\monthly_distribution.py` (+ test file)
- class members (2): get_months [method (not ported)], validate [ported]
- module functions (2): get_periodwise_distribution_data, get_percentage

Doc meta: `actions`=[] · `autoname`=field:distribution_id · `description`=Spreads a yearly budget or target across months for seasonal businesses. · `icon`=chart-bar · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | print | read | report | share | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts Manager |  |  |  |  | 1 | 1 |  |  | 2 |  |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| distribution_id | VARCHAR(140) NOT NULL | Name of the Monthly Distribution; unique {oldfieldname=distribution_id; oldfieldtype=Data} |
| fiscal_year | VARCHAR(140) | FK → fiscal_year {in_filter=1; in_standard_filter=1; oldfieldname=fiscal_year; oldfieldtype=Select; search_index=1} |
| percentages | Table | Child rows → `monthly_distribution_percentage` {oldfieldname=budget_distribution_details; oldfieldtype=Table} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_monthly_distribution_name (name)
- UNIQUE INDEX uq_monthly_distribution_distribution_id (distribution_id)
- INDEX ix_monthly_distribution_fiscal_year (name, fiscal_year)
- INDEX ix_monthly_distribution_fiscal_year_search (fiscal_year)

---

2.49 opening_invoice_creation_tool

Description: Opening Invoice Creation Tool — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\opening_invoice_creation_tool\opening_invoice_creation_tool.py` (+ test file)
- class members (10): onload [pending], get_opening_invoice_summary [method (not ported)], validate_company [method (not ported)], set_missing_values [method (not ported)], validate_mandatory_invoice_fields [method (not ported)], validate_temporary_opening_account [method (not ported)], get_invoices [method (not ported)], add_party [method (not ported)], get_invoice_dict [method (not ported)], make_invoices [method (not ported)]
- whitelisted server methods (1): get_temporary_opening_account
- module functions (2): start_import, publish

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_copy`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/opening-invoice-creation-tool · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=file-plus · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| create_missing_party | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| invoice_type | VARCHAR(140) NOT NULL | one of: Sales, Purchase |
| invoices | Table | Child rows → `opening_invoice_creation_tool_item` {allow_bulk_edit=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_4 | Section Break | Invoices |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_ynel | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_opening_invoice_creation_tool_name (name)
- INDEX ix_opening_invoice_creation_tool_company (name, company)
- INDEX ix_opening_invoice_creation_tool_cost_center (name, cost_center)
- INDEX ix_opening_invoice_creation_tool_project (name, project)

---

2.50 party_link

Description: Party Link — Accounts module document. Served by the `accounts` microservice. Naming: ACC-PT-LNK-.###.. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\party_link\party_link.py` (+ test file)
- class members (1): validate [ported]
- whitelisted server methods (1): create_party_link

Doc meta: `actions`=[] · `autoname`=ACC-PT-LNK-.###. · `editable_grid`=1 · `icon`=link · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=primary_party · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| primary_role | VARCHAR(140) NOT NULL | FK → doctype |
| secondary_role | VARCHAR(140) | FK → doctype {depends_on=primary_role; mandatory_depends_on=primary_role} |
| primary_party | VARCHAR(140) | FK via primary_role {depends_on=primary_role; mandatory_depends_on=primary_role} |
| secondary_party | VARCHAR(140) | FK via secondary_role {depends_on=secondary_role; mandatory_depends_on=secondary_role} |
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
- UNIQUE INDEX uk_party_link_name (name)
- INDEX ix_party_link_primary_role (name, primary_role)
- INDEX ix_party_link_secondary_role (name, secondary_role)

---

2.51 payment_entry

Description: Payment Entry — Money you received or paid, matched against invoices.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_entry\payment_entry.py` (+ test file)
- class members (89): __init__ [method (not ported)], setup_party_account_field [method (not ported)], total_outstanding_amount [method (not ported)], mode_of_payment_type [method (not ported)], validate [ported], validate_dunning_deductions [method (not ported)], before_save [pending], show_removed_references_alert [method (not ported)], on_submit [pending], update_linked_dunnings [method (not ported)], validate_for_repost [method (not ported)], on_update_after_submit [pending], set_liability_account [method (not ported)], on_cancel [pending], update_payment_requests [method (not ported)], on_discard [method (not ported)], on_trash [pending], update_outstanding_amounts [method (not ported)], validate_duplicate_entry [method (not ported)], set_internal_transfer_bank_accounts [method (not ported)], set_bank_account_data [method (not ported)], validate_payment_type_with_outstanding [method (not ported)], validate_allocated_amount [method (not ported)], validate_payment_request_references [method (not ported)], validate_allocated_amount_as_per_payment_request [method (not ported)], validate_allocated_amount_with_latest_data [method (not ported)], sync_payment_schedules [method (not ported)], delink_advance_entry_references [method (not ported)], trigger_invoice_update_for_subscriptions [method (not ported)], set_missing_values [method (not ported)], set_missing_ref_details [method (not ported)], validate_payment_type [method (not ported)], validate_internal_transfer_accounts [method (not ported)], validate_party_details [method (not ported)], set_exchange_rate [method (not ported)], set_source_exchange_rate [method (not ported)], set_target_exchange_rate [method (not ported)], validate_mandatory [method (not ported)], validate_reference_documents [method (not ported)], get_valid_reference_doctypes [method (not ported)], validate_paid_invoices [method (not ported)], get_journal_entry_accounts [method (not ported)], validate_journal_entry [method (not ported)], update_payment_schedule [method (not ported)], set_payment_term_discounts [method (not ported)], get_allocated_amount_in_transaction_currency [method (not ported)], set_status [method (not ported)], set_total_in_words [method (not ported)], apply_taxes [method (not ported)], set_amounts [method (not ported)], validate_amounts [method (not ported)], validate_received_amount [method (not ported)], set_received_amount [method (not ported)], set_amounts_after_tax [method (not ported)], set_amounts_in_company_currency [method (not ported)], calculate_base_allocated_amount_for_reference [method (not ported)], set_total_allocated_amount [method (not ported)], set_unallocated_amount [method (not ported)], get_base_unallocated_amount [method (not ported)], get_unallocated_amount_rounding [method (not ported)], set_exchange_gain_loss [method (not ported)], set_difference_amount [method (not ported)], get_included_taxes [method (not ported)], clear_unallocated_reference_document_rows [method (not ported)], set_title [method (not ported)], validate_transaction_reference [method (not ported)], set_remarks [method (not ported)], set_transaction_currency_and_rate [method (not ported)], build_gl_map [method (not ported)], make_gl_entries [method (not ported)], make_advance_gl_entries [method (not ported)], add_advance_gl_entries [method (not ported)], get_dr_and_account_for_advances [method (not ported)], add_advance_gl_for_reference [method (not ported)], get_party_account_for_taxes [method (not ported)], get_value_in_transaction_currency [method (not ported)], on_recurring [pending], calculate_deductions [method (not ported)], set_gain_or_loss [method (not ported)], get_exchange_rate [method (not ported)], initialize_taxes [method (not ported)], determine_exclusive_rate [method (not ported)], calculate_taxes [method (not ported)], get_current_tax_amount [method (not ported)], get_current_tax_fraction [method (not ported)], set_matched_unset_payment_requests_to_response [method (not ported)], allocate_amount_to_references [method (not ported)], set_matched_payment_requests [method (not ported)], _on_previous_row_error [method (not ported)]
- whitelisted server methods (9): get_outstanding_reference_documents, get_party_details, get_party_balance, get_account_details, get_company_defaults, get_reference_details, get_payment_entry, make_payment_order, get_linked_bank_transactions
- module functions (43): get_matched_payment_request_of_references, get_references_outstanding_amount, get_outstanding_of_references_with_payment_term, get_outstanding_of_references_with_no_payment_term, get_payment_request_outstanding_set_in_references, validate_inclusive_tax, filter_readable_vouchers, _get_outstanding_reference_documents, has_reference_filters, get_payment_schedules, get_term_based_allocation_vouchers, split_refdocs_based_on_payment_terms, get_term_based_payment_schedules, get_currency_data, get_split_invoice_rows, get_orders_to_be_billed, get_negative_outstanding_invoices, get_journal_entry_exchange_rate, get_outstanding_on_journal_entry, get_open_payment_requests_for_references, get_orders_of_invoices, get_single_orders_of_invoices, get_item_orders_of_invoices, link_open_payment_requests_to_reconciled_rows, allocate_open_payment_requests_to_references, update_accounting_dimensions, get_bank_cash_account, set_party_type, set_party_account, set_party_account_currency, set_payment_type, set_grand_total_and_outstanding_amount, set_paid_amount_and_received_amount, apply_early_payment_discount, set_pending_discount_loss, split_early_payment_discount_loss, get_early_payment_discount_loss, get_party_exchange_rate, get_total_discount_percent, get_reference_as_per_payment_terms, get_paid_amount, add_regional_gl_entries, on_doctype_update

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=Money you received or paid, matched against invoices. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/payment-entry · `enable_upload_first_workflow`=1 · `grid_page_length`=50 · `icon`=banknote · `is_submittable`=1 · `link_display_mode`=Search · `links`=[{"group":"Banking","is_child_table":1,"link_doctype":"Bank Transaction Payments","link_fieldname":"payment_entry","parent_doctype":"Bank Transaction","table_fieldname":"payment_entries"}] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-PAY-.YYYY.- {bold=1; print_hide=1; set_only_once=1} |
| payment_type | VARCHAR(140) NOT NULL | one of: Receive, Pay, Internal Transfer {bold=1; in_standard_filter=1; print_hide=1} |
| posting_date | DATE NOT NULL | default Today {bold=1; in_standard_filter=1} |
| company | VARCHAR(140) NOT NULL | FK → company {print_hide=1; remember_last_selected_value=1} |
| cost_center | VARCHAR(140) | FK → cost_center {allow_on_submit=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {in_import_template=1} |
| mode_of_payment_type | VARCHAR(140) | Mode of Payment Type {is_virtual=1; read_only=1} |
| party_type | VARCHAR(140) | FK → doctype {depends_on=eval:in_list(["Receive", "Pay"], doc.payment_type); in_import_template=1; in_standard_filter=1; print_hide=1} |
| party | VARCHAR(140) | FK via party_type {bold=1; depends_on=eval:in_list(["Receive", "Pay"], doc.payment_type) && doc.party_type; in_import_template=1; in_standard_filter=1} |
| party_name | VARCHAR(140) | Party Name {allow_on_submit=1; depends_on=eval:in_list(["Receive", "Pay"], doc.payment_type) && doc.party_type && doc.party_name && doc.party_name != doc.party; in_global_search=1} |
| contact_person | VARCHAR(140) | FK → contact {depends_on=eval: doc.party && doc.party_type !== "Employee"} |
| contact_email | VARCHAR(140) | Email {depends_on=eval: (doc.contact_person \|\| doc.party_type === "Employee") && doc.contact_email; read_only=1} |
| paid_from | VARCHAR(140) NOT NULL | FK → account {bold=1; depends_on=eval:(in_list(["Internal Transfer", "Pay"], doc.payment_type) \|\| doc.party); print_hide=1} |
| paid_from_account_currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=paid_from; print_hide=1; read_only=1} |
| paid_from_bank_account | VARCHAR(140) | FK → bank_account {depends_on=eval:doc.payment_type == "Internal Transfer"; read_only=1} |
| paid_to | VARCHAR(140) NOT NULL | FK → account {depends_on=eval:(in_list(["Internal Transfer", "Receive"], doc.payment_type) \|\| doc.party); print_hide=1} |
| paid_to_account_currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=paid_to; print_hide=1; read_only=1} |
| paid_to_bank_account | VARCHAR(140) | FK → bank_account {depends_on=eval:doc.payment_type == "Internal Transfer"; read_only=1} |
| paid_amount | DECIMAL(18,6) NOT NULL | Paid Amount {bold=1; depends_on=eval:doc.paid_from && doc.paid_to} |
| source_exchange_rate | DECIMAL(18,6) NOT NULL | Source Exchange Rate {precision=9; print_hide=1} |
| base_paid_amount | DECIMAL(18,6) NOT NULL | Paid Amount (Company Currency) {print_hide=1; read_only=1} |
| received_amount | DECIMAL(18,6) NOT NULL | Received Amount {bold=1; depends_on=eval:doc.paid_from && doc.paid_to; print_hide=1} |
| target_exchange_rate | DECIMAL(18,6) NOT NULL | Target Exchange Rate {precision=9; print_hide=1} |
| base_received_amount | DECIMAL(18,6) NOT NULL | Received Amount (Company Currency) {depends_on=eval:doc.received_amount;; print_hide=1; read_only=1} |
| references | Table | Child rows → `payment_entry_reference` |
| total_allocated_amount | DECIMAL(18,6) | Total Allocated Amount {bold=1; print_hide=1; read_only=1} |
| base_total_allocated_amount | DECIMAL(18,6) | Total Allocated Amount (Company Currency) {print_hide=1; read_only=1} |
| unallocated_amount | DECIMAL(18,6) | Not matched to any invoice or order, so it stays on the party's account as an advance until you allocate it. {depends_on=eval:doc.party && doc.paid_amount && doc.received_amount && doc.references && (doc.docstatus == 0 \|\| doc.unallocated_amount); print_hide=1; read_only=1; show_description_on_click=1} |
| difference_amount | DECIMAL(18,6) | Must be zero to submit. Use Write Off Difference Amount, or add a row under Deductions or Loss. {bold=1; depends_on=eval:doc.docstatus == 0 && doc.difference_amount; print_hide=1; read_only=1; show_description_on_click=1} |
| deductions | Table | Child rows → `payment_entry_deduction` |
| reference_no | VARCHAR(140) | Cheque Number, UTR or Bank Transaction ID. {bold=1; depends_on=eval:doc.reference_no \|\| (doc.payment_type == "Receive" ? doc.paid_to_account_type : doc.paid_from_account_type) == "Bank" \|\| (doc.mode_of_payment_type && doc.mode_of_payment_type != "Cash"); in_global_search=1; in_import_template=1; in_standard_filter=1; mandatory_depends_on=eval:(doc.payment_type == "Receive" ? doc.paid_to_account_type : doc.paid_from_account_type) == "Bank"; show_description_on_click=1} |
| reference_date | DATE | Cheque/Reference Date {bold=1; depends_on=eval:doc.reference_date \|\| (doc.payment_type == "Receive" ? doc.paid_to_account_type : doc.paid_from_account_type) == "Bank" \|\| (doc.mode_of_payment_type && doc.mode_of_payment_type != "Cash"); in_import_template=1; mandatory_depends_on=eval:(doc.payment_type == "Receive" ? doc.paid_to_account_type : doc.paid_from_account_type) == "Bank"; search_index=1} |
| clearance_date | DATE | Date the payment cleared in the bank. Set from Bank Clearance or the Bank Reconciliation Tool. {depends_on=eval:doc.docstatus==1; no_copy=1; print_hide=1; read_only=1; show_description_on_click=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1; print_hide=1} |
| remarks | TEXT | Remarks {no_copy=1; read_only_depends_on=eval:doc.custom_remarks == 0} |
| letter_head | VARCHAR(140) | FK → letter_head {print_hide=1} |
| print_heading | VARCHAR(140) | FK → print_heading {print_hide=1} |
| payment_order | VARCHAR(140) | FK → payment_order {no_copy=1; print_hide=1; read_only=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → payment_entry {no_copy=1; print_hide=1; read_only=1} |
| title | VARCHAR(140) | Title {print_hide=1; read_only=1} |
| bank_account | VARCHAR(140) | FK → bank_account {depends_on=eval:in_list(["Receive", "Pay"], doc.payment_type) && (doc.bank_account \|\| (doc.mode_of_payment_type \|\| (doc.payment_type == "Receive" ? doc.paid_to_account_type : doc.paid_from_account_type)) != "Cash")} |
| party_bank_account | VARCHAR(140) | FK → bank_account {depends_on=party} |
| payment_order_status | VARCHAR(140) | one of: Initiated, Payment Ordered {no_copy=1; read_only=1} |
| status | VARCHAR(140) | one of: , Draft, Submitted, Cancelled; default Draft {no_copy=1; read_only=1} |
| custom_remarks | TINYINT(1) NOT NULL DEFAULT 0 | Enable to write your own remarks. Otherwise, remarks are generated automatically on save.; default 0 |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {depends_on=eval:doc.apply_tds; mandatory_depends_on=eval:doc.apply_tds} |
| purchase_taxes_and_charges_template | VARCHAR(140) | FK → purchase_taxes_and_charges_template {depends_on=eval:doc.party_type == 'Supplier'} |
| sales_taxes_and_charges_template | VARCHAR(140) | FK → sales_taxes_and_charges_template {depends_on=eval: doc.party_type == 'Customer'} |
| taxes | Table | Child rows → `advance_taxes_and_charges` {depends_on=eval: doc.party_type == 'Supplier' || doc.party_type == 'Customer'} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {read_only=1} |
| paid_amount_after_tax | DECIMAL(18,6) | Paid Amount After Tax {depends_on=eval:doc.payment_type == 'Pay' && doc.taxes && doc.taxes.length; print_hide=1; read_only=1} |
| base_paid_amount_after_tax | DECIMAL(18,6) | Paid Amount After Tax (Company Currency) {read_only=1} |
| received_amount_after_tax | DECIMAL(18,6) | Received Amount After Tax {depends_on=eval:doc.payment_type == 'Receive' && doc.taxes && doc.taxes.length; print_hide=1; read_only=1} |
| base_received_amount_after_tax | DECIMAL(18,6) | Received Amount After Tax (Company Currency) {depends_on=doc.received_amount; read_only=1} |
| paid_from_account_type | VARCHAR(140) | Paid From Account Type {fetch_from=paid_from.account_type} |
| paid_to_account_type | VARCHAR(140) | Paid To Account Type {fetch_from=paid_to.account_type} |
| book_advance_payments_in_separate_party_account | TINYINT(1) NOT NULL DEFAULT 0 | Enabled when the Company books advances in a separate account and this payment is an advance.; default 0 {depends_on=book_advance_payments_in_separate_party_account; fetch_from=company.book_advance_payments_in_separate_party_account; no_copy=1; read_only=1} |
| base_in_words | TEXT | In Words (Company Currency) {print_hide=1; read_only=1} |
| in_words | TEXT | In Words {print_hide=1; read_only=1} |
| reconcile_on_advance_payment_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=company.reconcile_on_advance_payment_date; no_copy=1; read_only=1} |
| is_opening | VARCHAR(140) | one of: No, Yes; Set to Yes only for an advance entered as part of your opening balances.; default No {depends_on=eval: doc.book_advance_payments_in_separate_party_account == 1; print_hide=1; search_index=1} |
| apply_tds | TINYINT(1) NOT NULL DEFAULT 0 | Applies only to the advance part of this payment: the unallocated amount and any amount allocated to orders.; default 0 {depends_on=eval:doc.party_type == 'Supplier'} |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group; Selects which rates of the Tax Withholding Category apply. Leave empty to use the rates that have no group. |
| ignore_tax_withholding_threshold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| tax_withholding_entries | Table | Child rows → `tax_withholding_entry` {read_only_depends_on=eval: !doc.override_tax_withholding_entries} |
| override_tax_withholding_entries | TINYINT(1) NOT NULL DEFAULT 0 | Enable to edit the entries below manually. Otherwise, they are calculated automatically on save.; default 0 |
| payment_term_discounts_calculated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| total_outstanding_amount | DECIMAL(18,6) | Total Outstanding {is_virtual=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (35) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| type_of_payment | Section Break |  |
| column_break_5 | Column Break |  |
| payment_accounts_section | Section Break | Accounting Details |
| column_break_18 | Column Break |  |
| payment_amounts_section | Section Break | Payment Details |
| column_break_21 | Column Break |  |
| section_break_14 | Section Break |  |
| section_break_34 | Section Break | Adjustments and Deductions |
| column_break_36 | Column Break |  |
| write_off_difference_amount | Button | Write Off Difference Amount |
| section_break_12 | Section Break | Other Details |
| column_break_16 | Column Break |  |
| bank | Read Only | Bank |
| bank_account_no | Read Only | Bank Account No |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| taxes_and_charges_section | Section Break | Taxes and Charges |
| section_break_60 | Section Break |  |
| column_break_61 | Column Break |  |
| get_outstanding_invoices | Button | Get Outstanding Invoices |
| get_outstanding_orders | Button | Get Outstanding Orders |
| section_tax_withholding_entry | Section Break |  |
| auto_repeat_section | Section Break | Auto Repeat |
| references_totals_section | Section Break |  |
| payment_tab | Tab Break | Details |
| more_info_tab | Tab Break | More Info |
| column_break_allocation | Column Break |  |
| taxes_tab | Tab Break | Taxes |
| connections_tab | Tab Break | Connections |
| remarks_section | Section Break | Remarks |
| print_settings_section | Section Break | Print Settings |
| column_break_print | Column Break |  |
| tax_withholding_section | Section Break | Tax Withholding |
| column_break_tax_withholding_entry | Column Break |  |
| tax_withholding_entries_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_entry_name (name)
- INDEX ix_payment_entry_company (name, company)
- INDEX ix_payment_entry_cost_center (name, cost_center)
- INDEX ix_payment_entry_mode_of_payment (name, mode_of_payment)
- INDEX ix_payment_entry_party_type (name, party_type)
- INDEX ix_payment_entry_contact_person (name, contact_person)
- INDEX ix_payment_entry_paid_from (name, paid_from)
- INDEX ix_payment_entry_paid_from_account_currency (name, paid_from_account_currency)
- INDEX ix_payment_entry_paid_from_bank_account (name, paid_from_bank_account)
- INDEX ix_payment_entry_paid_to (name, paid_to)
- INDEX ix_payment_entry_paid_to_account_currency (name, paid_to_account_currency)
- INDEX ix_payment_entry_paid_to_bank_account (name, paid_to_bank_account)
- INDEX ix_payment_entry_reference_date_search (reference_date)
- INDEX ix_payment_entry_project (name, project)
- INDEX ix_payment_entry_letter_head (name, letter_head)
- INDEX ix_payment_entry_print_heading (name, print_heading)
- INDEX ix_payment_entry_payment_order (name, payment_order)
- INDEX ix_payment_entry_auto_repeat (name, auto_repeat)
- INDEX ix_payment_entry_amended_from (name, amended_from)
- INDEX ix_payment_entry_bank_account (name, bank_account)
- INDEX ix_payment_entry_party_bank_account (name, party_bank_account)
- INDEX ix_payment_entry_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_payment_entry_purchase_taxes_and_charges_template (name, purchase_taxes_and_charges_template)
- INDEX ix_payment_entry_sales_taxes_and_charges_template (name, sales_taxes_and_charges_template)
- INDEX ix_payment_entry_is_opening_search (is_opening)
- INDEX ix_payment_entry_tax_withholding_group (name, tax_withholding_group)

---

2.52 payment_ledger_entry

Description: Payment Ledger Entry — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_ledger_entry\payment_ledger_entry.py` (+ test file)
- class members (6): validate_account [method (not ported)], validate_account_details [method (not ported)], validate_allowed_dimensions [method (not ported)], validate_dimensions_for_pl_and_bs [method (not ported)], validate [ported], on_update [pending]
- module functions (2): on_doctype_update, add_cash_basis_index

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `icon`=book-open · `is_submittable`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `search_fields`=voucher_no, against_voucher_no · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE | Posting Date {search_index=1} |
| account_type | VARCHAR(140) | one of: Receivable, Payable |
| account | VARCHAR(140) | FK → account {search_index=1} |
| party_type | VARCHAR(140) | FK → doctype {search_index=1} |
| party | VARCHAR(140) | FK via party_type {search_index=1} |
| voucher_type | VARCHAR(140) | FK → doctype {in_standard_filter=1; search_index=1} |
| voucher_no | VARCHAR(140) | FK via voucher_type {in_standard_filter=1; search_index=1} |
| against_voucher_type | VARCHAR(140) | FK → doctype {in_standard_filter=1; search_index=1} |
| against_voucher_no | VARCHAR(140) | FK via against_voucher_type {in_standard_filter=1; search_index=1} |
| amount | DECIMAL(18,6) | Amount |
| account_currency | VARCHAR(140) | FK → currency |
| amount_in_account_currency | DECIMAL(18,6) | Amount in Account Currency |
| delinked | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| company | VARCHAR(140) | FK → company {search_index=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| due_date | DATE | Due Date |
| finance_book | VARCHAR(140) | FK → finance_book |
| remarks | TEXT | Remarks |
| voucher_detail_no | VARCHAR(140) | Voucher Detail No {search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_ledger_entry_name (name)
- INDEX ix_payment_ledger_entry_posting_date_search (posting_date)
- INDEX ix_payment_ledger_entry_account (name, account)
- INDEX ix_payment_ledger_entry_account_search (account)
- INDEX ix_payment_ledger_entry_party_type (name, party_type)
- INDEX ix_payment_ledger_entry_party_type_search (party_type)
- INDEX ix_payment_ledger_entry_party_search (party)
- INDEX ix_payment_ledger_entry_voucher_type (name, voucher_type)
- INDEX ix_payment_ledger_entry_voucher_type_search (voucher_type)
- INDEX ix_payment_ledger_entry_voucher_no_search (voucher_no)
- INDEX ix_payment_ledger_entry_against_voucher_type (name, against_voucher_type)
- INDEX ix_payment_ledger_entry_against_voucher_type_search (against_voucher_type)
- INDEX ix_payment_ledger_entry_against_voucher_no_search (against_voucher_no)
- INDEX ix_payment_ledger_entry_account_currency (name, account_currency)
- INDEX ix_payment_ledger_entry_company (name, company)
- INDEX ix_payment_ledger_entry_company_search (company)
- INDEX ix_payment_ledger_entry_cost_center (name, cost_center)
- INDEX ix_payment_ledger_entry_project (name, project)
- INDEX ix_payment_ledger_entry_finance_book (name, finance_book)
- INDEX ix_payment_ledger_entry_voucher_detail_no_search (voucher_detail_no)

---

2.53 payment_order

Description: Payment Order — A batch of payments to send to your bank.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_order\payment_order.py` (+ test file)
- class members (15): validate [ported], reference_field [method (not ported)], get_reference_names [method (not ported)], before_mapping [method (not ported)], validate_reference_type [method (not ported)], validate_references [method (not ported)], validate_reference [method (not ported)], validate_references_not_in_other_orders [method (not ported)], validate_company_bank_account [method (not ported)], on_submit [pending], on_cancel [pending], on_discard [method (not ported)], update_payment_status [method (not ported)], reset_payment_request_status [method (not ported)], is_paid [method (not ported)]
- whitelisted server methods (1): make_payment_records
- module functions (19): update_payment_order_status, get_payment_order_status, get_submitted_payments, update_payment_orders_of_requests, set_payment_requests_as_ordered, _readable_payment_order, get_mop_query, get_supplier_query, make_payment_entry, get_payment_entry_references, get_requested_terms, get_unpaid_rows, get_requests_in_draft_payments, get_requests_still_owed, set_payment_reference, clear_payment_reference, reset_payment_order_requests, update_payment_requests_from_journal_entry, get_payment_request_allocations

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=A batch of payments to send to your bank. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/payment-order · `editable_grid`=1 · `icon`=send · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: PMO-; default PMO- {no_copy=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| posting_date | DATE | default Today |
| references | Table | Child rows → `payment_order_reference` |
| amended_from | VARCHAR(140) | FK → payment_order {no_copy=1; print_hide=1; read_only=1} |
| payment_order_type | VARCHAR(140) NOT NULL | one of: , Payment Request, Payment Entry {depends_on=payment_order_type; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Pending, Partially Paid, Completed, Cancelled; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1} |
| company_bank_account | VARCHAR(140) NOT NULL | FK → bank_account |
| company_bank | VARCHAR(140) | FK → bank {depends_on=company_bank_account; fetch_from=company_bank_account.bank; read_only=1} |
| account | VARCHAR(140) | Account {depends_on=company_bank_account; fetch_from=company_bank_account.account; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_order_name (name)
- INDEX ix_payment_order_company (name, company)
- INDEX ix_payment_order_amended_from (name, amended_from)
- INDEX ix_payment_order_company_bank_account (name, company_bank_account)
- INDEX ix_payment_order_company_bank (name, company_bank)

---

2.54 payment_reconciliation

Description: Payment Reconciliation — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_reconciliation\payment_reconciliation.py` (+ test file)
- class members (39): __init__ [method (not ported)], user_permissions [method (not ported)], load_from_db [method (not ported)], save [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], db_insert [method (not ported)], db_update [method (not ported)], delete [method (not ported)], get_unreconciled_entries [method (not ported)], validate_limits [method (not ported)], get_nonreconciled_payment_entries [method (not ported)], get_permitted_dimension_values [method (not ported)], validate_permitted_dimension_value [method (not ported)], get_user_permission_dimension_condition [method (not ported)], get_payment_entries [method (not ported)], get_jv_entries [method (not ported)], get_return_invoices [method (not ported)], get_dr_or_cr_notes [method (not ported)], add_payment_entries [method (not ported)], get_invoice_entries [method (not ported)], add_invoice_entries [method (not ported)], get_difference_amount [method (not ported)], calculate_difference_on_allocation_change [method (not ported)], allocate_entries [method (not ported)], update_dimension_values_in_allocated_entries [method (not ported)], get_allocated_entry [method (not ported)], reconcile_allocations [method (not ported)], reconcile [method (not ported)], get_payment_details [method (not ported)], validate_access [method (not ported)], check_mandatory_to_fetch [method (not ported)], validate_entries [method (not ported)], get_invoice_exchange_map [method (not ported)], validate_allocation [method (not ported)], build_dimensions_filter_conditions [method (not ported)], build_qb_filter_conditions [method (not ported)], get_journal_filter_conditions [method (not ported)]
- whitelisted server methods (2): get_queries_for_dimension_filters, is_auto_process_enabled
- module functions (2): reconcile_dr_cr_note, adjust_allocations_for_taxes

Doc meta: `actions`=[] · `allow_copy`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/payment-reconciliation · `hide_toolbar`=1 · `icon`=arrow-left-right · `is_virtual`=1 · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | read | share | write |
|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {ignore_user_permissions=1} |
| party_type | VARCHAR(140) NOT NULL | FK → doctype |
| party | VARCHAR(140) NOT NULL | FK via party_type {depends_on=eval:doc.party_type} |
| receivable_payable_account | VARCHAR(140) NOT NULL | FK → account {depends_on=eval:doc.company && doc.party} |
| currency | VARCHAR(140) | FK → currency {fetch_from=receivable_payable_account.account_currency; read_only=1} |
| bank_cash_account | VARCHAR(140) | FK → account; This filter will be applied to Journal Entry. |
| payments | Table | Child rows → `payment_reconciliation_payment` |
| total_invoice_amount | DECIMAL(18,6) | Total Invoice Amount {read_only=1} |
| total_payment_amount | DECIMAL(18,6) | Total Payment Amount {read_only=1} |
| difference_amount | DECIMAL(18,6) | Difference Amount {read_only=1} |
| invoices | Table | Child rows → `payment_reconciliation_invoice` |
| allocation | Table | Child rows → `payment_reconciliation_allocation` |
| from_invoice_date | DATE | From Invoice Date |
| to_invoice_date | DATE | To Invoice Date |
| minimum_invoice_amount | DECIMAL(18,6) | Minimum Invoice Amount |
| invoice_limit | INT | System will fetch all the entries if limit value is zero.; default 50 |
| from_payment_date | DATE | From Payment Date |
| to_payment_date | DATE | To Payment Date |
| minimum_payment_amount | DECIMAL(18,6) | Minimum Payment Amount |
| maximum_payment_amount | DECIMAL(18,6) | Maximum Payment Amount |
| payment_limit | INT | System will fetch all the entries if limit value is zero.; default 50 |
| maximum_invoice_amount | DECIMAL(18,6) | Maximum Invoice Amount |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| default_advance_account | VARCHAR(140) | FK → account; Only 'Payment Entries' made against this advance account are supported. {depends_on=eval:doc.party; documentation_url=https://docs.erpnext.com/docs/user/manual/en/advance-in-separate-party-account; mandatory_depends_on=doc.party_type} |
| invoice_name | VARCHAR(140) | Filter on Invoice |
| payment_name | VARCHAR(140) | Filter on Payment |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Section Break | Filters |
| sec_break1 | Section Break | Unreconciled Entries |
| totals_section | Section Break | Totals |
| column_break_totals_1 | Column Break |  |
| column_break_totals_2 | Column Break |  |
| sec_break2 | Section Break | Allocated Entries |
| column_break_4 | Column Break |  |
| column_break_13 | Column Break |  |
| column_break_11 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions Filter |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_reconciliation_name (name)
- INDEX ix_payment_reconciliation_company (name, company)
- INDEX ix_payment_reconciliation_party_type (name, party_type)
- INDEX ix_payment_reconciliation_receivable_payable_account (name, receivable_payable_account)
- INDEX ix_payment_reconciliation_currency (name, currency)
- INDEX ix_payment_reconciliation_bank_cash_account (name, bank_cash_account)
- INDEX ix_payment_reconciliation_cost_center (name, cost_center)
- INDEX ix_payment_reconciliation_project (name, project)
- INDEX ix_payment_reconciliation_default_advance_account (name, default_advance_account)

---

2.55 payment_request

Description: Payment Request — Ask a customer to pay, by email with a payment link.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_request\payment_request.py` (+ test file)
- class members (55): onload [pending], on_discard [method (not ported)], validate [ported], validate_payment_route [method (not ported)], validate_payment_destination [method (not ported)], validate_payment_account [method (not ported)], validate_party [method (not ported)], validate_bank_account [method (not ported)], validate_against_payment_reference [method (not ported)], validate_reference_document [method (not ported)], validate_print_format [method (not ported)], validate_reference_company [method (not ported)], validate_payment_request_amount [method (not ported)], validate_subscription_details [method (not ported)], before_submit [method (not ported)], send_email_on_submit [method (not ported)], refresh_bank_details [method (not ported)], get_bank_details_problem [method (not ported)], on_submit [pending], _process_v2_gateway [method (not ported)], get_tx_data [method (not ported)], _get_party_contact_and_address [method (not ported)], _get_contact_fields [method (not ported)], _get_address_fields [method (not ported)], request_phone_payment [method (not ported)], get_request_amount [method (not ported)], get_amount_paid_on_prompts [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], make_invoice [method (not ported)], payment_gateway_validation [method (not ported)], set_payment_request_url [method (not ported)], get_payment_url [method (not ported)], on_payment_authorized [pending], set_as_paid [method (not ported)], is_payment_recorded_on_invoice [method (not ported)], create_payment_entry [method (not ported)], resend_payment_email [method (not ported)], resend_payment_prompt [method (not ported)], validate_no_open_prompt [method (not ported)], get_email_problem [method (not ported)], send_email [method (not ported)], is_payment_email_sent [method (not ported)], get_message [method (not ported)], get_bank_details_html [method (not ported)], set_as_cancelled [method (not ported)], check_if_payment_entry_exists [method (not ported)], check_if_phone_payment_is_unrecorded [method (not ported)], make_communication_entry [method (not ported)], create_subscription [method (not ported)], update_reference_advance_payment_status [method (not ported)], set_requested_terms [method (not ported)], _allocate_payment_request_to_pe_references [method (not ported)], validate_and_calculate_grand_total [method (not ported)], set_missing_values [method (not ported)]
- whitelisted server methods (7): make_payment_request, make_payment_entry, get_default_message, get_subscription_details, make_payment_order, get_open_payment_requests_query, get_available_payment_schedules
- module functions (40): run_as_administrator, _get_payment_gateway_controller, _is_v2_gateway, get_payment_request_type, get_request_gateway_account, get_subscription_gateway_account, get_request_bank_account, get_request_phone_number, get_portal_payment_args, is_unbilled_shopping_cart_order, apply_loyalty_points, validate_loyalty_points_used_in_other_orders, apply_payment_references, get_selected_payment_schedules, validate_schedules_not_requested, set_payment_references, get_existing_payment_entry, is_paid_outside_schedule, get_amount, get_irequest_status, cancel_old_payment_requests, get_existing_payment_request_amount, get_requested_amount_paid_on_invoices, get_gateway_details, get_default_gateway_account, get_payment_gateway_account, has_distinct_payment_terms, get_unpaid_terms, split_by_payment_terms, is_fully_allocated, get_requested_amount_in_party_account_currency, update_payment_requests_as_per_pe_references, get_payment_requests_with_total_requested, get_payment_request_status, get_subscription_plans, validate_payment, get_bank_account_query, get_irequests_of_payment_request, get_existing_payment_references, get_payment_account

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Ask a customer to pay, by email with a payment link. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/payment-request · `grid_page_length`=50 · `icon`=hand-coins · `in_create`=1 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_preview_popup`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | amend | cancel | submit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_request_type | VARCHAR(140) NOT NULL | one of: Outward, Inward; default Inward {read_only=1} |
| transaction_date | DATE | default Today {in_preview=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-PRQ-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {depends_on=eval: doc.payment_request_type == 'Outward'} |
| party_type | VARCHAR(140) | FK → doctype |
| party | VARCHAR(140) | FK via party_type |
| reference_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype {in_global_search=1; in_standard_filter=1; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| grand_total | DECIMAL(18,6) NOT NULL | Amount in transaction currency {in_preview=1; non_negative=1; read_only_depends_on=eval:doc.payment_reference.length>0} |
| is_a_subscription | TINYINT(1) NOT NULL DEFAULT 0 | Charges the customer automatically every billing period. Untick to collect only this payment. Works with Stripe.; default 0 |
| currency | VARCHAR(140) | FK → currency {read_only=1} |
| subscription_plans | Table | Child rows → `subscription_plan_detail` {depends_on=eval:doc.is_a_subscription; mandatory_depends_on=eval: doc.is_a_subscription && doc.payment_request_type == 'Inward' && doc.payment_gateway} |
| bank_account | VARCHAR(140) | FK → bank_account |
| bank | VARCHAR(140) | FK → bank {fetch_from=bank_account.bank; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| print_format | VARCHAR(140) | FK → print_format; Layout of the invoice or order PDF attached to the email. Leave empty to use its default print format. |
| email_to | VARCHAR(140) | To {allow_on_submit=1; in_global_search=1} |
| subject | VARCHAR(140) | Subject {in_global_search=1} |
| status | VARCHAR(140) | one of: , Draft, Requested, Initiated, Partially Paid, Payment Ordered, Paid, Failed, Cancelled; default Draft {in_standard_filter=1; read_only=1} |
| make_sales_invoice | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.reference_doctype=="Sales Order"; read_only=1} |
| message | TEXT | Message |
| mute_email | TINYINT(1) NOT NULL DEFAULT 0 | Submit without emailing the customer. The email can be sent later from the form.; default 0 {depends_on=eval: doc.payment_request_type == 'Inward' && doc.payment_channel != 'Phone'; no_copy=1; print_hide=1; report_hide=1} |
| amended_from | VARCHAR(140) | FK → payment_request {no_copy=1; print_hide=1; read_only=1} |
| failed_reason | VARCHAR(140) | Reason for Failure {no_copy=1; print_hide=1; read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding Amount {depends_on=eval: doc.docstatus === 1; in_preview=1; non_negative=1; read_only=1} |
| company | VARCHAR(140) | FK → company {read_only=1} |
| party_account_currency | VARCHAR(140) | FK → currency {read_only=1} |
| party_name | VARCHAR(140) | Party Name {read_only=1} |
| payment_reference | Table | Child rows → `payment_reference` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (19) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| party_details | Section Break | Party Details |
| column_break_4 | Column Break |  |
| transaction_details | Section Break | Transaction Details |
| column_break_18 | Column Break |  |
| subscription_section | Section Break | Subscription |
| bank_account_details | Section Break | Bank Details |
| bank_account_no | Read Only | Bank Account No |
| account | Read Only | Account |
| column_break_11 | Column Break |  |
| iban | Read Only | IBAN |
| branch_code | Read Only | Branch Code |
| swift_number | Read Only | SWIFT Number |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| recipient_and_message | Section Break | Email Details |
| message_examples | HTML | Message Examples |
| section_break_7 | Section Break |  |
| payment_reference_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_request_name (name)
- INDEX ix_payment_request_mode_of_payment (name, mode_of_payment)
- INDEX ix_payment_request_party_type (name, party_type)
- INDEX ix_payment_request_reference_doctype (name, reference_doctype)
- INDEX ix_payment_request_reference_name_search (reference_name)
- INDEX ix_payment_request_currency (name, currency)
- INDEX ix_payment_request_bank_account (name, bank_account)
- INDEX ix_payment_request_bank (name, bank)
- INDEX ix_payment_request_cost_center (name, cost_center)
- INDEX ix_payment_request_project (name, project)
- INDEX ix_payment_request_print_format (name, print_format)
- INDEX ix_payment_request_amended_from (name, amended_from)
- INDEX ix_payment_request_company (name, company)
- INDEX ix_payment_request_party_account_currency (name, party_account_currency)

---

2.56 payment_term

Description: Payment Term — When part of an invoice is due, like 50% in 30 days.. Served by the `accounts` microservice. Naming: field:payment_term_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_term\payment_term.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:payment_term_name · `description`=When part of an invoice is due, like 50% in 30 days. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/payment-terms · `editable_grid`=1 · `icon`=calendar-clock · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (10 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Maintenance Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_term_name | VARCHAR(140) | unique {bold=1} |
| invoice_portion | DECIMAL(18,6) | Invoice Portion (%) {bold=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment |
| due_date_based_on | VARCHAR(140) | one of: Day(s) after invoice date, Day(s) after the end of the invoice month, Month(s) after the end of the invoice month {bold=1} |
| credit_days | INT | Credit Days {bold=1; depends_on=eval:in_list(['Day(s) after invoice date', 'Day(s) after the end of the invoice month'], doc.due_date_based_on)} |
| credit_months | INT | Credit Months {depends_on=eval:doc.due_date_based_on=='Month(s) after the end of the invoice month'} |
| description | TEXT | Description {bold=1} |
| discount_type | VARCHAR(140) | one of: Percentage, Amount; default Percentage |
| discount | DECIMAL(18,6) | Discount |
| discount_validity_based_on | VARCHAR(140) | one of: Day(s) after invoice date, Day(s) after the end of the invoice month, Month(s) after the end of the invoice month; default Day(s) after invoice date {depends_on=discount} |
| discount_validity | INT | Discount Validity {depends_on=discount; mandatory_depends_on=discount} |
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
| section_break_8 | Section Break | Discount Settings |
| column_break_11 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_term_name (name)
- UNIQUE INDEX uq_payment_term_payment_term_name (payment_term_name)
- INDEX ix_payment_term_mode_of_payment (name, mode_of_payment)

---

2.57 payment_terms_template

Description: Payment Terms Template — A set of payment terms to apply to invoices and orders.. Served by the `accounts` microservice. Naming: field:template_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_terms_template\payment_terms_template.py` (+ test file)
- class members (3): validate [ported], validate_invoice_portion [method (not ported)], validate_terms [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:template_name · `description`=A set of payment terms to apply to invoices and orders. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/payment-terms-template · `editable_grid`=1 · `icon`=calendar-clock · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (13 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  | 1 |  |  |  |  |
| Maintenance User |  |  |  |  |  | 1 |  |  |  |  |
| Purchase Manager |  |  |  |  |  | 1 |  |  |  |  |
| Purchase User |  |  |  |  |  | 1 |  |  |  |  |
| Sales Manager |  |  |  |  |  | 1 |  |  |  |  |
| Sales User |  |  |  |  |  | 1 |  |  |  |  |
| Manufacturing Manager |  |  |  |  |  | 1 |  |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| template_name | VARCHAR(140) | unique |
| terms | Table | Child rows → `payment_terms_template_detail` |
| allocate_payment_based_on_payment_terms | TINYINT(1) NOT NULL DEFAULT 0 | If this checkbox is checked, paid amount will be splitted and allocated as per the amounts in payment schedule against each payment term; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_terms_template_name (name)
- UNIQUE INDEX uq_payment_terms_template_template_name (template_name)

---

2.58 pegged_currencies

Description: Pegged Currencies — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pegged_currencies\pegged_currencies.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `icon`=anchor · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| pegged_currency_item | Table | Child rows → `pegged_currency_details` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| pegged_currencies_item_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pegged_currencies_name (name)

---

2.59 period_closing_voucher

Description: Period Closing Voucher — Closes a fiscal year by moving its profit or loss to equity.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: ACC-PCV-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\period_closing_voucher\period_closing_voucher.py` (+ test file)
- class members (48): validate [ported], validate_accounts_not_frozen [method (not ported)], validate_start_and_end_date [method (not ported)], check_if_previous_period_closed [method (not ported)], get_last_closing [method (not ported)], get_first_unclosed_date [method (not ported)], block_if_future_closing_voucher_exists [method (not ported)], get_future_closing_voucher [method (not ported)], check_closing_account [method (not ported)], check_closing_account_currency [method (not ported)], before_submit [method (not ported)], has_stock_transactions [method (not ported)], validate_stock_accounts_balance [method (not ported)], is_stock_value_difference_accepted [method (not ported)], get_stock_value_mismatch [method (not ported)], get_stock_value_difference [method (not ported)], get_stock_accounts_balance [method (not ported)], validate_stock_closing_entry [method (not ported)], validate_stock_closing_entry_is_fresh [method (not ported)], throw_outdated_stock_closing_entry [method (not ported)], on_submit [pending], on_cancel [pending], cancel_process_pcv_docs [method (not ported)], on_trash [pending], make_gl_entries [method (not ported)], post_closing_entries [method (not ported)], reverse_closing_entries [method (not ported)], get_pcv_gl_entries [method (not ported)], get_gle_for_pl_account [method (not ported)], get_gle_for_closing_account [method (not ported)], update_default_dimensions [method (not ported)], get_account_balances_based_on_dimensions [method (not ported)], get_accounting_dimension_fields [method (not ported)], get_gl_entries_for_current_period [method (not ported)], set_account_balance_dict [method (not ported)], get_key [method (not ported)], get_account_closing_balances [method (not ported)], get_closing_entries_for_pl_accounts [method (not ported)], get_closing_entries_for_balance_sheet_accounts [method (not ported)], get_closing_entry [method (not ported)], get_closing_entries_for_closing_account [method (not ported)], is_first_period_closing_voucher [method (not ported)], cancel_gl_entries [method (not ported)], get_gle_count_against_current_pcv [method (not ported)], get_data_for_mapreduce [method (not ported)], get_period_range_for_tasks [method (not ported)], generate_tasks_for_normal_balance [method (not ported)], generate_tasks_for_opening_balance [method (not ported)]
- whitelisted server methods (1): get_period_start_end_date
- module functions (12): process_gl_and_closing_entries, process_cancellation, run_and_record_failure, delete_closing_entries, get_previous_closed_period_in_current_year, process_date_range, aggregate_partial_result, get_dimensions, summarize_and_post_ledger, post_summarized_ledger, has_balance, is_within_stock_value_tolerance

Doc meta: `actions`=[] · `autoname`=ACC-PCV-.YYYY.-.##### · `description`=Closes a fiscal year by moving its profit or loss to equity. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/period-closing-voucher · `icon`=folder-lock · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=fiscal_year, period_start_date, period_end_date · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=closing_account_head

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| transaction_date | DATE | default Today {oldfieldname=transaction_date; oldfieldtype=Date} |
| fiscal_year | VARCHAR(140) NOT NULL | FK → fiscal_year {in_standard_filter=1; oldfieldname=fiscal_year; oldfieldtype=Select} |
| amended_from | VARCHAR(140) | FK → period_closing_voucher {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Select} |
| closing_account_head | VARCHAR(140) NOT NULL | FK → account; The account head under Liability or Equity, in which Profit/Loss will be booked {oldfieldname=closing_account_head; oldfieldtype=Link} |
| stock_value_difference | DECIMAL(18,6) | Difference between the Stock Asset accounts balance and the Stock Balance value accepted while submitting {depends_on=eval:doc.stock_value_difference; no_copy=1; print_hide=1; read_only=1} |
| remarks | TEXT NOT NULL | Remarks {oldfieldname=remarks; oldfieldtype=Small Text} |
| gle_processing_status | VARCHAR(140) | one of: In Progress, Completed, Failed {depends_on=eval:doc.docstatus!=0; read_only=1} |
| error_message | TEXT | Error Message {depends_on=eval:doc.gle_processing_status=='Failed'; read_only=1} |
| period_end_date | DATE NOT NULL | Period End Date |
| period_start_date | DATE NOT NULL | Period Start Date {oldfieldname=posting_date; oldfieldtype=Date} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_period_closing_voucher_name (name)
- INDEX ix_period_closing_voucher_fiscal_year (name, fiscal_year)
- INDEX ix_period_closing_voucher_amended_from (name, amended_from)
- INDEX ix_period_closing_voucher_company (name, company)
- INDEX ix_period_closing_voucher_closing_account_head (name, closing_account_head)

---

2.60 pos_closing_entry

Description: POS Closing Entry — Closes a POS shift and totals what was collected.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: POS-CLO-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_closing_entry\pos_closing_entry.py` (+ test file)
- class members (21): validate [ported], set_posting_date_and_time [method (not ported)], fetch_invoice_type [method (not ported)], validate_pos_opening_entry [method (not ported)], validate_invoice_mode [method (not ported)], validate_duplicate_pos_invoices [method (not ported)], validate_pos_invoices [method (not ported)], validate_duplicate_sales_invoices [method (not ported)], validate_sales_invoices [method (not ported)], before_submit [method (not ported)], validate_session_invoices_are_included [method (not ported)], on_submit [pending], onload [pending], before_cancel [method (not ported)], on_cancel [pending], retry [method (not ported)], can_retry [method (not ported)], is_stuck_in_queue [method (not ported)], update_opening_entry [method (not ported)], update_sales_invoices_closing_entry [method (not ported)], check_pce_is_cancellable [method (not ported)]
- whitelisted server methods (1): get_invoices
- module functions (9): get_invoice_details, get_cashiers, get_session_invoices, get_payments, get_payment_rows_by_invoice, get_change_payment_row, get_taxes, make_closing_entry_from_opening, build_invoice_query

Doc meta: `actions`=[] · `autoname`=POS-CLO-.YYYY.-.##### · `description`=Closes a POS shift and totals what was collected. · `editable_grid`=1 · `grid_page_length`=50 · `icon`=book-lock · `is_submittable`=1 · `links`=[{"link_doctype":"POS Invoice Merge Log","link_fieldname":"pos_closing_entry"}] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| period_start_date | DATETIME(6) NOT NULL | Period Start Date {fetch_from=pos_opening_entry.period_start_date; read_only=1} |
| period_end_date | DATETIME(6) NOT NULL | default Today |
| posting_date | DATE NOT NULL | default Today |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=pos_opening_entry.company; fetch_if_empty=1; read_only=1} |
| pos_profile | VARCHAR(140) NOT NULL | FK → pos_profile {fetch_from=pos_opening_entry.pos_profile; fetch_if_empty=1; read_only=1} |
| user | VARCHAR(140) NOT NULL | FK → user {fetch_from=pos_opening_entry.user; read_only=1} |
| payment_reconciliation | Table | Child rows → `pos_closing_entry_detail` |
| grand_total | DECIMAL(18,6) | default 0 {read_only=1} |
| net_total | DECIMAL(18,6) | default 0 {read_only=1} |
| total_quantity | DECIMAL(18,6) | Total Quantity {read_only=1} |
| taxes | Table | Child rows → `pos_closing_entry_taxes` {read_only=1} |
| amended_from | VARCHAR(140) | FK → pos_closing_entry {no_copy=1; print_hide=1; read_only=1} |
| pos_opening_entry | VARCHAR(140) NOT NULL | FK → pos_opening_entry {print_hide=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Queued, Failed, Cancelled; default Draft {allow_on_submit=1; print_hide=1; read_only=1} |
| error_message | TEXT | Error {depends_on=error_message; read_only=1} |
| posting_time | TIME NOT NULL | default Now {no_copy=1} |
| pos_invoices | Table | Child rows → `pos_invoice_reference` {print_hide=1; read_only=1} |
| sales_invoices | Table | Child rows → `sales_invoice_reference` {print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break | User Details |
| column_break_7 | Column Break |  |
| section_break_11 | Section Break | Modes of Payment |
| section_break_13 | Section Break | Totals |
| column_break_16 | Column Break |  |
| section_break_12 | Section Break | Linked Invoices |
| section_break_14 | Section Break |  |
| period_details_section | Section Break | Period Details |
| failure_description_section | Section Break | Failure Description |
| taxes_and_charges_section | Section Break | Taxes and Charges |
| column_break_ywgl | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_closing_entry_name (name)
- INDEX ix_pos_closing_entry_company (name, company)
- INDEX ix_pos_closing_entry_pos_profile (name, pos_profile)
- INDEX ix_pos_closing_entry_user (name, user)
- INDEX ix_pos_closing_entry_amended_from (name, amended_from)
- INDEX ix_pos_closing_entry_pos_opening_entry (name, pos_opening_entry)

---

2.61 pos_invoice

Description: POS Invoice — A sale made at the point of sale.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_invoice\pos_invoice.py` (+ test file)
- class members (39): __init__ [method (not ported)], validate [ported], before_submit [method (not ported)], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], update_status_of_return_against [method (not ported)], clear_unallocated_mode_of_payments [method (not ported)], create_and_add_consolidated_sales_invoice [method (not ported)], create_return_sales_invoice [method (not ported)], delink_serial_and_batch_bundle [method (not ported)], submit_serial_batch_bundle [method (not ported)], check_phone_payments [method (not ported)], validate_stock_availablility [method (not ported)], validate_item_stock [method (not ported)], validate_bundle_stock [method (not ported)], validate_is_pos_using_sales_invoice [method (not ported)], validate_serialised_or_batched_item [method (not ported)], validate_return_items_qty [method (not ported)], validate_return_serial_nos [method (not ported)], validate_mode_of_payment [method (not ported)], validate_change_account [method (not ported)], set_paid_amount [method (not ported)], get_change_before_adjustment [method (not ported)], validate_change_amount [method (not ported)], validate_payment_amount [method (not ported)], validate_company_with_pos_company [method (not ported)], set_outstanding_amount [method (not ported)], validate_loyalty_transaction [method (not ported)], set_status [method (not ported)], set_pos_fields [method (not ported)], set_missing_values [method (not ported)], reset_mode_of_payments [method (not ported)], create_payment_request [method (not ported)], validate_payments_to_collect [method (not ported)], get_new_payment_request [method (not ported)], get_existing_payment_request [method (not ported)], update_payments [method (not ported)], append_payment [method (not ported)]
- whitelisted server methods (3): get_stock_availability, make_sales_return, make_merge_log
- module functions (17): get_bundle_availability, get_bin_qty, get_bin_data, is_negative_stock_allowed_in_pos, get_pos_reserved_qty, get_pos_reserved_qty_map, get_pos_reserved_qty_from_table, get_active_bundle_items, get_required_stock_qty, get_available_stock_qty, get_stock_item_details, is_stock_check_needed, add_return_modes, item_query, get_permitted_pos_profile, get_item_group, create_payments_on_invoice

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=A sale made at the point of sale. · `icon`=receipt-text · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=posting_date, due_date, customer, base_grand_total, outstanding_amount · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name · `track_changes`=1

Permissions (6 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts User | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |  |
| All |  |  |  |  |  |  | 1 |  |  |  |  | 1 |  |
| Sales Manager |  |  |  |  |  |  | 1 |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  | 1 |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-PSINV-.YYYY.- {bold=1; no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| customer | VARCHAR(140) | FK → customer {bold=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; depends_on=customer; fetch_from=customer.customer_name; in_global_search=1; oldfieldname=customer_name; oldfieldtype=Data; read_only=1} |
| tax_id | VARCHAR(140) | Tax Id {print_hide=1; read_only=1} |
| is_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {oldfieldname=is_pos; oldfieldtype=Check; print_hide=1; read_only=1} |
| pos_profile | VARCHAR(140) | FK → pos_profile {depends_on=is_pos; print_hide=1} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1} |
| posting_date | DATE NOT NULL | default Today {bold=1; no_copy=1; oldfieldname=posting_date; oldfieldtype=Date; search_index=1} |
| posting_time | TIME | default Now {no_copy=1; oldfieldname=posting_time; oldfieldtype=Time; print_hide=1} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; print_hide=1} |
| due_date | DATE | Payment Due Date {no_copy=1; oldfieldname=due_date; oldfieldtype=Date} |
| amended_from | VARCHAR(140) | FK → pos_invoice {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Link; print_hide=1; read_only=1} |
| return_against | VARCHAR(140) | FK → pos_invoice {depends_on=return_against; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| update_billed_amount_in_sales_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.is_return && doc.return_against} |
| project | VARCHAR(140) | FK → project {in_global_search=1; oldfieldname=project_name; oldfieldtype=Link; print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| po_no | VARCHAR(140) | Customer's Purchase Order {allow_on_submit=1; no_copy=1; print_hide=1} |
| po_date | DATE | Customer's Purchase Order Date {allow_on_submit=1} |
| customer_address | VARCHAR(140) | FK → address {print_hide=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {in_global_search=1; print_hide=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | VARCHAR(140) | Mobile No {read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {print_hide=1; read_only=1} |
| territory | VARCHAR(140) | FK → territory {print_hide=1} |
| shipping_address_name | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address | TEXT | Shipping Address {print_hide=1; read_only=1} |
| company_address | VARCHAR(140) | FK → address {print_hide=1} |
| company_address_display | TEXT | Company Address {print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Customer Currency is converted to customer's base currency {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| selling_price_list | VARCHAR(140) NOT NULL | FK → price_list {oldfieldname=price_list_name; oldfieldtype=Select; print_hide=1} |
| price_list_currency | VARCHAR(140) NOT NULL | FK → currency {print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Price list currency is converted to customer's base currency {precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; permlevel=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {depends_on=update_stock; print_hide=1} |
| update_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=update_stock; oldfieldtype=Check; print_hide=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| items | Table | Child rows → `pos_invoice_item` {allow_bulk_edit=1; oldfieldname=entries; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| packed_items | Table | Child rows → `packed_item` {depends_on=packed_items; print_hide=1} |
| timesheets | Table | Child rows → `sales_invoice_timesheet` {print_hide=1} |
| total_billing_amount | DECIMAL(18,6) | default 0 {print_hide=1; read_only=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) NOT NULL | Net Total (Company Currency) {oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {print_hide=1; read_only=1} |
| taxes_and_charges | VARCHAR(140) | FK → sales_taxes_and_charges_template {oldfieldname=charge; oldfieldtype=Link; print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {oldfieldtype=Button; print_hide=1} |
| tax_category | VARCHAR(140) | FK → tax_category {print_hide=1} |
| taxes | Table | Child rows → `sales_taxes_and_charges` {oldfieldname=other_charges; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {oldfieldname=other_charges_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| loyalty_points | INT | Loyalty Points {depends_on=redeem_loyalty_points; no_copy=1; print_hide=1} |
| loyalty_amount | DECIMAL(18,6) | Loyalty Amount {depends_on=redeem_loyalty_points; no_copy=1; print_hide=1; read_only=1} |
| redeem_loyalty_points | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| loyalty_program | VARCHAR(140) | FK → loyalty_program {fetch_from=customer.loyalty_program; no_copy=1; print_hide=1; read_only=1} |
| loyalty_redemption_account | VARCHAR(140) | FK → account {depends_on=redeem_loyalty_points; no_copy=1} |
| loyalty_redemption_cost_center | VARCHAR(140) | FK → cost_center {depends_on=redeem_loyalty_points; no_copy=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) NOT NULL | Grand Total (Company Currency) {oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total (Company Currency) {oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_in_words | VARCHAR(140) | In Words will be visible once you save the Sales Invoice. {oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) NOT NULL | Grand Total {bold=1; oldfieldname=grand_total_export; oldfieldtype=Currency; read_only=1} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {bold=1; oldfieldname=rounded_total_export; oldfieldtype=Currency; read_only=1} |
| in_words | VARCHAR(140) | In Words {oldfieldname=in_words_export; oldfieldtype=Data; print_hide=1; read_only=1} |
| total_advance | DECIMAL(18,6) | Total Advance {oldfieldname=total_advance; oldfieldtype=Currency; print_hide=1; read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding Amount {no_copy=1; oldfieldname=outstanding_amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| allocate_advances_automatically | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| advances | Table | Child rows → `sales_invoice_advance` {oldfieldname=advance_adjustment_details; oldfieldtype=Table; print_hide=1} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template {depends_on=eval:(!doc.is_pos && !doc.is_return); no_copy=1; print_hide=1} |
| payment_schedule | Table | Child rows → `payment_schedule` {depends_on=eval:(!doc.is_pos && !doc.is_return); no_copy=1; print_hide=1} |
| cash_bank_account | VARCHAR(140) | FK → account {depends_on=is_pos; oldfieldname=cash_bank_account; oldfieldtype=Link; print_hide=1} |
| payments | Table | Child rows → `sales_invoice_payment` {depends_on=eval:doc.is_pos===1; print_hide=1} |
| base_paid_amount | DECIMAL(18,6) | Paid Amount (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| paid_amount | DECIMAL(18,6) | Paid Amount {depends_on=eval: doc.is_pos \|\| doc.redeem_loyalty_points; no_copy=1; oldfieldname=paid_amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_change_amount | DECIMAL(18,6) | Base Change Amount (Company Currency) {depends_on=is_pos; no_copy=1; print_hide=1; read_only=1} |
| change_amount | DECIMAL(18,6) | Change Amount {depends_on=is_pos; no_copy=1; print_hide=1} |
| account_for_change_amount | VARCHAR(140) | FK → account {depends_on=is_pos; print_hide=1} |
| write_off_amount | DECIMAL(18,6) | Write Off Amount {no_copy=1; print_hide=1; read_only_depends_on=eval: doc.write_off_outstanding_amount_automatically} |
| base_write_off_amount | DECIMAL(18,6) | Write Off Amount (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| write_off_outstanding_amount_automatically | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_pos; print_hide=1} |
| write_off_account | VARCHAR(140) | FK → account {print_hide=1} |
| write_off_cost_center | VARCHAR(140) | FK → cost_center {print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions Details {oldfieldname=terms; oldfieldtype=Text Editor} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| language | VARCHAR(140) | Print Language {print_hide=1; read_only=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| inter_company_invoice_reference | VARCHAR(140) | FK → purchase_invoice {read_only=1; search_index=1} |
| customer_group | VARCHAR(140) | FK → customer_group {print_hide=1} |
| is_discounted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| status | VARCHAR(140) | one of: , Draft, Return, Credit Note Issued, Consolidated, Submitted, Paid, Partly Paid, Unpaid, Partly Paid and Discounted, Unpaid and Discounted, Overdue and Discounted, Overdue, Cancelled; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1} |
| debit_to | VARCHAR(140) NOT NULL | FK → account {oldfieldname=debit_to; oldfieldtype=Link; print_hide=1; search_index=1} |
| party_account_currency | VARCHAR(140) | FK → currency {no_copy=1; print_hide=1; read_only=1} |
| is_opening | VARCHAR(140) | one of: No, Yes; default No {oldfieldname=is_opening; oldfieldtype=Select; print_hide=1} |
| remarks | TEXT | Remarks {no_copy=1; oldfieldname=remarks; oldfieldtype=Text; print_hide=1} |
| sales_partner | VARCHAR(140) | FK → sales_partner {oldfieldname=sales_partner; oldfieldtype=Link; print_hide=1} |
| commission_rate | DECIMAL(18,6) | Commission Rate (%) {depends_on=eval:doc.sales_partner; no_copy=1; oldfieldname=commission_rate; oldfieldtype=Currency; print_hide=1} |
| total_commission | DECIMAL(18,6) | Total Commission {depends_on=eval:doc.sales_partner; no_copy=1; oldfieldname=total_commission; oldfieldtype=Currency; print_hide=1} |
| sales_team | Table | Child rows → `sales_team` {allow_on_submit=1; oldfieldname=sales_team; oldfieldtype=Table; print_hide=1} |
| from_date | DATE | From Date {allow_on_submit=1; no_copy=1; print_hide=1} |
| to_date | DATE | To Date {allow_on_submit=1; no_copy=1; print_hide=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| against_income_account | TEXT | Against Income Account {no_copy=1; oldfieldname=against_income_account; oldfieldtype=Small Text; print_hide=1; report_hide=1} |
| consolidated_invoice | VARCHAR(140) | FK → sales_invoice {allow_on_submit=1; no_copy=1; read_only=1} |
| coupon_code | VARCHAR(140) | FK → coupon_code {depends_on=coupon_code; print_hide=1} |
| amount_eligible_for_commission | DECIMAL(18,6) | Amount Eligible for Commission {depends_on=eval:doc.sales_partner; no_copy=1; read_only=1} |
| update_billed_amount_in_delivery_note | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.is_return && doc.return_against} |
| utm_medium | VARCHAR(140) | FK → utm_medium {print_hide=1} |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {oldfieldname=campaign; oldfieldtype=Link; print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {oldfieldname=source; oldfieldtype=Select; print_hide=1} |
| company_contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1; print_hide=1} |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| change_adjustment | DECIMAL(18,6) | Change kept by the store (positive) or extra change given (negative). Change Amount is reduced by this amount. {depends_on=is_pos; no_copy=1; print_hide=1} |
| base_change_adjustment | DECIMAL(18,6) | Base Change Adjustment (Company Currency) {depends_on=is_pos; no_copy=1; print_hide=1; read_only=1} |
| change_adjustment_account | VARCHAR(140) | FK → account {depends_on=eval:doc.is_pos && doc.change_adjustment; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (59) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_section | Section Break | fa fa-user |
| column_break1 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| customer_po_details | Section Break | Customer PO Details |
| column_break_23 | Column Break |  |
| address_and_contact | Section Break | Address and Contact |
| col_break4 | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break2 | Column Break |  |
| sec_warehouse | Section Break | Warehouse |
| items_section | Section Break | Items |
| pricing_rule_details | Section Break | Pricing Rules |
| packing_list | Section Break | Packing List |
| product_bundle_help | HTML | Product Bundle Help |
| time_sheet_list | Section Break | Time Sheet List |
| section_break_30 | Section Break |  |
| column_break_32 | Column Break |  |
| taxes_section | Section Break | fa fa-money |
| column_break_38 | Column Break |  |
| section_break_40 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| section_break_43 | Section Break |  |
| column_break_47 | Column Break |  |
| loyalty_points_redemption | Section Break | Loyalty Points Redemption |
| column_break_77 | Column Break |  |
| section_break_49 | Section Break | Additional Discount |
| column_break_51 | Column Break |  |
| totals | Section Break | fa fa-money |
| column_break5 | Column Break |  |
| advances_section | Section Break | Advance Payments |
| get_advances | Button | Get Advances Received |
| payment_schedule_section | Section Break | Payment Terms |
| payments_section | Section Break | Payments |
| section_break_84 | Section Break |  |
| column_break_86 | Column Break |  |
| section_break_88 | Section Break | Changes |
| column_break_90 | Column Break |  |
| column_break4 | Section Break | Write Off |
| column_break_74 | Column Break |  |
| terms_section_break | Section Break | Terms and Conditions |
| edit_printing_settings | Section Break | Printing Settings |
| column_break_84 | Column Break |  |
| more_information | Section Break | More Information |
| col_break23 | Column Break |  |
| more_info | Section Break | Accounting Details |
| column_break8 | Column Break |  |
| sales_team_section_break | Section Break | Commission |
| column_break10 | Column Break |  |
| section_break2 | Section Break | Sales Team |
| subscription_section | Section Break | Subscription |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| payments_tab | Tab Break | Payments |
| contact_and_address_tab | Tab Break | Address & Contact |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| utm_analytics_section | Section Break | UTM Analytics |
| column_break_bhao | Column Break |  |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_invoice_name (name)
- INDEX ix_pos_invoice_customer (name, customer)
- INDEX ix_pos_invoice_customer_search (customer)
- INDEX ix_pos_invoice_pos_profile (name, pos_profile)
- INDEX ix_pos_invoice_company (name, company)
- INDEX ix_pos_invoice_posting_date_search (posting_date)
- INDEX ix_pos_invoice_amended_from (name, amended_from)
- INDEX ix_pos_invoice_return_against (name, return_against)
- INDEX ix_pos_invoice_return_against_search (return_against)
- INDEX ix_pos_invoice_project (name, project)
- INDEX ix_pos_invoice_cost_center (name, cost_center)
- INDEX ix_pos_invoice_customer_address (name, customer_address)
- INDEX ix_pos_invoice_contact_person (name, contact_person)
- INDEX ix_pos_invoice_territory (name, territory)
- INDEX ix_pos_invoice_shipping_address_name (name, shipping_address_name)
- INDEX ix_pos_invoice_company_address (name, company_address)
- INDEX ix_pos_invoice_currency (name, currency)
- INDEX ix_pos_invoice_selling_price_list (name, selling_price_list)
- INDEX ix_pos_invoice_price_list_currency (name, price_list_currency)
- INDEX ix_pos_invoice_set_warehouse (name, set_warehouse)
- INDEX ix_pos_invoice_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_pos_invoice_shipping_rule (name, shipping_rule)
- INDEX ix_pos_invoice_tax_category (name, tax_category)
- INDEX ix_pos_invoice_loyalty_program (name, loyalty_program)
- INDEX ix_pos_invoice_loyalty_redemption_account (name, loyalty_redemption_account)
- INDEX ix_pos_invoice_loyalty_redemption_cost_center (name, loyalty_redemption_cost_center)
- INDEX ix_pos_invoice_payment_terms_template (name, payment_terms_template)
- INDEX ix_pos_invoice_cash_bank_account (name, cash_bank_account)
- INDEX ix_pos_invoice_account_for_change_amount (name, account_for_change_amount)
- INDEX ix_pos_invoice_write_off_account (name, write_off_account)
- INDEX ix_pos_invoice_write_off_cost_center (name, write_off_cost_center)
- INDEX ix_pos_invoice_tc_name (name, tc_name)
- INDEX ix_pos_invoice_letter_head (name, letter_head)
- INDEX ix_pos_invoice_select_print_heading (name, select_print_heading)
- INDEX ix_pos_invoice_inter_company_invoice_reference (name, inter_company_invoice_reference)
- INDEX ix_pos_invoice_inter_company_invoice_reference_search (inter_company_invoice_reference)
- INDEX ix_pos_invoice_customer_group (name, customer_group)
- INDEX ix_pos_invoice_debit_to (name, debit_to)
- INDEX ix_pos_invoice_debit_to_search (debit_to)
- INDEX ix_pos_invoice_party_account_currency (name, party_account_currency)
- INDEX ix_pos_invoice_sales_partner (name, sales_partner)
- INDEX ix_pos_invoice_auto_repeat (name, auto_repeat)
- INDEX ix_pos_invoice_consolidated_invoice (name, consolidated_invoice)
- INDEX ix_pos_invoice_coupon_code (name, coupon_code)
- INDEX ix_pos_invoice_utm_medium (name, utm_medium)
- INDEX ix_pos_invoice_utm_campaign (name, utm_campaign)
- INDEX ix_pos_invoice_utm_source (name, utm_source)
- INDEX ix_pos_invoice_company_contact_person (name, company_contact_person)
- INDEX ix_pos_invoice_change_adjustment_account (name, change_adjustment_account)

---

2.62 pos_invoice_merge_log

Description: POS Invoice Merge Log — Shows which POS invoices were merged into a sales invoice.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_invoice_merge_log\pos_invoice_merge_log.py` (+ test file)
- class members (22): validate [ported], validate_change_adjustment_account [method (not ported)], validate_duplicate_pos_invoices [method (not ported)], validate_customer [method (not ported)], validate_customer_group [method (not ported)], validate_pos_invoice_status [method (not ported)], on_submit [pending], on_cancel [pending], process_merging_into_sales_invoice [method (not ported)], process_merging_into_credit_notes [method (not ported)], distinguish_return_pos_invoices [method (not ported)], merge_pos_invoice_into [method (not ported)], get_new_sales_invoice [method (not ported)], update_pos_invoices [method (not ported)], serial_and_batch_bundle_reference_for_pos_invoice [method (not ported)], delink_serial_and_batch_bundle [method (not ported)], get_serial_and_batch_bundles [method (not ported)], get_consolidated_credit_notes [method (not ported)], cancel_linked_invoices [method (not ported)], is_made_by_this_log [method (not ported)], merge_and_close [method (not ported)], merge_cancel_and_close [method (not ported)]
- module functions (18): get_change_adjustment_accounts, set_summed_amounts, get_reversed_rows, get_all_unconsolidated_invoices, get_pos_invoice_values, get_invoice_customer_map, split_invoices_by_accounting_dimension, consolidate_pos_invoices, unconsolidate_pos_invoices, split_invoices, create_merge_logs, cancel_merge_logs, set_closing_entry_status_after_failure, enqueue_job, is_merge_job_running, get_merge_job_id, check_scheduler_status, get_error_message

Doc meta: `actions`=[] · `description`=Shows which POS invoices were merged into a sales invoice. · `editable_grid`=1 · `icon`=merge · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE NOT NULL | Posting Date |
| customer | VARCHAR(140) NOT NULL | FK → customer |
| pos_invoices | Table | Child rows → `pos_invoice_reference` |
| amended_from | VARCHAR(140) | FK → pos_invoice_merge_log {no_copy=1; print_hide=1; read_only=1} |
| consolidated_invoice | VARCHAR(140) | FK → sales_invoice {allow_on_submit=1; read_only=1} |
| consolidated_credit_note | VARCHAR(140) | FK → sales_invoice {allow_on_submit=1; read_only=1} |
| pos_closing_entry | VARCHAR(140) | FK → pos_closing_entry |
| merge_invoices_based_on | VARCHAR(140) NOT NULL | one of: Customer, Customer Group |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=eval:doc.merge_invoices_based_on == 'Customer Group'; mandatory_depends_on=eval:doc.merge_invoices_based_on == 'Customer Group'} |
| posting_time | TIME NOT NULL | Posting Time {no_copy=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; print_hide=1; remember_last_selected_value=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break |  |
| references_section | Section Break | References |
| column_break_7 | Column Break |  |
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_invoice_merge_log_name (name)
- INDEX ix_pos_invoice_merge_log_customer (name, customer)
- INDEX ix_pos_invoice_merge_log_amended_from (name, amended_from)
- INDEX ix_pos_invoice_merge_log_consolidated_invoice (name, consolidated_invoice)
- INDEX ix_pos_invoice_merge_log_consolidated_credit_note (name, consolidated_credit_note)
- INDEX ix_pos_invoice_merge_log_pos_closing_entry (name, pos_closing_entry)
- INDEX ix_pos_invoice_merge_log_customer_group (name, customer_group)
- INDEX ix_pos_invoice_merge_log_company (name, company)

---

2.63 pos_opening_entry

Description: POS Opening Entry — Opens a POS shift with the cash in the drawer.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: POS-OPE-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_opening_entry\pos_opening_entry.py` (+ test file)
- class members (11): validate [ported], validate_pos_profile_and_cashier [method (not ported)], validate_cashier_of_pos_profile [method (not ported)], check_open_pos_exists [method (not ported)], check_user_already_assigned [method (not ported)], validate_balance_details [method (not ported)], validate_payment_method_account [method (not ported)], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], check_poe_is_cancellable [method (not ported)]

Doc meta: `actions`=[] · `autoname`=POS-OPE-.YYYY.-.##### · `description`=Opens a POS shift with the cash in the drawer. · `editable_grid`=1 · `icon`=folder-open · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| period_start_date | DATETIME(6) NOT NULL | Period Start Date |
| period_end_date | DATE | Period End Date {read_only=1} |
| posting_date | DATE NOT NULL | default Today |
| company | VARCHAR(140) NOT NULL | FK → company |
| pos_profile | VARCHAR(140) NOT NULL | FK → pos_profile |
| user | VARCHAR(140) NOT NULL | FK → user |
| amended_from | VARCHAR(140) | FK → pos_opening_entry {no_copy=1; print_hide=1; read_only=1} |
| set_posting_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| status | VARCHAR(140) | one of: Draft, Open, Closed, Cancelled; default Draft {allow_on_submit=1; read_only=1} |
| pos_closing_entry | VARCHAR(140) | POS Closing Entry {allow_on_submit=1; read_only=1} |
| balance_details | Table | Child rows → `pos_opening_entry_detail` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_7 | Column Break |  |
| section_break_9 | Section Break |  |
| opening_balance_details_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_opening_entry_name (name)
- INDEX ix_pos_opening_entry_company (name, company)
- INDEX ix_pos_opening_entry_pos_profile (name, pos_profile)
- INDEX ix_pos_opening_entry_user (name, user)
- INDEX ix_pos_opening_entry_amended_from (name, amended_from)

---

2.64 pos_profile

Description: POS Profile — Settings for a point of sale, like its warehouse, price list and payment methods.. Served by the `accounts` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_profile\pos_profile.py` (+ test file)
- class members (11): validate [ported], validate_accounting_dimensions [method (not ported)], validate_disabled [method (not ported)], validate_default_profile [method (not ported)], validate_all_link_fields [method (not ported)], validate_write_off_settings [method (not ported)], validate_duplicate_groups [method (not ported)], validate_payment_methods [method (not ported)], on_update [pending], on_trash [pending], set_defaults [method (not ported)]
- module functions (4): get_item_groups, get_permitted_nodes, get_child_nodes, pos_profile_query

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `description`=Settings for a point of sale, like its warehouse, price list and payment methods. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/pos-profile · `grid_page_length`=50 · `icon`=monitor · `index_web_pages_for_search`=1 · `links`=[{"group":"Invoices","link_doctype":"Sales Invoice","link_fieldname":"pos_profile"},{"group":"Invoices","link_doctype":"POS Invoice","link_fieldname":"pos_profile"},{"group":"Opening & Closing","link_doctype":"POS Opening Entry","link_fieldname":"pos_profile"},{"group":"Opening & Closing","link_doctype":"POS Closing Entry","link_fieldname":"pos_profile"}] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  | 1 | 1 | 1 | 1 |  |  |  |
| Sales Manager |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| customer | VARCHAR(140) | FK → customer {oldfieldname=customer_account; oldfieldtype=Link} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1} |
| company_address | VARCHAR(140) | FK → address |
| applicable_for_users | Table | Child rows → `pos_profile_user` |
| payments | Table | Child rows → `pos_payment_method` |
| item_groups | Table | Child rows → `pos_item_group` |
| customer_groups | Table | Child rows → `pos_customer_group` |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; oldfieldname=select_print_heading; oldfieldtype=Select} |
| selling_price_list | VARCHAR(140) | FK → price_list {oldfieldname=price_list_name; oldfieldtype=Select} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select} |
| write_off_account | VARCHAR(140) NOT NULL | FK → account |
| write_off_cost_center | VARCHAR(140) NOT NULL | FK → cost_center |
| account_for_change_amount | VARCHAR(140) | FK → account |
| income_account | VARCHAR(140) | FK → account {oldfieldname=income_account; oldfieldtype=Link} |
| expense_account | VARCHAR(140) | FK → account {print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center {oldfieldname=cost_center; oldfieldtype=Link} |
| taxes_and_charges | VARCHAR(140) | FK → sales_taxes_and_charges_template {oldfieldname=charge; oldfieldtype=Link} |
| apply_discount_on | VARCHAR(140) | one of: Grand Total, Net Total; default Grand Total |
| tax_category | VARCHAR(140) | FK → tax_category |
| print_format | VARCHAR(140) | FK → print_format |
| receipt_email_template | VARCHAR(140) | FK → email_template; Subject and message for receipts emailed from the POS. The template gets the invoice as doc. A message typed by the cashier replaces the template message. Leave empty to send the default email. |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {depends_on=update_stock; oldfieldname=warehouse; oldfieldtype=Link} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| update_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {read_only=1} |
| hide_unavailable_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| hide_images | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| auto_add_item_to_cart | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_rate_change | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_discount_change | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| validate_stock_on_save | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| write_off_limit | DECIMAL(18,6) NOT NULL | Auto write off precision loss while consolidation; default 1 |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the consolidated invoices will have rounded total disabled; default 0 |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {print_hide=1} |
| utm_medium | VARCHAR(140) | FK → utm_campaign {print_hide=1} |
| print_receipt_on_order_complete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| project | VARCHAR(140) | FK → project {oldfieldname=cost_center; oldfieldtype=Link} |
| set_grand_total_to_default_mop | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| action_on_new_invoice | VARCHAR(140) | one of: Always Ask, Save Changes and Load New Invoice, Discard Changes and Load New Invoice; default Always Ask |
| allow_partial_payment | TINYINT(1) NOT NULL DEFAULT 0 | Applicable only on Transactions made using POS; default 0 |
| allow_warehouse_change | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| change_adjustment_account | VARCHAR(140) | FK → account; Change kept by the store, or extra change given, is posted to this account |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (35) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| country | Read Only | Country |
| column_break_9 | Column Break |  |
| section_break_15 | Section Break | Applicable for Users |
| section_break_11 | Section Break | Payment Methods |
| section_break_14 | Section Break |  |
| column_break_16 | Column Break |  |
| section_break_16 | Section Break | Print Settings |
| column_break0 | Column Break |  |
| section_break_19 | Section Break | Miscellaneous |
| column_break_23 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_23 | Section Break | Filters |
| column_break_25 | Column Break |  |
| column_break_tvls | Column Break |  |
| column_break_xygw | Column Break |  |
| accounting_tab | Tab Break | Accounting |
| more_info_tab | Tab Break | More Info |
| pos_configurations_tab | Tab Break | POS Configurations |
| price_list_and_currency_section | Section Break | Price List & Currency |
| column_break_bptt | Column Break |  |
| write_off_section | Section Break | Write Off |
| column_break_ukpz | Column Break |  |
| column_break_pkca | Column Break |  |
| income_and_expense_account | Section Break | Income and Expense |
| column_break_byzk | Column Break |  |
| taxes_section | Section Break | Taxes |
| column_break_cjpp | Column Break |  |
| pos_item_selector_section | Section Break | POS Item Selector |
| column_break_rpny | Column Break |  |
| column_break_stcl | Column Break |  |
| pos_item_details_section | Section Break | POS Item Details |
| column_break_hwfg | Column Break |  |
| column_break_egpi | Column Break |  |
| utm_analytics_section | Section Break | Campaign |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_profile_name (name)
- INDEX ix_pos_profile_customer (name, customer)
- INDEX ix_pos_profile_company (name, company)
- INDEX ix_pos_profile_company_address (name, company_address)
- INDEX ix_pos_profile_letter_head (name, letter_head)
- INDEX ix_pos_profile_tc_name (name, tc_name)
- INDEX ix_pos_profile_select_print_heading (name, select_print_heading)
- INDEX ix_pos_profile_selling_price_list (name, selling_price_list)
- INDEX ix_pos_profile_currency (name, currency)
- INDEX ix_pos_profile_write_off_account (name, write_off_account)
- INDEX ix_pos_profile_write_off_cost_center (name, write_off_cost_center)
- INDEX ix_pos_profile_account_for_change_amount (name, account_for_change_amount)
- INDEX ix_pos_profile_income_account (name, income_account)
- INDEX ix_pos_profile_expense_account (name, expense_account)
- INDEX ix_pos_profile_cost_center (name, cost_center)
- INDEX ix_pos_profile_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_pos_profile_tax_category (name, tax_category)
- INDEX ix_pos_profile_print_format (name, print_format)
- INDEX ix_pos_profile_receipt_email_template (name, receipt_email_template)
- INDEX ix_pos_profile_warehouse (name, warehouse)
- INDEX ix_pos_profile_utm_campaign (name, utm_campaign)
- INDEX ix_pos_profile_utm_source (name, utm_source)
- INDEX ix_pos_profile_utm_medium (name, utm_medium)
- INDEX ix_pos_profile_project (name, project)
- INDEX ix_pos_profile_change_adjustment_account (name, change_adjustment_account)

---

2.65 pos_settings

Description: POS Settings — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_settings\pos_settings.py` (+ test file)
- class members (7): validate [ported], validate_invoice_type [method (not ported)], validate_unconsolidated_pos_invoices [method (not ported)], validate_duplicate_invoice_fields [method (not ported)], validate_invoice_fields [method (not ported)], validate_duplicate_pos_search_fields [method (not ported)], validate_pos_search_fields [method (not ported)]
- whitelisted server methods (1): get_pos_search_field_options
- module functions (3): is_valid_invoice_field, get_searchable_item_fields, get_search_field_option

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | email | print | read | share | write |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  | 1 |  |  |
| Sales User |  |  | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| invoice_fields | Table | Child rows → `pos_field` |
| pos_search_fields | Table | Child rows → `pos_search_fields` |
| invoice_type | VARCHAR(140) | one of: Sales Invoice, POS Invoice; The system will create a Sales Invoice or a POS Invoice from the POS interface based on this setting. For high-volume transactions, it is recommended to use POS Invoice.; default Sales Invoice |
| post_change_gl_entries | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, ledger entries will be posted for change amount in POS transactions; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_gyos | Section Break |  |
| column_break_vwwt | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_settings_name (name)

---

2.66 pricing_rule

Description: Pricing Rule — Changes a price or gives a discount when its conditions are met.. Served by the `accounts` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pricing_rule\pricing_rule.py` (+ test file)
- class members (15): validate [ported], validate_duplicate_apply_on [method (not ported)], validate_template_with_variant [method (not ported)], validate_mandatory [method (not ported)], validate_applicable_for_selling_or_buying [method (not ported)], validate_min_max_qty [method (not ported)], validate_min_max_amt [method (not ported)], validate_recursion [method (not ported)], cleanup_fields_value [method (not ported)], validate_rate_or_discount [method (not ported)], validate_max_discount [method (not ported)], validate_price_list_with_currency [method (not ported)], validate_dates [method (not ported)], validate_condition [method (not ported)], validate_mixed_with_recursion [method (not ported)]
- whitelisted server methods (3): apply_pricing_rule, remove_pricing_rule_for_item, remove_pricing_rules
- module functions (19): update_pricing_rule_uom, get_pricing_rule_for_item, select_pricing_rules, is_row_unchanged_since_save, notify_removed_pricing_rules, update_args_for_pricing_rule, get_pricing_rule_details, apply_price_discount_rule, get_rate_with_rule_margin, get_rate_by_pricing_rule, apply_pricing_rule_margin, reset_pricing_rule_details, validate_pricing_context, validate_pricing_parties, validate_pricing_price_lists, fits_price_list_side, is_return_against_price_list, set_transaction_type, get_item_uoms

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=Changes a price or gives a discount when its conditions are met. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/pricing-rule · `icon`=badge-percent · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title

Permissions (5 rows):

| Role | create | delete | export | import | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 |  |  | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 |  |  | 1 | 1 | 1 | 1 |
| Website Manager | 1 | 1 |  |  | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {no_copy=1} |
| disable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| apply_on | VARCHAR(140) NOT NULL | one of: Item Code, Item Group, Brand, Transaction; default Item Code {in_standard_filter=1} |
| price_or_product_discount | VARCHAR(140) NOT NULL | one of: Price, Product |
| warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.apply_on != 'Transaction'; search_index=1} |
| items | Table | Child rows → `pricing_rule_item_code` {depends_on=eval:doc.apply_on == 'Item Code'} |
| item_groups | Table | Child rows → `pricing_rule_item_group` {depends_on=eval:doc.apply_on == 'Item Group'} |
| brands | Table | Child rows → `pricing_rule_brand` {depends_on=eval:doc.apply_on == 'Brand'} |
| mixed_conditions | TINYINT(1) NOT NULL DEFAULT 0 | Conditions will be applied on all the selected items combined. ; default 0 {depends_on=eval:doc.apply_on != 'Transaction'} |
| is_cumulative | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.apply_on != 'Transaction'} |
| coupon_code_based | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| apply_rule_on_other | VARCHAR(140) | one of: , Item Code, Item Group, Brand |
| other_item_code | VARCHAR(140) | FK → item {depends_on=eval:doc.apply_rule_on_other == 'Item Code'} |
| other_item_group | VARCHAR(140) | FK → item_group {depends_on=eval:doc.apply_rule_on_other == 'Item Group'} |
| other_brand | VARCHAR(140) | FK → brand {depends_on=eval:doc.apply_rule_on_other == 'Brand'} |
| selling | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| buying | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| applicable_for | VARCHAR(140) | one of: , Customer, Customer Group, Territory, Sales Partner, Campaign, Supplier, Supplier Group {depends_on=eval: doc.buying \|\| doc.selling} |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.applicable_for=="Customer"} |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=eval:doc.applicable_for=="Customer Group"} |
| territory | VARCHAR(140) | FK → territory {depends_on=eval:doc.applicable_for=="Territory"} |
| sales_partner | VARCHAR(140) | FK → sales_partner {depends_on=eval:doc.applicable_for=="Sales Partner"} |
| campaign | VARCHAR(140) | FK → utm_campaign {depends_on=eval:doc.applicable_for=="Campaign"} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.applicable_for=="Supplier"} |
| supplier_group | VARCHAR(140) | FK → supplier_group {depends_on=eval:doc.applicable_for=="Supplier Group"} |
| min_qty | DECIMAL(18,6) | Min Qty (As Per Stock UOM) |
| max_qty | DECIMAL(18,6) | Max Qty (As Per Stock UOM) |
| min_amt | DECIMAL(18,6) | default 0 |
| max_amt | DECIMAL(18,6) | default 0 |
| valid_from | DATE | default Today |
| valid_upto | DATE | Valid Up To |
| company | VARCHAR(140) | FK → company {remember_last_selected_value=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {print_hide=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount; default Percentage |
| margin_rate_or_amount | DECIMAL(18,6) | default 0 {depends_on=eval:doc.margin_type} |
| rate_or_discount | VARCHAR(140) | one of: , Rate, Discount Percentage, Discount Amount; default Discount Percentage |
| apply_discount_on | VARCHAR(140) | one of: Grand Total, Net Total; default Grand Total {depends_on=eval:doc.apply_on == 'Transaction' && doc.rate_or_discount != 'Rate'} |
| rate | DECIMAL(18,6) | default 0 {depends_on=eval:doc.rate_or_discount=="Rate"} |
| discount_amount | DECIMAL(18,6) | default 0 {depends_on=eval:doc.rate_or_discount=="Discount Amount"} |
| discount_percentage | DECIMAL(18,6) | Discount Percentage {depends_on=eval:doc.rate_or_discount=="Discount Percentage"} |
| for_price_list | VARCHAR(140) | FK → price_list {depends_on=eval:doc.rate_or_discount!="Rate"} |
| same_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.mixed_conditions && doc.apply_on != 'Transaction'} |
| free_item | VARCHAR(140) | FK → item {depends_on=eval:(!doc.same_item \|\| doc.apply_on == 'Transaction') \|\| doc.mixed_conditions} |
| free_qty | DECIMAL(18,6) | default 0 |
| free_item_uom | VARCHAR(140) | FK → uom |
| free_item_rate | DECIMAL(18,6) | If rate is zero then item will be treated as "Free Item" |
| threshold_percentage | DECIMAL(18,6) | System will notify to increase or decrease quantity or amount  |
| priority | VARCHAR(140) | one of: , 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20; Higher the number, higher the priority {depends_on=has_priority} |
| apply_multiple_pricing_rules | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| apply_discount_on_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(['Discount Percentage'], doc.rate_or_discount) && doc.apply_multiple_pricing_rules} |
| validate_applied_rule | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, then system will only validate the pricing rule and not apply automatically. User has to manually set the discount percentage / margin / free items to validate the pricing rule; default 0 {depends_on=eval:doc.price_or_product_discount == 'Price'} |
| rule_description | TEXT | Rule Description {depends_on=validate_applied_rule} |
| promotional_scheme_id | VARCHAR(140) | Promotional Scheme Id {no_copy=1; print_hide=1; read_only=1} |
| promotional_scheme | VARCHAR(140) | FK → promotional_scheme {no_copy=1; print_hide=1; read_only=1} |
| condition | TEXT | Simple Python Expression, Example: territory != 'All Territories' |
| is_recursive | TINYINT(1) NOT NULL DEFAULT 0 | Discounts to be applied in sequential ranges like buy 1 get 1, buy 2 get 2, buy 3 get 3 and so on; default 0 |
| naming_series | VARCHAR(140) | one of: PRLE-.####; default PRLE-.#### |
| round_free_qty | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| recurse_for | DECIMAL(18,6) | Give free item for every N quantity {depends_on=is_recursive; mandatory_depends_on=is_recursive} |
| apply_recursion_over | DECIMAL(18,6) | Qty for which recursion isn't applicable.; default 0 {depends_on=is_recursive} |
| has_priority | TINYINT(1) NOT NULL DEFAULT 0 | Enable this checkbox even if you want to set the zero priority; default 0 |
| dont_enforce_free_item_qty | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.price_or_product_discount == 'Product'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (26) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| applicability_section | Section Break |  |
| column_break_7 | Column Break |  |
| section_break_18 | Section Break | Discount on Other Item |
| column_break_17 | Column Break |  |
| section_break_7 | Section Break | Party Information |
| column_break_11 | Column Break |  |
| section_break_19 | Section Break | Quantity and Amount |
| column_break_21 | Column Break |  |
| section_break_23 | Section Break | Period Settings |
| col_break1 | Column Break |  |
| margin | Section Break | Margin |
| column_break_33 | Column Break |  |
| price_discount_scheme_section | Section Break | Price Discount Scheme |
| col_break2 | Column Break |  |
| product_discount_scheme_section | Section Break | Product Discount Scheme |
| section_break_13 | Tab Break | Advanced Settings |
| column_break_66 | Column Break |  |
| help_section | Tab Break | Help Article |
| pricing_rule_help | HTML | Pricing Rule Help |
| reference_section | Section Break | Reference |
| column_break_42 | Column Break |  |
| priority_section | Section Break | Priority |
| dynamic_condition_tab | Tab Break | Dynamic Condition |
| validate_pricing_rule_section | Section Break | Validate Pricing Rule |
| column_break_texp | Column Break |  |
| column_break_sayg | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pricing_rule_name (name)
- INDEX ix_pricing_rule_warehouse (name, warehouse)
- INDEX ix_pricing_rule_warehouse_search (warehouse)
- INDEX ix_pricing_rule_other_item_code (name, other_item_code)
- INDEX ix_pricing_rule_other_item_group (name, other_item_group)
- INDEX ix_pricing_rule_other_brand (name, other_brand)
- INDEX ix_pricing_rule_customer (name, customer)
- INDEX ix_pricing_rule_customer_group (name, customer_group)
- INDEX ix_pricing_rule_territory (name, territory)
- INDEX ix_pricing_rule_sales_partner (name, sales_partner)
- INDEX ix_pricing_rule_campaign (name, campaign)
- INDEX ix_pricing_rule_supplier (name, supplier)
- INDEX ix_pricing_rule_supplier_group (name, supplier_group)
- INDEX ix_pricing_rule_company (name, company)
- INDEX ix_pricing_rule_currency (name, currency)
- INDEX ix_pricing_rule_for_price_list (name, for_price_list)
- INDEX ix_pricing_rule_free_item (name, free_item)
- INDEX ix_pricing_rule_free_item_uom (name, free_item_uom)
- INDEX ix_pricing_rule_promotional_scheme (name, promotional_scheme)

---

2.67 process_deferred_accounting

Description: Process Deferred Accounting — Books deferred revenue or expense for a period.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: ACC-PDA-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_deferred_accounting\process_deferred_accounting.py` (+ test file)
- class members (4): validate [ported], validate_account_company [method (not ported)], on_submit [pending], on_cancel [pending]

Doc meta: `actions`=[] · `autoname`=ACC-PDA-.##### · `description`=Books deferred revenue or expense for a period. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/process-deferred-accounting · `editable_grid`=1 · `icon`=list-clock · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| type | VARCHAR(140) NOT NULL | one of: , Income, Expense |
| amended_from | VARCHAR(140) | FK → process_deferred_accounting {no_copy=1; print_hide=1; read_only=1} |
| start_date | DATE NOT NULL | Service Start Date |
| end_date | DATE NOT NULL | Service End Date |
| posting_date | DATE NOT NULL | default Today |
| account | VARCHAR(140) | FK → account {depends_on=eval: doc.type} |
| company | VARCHAR(140) NOT NULL | FK → company |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_deferred_accounting_name (name)
- INDEX ix_process_deferred_accounting_amended_from (name, amended_from)
- INDEX ix_process_deferred_accounting_account (name, account)
- INDEX ix_process_deferred_accounting_company (name, company)

---

2.68 process_payment_reconciliation

Description: Process Payment Reconciliation — Matches payments to invoices in the background.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: format:ACC-PPR-{#####}. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_payment_reconciliation\process_payment_reconciliation.py` (+ test file)
- class members (7): on_discard [method (not ported)], validate [ported], validate_receivable_payable_account [method (not ported)], validate_bank_cash_account [method (not ported)], before_save [pending], on_submit [pending], on_cancel [pending]
- whitelisted server methods (4): get_reconciled_count, pause_job_for_doc, trigger_job_for_doc, is_any_doc_running
- module functions (9): get_pr_instance, is_job_running, trigger_reconciliation_for_queued_docs, reconcile_based_on_filters, get_next_allocation, fetch_and_allocate, reconcile, check_multi_currency, get_party_account_currencies

Doc meta: `actions`=[] · `autoname`=format:ACC-PPR-{#####} · `default_view`=List · `description`=Matches payments to invoices in the background. · `editable_grid`=1 · `icon`=scale · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=company

Permissions (2 rows):

| Role | amend | cancel | create | delete | read | share | submit | write |
|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) | one of: , Queued, Running, Paused, Completed, Partially Reconciled, Failed, Cancelled {allow_on_submit=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| party_type | VARCHAR(140) NOT NULL | FK → doctype |
| party | VARCHAR(140) NOT NULL | FK via party_type |
| receivable_payable_account | VARCHAR(140) NOT NULL | FK → account |
| from_invoice_date | DATE | From Invoice Date |
| to_invoice_date | DATE | To Invoice Date |
| from_payment_date | DATE | From Payment Date |
| to_payment_date | DATE | To Payment Date |
| cost_center | VARCHAR(140) | FK → cost_center |
| bank_cash_account | VARCHAR(140) | FK → account |
| error_log | TEXT | Error Log {depends_on=eval:doc.error_log} |
| amended_from | VARCHAR(140) | FK → process_payment_reconciliation {no_copy=1; print_hide=1; read_only=1} |
| default_advance_account | VARCHAR(140) | FK → account; Only 'Payment Entries' made against this advance account are supported. {depends_on=eval:doc.party; documentation_url=https://docs.erpnext.com/docs/user/manual/en/advance-in-separate-party-account; mandatory_depends_on=doc.party_type} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_io6c | Column Break |  |
| filter_section | Section Break | Filters |
| column_break_kegk | Column Break |  |
| column_break_uj04 | Column Break |  |
| section_break_2n02 | Section Break | Status |
| section_break_a8yx | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_payment_reconciliation_name (name)
- INDEX ix_process_payment_reconciliation_company (name, company)
- INDEX ix_process_payment_reconciliation_party_type (name, party_type)
- INDEX ix_process_payment_reconciliation_receivable_payable_account (name, receivable_payable_account)
- INDEX ix_process_payment_reconciliation_cost_center (name, cost_center)
- INDEX ix_process_payment_reconciliation_bank_cash_account (name, bank_cash_account)
- INDEX ix_process_payment_reconciliation_amended_from (name, amended_from)
- INDEX ix_process_payment_reconciliation_default_advance_account (name, default_advance_account)

---

2.69 process_payment_reconciliation_log

Description: Process Payment Reconciliation Log — Accounts module document. Served by the `accounts` microservice. Naming: format:PPR-LOG-{##}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_payment_reconciliation_log\process_payment_reconciliation_log.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=format:PPR-LOG-{##} · `default_view`=List · `editable_grid`=1 · `icon`=file-clock · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression · `search_fields`=allocated, reconciled, total_allocations, reconciled_entries · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | delete | email | export | print | read | report |
|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| allocations | Table | Child rows → `process_payment_reconciliation_log_allocations` {read_only=1} |
| reconciled | TINYINT(1) NOT NULL DEFAULT 0 | All allocations have been successfully reconciled; default 0 {read_only=1} |
| total_allocations | INT | Total Allocations {read_only=1} |
| allocated | TINYINT(1) NOT NULL DEFAULT 0 | Invoices and Payments have been Fetched and Allocated; default 0 {read_only=1} |
| reconciled_entries | INT | Reconciled Entries {read_only=1} |
| error_log | TEXT | Reconciliation Error Log {depends_on=eval:doc.error_log; read_only=1} |
| process_pr | VARCHAR(140) NOT NULL | FK → process_payment_reconciliation {read_only=1} |
| status | VARCHAR(140) | one of: Running, Paused, Reconciled, Partially Reconciled, Failed, Cancelled {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| tasks_section | Section Break | Tasks |
| allocations_section | Section Break | Allocations |
| column_break_yhin | Column Break |  |
| section_break_4ywv | Section Break |  |
| section_break_fvdw | Section Break | Status |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_payment_reconciliation_log_name (name)
- INDEX ix_process_payment_reconciliation_log_process_pr (name, process_pr)

---

2.70 process_period_closing_voucher

Description: Process Period Closing Voucher — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: format:Process-PCV-{###}. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_period_closing_voucher\process_period_closing_voucher.py` (+ test file)
- class members (10): on_discard [method (not ported)], validate [ported], validate_processing [method (not ported)], validate_parent_pcv [method (not ported)], populate_processing_tables [method (not ported)], get_dates [method (not ported)], generate_pcv_dates [method (not ported)], generate_opening_balances_dates [method (not ported)], on_submit [pending], on_cancel [pending]
- whitelisted server methods (5): start_pcv_processing, pause_pcv_processing, cancel_pcv_processing, resume_pcv_processing, schedule_next_date
- module functions (17): initialize_parallel_threads, update_default_dimensions, get_gle_for_pl_account, get_gle_for_closing_account, make_dict_json_compliant, get_consolidated_gles, get_gl_entries, calculate_balance_sheet_balance, get_p_l_closing_entries, get_bs_closing_entries, get_closing_account_closing_entry, summarize_and_post_ledger_entries, get_closing_entry, get_dimensions, get_dimension_key, build_dimension_wise_balance_dict, process_individual_date

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=format:Process-PCV-{###} · `grid_page_length`=50 · `icon`=lock · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parent_pcv | VARCHAR(140) NOT NULL | FK → period_closing_voucher {search_index=1} |
| status | VARCHAR(140) | one of: Queued, Running, Paused, Completed, Cancelled; default Queued {no_copy=1} |
| amended_from | VARCHAR(140) | FK → process_period_closing_voucher {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| p_l_closing_balance | JSON | P&L Closing Balance {no_copy=1} |
| normal_balances | Table | Child rows → `process_period_closing_voucher_detail` {no_copy=1} |
| z_opening_balances | Table | Child rows → `process_period_closing_voucher_detail` {no_copy=1} |
| bs_closing_balance | JSON | Balance Sheet Closing Balance |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_normal_balances | Tab Break | Normal Balances |
| section_opening_balances | Tab Break | Opening Balances |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_period_closing_voucher_name (name)
- INDEX ix_process_period_closing_voucher_parent_pcv (name, parent_pcv)
- INDEX ix_process_period_closing_voucher_parent_pcv_search (parent_pcv)
- INDEX ix_process_period_closing_voucher_amended_from (name, amended_from)
- INDEX ix_process_period_closing_voucher_amended_from_search (amended_from)

---

2.71 process_statement_of_accounts

Description: Process Statement Of Accounts — Emails customers their statements on a schedule.. Served by the `accounts` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_statement_of_accounts\process_statement_of_accounts.py` (+ test file)
- class members (3): validate [ported], validate_account [method (not ported)], validate_company_for_table [method (not ported)]
- whitelisted server methods (5): fetch_customers, get_customer_emails, download_statements, send_emails, send_auto_email
- module functions (11): get_report_pdf, get_statement_dict, set_ageing, get_common_filters, get_gl_filters, get_ar_filters, get_html, get_customers_based_on_territory_or_customer_group, get_customers_based_on_sales_person, get_recipients_and_cc, get_context

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `description`=Emails customers their statements on a schedule. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/process-statement-of-accounts · `editable_grid`=1 · `icon`=mail · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| frequency | VARCHAR(140) | one of: Daily, Weekly, Biweekly, Monthly, Quarterly |
| company | VARCHAR(140) NOT NULL | FK → company |
| from_date | DATE | From Date {depends_on=eval:(!doc.enable_auto_email && doc.report == 'General Ledger');; mandatory_depends_on=eval:(!doc.enable_auto_email && doc.report == "General Ledger") } |
| to_date | DATE | To Date {depends_on=eval:(!doc.enable_auto_email && doc.report == 'General Ledger');; mandatory_depends_on=eval:(!doc.enable_auto_email && doc.report == "General Ledger") } |
| cost_center | Table MultiSelect | Child rows → `psoa_cost_center` |
| project | Table MultiSelect | Child rows → `psoa_project` {depends_on=eval: (doc.report == 'General Ledger');} |
| customer_collection | VARCHAR(140) | one of: , Customer Group, Territory, Sales Partner, Sales Person |
| collection_name | VARCHAR(140) | FK via customer_collection {depends_on=eval: doc.customer_collection !== ''} |
| account | VARCHAR(140) | FK → account |
| finance_book | VARCHAR(140) | FK → finance_book |
| orientation | VARCHAR(140) | one of: Landscape, Portrait |
| start_date | DATE | default Today |
| currency | VARCHAR(140) | FK → currency {depends_on=eval: (doc.report == 'General Ledger');} |
| include_ageing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| ageing_based_on | VARCHAR(140) | one of: Due Date, Posting Date; default Due Date {depends_on=eval:doc.include_ageing === 1} |
| enable_auto_email | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| primary_mandatory | TINYINT(1) NOT NULL DEFAULT 0 | A customer must have primary contact email.; default 1 |
| cc_to | Table MultiSelect | Child rows → `process_statement_of_accounts_cc` |
| filter_duration | INT | default 1 |
| customers | Table | Child rows → `process_statement_of_accounts_customer` |
| subject | VARCHAR(140) | Subject |
| body | TEXT | Body |
| letter_head | VARCHAR(140) | FK → letter_head |
| terms_and_conditions | VARCHAR(140) | FK → terms_and_conditions |
| include_break | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| show_net_values_in_party_account | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: (doc.report == 'General Ledger');} |
| sender | VARCHAR(140) | FK → email_account |
| report | VARCHAR(140) NOT NULL | one of: General Ledger, Accounts Receivable |
| posting_date | DATE | default Today {depends_on=eval:(doc.report == 'Accounts Receivable');; mandatory_depends_on=eval:(doc.report == 'Accounts Receivable');} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template {depends_on=eval: (doc.report == 'Accounts Receivable');} |
| sales_partner | VARCHAR(140) | FK → sales_partner {depends_on=eval: (doc.report == 'Accounts Receivable');} |
| sales_person | VARCHAR(140) | FK → sales_person {depends_on=eval: (doc.report == 'Accounts Receivable');} |
| territory | VARCHAR(140) | FK → territory {depends_on=eval: (doc.report == 'Accounts Receivable');} |
| based_on_payment_terms | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.report == 'Accounts Receivable');} |
| pdf_name | VARCHAR(140) | PDF Name |
| ignore_exchange_rate_revaluation_journals | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| ignore_cr_dr_notes | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_remarks | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| categorize_by | VARCHAR(140) | one of: , Categorize by Voucher, Categorize by Voucher (Consolidated); default Categorize by Voucher (Consolidated) {depends_on=eval:(doc.report == 'General Ledger');} |
| show_future_payments | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.report == 'Accounts Receivable');} |
| print_format | VARCHAR(140) | FK → print_format |
| show_opening_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.report == 'General Ledger');} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (16) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break | Customers |
| column_break_6 | Column Break |  |
| section_break_11 | Section Break | Report Filters |
| column_break_14 | Column Break |  |
| column_break_17 | Section Break |  |
| section_break_1 | Section Break | Email Settings |
| preferences | Section Break | Print Preferences |
| section_break_14 | Column Break |  |
| section_break_18 | Section Break |  |
| column_break_21 | Column Break |  |
| fetch_customers | Button | Fetch Customers |
| column_break_28 | Column Break |  |
| section_break_30 | Section Break |  |
| section_break_33 | Section Break |  |
| help_text | HTML | Help Text |
| column_break_ocfq | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_statement_of_accounts_name (name)
- INDEX ix_process_statement_of_accounts_company (name, company)
- INDEX ix_process_statement_of_accounts_account (name, account)
- INDEX ix_process_statement_of_accounts_finance_book (name, finance_book)
- INDEX ix_process_statement_of_accounts_currency (name, currency)
- INDEX ix_process_statement_of_accounts_letter_head (name, letter_head)
- INDEX ix_process_statement_of_accounts_terms_and_conditions (name, terms_and_conditions)
- INDEX ix_process_statement_of_accounts_sender (name, sender)
- INDEX ix_process_statement_of_accounts_payment_terms_template (name, payment_terms_template)
- INDEX ix_process_statement_of_accounts_sales_partner (name, sales_partner)
- INDEX ix_process_statement_of_accounts_sales_person (name, sales_person)
- INDEX ix_process_statement_of_accounts_territory (name, territory)
- INDEX ix_process_statement_of_accounts_print_format (name, print_format)

---

2.72 process_subscription

Description: Process Subscription — Accounts module document. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_subscription\process_subscription.py` (+ test file)
- class members (3): on_submit [pending], process_all_subscription [method (not ported)], get_subscriptions [method (not ported)]
- module functions (1): create_subscription_process

Doc meta: `actions`=[] · `allow_rename`=1 · `default_view`=List · `editable_grid`=1 · `icon`=repeat · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amended_from | VARCHAR(140) | FK → process_subscription {no_copy=1; print_hide=1; read_only=1} |
| posting_date | DATE NOT NULL | Posting Date |
| subscription | VARCHAR(140) | FK → subscription |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_subscription_name (name)
- INDEX ix_process_subscription_amended_from (name, amended_from)
- INDEX ix_process_subscription_subscription (name, subscription)

---

2.73 promotional_scheme

Description: Promotional Scheme — A set of discounts and free items, like buy two get one free.. Served by the `accounts` microservice. Naming: Prompt. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\promotional_scheme\promotional_scheme.py` (+ test file)
- class members (10): validate [ported], validate_applicable_for [method (not ported)], validate_overlapping_slabs [method (not ported)], validate_pricing_rules [method (not ported)], get_invalid_pricing_rules [method (not ported)], on_update [pending], remove_pricing_rules_of_deleted_slabs [method (not ported)], validate_mixed_with_recursion [method (not ported)], update_pricing_rules [method (not ported)], on_trash [pending]
- module functions (12): are_slabs_conflicting, are_warehouses_distinct, are_price_lists_distinct, are_ranges_overlapping, raise_for_transaction_exists, get_linked_pricing_rules, get_pricing_rules, _get_pricing_rules, get_pricing_rule_docname, prepare_pricing_rule, set_args, get_args_for_pricing_rule

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `description`=A set of discounts and free items, like buy two get one free. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/promotional-scheme · `editable_grid`=1 · `icon`=megaphone · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| apply_on | VARCHAR(140) NOT NULL | one of: , Item Code, Item Group, Brand, Transaction; default Item Code |
| disable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| items | Table | Child rows → `pricing_rule_item_code` {depends_on=eval:doc.apply_on == 'Item Code'} |
| item_groups | Table | Child rows → `pricing_rule_item_group` {depends_on=eval:doc.apply_on == 'Item Group'} |
| brands | Table | Child rows → `pricing_rule_brand` {depends_on=eval:doc.apply_on == 'Brand'} |
| mixed_conditions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.apply_on != 'Transaction'} |
| is_cumulative | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.apply_on != 'Transaction'} |
| apply_rule_on_other | VARCHAR(140) | one of: , Item Code, Item Group, Brand |
| other_item_code | VARCHAR(140) | FK → item {depends_on=eval:doc.apply_rule_on_other == 'Item Code'} |
| other_item_group | VARCHAR(140) | FK → item_group {depends_on=eval:doc.apply_rule_on_other == 'Item Group'} |
| other_brand | VARCHAR(140) | FK → brand {depends_on=eval:doc.apply_rule_on_other == 'Brand'} |
| selling | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| buying | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| applicable_for | VARCHAR(140) | one of: , Customer, Customer Group, Territory, Sales Partner, Campaign, Supplier, Supplier Group {depends_on=eval: doc.buying \|\| doc.selling} |
| customer | Table MultiSelect | Child rows → `customer_item` {depends_on=eval:doc.applicable_for=='Customer'} |
| customer_group | Table MultiSelect | Child rows → `customer_group_item` {depends_on=eval:doc.applicable_for=="Customer Group"} |
| territory | Table MultiSelect | Child rows → `territory_item` {depends_on=eval:doc.applicable_for=="Territory"} |
| sales_partner | Table MultiSelect | Child rows → `sales_partner_item` {depends_on=eval:doc.applicable_for=="Sales Partner"} |
| campaign | Table MultiSelect | Child rows → `campaign_item` {depends_on=eval:doc.applicable_for=="Campaign"} |
| supplier | Table MultiSelect | Child rows → `supplier_item` {depends_on=eval:doc.applicable_for=='Supplier'} |
| supplier_group | Table MultiSelect | Child rows → `supplier_group_item` {depends_on=eval:doc.applicable_for=="Supplier Group"} |
| valid_from | DATE | default Today |
| valid_upto | DATE | Valid Up To |
| company | VARCHAR(140) NOT NULL | FK → company |
| currency | VARCHAR(140) | FK → currency |
| price_discount_slabs | Table | Child rows → `promotional_scheme_price_discount` {allow_bulk_edit=1} |
| product_discount_slabs | Table | Child rows → `promotional_scheme_product_discount` {allow_bulk_edit=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_1 | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_10 | Section Break | Discount on Other Item |
| column_break_11 | Column Break |  |
| section_break_8 | Section Break | Party Information |
| column_break_12 | Column Break |  |
| period_settings_section | Section Break | Period Settings |
| column_break_26 | Column Break |  |
| section_break_14 | Section Break | Price Discount Slabs |
| section_break_15 | Section Break | Product Discount Slabs |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_promotional_scheme_name (name)
- INDEX ix_promotional_scheme_other_item_code (name, other_item_code)
- INDEX ix_promotional_scheme_other_item_group (name, other_item_group)
- INDEX ix_promotional_scheme_other_brand (name, other_brand)
- INDEX ix_promotional_scheme_company (name, company)
- INDEX ix_promotional_scheme_currency (name, currency)

---

2.74 purchase_invoice

Description: Purchase Invoice — A bill from a supplier for what you bought.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\purchase_invoice\purchase_invoice.py` (+ test file)
- class members (50): __init__ [method (not ported)], onload [pending], before_save [pending], invoice_is_blocked [method (not ported)], validate [ported], reset_receipt_qty [method (not ported)], set_percentage_received [method (not ported)], validate_exchange_rate_with_purchase_receipt [method (not ported)], get_receipts_billed_through_order [method (not ported)], validate_invoice_hold [method (not ported)], validate_closed_purchase_receipts [method (not ported)], validate_release_date [method (not ported)], validate_cash [method (not ported)], create_remarks [method (not ported)], set_missing_values [method (not ported)], validate_credit_to_acc [method (not ported)], validate_with_previous_doc [method (not ported)], validate_warehouse [method (not ported)], validate_item_code [method (not ported)], set_expense_account [method (not ported)], force_set_against_expense_account [method (not ported)], po_required [method (not ported)], pr_required [method (not ported)], validate_write_off_account [method (not ported)], validate_write_off_cost_center [method (not ported)], validate_write_off_amount [method (not ported)], check_prev_docstatus [method (not ported)], get_submitted_names [method (not ported)], update_status_updater_args [method (not ported)], set_purchase_order_billing_by_qty [method (not ported)], validate_purchase_receipt_if_update_stock [method (not ported)], validate_for_repost [method (not ported)], before_submit [method (not ported)], on_submit [pending], on_update_after_submit [pending], refresh_subscription_status [method (not ported)], make_gl_entries [method (not ported)], update_supplier_outstanding [method (not ported)], get_gl_entries [method (not ported)], check_asset_cwip_enabled [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], update_project [method (not ported)], validate_supplier_invoice [method (not ported)], on_recurring [pending], block_invoice [method (not ported)], unblock_invoice [method (not ported)], change_release_date [method (not ported)], validate_block_invoice [method (not ported)], set_status [method (not ported)]
- module functions (3): get_purchase_document_details, get_list_context, make_regional_gl_entries

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=A bill from a supplier for what you bought. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/purchase-invoice · `email_append_to`=1 · `enable_upload_first_workflow`=1 · `grid_page_length`=50 · `icon`=receipt-text · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=posting_date, supplier, bill_no, base_grand_total, outstanding_amount · `sender_field`=sender · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=supplier · `title_field`=supplier_name · `track_changes`=1

Permissions (8 rows):

| Role | amend | cancel | create | email | print | read | report | share | submit | write | delete | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Purchase User |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Auditor |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |  |  |
| Accounts Manager |  |  |  |  |  | 1 |  |  |  | 1 |  | 1 |  |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-PINV-.YYYY.-, ACC-PINV-RET-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {in_standard_filter=1; oldfieldname=supplier; oldfieldtype=Link; print_hide=1; search_index=1} |
| supplier_name | VARCHAR(140) | Supplier Name {bold=1; depends_on=supplier; fetch_from=supplier.supplier_name; in_global_search=1; oldfieldname=supplier_name; oldfieldtype=Data; read_only=1} |
| due_date | DATE | Due Date {in_import_template=1; oldfieldname=due_date; oldfieldtype=Date} |
| is_paid | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| apply_tds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| company | VARCHAR(140) | FK → company {in_standard_filter=1; print_hide=1; remember_last_selected_value=1} |
| cost_center | VARCHAR(140) | FK → cost_center {allow_on_submit=1} |
| posting_date | DATE NOT NULL | default Today {in_standard_filter=1; oldfieldname=posting_date; oldfieldtype=Date; print_hide=1; search_index=1} |
| posting_time | TIME | default Now {no_copy=1; print_hide=1; print_width=100px; width=100px} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; in_import_template=1; print_hide=1} |
| amended_from | VARCHAR(140) | FK → purchase_invoice {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Link; print_hide=1; read_only=1} |
| on_hold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| release_date | DATE | Once set, this invoice will be on hold till the set date {depends_on=eval:doc.on_hold; search_index=1} |
| hold_comment | TEXT | Reason For Putting On Hold {depends_on=eval:doc.on_hold} |
| bill_no | VARCHAR(140) | Supplier Invoice No {in_global_search=1; in_import_template=1; in_standard_filter=1; oldfieldname=bill_no; oldfieldtype=Data; print_hide=1; search_index=1} |
| bill_date | DATE | Supplier Invoice Date {in_import_template=1; no_copy=1; oldfieldname=bill_date; oldfieldtype=Date; print_hide=1} |
| return_against | VARCHAR(140) | FK → purchase_invoice {depends_on=return_against; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| update_billed_amount_in_purchase_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.is_return} |
| update_billed_amount_in_purchase_receipt | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.is_return} |
| supplier_address | VARCHAR(140) | FK → address {print_hide=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| contact_email | TEXT | Contact Email {print_hide=1; read_only=1} |
| shipping_address | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address_display | TEXT | Shipping Address {print_hide=1; read_only=1} |
| currency | VARCHAR(140) | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1; read_only_depends_on=eval:doc.inter_company_invoice_reference} |
| conversion_rate | DECIMAL(18,6) | Exchange Rate {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {print_hide=1} |
| price_list_currency | VARCHAR(140) | FK → currency {print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) | Price List Exchange Rate {precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {depends_on=update_stock; print_hide=1} |
| rejected_warehouse | VARCHAR(140) | FK → warehouse {depends_on=update_stock; ignore_user_permissions=1; no_copy=1; print_hide=1} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| update_stock | TINYINT(1) NOT NULL DEFAULT 0 | If checked, updates inventory; stock and accounting entries are created together. Leave unchecked if a Purchase Receipt is created separately.; default 0 {depends_on=eval:doc.items.every((item) => !item.pr_detail); print_hide=1; show_description_on_click=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| items | Table | Child rows → `purchase_invoice_item` {allow_bulk_edit=1; oldfieldname=entries; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| supplied_items | Table | Child rows → `purchase_receipt_item_supplied` {depends_on=update_stock; no_copy=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) | Net Total (Company Currency) {oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {oldfieldname=net_total_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category {print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {print_hide=1} |
| taxes_and_charges | VARCHAR(140) | FK → purchase_taxes_and_charges_template {oldfieldname=purchase_other_charges; oldfieldtype=Link; print_hide=1} |
| taxes | Table | Child rows → `purchase_taxes_and_charges` {oldfieldname=purchase_tax_details; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added (Company Currency) {oldfieldname=other_charges_added; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted (Company Currency) {oldfieldname=other_charges_deducted; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {oldfieldname=total_tax; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added {oldfieldname=other_charges_added_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted {oldfieldname=other_charges_deducted_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total_import; oldfieldtype=Currency; read_only=1} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words_import; oldfieldtype=Data; print_hide=1; read_only=1} |
| total_advance | DECIMAL(18,6) | Total Advance {no_copy=1; oldfieldname=total_advance; oldfieldtype=Currency; print_hide=1; read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding Amount {no_copy=1; oldfieldname=outstanding_amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=grand_total} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {print_hide=1} |
| cash_bank_account | VARCHAR(140) | FK → account {allow_on_submit=1} |
| clearance_date | DATE | Clearance Date {no_copy=1; print_hide=1; read_only=1} |
| paid_amount | DECIMAL(18,6) | Paid Amount {depends_on=is_paid; no_copy=1; print_hide=1} |
| base_paid_amount | DECIMAL(18,6) | Paid Amount (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| write_off_amount | DECIMAL(18,6) | Write Off Amount {no_copy=1; print_hide=1} |
| base_write_off_amount | DECIMAL(18,6) | Write Off Amount (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| write_off_account | VARCHAR(140) | FK → account {allow_on_submit=1; depends_on=eval:flt(doc.write_off_amount)!=0; print_hide=1} |
| write_off_cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:flt(doc.write_off_amount)!=0; print_hide=1} |
| allocate_advances_automatically | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| advances | Table | Child rows → `purchase_invoice_advance` {no_copy=1; oldfieldname=advance_allocation_details; oldfieldtype=Table; print_hide=1} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template {depends_on=eval:(!doc.is_paid && !doc.is_return)} |
| payment_schedule | Table | Child rows → `payment_schedule` {depends_on=eval:(!doc.is_paid && !doc.is_return); no_copy=1; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {print_hide=1} |
| terms | TEXT | Terms and Conditions |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; print_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| language | VARCHAR(140) | Print Language {print_hide=1; read_only=1} |
| is_internal_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=supplier.is_internal_supplier; ignore_user_permissions=1; read_only=1} |
| credit_to | VARCHAR(140) NOT NULL | FK → account {oldfieldname=credit_to; oldfieldtype=Link; print_hide=1; search_index=1} |
| party_account_currency | VARCHAR(140) | FK → currency {no_copy=1; print_hide=1; read_only=1} |
| is_opening | VARCHAR(140) | one of: No, Yes; default No {allow_on_submit=1; oldfieldname=is_opening; oldfieldtype=Select; print_hide=1} |
| against_expense_account | TEXT | Against Expense Account {no_copy=1; oldfieldname=against_expense_account; oldfieldtype=Small Text; print_hide=1} |
| status | VARCHAR(140) | one of: , Draft, Return, Debit Note Issued, Submitted, Paid, Partly Paid, Unpaid, Overdue, Cancelled, Internal Transfer; default Draft {in_standard_filter=1; no_copy=1; print_hide=1} |
| inter_company_invoice_reference | VARCHAR(140) | FK → sales_invoice {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| remarks | TEXT | Remarks {no_copy=1; oldfieldname=remarks; oldfieldtype=Text; print_hide=1} |
| from_date | DATE | Start date of current invoice's period {allow_on_submit=1; no_copy=1; print_hide=1} |
| to_date | DATE | End date of current invoice's period {allow_on_submit=1; no_copy=1; print_hide=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address {read_only=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1; search_index=1} |
| unrealized_profit_loss_account | VARCHAR(140) | FK → account; Unrealized Profit/Loss account for intra-company transfers {allow_on_submit=1; depends_on=eval:doc.is_internal_supplier} |
| represents_company | VARCHAR(140) | FK → company; Company which internal supplier represents {depends_on=eval:doc.is_internal_supplier; fetch_from=supplier.represents_company; ignore_user_permissions=1; read_only=1} |
| set_from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.update_stock && doc.is_internal_supplier; ignore_user_permissions=1; no_copy=1; print_hide=1; print_width=50px; width=50px} |
| supplier_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.is_subcontracted; ignore_user_permissions=1; no_copy=1; print_hide=1; print_width=50px; width=50px} |
| per_received | DECIMAL(18,6) | Per Received {no_copy=1; print_hide=1; read_only=1} |
| ignore_default_payment_terms_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| subscription | VARCHAR(140) | FK → subscription |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| only_include_allocated_payments | TINYINT(1) NOT NULL DEFAULT 0 | Advance payments allocated against orders will only be fetched; default 0 {depends_on=allocate_advances_automatically} |
| use_company_roundoff_cost_center | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| use_transaction_date_exchange_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| supplier_group | VARCHAR(140) | FK → supplier_group {fetch_from=supplier.supplier_group} |
| update_outstanding_for_self | TINYINT(1) NOT NULL DEFAULT 0 | Debit Note will update it's own outstanding amount, even if 'Return Against' is specified.; default 1 {depends_on=eval: doc.is_return && doc.return_against} |
| sender | VARCHAR(140) | Sender |
| dispatch_address_display | TEXT | Dispatch Address {print_hide=1; read_only=1} |
| dispatch_address | VARCHAR(140) | FK → address {print_hide=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| claimed_landed_cost_amount | DECIMAL(18,6) | Claimed Landed Cost Amount (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1} |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group {print_hide=1} |
| tax_withholding_entries | Table | Child rows → `tax_withholding_entry` {read_only_depends_on=eval: !doc.override_tax_withholding_entries} |
| ignore_tax_withholding_threshold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| override_tax_withholding_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (66) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| tax_id | Read Only | Tax Id |
| column_break1 | Column Break |  |
| sb_14 | Section Break | Hold Invoice |
| cb_17 | Column Break |  |
| supplier_invoice_details | Section Break | Supplier Invoice |
| column_break_15 | Column Break |  |
| section_addresses | Section Break | Supplier Address |
| col_break_address | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break2 | Column Break |  |
| sec_warehouse | Section Break | Items |
| col_break_warehouse | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| pricing_rule_details | Section Break | Pricing Rules |
| raw_materials_supplied | Section Break | Raw Materials Supplied |
| section_break_26 | Section Break |  |
| column_break_28 | Column Break |  |
| taxes_section | Section Break | Taxes and Charges |
| column_break_49 | Column Break |  |
| section_break_51 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| totals | Section Break | fa fa-money |
| column_break_40 | Column Break |  |
| section_break_44 | Section Break | Additional Discount |
| column_break_46 | Column Break |  |
| column_break8 | Column Break |  |
| payments_section | Section Break | Payments |
| col_br_payments | Column Break |  |
| write_off | Section Break | Write Off |
| column_break_61 | Column Break |  |
| advances_section | Section Break | Advance Payments |
| get_advances | Button | Get Advances Paid |
| payment_schedule_section | Section Break | Payment Terms |
| terms_section_break | Section Break | Terms and Conditions |
| printing_settings | Section Break | Print Settings |
| column_break_112 | Column Break |  |
| column_break_63 | Column Break |  |
| subscription_section | Section Break | Subscription |
| column_break_114 | Column Break |  |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| accounting_dimensions_section | Section Break | Accounting Dimensions  |
| dimension_col_break | Column Break |  |
| accounting_details_section | Section Break | Accounting Details |
| column_break_147 | Column Break |  |
| payments_tab | Tab Break | Payments |
| address_and_contact_tab | Tab Break | Address & Contact |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| column_break_6 | Column Break |  |
| column_break_50 | Column Break |  |
| column_break_58 | Column Break |  |
| company_shipping_address_section | Section Break | Shipping Address |
| column_break_126 | Column Break |  |
| company_billing_address_section | Section Break | Company Billing Address |
| column_break_130 | Column Break |  |
| status_section | Section Break | Status |
| column_break_177 | Column Break |  |
| additional_info_section | Section Break | Additional Info |
| section_tax_withholding_entry | Section Break | Tax Withholding Entry |
| column_break_hcca | Column Break |  |
| section_break_ttrv | Section Break |  |
| column_break_peap | Column Break |  |
| base_totals_section | Section Break | Totals (Company Currency) |
| totals_section | Section Break | Totals |
| automation_section | Section Break | Automation |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_invoice_name (name)
- INDEX ix_purchase_invoice_supplier (name, supplier)
- INDEX ix_purchase_invoice_supplier_search (supplier)
- INDEX ix_purchase_invoice_company (name, company)
- INDEX ix_purchase_invoice_cost_center (name, cost_center)
- INDEX ix_purchase_invoice_posting_date_search (posting_date)
- INDEX ix_purchase_invoice_amended_from (name, amended_from)
- INDEX ix_purchase_invoice_release_date_search (release_date)
- INDEX ix_purchase_invoice_bill_no_search (bill_no)
- INDEX ix_purchase_invoice_return_against (name, return_against)
- INDEX ix_purchase_invoice_return_against_search (return_against)
- INDEX ix_purchase_invoice_supplier_address (name, supplier_address)
- INDEX ix_purchase_invoice_contact_person (name, contact_person)
- INDEX ix_purchase_invoice_shipping_address (name, shipping_address)
- INDEX ix_purchase_invoice_currency (name, currency)
- INDEX ix_purchase_invoice_buying_price_list (name, buying_price_list)
- INDEX ix_purchase_invoice_price_list_currency (name, price_list_currency)
- INDEX ix_purchase_invoice_set_warehouse (name, set_warehouse)
- INDEX ix_purchase_invoice_rejected_warehouse (name, rejected_warehouse)
- INDEX ix_purchase_invoice_tax_category (name, tax_category)
- INDEX ix_purchase_invoice_shipping_rule (name, shipping_rule)
- INDEX ix_purchase_invoice_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_purchase_invoice_mode_of_payment (name, mode_of_payment)
- INDEX ix_purchase_invoice_cash_bank_account (name, cash_bank_account)
- INDEX ix_purchase_invoice_write_off_account (name, write_off_account)
- INDEX ix_purchase_invoice_write_off_cost_center (name, write_off_cost_center)
- INDEX ix_purchase_invoice_payment_terms_template (name, payment_terms_template)
- INDEX ix_purchase_invoice_tc_name (name, tc_name)
- INDEX ix_purchase_invoice_letter_head (name, letter_head)
- INDEX ix_purchase_invoice_select_print_heading (name, select_print_heading)
- INDEX ix_purchase_invoice_credit_to (name, credit_to)
- INDEX ix_purchase_invoice_credit_to_search (credit_to)
- INDEX ix_purchase_invoice_party_account_currency (name, party_account_currency)
- INDEX ix_purchase_invoice_inter_company_invoice_reference (name, inter_company_invoice_reference)
- INDEX ix_purchase_invoice_inter_company_invoice_reference_search (inter_company_invoice_reference)
- INDEX ix_purchase_invoice_auto_repeat (name, auto_repeat)
- INDEX ix_purchase_invoice_billing_address (name, billing_address)
- INDEX ix_purchase_invoice_project (name, project)
- INDEX ix_purchase_invoice_project_search (project)
- INDEX ix_purchase_invoice_unrealized_profit_loss_account (name, unrealized_profit_loss_account)
- INDEX ix_purchase_invoice_represents_company (name, represents_company)
- INDEX ix_purchase_invoice_set_from_warehouse (name, set_from_warehouse)
- INDEX ix_purchase_invoice_supplier_warehouse (name, supplier_warehouse)
- INDEX ix_purchase_invoice_subscription (name, subscription)
- INDEX ix_purchase_invoice_incoterm (name, incoterm)
- INDEX ix_purchase_invoice_supplier_group (name, supplier_group)
- INDEX ix_purchase_invoice_dispatch_address (name, dispatch_address)
- INDEX ix_purchase_invoice_tax_withholding_group (name, tax_withholding_group)

---

2.75 purchase_taxes_and_charges_template

Description: Purchase Taxes and Charges Template — The taxes and charges, like shipping or insurance, to add to purchases.. Served by the `accounts` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\purchase_taxes_and_charges_template\purchase_taxes_and_charges_template.py` (+ test file)
- class members (2): validate [ported], autoname [ported]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `description`=The taxes and charges, like shipping or insurance, to add to purchases. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/purchase-taxes-and-charges-template · `icon`=badge-percent · `links`=[] · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (8 rows):

| Role | email | print | read | report | create | delete | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Purchase Manager | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User |  |  | 1 |  |  |  |  |  |  |
| Accounts Manager |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {no_copy=1; oldfieldname=title; oldfieldtype=Data} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| taxes | Table | Child rows → `purchase_taxes_and_charges` {oldfieldname=purchase_tax_details; oldfieldtype=Table} |
| tax_category | VARCHAR(140) | FK → tax_category |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break4 | Column Break |  |
| section_break6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_taxes_and_charges_template_name (name)
- INDEX ix_purchase_taxes_and_charges_template_company (name, company)
- INDEX ix_purchase_taxes_and_charges_template_tax_category (name, tax_category)

---

2.76 repost_accounting_ledger

Description: Repost Accounting Ledger — Rebuilds the ledger entries of transactions that were posted wrongly.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\repost_accounting_ledger\repost_accounting_ledger.py` (+ test file)
- class members (17): __init__ [method (not ported)], validate [ported], validate_repost_preconditions [method (not ported)], validate_for_deferred_accounting [method (not ported)], validate_for_closed_fiscal_year [method (not ported)], validate_vouchers [method (not ported)], validate_no_duplicate_vouchers [method (not ported)], validate_vouchers_are_submitted [method (not ported)], on_discard [method (not ported)], get_existing_ledger_entries [method (not ported)], generate_preview_data [method (not ported)], generate_preview [method (not ported)], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], _raise_error_if_reposting_in_progress [method (not ported)], start_repost [method (not ported)]
- module functions (16): _repost_job_id, _enqueue_repost, _lock_vouchers, repost, _derive_status, _record_repost_failure, _repost_vouchers, _repost_invoices, _repost_purchase_receipt, _repost_pe_je, _repost_allowed_hook_doctypes, get_allowed_types_from_settings, get_child_docs, validate_docs_for_deferred_accounting, validate_docs_for_voucher_types, get_repost_allowed_types

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `default_view`=List · `description`=Rebuilds the ledger entries of transactions that were posted wrongly. · `documentation`=https://docs.frappe.io/erpnext/repost-accounting-ledger · `editable_grid`=1 · `icon`=list-restart · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | select | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company {in_standard_filter=1} |
| amended_from | VARCHAR(140) | FK → repost_accounting_ledger {no_copy=1; print_hide=1; read_only=1} |
| vouchers | Table | Child rows → `repost_accounting_ledger_items` |
| delete_cancelled_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| error_log | TEXT | Error Log {no_copy=1; print_hide=1; read_only=1} |
| status | VARCHAR(140) | one of: , Queued, In Progress, Partially Reposted, Completed, Failed, Cancelled {depends_on=eval:doc.docstatus >= 1;; in_standard_filter=1; no_copy=1; read_only=1} |
| scheduled_job | VARCHAR(140) | FK → rq_job {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_vpup | Column Break |  |
| section_break_metl | Section Break |  |
| error_section | Section Break | Error |
| miscellaneous_section | Section Break | Miscellaneous |
| column_break_hrah | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_repost_accounting_ledger_name (name)
- INDEX ix_repost_accounting_ledger_company (name, company)
- INDEX ix_repost_accounting_ledger_amended_from (name, amended_from)
- INDEX ix_repost_accounting_ledger_scheduled_job (name, scheduled_job)

---

2.77 repost_payment_ledger

Description: Repost Payment Ledger — Rebuilds the payment ledger so outstanding amounts are right again.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\repost_payment_ledger\repost_payment_ledger.py` (+ test file)
- class members (6): __init__ [method (not ported)], before_validate [pending], load_vouchers_based_on_filters [method (not ported)], get_vouchers [method (not ported)], set_status [method (not ported)], on_submit [pending]
- whitelisted server methods (2): start_payment_ledger_repost, execute_repost_payment_ledger
- module functions (1): repost_ple_for_voucher

Doc meta: `actions`=[] · `description`=Rebuilds the payment ledger so outstanding amounts are right again. · `editable_grid`=1 · `icon`=list-restart · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | select | share | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 |  |
| Accounts User |  |  | 1 |  | 1 | 1 | 1 | 1 | 1 |  | 1 |  | 1 |  |
| Accounts Manager |  |  |  |  | 1 | 1 | 1 | 1 | 1 |  | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE NOT NULL | default Today |
| voucher_type | VARCHAR(140) | FK → doctype {depends_on=eval:!doc.add_manually} |
| amended_from | VARCHAR(140) | FK → repost_payment_ledger {no_copy=1; print_hide=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| repost_vouchers | Table | Child rows → `repost_payment_ledger_items` |
| repost_status | VARCHAR(140) | one of: , Queued, Failed, Completed {read_only=1} |
| add_manually | TINYINT(1) NOT NULL DEFAULT 0 | Ignore Voucher Type filter and Select Vouchers Manually; default 0 |
| repost_error_log | TEXT | Repost Error Log {depends_on=eval:doc.repost_error_log} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| selected_vouchers_section | Section Break | Vouchers |
| filters_section | Section Break | Filters |
| column_break_4 | Column Break |  |
| status_section | Section Break | Status |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_repost_payment_ledger_name (name)
- INDEX ix_repost_payment_ledger_voucher_type (name, voucher_type)
- INDEX ix_repost_payment_ledger_amended_from (name, amended_from)
- INDEX ix_repost_payment_ledger_company (name, company)

---

2.78 sales_invoice

Description: Sales Invoice — A bill to a customer for what you sold.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_invoice\sales_invoice.py` (+ test file)
- class members (69): __init__ [method (not ported)], set_indicator [method (not ported)], onload [pending], validate [ported], set_loyalty_amount [method (not ported)], validate_update_stock_for_pick_list_reference [method (not ported)], validate_accounts [method (not ported)], validate_for_repost [method (not ported)], validate_item_cost_centers [method (not ported)], validate_income_account [method (not ported)], before_save [pending], before_submit [method (not ported)], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], update_status_updater_args [method (not ported)], check_credit_limit [method (not ported)], check_overdue_billing_threshold [method (not ported)], set_missing_values [method (not ported)], set_pos_fields [method (not ported)], refresh_subscription_status [method (not ported)], reset_mode_of_payments [method (not ported)], set_account_for_mode_of_payment [method (not ported)], validate_pos [method (not ported)], validate_pos_opening_entry [method (not ported)], clear_unallocated_mode_of_payments [method (not ported)], validate_full_payment [method (not ported)], get_company_abbr [method (not ported)], validate_debit_to_acc [method (not ported)], validate_with_previous_doc [method (not ported)], clear_stale_cash_discount [method (not ported)], unlink_rate_adjustment_from_orders [method (not ported)], validate_closed_delivery_notes [method (not ported)], validate_delivery_note_rows_billed_by_invoice [method (not ported)], set_against_income_account [method (not ported)], force_set_against_income_account [method (not ported)], add_remarks [method (not ported)], validate_auto_set_posting_time [method (not ported)], so_dn_required [method (not ported)], get_rows_without_delivery_note [method (not ported)], validate_proj_cust [method (not ported)], validate_warehouse [method (not ported)], validate_delivery_note [method (not ported)], validate_subcontracted_sales_order [method (not ported)], validate_scio_self_rm_qty [method (not ported)], validate_write_off_account [method (not ported)], validate_account_for_change_amount [method (not ported)], validate_change_adjustment [method (not ported)], get_change_before_adjustment [method (not ported)], validate_debit_note_with_update_stock [method (not ported)], validate_dropship_item [method (not ported)], update_current_stock [method (not ported)], update_packing_list [method (not ported)], is_auto_fetch_timesheet_enabled [method (not ported)], add_timesheet_data [method (not ported)], check_prev_docstatus [method (not ported)], make_gl_entries [method (not ported)], get_gl_entries [method (not ported)], enable_discount_accounting [method (not ported)], update_billing_status_in_dn [method (not ported)], get_billed_amount_by_dn_detail [method (not ported)], on_recurring [pending], update_project [method (not ported)], update_billed_qty_in_scio [method (not ported)], get_scio_self_rm_stock_qty [method (not ported)], on_update_after_submit [pending], counts_coupon_use [method (not ported)], set_status [method (not ported)], is_subcontracted [method (not ported)]
- whitelisted server methods (2): get_bank_cash_account, get_loyalty_programs
- module functions (3): get_list_context, make_regional_gl_entries, check_if_return_invoice_linked_with_payment_entry

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=A bill to a customer for what you sold. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sales-invoice · `grid_page_length`=50 · `icon`=receipt-text · `is_submittable`=1 · `links`=[{"group":"Reference","link_doctype":"POS Invoice","link_fieldname":"consolidated_invoice"}] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=posting_date, due_date, customer, base_grand_total, outstanding_amount · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name · `track_changes`=1 · `track_seen`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |
| All |  |  |  |  |  |  | 1 |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-SINV-.YYYY.-, ACC-SINV-RET-.YYYY.- {bold=1; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer {bold=1; hide_days=1; hide_seconds=1; in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| customer_name | TEXT | Customer Name {bold=1; depends_on=customer; fetch_from=customer.customer_name; hide_days=1; hide_seconds=1; in_global_search=1; oldfieldname=customer_name; oldfieldtype=Data; read_only=1} |
| tax_id | VARCHAR(140) | Tax Id {fetch_from=customer.tax_id; hide_days=1; hide_seconds=1; read_only=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1; hide_days=1; hide_seconds=1; oldfieldname=project_name; oldfieldtype=Link; print_hide=1; search_index=1} |
| is_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1; oldfieldname=is_pos; oldfieldtype=Check; print_hide=1} |
| pos_profile | VARCHAR(140) | FK → pos_profile {depends_on=is_pos; hide_days=1; hide_seconds=1; print_hide=1} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: !doc.is_debit_note; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| company | VARCHAR(140) NOT NULL | FK → company {hide_days=1; hide_seconds=1; in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1} |
| cost_center | VARCHAR(140) | FK → cost_center {allow_on_submit=1; hide_days=1; hide_seconds=1} |
| posting_date | DATE NOT NULL | default Today {bold=1; hide_days=1; hide_seconds=1; in_standard_filter=1; no_copy=1; oldfieldname=posting_date; oldfieldtype=Date; search_index=1} |
| posting_time | TIME | default Now {hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=posting_time; oldfieldtype=Time; print_hide=1} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; hide_days=1; hide_seconds=1; in_import_template=1; print_hide=1} |
| due_date | DATE | Payment Due Date {hide_days=1; hide_seconds=1; in_import_template=1; no_copy=1; oldfieldname=due_date; oldfieldtype=Date} |
| amended_from | VARCHAR(140) | FK → sales_invoice {hide_days=1; hide_seconds=1; ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Link; print_hide=1; read_only=1} |
| return_against | VARCHAR(140) | FK → sales_invoice {depends_on=eval:doc.return_against \|\| doc.is_debit_note; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only_depends_on=eval:doc.is_return; search_index=1} |
| update_billed_amount_in_sales_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.is_return; hide_days=1; hide_seconds=1} |
| po_no | VARCHAR(140) | Customer's Purchase Order {allow_on_submit=1; hide_days=1; hide_seconds=1; in_global_search=1; no_copy=1; print_hide=1} |
| po_date | DATE | Customer's Purchase Order Date {allow_on_submit=1; hide_days=1; hide_seconds=1} |
| customer_address | VARCHAR(140) | FK → address {hide_days=1; hide_seconds=1; print_hide=1} |
| address_display | TEXT | Address {hide_days=1; hide_seconds=1; read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {hide_days=1; hide_seconds=1; print_hide=1} |
| contact_display | TEXT | Contact {hide_days=1; hide_seconds=1; read_only=1} |
| contact_mobile | TEXT | Mobile No {hide_days=1; hide_seconds=1; read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| territory | VARCHAR(140) | FK → territory {hide_days=1; hide_seconds=1; print_hide=1} |
| shipping_address_name | VARCHAR(140) | FK → address {hide_days=1; hide_seconds=1; print_hide=1} |
| shipping_address | TEXT | Shipping Address {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| shipping_contact_person | VARCHAR(140) | FK → contact {hide_days=1; hide_seconds=1; print_hide=1} |
| shipping_contact_display | TEXT | Shipping Contact {fetch_from=shipping_contact_person.full_name; hide_days=1; hide_seconds=1; read_only=1} |
| shipping_contact_mobile | TEXT | Shipping Contact Mobile No {fetch_from=shipping_contact_person.mobile_no; hide_days=1; hide_seconds=1; read_only=1} |
| shipping_contact_email | VARCHAR(140) | Shipping Contact Email {fetch_from=shipping_contact_person.email_id; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| company_address | VARCHAR(140) | FK → address {hide_days=1; hide_seconds=1; print_hide=1} |
| company_address_display | TEXT | Company Address {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {hide_days=1; hide_seconds=1; oldfieldname=currency; oldfieldtype=Select; print_hide=1; read_only_depends_on=eval:doc.inter_company_invoice_reference} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Customer Currency is converted to customer's base currency {hide_days=1; hide_seconds=1; oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| selling_price_list | VARCHAR(140) NOT NULL | FK → price_list {hide_days=1; hide_seconds=1; oldfieldname=price_list_name; oldfieldtype=Select; print_hide=1} |
| price_list_currency | VARCHAR(140) NOT NULL | FK → currency {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Price list currency is converted to customer's base currency {hide_days=1; hide_seconds=1; precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {depends_on=update_stock; hide_days=1; hide_seconds=1; print_hide=1} |
| update_stock | TINYINT(1) NOT NULL DEFAULT 0 | If checked, updates inventory; stock and accounting entries are created together. Leave unchecked if a Delivery Note is created separately.; default 0 {depends_on=eval:doc.items.every((item) => !item.dn_detail); hide_days=1; hide_seconds=1; oldfieldname=update_stock; oldfieldtype=Check; print_hide=1; show_description_on_click=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode {hide_days=1; hide_seconds=1} |
| items | Table | Child rows → `sales_invoice_item` {allow_bulk_edit=1; hide_days=1; hide_seconds=1; oldfieldname=entries; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {hide_days=1; hide_seconds=1; read_only=1} |
| packed_items | Table | Child rows → `packed_item` {depends_on=packed_items; hide_days=1; hide_seconds=1; print_hide=1} |
| timesheets | Table | Child rows → `sales_invoice_timesheet` {hide_days=1; hide_seconds=1; print_hide=1} |
| total_billing_amount | DECIMAL(18,6) | default 0 {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {hide_days=1; hide_seconds=1; read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) NOT NULL | Net Total (Company Currency) {hide_days=1; hide_seconds=1; oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {hide_days=1; hide_seconds=1; read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| taxes_and_charges | VARCHAR(140) | FK → sales_taxes_and_charges_template {hide_days=1; hide_seconds=1; oldfieldname=charge; oldfieldtype=Link; print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {hide_days=1; hide_seconds=1; oldfieldtype=Button; print_hide=1} |
| tax_category | VARCHAR(140) | FK → tax_category {hide_days=1; hide_seconds=1; print_hide=1} |
| taxes | Table | Child rows → `sales_taxes_and_charges` {hide_days=1; hide_seconds=1; oldfieldname=other_charges; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {hide_days=1; hide_seconds=1; no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {hide_days=1; hide_seconds=1; oldfieldname=other_charges_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| loyalty_points | INT | Loyalty Points {depends_on=redeem_loyalty_points; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| loyalty_amount | DECIMAL(18,6) | Loyalty Amount {depends_on=redeem_loyalty_points; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| redeem_loyalty_points | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| loyalty_program | VARCHAR(140) | FK → loyalty_program {fetch_from=customer.loyalty_program; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| loyalty_redemption_account | VARCHAR(140) | FK → account {allow_on_submit=1; depends_on=redeem_loyalty_points; hide_days=1; hide_seconds=1; no_copy=1} |
| loyalty_redemption_cost_center | VARCHAR(140) | FK → cost_center {depends_on=redeem_loyalty_points; hide_days=1; hide_seconds=1; no_copy=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {hide_days=1; hide_seconds=1; length=15; print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {hide_days=1; hide_seconds=1; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {hide_days=1; hide_seconds=1; print_hide=1} |
| base_grand_total | DECIMAL(18,6) NOT NULL | Grand Total {hide_days=1; hide_seconds=1; oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_in_words | TEXT | In Words will be visible once you save the Sales Invoice. {hide_days=1; hide_seconds=1; length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) NOT NULL | Grand Total {bold=1; hide_days=1; hide_seconds=1; oldfieldname=grand_total_export; oldfieldtype=Currency; read_only=1} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {bold=1; depends_on=eval:!doc.disable_rounded_total; hide_days=1; hide_seconds=1; oldfieldname=rounded_total_export; oldfieldtype=Currency; read_only=1} |
| in_words | TEXT | In Words {hide_days=1; hide_seconds=1; length=240; oldfieldname=in_words_export; oldfieldtype=Data; print_hide=1; read_only=1} |
| total_advance | DECIMAL(18,6) | Total Advance {hide_days=1; hide_seconds=1; oldfieldname=total_advance; oldfieldtype=Currency; print_hide=1; read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding Amount {hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=outstanding_amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| allocate_advances_automatically | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1} |
| advances | Table | Child rows → `sales_invoice_advance` {hide_days=1; hide_seconds=1; oldfieldname=advance_adjustment_details; oldfieldtype=Table; print_hide=1} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template {depends_on=eval:(!doc.is_pos && !doc.is_return); hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| payment_schedule | Table | Child rows → `payment_schedule` {depends_on=eval:(!doc.is_pos && !doc.is_return); hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| cash_bank_account | VARCHAR(140) | FK → account {allow_on_submit=1; depends_on=is_pos; hide_days=1; hide_seconds=1; oldfieldname=cash_bank_account; oldfieldtype=Link; print_hide=1} |
| payments | Table | Child rows → `sales_invoice_payment` {depends_on=eval:doc.is_pos===1; hide_days=1; hide_seconds=1; print_hide=1} |
| base_paid_amount | DECIMAL(18,6) | Paid Amount (Company Currency) {depends_on=eval: doc.is_pos \|\| doc.redeem_loyalty_points; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| paid_amount | DECIMAL(18,6) | Paid Amount {depends_on=eval: doc.is_pos \|\| doc.redeem_loyalty_points; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=paid_amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_change_amount | DECIMAL(18,6) | Base Change Amount (Company Currency) {depends_on=is_pos; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| change_amount | DECIMAL(18,6) | Change Amount {depends_on=is_pos; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| account_for_change_amount | VARCHAR(140) | FK → account {allow_on_submit=1; depends_on=is_pos; hide_days=1; hide_seconds=1; print_hide=1} |
| write_off_amount | DECIMAL(18,6) | Write Off Amount {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only_depends_on=eval:doc.write_off_outstanding_amount_automatically} |
| base_write_off_amount | DECIMAL(18,6) | Write Off Amount (Company Currency) {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| write_off_outstanding_amount_automatically | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_pos; hide_days=1; hide_seconds=1; print_hide=1} |
| write_off_account | VARCHAR(140) | FK → account {allow_on_submit=1; hide_days=1; hide_seconds=1; print_hide=1} |
| write_off_cost_center | VARCHAR(140) | FK → cost_center {hide_days=1; hide_seconds=1; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {hide_days=1; hide_seconds=1; oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions Details {hide_days=1; hide_seconds=1; oldfieldname=terms; oldfieldtype=Text Editor} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; hide_days=1; hide_seconds=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; hide_days=1; hide_seconds=1; print_hide=1} |
| language | VARCHAR(140) | FK → language {fetch_from=customer.language; fetch_if_empty=1; hide_days=1; hide_seconds=1; print_hide=1; read_only=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| inter_company_invoice_reference | VARCHAR(140) | FK → purchase_invoice {hide_days=1; hide_seconds=1; no_copy=1; read_only=1; search_index=1} |
| customer_group | VARCHAR(140) | FK → customer_group {hide_days=1; hide_seconds=1; print_hide=1} |
| is_discounted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {hide_days=1; hide_seconds=1; no_copy=1; read_only=1} |
| status | VARCHAR(140) | one of: , Draft, Return, Credit Note Issued, Submitted, Paid, Partly Paid, Unpaid, Unpaid and Discounted, Partly Paid and Discounted, Overdue and Discounted, Overdue, Cancelled, Internal Transfer; default Draft {hide_days=1; hide_seconds=1; in_standard_filter=1; length=30; no_copy=1; print_hide=1; read_only=1} |
| debit_to | VARCHAR(140) NOT NULL | FK → account {hide_days=1; hide_seconds=1; oldfieldname=debit_to; oldfieldtype=Link; print_hide=1; search_index=1} |
| party_account_currency | VARCHAR(140) | FK → currency {hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| is_opening | VARCHAR(140) | one of: No, Yes; default No {hide_days=1; hide_seconds=1; length=4; oldfieldname=is_opening; oldfieldtype=Select; print_hide=1} |
| remarks | TEXT | Remarks {hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=remarks; oldfieldtype=Text; print_hide=1} |
| sales_partner | VARCHAR(140) | FK → sales_partner {hide_days=1; hide_seconds=1; oldfieldname=sales_partner; oldfieldtype=Link; print_hide=1} |
| commission_rate | DECIMAL(18,6) | Commission Rate (%) {depends_on=eval:doc.sales_partner; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=commission_rate; oldfieldtype=Currency; print_hide=1} |
| total_commission | DECIMAL(18,6) | Total Commission {depends_on=eval:doc.sales_partner; hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=total_commission; oldfieldtype=Currency; print_hide=1} |
| sales_team | Table | Child rows → `sales_team` {allow_on_submit=1; hide_days=1; hide_seconds=1; oldfieldname=sales_team; oldfieldtype=Table; print_hide=1} |
| from_date | DATE | From Date {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| to_date | DATE | To Date {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {allow_on_submit=1; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| against_income_account | TEXT | Against Income Account {hide_days=1; hide_seconds=1; no_copy=1; oldfieldname=against_income_account; oldfieldtype=Small Text; print_hide=1; report_hide=1} |
| is_consolidated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.is_pos && doc.is_consolidated); read_only=1} |
| is_internal_customer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=customer.is_internal_customer; hide_days=1; hide_seconds=1; read_only=1} |
| company_tax_id | VARCHAR(140) | Company Tax ID {fetch_from=company.tax_id; read_only=1} |
| unrealized_profit_loss_account | VARCHAR(140) | FK → account; Unrealized Profit / Loss account for intra-company transfers {allow_on_submit=1; depends_on=eval:doc.is_internal_customer; ignore_user_permissions=1} |
| represents_company | VARCHAR(140) | FK → company; Company which internal customer represents {depends_on=eval:doc.is_internal_customer; fetch_from=customer.represents_company; ignore_user_permissions=1; read_only=1} |
| set_target_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: doc.is_internal_customer && doc.update_stock; ignore_user_permissions=1} |
| is_debit_note | TINYINT(1) NOT NULL DEFAULT 0 | Issue a debit note against an existing Sales Invoice to adjust the rate. The quantity will be retained from the original invoice.; default 0 {depends_on=eval: !doc.is_return} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=grand_total} |
| additional_discount_account | VARCHAR(140) | FK → account {allow_on_submit=1} |
| dispatch_address_name | VARCHAR(140) | FK → address {allow_on_submit=1; print_hide=1} |
| dispatch_address | TEXT | Dispatch Address {allow_on_submit=1; read_only=1} |
| ignore_default_payment_terms_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| total_billing_hours | DECIMAL(18,6) | Total Billing Hours {print_hide=1; read_only=1} |
| amount_eligible_for_commission | DECIMAL(18,6) | Amount Eligible for Commission {depends_on=eval:doc.sales_partner; no_copy=1; read_only=1} |
| subscription | VARCHAR(140) | FK → subscription |
| is_cash_or_non_trade_discount | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.apply_discount_on == "Grand Total"} |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| only_include_allocated_payments | TINYINT(1) NOT NULL DEFAULT 0 | Advance payments allocated against orders will only be fetched; default 0 {depends_on=allocate_advances_automatically} |
| use_company_roundoff_cost_center | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| update_billed_amount_in_delivery_note | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval: doc.is_return} |
| dont_create_loyalty_points | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=loyalty_program; no_copy=1} |
| coupon_code | VARCHAR(140) | FK → coupon_code |
| update_outstanding_for_self | TINYINT(1) NOT NULL DEFAULT 0 | Credit Note will update it's own outstanding amount, even if 'Return Against' is specified.; default 1 {depends_on=eval: doc.is_return && doc.return_against; no_copy=1; print_hide=1} |
| utm_medium | VARCHAR(140) | FK → utm_medium {print_hide=1} |
| utm_content | VARCHAR(140) | Content {print_hide=1} |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {hide_days=1; hide_seconds=1; oldfieldname=campaign; oldfieldtype=Link; print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {hide_days=1; hide_seconds=1; oldfieldname=source; oldfieldtype=Select; print_hide=1} |
| company_contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| is_created_using_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| pos_closing_entry | VARCHAR(140) | FK → pos_closing_entry {depends_on=is_created_using_pos; print_hide=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| has_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1; print_hide=1} |
| apply_tds | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group |
| tax_withholding_entries | Table | Child rows → `tax_withholding_entry` {read_only_depends_on=eval: !doc.override_tax_withholding_entries} |
| ignore_tax_withholding_threshold | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| override_tax_withholding_entries | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| change_adjustment | DECIMAL(18,6) | Change kept by the store (positive) or extra change given (negative). Change Amount is reduced by this amount. {depends_on=is_pos; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1} |
| base_change_adjustment | DECIMAL(18,6) | Base Change Adjustment (Company Currency) {depends_on=is_pos; hide_days=1; hide_seconds=1; no_copy=1; print_hide=1; read_only=1} |
| change_adjustment_account | VARCHAR(140) | FK → account {depends_on=eval:doc.is_pos && doc.change_adjustment; hide_days=1; hide_seconds=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (76) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| customer_section | Section Break | fa fa-user |
| column_break1 | Column Break |  |
| customer_po_details | Section Break | Customer PO Details |
| column_break_23 | Column Break |  |
| address_and_contact | Section Break | Billing Address |
| col_break4 | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break2 | Column Break |  |
| items_section | Section Break | Items |
| pricing_rule_details | Section Break | Pricing Rules |
| packing_list | Section Break | Packing List |
| product_bundle_help | HTML | Product Bundle Help |
| time_sheet_list | Section Break | Time Sheet List |
| section_break_30 | Section Break |  |
| column_break_32 | Column Break |  |
| taxes_section | Section Break | Taxes and Charges |
| column_break_38 | Column Break |  |
| section_break_40 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| section_break_43 | Section Break |  |
| column_break_47 | Column Break |  |
| loyalty_points_redemption | Section Break | Loyalty Points Redemption |
| column_break_77 | Column Break |  |
| column_break_51 | Column Break |  |
| column_break5 | Column Break |  |
| advances_section | Section Break | Advance Payments |
| get_advances | Button | Get Advances Received |
| payment_schedule_section | Section Break | Payment Terms |
| payments_section | Section Break | Payments |
| section_break_84 | Section Break |  |
| column_break_86 | Column Break |  |
| section_break_88 | Section Break | Changes |
| column_break_90 | Column Break |  |
| column_break_74 | Column Break |  |
| terms_section_break | Section Break | Terms and Conditions |
| edit_printing_settings | Section Break | Print Settings |
| column_break_84 | Column Break |  |
| more_information | Section Break | Additional Info |
| more_info | Section Break | Accounting Details |
| column_break8 | Column Break |  |
| column_break10 | Column Break |  |
| subscription_section | Section Break | Subscription |
| column_break_140 | Column Break |  |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| contact_and_address_tab | Tab Break | Address & Contact |
| payments_tab | Tab Break | Payments |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| column_break_14 | Column Break |  |
| column_break_39 | Column Break |  |
| section_break_42 | Section Break |  |
| column_break_55 | Column Break |  |
| shipping_address_section | Section Break | Shipping Address |
| company_address_section | Section Break | Company Address |
| shipping_addr_col_break | Column Break |  |
| company_addr_col_break | Column Break |  |
| column_break_52 | Column Break |  |
| section_break_104 | Section Break |  |
| column_break_106 | Column Break |  |
| write_off_section | Section Break | Write Off |
| column_break_imbx | Column Break |  |
| section_tax_withholding_entry | Section Break | Tax Withholding Entry |
| totals_section | Section Break | Totals |
| base_totals_section | Section Break | Totals (Company Currency) |
| column_break_xjag | Column Break |  |
| additional_discount_section | Section Break | Additional Discount |
| sales_team_section | Section Break | Sales Team |
| commission_section | Section Break | Commission |
| column_break_ixxw | Column Break |  |
| utm_analytics_section | Section Break | UTM Analytics |
| section_break_vacb | Section Break |  |
| column_break_rdks | Column Break |  |
| automation_section | Section Break | Automation |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_invoice_name (name)
- INDEX ix_sales_invoice_customer (name, customer)
- INDEX ix_sales_invoice_customer_search (customer)
- INDEX ix_sales_invoice_project (name, project)
- INDEX ix_sales_invoice_project_search (project)
- INDEX ix_sales_invoice_pos_profile (name, pos_profile)
- INDEX ix_sales_invoice_company (name, company)
- INDEX ix_sales_invoice_cost_center (name, cost_center)
- INDEX ix_sales_invoice_posting_date_search (posting_date)
- INDEX ix_sales_invoice_amended_from (name, amended_from)
- INDEX ix_sales_invoice_return_against (name, return_against)
- INDEX ix_sales_invoice_return_against_search (return_against)
- INDEX ix_sales_invoice_customer_address (name, customer_address)
- INDEX ix_sales_invoice_contact_person (name, contact_person)
- INDEX ix_sales_invoice_territory (name, territory)
- INDEX ix_sales_invoice_shipping_address_name (name, shipping_address_name)
- INDEX ix_sales_invoice_shipping_contact_person (name, shipping_contact_person)
- INDEX ix_sales_invoice_company_address (name, company_address)
- INDEX ix_sales_invoice_currency (name, currency)
- INDEX ix_sales_invoice_selling_price_list (name, selling_price_list)
- INDEX ix_sales_invoice_price_list_currency (name, price_list_currency)
- INDEX ix_sales_invoice_set_warehouse (name, set_warehouse)
- INDEX ix_sales_invoice_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_sales_invoice_shipping_rule (name, shipping_rule)
- INDEX ix_sales_invoice_tax_category (name, tax_category)
- INDEX ix_sales_invoice_loyalty_program (name, loyalty_program)
- INDEX ix_sales_invoice_loyalty_redemption_account (name, loyalty_redemption_account)
- INDEX ix_sales_invoice_loyalty_redemption_cost_center (name, loyalty_redemption_cost_center)
- INDEX ix_sales_invoice_payment_terms_template (name, payment_terms_template)
- INDEX ix_sales_invoice_cash_bank_account (name, cash_bank_account)
- INDEX ix_sales_invoice_account_for_change_amount (name, account_for_change_amount)
- INDEX ix_sales_invoice_write_off_account (name, write_off_account)
- INDEX ix_sales_invoice_write_off_cost_center (name, write_off_cost_center)
- INDEX ix_sales_invoice_tc_name (name, tc_name)
- INDEX ix_sales_invoice_letter_head (name, letter_head)
- INDEX ix_sales_invoice_language (name, language)
- INDEX ix_sales_invoice_select_print_heading (name, select_print_heading)
- INDEX ix_sales_invoice_inter_company_invoice_reference (name, inter_company_invoice_reference)
- INDEX ix_sales_invoice_inter_company_invoice_reference_search (inter_company_invoice_reference)
- INDEX ix_sales_invoice_customer_group (name, customer_group)
- INDEX ix_sales_invoice_debit_to (name, debit_to)
- INDEX ix_sales_invoice_debit_to_search (debit_to)
- INDEX ix_sales_invoice_party_account_currency (name, party_account_currency)
- INDEX ix_sales_invoice_sales_partner (name, sales_partner)
- INDEX ix_sales_invoice_auto_repeat (name, auto_repeat)
- INDEX ix_sales_invoice_unrealized_profit_loss_account (name, unrealized_profit_loss_account)
- INDEX ix_sales_invoice_represents_company (name, represents_company)
- INDEX ix_sales_invoice_set_target_warehouse (name, set_target_warehouse)
- INDEX ix_sales_invoice_additional_discount_account (name, additional_discount_account)
- INDEX ix_sales_invoice_dispatch_address_name (name, dispatch_address_name)
- INDEX ix_sales_invoice_subscription (name, subscription)
- INDEX ix_sales_invoice_incoterm (name, incoterm)
- INDEX ix_sales_invoice_coupon_code (name, coupon_code)
- INDEX ix_sales_invoice_utm_medium (name, utm_medium)
- INDEX ix_sales_invoice_utm_campaign (name, utm_campaign)
- INDEX ix_sales_invoice_utm_source (name, utm_source)
- INDEX ix_sales_invoice_company_contact_person (name, company_contact_person)
- INDEX ix_sales_invoice_pos_closing_entry (name, pos_closing_entry)
- INDEX ix_sales_invoice_tax_withholding_group (name, tax_withholding_group)
- INDEX ix_sales_invoice_change_adjustment_account (name, change_adjustment_account)

---

2.79 sales_taxes_and_charges_template

Description: Sales Taxes and Charges Template — The taxes and charges, like shipping or insurance, to add to sales.. Served by the `accounts` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_taxes_and_charges_template\sales_taxes_and_charges_template.py` (+ test file)
- class members (3): validate [ported], autoname [ported], set_missing_values [method (not ported)]
- module functions (3): valdiate_taxes_and_charges_template, validate_disabled, validate_for_tax_category

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `description`=The taxes and charges, like shipping or insurance, to add to sales. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/sales-taxes-and-charges-template · `icon`=badge-percent · `links`=[] · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (15 rows):

| Role | email | print | read | report | create | delete | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Delivery Manager |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {no_copy=1; oldfieldname=title; oldfieldtype=Data} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1} |
| taxes | Table | Child rows → `sales_taxes_and_charges` {oldfieldname=other_charges; oldfieldtype=Table} |
| tax_category | VARCHAR(140) | FK → tax_category |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_taxes_and_charges_template_name (name)
- INDEX ix_sales_taxes_and_charges_template_company (name, company)
- INDEX ix_sales_taxes_and_charges_template_tax_category (name, tax_category)

---

2.80 share_transfer

Description: Share Transfer — A record of shares issued, bought back or moved between shareholders.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: ACC-SHT-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\share_transfer\share_transfer.py` (+ test file)
- class members (11): on_submit [pending], on_cancel [pending], validate [ported], basic_validations [method (not ported)], share_exists [method (not ported)], folio_no_validation [method (not ported)], autoname_folio [method (not ported)], remove_shares [method (not ported)], return_share_balance_entry [method (not ported)], get_shareholder_doc [method (not ported)], get_company_shareholder [method (not ported)]
- whitelisted server methods (1): make_jv_entry

Doc meta: `actions`=[] · `autoname`=ACC-SHT-.YYYY.-.##### · `description`=A record of shares issued, bought back or moved between shareholders. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/share-transfer · `editable_grid`=1 · `icon`=arrow-right-left · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |
| Accounts Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| transfer_type | VARCHAR(140) NOT NULL | one of: , Issue, Purchase, Transfer |
| date | DATE NOT NULL | Date |
| from_shareholder | VARCHAR(140) | FK → shareholder {depends_on=eval:doc.transfer_type != 'Issue'} |
| from_folio_no | VARCHAR(140) | From Folio No {depends_on=eval:doc.transfer_type != 'Issue'; fetch_from=from_shareholder.folio_no} |
| equity_or_liability_account | VARCHAR(140) NOT NULL | FK → account {depends_on=eval:doc.company} |
| asset_account | VARCHAR(140) | FK → account {depends_on=eval:(doc.transfer_type != 'Transfer') && (doc.company)} |
| to_shareholder | VARCHAR(140) | FK → shareholder {depends_on=eval:doc.transfer_type != 'Purchase'} |
| to_folio_no | VARCHAR(140) | To Folio No {depends_on=eval:doc.transfer_type != 'Purchase'; fetch_from=to_shareholder.folio_no} |
| share_type | VARCHAR(140) NOT NULL | FK → share_type |
| from_no | INT NOT NULL | (including) |
| rate | DECIMAL(18,6) NOT NULL | Rate |
| no_of_shares | INT NOT NULL | No of Shares |
| to_no | INT NOT NULL | (including) |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| remarks | TEXT | Remarks |
| amended_from | VARCHAR(140) | FK → share_transfer {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_1 | Column Break |  |
| section_break_1 | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_11 | Section Break |  |
| section_break_6 | Section Break |  |
| section_break_10 | Section Break |  |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_share_transfer_name (name)
- INDEX ix_share_transfer_from_shareholder (name, from_shareholder)
- INDEX ix_share_transfer_equity_or_liability_account (name, equity_or_liability_account)
- INDEX ix_share_transfer_asset_account (name, asset_account)
- INDEX ix_share_transfer_to_shareholder (name, to_shareholder)
- INDEX ix_share_transfer_share_type (name, share_type)
- INDEX ix_share_transfer_company (name, company)
- INDEX ix_share_transfer_amended_from (name, amended_from)

---

2.81 share_type

Description: Share Type — A class of shares, like equity or preference.. Served by the `accounts` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\share_type\share_type.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=field:title · `description`=A class of shares, like equity or preference. · `editable_grid`=1 · `icon`=tag · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (6 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_share_type_name (name)
- UNIQUE INDEX uq_share_type_title (title)

---

2.82 shareholder

Description: Shareholder — A person or company that owns shares in your company.. Served by the `accounts` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\shareholder\shareholder.py` (+ test file)
- class members (5): onload [pending], validate [ported], on_trash [pending], before_save [pending], has_submitted_share_transfers [method (not ported)]

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=A person or company that owns shares in your company. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/shareholder · `editable_grid`=1 · `icon`=user-star · `links`=[] · `naming_rule`=By "Naming Series" field · `search_fields`=folio_no · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| naming_series | VARCHAR(140) | one of: ACC-SH-.YYYY.- |
| folio_no | VARCHAR(140) | unique {read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| is_company | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| share_balance | Table | Child rows → `share_balance` {read_only=1} |
| contact_list | TEXT | Hidden list maintaining the list of contacts linked to Shareholder {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_2 | Section Break |  |
| column_break_4 | Column Break |  |
| address_contacts | Section Break | Address and Contacts |
| address_html | HTML | Address HTML |
| column_break_9 | Column Break |  |
| contact_html | HTML | Contact HTML |
| section_break_3 | Section Break | Share Balance |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shareholder_name (name)
- UNIQUE INDEX uq_shareholder_folio_no (folio_no)
- INDEX ix_shareholder_company (name, company)

---

2.83 shipping_rule

Description: Shipping Rule — Works out the shipping charge on a sale or purchase.. Served by the `accounts` microservice. Naming: field:label. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\shipping_rule\shipping_rule.py` (+ test file)
- class members (11): validate [ported], validate_account_company [method (not ported)], validate_from_to_values [method (not ported)], apply [method (not ported)], get_net_total [method (not ported)], get_shipping_amount_from_rules [method (not ported)], validate_countries [method (not ported)], add_shipping_rule_to_tax_table [method (not ported)], update_shipping_row [method (not ported)], sort_shipping_rule_conditions [method (not ported)], validate_overlapping_shipping_rule_conditions [method (not ported)]
- module functions (4): validate_untaxed_shipping_charge, is_charged_on_row, remove_shipping_charges, shifts_with_removed_row

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:label · `description`=Works out the shipping charge on a sale or purchase. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/shipping-rule · `icon`=truck · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (12 rows):

| Role | email | print | read | report | create | delete | export | import | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Sales User | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) NOT NULL | example: Next Day Shipping; unique |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| shipping_rule_type | VARCHAR(140) | one of: Selling, Buying |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| account | VARCHAR(140) NOT NULL | FK → account |
| cost_center | VARCHAR(140) | FK → cost_center |
| calculate_based_on | VARCHAR(140) | one of: Fixed, Net Total, Net Weight; With a discount on Grand Total, Net Total is taken before the discount.; default Fixed {in_standard_filter=1} |
| shipping_amount | DECIMAL(18,6) | Shipping Amount {depends_on=eval:doc.calculate_based_on==='Fixed'} |
| conditions | Table | Child rows → `shipping_rule_condition` |
| countries | Table | Child rows → `shipping_rule_country` |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_10 | Section Break | Accounting |
| column_break_12 | Column Break |  |
| shipping_amount_section | Section Break |  |
| column_break_8 | Column Break |  |
| rule_conditions_section | Section Break | Shipping Rule Conditions |
| section_break_6 | Section Break | Restrict to Countries |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipping_rule_name (name)
- UNIQUE INDEX uq_shipping_rule_label (label)
- INDEX ix_shipping_rule_company (name, company)
- INDEX ix_shipping_rule_account (name, account)
- INDEX ix_shipping_rule_cost_center (name, cost_center)
- INDEX ix_shipping_rule_project (name, project)

---

2.84 subscription

Description: Subscription — Bills a customer or supplier for the same things on a schedule.. Served by the `accounts` microservice. Naming: ACC-SUB-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\subscription\subscription.py` (+ test file)
- class members (58): before_insert [pending], after_insert [pending], generate_invoices_till_date [method (not ported)], _next_invoice_trigger_date [method (not ported)], _invoice_date_for_period [method (not ported)], update_subscription_period [method (not ported)], get_current_invoice_start [method (not ported)], get_current_invoice_end [method (not ported)], validate_plans_billing_cycle [method (not ported)], get_billing_cycle_and_interval [method (not ported)], get_billing_cycle_data [method (not ported)], set_subscription_status [method (not ported)], _set_current_invoice_dates [method (not ported)], _get_latest_invoice [method (not ported)], is_trialling [method (not ported)], period_has_passed [method (not ported)], get_status_for_past_grace_period [method (not ported)], is_past_grace_period [method (not ported)], current_invoice_is_past_due [method (not ported)], invoice_document_type [method (not ported)], validate [ported], validate_party_billing_currency [method (not ported)], validate_trial_period [method (not ported)], validate_end_date [method (not ported)], validate_to_follow_calendar_months [method (not ported)], generate_invoice [method (not ported)], create_invoice [method (not ported)], _resolve_company [method (not ported)], _init_invoice_doc [method (not ported)], _invoice_posting_date [method (not ported)], _set_invoice_party [method (not ported)], _set_invoice_currency [method (not ported)], _apply_accounting_dimensions [method (not ported)], _append_invoice_items [method (not ported)], _apply_taxes [method (not ported)], _apply_payment_schedule [method (not ported)], _apply_discounts [method (not ported)], _finalize_invoice [method (not ported)], get_items_from_plans [method (not ported)], process [method (not ported)], can_generate_new_invoice [method (not ported)], is_current_invoice_generated [method (not ported)], current_invoice [method (not ported)], get_current_invoice [method (not ported)], invoices [method (not ported)], is_paid [method (not ported)], has_outstanding_invoice [method (not ported)], is_fully_refunded [method (not ported)], _is_invoice_fully_credited [method (not ported)], cancel_subscription [method (not ported)], restart_subscription [method (not ported)], force_fetch_subscription_updates [method (not ported)], get_billing_heatmap [method (not ported)], _billing_periods [method (not ported)], _heatmap_status [method (not ported)], _planned_periods [method (not ported)], _upcoming_periods [method (not ported)], _heatmap_cell [method (not ported)]
- whitelisted server methods (1): get_plan_dimensions
- module functions (4): is_prorate, get_prorata_factor, get_item_dimension, process_all

Doc meta: `actions`=[] · `autoname`=ACC-SUB-.YYYY.-.##### · `description`=Bills a customer or supplier for the same things on a schedule. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/subscription · `editable_grid`=1 · `icon`=calendar-sync · `index_web_pages_for_search`=1 · `links`=[{"group":"Buying","link_doctype":"Purchase Invoice","link_fieldname":"subscription"},{"group":"Selling","link_doctype":"Sales Invoice","link_fieldname":"subscription"}] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) | one of: , Trialing, Active, Grace Period, Cancelled, Unpaid, Completed, Refunded {no_copy=1; read_only=1} |
| cancelation_date | DATE | Cancelation Date {read_only=1} |
| trial_period_start | DATE | Trial Period Start Date {allow_on_submit=1; set_only_once=1} |
| trial_period_end | DATE | Trial Period End Date {depends_on=eval:doc.trial_period_start; set_only_once=1} |
| current_invoice_start | DATE | Current Invoice Start {no_copy=1; read_only=1} |
| current_invoice_end | DATE | Current Invoice End {no_copy=1; read_only=1} |
| next_billing_period_start | DATE | Next Billing Period Start {no_copy=1; read_only=1} |
| next_billing_period_end | DATE | Next Billing Period End {no_copy=1; read_only=1} |
| days_until_due | INT | Number of days that the subscriber has to pay invoices generated by this subscription; default 0 |
| cancel_at_period_end | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| plans | Table | Child rows → `subscription_plan_detail` {allow_on_submit=1} |
| apply_additional_discount | VARCHAR(140) | one of: , Grand Total, Net Total |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage |
| additional_discount_amount | DECIMAL(18,6) | Additional Discount Amount {collapsible=1} |
| party_type | VARCHAR(140) NOT NULL | FK → doctype {set_only_once=1} |
| party | VARCHAR(140) NOT NULL | FK via party_type {set_only_once=1} |
| sales_tax_template | VARCHAR(140) | FK → sales_taxes_and_charges_template {depends_on=eval:doc.party_type === 'Customer'} |
| purchase_tax_template | VARCHAR(140) | FK → purchase_taxes_and_charges_template {depends_on=eval:doc.party_type === 'Supplier'} |
| follow_calendar_months | TINYINT(1) NOT NULL DEFAULT 0 | If this is checked subsequent new invoices will be created on calendar  month and quarter start dates irrespective of current invoice start date; default 0 {set_only_once=1} |
| generate_new_invoices_past_due_date | TINYINT(1) NOT NULL DEFAULT 0 | New invoices will be generated as per schedule even if current invoices are unpaid or past due date; default 0 |
| end_date | DATE | Subscription End Date {set_only_once=1} |
| start_date | DATE | Subscription Start Date {set_only_once=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| company | VARCHAR(140) | FK → company |
| submit_invoice | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| generate_invoice_at | VARCHAR(140) NOT NULL | one of: Postpaid (bill at period end), Prepaid (bill at period start), Bill N days before period start; default Postpaid (bill at period end) |
| number_of_days | INT | Number of Days {depends_on=eval:doc.generate_invoice_at === "Bill N days before period start"; mandatory_depends_on=eval:doc.generate_invoice_at === "Bill N days before period start"} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_1 | Column Break |  |
| subscription_period | Section Break | Subscription Period |
| column_break_11 | Column Break |  |
| billing_period_section | Section Break | Billing Period |
| billing_period_cb | Column Break |  |
| billing_history_section | Section Break | Billing History |
| billing_heatmap | HTML | Billing Heatmap |
| sb_4 | Section Break | Plans |
| sb_1 | Section Break | Taxes |
| sb_2 | Section Break | Discounts |
| cb_2 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| section_break_jznv | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subscription_name (name)
- INDEX ix_subscription_party_type (name, party_type)
- INDEX ix_subscription_sales_tax_template (name, sales_tax_template)
- INDEX ix_subscription_purchase_tax_template (name, purchase_tax_template)
- INDEX ix_subscription_cost_center (name, cost_center)
- INDEX ix_subscription_company (name, company)

---

2.85 subscription_plan

Description: Subscription Plan — What a subscription bills for, and at what price.. Served by the `accounts` microservice. Naming: field:plan_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\subscription_plan\subscription_plan.py` (+ test file)
- class members (2): validate [ported], validate_interval_count [method (not ported)]
- whitelisted server methods (1): get_plan_rate
- module functions (1): get_prorate_factor

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:plan_name · `description`=What a subscription bills for, and at what price. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/subscription-plan · `editable_grid`=1 · `icon`=calendar-sync · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| plan_name | VARCHAR(140) NOT NULL | unique |
| currency | VARCHAR(140) NOT NULL | FK → currency |
| item | VARCHAR(140) NOT NULL | FK → item |
| price_determination | VARCHAR(140) NOT NULL | one of: , Fixed Rate, Based On Price List, Monthly Rate |
| cost | DECIMAL(18,6) | Cost {depends_on=eval:['Fixed Rate', 'Monthly Rate'].includes(doc.price_determination); mandatory_depends_on=eval:['Fixed Rate', 'Monthly Rate'].includes(doc.price_determination)} |
| price_list | VARCHAR(140) | FK → price_list {depends_on=eval:doc.price_determination=="Based On Price List"; mandatory_depends_on=eval:doc.price_determination=="Based On Price List"} |
| billing_interval | VARCHAR(140) NOT NULL | one of: Day, Week, Month, Year; default Day |
| billing_interval_count | INT NOT NULL | Number of intervals for the interval field e.g if Interval is 'Days' and Billing Interval Count is 3, invoices will be generated every 3 days; default 1 |
| cost_center | VARCHAR(140) | FK → cost_center |
| product_price_id | VARCHAR(140) | Product Price ID |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_7 | Column Break |  |
| section_break_11 | Section Break |  |
| column_break_13 | Column Break |  |
| payment_plan_section | Section Break | Payment Plan |
| column_break_16 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subscription_plan_name (name)
- UNIQUE INDEX uq_subscription_plan_plan_name (plan_name)
- INDEX ix_subscription_plan_currency (name, currency)
- INDEX ix_subscription_plan_item (name, item)
- INDEX ix_subscription_plan_price_list (name, price_list)
- INDEX ix_subscription_plan_cost_center (name, cost_center)

---

2.86 subscription_settings

Description: Subscription Settings — Accounts module document. Served by the `accounts` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\subscription_settings\subscription_settings.py` (+ test file)

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/subscription-settings · `editable_grid`=1 · `grid_page_length`=50 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| grace_period | INT | Number of days after the invoice due date before canceling the subscription or marking it as unpaid; default 1 |
| cancel_after_grace | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| prorate | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subscription_settings_name (name)

---

2.87 tax_category

Description: Tax Category — Picks the right tax template for a customer, supplier or address.. Served by the `accounts` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_category\tax_category.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `description`=Picks the right tax template for a customer, supplier or address. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/tax-category · `editable_grid`=1 · `icon`=badge-percent · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (17 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  | 1 |
| Item Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique {allow_in_quick_entry=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tax_category_name (name)
- UNIQUE INDEX uq_tax_category_title (title)

---

2.88 tax_rule

Description: Tax Rule — Applies a tax template automatically when its conditions match.. Served by the `accounts` microservice. Naming: ACC-TAX-RULE-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_rule\tax_rule.py` (+ test file)
- class members (5): validate [ported], validate_tax_template [method (not ported)], validate_filters [method (not ported)], get_group_ancestors [method (not ported)], cmp [method (not ported)]
- whitelisted server methods (1): get_party_details
- module functions (2): get_tax_rule_party_details, get_tax_template

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=ACC-TAX-RULE-.YYYY.-.##### · `description`=Applies a tax template automatically when its conditions match. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/tax-rule · `icon`=badge-percent · `links`=[] · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tax_type | VARCHAR(140) | one of: Sales, Purchase; default Sales {in_standard_filter=1} |
| use_for_shopping_cart | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| sales_tax_template | VARCHAR(140) | FK → sales_taxes_and_charges_template {depends_on=eval:doc.tax_type=="Sales"} |
| purchase_tax_template | VARCHAR(140) | FK → purchase_taxes_and_charges_template {depends_on=eval:doc.tax_type=="Purchase"} |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.tax_type=="Sales"} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.tax_type=="Purchase"} |
| billing_city | VARCHAR(140) | Billing City |
| billing_county | VARCHAR(140) | Billing County |
| billing_state | VARCHAR(140) | Billing State |
| billing_zipcode | VARCHAR(140) | Billing Zipcode |
| billing_country | VARCHAR(140) | FK → country |
| tax_category | VARCHAR(140) | FK → tax_category |
| customer_group | VARCHAR(140) | FK → customer_group {depends_on=eval:doc.tax_type=="Sales"; fetch_from=customer.customer_group} |
| supplier_group | VARCHAR(140) | FK → supplier_group {depends_on=eval:doc.tax_type=="Purchase"; fetch_from=supplier.supplier_group} |
| shipping_city | VARCHAR(140) | Shipping City |
| shipping_county | VARCHAR(140) | Shipping County |
| shipping_state | VARCHAR(140) | Shipping State |
| shipping_zipcode | VARCHAR(140) | Shipping Zipcode |
| shipping_country | VARCHAR(140) | FK → country |
| from_date | DATE | From Date |
| to_date | DATE | To Date |
| priority | INT | default 1 |
| company | VARCHAR(140) | FK → company {remember_last_selected_value=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_1 | Column Break |  |
| filters | Section Break | Filters |
| column_break_2 | Column Break |  |
| section_break_4 | Section Break | Validity |
| column_break_7 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_20 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tax_rule_name (name)
- INDEX ix_tax_rule_sales_tax_template (name, sales_tax_template)
- INDEX ix_tax_rule_purchase_tax_template (name, purchase_tax_template)
- INDEX ix_tax_rule_customer (name, customer)
- INDEX ix_tax_rule_supplier (name, supplier)
- INDEX ix_tax_rule_billing_country (name, billing_country)
- INDEX ix_tax_rule_tax_category (name, tax_category)
- INDEX ix_tax_rule_customer_group (name, customer_group)
- INDEX ix_tax_rule_supplier_group (name, supplier_group)
- INDEX ix_tax_rule_shipping_country (name, shipping_country)
- INDEX ix_tax_rule_company (name, company)

---

2.89 tax_withholding_category

Description: Tax Withholding Category — Rates and thresholds for tax withheld on payments, like TDS.. Served by the `accounts` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_withholding_category\tax_withholding_category.py` (+ test file)
- class members (11): validate [ported], validate_dates [method (not ported)], validate_companies_and_accounts [method (not ported)], validate_thresholds [method (not ported)], get_applicable_tax_row [method (not ported)], get_company_account [method (not ported)], __init__ [method (not ported)], get [method (not ported)], get_ldc_details [method (not ported)], get_valid_ldc_records [method (not ported)], get_ldc_utilization_by_category [method (not ported)]
- module functions (1): get_tax_id_for_party

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `description`=Rates and thresholds for tax withheld on payments, like TDS. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/tax-withholding-category · `editable_grid`=1 · `icon`=badge-percent · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (8 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Item Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| category_name | VARCHAR(140) | Category Name |
| rates | Table | Child rows → `tax_withholding_rate` |
| accounts | Table | Child rows → `tax_withholding_account` |
| tax_on_excess_amount | TINYINT(1) NOT NULL DEFAULT 0 | Tax withheld only for amount exceeding cumulative threshold; default 0 |
| round_off_tax_amount | TINYINT(1) NOT NULL DEFAULT 0 | Checking this will round off the tax amount to the nearest integer; default 0 |
| tax_deduction_basis | VARCHAR(140) NOT NULL | one of: , Gross Total, Net Total; default Net Total |
| disable_cumulative_threshold | TINYINT(1) NOT NULL DEFAULT 0 | When checked, only transaction threshold will be applied for transaction individually; default 0 |
| disable_transaction_threshold | TINYINT(1) NOT NULL DEFAULT 0 | When checked, only cumulative threshold will be applied; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_8 | Section Break | Tax Withholding Rates |
| section_break_7 | Section Break | Account Details |
| category_details_section | Section Break | Category Details |
| column_break_2 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tax_withholding_category_name (name)

---

2.90 tax_withholding_group

Description: Tax Withholding Group — A group of tax withholding categories that apply together.. Served by the `accounts` microservice. Naming: field:group_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_withholding_group\tax_withholding_group.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:group_name · `description`=A group of tax withholding categories that apply together. · `grid_page_length`=50 · `icon`=badge-percent · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (7 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| group_name | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tax_withholding_group_name (name)
- UNIQUE INDEX uq_tax_withholding_group_group_name (group_name)

---

2.91 unreconcile_payment

Description: Unreconcile Payment — Undo a payment's match against invoices.. Served by the `accounts` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\unreconcile_payment\unreconcile_payment.py` (+ test file)
- class members (10): validate [ported], validate_voucher_permissions [method (not ported)], before_submit [method (not ported)], set_allocations_from_ledger [method (not ported)], get_allocations_from_payment [method (not ported)], add_references [method (not ported)], on_submit [pending], cancel_legacy_return_exchange_journal [method (not ported)], get_legacy_return_exchange_journals [method (not ported)], validate_legacy_return_exchange_journal [method (not ported)]
- whitelisted server methods (3): doc_has_references, get_linked_payments_for_doc, create_unreconcile_doc_for_selection
- module functions (1): get_linked_advances

Doc meta: `actions`=[] · `default_view`=List · `description`=Undo a payment's match against invoices. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/unreconciliation · `editable_grid`=1 · `icon`=unlink · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | read | select | share | submit | write |
|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amended_from | VARCHAR(140) | FK → unreconcile_payment {no_copy=1; print_hide=1; read_only=1} |
| company | VARCHAR(140) | FK → company |
| voucher_type | VARCHAR(140) | FK → doctype |
| voucher_no | VARCHAR(140) | FK via voucher_type |
| allocations | Table | Child rows → `unreconcile_payment_entries` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| get_allocations | Button | Get Allocations |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_unreconcile_payment_name (name)
- INDEX ix_unreconcile_payment_amended_from (name, amended_from)
- INDEX ix_unreconcile_payment_company (name, company)
- INDEX ix_unreconcile_payment_voucher_type (name, voucher_type)

---

## Child Tables

2.92 accounting_dimension_detail

Description: Accounting Dimension Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\accounting_dimension_detail\accounting_dimension_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company {columns=2} |
| reference_document | VARCHAR(140) | FK → doctype {read_only=1} |
| default_dimension | VARCHAR(140) | FK via reference_document {columns=2} |
| mandatory_for_bs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=3} |
| mandatory_for_pl | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=3} |
| automatically_post_balancing_accounting_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| offsetting_account | VARCHAR(140) | FK → account {mandatory_depends_on=eval: doc.automatically_post_balancing_accounting_entry} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_lqns | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_accounting_dimension_detail_name (name)
- INDEX ix_accounting_dimension_detail_company (name, company)
- INDEX ix_accounting_dimension_detail_reference_document (name, reference_document)
- INDEX ix_accounting_dimension_detail_offsetting_account (name, offsetting_account)

---

2.93 advance_taxes_and_charges

Description: Advance Taxes and Charges — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\advance_taxes_and_charges\advance_taxes_and_charges.py`

Doc meta: `actions`=[] · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| charge_type | VARCHAR(140) NOT NULL | one of: , Actual, On Paid Amount, On Previous Row Amount, On Previous Row Total {columns=2; oldfieldname=charge_type; oldfieldtype=Select} |
| row_id | VARCHAR(140) | Reference Row # {depends_on=eval:["On Previous Row Amount", "On Previous Row Total"].indexOf(doc.charge_type)!==-1; oldfieldname=row_id; oldfieldtype=Data} |
| account_head | VARCHAR(140) NOT NULL | FK → account {columns=2; oldfieldname=account_head; oldfieldtype=Link; search_index=1} |
| description | TEXT NOT NULL | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {oldfieldname=cost_center_other_charges; oldfieldtype=Link} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1} |
| rate | DECIMAL(18,6) | Tax Rate {columns=2; oldfieldname=rate; oldfieldtype=Currency} |
| tax_amount | DECIMAL(18,6) | Amount {columns=2} |
| total | DECIMAL(18,6) | Total {columns=2; read_only=1} |
| base_tax_amount | DECIMAL(18,6) | Amount (Company Currency) {oldfieldname=tax_amount; oldfieldtype=Currency; read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {oldfieldname=total; oldfieldtype=Currency; read_only=1} |
| add_deduct_tax | VARCHAR(140) NOT NULL | one of: Add, Deduct |
| included_in_paid_amount | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| currency | VARCHAR(140) | FK → currency {fetch_from=account_head.account_currency; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {columns=2; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {oldfieldname=tax_amount; oldfieldtype=Currency; read_only=1} |
| set_by_item_tax_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1; report_hide=1} |
| is_tax_withholding_account | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break_1 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_8 | Section Break |  |
| section_break_9 | Section Break |  |
| column_break_13 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_advance_taxes_and_charges_name (name)
- INDEX ix_advance_taxes_and_charges_account_head (name, account_head)
- INDEX ix_advance_taxes_and_charges_account_head_search (account_head)
- INDEX ix_advance_taxes_and_charges_cost_center (name, cost_center)
- INDEX ix_advance_taxes_and_charges_project (name, project)
- INDEX ix_advance_taxes_and_charges_currency (name, currency)

---

2.94 allowed_dimension

Description: Allowed Dimension — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\allowed_dimension\allowed_dimension.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| accounting_dimension | VARCHAR(140) | FK → doctype {read_only=1} |
| dimension_value | VARCHAR(140) | FK via accounting_dimension |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_allowed_dimension_name (name)
- INDEX ix_allowed_dimension_accounting_dimension (name, accounting_dimension)

---

2.95 allowed_to_transact_with

Description: Allowed To Transact With — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\allowed_to_transact_with\allowed_to_transact_with.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {ignore_user_permissions=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_allowed_to_transact_with_name (name)
- INDEX ix_allowed_to_transact_with_company (name, company)

---

2.96 applicable_on_account

Description: Applicable On Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\applicable_on_account\applicable_on_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| applicable_on_account | VARCHAR(140) NOT NULL | FK → account |
| is_mandatory | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_applicable_on_account_name (name)
- INDEX ix_applicable_on_account_applicable_on_account (name, applicable_on_account)

---

2.97 bank_clearance_detail

Description: Bank Clearance Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_clearance_detail\bank_clearance_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_document | VARCHAR(140) | FK → doctype |
| payment_entry | VARCHAR(140) | FK via payment_document {columns=2; oldfieldname=voucher_id; oldfieldtype=Link} |
| against_account | VARCHAR(140) | Against Account {columns=2; oldfieldname=against_account; oldfieldtype=Data; read_only=1; width=15} |
| amount | VARCHAR(140) | Amount {columns=2; oldfieldname=debit; oldfieldtype=Currency; read_only=1} |
| posting_date | DATE | Posting Date {columns=2; oldfieldname=posting_date; oldfieldtype=Date; read_only=1} |
| cheque_number | VARCHAR(140) | Cheque Number {columns=1; oldfieldname=cheque_number; oldfieldtype=Data; read_only=1} |
| cheque_date | DATE | Cheque Date {columns=2; oldfieldname=cheque_date; oldfieldtype=Date; read_only=1} |
| clearance_date | DATE | Clearance Date {columns=2; oldfieldname=clearance_date; oldfieldtype=Date} |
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
- UNIQUE INDEX uk_bank_clearance_detail_name (name)
- INDEX ix_bank_clearance_detail_payment_document (name, payment_document)

---

2.98 bank_statement_import_log_column_map

Description: Bank Statement Import Log Column Map — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_statement_import_log_column_map\bank_statement_import_log_column_map.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| header_text | VARCHAR(140) NOT NULL | Header Text |
| maps_to | VARCHAR(140) NOT NULL | one of: Do not import, Date, Withdrawal, Deposit, Amount, Description, Reference, Transaction Type, Debit/Credit, Balance, Included Fee, Excluded Fee, Party Name/Account Holder, Party Account No., Party IBAN |
| index | INT NOT NULL | Index {non_negative=1} |
| variable | VARCHAR(140) | Variable |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_statement_import_log_column_map_name (name)

---

2.99 bank_transaction_mapping

Description: Bank Transaction Mapping — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_transaction_mapping\bank_transaction_mapping.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bank_transaction_field | VARCHAR(140) NOT NULL | Field in Bank Transaction |
| file_field | VARCHAR(140) NOT NULL | Column in Bank File |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_transaction_mapping_name (name)

---

2.100 bank_transaction_payments

Description: Bank Transaction Payments — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_transaction_payments\bank_transaction_payments.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_document | VARCHAR(140) NOT NULL | FK → doctype |
| payment_entry | VARCHAR(140) NOT NULL | FK via payment_document |
| allocated_amount | DECIMAL(18,6) NOT NULL | Allocated Amount |
| clearance_date | DATE | Clearance Date {depends_on=eval:doc.docstatus==1; no_copy=1; print_hide=1; read_only=1} |
| reconciliation_type | VARCHAR(140) | one of: Matched, Voucher Created; default Matched {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_transaction_payments_name (name)
- INDEX ix_bank_transaction_payments_payment_document (name, payment_document)

---

2.101 bank_transaction_rule_accounts

Description: Bank Transaction Rule Accounts — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_transaction_rule_accounts\bank_transaction_rule_accounts.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account |
| party_type | VARCHAR(140) | FK → party_type |
| party | VARCHAR(140) | FK via party_type |
| debit | VARCHAR(140) | Debit |
| credit | VARCHAR(140) | Credit |
| user_remark | TEXT | User Remark |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_transaction_rule_accounts_name (name)
- INDEX ix_bank_transaction_rule_accounts_account (name, account)
- INDEX ix_bank_transaction_rule_accounts_party_type (name, party_type)

---

2.102 bank_transaction_rule_description_conditions

Description: Bank Transaction Rule Description Conditions — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\bank_transaction_rule_description_conditions\bank_transaction_rule_description_conditions.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| check | VARCHAR(140) NOT NULL | one of: Contains, Starts With, Ends With, Regex |
| value | TEXT NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bank_transaction_rule_description_conditions_name (name)

---

2.103 budget_account

Description: Budget Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\budget_account\budget_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account {search_index=1} |
| budget_amount | DECIMAL(18,6) NOT NULL | Budget Amount |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_budget_account_name (name)
- INDEX ix_budget_account_account (name, account)
- INDEX ix_budget_account_account_search (account)

---

2.104 budget_distribution

Description: Budget Distribution — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\budget_distribution\budget_distribution.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| start_date | DATE NOT NULL | Start Date {read_only=1; search_index=1} |
| end_date | DATE NOT NULL | End Date {read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount |
| percent | DECIMAL(18,6) NOT NULL | Percent |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_budget_distribution_name (name)
- INDEX ix_budget_distribution_start_date_search (start_date)

---

2.105 campaign_item

Description: Campaign Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\campaign_item\campaign_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| campaign | VARCHAR(140) | FK → utm_campaign |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_campaign_item_name (name)
- INDEX ix_campaign_item_campaign (name, campaign)

---

2.106 cashier_closing_payments

Description: Cashier Closing Payments — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\cashier_closing_payments\cashier_closing_payments.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| mode_of_payment | VARCHAR(140) NOT NULL | FK → mode_of_payment {in_filter=1; in_standard_filter=1} |
| amount | DECIMAL(18,6) | default 0.00 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_cashier_closing_payments_name (name)
- INDEX ix_cashier_closing_payments_mode_of_payment (name, mode_of_payment)

---

2.107 closed_document

Description: Closed Document — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\closed_document\closed_document.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | FK → doctype |
| closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_closed_document_name (name)
- INDEX ix_closed_document_document_type (name, document_type)

---

2.108 cost_center_allocation_percentage

Description: Cost Center Allocation Percentage — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\cost_center_allocation_percentage\cost_center_allocation_percentage.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cost_center | VARCHAR(140) NOT NULL | FK → cost_center |
| percentage | DECIMAL(18,6) NOT NULL | Percentage (%) |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_cost_center_allocation_percentage_name (name)
- INDEX ix_cost_center_allocation_percentage_cost_center (name, cost_center)

---

2.109 currency_exchange_settings_details

Description: Currency Exchange Settings Details — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\currency_exchange_settings_details\currency_exchange_settings_details.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | VARCHAR(140) NOT NULL | Key |
| value | VARCHAR(140) NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_currency_exchange_settings_details_name (name)

---

2.110 currency_exchange_settings_result

Description: Currency Exchange Settings Result — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\currency_exchange_settings_result\currency_exchange_settings_result.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | VARCHAR(140) NOT NULL | Key |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_currency_exchange_settings_result_name (name)

---

2.111 customer_group_item

Description: Customer Group Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\customer_group_item\customer_group_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer_group | VARCHAR(140) | FK → customer_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customer_group_item_name (name)
- INDEX ix_customer_group_item_customer_group (name, customer_group)

---

2.112 customer_item

Description: Customer Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\customer_item\customer_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer | VARCHAR(140) | FK → customer |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customer_item_name (name)
- INDEX ix_customer_item_customer (name, customer)

---

2.113 discounted_invoice

Description: Discounted Invoice — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\discounted_invoice\discounted_invoice.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_invoice | VARCHAR(140) NOT NULL | FK → sales_invoice {search_index=1} |
| customer | VARCHAR(140) | FK → customer {fetch_from=sales_invoice.customer; read_only=1} |
| posting_date | DATE | Date {fetch_from=sales_invoice.posting_date; read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding Amount {fetch_from=sales_invoice.outstanding_amount; fetch_if_empty=1} |
| debit_to | VARCHAR(140) | FK → account {fetch_from=sales_invoice.debit_to; read_only=1} |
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
- UNIQUE INDEX uk_discounted_invoice_name (name)
- INDEX ix_discounted_invoice_sales_invoice (name, sales_invoice)
- INDEX ix_discounted_invoice_sales_invoice_search (sales_invoice)
- INDEX ix_discounted_invoice_customer (name, customer)
- INDEX ix_discounted_invoice_debit_to (name, debit_to)

---

2.114 dunning_letter_text

Description: Dunning Letter Text — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\dunning_letter_text\dunning_letter_text.py`
- module functions (3): render_letter_text, validate_letter_globals, get_letter_environment

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| language | VARCHAR(140) | FK → language |
| is_default_language | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| body_text | TEXT | Letter or Email Body Text |
| closing_text | TEXT | Letter or Email Closing Text |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_4 | Section Break |  |
| section_break_7 | Section Break |  |
| body_and_closing_text_help | HTML | Body and Closing Text Help |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_dunning_letter_text_name (name)
- INDEX ix_dunning_letter_text_language (name, language)

---

2.115 exchange_rate_revaluation_account

Description: Exchange Rate Revaluation Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\exchange_rate_revaluation_account\exchange_rate_revaluation_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account |
| party_type | VARCHAR(140) | FK → doctype |
| party | VARCHAR(140) | FK via party_type |
| account_currency | VARCHAR(140) | FK → currency {read_only=1} |
| balance_in_account_currency | DECIMAL(18,6) | Balance In Account Currency {read_only=1} |
| current_exchange_rate | DECIMAL(18,6) | Current Exchange Rate {precision=9; read_only=1} |
| balance_in_base_currency | DECIMAL(18,6) | Balance In Base Currency {read_only=1} |
| new_exchange_rate | DECIMAL(18,6) NOT NULL | New Exchange Rate {precision=9} |
| new_balance_in_base_currency | DECIMAL(18,6) | New Balance In Base Currency {read_only=1} |
| gain_loss | DECIMAL(18,6) | Gain/Loss {read_only=1} |
| zero_balance | TINYINT(1) NOT NULL DEFAULT 0 | This Account has '0' balance in either Base Currency or Account Currency; default 0 |
| new_balance_in_account_currency | DECIMAL(18,6) | New Balance In Account Currency {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| balances | Section Break |  |
| column_break_9 | Section Break |  |
| account_balances | Section Break |  |
| column_break_46yz | Column Break |  |
| column_break_xown | Column Break |  |
| column_break_ukce | Column Break |  |
| section_break_ngrs | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_exchange_rate_revaluation_account_name (name)
- INDEX ix_exchange_rate_revaluation_account_account (name, account)
- INDEX ix_exchange_rate_revaluation_account_party_type (name, party_type)
- INDEX ix_exchange_rate_revaluation_account_account_currency (name, account_currency)

---

2.116 financial_report_row

Description: Financial Report Row — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\financial_report_row\financial_report_row.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_code | VARCHAR(140) | Code to reference this line in formulas (e.g., REV100, EXP200, ASSET100) {columns=1} |
| display_name | VARCHAR(140) | Text displayed on the financial statement (e.g., 'Total Revenue', 'Cash and Cash Equivalents') |
| indentation_level | INT | Indentation level: 0 = Main heading, 1 = Sub-category, 2 = Individual accounts, etc. {columns=1} |
| data_source | VARCHAR(140) | one of: , Account Data, Calculated Amount, Custom API, Blank Line, Column Break, Section Break; How this line gets its data |
| balance_type | VARCHAR(140) | one of: , Opening Balance, Closing Balance, Period Movement (Debits - Credits); Opening Balance = Start of period, Closing Balance = End of period, Period Movement = Net change during period {depends_on=eval:doc.data_source == 'Account Data'; mandatory_depends_on=eval:doc.data_source == 'Account Data'} |
| bold_text | TINYINT(1) NOT NULL DEFAULT 0 | Bold text for emphasis (totals, major headings); default 0 |
| italic_text | TINYINT(1) NOT NULL DEFAULT 0 | Italic text for subtotals or notes; default 0 |
| hidden_calculation | TINYINT(1) NOT NULL DEFAULT 0 | Calculate but don't show on final report; default 0 |
| hide_when_empty | TINYINT(1) NOT NULL DEFAULT 0 | Hide this line if amount is zero; default 0 |
| reverse_sign | TINYINT(1) NOT NULL DEFAULT 0 | Show negative values as positive (for expenses in P&L); default 0 {columns=1} |
| calculation_formula | TEXT | Formula or Account Filter {depends_on=eval: (doc.data_source === "Account Data" && doc.advanced_filtering) \|\| ["Calculated Amount", "Custom API"].includes(doc.data_source); ; mandatory_depends_on=eval:doc.data_source != 'Blank Line' && doc.data_source != 'Column Break' && doc.data_source != 'Section Break'} |
| include_in_charts | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, this row's values will be displayed on financial charts; default 0 |
| color | VARCHAR(20) | Color to highlight values (e.g., red for exceptions) |
| fieldtype | VARCHAR(140) | one of: , Currency, Float, Int, Percent; How to format and present values in the financial report (only if different from column fieldtype) |
| advanced_filtering | TINYINT(1) NOT NULL DEFAULT 0 | Use <strong>Python</strong> filters to get Accounts; default 0 {depends_on=eval: doc.data_source === "Account Data"; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_hxqu | Column Break |  |
| section_break_ornw | Section Break |  |
| formula_description | HTML |  |
| filters_editor | HTML |  |
| column_break_asfe | Column Break |  |
| section_break_pvro | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_financial_report_row_name (name)

---

2.117 fiscal_year_company

Description: Fiscal Year Company — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\fiscal_year_company\fiscal_year_company.py`

Doc meta: `actions`=[] · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {ignore_user_permissions=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_fiscal_year_company_name (name)
- INDEX ix_fiscal_year_company_company (name, company)

---

2.118 item_tax_template_detail

Description: Item Tax Template Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\item_tax_template_detail\item_tax_template_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tax_type | VARCHAR(140) NOT NULL | FK → account |
| tax_rate | DECIMAL(18,6) | Tax Rate {read_only_depends_on=eval:doc.not_applicable} |
| not_applicable | TINYINT(1) NOT NULL DEFAULT 0 | Check if this tax is not applicable to items (distinct from 0% rate); default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_tax_template_detail_name (name)
- INDEX ix_item_tax_template_detail_tax_type (name, tax_type)

---

2.119 item_wise_tax_detail

Description: Item Wise Tax Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\item_wise_tax_detail\item_wise_tax_detail.py`

Doc meta: `actions`=[] · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_row | VARCHAR(140) NOT NULL | Item Row |
| tax_row | VARCHAR(140) NOT NULL | Tax Row |
| rate | DECIMAL(18,6) | Tax Rate |
| amount | DECIMAL(18,6) | Tax Amount |
| taxable_amount | DECIMAL(18,6) | Taxable Amount |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_wise_tax_detail_name (name)

---

2.120 journal_entry_account

Description: Journal Entry Account — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\journal_entry_account\journal_entry_account.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account {bold=1; columns=4; fetch_from=bank_account.account; oldfieldname=account; oldfieldtype=Link; print_width=250px; search_index=1; width=250px} |
| account_type | VARCHAR(140) | Account Type {print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center; If Income or Expense; default :Company {allow_on_submit=1; oldfieldname=cost_center; oldfieldtype=Link; print_hide=1; print_width=180px; width=180px} |
| party_type | VARCHAR(140) | FK → doctype {in_import_template=1; search_index=1} |
| party | VARCHAR(140) | FK via party_type {columns=2; in_import_template=1} |
| account_currency | VARCHAR(140) | FK → currency {print_hide=1; read_only=1} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate {precision=9; print_hide=1} |
| debit_in_account_currency | DECIMAL(18,6) | Debit {bold=1; columns=2; in_import_template=1; print_hide_if_no_value=1} |
| debit | DECIMAL(18,6) | Debit in Company Currency {bold=1; no_copy=1; oldfieldname=debit; oldfieldtype=Currency; print_hide=1; read_only=1} |
| credit_in_account_currency | DECIMAL(18,6) | Credit {bold=1; columns=2; in_import_template=1; print_hide_if_no_value=1} |
| credit | DECIMAL(18,6) | Credit in Company Currency {bold=1; no_copy=1; oldfieldname=credit; oldfieldtype=Currency; print_hide=1; read_only=1} |
| reference_type | VARCHAR(140) | one of: , Sales Invoice, Purchase Invoice, Journal Entry, Sales Order, Purchase Order, Expense Claim, Asset, Loan, Payroll Entry, Employee Advance, Exchange Rate Revaluation, Invoice Discounting, Fees, Full and Final Statement, Payment Entry, Bank Transaction {no_copy=1; search_index=1} |
| reference_name | VARCHAR(140) | FK via reference_type {no_copy=1; search_index=1} |
| reference_due_date | DATE | Reference Due Date {depends_on=eval:doc.reference_type&&!in_list(doc.reference_type, ['Expense Claim', 'Asset', 'Employee Loan', 'Employee Advance', 'Bank Transaction']); no_copy=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1} |
| is_advance | VARCHAR(140) | one of: No, Yes {no_copy=1; oldfieldname=is_advance; oldfieldtype=Select; print_hide=1} |
| user_remark | TEXT | User Remark {no_copy=1; print_hide=1} |
| against_account | TEXT | Against Account {no_copy=1; oldfieldname=against_account; oldfieldtype=Text; print_hide=1} |
| bank_account | VARCHAR(140) | FK → bank_account |
| reference_detail_no | VARCHAR(140) | Reference Detail No {no_copy=1} |
| advance_voucher_type | VARCHAR(140) | FK → doctype {no_copy=1; read_only=1; search_index=1} |
| advance_voucher_no | VARCHAR(140) | FK via advance_voucher_type {no_copy=1; read_only=1; search_index=1} |
| is_tax_withholding_account | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| currency_section | Section Break | Currency |
| column_break_10 | Column Break |  |
| sec_break1 | Section Break | Amount |
| col_break2 | Column Break |  |
| reference | Section Break | Reference |
| col_break3 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_journal_entry_account_name (name)
- INDEX ix_journal_entry_account_account (name, account)
- INDEX ix_journal_entry_account_account_search (account)
- INDEX ix_journal_entry_account_cost_center (name, cost_center)
- INDEX ix_journal_entry_account_party_type (name, party_type)
- INDEX ix_journal_entry_account_party_type_search (party_type)
- INDEX ix_journal_entry_account_account_currency (name, account_currency)
- INDEX ix_journal_entry_account_reference_type_search (reference_type)
- INDEX ix_journal_entry_account_reference_name_search (reference_name)
- INDEX ix_journal_entry_account_project (name, project)
- INDEX ix_journal_entry_account_bank_account (name, bank_account)
- INDEX ix_journal_entry_account_advance_voucher_type (name, advance_voucher_type)
- INDEX ix_journal_entry_account_advance_voucher_type_search (advance_voucher_type)
- INDEX ix_journal_entry_account_advance_voucher_no_search (advance_voucher_no)

---

2.121 journal_entry_template_account

Description: Journal Entry Template Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\journal_entry_template_account\journal_entry_template_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account |
| party_type | VARCHAR(140) | FK → doctype |
| party | VARCHAR(140) | FK via party_type |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_journal_entry_template_account_name (name)
- INDEX ix_journal_entry_template_account_account (name, account)
- INDEX ix_journal_entry_template_account_party_type (name, party_type)
- INDEX ix_journal_entry_template_account_cost_center (name, cost_center)
- INDEX ix_journal_entry_template_account_project (name, project)

---

2.122 ledger_health_monitor_company

Description: Ledger Health Monitor Company — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\ledger_health_monitor_company\ledger_health_monitor_company.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=modified · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ledger_health_monitor_company_name (name)
- INDEX ix_ledger_health_monitor_company_company (name, company)

---

2.123 ledger_merge_accounts

Description: Ledger Merge Accounts — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\ledger_merge_accounts\ledger_merge_accounts.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account {columns=4} |
| merged | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2; read_only=1} |
| account_name | VARCHAR(140) NOT NULL | Account Name {columns=4; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ledger_merge_accounts_name (name)
- INDEX ix_ledger_merge_accounts_account (name, account)

---

2.124 loyalty_point_entry_redemption

Description: Loyalty Point Entry Redemption — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\loyalty_point_entry_redemption\loyalty_point_entry_redemption.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_invoice | VARCHAR(140) | Sales Invoice |
| redemption_date | DATE | Redemption Date |
| redeemed_points | INT | Redeemed Points |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_loyalty_point_entry_redemption_name (name)

---

2.125 loyalty_program_collection

Description: Loyalty Program Collection — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\loyalty_program_collection\loyalty_program_collection.py`

Doc meta: `actions`=[] · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tier_name | VARCHAR(140) NOT NULL | Tier Name {columns=3} |
| min_spent | DECIMAL(18,6) | Minimum Total Spent {columns=3} |
| collection_factor | DECIMAL(18,6) NOT NULL | For how much spent = 1 Loyalty Point {columns=3} |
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
- UNIQUE INDEX uk_loyalty_program_collection_name (name)

---

2.126 mode_of_payment_account

Description: Mode of Payment Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\mode_of_payment_account\mode_of_payment_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| default_account | VARCHAR(140) | FK → account; Default account will be automatically updated in POS Invoice when this mode is selected. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_mode_of_payment_account_name (name)
- INDEX ix_mode_of_payment_account_company (name, company)
- INDEX ix_mode_of_payment_account_default_account (name, default_account)

---

2.127 monthly_distribution_percentage

Description: Monthly Distribution Percentage — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\monthly_distribution_percentage\monthly_distribution_percentage.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| month | VARCHAR(140) NOT NULL | Month {oldfieldname=month; oldfieldtype=Data; read_only=1} |
| percentage_allocation | DECIMAL(18,6) | Percentage Allocation {oldfieldname=percentage_allocation; oldfieldtype=Currency} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_monthly_distribution_percentage_name (name)

---

2.128 opening_invoice_creation_tool_item

Description: Opening Invoice Creation Tool Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\opening_invoice_creation_tool_item\opening_invoice_creation_tool_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| party_type | VARCHAR(140) | FK → doctype {read_only=1} |
| party | VARCHAR(140) | FK via party_type {mandatory_depends_on=eval: !parent.create_missing_party} |
| temporary_opening_account | VARCHAR(140) | FK → account |
| posting_date | DATE | default Today |
| due_date | DATE | default Today |
| item_name | VARCHAR(140) | default Opening Invoice Item |
| currency | VARCHAR(140) | FK → currency; Currency of the outstanding amount. Defaults to the Company currency. |
| outstanding_amount | DECIMAL(18,6) NOT NULL | default 0 |
| qty | VARCHAR(140) | Must be positive. If the unit rate would change the opening amount through rounding, the invoice uses quantity 1 and records this quantity in the description.; default 1 |
| cost_center | VARCHAR(140) | FK → cost_center |
| invoice_number | VARCHAR(140) | Reference number of the invoice from the previous system |
| supplier_invoice_no | VARCHAR(140) | Supplier Invoice No {depends_on=eval: parent.invoice_type == "Purchase"} |
| supplier_invoice_date | DATE | Supplier Invoice Date {depends_on=eval: parent.invoice_type == "Purchase"} |
| party_name | VARCHAR(140) | Party Name |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_4 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_opening_invoice_creation_tool_item_name (name)
- INDEX ix_opening_invoice_creation_tool_item_party_type (name, party_type)
- INDEX ix_opening_invoice_creation_tool_item_temporary_opening_account (name, temporary_opening_account)
- INDEX ix_opening_invoice_creation_tool_item_currency (name, currency)
- INDEX ix_opening_invoice_creation_tool_item_cost_center (name, cost_center)
- INDEX ix_opening_invoice_creation_tool_item_project (name, project)

---

2.129 overdue_payment

Description: Overdue Payment — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\overdue_payment\overdue_payment.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_term | VARCHAR(140) | FK → payment_term {columns=2; print_hide=1; read_only=1} |
| description | TEXT | Description {columns=2; fetch_from=payment_term.description; read_only=1} |
| due_date | DATE | Due Date {columns=2; read_only=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {read_only=1} |
| invoice_portion | DECIMAL(18,6) | Invoice Portion {columns=2; read_only=1} |
| payment_amount | DECIMAL(18,6) | Payment Amount {columns=2; read_only=1} |
| outstanding | DECIMAL(18,6) | Outstanding {fetch_from=payment_amount; read_only=1} |
| paid_amount | DECIMAL(18,6) | Paid Amount {depends_on=paid_amount} |
| discounted_amount | DECIMAL(18,6) | default 0 {depends_on=discounted_amount; print_hide=1; read_only=1} |
| sales_invoice | VARCHAR(140) NOT NULL | FK → sales_invoice {read_only=1} |
| payment_schedule | VARCHAR(140) | Payment Schedule {print_hide=1; read_only=1} |
| overdue_days | VARCHAR(140) | Overdue Days {read_only=1} |
| interest_from | DATE | Interest is charged from this date: the due date, or the date of the latest earlier dunning that has been paid {read_only=1} |
| dunning_level | INT | default 1 {read_only=1} |
| interest | DECIMAL(18,6) | Interest {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_15 | Section Break | Description |
| section_break_4 | Section Break |  |
| column_break_5 | Column Break |  |
| section_break_16 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_overdue_payment_name (name)
- INDEX ix_overdue_payment_payment_term (name, payment_term)
- INDEX ix_overdue_payment_mode_of_payment (name, mode_of_payment)
- INDEX ix_overdue_payment_sales_invoice (name, sales_invoice)

---

2.130 party_account

Description: Party Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\party_account\party_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {ignore_user_permissions=1} |
| account | VARCHAR(140) | FK → account |
| advance_account | VARCHAR(140) | FK → account |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_party_account_name (name)
- INDEX ix_party_account_company (name, company)
- INDEX ix_party_account_account (name, account)
- INDEX ix_party_account_advance_account (name, advance_account)

---

2.131 payment_entry_deduction

Description: Payment Entry Deduction — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_entry_deduction\payment_entry_deduction.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) NOT NULL | FK → account |
| cost_center | VARCHAR(140) NOT NULL | FK → cost_center {allow_on_submit=1; print_hide=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) |
| description | TEXT | Description |
| is_exchange_gain_loss | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.is_exchange_gain_loss; read_only=1} |
| dunning | VARCHAR(140) | FK → dunning {no_copy=1; print_hide=1; read_only=1} |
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
- UNIQUE INDEX uk_payment_entry_deduction_name (name)
- INDEX ix_payment_entry_deduction_account (name, account)
- INDEX ix_payment_entry_deduction_cost_center (name, cost_center)
- INDEX ix_payment_entry_deduction_dunning (name, dunning)

---

2.132 payment_entry_reference

Description: Payment Entry Reference — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_entry_reference\payment_entry_reference.py`
- class members (1): payment_request_outstanding [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype {columns=2; search_index=1} |
| reference_name | VARCHAR(140) NOT NULL | FK via reference_doctype {columns=3; in_global_search=1; search_index=1} |
| posting_date | DATE | Posting Date {columns=2; read_only=1} |
| due_date | DATE | Due Date {columns=2; read_only=1} |
| bill_no | VARCHAR(140) | Supplier Invoice No {no_copy=1; read_only=1} |
| total_amount | DECIMAL(18,6) | Grand Total {columns=2; print_hide=1; read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding {columns=2; read_only=1} |
| allocated_amount | DECIMAL(18,6) | Allocated {columns=2} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate {depends_on=eval:(doc.reference_doctype=='Purchase Invoice'); print_hide=1; read_only=1} |
| payment_term | VARCHAR(140) | FK → payment_term |
| exchange_gain_loss | DECIMAL(18,6) | Exchange Gain/Loss {depends_on=exchange_gain_loss; read_only=1} |
| account | VARCHAR(140) | FK → account |
| account_type | VARCHAR(140) | Account Type |
| payment_type | VARCHAR(140) | Payment Type |
| payment_request | VARCHAR(140) | FK → payment_request |
| payment_term_outstanding | DECIMAL(18,6) | Payment Term Outstanding {depends_on=eval: doc.payment_term; read_only=1} |
| payment_request_outstanding | DECIMAL(18,6) | Payment Request Outstanding {depends_on=eval: doc.payment_request && doc.payment_request_outstanding; is_virtual=1; read_only=1} |
| reconcile_effect_on | DATE | Reconcile Effect On {read_only=1} |
| advance_voucher_type | VARCHAR(140) | FK → doctype {columns=2; read_only=1} |
| advance_voucher_no | VARCHAR(140) | FK via advance_voucher_type {columns=2; read_only=1} |
| payment_term_discount | DECIMAL(18,6) | Discount applied in the reference document currency. {no_copy=1; read_only=1} |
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
- UNIQUE INDEX uk_payment_entry_reference_name (name)
- INDEX ix_payment_entry_reference_reference_doctype (name, reference_doctype)
- INDEX ix_payment_entry_reference_reference_doctype_search (reference_doctype)
- INDEX ix_payment_entry_reference_reference_name_search (reference_name)
- INDEX ix_payment_entry_reference_payment_term (name, payment_term)
- INDEX ix_payment_entry_reference_account (name, account)
- INDEX ix_payment_entry_reference_payment_request (name, payment_request)
- INDEX ix_payment_entry_reference_advance_voucher_type (name, advance_voucher_type)

---

2.133 payment_order_reference

Description: Payment Order Reference — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_order_reference\payment_order_reference.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_doctype | VARCHAR(140) NOT NULL | FK → doctype {read_only=1} |
| reference_name | VARCHAR(140) NOT NULL | FK via reference_doctype {read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {read_only=1} |
| supplier | VARCHAR(140) | FK → supplier {in_standard_filter=1; read_only=1} |
| payment_request | VARCHAR(140) | FK → payment_request {read_only=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {fetch_from=payment_request.mode_of_payment; read_only=1} |
| bank_account | VARCHAR(140) NOT NULL | FK → bank_account {read_only=1} |
| account | VARCHAR(140) | FK → account {read_only=1} |
| payment_reference | VARCHAR(140) | Payment Reference {no_copy=1; print_hide=1; read_only=1} |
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
- UNIQUE INDEX uk_payment_order_reference_name (name)
- INDEX ix_payment_order_reference_reference_doctype (name, reference_doctype)
- INDEX ix_payment_order_reference_supplier (name, supplier)
- INDEX ix_payment_order_reference_payment_request (name, payment_request)
- INDEX ix_payment_order_reference_mode_of_payment (name, mode_of_payment)
- INDEX ix_payment_order_reference_bank_account (name, bank_account)
- INDEX ix_payment_order_reference_account (name, account)

---

2.134 payment_reconciliation_allocation

Description: Payment Reconciliation Allocation — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_reconciliation_allocation\payment_reconciliation_allocation.py`
- class members (1): get_list [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| invoice_number | VARCHAR(140) NOT NULL | FK via invoice_type {read_only=1} |
| allocated_amount | DECIMAL(18,6) NOT NULL | Allocated Amount |
| difference_account | VARCHAR(140) | FK → account {read_only=1} |
| difference_amount | DECIMAL(18,6) | Difference Amount {read_only=1} |
| reference_name | VARCHAR(140) NOT NULL | FK via reference_type {read_only=1} |
| is_advance | VARCHAR(140) | Is Advance {read_only=1} |
| reference_type | VARCHAR(140) NOT NULL | FK → doctype {read_only=1} |
| invoice_type | VARCHAR(140) NOT NULL | FK → doctype {read_only=1} |
| unreconciled_amount | DECIMAL(18,6) | Unreconciled Amount {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| reference_row | VARCHAR(140) | Reference Row {read_only=1} |
| currency | VARCHAR(140) | FK → currency |
| exchange_rate | DECIMAL(18,6) | Exchange Rate {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| gain_loss_posting_date | DATE | Difference Posting Date |
| debit_or_credit_note_posting_date | DATE | Debit / Credit Note Posting Date |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_7 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_reconciliation_allocation_name (name)
- INDEX ix_payment_reconciliation_allocation_difference_account (name, difference_account)
- INDEX ix_payment_reconciliation_allocation_reference_type (name, reference_type)
- INDEX ix_payment_reconciliation_allocation_invoice_type (name, invoice_type)
- INDEX ix_payment_reconciliation_allocation_currency (name, currency)
- INDEX ix_payment_reconciliation_allocation_cost_center (name, cost_center)

---

2.135 payment_reconciliation_invoice

Description: Payment Reconciliation Invoice — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_reconciliation_invoice\payment_reconciliation_invoice.py`
- class members (1): get_list [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| invoice_type | VARCHAR(140) | one of: Sales Invoice, Purchase Invoice, Journal Entry {read_only=1} |
| invoice_number | VARCHAR(140) | FK via invoice_type {columns=4; read_only=1} |
| invoice_date | DATE | Invoice Date {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| outstanding_amount | DECIMAL(18,6) | Outstanding Amount {columns=4; read_only=1} |
| currency | VARCHAR(140) | FK → currency |
| exchange_rate | DECIMAL(18,6) | Exchange Rate |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_reconciliation_invoice_name (name)
- INDEX ix_payment_reconciliation_invoice_currency (name, currency)

---

2.136 payment_reconciliation_payment

Description: Payment Reconciliation Payment — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_reconciliation_payment\payment_reconciliation_payment.py`
- class members (1): get_list [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_type | VARCHAR(140) | FK → doctype {read_only=1} |
| reference_name | VARCHAR(140) | FK via reference_type {columns=4; read_only=1} |
| posting_date | DATE | Posting Date {read_only=1} |
| is_advance | VARCHAR(140) | Is Advance {read_only=1} |
| reference_row | VARCHAR(140) | Reference Row {read_only=1} |
| amount | DECIMAL(18,6) | Amount {columns=4; read_only=1} |
| currency | VARCHAR(140) | FK → currency |
| difference_amount | DECIMAL(18,6) | Difference Amount {read_only=1} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate |
| cost_center | VARCHAR(140) | FK → cost_center |
| remarks | TEXT | Remarks {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| sec_break1 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_reconciliation_payment_name (name)
- INDEX ix_payment_reconciliation_payment_reference_type (name, reference_type)
- INDEX ix_payment_reconciliation_payment_currency (name, currency)
- INDEX ix_payment_reconciliation_payment_cost_center (name, cost_center)

---

2.137 payment_reference

Description: Payment Reference — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_reference\payment_reference.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_term | VARCHAR(140) | FK → payment_term |
| description | TEXT | Description |
| due_date | DATE | Due Date |
| amount | DECIMAL(18,6) | Amount {precision=2} |
| currency | VARCHAR(140) | FK → currency {print_hide=1; read_only=1} |
| payment_schedule | VARCHAR(140) | FK → payment_schedule {allow_on_submit=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_fjhh | Section Break | Description |
| section_break_mjlv | Section Break |  |
| column_break_qghl | Column Break |  |
| column_break_lnjp | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_reference_name (name)
- INDEX ix_payment_reference_payment_term (name, payment_term)
- INDEX ix_payment_reference_currency (name, currency)
- INDEX ix_payment_reference_payment_schedule (name, payment_schedule)

---

2.138 payment_schedule

Description: Payment Schedule — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_schedule\payment_schedule.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_term | VARCHAR(140) | FK → payment_term {columns=2; print_hide=1} |
| description | TEXT | Description {columns=2; fetch_from=payment_term.description; fetch_if_empty=1} |
| due_date | DATE NOT NULL | Due Date {columns=2} |
| invoice_portion | DECIMAL(18,6) | Invoice Portion {columns=2; print_hide=1} |
| payment_amount | DECIMAL(18,6) NOT NULL | Payment Amount {columns=2} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment |
| paid_amount | DECIMAL(18,6) | Paid Amount {depends_on=paid_amount} |
| discounted_amount | DECIMAL(18,6) | default 0 {depends_on=discounted_amount; read_only=1} |
| outstanding | DECIMAL(18,6) | Outstanding {fetch_from=payment_amount; read_only=1} |
| discount_date | DATE | Discount Date {depends_on=discount; mandatory_depends_on=discount} |
| discount_type | VARCHAR(140) | one of: Percentage, Amount; default Percentage {fetch_from=payment_term.discount_type} |
| discount | DECIMAL(18,6) | Discount {fetch_from=payment_term.discount} |
| base_payment_amount | DECIMAL(18,6) | Payment Amount (Company Currency) |
| base_outstanding | DECIMAL(18,6) | Outstanding (Company Currency) {read_only=1} |
| base_paid_amount | DECIMAL(18,6) | Paid Amount (Company Currency) {depends_on=base_paid_amount; read_only=1} |
| due_date_based_on | VARCHAR(140) | one of: , Day(s) after invoice date, Day(s) after the end of the invoice month, Month(s) after the end of the invoice month {read_only=1} |
| credit_days | INT | Credit Days {depends_on=eval:in_list(['Day(s) after invoice date', 'Day(s) after the end of the invoice month'], doc.due_date_based_on); non_negative=1; read_only=1} |
| credit_months | INT | Credit Months {depends_on=eval:doc.due_date_based_on=='Month(s) after the end of the invoice month'; non_negative=1; read_only=1} |
| discount_validity_based_on | VARCHAR(140) | one of: , Day(s) after invoice date, Day(s) after the end of the invoice month, Month(s) after the end of the invoice month {depends_on=discount; read_only=1} |
| discount_validity | INT | Discount Validity {depends_on=discount_validity_based_on; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| column_break_5 | Column Break |  |
| section_break_9 | Section Break |  |
| section_break_15 | Section Break | Description |
| section_break_6 | Section Break |  |
| column_break_9 | Column Break |  |
| section_break_4 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_schedule_name (name)
- INDEX ix_payment_schedule_payment_term (name, payment_term)
- INDEX ix_payment_schedule_mode_of_payment (name, mode_of_payment)

---

2.139 payment_terms_template_detail

Description: Payment Terms Template Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\payment_terms_template_detail\payment_terms_template_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payment_term | VARCHAR(140) | FK → payment_term {columns=2; in_import_template=1} |
| description | TEXT | Description {columns=2; fetch_from=payment_term.description} |
| invoice_portion | DECIMAL(18,6) NOT NULL | Invoice Portion (%) {columns=2; fetch_from=payment_term.invoice_portion; fetch_if_empty=1} |
| due_date_based_on | VARCHAR(140) NOT NULL | one of: Day(s) after invoice date, Day(s) after the end of the invoice month, Month(s) after the end of the invoice month {columns=2; fetch_from=payment_term.due_date_based_on; fetch_if_empty=1} |
| credit_days | INT | default 0 {columns=2; depends_on=eval:in_list(['Day(s) after invoice date', 'Day(s) after the end of the invoice month'], doc.due_date_based_on); fetch_from=payment_term.credit_days; fetch_if_empty=1; in_import_template=1; non_negative=1} |
| credit_months | INT | default 0 {depends_on=eval:doc.due_date_based_on=='Month(s) after the end of the invoice month'; fetch_from=payment_term.credit_months; fetch_if_empty=1; non_negative=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {fetch_from=payment_term.mode_of_payment} |
| discount_type | VARCHAR(140) | one of: Percentage, Amount; default Percentage {fetch_from=payment_term.discount_type; fetch_if_empty=1} |
| discount | DECIMAL(18,6) | Discount {fetch_from=payment_term.discount; fetch_if_empty=1} |
| discount_validity_based_on | VARCHAR(140) | one of: Day(s) after invoice date, Day(s) after the end of the invoice month, Month(s) after the end of the invoice month; default Day(s) after invoice date {depends_on=discount; fetch_from=payment_term.discount_validity_based_on; fetch_if_empty=1} |
| discount_validity | INT | Discount Validity {depends_on=discount; fetch_from=payment_term.discount_validity; fetch_if_empty=1; mandatory_depends_on=discount} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_8 | Section Break | Discount Settings |
| column_break_11 | Column Break |  |
| section_break_13 | Section Break | Description |
| section_break_4 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payment_terms_template_detail_name (name)
- INDEX ix_payment_terms_template_detail_payment_term (name, payment_term)
- INDEX ix_payment_terms_template_detail_mode_of_payment (name, mode_of_payment)

---

2.140 pegged_currency_details

Description: Pegged Currency Details — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pegged_currency_details\pegged_currency_details.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| source_currency | VARCHAR(140) | FK → currency |
| pegged_exchange_rate | VARCHAR(140) | Exchange Rate |
| pegged_against | VARCHAR(140) | FK → currency |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pegged_currency_details_name (name)
- INDEX ix_pegged_currency_details_source_currency (name, source_currency)
- INDEX ix_pegged_currency_details_pegged_against (name, pegged_against)

---

2.141 pos_closing_entry_detail

Description: POS Closing Entry Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_closing_entry_detail\pos_closing_entry_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| mode_of_payment | VARCHAR(140) NOT NULL | FK → mode_of_payment |
| expected_amount | DECIMAL(18,6) | Expected Amount {read_only=1} |
| difference | DECIMAL(18,6) | Difference {read_only=1} |
| opening_amount | DECIMAL(18,6) NOT NULL | Opening Amount {read_only=1} |
| closing_amount | DECIMAL(18,6) NOT NULL | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_closing_entry_detail_name (name)
- INDEX ix_pos_closing_entry_detail_mode_of_payment (name, mode_of_payment)

---

2.142 pos_closing_entry_taxes

Description: POS Closing Entry Taxes — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_closing_entry_taxes\pos_closing_entry_taxes.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| account_head | VARCHAR(140) | FK → account {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_closing_entry_taxes_name (name)
- INDEX ix_pos_closing_entry_taxes_account_head (name, account_head)

---

2.143 pos_customer_group

Description: POS Customer Group — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_customer_group\pos_customer_group.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer_group | VARCHAR(140) NOT NULL | FK → customer_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_customer_group_name (name)
- INDEX ix_pos_customer_group_customer_group (name, customer_group)

---

2.144 pos_field

Description: POS Field — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_field\pos_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) | Fieldname |
| fieldtype | VARCHAR(140) | Fieldtype {read_only=1} |
| label | VARCHAR(140) | Label {read_only=1} |
| options | TEXT | Options {read_only=1} |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| default_value | VARCHAR(140) | Default Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_7 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_field_name (name)

---

2.145 pos_invoice_item

Description: POS Invoice Item — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_invoice_item\pos_invoice_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) | Barcode {print_hide=1} |
| item_code | VARCHAR(140) | FK → item {bold=1; columns=4; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| is_product_bundle | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle {depends_on=eval:doc.is_product_bundle; read_only_depends_on=eval:doc.so_detail} |
| item_name | VARCHAR(140) NOT NULL | Item Name {in_global_search=1; oldfieldname=item_name; oldfieldtype=Data; print_hide=1} |
| customer_item_code | VARCHAR(140) | Customer's Item Code {print_hide=1; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=200px; width=200px} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | Brand Name {oldfieldname=brand; oldfieldtype=Data; print_hide=1} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) | Quantity {bold=1; columns=2; oldfieldname=qty; oldfieldtype=Currency} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {precision=9; print_hide=1} |
| stock_qty | DECIMAL(18,6) | Qty as per Stock UOM {no_copy=1; print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {oldfieldname=ref_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {oldfieldname=base_ref_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| discount_percentage | DECIMAL(18,6) | Discount (%) on Price List Rate with Margin {depends_on=price_list_rate; oldfieldname=adj_rate; oldfieldtype=Float; precision=2; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate {bold=1; columns=2; oldfieldname=export_rate; oldfieldtype=Currency} |
| amount | DECIMAL(18,6) NOT NULL | Amount {columns=2; oldfieldname=export_amount; oldfieldtype=Currency; read_only=1} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=basic_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| income_account | VARCHAR(140) NOT NULL | FK → account {oldfieldname=income_account; oldfieldtype=Link; print_hide=1; print_width=120px; width=120px} |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| asset | VARCHAR(140) | FK → asset {no_copy=1} |
| finance_book | VARCHAR(140) | FK → finance_book {depends_on=asset} |
| expense_account | VARCHAR(140) | FK → account {print_hide=1; width=120px} |
| deferred_revenue_account | VARCHAR(140) | FK → account {depends_on=enable_deferred_revenue} |
| service_stop_date | DATE | Service Stop Date {allow_on_submit=1; depends_on=enable_deferred_revenue; no_copy=1} |
| enable_deferred_revenue | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| service_start_date | DATE | Service Start Date {depends_on=enable_deferred_revenue; no_copy=1} |
| service_end_date | DATE | Service End Date {depends_on=enable_deferred_revenue; no_copy=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1; read_only=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom {print_hide=1; read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=warehouse; oldfieldtype=Link; print_hide=1} |
| target_warehouse | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1; no_copy=1; print_hide=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; print_hide=1} |
| incoming_rate | DECIMAL(18,6) | Incoming Rate (Costing) {depends_on=eval:parent.is_return && parent.update_stock && !parent.return_against; no_copy=1; non_negative=1; print_hide=1} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1; oldfieldname=serial_no; oldfieldtype=Small Text} |
| item_tax_rate | TEXT | Item Tax Rate {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1} |
| actual_batch_qty | DECIMAL(18,6) | Available Batch Qty at Warehouse {allow_on_submit=1; no_copy=1; print_hide=1; print_width=150px; read_only=1; width=150px} |
| actual_qty | DECIMAL(18,6) | Available Qty at Warehouse {allow_on_submit=1; oldfieldname=actual_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {no_copy=1; oldfieldname=sales_order; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| so_detail | VARCHAR(140) | Sales Order Item {no_copy=1; oldfieldname=so_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| delivery_note | VARCHAR(140) | FK → delivery_note {no_copy=1; oldfieldname=delivery_note; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| dn_detail | VARCHAR(140) | Delivery Note Item {no_copy=1; oldfieldname=dn_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| delivered_qty | DECIMAL(18,6) | Delivered Qty {oldfieldname=delivered_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| cost_center | VARCHAR(140) NOT NULL | FK → cost_center; default :Company {oldfieldname=cost_center; oldfieldtype=Link; print_hide=1; print_width=120px; width=120px} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; print_hide=1; report_hide=1} |
| project | VARCHAR(140) | FK → project |
| pos_invoice_item | VARCHAR(140) | POS Invoice Item {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| grant_commission | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.grant_commission; read_only=1} |
| has_item_scanned | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=barcode; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.serial_and_batch_bundle; no_copy=1; print_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (30) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| description_section | Section Break | Description |
| image_section | Section Break | Image |
| quantity_and_rate | Section Break |  |
| col_break2 | Column Break |  |
| section_break_17 | Section Break |  |
| discount_and_margin | Section Break | Discount and Margin |
| column_break_19 | Column Break |  |
| section_break1 | Section Break |  |
| col_break3 | Column Break |  |
| section_break_21 | Section Break |  |
| column_break_24 | Column Break |  |
| drop_ship | Section Break | Drop Ship |
| accounting | Section Break | Accounting Details |
| col_break4 | Column Break |  |
| deferred_revenue | Section Break | Deferred Revenue |
| column_break_50 | Column Break |  |
| section_break_18 | Section Break | Item Weight Details |
| column_break_21 | Column Break |  |
| warehouse_and_reference | Section Break | Stock Details |
| col_break5 | Column Break |  |
| edit_references | Section Break | References |
| column_break_74 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_54 | Section Break |  |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_tlhi | Section Break |  |
| column_break_ciit | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_invoice_item_name (name)
- INDEX ix_pos_invoice_item_item_code (name, item_code)
- INDEX ix_pos_invoice_item_item_code_search (item_code)
- INDEX ix_pos_invoice_item_product_bundle (name, product_bundle)
- INDEX ix_pos_invoice_item_item_group (name, item_group)
- INDEX ix_pos_invoice_item_stock_uom (name, stock_uom)
- INDEX ix_pos_invoice_item_uom (name, uom)
- INDEX ix_pos_invoice_item_item_tax_template (name, item_tax_template)
- INDEX ix_pos_invoice_item_income_account (name, income_account)
- INDEX ix_pos_invoice_item_asset (name, asset)
- INDEX ix_pos_invoice_item_finance_book (name, finance_book)
- INDEX ix_pos_invoice_item_expense_account (name, expense_account)
- INDEX ix_pos_invoice_item_deferred_revenue_account (name, deferred_revenue_account)
- INDEX ix_pos_invoice_item_weight_uom (name, weight_uom)
- INDEX ix_pos_invoice_item_warehouse (name, warehouse)
- INDEX ix_pos_invoice_item_target_warehouse (name, target_warehouse)
- INDEX ix_pos_invoice_item_quality_inspection (name, quality_inspection)
- INDEX ix_pos_invoice_item_batch_no (name, batch_no)
- INDEX ix_pos_invoice_item_sales_order (name, sales_order)
- INDEX ix_pos_invoice_item_sales_order_search (sales_order)
- INDEX ix_pos_invoice_item_so_detail_search (so_detail)
- INDEX ix_pos_invoice_item_delivery_note (name, delivery_note)
- INDEX ix_pos_invoice_item_delivery_note_search (delivery_note)
- INDEX ix_pos_invoice_item_dn_detail_search (dn_detail)
- INDEX ix_pos_invoice_item_cost_center (name, cost_center)
- INDEX ix_pos_invoice_item_project (name, project)
- INDEX ix_pos_invoice_item_serial_and_batch_bundle (name, serial_and_batch_bundle)

---

2.146 pos_invoice_reference

Description: POS Invoice Reference — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_invoice_reference\pos_invoice_reference.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| pos_invoice | VARCHAR(140) NOT NULL | FK → pos_invoice |
| customer | VARCHAR(140) NOT NULL | FK → customer {fetch_from=pos_invoice.customer; read_only=1} |
| posting_date | DATE NOT NULL | Date {fetch_from=pos_invoice.posting_date} |
| grand_total | DECIMAL(18,6) NOT NULL | Amount {fetch_from=pos_invoice.grand_total} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=pos_invoice.is_return; read_only=1} |
| return_against | VARCHAR(140) | FK → pos_invoice {fetch_from=pos_invoice.return_against; read_only=1} |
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
- UNIQUE INDEX uk_pos_invoice_reference_name (name)
- INDEX ix_pos_invoice_reference_pos_invoice (name, pos_invoice)
- INDEX ix_pos_invoice_reference_customer (name, customer)
- INDEX ix_pos_invoice_reference_return_against (name, return_against)

---

2.147 pos_item_group

Description: POS Item Group — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_item_group\pos_item_group.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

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
- UNIQUE INDEX uk_pos_item_group_name (name)
- INDEX ix_pos_item_group_item_group (name, item_group)

---

2.148 pos_opening_entry_detail

Description: POS Opening Entry Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_opening_entry_detail\pos_opening_entry_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| mode_of_payment | VARCHAR(140) NOT NULL | FK → mode_of_payment |
| opening_amount | DECIMAL(18,6) NOT NULL | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_opening_entry_detail_name (name)
- INDEX ix_pos_opening_entry_detail_mode_of_payment (name, mode_of_payment)

---

2.149 pos_payment_method

Description: POS Payment Method — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_payment_method\pos_payment_method.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.doctype == 'POS Profile'} |
| mode_of_payment | VARCHAR(140) NOT NULL | FK → mode_of_payment |
| allow_in_returns | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_payment_method_name (name)
- INDEX ix_pos_payment_method_mode_of_payment (name, mode_of_payment)

---

2.150 pos_profile_user

Description: POS Profile User — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_profile_user\pos_profile_user.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| user | VARCHAR(140) | FK → user |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_profile_user_name (name)
- INDEX ix_pos_profile_user_user (name, user)

---

2.151 pos_search_fields

Description: POS Search Fields — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pos_search_fields\pos_search_fields.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) | Fieldname {read_only=1} |
| field | VARCHAR(140) NOT NULL | Field |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pos_search_fields_name (name)

---

2.152 pricing_rule_brand

Description: Pricing Rule Brand — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pricing_rule_brand\pricing_rule_brand.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| brand | VARCHAR(140) | FK → brand {depends_on=eval:parent.apply_on == 'Brand'; search_index=1} |
| uom | VARCHAR(140) | FK → uom |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pricing_rule_brand_name (name)
- INDEX ix_pricing_rule_brand_brand (name, brand)
- INDEX ix_pricing_rule_brand_brand_search (brand)
- INDEX ix_pricing_rule_brand_uom (name, uom)

---

2.153 pricing_rule_detail

Description: Pricing Rule Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pricing_rule_detail\pricing_rule_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| pricing_rule | VARCHAR(140) | FK → pricing_rule {read_only=1} |
| item_code | VARCHAR(140) | Item Code {read_only=1} |
| margin_type | VARCHAR(140) | Margin Type {read_only=1} |
| rate_or_discount | VARCHAR(140) | Rate or Discount {read_only=1} |
| child_docname | VARCHAR(140) | Child Docname {no_copy=1; print_hide=1; read_only=1} |
| rule_applied | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pricing_rule_detail_name (name)
- INDEX ix_pricing_rule_detail_pricing_rule (name, pricing_rule)

---

2.154 pricing_rule_item_code

Description: Pricing Rule Item Code — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pricing_rule_item_code\pricing_rule_item_code.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {depends_on=eval:parent.apply_on == 'Item Code'; search_index=1} |
| uom | VARCHAR(140) | FK → uom |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pricing_rule_item_code_name (name)
- INDEX ix_pricing_rule_item_code_item_code (name, item_code)
- INDEX ix_pricing_rule_item_code_item_code_search (item_code)
- INDEX ix_pricing_rule_item_code_uom (name, uom)

---

2.155 pricing_rule_item_group

Description: Pricing Rule Item Group — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\pricing_rule_item_group\pricing_rule_item_group.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_group | VARCHAR(140) | FK → item_group {depends_on=eval:parent.apply_on == 'Item Group'; search_index=1} |
| uom | VARCHAR(140) | FK → uom |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pricing_rule_item_group_name (name)
- INDEX ix_pricing_rule_item_group_item_group (name, item_group)
- INDEX ix_pricing_rule_item_group_item_group_search (item_group)
- INDEX ix_pricing_rule_item_group_uom (name, uom)

---

2.156 process_payment_reconciliation_log_allocations

Description: Process Payment Reconciliation Log Allocations — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_payment_reconciliation_log_allocations\process_payment_reconciliation_log_allocations.py`

Doc meta: `actions`=[] · `default_view`=List · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_type | VARCHAR(140) NOT NULL | FK → doctype {read_only=1} |
| reference_name | VARCHAR(140) NOT NULL | FK via reference_type {read_only=1} |
| reference_row | VARCHAR(140) | Reference Row {read_only=1} |
| invoice_type | VARCHAR(140) NOT NULL | FK → doctype {read_only=1} |
| invoice_number | VARCHAR(140) NOT NULL | FK via invoice_type {read_only=1} |
| allocated_amount | DECIMAL(18,6) NOT NULL | Allocated Amount |
| unreconciled_amount | DECIMAL(18,6) | Unreconciled Amount {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| is_advance | VARCHAR(140) | Is Advance {read_only=1} |
| difference_amount | DECIMAL(18,6) | Difference Amount {read_only=1} |
| difference_account | VARCHAR(140) | FK → account {read_only=1} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate {read_only=1} |
| currency | VARCHAR(140) | FK → currency |
| reconciled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| gain_loss_posting_date | DATE | Difference Posting Date |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_7 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_payment_reconciliation_log_allocations_name (name)
- INDEX ix_process_payment_reconciliation_log_allocations_reference_type (name, reference_type)
- INDEX ix_process_payment_reconciliation_log_allocations_invoice_type (name, invoice_type)
- INDEX ix_process_payment_reconciliation_log_allocations_difference_account (name, difference_account)
- INDEX ix_process_payment_reconciliation_log_allocations_currency (name, currency)

---

2.157 process_period_closing_voucher_detail

Description: Process Period Closing Voucher Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_period_closing_voucher_detail\process_period_closing_voucher_detail.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| processing_date | DATE | Processing Date |
| status | VARCHAR(140) | one of: Queued, Running, Paused, Completed, Cancelled; default Queued |
| closing_balance | JSON | Closing Balance |
| report_type | VARCHAR(140) | one of: Profit and Loss, Balance Sheet; default Profit and Loss |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_period_closing_voucher_detail_name (name)

---

2.158 process_statement_of_accounts_cc

Description: Process Statement Of Accounts CC — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_statement_of_accounts_cc\process_statement_of_accounts_cc.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cc | VARCHAR(140) | FK → user |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_statement_of_accounts_cc_name (name)
- INDEX ix_process_statement_of_accounts_cc_cc (name, cc)

---

2.159 process_statement_of_accounts_customer

Description: Process Statement Of Accounts Customer — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\process_statement_of_accounts_customer\process_statement_of_accounts_customer.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer | VARCHAR(140) NOT NULL | FK → customer |
| billing_email | VARCHAR(140) | Billing Email |
| customer_name | VARCHAR(140) | Customer Name {fetch_from=customer.customer_name; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| primary_email | Read Only | Primary Contact Email |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_process_statement_of_accounts_customer_name (name)
- INDEX ix_process_statement_of_accounts_customer_customer (name, customer)

---

2.160 promotional_scheme_price_discount

Description: Promotional Scheme Price Discount — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\promotional_scheme_price_discount\promotional_scheme_price_discount.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| rule_description | TEXT NOT NULL | Rule Description {no_copy=1} |
| min_qty | DECIMAL(18,6) | default 0 {columns=1} |
| max_qty | DECIMAL(18,6) | default 0 {columns=1} |
| min_amount | DECIMAL(18,6) | default 0 |
| max_amount | DECIMAL(18,6) | default 0 |
| rate_or_discount | VARCHAR(140) | one of: , Rate, Discount Percentage, Discount Amount; default Discount Percentage |
| rate | DECIMAL(18,6) | Rate {columns=2; depends_on=eval:doc.rate_or_discount=="Rate"} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=eval:doc.rate_or_discount=="Discount Amount"} |
| discount_percentage | DECIMAL(18,6) | Discount Percentage {depends_on=eval:doc.rate_or_discount=="Discount Percentage"} |
| for_price_list | VARCHAR(140) | FK → price_list {depends_on=eval:doc.rate_or_discount!="Rate"} |
| warehouse | VARCHAR(140) | FK → warehouse |
| threshold_percentage | DECIMAL(18,6) | Threshold for Suggestion |
| validate_applied_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| priority | VARCHAR(140) | one of: , 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 |
| apply_multiple_pricing_rules | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=priority} |
| apply_discount_on_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(['Discount Percentage', 'Discount Amount'], doc.rate_or_discount) && doc.apply_multiple_pricing_rules} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_2 | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_10 | Column Break |  |
| section_break_11 | Section Break |  |
| column_break_14 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_promotional_scheme_price_discount_name (name)
- INDEX ix_promotional_scheme_price_discount_for_price_list (name, for_price_list)
- INDEX ix_promotional_scheme_price_discount_warehouse (name, warehouse)

---

2.161 promotional_scheme_product_discount

Description: Promotional Scheme Product Discount — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\promotional_scheme_product_discount\promotional_scheme_product_discount.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| rule_description | TEXT NOT NULL | Rule Description {no_copy=1} |
| min_qty | DECIMAL(18,6) | default 0 |
| max_qty | DECIMAL(18,6) | default 0 |
| min_amount | DECIMAL(18,6) | default 0 |
| max_amount | DECIMAL(18,6) | default 0 |
| same_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!parent.mixed_conditions} |
| free_item | VARCHAR(140) | FK → item {depends_on=eval:!doc.same_item \|\| parent.mixed_conditions} |
| free_qty | DECIMAL(18,6) | Qty |
| free_item_uom | VARCHAR(140) | FK → uom |
| free_item_rate | DECIMAL(18,6) | Rate |
| warehouse | VARCHAR(140) | FK → warehouse |
| threshold_percentage | DECIMAL(18,6) | Threshold for Suggestion |
| priority | VARCHAR(140) | one of: , 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 |
| apply_multiple_pricing_rules | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_recursive | TINYINT(1) NOT NULL DEFAULT 0 | Discounts to be applied in sequential ranges like buy 1 get 1, buy 2 get 2, buy 3 get 3 and so on; default 0 |
| recurse_for | DECIMAL(18,6) | Give free item for every N quantity; default 0 {depends_on=is_recursive; mandatory_depends_on=is_recursive} |
| apply_recursion_over | DECIMAL(18,6) | Qty for which recursion isn't applicable.; default 0 {depends_on=is_recursive; mandatory_depends_on=is_recursive} |
| round_free_qty | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_1 | Section Break |  |
| column_break_3 | Column Break |  |
| section_break_6 | Section Break | Free Item |
| column_break_9 | Column Break |  |
| section_break_12 | Section Break |  |
| column_break_15 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_promotional_scheme_product_discount_name (name)
- INDEX ix_promotional_scheme_product_discount_free_item (name, free_item)
- INDEX ix_promotional_scheme_product_discount_free_item_uom (name, free_item_uom)
- INDEX ix_promotional_scheme_product_discount_warehouse (name, warehouse)

---

2.162 psoa_cost_center

Description: PSOA Cost Center — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\psoa_cost_center\psoa_cost_center.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cost_center_name | VARCHAR(140) NOT NULL | FK → cost_center |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_psoa_cost_center_name (name)
- INDEX ix_psoa_cost_center_cost_center_name (name, cost_center_name)

---

2.163 psoa_project

Description: PSOA Project — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\psoa_project\psoa_project.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| project_name | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_psoa_project_name (name)
- INDEX ix_psoa_project_project_name (name, project_name)

---

2.164 purchase_invoice_advance

Description: Purchase Invoice Advance — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\purchase_invoice_advance\purchase_invoice_advance.py`

Doc meta: `actions`=[] · `document_type`=Document · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_type | VARCHAR(140) | FK → doctype {no_copy=1; oldfieldname=journal_voucher; oldfieldtype=Link; print_width=180px; read_only=1; width=180px} |
| reference_name | VARCHAR(140) | FK via reference_type {columns=2; no_copy=1; read_only=1} |
| remarks | TEXT | Remarks {columns=2; no_copy=1; oldfieldname=remarks; oldfieldtype=Small Text; print_width=150px; read_only=1; width=150px} |
| reference_row | VARCHAR(140) | Reference Row {no_copy=1; oldfieldname=jv_detail_no; oldfieldtype=Date; print_hide=1; print_width=80px; read_only=1; width=80px} |
| advance_amount | DECIMAL(18,6) | Advance Amount {columns=2; no_copy=1; oldfieldname=advance_amount; oldfieldtype=Currency; print_width=100px; read_only=1; width=100px} |
| allocated_amount | DECIMAL(18,6) | Allocated Amount {columns=2; no_copy=1; oldfieldname=allocated_amount; oldfieldtype=Currency; print_width=100px; width=100px} |
| exchange_gain_loss | DECIMAL(18,6) | Exchange Gain/Loss {depends_on=exchange_gain_loss; read_only=1} |
| ref_exchange_rate | DECIMAL(18,6) | Reference Exchange Rate {depends_on=exchange_gain_loss; non_negative=1; read_only=1} |
| difference_posting_date | DATE | Difference Posting Date {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_invoice_advance_name (name)
- INDEX ix_purchase_invoice_advance_reference_type (name, reference_type)

---

2.165 purchase_invoice_item

Description: Purchase Invoice Item — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\purchase_invoice_item\purchase_invoice_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {bold=1; columns=3; in_import_template=1; oldfieldname=item_code; oldfieldtype=Link; print_hide=1; search_index=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {fetch_from=item_code.item_name; fetch_if_empty=1; oldfieldname=item_name; oldfieldtype=Data} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| received_qty | DECIMAL(18,6) | Received Qty {no_copy=1; print_hide=1; read_only=1} |
| qty | DECIMAL(18,6) NOT NULL | Accepted Qty {bold=1; columns=2; oldfieldname=qty; oldfieldtype=Currency} |
| rejected_qty | DECIMAL(18,6) | Rejected Qty {print_hide=1} |
| stock_uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; print_hide=1; read_only=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom {print_hide=1} |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; precision=9; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) NOT NULL | Accepted Qty in Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {print_hide=1} |
| discount_percentage | DECIMAL(18,6) | Discount on Price List Rate (%) {depends_on=price_list_rate; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate; print_hide=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate {bold=1; columns=3; oldfieldname=import_rate; oldfieldtype=Currency} |
| amount | DECIMAL(18,6) NOT NULL | Amount {columns=2; oldfieldname=import_amount; oldfieldtype=Currency; read_only=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom {print_hide=1} |
| warehouse | VARCHAR(140) | FK → warehouse {print_hide=1} |
| rejected_warehouse | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1} |
| batch_no | VARCHAR(140) | FK → batch {search_index=1} |
| serial_no | TEXT | Serial No {no_copy=1} |
| rejected_serial_no | TEXT | Rejected Serial No {no_copy=1; print_hide=1} |
| expense_account | VARCHAR(140) | FK → account {allow_on_submit=1; oldfieldname=expense_head; oldfieldtype=Link; print_hide=1; print_width=120px; width=120px} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1; print_hide=1; search_index=1} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {allow_on_submit=1; depends_on=eval:!doc.is_fixed_asset; oldfieldname=cost_center; oldfieldtype=Link; print_hide=1; print_width=120px; width=120px} |
| deferred_expense_account | VARCHAR(140) | FK → account {depends_on=enable_deferred_expense} |
| service_stop_date | DATE | Service Stop Date {allow_on_submit=1; depends_on=enable_deferred_expense; no_copy=1} |
| enable_deferred_expense | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| service_start_date | DATE | Service Start Date {depends_on=enable_deferred_expense; no_copy=1} |
| service_end_date | DATE | Service End Date {depends_on=enable_deferred_expense; no_copy=1} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.update_stock; no_copy=1; print_hide=1} |
| brand | VARCHAR(140) | FK → brand {print_hide=1} |
| item_group | VARCHAR(140) | FK → item_group {fetch_from=item_code.item_group; fetch_if_empty=1; print_hide=1; read_only=1} |
| item_tax_rate | TEXT | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1; report_hide=1} |
| item_tax_amount | DECIMAL(18,6) | Item Tax Amount Included in Value {no_copy=1; print_hide=1; print_width=150px; read_only=1; width=150px} |
| purchase_order | VARCHAR(140) | FK → purchase_order {no_copy=1; oldfieldname=purchase_order; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| include_exploded_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.is_subcontracted; print_hide=1; read_only=1} |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.is_fixed_asset; no_copy=1; print_hide=1; read_only=1} |
| asset_location | VARCHAR(140) | FK → location {depends_on=is_fixed_asset; print_hide=1} |
| po_detail | VARCHAR(140) | Purchase Order Item {no_copy=1; oldfieldname=po_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| purchase_receipt | VARCHAR(140) | FK → purchase_receipt {no_copy=1; oldfieldname=purchase_receipt; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; print_hide=1; report_hide=1} |
| pr_detail | VARCHAR(140) | Purchase Receipt Detail {no_copy=1; oldfieldname=pr_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| rm_supp_cost | DECIMAL(18,6) | Raw Materials Supplied Cost {no_copy=1; print_hide=1; read_only=1} |
| landed_cost_voucher_amount | DECIMAL(18,6) | Landed Cost Voucher Amount {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number |
| asset_category | VARCHAR(140) | FK → asset_category {depends_on=is_fixed_asset; fetch_from=item_code.asset_category; print_hide=1; read_only=1} |
| from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:parent.is_internal_supplier; ignore_user_permissions=1} |
| purchase_invoice_item | VARCHAR(140) | Purchase Invoice Item {depends_on=eval:parent.update_stock == 1; ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| sales_invoice_item | VARCHAR(140) | Sales Invoice Item {no_copy=1; print_hide=1; read_only=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle; Product Bundle version this row was packed from {read_only=1} |
| apply_tds | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {print_hide=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| rejected_serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| wip_composite_asset | VARCHAR(140) | FK → asset {print_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| material_request | VARCHAR(140) | FK → material_request {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| material_request_item | VARCHAR(140) | Material Request Item {no_copy=1; oldfieldname=pr_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| sales_incoming_rate | DECIMAL(18,6) | Valuation rate for the item as per Sales Invoice (Only for Internal Transfers) {no_copy=1; print_hide=1} |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount {print_hide=1} |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {print_hide=1} |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (35) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| description_section | Section Break | Description |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| sec_break1 | Section Break |  |
| col_break3 | Column Break |  |
| sec_break2 | Section Break |  |
| col_break4 | Column Break |  |
| section_break_22 | Section Break |  |
| column_break_25 | Column Break |  |
| item_weight_details | Section Break | Item Weight Details |
| column_break_38 | Column Break |  |
| warehouse_section | Section Break | Warehouse |
| col_br_wh | Column Break |  |
| accounting | Section Break | Accounting |
| col_break5 | Column Break |  |
| deferred_expense_section | Section Break | Deferred Expense |
| column_break_58 | Column Break |  |
| reference | Section Break | Reference |
| col_break6 | Column Break |  |
| section_break_82 | Section Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| manufacture_details | Section Break | Manufacture |
| column_break_13 | Column Break |  |
| col_break7 | Column Break |  |
| section_break_26 | Section Break | Discount and Margin |
| column_break_30 | Column Break |  |
| add_serial_batch_bundle | Button | Add Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| rejected_serial_batch_entries_section | Section Break | Rejected Serial / Batch Entries |
| rejected_serial_batch_entries_html | HTML |  |
| section_break_rqbe | Section Break |  |
| column_break_vbbb | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_invoice_item_name (name)
- INDEX ix_purchase_invoice_item_item_code (name, item_code)
- INDEX ix_purchase_invoice_item_item_code_search (item_code)
- INDEX ix_purchase_invoice_item_stock_uom (name, stock_uom)
- INDEX ix_purchase_invoice_item_uom (name, uom)
- INDEX ix_purchase_invoice_item_weight_uom (name, weight_uom)
- INDEX ix_purchase_invoice_item_warehouse (name, warehouse)
- INDEX ix_purchase_invoice_item_rejected_warehouse (name, rejected_warehouse)
- INDEX ix_purchase_invoice_item_quality_inspection (name, quality_inspection)
- INDEX ix_purchase_invoice_item_batch_no (name, batch_no)
- INDEX ix_purchase_invoice_item_batch_no_search (batch_no)
- INDEX ix_purchase_invoice_item_expense_account (name, expense_account)
- INDEX ix_purchase_invoice_item_item_tax_template (name, item_tax_template)
- INDEX ix_purchase_invoice_item_project (name, project)
- INDEX ix_purchase_invoice_item_project_search (project)
- INDEX ix_purchase_invoice_item_cost_center (name, cost_center)
- INDEX ix_purchase_invoice_item_deferred_expense_account (name, deferred_expense_account)
- INDEX ix_purchase_invoice_item_brand (name, brand)
- INDEX ix_purchase_invoice_item_item_group (name, item_group)
- INDEX ix_purchase_invoice_item_purchase_order (name, purchase_order)
- INDEX ix_purchase_invoice_item_purchase_order_search (purchase_order)
- INDEX ix_purchase_invoice_item_asset_location (name, asset_location)
- INDEX ix_purchase_invoice_item_po_detail_search (po_detail)
- INDEX ix_purchase_invoice_item_purchase_receipt (name, purchase_receipt)
- INDEX ix_purchase_invoice_item_purchase_receipt_search (purchase_receipt)
- INDEX ix_purchase_invoice_item_pr_detail_search (pr_detail)
- INDEX ix_purchase_invoice_item_manufacturer (name, manufacturer)
- INDEX ix_purchase_invoice_item_asset_category (name, asset_category)
- INDEX ix_purchase_invoice_item_from_warehouse (name, from_warehouse)
- INDEX ix_purchase_invoice_item_purchase_invoice_item_search (purchase_invoice_item)
- INDEX ix_purchase_invoice_item_product_bundle (name, product_bundle)
- INDEX ix_purchase_invoice_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_purchase_invoice_item_serial_and_batch_bundle_search (serial_and_batch_bundle)
- INDEX ix_purchase_invoice_item_rejected_serial_and_batch_bundle (name, rejected_serial_and_batch_bundle)
- INDEX ix_purchase_invoice_item_rejected_serial_and_batch_bundle_search (rejected_serial_and_batch_bundle)
- INDEX ix_purchase_invoice_item_wip_composite_asset (name, wip_composite_asset)
- INDEX ix_purchase_invoice_item_material_request (name, material_request)
- INDEX ix_purchase_invoice_item_material_request_search (material_request)
- INDEX ix_purchase_invoice_item_material_request_item_search (material_request_item)
- INDEX ix_purchase_invoice_item_tax_withholding_category (name, tax_withholding_category)

---

2.166 purchase_taxes_and_charges

Description: Purchase Taxes and Charges — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\purchase_taxes_and_charges\purchase_taxes_and_charges.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| category | VARCHAR(140) NOT NULL | one of: Valuation and Total, Valuation, Total; default Total {oldfieldname=category; oldfieldtype=Select} |
| add_deduct_tax | VARCHAR(140) NOT NULL | one of: Add, Deduct; default Add {oldfieldname=add_deduct_tax; oldfieldtype=Select} |
| charge_type | VARCHAR(140) NOT NULL | one of: , Actual, On Net Total, On Previous Row Amount, On Previous Row Total, On Item Quantity; default On Net Total {columns=2; oldfieldname=charge_type; oldfieldtype=Select} |
| row_id | VARCHAR(140) | Reference Row # {depends_on=eval:["On Previous Row Amount", "On Previous Row Total"].indexOf(doc.charge_type)!==-1; oldfieldname=row_id; oldfieldtype=Data} |
| allocate_full_amount_to_stock_items | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the entire amount (e.g. Freight) is allocated to the valuation of stock & asset items only. If unchecked, the amount is distributed across all items and the portion belonging to non-stock items is not added to valuation.; default 1 {depends_on=eval:doc.charge_type=='Actual' && ['Valuation', 'Valuation and Total'].includes(doc.category); show_description_on_click=1} |
| included_in_print_rate | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the tax amount will be considered as already included in the Print Rate / Print Amount; default 0 {report_hide=1} |
| account_head | VARCHAR(140) NOT NULL | FK → account {allow_on_submit=1; columns=2; oldfieldname=account_head; oldfieldtype=Link} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {allow_on_submit=1; oldfieldname=cost_center; oldfieldtype=Link} |
| description | TEXT NOT NULL | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| rate | DECIMAL(18,6) | Tax Rate {columns=2; oldfieldname=rate; oldfieldtype=Currency} |
| tax_amount | DECIMAL(18,6) | Amount {columns=2; oldfieldname=tax_amount; oldfieldtype=Currency} |
| tax_amount_after_discount_amount | DECIMAL(18,6) | Tax Amount After Discount Amount {print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {columns=2; oldfieldname=total; oldfieldtype=Currency; read_only=1} |
| base_tax_amount | DECIMAL(18,6) | Amount (Company Currency) {print_hide=1; read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1} |
| base_tax_amount_after_discount_amount | DECIMAL(18,6) | Tax Amount After Discount Amount {print_hide=1; read_only=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1} |
| included_in_paid_amount | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the tax amount will be considered as already included in the Paid Amount in Payment Entry; default 0 {depends_on=eval:['Purchase Taxes and Charges Template', 'Payment Entry'].includes(parent.doctype)} |
| account_currency | VARCHAR(140) | FK → currency {fetch_from=account_head.account_currency; read_only=1} |
| is_tax_withholding_account | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {columns=2; oldfieldname=tax_amount; oldfieldtype=Currency; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| set_by_item_tax_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1; report_hide=1} |
| set_by_shipping_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1; report_hide=1} |
| dont_recompute_tax | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| allocate_by_item_wise_tax | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| section_break_10 | Section Break |  |
| section_break_9 | Section Break |  |
| column_break_14 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_uhfl | Section Break |  |
| column_break_zqtz | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_taxes_and_charges_name (name)
- INDEX ix_purchase_taxes_and_charges_account_head (name, account_head)
- INDEX ix_purchase_taxes_and_charges_cost_center (name, cost_center)
- INDEX ix_purchase_taxes_and_charges_project (name, project)
- INDEX ix_purchase_taxes_and_charges_account_currency (name, account_currency)

---

2.167 repost_accounting_ledger_items

Description: Repost Accounting Ledger Items — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\repost_accounting_ledger_items\repost_accounting_ledger_items.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| voucher_type | VARCHAR(140) NOT NULL | FK → doctype {columns=5} |
| voucher_no | VARCHAR(140) NOT NULL | FK via voucher_type {columns=5} |
| status | VARCHAR(140) | one of: Pending, Reposted, Skipped, Failed; default Pending {columns=2; no_copy=1; read_only=1} |
| traceback | TEXT | Traceback {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_ndex | Column Break |  |
| reposting_status_section | Section Break | Reposting Status |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_repost_accounting_ledger_items_name (name)
- INDEX ix_repost_accounting_ledger_items_voucher_type (name, voucher_type)

---

2.168 repost_allowed_types

Description: Repost Allowed Types — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\repost_allowed_types\repost_allowed_types.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) | FK → doctype |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_repost_allowed_types_name (name)
- INDEX ix_repost_allowed_types_document_type (name, document_type)

---

2.169 repost_payment_ledger_items

Description: Repost Payment Ledger Items — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\repost_payment_ledger_items\repost_payment_ledger_items.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `link_display_mode`=Search · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| voucher_type | VARCHAR(140) NOT NULL | FK → doctype |
| voucher_no | VARCHAR(140) NOT NULL | FK via voucher_type |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_repost_payment_ledger_items_name (name)
- INDEX ix_repost_payment_ledger_items_voucher_type (name, voucher_type)

---

2.170 sales_invoice_advance

Description: Sales Invoice Advance — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_invoice_advance\sales_invoice_advance.py`

Doc meta: `actions`=[] · `document_type`=Document · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_type | VARCHAR(140) | FK → doctype {no_copy=1; oldfieldname=journal_voucher; oldfieldtype=Link; print_width=250px; read_only=1; width=250px} |
| reference_name | VARCHAR(140) | FK via reference_type {columns=2; no_copy=1; print_hide=1; read_only=1} |
| remarks | TEXT | Remarks {columns=2; no_copy=1; oldfieldname=remarks; oldfieldtype=Small Text; print_width=150px; read_only=1; width=150px} |
| reference_row | VARCHAR(140) | Reference Row {no_copy=1; oldfieldname=jv_detail_no; oldfieldtype=Data; print_hide=1; print_width=120px; read_only=1; width=120px} |
| advance_amount | DECIMAL(18,6) | Advance amount {columns=2; no_copy=1; oldfieldname=advance_amount; oldfieldtype=Currency; print_width=120px; read_only=1; width=120px} |
| allocated_amount | DECIMAL(18,6) | Allocated amount {columns=2; no_copy=1; oldfieldname=allocated_amount; oldfieldtype=Currency; print_width=120px; width=120px} |
| exchange_gain_loss | DECIMAL(18,6) | Exchange Gain/Loss {depends_on=exchange_gain_loss; read_only=1} |
| ref_exchange_rate | DECIMAL(18,6) | Reference Exchange Rate {depends_on=exchange_gain_loss; non_negative=1; read_only=1} |
| difference_posting_date | DATE | Difference Posting Date {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_invoice_advance_name (name)
- INDEX ix_sales_invoice_advance_reference_type (name, reference_type)

---

2.171 sales_invoice_item

Description: Sales Invoice Item — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_invoice_item\sales_invoice_item.py`
- class members (2): validate_cost_center [method (not ported)], set_income_account_for_fixed_asset [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) | Barcode {print_hide=1} |
| item_code | VARCHAR(140) | FK → item {bold=1; columns=4; in_import_template=1; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| is_product_bundle | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle {depends_on=eval:doc.is_product_bundle; read_only_depends_on=eval:doc.so_detail \|\| doc.dn_detail} |
| item_name | VARCHAR(140) NOT NULL | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1} |
| customer_item_code | VARCHAR(140) | Customer's Item Code {print_hide=1; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=200px; width=200px} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| qty | DECIMAL(18,6) | Quantity {bold=1; columns=2; in_import_template=1; oldfieldname=qty; oldfieldtype=Currency} |
| stock_uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; print_hide=1; read_only=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; precision=9; print_hide=1} |
| stock_qty | DECIMAL(18,6) | Qty as per Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {oldfieldname=ref_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {oldfieldname=base_ref_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| discount_percentage | DECIMAL(18,6) | Discount (%) on Price List Rate with Margin {depends_on=price_list_rate; oldfieldname=adj_rate; oldfieldtype=Float; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate; print_hide=1} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate {bold=1; columns=2; oldfieldname=export_rate; oldfieldtype=Currency} |
| amount | DECIMAL(18,6) NOT NULL | Amount {columns=2; oldfieldname=export_amount; oldfieldtype=Currency; read_only=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=basic_rate; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| income_account | VARCHAR(140) NOT NULL | FK → account {allow_on_submit=1; oldfieldname=income_account; oldfieldtype=Link; print_hide=1; print_width=120px; width=120px} |
| expense_account | VARCHAR(140) | FK → account {allow_on_submit=1; print_hide=1; width=120px} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| cost_center | VARCHAR(140) NOT NULL | FK → cost_center; default :Company {allow_on_submit=1; oldfieldname=cost_center; oldfieldtype=Link; print_hide=1; print_width=120px; width=120px} |
| deferred_revenue_account | VARCHAR(140) | FK → account {depends_on=enable_deferred_revenue} |
| service_stop_date | DATE | Service Stop Date {allow_on_submit=1; depends_on=enable_deferred_revenue; no_copy=1} |
| enable_deferred_revenue | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| service_start_date | DATE | Service Start Date {depends_on=enable_deferred_revenue; no_copy=1} |
| service_end_date | DATE | Service End Date {depends_on=enable_deferred_revenue; no_copy=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1; read_only=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom {print_hide=1; read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=warehouse; oldfieldtype=Link; print_hide=1} |
| target_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: parent.is_internal_customer; ignore_user_permissions=1; no_copy=1; print_hide=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal; no_copy=1} |
| batch_no | VARCHAR(140) | FK → batch {search_index=1} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.update_stock; no_copy=1; print_hide=1} |
| serial_no | TEXT | Serial No {no_copy=1; oldfieldname=serial_no; oldfieldtype=Small Text} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | Brand Name {oldfieldname=brand; oldfieldtype=Data; print_hide=1} |
| item_tax_rate | TEXT | Item Tax Rate {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1} |
| actual_batch_qty | DECIMAL(18,6) | Available Batch Qty at Warehouse {allow_on_submit=1; no_copy=1; print_hide=1; print_width=150px; read_only=1; width=150px} |
| actual_qty | DECIMAL(18,6) | Qty (Warehouse) {allow_on_submit=1; no_copy=1; oldfieldname=actual_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {no_copy=1; oldfieldname=sales_order; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| so_detail | VARCHAR(140) | Sales Order Item {no_copy=1; oldfieldname=so_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| delivery_note | VARCHAR(140) | FK → delivery_note {no_copy=1; oldfieldname=delivery_note; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| dn_detail | VARCHAR(140) | Delivery Note Item {no_copy=1; oldfieldname=dn_detail; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| delivered_qty | DECIMAL(18,6) | Delivered Qty {oldfieldname=delivered_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| asset | VARCHAR(140) | FK → asset |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; print_hide=1; report_hide=1} |
| finance_book | VARCHAR(140) | FK → finance_book {depends_on=asset} |
| asset_gross_value | DECIMAL(18,6) | Asset Gross Value {no_copy=1; print_hide=1; read_only=1} |
| asset_value_after_depreciation | DECIMAL(18,6) | Asset Value After Depreciation {no_copy=1; print_hide=1; read_only=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1; search_index=1} |
| sales_invoice_item | VARCHAR(140) | Sales Invoice Item {depends_on=eval:parent.update_stock == 1; ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| incoming_rate | DECIMAL(18,6) | Incoming Rate (Costing) {depends_on=eval:parent.is_return && parent.update_stock && !parent.return_against; no_copy=1; non_negative=1; print_hide=1} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| discount_account | VARCHAR(140) | FK → account {allow_on_submit=1} |
| grant_commission | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.grant_commission; print_hide=1; read_only=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {print_hide=1; read_only=1; search_index=1} |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {print_hide=1; read_only=1} |
| has_item_scanned | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=barcode; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount {print_hide=1; read_only=1} |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| company_total_stock | DECIMAL(18,6) | Qty (Company) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| pos_invoice_item | VARCHAR(140) | POS Invoice Item {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| pos_invoice | VARCHAR(140) | FK → pos_invoice {no_copy=1; print_hide=1; search_index=1} |
| scio_detail | VARCHAR(140) | SCIO Detail {read_only=1} |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {print_hide=1} |
| apply_tds | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {print_hide=1; read_only=1} |
| against_pick_list | VARCHAR(140) | FK → pick_list {no_copy=1; read_only=1; search_index=1} |
| pick_list_item | VARCHAR(140) | Pick List Item {no_copy=1; read_only=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (36) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| quantity_and_rate | Section Break |  |
| col_break2 | Column Break |  |
| section_break_17 | Section Break |  |
| discount_and_margin | Section Break | Discount and Margin |
| column_break_19 | Column Break |  |
| section_break1 | Section Break |  |
| col_break3 | Column Break |  |
| section_break_21 | Section Break |  |
| column_break_24 | Column Break |  |
| drop_ship | Section Break | Drop Ship |
| accounting | Section Break | Accounting Details |
| col_break4 | Column Break |  |
| deferred_revenue | Section Break | Deferred Revenue |
| column_break_50 | Column Break |  |
| section_break_18 | Section Break | Item Weight Details |
| column_break_21 | Column Break |  |
| warehouse_and_reference | Section Break | Stock Details |
| col_break5 | Column Break |  |
| edit_references | Section Break | References |
| column_break_74 | Column Break |  |
| section_break_54 | Section Break |  |
| description_section | Section Break | Description |
| image_section | Section Break | Image |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| internal_transfer_section | Section Break | Internal Transfer |
| column_break_92 | Column Break |  |
| pick_serial_and_batch | Button | Pick Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_eoec | Section Break |  |
| column_break_ytgd | Column Break |  |
| available_quantity_section | Section Break | Available Quantity |
| column_break_ogff | Column Break |  |
| column_break_vwhb | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_invoice_item_name (name)
- INDEX ix_sales_invoice_item_item_code (name, item_code)
- INDEX ix_sales_invoice_item_item_code_search (item_code)
- INDEX ix_sales_invoice_item_product_bundle (name, product_bundle)
- INDEX ix_sales_invoice_item_stock_uom (name, stock_uom)
- INDEX ix_sales_invoice_item_uom (name, uom)
- INDEX ix_sales_invoice_item_income_account (name, income_account)
- INDEX ix_sales_invoice_item_expense_account (name, expense_account)
- INDEX ix_sales_invoice_item_item_tax_template (name, item_tax_template)
- INDEX ix_sales_invoice_item_cost_center (name, cost_center)
- INDEX ix_sales_invoice_item_deferred_revenue_account (name, deferred_revenue_account)
- INDEX ix_sales_invoice_item_weight_uom (name, weight_uom)
- INDEX ix_sales_invoice_item_warehouse (name, warehouse)
- INDEX ix_sales_invoice_item_target_warehouse (name, target_warehouse)
- INDEX ix_sales_invoice_item_quality_inspection (name, quality_inspection)
- INDEX ix_sales_invoice_item_batch_no (name, batch_no)
- INDEX ix_sales_invoice_item_batch_no_search (batch_no)
- INDEX ix_sales_invoice_item_item_group (name, item_group)
- INDEX ix_sales_invoice_item_sales_order (name, sales_order)
- INDEX ix_sales_invoice_item_sales_order_search (sales_order)
- INDEX ix_sales_invoice_item_so_detail_search (so_detail)
- INDEX ix_sales_invoice_item_delivery_note (name, delivery_note)
- INDEX ix_sales_invoice_item_delivery_note_search (delivery_note)
- INDEX ix_sales_invoice_item_dn_detail_search (dn_detail)
- INDEX ix_sales_invoice_item_asset (name, asset)
- INDEX ix_sales_invoice_item_finance_book (name, finance_book)
- INDEX ix_sales_invoice_item_project (name, project)
- INDEX ix_sales_invoice_item_project_search (project)
- INDEX ix_sales_invoice_item_sales_invoice_item_search (sales_invoice_item)
- INDEX ix_sales_invoice_item_discount_account (name, discount_account)
- INDEX ix_sales_invoice_item_purchase_order (name, purchase_order)
- INDEX ix_sales_invoice_item_purchase_order_search (purchase_order)
- INDEX ix_sales_invoice_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_sales_invoice_item_serial_and_batch_bundle_search (serial_and_batch_bundle)
- INDEX ix_sales_invoice_item_pos_invoice (name, pos_invoice)
- INDEX ix_sales_invoice_item_pos_invoice_search (pos_invoice)
- INDEX ix_sales_invoice_item_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_sales_invoice_item_against_pick_list (name, against_pick_list)
- INDEX ix_sales_invoice_item_against_pick_list_search (against_pick_list)
- INDEX ix_sales_invoice_item_pick_list_item_search (pick_list_item)

---

2.172 sales_invoice_payment

Description: Sales Invoice Payment — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_invoice_payment\sales_invoice_payment.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| mode_of_payment | VARCHAR(140) NOT NULL | FK → mode_of_payment {allow_on_submit=1} |
| amount | DECIMAL(18,6) NOT NULL | default 0 {depends_on=eval: ["POS Invoice", "Sales Invoice"].includes(parent.doctype)} |
| account | VARCHAR(140) | FK → account {allow_on_submit=1; print_hide=1; read_only=1} |
| base_amount | DECIMAL(18,6) | Base Amount (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| clearance_date | DATE | Clearance Date {no_copy=1; print_hide=1; read_only=1} |
| default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| reference_no | VARCHAR(140) | Reference No |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| type | Read Only | Type |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_invoice_payment_name (name)
- INDEX ix_sales_invoice_payment_mode_of_payment (name, mode_of_payment)
- INDEX ix_sales_invoice_payment_account (name, account)

---

2.173 sales_invoice_reference

Description: Sales Invoice Reference — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_invoice_reference\sales_invoice_reference.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_invoice | VARCHAR(140) NOT NULL | FK → sales_invoice |
| posting_date | DATE NOT NULL | Date |
| customer | VARCHAR(140) NOT NULL | FK → customer {fetch_from=sales_invoice.customer; read_only=1} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=sales_invoice.is_return; read_only=1} |
| return_against | VARCHAR(140) | FK → sales_invoice {fetch_from=sales_invoice.return_against; read_only=1} |
| grand_total | DECIMAL(18,6) NOT NULL | Amount {fetch_from=sales_invoice.grand_total} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_fear | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_invoice_reference_name (name)
- INDEX ix_sales_invoice_reference_sales_invoice (name, sales_invoice)
- INDEX ix_sales_invoice_reference_customer (name, customer)
- INDEX ix_sales_invoice_reference_return_against (name, return_against)

---

2.174 sales_invoice_timesheet

Description: Sales Invoice Timesheet — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_invoice_timesheet\sales_invoice_timesheet.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| time_sheet | VARCHAR(140) | FK → timesheet {read_only=1} |
| billing_hours | DECIMAL(18,6) | Billing Hours {read_only=1} |
| billing_amount | DECIMAL(18,6) | Billing Amount {read_only=1} |
| timesheet_detail | VARCHAR(140) | Timesheet Detail {allow_on_submit=1; print_hide=1; read_only=1} |
| activity_type | VARCHAR(140) | FK → activity_type {read_only=1} |
| description | TEXT | Description {read_only=1} |
| from_time | DATETIME(6) | From Time |
| to_time | DATETIME(6) | To Time |
| project_name | VARCHAR(140) | Project Name {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break | Time |
| column_break_5 | Column Break |  |
| section_break_7 | Section Break | Totals |
| column_break_9 | Column Break |  |
| section_break_11 | Section Break | Reference |
| column_break_13 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_invoice_timesheet_name (name)
- INDEX ix_sales_invoice_timesheet_time_sheet (name, time_sheet)
- INDEX ix_sales_invoice_timesheet_activity_type (name, activity_type)

---

2.175 sales_partner_item

Description: Sales Partner Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_partner_item\sales_partner_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_partner | VARCHAR(140) | FK → sales_partner |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_partner_item_name (name)
- INDEX ix_sales_partner_item_sales_partner (name, sales_partner)

---

2.176 sales_taxes_and_charges

Description: Sales Taxes and Charges — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\sales_taxes_and_charges\sales_taxes_and_charges.py`

Doc meta: `actions`=[] · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| charge_type | VARCHAR(140) NOT NULL | one of: , Actual, On Net Total, On Previous Row Amount, On Previous Row Total, On Item Quantity {columns=2; oldfieldname=charge_type; oldfieldtype=Select} |
| row_id | VARCHAR(140) | Reference Row # {depends_on=eval:["On Previous Row Amount", "On Previous Row Total"].indexOf(doc.charge_type)!==-1; oldfieldname=row_id; oldfieldtype=Data} |
| account_head | VARCHAR(140) NOT NULL | FK → account {allow_on_submit=1; columns=2; oldfieldname=account_head; oldfieldtype=Link; search_index=1} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {allow_on_submit=1; oldfieldname=cost_center_other_charges; oldfieldtype=Link} |
| description | TEXT NOT NULL | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| included_in_print_rate | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the tax amount will be considered as already included in the Print Rate / Print Amount; default 0 {print_hide=1; print_width=150px; report_hide=1; width=150px} |
| rate | DECIMAL(18,6) | Tax Rate {columns=2; oldfieldname=rate; oldfieldtype=Currency} |
| tax_amount | DECIMAL(18,6) | Amount {columns=2} |
| total | DECIMAL(18,6) | Total {columns=2; read_only=1} |
| tax_amount_after_discount_amount | DECIMAL(18,6) | Tax Amount After Discount Amount {read_only=1} |
| base_tax_amount | DECIMAL(18,6) | Amount (Company Currency) {oldfieldname=tax_amount; oldfieldtype=Currency; read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {oldfieldname=total; oldfieldtype=Currency; read_only=1} |
| base_tax_amount_after_discount_amount | DECIMAL(18,6) | Tax Amount After Discount Amount (Company Currency) {depends_on=eval:parent.discount_amount; read_only=1} |
| project | VARCHAR(140) | FK → project {allow_on_submit=1} |
| included_in_paid_amount | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the tax amount will be considered as already included in the Paid Amount in Payment Entry; default 0 {depends_on=eval:['Sales Taxes and Charges Template', 'Payment Entry'].includes(parent.doctype)} |
| dont_recompute_tax | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| account_currency | VARCHAR(140) | FK → currency {fetch_from=account_head.account_currency; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {columns=2; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {oldfieldname=tax_amount; oldfieldtype=Currency; read_only=1} |
| set_by_item_tax_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1; report_hide=1} |
| set_by_shipping_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1; report_hide=1} |
| is_tax_withholding_account | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break_1 | Column Break |  |
| section_break_8 | Section Break |  |
| section_break_9 | Section Break |  |
| column_break_13 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_taxes_and_charges_name (name)
- INDEX ix_sales_taxes_and_charges_account_head (name, account_head)
- INDEX ix_sales_taxes_and_charges_account_head_search (account_head)
- INDEX ix_sales_taxes_and_charges_cost_center (name, cost_center)
- INDEX ix_sales_taxes_and_charges_project (name, project)
- INDEX ix_sales_taxes_and_charges_account_currency (name, account_currency)

---

2.177 share_balance

Description: Share Balance — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\share_balance\share_balance.py`
- class members (2): validate [pending], on_trash [pending]

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| share_type | VARCHAR(140) NOT NULL | FK → share_type {read_only=1} |
| from_no | INT NOT NULL | From No {read_only=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate {read_only=1} |
| no_of_shares | INT NOT NULL | No of Shares {read_only=1} |
| to_no | INT NOT NULL | To No {read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {read_only=1} |
| is_company | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| current_state | VARCHAR(140) | one of: , Issued, Purchased {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_8 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_share_balance_name (name)
- INDEX ix_share_balance_share_type (name, share_type)

---

2.178 shipping_rule_condition

Description: Shipping Rule Condition — A condition for a Shipping Rule. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\shipping_rule_condition\shipping_rule_condition.py`

Doc meta: `actions`=[] · `description`=A condition for a Shipping Rule · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| from_value | DECIMAL(18,6) NOT NULL | From Value |
| to_value | DECIMAL(18,6) | To Value |
| shipping_amount | DECIMAL(18,6) NOT NULL | Shipping Amount |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipping_rule_condition_name (name)

---

2.179 shipping_rule_country

Description: Shipping Rule Country — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\shipping_rule_country\shipping_rule_country.py`

Doc meta: `actions`=[] · `document_type`=Other · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| country | VARCHAR(140) NOT NULL | FK → country |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipping_rule_country_name (name)
- INDEX ix_shipping_rule_country_country (name, country)

---

2.180 south_africa_vat_account

Description: South Africa VAT Account — child table rows embedded in parent documents. Served by the `accounts` microservice. Naming: account.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\south_africa_vat_account\south_africa_vat_account.py`

Doc meta: `actions`=[] · `autoname`=account · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) | FK → account {allow_in_quick_entry=1; in_preview=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_south_africa_vat_account_name (name)
- INDEX ix_south_africa_vat_account_account (name, account)

---

2.181 subscription_invoice

Description: Subscription Invoice — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\subscription_invoice\subscription_invoice.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) | FK → doctype {no_copy=1; read_only=1} |
| invoice | VARCHAR(140) | FK via document_type {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subscription_invoice_name (name)
- INDEX ix_subscription_invoice_document_type (name, document_type)

---

2.182 subscription_plan_detail

Description: Subscription Plan Detail — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\subscription_plan_detail\subscription_plan_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| qty | INT NOT NULL | Quantity |
| plan | VARCHAR(140) NOT NULL | FK → subscription_plan |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subscription_plan_detail_name (name)
- INDEX ix_subscription_plan_detail_plan (name, plan)

---

2.183 supplier_group_item

Description: Supplier Group Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\supplier_group_item\supplier_group_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier_group | VARCHAR(140) | FK → supplier_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_group_item_name (name)
- INDEX ix_supplier_group_item_supplier_group (name, supplier_group)

---

2.184 supplier_item

Description: Supplier Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\supplier_item\supplier_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier | VARCHAR(140) | FK → supplier |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_item_name (name)
- INDEX ix_supplier_item_supplier (name, supplier)

---

2.185 tax_withholding_account

Description: Tax Withholding Account — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_withholding_account\tax_withholding_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {ignore_user_permissions=1} |
| account | VARCHAR(140) NOT NULL | FK → account {ignore_user_permissions=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tax_withholding_account_name (name)
- INDEX ix_tax_withholding_account_company (name, company)
- INDEX ix_tax_withholding_account_account (name, account)

---

2.186 tax_withholding_entry

Description: Tax Withholding Entry — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_withholding_entry\tax_withholding_entry.py` (+ test file)
- class members (72): set_status [method (not ported)], get_status [method (not ported)], validate_adjustments [method (not ported)], validate_tax_withheld_amount [method (not ported)], is_taxable_different [method (not ported)], is_withholding_different [method (not ported)], _process_tax_withholding_adjustments [method (not ported)], _adjust_against_old_entries [method (not ported)], _get_values_to_update [method (not ported)], _get_balance_values_to_update [method (not ported)], _clear_old_references [method (not ported)], _validate_no_return_reversed_tax [method (not ported)], _handle_return_invoice_cancellation [method (not ported)], __init__ [method (not ported)], _get_category_details [method (not ported)], _get_category_names [method (not ported)], calculate [method (not ported)], _generate_withholding_entries [method (not ported)], _create_entries_for_category [method (not ported)], _create_under_withheld_entry [method (not ported)], _create_threshold_exemption_entry [method (not ported)], _get_open_entries_for_category [method (not ported)], _categorize_historical_entries [method (not ported)], _process_ldc_entries [method (not ported)], _is_return_against_invoice [method (not ported)], _process_return_ldc_entries [method (not ported)], _reverse_ldc_entry [method (not ported)], _get_original_ldc_entries [method (not ported)], _get_original_and_return_names [method (not ported)], _update_taxable_amounts [method (not ported)], _update_amount_for_item [method (not ported)], _update_item_wise_tax_amount [method (not ported)], _evaluate_thresholds [method (not ported)], _is_threshold_crossed_for_category [method (not ported)], _check_historical_threshold_status [method (not ported)], _get_unused_threshold [method (not ported)], _base_threshold_query [method (not ported)], _get_historical_entries [method (not ported)], _get_linked_payments [method (not ported)], _create_default_entry [method (not ported)], update_tax_rows [method (not ported)], _create_tax_row [method (not ported)], _set_item_wise_tax_for_tds [method (not ported)], _get_category_withholding_map [method (not ported)], _calculate_account_wise_amount [method (not ported)], _remove_zero_tax_rows [method (not ported)], _adjust_under_over_withheld [method (not ported)], _merge_entries [method (not ported)], _process_under_withheld_entries [method (not ported)], _process_over_withheld_entries [method (not ported)], _create_base_entry [method (not ported)], _should_include_entry [method (not ported)], compute_withheld_amount [method (not ported)], _process_withholding_entries [method (not ported)], on_submit [pending], on_cancel [pending], _is_tax_withholding_applicable [method (not ported)], _clear_existing_tax_amounts [method (not ported)], calculate_taxes_and_totals [method (not ported)], get_conversion_rate [method (not ported)], get_tax_row_conversion_rate [method (not ported)], on_validate [method (not ported)], _setup_party_info [method (not ported)], _setup_direction_fields [method (not ported)], _calculate_net_total [method (not ported)], _should_apply_tds [method (not ported)], _remove_tds_rows [method (not ported)], _reset_existing_tds [method (not ported)], _update_party_amount [method (not ported)], _create_or_update_tds_row [method (not ported)], _cleanup_duplicate_tds_rows [method (not ported)], _recalculate_totals [method (not ported)]
- module functions (1): _reset_idx

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| party_type | VARCHAR(140) | FK → doctype {read_only=1} |
| party | VARCHAR(140) | FK via party_type {read_only=1} |
| tax_id | VARCHAR(140) | Tax ID {read_only=1} |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {read_only=1} |
| tax_rate | DECIMAL(18,6) | Tax Rate {columns=1} |
| taxable_amount | DECIMAL(18,6) | Base Taxable Amount {columns=1} |
| lower_deduction_certificate | VARCHAR(140) | FK → lower_deduction_certificate {read_only=1} |
| status | VARCHAR(140) | one of: , Settled, Under Withheld, Over Withheld, Duplicate, Cancelled {read_only=1} |
| currency | VARCHAR(140) | FK → currency {read_only=1} |
| conversion_rate | DECIMAL(18,6) | Exchange Rate {precision=9; read_only=1} |
| withholding_doctype | VARCHAR(140) | FK → doctype |
| withholding_name | VARCHAR(140) | FK via withholding_doctype |
| taxable_doctype | VARCHAR(140) | FK → doctype |
| taxable_name | VARCHAR(140) | FK via taxable_doctype |
| taxable_date | DATE | Taxable Date {read_only=1} |
| withholding_date | DATE | Withholding Date {read_only=1} |
| under_withheld_reason | VARCHAR(140) | one of: , Threshold Exemption, Lower Deduction Certificate {read_only=1} |
| withholding_amount | DECIMAL(18,6) | Base Tax Withheld {columns=1; read_only=1} |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group {columns=1; read_only=1} |
| company | VARCHAR(140) | FK → company |
| created_by_migration | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_krko | Section Break |  |
| column_break_egzm | Column Break |  |
| source_section | Section Break | Deducted From |
| column_break_dahw | Column Break |  |
| target_section | Section Break | Applicable For |
| column_break_fqoe | Column Break |  |
| section_break_ggna | Section Break |  |
| column_break_jfjf | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_tax_withholding_entry_name (name)
- INDEX ix_tax_withholding_entry_party_type (name, party_type)
- INDEX ix_tax_withholding_entry_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_tax_withholding_entry_lower_deduction_certificate (name, lower_deduction_certificate)
- INDEX ix_tax_withholding_entry_currency (name, currency)
- INDEX ix_tax_withholding_entry_withholding_doctype (name, withholding_doctype)
- INDEX ix_tax_withholding_entry_taxable_doctype (name, taxable_doctype)
- INDEX ix_tax_withholding_entry_tax_withholding_group (name, tax_withholding_group)
- INDEX ix_tax_withholding_entry_company (name, company)

---

2.187 tax_withholding_rate

Description: Tax Withholding Rate — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\tax_withholding_rate\tax_withholding_rate.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tax_withholding_rate | DECIMAL(18,6) NOT NULL | Tax Withholding Rate {columns=1} |
| single_threshold | DECIMAL(18,6) | Transaction Threshold {columns=2} |
| cumulative_threshold | DECIMAL(18,6) | Cumulative Threshold {columns=3} |
| from_date | DATE NOT NULL | From Date {columns=2} |
| to_date | DATE NOT NULL | To Date {columns=2} |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group |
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
- UNIQUE INDEX uk_tax_withholding_rate_name (name)
- INDEX ix_tax_withholding_rate_tax_withholding_group (name, tax_withholding_group)

---

2.188 territory_item

Description: Territory Item — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\territory_item\territory_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| territory | VARCHAR(140) | FK → territory |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_territory_item_name (name)
- INDEX ix_territory_item_territory (name, territory)

---

2.189 transaction_deletion_record_details

Description: Transaction Deletion Record Details — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\transaction_deletion_record_details\transaction_deletion_record_details.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| doctype_name | VARCHAR(140) NOT NULL | FK → doctype {read_only=1} |
| docfield_name | VARCHAR(140) | DocField {read_only=1} |
| no_of_docs | INT | No of Docs {read_only=1} |
| done | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_transaction_deletion_record_details_name (name)
- INDEX ix_transaction_deletion_record_details_doctype_name (name, doctype_name)

---

2.190 unreconcile_payment_entries

Description: Unreconcile Payment Entries — child table rows embedded in parent documents. Served by the `accounts` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\accounts\doctype\unreconcile_payment_entries\unreconcile_payment_entries.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_name | VARCHAR(140) | FK via reference_doctype |
| allocated_amount | DECIMAL(18,6) | Allocated Amount {read_only=1} |
| unlinked | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype |
| account | VARCHAR(140) | Account {read_only=1} |
| party_type | VARCHAR(140) | Party Type {read_only=1} |
| party | VARCHAR(140) | Party {read_only=1} |
| account_currency | VARCHAR(140) | FK → currency {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_unreconcile_payment_entries_name (name)
- INDEX ix_unreconcile_payment_entries_reference_doctype (name, reference_doctype)
- INDEX ix_unreconcile_payment_entries_account_currency (name, account_currency)

---
