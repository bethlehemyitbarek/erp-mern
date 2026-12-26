# W2: Accounts — Functional Requirements

> ERPNext-MERN · 190 DocTypes (91 standalone, 99 child) · 91 requirements

## Overview

Double-entry bookkeeping: chart of accounts tree, journals, sales/purchase/POS invoices, payment entries with advance allocation, payment terms and requests, taxes and charges, fiscal years and periods, budgets, cost centers, dunning, exchange-rate revaluation, period closing, opening balances, payment/bank reconciliations, subscriptions, invoice discounting, pricing rules, deferred revenue/expense, and ledger repost/merge tooling.

## Requirements

### AC-01: Account [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-01 |
| Requirement Name | Account |
| Module | Accounts / DocType Account |
| Priority | P1 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/account.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\account\account.py` — 29 class members, 19 module functions; lifecycle hooks pending port: on_update, onload, on_trash; whitelisted: update_account_number, merge_account, get_root_company |
| Description | The system shall maintain Account records in the Accounts module. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `account_name` (Account Name), `company` (Company), `parent_account` (Parent Account). References: `company` → Company; `account_currency` → Currency; `parent_account` → Account; `account_category` → Account Category. Flags: `is_group`, `include_in_gross`, `disabled`. The system shall reject the record with `Account cannot be its own parent` when the rule fails. The system shall reject the record with `Parent Account ${doc.parent_account} is not a group` when the rule fails. The system shall reject the record with `Stock accounts cannot be groups` when the rule fails. Reads/writes other doctypes: `Company`, `Account`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 21 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Account, WHEN required fields (account_name, company, parent_account) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Account violating the rule, WHEN it is saved, THEN the system blocks with "Account cannot be its own parent"<br>- GIVEN a Account violating the rule, WHEN it is saved, THEN the system blocks with "Parent Account ${doc.parent_account} is not a group"<br>- GIVEN a Account violating the rule, WHEN it is saved, THEN the system blocks with "Stock accounts cannot be groups" |
| System Impact | table `account` in service `accounts`; controller `services/accounts/controllers/account.js` |

### AC-02: Account Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-02 |
| Requirement Name | Account Category |
| Module | Accounts / DocType Account Category |
| Priority | P1 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/account_category.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\account_category\account_category.py` — 1 class members, 2 module functions; lifecycle hooks pending port: after_rename |
| Description | The system shall maintain Account Category records in the Accounts module. Each record shall be named per rule `field:account_category_name`. Required fields: `account_category_name` (Account Category Name). The system shall reject the record with `Category Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Account Category, WHEN required fields (account_category_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Account Category violating the rule, WHEN it is saved, THEN the system blocks with "Category Name is mandatory" |
| System Impact | table `account_category` in service `accounts`; controller `services/accounts/controllers/account_category.js` |

### AC-03: Account Closing Balance [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-03 |
| Requirement Name | Account Closing Balance |
| Module | Accounts / DocType Account Closing Balance |
| Priority | P0 |
| Actor | System Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/account_closing_balance.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\account_closing_balance\account_closing_balance.py` — 0 class members, 8 module functions |
| Description | The system shall maintain Account Closing Balance records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `account` → Account; `cost_center` → Cost Center; `account_currency` → Currency; `project` → Project; `company` → Company; `finance_book` → Finance Book; `period_closing_voucher` → Period Closing Voucher. Flags: `is_period_closing_voucher_entry`. The system shall reject the record with `Closing Balance cannot have both Debit and Credit` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 16 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Account Closing Balance violating the rule, WHEN it is saved, THEN the system blocks with "Closing Balance cannot have both Debit and Credit"<br>- GIVEN a submitted Account Closing Balance, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `account_closing_balance` in service `accounts`; controller `services/accounts/controllers/account_closing_balance.js` |

### AC-04: Accounting Dimension [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-04 |
| Requirement Name | Accounting Dimension |
| Module | Accounts / DocType Accounting Dimension |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/accounting_dimension.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\accounting_dimension\accounting_dimension.py` — 9 class members, 17 module functions; lifecycle hooks pending port: before_insert, on_update, on_trash; whitelisted: disable_dimension, get_dimensions_for_user |
| Description | The system shall maintain Accounting Dimension records in the Accounts module. Each record shall be named per rule `field:label`. Required fields: `document_type` (Reference Document Type). References: `document_type` → DocType. Child tables: `dimension_defaults` (Accounting Dimension Detail). Flags: `disabled`. The system shall reject the record with `Fieldname is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Accounting Dimension, WHEN required fields (document_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Accounting Dimension violating the rule, WHEN it is saved, THEN the system blocks with "Fieldname is mandatory" |
| System Impact | table `accounting_dimension` in service `accounts`; controller `services/accounts/controllers/accounting_dimension.js` |

### AC-05: Accounting Dimension Filter [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-05 |
| Requirement Name | Accounting Dimension Filter |
| Module | Accounts / DocType Accounting Dimension Filter |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/accounting_dimension_filter.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\accounting_dimension_filter\accounting_dimension_filter.py` — 4 class members, 3 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain Accounting Dimension Filter records in the Accounts module. Each record shall be named per rule `format:{accounting_dimension}-{#####}`. Required fields: `accounting_dimension` (Accounting Dimension), `allow_or_restrict` (Allow Or Restrict Dimension), `accounts` (Applicable On Account), `company` (Company). References: `company` → Company. Child tables: `accounts` (Applicable On Account); `dimensions` (Allowed Dimension). Flags: `disabled`, `apply_restriction_on_values`. The system shall reject the record with `Accounting Dimension is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Accounting Dimension Filter, WHEN required fields (accounting_dimension, allow_or_restrict, accounts) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Accounting Dimension Filter violating the rule, WHEN it is saved, THEN the system blocks with "Accounting Dimension is mandatory" |
| System Impact | table `accounting_dimension_filter` in service `accounts`; controller `services/accounts/controllers/accounting_dimension_filter.js` |

### AC-06: Accounting Period [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-06 |
| Requirement Name | Accounting Period |
| Module | Accounts / DocType Accounting Period |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/accounting_period.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\accounting_period\accounting_period.py` — 7 class members, 1 module functions; lifecycle hooks pending port: before_insert |
| Description | The system shall maintain Accounting Period records in the Accounts module. Each record shall be named per rule `field:period_name`. Required fields: `period_name` (Period Name), `start_date` (Start Date), `end_date` (End Date), `company` (Company), `closed_documents` (Closed Documents). References: `company` → Company; `exempted_role` → Role. Child tables: `closed_documents` (Closed Document). Flags: `disabled`. The system shall reject the record with `Start Date cannot be after End Date` when the rule fails. The system shall reject the record with `Overlaps with Accounting Period ${ap.name}` when the rule fails. Reads/writes other doctypes: `Accounting Period`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 9 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Accounting Period, WHEN required fields (period_name, start_date, end_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Accounting Period violating the rule, WHEN it is saved, THEN the system blocks with "Start Date cannot be after End Date"<br>- GIVEN a Accounting Period violating the rule, WHEN it is saved, THEN the system blocks with "Overlaps with Accounting Period ${ap.name}" |
| System Impact | table `accounting_period` in service `accounts`; controller `services/accounts/controllers/accounting_period.js` |

### AC-07: Accounts Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-07 |
| Requirement Name | Accounts Settings |
| Module | Accounts / DocType Accounts Settings |
| Priority | P2 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/accounts_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\accounts_settings\accounts_settings.py` — 6 class members, 8 module functions; whitelisted: get_posting_date_confirmation |
| Description | The system shall maintain Accounts Settings records in the Accounts module. References: `credit_controller` → Role; `role_allowed_to_over_bill` → Role; `role_allowed_to_bypass_overdue_billing` → Role; `role_to_override_stop_action` → Role; `role_to_notify_on_depreciation_failure` → Role. Child tables: `repost_allowed_types` (Repost Allowed Types). Flags: `check_supplier_invoice_uniqueness`, `make_payment_via_journal_entry`, `unlink_payment_on_cancellation_of_invoice`, `unlink_advance_payment_on_cancelation_of_order`, `book_asset_depreciation_entry_automatically`, `add_taxes_from_item_tax_template`, `show_inclusive_tax_in_print`, `show_payment_schedule_in_print`, `allow_stale`, `automatically_fetch_payment_terms`, `automatically_process_deferred_accounting_entry`, `book_deferred_entries_via_journal_entry`, `submit_journal_entries`, `delete_linked_ledger_entries`, `enable_overdue_billing_threshold`, `enable_common_party_accounting`, `allow_multi_currency_invoices_against_single_party_account`, `show_balance_in_coa`, `book_tax_discount_loss`, `merge_similar_account_heads`, `auto_reconcile_payments`, `show_taxes_as_table_in_print`, `enable_party_matching`, `enable_fuzzy_matching`, `ignore_account_closing_balance`, `round_row_wise_tax`, `enable_immutable_ledger`, `calculate_depr_using_total_days`, `create_pr_in_draft_status`, `ignore_is_opening_check_for_reporting`, `maintain_same_internal_transaction_rate`, `confirm_before_resetting_posting_date`, `allow_pegged_currencies_exchange_rates`, `add_taxes_from_taxes_and_charges_template`, `fetch_valuation_rate_for_internal_transaction`, `use_legacy_budget_controller`, `use_legacy_controller_for_pcv`, `enable_discounts_and_margin`, `enable_loyalty_point_program`, `enable_accounting_dimensions`, `enable_subscription`, `fetch_payment_schedule_in_payment_request`, `automatically_run_rules_on_unreconciled_transactions`, `preview_mode`, `book_stock_expense_gl_entries`, `disable_include_dimensions`. Business logic hooks executed on the document pipeline: validate. Data model: 113 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid Accounts Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Accounts Settings |
| System Impact | table `accounts_settings` in service `accounts`; controller `services/accounts/controllers/accounts_settings.js` |

### AC-08: Advance Payment Ledger Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-08 |
| Requirement Name | Advance Payment Ledger Entry |
| Module | Accounts / DocType Advance Payment Ledger Entry |
| Priority | P0 |
| Actor | System Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/advance_payment_ledger_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\advance_payment_ledger_entry\advance_payment_ledger_entry.py` — 1 class members, 1 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Advance Payment Ledger Entry records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `voucher_type` → DocType; `against_voucher_type` → DocType; `currency` → Currency; `company` → Company. Flags: `delinked`. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a submitted Advance Payment Ledger Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `advance_payment_ledger_entry` in service `accounts`; controller `services/accounts/controllers/advance_payment_ledger_entry.js` |

### AC-09: Bank [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-09 |
| Requirement Name | Bank |
| Module | Accounts / DocType Bank |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank\bank.py` — 2 class members, 0 module functions; lifecycle hooks pending port: onload, on_trash |
| Description | The system shall maintain Bank records in the Accounts module. Each record shall be named per rule `field:bank_name`. Required fields: `bank_name` (Bank Name). Child tables: `bank_transaction_mapping` (Bank Transaction Mapping). The system shall reject the record with `Bank Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank, WHEN required fields (bank_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank violating the rule, WHEN it is saved, THEN the system blocks with "Bank Name is mandatory" |
| System Impact | table `bank` in service `accounts`; controller `services/accounts/controllers/bank.js` |

### AC-10: Bank Account [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-10 |
| Requirement Name | Bank Account |
| Module | Accounts / DocType Bank Account |
| Priority | P1 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_account.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_account\bank_account.py` — 7 class members, 7 module functions; lifecycle hooks pending port: onload, autoname, on_trash; whitelisted: get_bank_account_details, get_list, get_closing_balance_as_per_statement, set_closing_balance_as_per_statement |
| Description | The system shall maintain Bank Account records in the Accounts module. Required fields: `account_name` (Account Name), `bank` (Bank). References: `account` → Account; `bank` → Bank; `account_type` → Bank Account Type; `account_subtype` → Bank Account Subtype; `company` → Company; `party_type` → DocType. Flags: `is_default`, `is_company_account`, `disabled`, `is_credit_card`. The system shall reject the record with `GL Account required for a company bank account` when the rule fails. The system shall reject the record with `Bank Account cannot be both company and party account` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 30 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Account, WHEN required fields (account_name, bank) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank Account violating the rule, WHEN it is saved, THEN the system blocks with "GL Account required for a company bank account"<br>- GIVEN a Bank Account violating the rule, WHEN it is saved, THEN the system blocks with "Bank Account cannot be both company and party account" |
| System Impact | table `bank_account` in service `accounts`; controller `services/accounts/controllers/bank_account.js` |

### AC-11: Bank Account Balance [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-11 |
| Requirement Name | Bank Account Balance |
| Module | Accounts / DocType Bank Account Balance |
| Priority | P1 |
| Actor | System Manager, Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_account_balance.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_account_balance\bank_account_balance.py` — 1 class members, 1 module functions |
| Description | The system shall maintain Bank Account Balance records in the Accounts module. Required fields: `bank_account` (Bank Account), `date` (Date), `balance` (Balance). References: `bank_account` → Bank Account; `company` → Company. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Account Balance, WHEN required fields (bank_account, date, balance) are missing, THEN the system blocks save with a validation error |
| System Impact | table `bank_account_balance` in service `accounts`; controller `services/accounts/controllers/bank_account_balance.js` |

### AC-12: Bank Account Subtype [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-12 |
| Requirement Name | Bank Account Subtype |
| Module | Accounts / DocType Bank Account Subtype |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_account_subtype.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_account_subtype\bank_account_subtype.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Bank Account Subtype records in the Accounts module. Each record shall be named per rule `field:account_subtype`. The system shall reject the record with `Subtype name required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Bank Account Subtype violating the rule, WHEN it is saved, THEN the system blocks with "Subtype name required" |
| System Impact | table `bank_account_subtype` in service `accounts`; controller `services/accounts/controllers/bank_account_subtype.js` |

### AC-13: Bank Account Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-13 |
| Requirement Name | Bank Account Type |
| Module | Accounts / DocType Bank Account Type |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_account_type.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_account_type\bank_account_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Bank Account Type records in the Accounts module. Each record shall be named per rule `field:account_type`. The system shall reject the record with `Bank Account Type is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Bank Account Type violating the rule, WHEN it is saved, THEN the system blocks with "Bank Account Type is mandatory" |
| System Impact | table `bank_account_type` in service `accounts`; controller `services/accounts/controllers/bank_account_type.js` |

### AC-14: Bank Clearance [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-14 |
| Requirement Name | Bank Clearance |
| Module | Accounts / DocType Bank Clearance |
| Priority | P2 |
| Actor | Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_clearance.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_clearance\bank_clearance.py` — 3 class members, 4 module functions |
| Description | The system shall maintain Bank Clearance records in the Accounts module. Required fields: `account` (Account), `from_date` (From Date), `to_date` (To Date). References: `account` → Account; `account_currency` → Currency; `bank_account` → Bank Account. Child tables: `payment_entries` (Bank Clearance Detail). Flags: `include_reconciled_entries`, `include_pos_transactions`. The system shall reject the record with `To Date cannot be before From Date` when the rule fails. Reads/writes other doctypes: `Payment Entry`. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Clearance, WHEN required fields (account, from_date, to_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank Clearance violating the rule, WHEN it is saved, THEN the system blocks with "To Date cannot be before From Date" |
| System Impact | table `bank_clearance` in service `accounts`; controller `services/accounts/controllers/bank_clearance.js` |

### AC-15: Bank Guarantee [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-15 |
| Requirement Name | Bank Guarantee |
| Module | Accounts / DocType Bank Guarantee |
| Priority | P0 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_guarantee.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_guarantee\bank_guarantee.py` — 2 class members, 1 module functions; lifecycle hooks pending port: on_submit; whitelisted: get_voucher_details |
| Description | The system shall maintain Bank Guarantee records in the Accounts module. Each record shall be named per rule `ACC-BG-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `bg_type` (Bank Guarantee Type), `amount` (Amount), `start_date` (Start Date). References: `reference_doctype` → DocType; `customer` → Customer; `supplier` → Supplier; `project` → Project; `bank` → Bank; `bank_account` → Bank Account; `account` → Account; `amended_from` → Bank Guarantee. The system shall reject the record with `End Date cannot be before Start Date` when the rule fails. The system shall reject the record with `Validity (days) must be positive` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 30 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Guarantee, WHEN required fields (bg_type, amount, start_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank Guarantee violating the rule, WHEN it is saved, THEN the system blocks with "End Date cannot be before Start Date"<br>- GIVEN a Bank Guarantee violating the rule, WHEN it is saved, THEN the system blocks with "Validity (days) must be positive"<br>- GIVEN a submitted Bank Guarantee, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `bank_guarantee` in service `accounts`; controller `services/accounts/controllers/bank_guarantee.js` |

### AC-16: Bank Reconciliation Tool [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-16 |
| Requirement Name | Bank Reconciliation Tool |
| Module | Accounts / DocType Bank Reconciliation Tool |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_reconciliation_tool.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_reconciliation_tool\bank_reconciliation_tool.py` — 0 class members, 37 module functions; whitelisted: get_bank_transactions, get_account_balance, get_account_opening_balance, update_bank_transaction, create_journal_entry_bts, create_payment_entry_bts, get_older_unreconciled_transactions, update_clearance_date, clear_clearing_date, create_bulk_internal_transfer, create_internal_transfer, create_bulk_bank_entry_and_reconcile, create_bank_entry_and_reconcile, create_bulk_payment_entry_and_reconcile, create_payment_entry_and_reconcile, search_for_transfer_transaction, auto_reconcile_vouchers, reconcile_vouchers, get_linked_payments |
| Description | The system shall maintain Bank Reconciliation Tool records in the Accounts module. References: `company` → Company; `bank_account` → Bank Account; `account_currency` → Currency. Flags: `filter_by_reference_date`. Reads/writes other doctypes: `Bank Transaction`, `Payment Entry`. Business logic hooks executed on the document pipeline: validate. Data model: 16 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid Bank Reconciliation Tool, WHEN saved, THEN it is persisted and readable via /api/resource/Bank Reconciliation Tool |
| System Impact | table `bank_reconciliation_tool` in service `accounts`; controller `services/accounts/controllers/bank_reconciliation_tool.js` |

### AC-17: Bank Statement Import [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-17 |
| Requirement Name | Bank Statement Import |
| Module | Accounts / DocType Bank Statement Import |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_statement_import.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_statement_import\bank_statement_import.py` — 4 class members, 18 module functions; whitelisted: convert_mt940_to_csv, get_preview_from_template, form_start_import, download_errored_template, download_import_log, get_import_status, get_import_logs, upload_bank_statement |
| Description | The system shall maintain Bank Statement Import records in the Accounts module. Each record shall be named per rule `format:Bank Statement Import on {creation}`. Required fields: `company` (Company), `bank_account` (Bank Account), `reference_doctype` (Document Type), `import_type` (Import Type). References: `company` → Company; `bank_account` → Bank Account; `bank` → Bank; `reference_doctype` → DocType. Flags: `show_failed_logs`, `submit_after_import`, `mute_emails`, `custom_delimiters`, `use_csv_sniffer`, `import_mt940_fromat`. The system shall reject the record with `Import doc not found` when the rule fails. Reads/writes other doctypes: `Bank Statement Import`, `Bank Transaction`. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Statement Import, WHEN required fields (company, bank_account, reference_doctype) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank Statement Import violating the rule, WHEN it is saved, THEN the system blocks with "Import doc not found" |
| System Impact | table `bank_statement_import` in service `accounts`; controller `services/accounts/controllers/bank_statement_import.js` |

### AC-18: Bank Statement Import Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-18 |
| Requirement Name | Bank Statement Import Log |
| Module | Accounts / DocType Bank Statement Import Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_statement_import_log.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_statement_import_log\bank_statement_import_log.py` — 31 class members, 22 module functions; lifecycle hooks pending port: before_validate, before_insert, after_insert; whitelisted: get_statement_details, update_pdf_tables, reextract_pdf_table, set_pdf_table_header, update_column_mapping, set_header_index |
| Description | The system shall maintain Bank Statement Import Log records in the Accounts module. Required fields: `bank_account` (Bank Account), `file` (File). References: `bank_account` → Bank Account; `currency` → Currency. Child tables: `column_mapping` (Bank Statement Import Log Column Map). Business logic hooks executed on the document pipeline: validate. Data model: 24 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Statement Import Log, WHEN required fields (bank_account, file) are missing, THEN the system blocks save with a validation error |
| System Impact | table `bank_statement_import_log` in service `accounts`; controller `services/accounts/controllers/bank_statement_import_log.js` |

### AC-19: Bank Transaction [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-19 |
| Requirement Name | Bank Transaction |
| Module | Accounts / DocType Bank Transaction |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_transaction.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_transaction\bank_transaction.py` — 21 class members, 8 module functions; lifecycle hooks pending port: before_validate, before_update_after_submit, on_cancel; whitelisted: get_doctypes_for_bank_reconciliation, unreconcile_transaction, unreconcile_transaction_entry |
| Description | The system shall maintain Bank Transaction records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series). References: `bank_account` → Bank Account; `company` → Company; `currency` → Currency; `amended_from` → Bank Transaction; `party_type` → DocType; `matched_transaction_rule` → Bank Transaction Rule. Child tables: `payment_entries` (Bank Transaction Payments). Flags: `is_rule_evaluated`. The system shall reject the record with `Transaction cannot be both a deposit and a withdrawal` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 37 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Transaction, WHEN required fields (naming_series) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank Transaction violating the rule, WHEN it is saved, THEN the system blocks with "Transaction cannot be both a deposit and a withdrawal"<br>- GIVEN a submitted Bank Transaction, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `bank_transaction` in service `accounts`; controller `services/accounts/controllers/bank_transaction.js` |

### AC-20: Bank Transaction Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-20 |
| Requirement Name | Bank Transaction Rule |
| Module | Accounts / DocType Bank Transaction Rule |
| Priority | P1 |
| Actor | System Manager, Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bank_transaction_rule.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bank_transaction_rule\bank_transaction_rule.py` — 6 class members, 5 module functions; lifecycle hooks pending port: before_insert, on_trash; whitelisted: run_rule_evaluation |
| Description | The system shall maintain Bank Transaction Rule records in the Accounts module. Each record shall be named per rule `field:rule_name`. Required fields: `rule_name` (Rule Name), `transaction_type` (Transaction Type), `description_rules` (Description Rules), `classify_as` (Classify As), `priority` (Priority), `company` (Company). References: `account` → Account; `party_type` → DocType; `company` → Company. Child tables: `description_rules` (Bank Transaction Rule Description Conditions); `accounts` (Bank Transaction Rule Accounts). The system shall reject the record with `Rule Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Bank Transaction Rule, WHEN required fields (rule_name, transaction_type, description_rules) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bank Transaction Rule violating the rule, WHEN it is saved, THEN the system blocks with "Rule Name is mandatory" |
| System Impact | table `bank_transaction_rule` in service `accounts`; controller `services/accounts/controllers/bank_transaction_rule.js` |

### AC-21: Bisect Accounting Statements [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-21 |
| Requirement Name | Bisect Accounting Statements |
| Module | Accounts / DocType Bisect Accounting Statements |
| Priority | P2 |
| Actor | Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bisect_accounting_statements.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bisect_accounting_statements\bisect_accounting_statements.py` — 13 class members, 0 module functions |
| Description | The system shall maintain Bisect Accounting Statements records in the Accounts module. References: `current_node` → Bisect Nodes; `company` → Company. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid Bisect Accounting Statements, WHEN saved, THEN it is persisted and readable via /api/resource/Bisect Accounting Statements |
| System Impact | table `bisect_accounting_statements` in service `accounts`; controller `services/accounts/controllers/bisect_accounting_statements.js` |

### AC-22: Bisect Nodes [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-22 |
| Requirement Name | Bisect Nodes |
| Module | Accounts / DocType Bisect Nodes |
| Priority | P1 |
| Actor | Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/bisect_nodes.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\bisect_nodes\bisect_nodes.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Bisect Nodes records in the Accounts module. Each record shall be named per rule `autoincrement`. References: `root` → Bisect Nodes; `left_child` → Bisect Nodes; `right_child` → Bisect Nodes. Flags: `generated`. Business logic hooks executed on the document pipeline: validate. Data model: 9 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid Bisect Nodes, WHEN saved, THEN it is persisted and readable via /api/resource/Bisect Nodes |
| System Impact | table `bisect_nodes` in service `accounts`; controller `services/accounts/controllers/bisect_nodes.js` |

### AC-23: Budget [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-23 |
| Requirement Name | Budget |
| Module | Accounts / DocType Budget |
| Priority | P0 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/budget.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\budget\budget.py` — 27 class members, 17 module functions; lifecycle hooks pending port: before_save, before_update_after_submit, on_update; whitelisted: revise_budget |
| Description | The system shall maintain Budget records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `budget_against` (Budget Against), `company` (Company), `naming_series` (Series), `account` (Account), `budget_amount` (Budget Amount), `from_fiscal_year` (From Fiscal Year), `to_fiscal_year` (To Fiscal Year), `distribution_frequency` (Distribution Frequency). References: `company` → Company; `cost_center` → Cost Center; `project` → Project; `amended_from` → Budget; `account` → Account; `from_fiscal_year` → Fiscal Year; `to_fiscal_year` → Fiscal Year. Child tables: `budget_distribution` (Budget Distribution). Flags: `applicable_on_material_request`, `applicable_on_purchase_order`, `applicable_on_booking_actual_expenses`, `applicable_on_cumulative_expense`, `distribute_equally`. The system shall reject the record with `Budget Against is mandatory` when the rule fails. The system shall reject the record with `Budget Amount cannot be 0` when the rule fails. The system shall reject the record with `Budget Amount cannot be negative` when the rule fails. The system shall reject the record with `From Fiscal Year cannot be greater than To Fiscal Year` when the rule fails. The system shall reject the record with `Budget ${dup[0].name} already exists for this combination` when the rule fails. The system shall reject the record with `Monthly Distribution percentages must total 100% (got ${total}%)` when the rule fails. Reads/writes other doctypes: `Budget`, `Monthly Distribution Percentage`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 41 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Budget, WHEN required fields (budget_against, company, naming_series) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Budget violating the rule, WHEN it is saved, THEN the system blocks with "Budget Against is mandatory"<br>- GIVEN a Budget violating the rule, WHEN it is saved, THEN the system blocks with "Budget Amount cannot be 0"<br>- GIVEN a Budget violating the rule, WHEN it is saved, THEN the system blocks with "Budget Amount cannot be negative"<br>- GIVEN a Budget violating the rule, WHEN it is saved, THEN the system blocks with "From Fiscal Year cannot be greater than To Fiscal Year"<br>- GIVEN a Budget violating the rule, WHEN it is saved, THEN the system blocks with "Budget ${dup[0].name} already exists for this combination"<br>- GIVEN a Budget violating the rule, WHEN it is saved, THEN the system blocks with "Monthly Distribution percentages must total 100% (got ${total}%)"<br>- GIVEN a submitted Budget, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `budget` in service `accounts`; controller `services/accounts/controllers/budget.js` |

### AC-24: Cashier Closing [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-24 |
| Requirement Name | Cashier Closing |
| Module | Accounts / DocType Cashier Closing |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/cashier_closing.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\cashier_closing\cashier_closing.py` — 5 class members, 0 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain Cashier Closing records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `user` (User), `from_time` (From Time), `time` (To Time). References: `user` → User; `amended_from` → Cashier Closing. Child tables: `payments` (Cashier Closing Payments). Reads/writes other doctypes: `Payment Entry`. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Cashier Closing, WHEN required fields (user, from_time, time) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Cashier Closing, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `cashier_closing` in service `accounts`; controller `services/accounts/controllers/cashier_closing.js` |

### AC-25: Chart of Accounts Importer [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-25 |
| Requirement Name | Chart of Accounts Importer |
| Module | Accounts / DocType Chart of Accounts Importer |
| Priority | P2 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/chart_of_accounts_importer.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\chart_of_accounts_importer\chart_of_accounts_importer.py` — 2 class members, 23 module functions; whitelisted: validate_company, import_coa, get_coa, download_template |
| Description | The system shall maintain Chart of Accounts Importer records in the Accounts module. References: `company` → Company. The system shall reject the record with `Company is mandatory` when the rule fails. The system shall reject the record with `Provide a tree array of accounts` when the rule fails. Reads/writes other doctypes: `Account`. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Chart of Accounts Importer violating the rule, WHEN it is saved, THEN the system blocks with "Company is mandatory"<br>- GIVEN a Chart of Accounts Importer violating the rule, WHEN it is saved, THEN the system blocks with "Provide a tree array of accounts" |
| System Impact | table `chart_of_accounts_importer` in service `accounts`; controller `services/accounts/controllers/chart_of_accounts_importer.js` |

### AC-26: Cheque Print Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-26 |
| Requirement Name | Cheque Print Template |
| Module | Accounts / DocType Cheque Print Template |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/cheque_print_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\cheque_print_template\cheque_print_template.py` — 0 class members, 3 module functions; whitelisted: create_or_update_cheque_print_format |
| Description | The system shall maintain Cheque Print Template records in the Accounts module. Each record shall be named per rule `field:bank_name`. Required fields: `bank_name` (Bank Name). Flags: `has_print_format`, `is_account_payable`. The system shall reject the record with `Print positions cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 40 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Cheque Print Template, WHEN required fields (bank_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Cheque Print Template violating the rule, WHEN it is saved, THEN the system blocks with "Print positions cannot be negative" |
| System Impact | table `cheque_print_template` in service `accounts`; controller `services/accounts/controllers/cheque_print_template.js` |

### AC-27: Cost Center [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-27 |
| Requirement Name | Cost Center |
| Module | Accounts / DocType Cost Center |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/cost_center.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\cost_center\cost_center.py` — 15 class members, 2 module functions; lifecycle hooks pending port: before_rename, after_rename |
| Description | The system shall maintain Cost Center records in the Accounts module. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `cost_center_name` (Cost Center Name), `parent_cost_center` (Parent Cost Center), `company` (Company). References: `parent_cost_center` → Cost Center; `company` → Company; `old_parent` → Cost Center. Flags: `is_group`, `disabled`. The system shall reject the record with `Cost Center cannot be its own parent` when the rule fails. The system shall reject the record with `Parent ${doc.parent_cost_center} is not a group` when the rule fails. The system shall reject the record with `Parent Cost Center must belong to the same Company` when the rule fails. Reads/writes other doctypes: `Company`, `Cost Center`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 11 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Cost Center, WHEN required fields (cost_center_name, parent_cost_center, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Cost Center violating the rule, WHEN it is saved, THEN the system blocks with "Cost Center cannot be its own parent"<br>- GIVEN a Cost Center violating the rule, WHEN it is saved, THEN the system blocks with "Parent ${doc.parent_cost_center} is not a group"<br>- GIVEN a Cost Center violating the rule, WHEN it is saved, THEN the system blocks with "Parent Cost Center must belong to the same Company" |
| System Impact | table `cost_center` in service `accounts`; controller `services/accounts/controllers/cost_center.js` |

### AC-28: Cost Center Allocation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-28 |
| Requirement Name | Cost Center Allocation |
| Module | Accounts / DocType Cost Center Allocation |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/cost_center_allocation.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\cost_center_allocation\cost_center_allocation.py` — 12 class members, 0 module functions |
| Description | The system shall maintain Cost Center Allocation records in the Accounts module. Each record shall be named per rule `CC-ALLOC-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `main_cost_center` (Main Cost Center), `valid_from` (Valid From), `company` (Company), `allocation_percentages` (Cost Center Allocation Percentages). References: `main_cost_center` → Cost Center; `company` → Company; `amended_from` → Cost Center Allocation. Child tables: `allocation_percentages` (Cost Center Allocation Percentage). The system shall reject the record with `Upto Date cannot be before Valid From` when the rule fails. The system shall reject the record with `Allocation percentages must total 100% (got ${total}%)` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 7 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Cost Center Allocation, WHEN required fields (main_cost_center, valid_from, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Cost Center Allocation violating the rule, WHEN it is saved, THEN the system blocks with "Upto Date cannot be before Valid From"<br>- GIVEN a Cost Center Allocation violating the rule, WHEN it is saved, THEN the system blocks with "Allocation percentages must total 100% (got ${total}%)"<br>- GIVEN a submitted Cost Center Allocation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `cost_center_allocation` in service `accounts`; controller `services/accounts/controllers/cost_center_allocation.js` |

### AC-29: Coupon Code [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-29 |
| Requirement Name | Coupon Code |
| Module | Accounts / DocType Coupon Code |
| Priority | P1 |
| Actor | System Manager, Accounts User, Sales Manager, Website Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/coupon_code.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\coupon_code\coupon_code.py` — 3 class members, 0 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Coupon Code records in the Accounts module. Each record shall be named per rule `field:coupon_name`. Required fields: `coupon_name` (Coupon Name), `coupon_type` (Coupon Type). References: `customer` → Customer; `pricing_rule` → Pricing Rule; `amended_from` → Coupon Code. Flags: `from_external_ecomm_platform`. The system shall reject the record with `Coupon Code is mandatory` when the rule fails. The system shall reject the record with `Pricing Rule is mandatory` when the rule fails. The system shall reject the record with `Valid Upto cannot be before Valid From` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 15 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Coupon Code, WHEN required fields (coupon_name, coupon_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Coupon Code violating the rule, WHEN it is saved, THEN the system blocks with "Coupon Code is mandatory"<br>- GIVEN a Coupon Code violating the rule, WHEN it is saved, THEN the system blocks with "Pricing Rule is mandatory"<br>- GIVEN a Coupon Code violating the rule, WHEN it is saved, THEN the system blocks with "Valid Upto cannot be before Valid From" |
| System Impact | table `coupon_code` in service `accounts`; controller `services/accounts/controllers/coupon_code.js` |

### AC-30: Currency Exchange Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-30 |
| Requirement Name | Currency Exchange Settings |
| Module | Accounts / DocType Currency Exchange Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/currency_exchange_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\currency_exchange_settings\currency_exchange_settings.py` — 7 class members, 5 module functions; lifecycle hooks pending port: on_update; whitelisted: get_api_endpoint |
| Description | The system shall maintain Currency Exchange Settings records in the Accounts module. Required fields: `api_endpoint` (API Endpoint), `req_params` (Parameters), `result_key` (Result Key), `service_provider` (Service Provider). Child tables: `req_params` (Currency Exchange Settings Details); `result_key` (Currency Exchange Settings Result). Flags: `disabled`, `use_http`. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Currency Exchange Settings, WHEN required fields (api_endpoint, req_params, result_key) are missing, THEN the system blocks save with a validation error |
| System Impact | table `currency_exchange_settings` in service `accounts`; controller `services/accounts/controllers/currency_exchange_settings.js` |

### AC-31: Dunning [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-31 |
| Requirement Name | Dunning |
| Module | Accounts / DocType Dunning |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/dunning.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\dunning\dunning.py` — 17 class members, 12 module functions; lifecycle hooks pending port: on_cancel |
| Description | The system shall maintain Dunning records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `posting_date` (Date), `customer` (Customer). References: `company` → Company; `dunning_type` → Dunning Type; `language` → Language; `letter_head` → Letter Head; `amended_from` → Dunning; `customer` → Customer; `superseded_by` → Dunning; `income_account` → Account; `customer_address` → Address; `contact_person` → Contact; `cost_center` → Cost Center; `company_address` → Address; `currency` → Currency. Child tables: `overdue_payments` (Overdue Payment). Reads/writes other doctypes: `Sales Invoice`, `Dunning Type`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 55 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Dunning, WHEN required fields (company, posting_date, customer) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Dunning, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `dunning` in service `accounts`; controller `services/accounts/controllers/dunning.js` |

### AC-32: Dunning Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-32 |
| Requirement Name | Dunning Type |
| Module | Accounts / DocType Dunning Type |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/dunning_type.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\dunning_type\dunning_type.py` — 9 class members, 0 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Dunning Type records in the Accounts module. Required fields: `dunning_type` (Dunning Type), `company` (Company). References: `income_account` → Account; `cost_center` → Cost Center; `company` → Company. Child tables: `dunning_letter_text` (Dunning Letter Text). Flags: `is_default`. The system shall reject the record with `Dunning Type is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 14 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Dunning Type, WHEN required fields (dunning_type, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Dunning Type violating the rule, WHEN it is saved, THEN the system blocks with "Dunning Type is mandatory" |
| System Impact | table `dunning_type` in service `accounts`; controller `services/accounts/controllers/dunning_type.js` |

### AC-33: Exchange Rate Revaluation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-33 |
| Requirement Name | Exchange Rate Revaluation |
| Module | Accounts / DocType Exchange Rate Revaluation |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/exchange_rate_revaluation.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\exchange_rate_revaluation\exchange_rate_revaluation.py` — 18 class members, 2 module functions; lifecycle hooks pending port: on_cancel; whitelisted: get_account_details |
| Description | The system shall maintain Exchange Rate Revaluation records in the Accounts module. Each record shall be named per rule `ACC-ERR-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `company` (Company), `accounts` (Exchange Rate Revaluation Account). References: `company` → Company; `amended_from` → Exchange Rate Revaluation. Child tables: `accounts` (Exchange Rate Revaluation Account). Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 13 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Exchange Rate Revaluation, WHEN required fields (posting_date, company, accounts) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Exchange Rate Revaluation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `exchange_rate_revaluation` in service `accounts`; controller `services/accounts/controllers/exchange_rate_revaluation.js` |

### AC-34: Finance Book [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-34 |
| Requirement Name | Finance Book |
| Module | Accounts / DocType Finance Book |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/finance_book.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\finance_book\finance_book.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Finance Book records in the Accounts module. Each record shall be named per rule `field:finance_book_name`. The system shall reject the record with `Finance Book Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Finance Book violating the rule, WHEN it is saved, THEN the system blocks with "Finance Book Name is mandatory" |
| System Impact | table `finance_book` in service `accounts`; controller `services/accounts/controllers/finance_book.js` |

### AC-35: Financial Report Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-35 |
| Requirement Name | Financial Report Template |
| Module | Accounts / DocType Financial Report Template |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/financial_report_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\financial_report_template\financial_report_template.py` — 8 class members, 2 module functions; lifecycle hooks pending port: before_validate, on_update, on_trash |
| Description | The system shall maintain Financial Report Template records in the Accounts module. Each record shall be named per rule `field:template_name`. Required fields: `template_name` (Template Name), `report_type` (Report Type). References: `module` → Module Def. Child tables: `rows` (Financial Report Row). Flags: `disabled`. The system shall reject the record with `Report Type is mandatory` when the rule fails. The system shall reject the record with `Every report row needs an Account` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Financial Report Template, WHEN required fields (template_name, report_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Financial Report Template violating the rule, WHEN it is saved, THEN the system blocks with "Report Type is mandatory"<br>- GIVEN a Financial Report Template violating the rule, WHEN it is saved, THEN the system blocks with "Every report row needs an Account" |
| System Impact | table `financial_report_template` in service `accounts`; controller `services/accounts/controllers/financial_report_template.js` |

### AC-36: Fiscal Year [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-36 |
| Requirement Name | Fiscal Year |
| Module | Accounts / DocType Fiscal Year |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/fiscal_year.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\fiscal_year\fiscal_year.py` — 6 class members, 2 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Fiscal Year records in the Accounts module. Each record shall be named per rule `field:year`. Required fields: `year` (Year Name), `year_start_date` (Year Start Date), `year_end_date` (Year End Date). Child tables: `companies` (Fiscal Year Company). Flags: `disabled`, `auto_created`, `is_short_year`. The system shall reject the record with `Year End Date cannot be before Year Start Date` when the rule fails. The system shall reject the record with `Fiscal Year ${y.name} overlaps with ${start.toDateString()} – ${end.toDateString()}` when the rule fails. Reads/writes other doctypes: `Fiscal Year`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 7 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Fiscal Year, WHEN required fields (year, year_start_date, year_end_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Fiscal Year violating the rule, WHEN it is saved, THEN the system blocks with "Year End Date cannot be before Year Start Date"<br>- GIVEN a Fiscal Year violating the rule, WHEN it is saved, THEN the system blocks with "Fiscal Year ${y.name} overlaps with ${start.toDateString()} – ${end.toDateString()}" |
| System Impact | table `fiscal_year` in service `accounts`; controller `services/accounts/controllers/fiscal_year.js` |

### AC-37: GL Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-37 |
| Requirement Name | GL Entry |
| Module | Accounts / DocType GL Entry |
| Priority | P0 |
| Actor | System Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/gl_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\gl_entry\gl_entry.py` — 14 class members, 5 module functions; lifecycle hooks pending port: autoname, on_update, on_cancel |
| Description | The system shall maintain GL Entry records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `account` → Account; `party_type` → DocType; `cost_center` → Cost Center; `account_currency` → Currency; `against_voucher_type` → DocType; `voucher_type` → DocType; `project` → Project; `fiscal_year` → Fiscal Year; `company` → Company; `finance_book` → Finance Book; `transaction_currency` → Currency. Flags: `is_cancelled`. The system shall reject the record with `GL Entry cannot have both Debit and Credit` when the rule fails. The system shall reject the record with `Account is mandatory` when the rule fails. The system shall reject the record with `Voucher Type and Voucher No are mandatory` when the rule fails. The system shall reject the record with `Account ${doc.account} is frozen` when the rule fails. Reads/writes other doctypes: `Account`. Business logic hooks executed on the document pipeline: validate, beforeInsert. Data model: 46 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a GL Entry violating the rule, WHEN it is saved, THEN the system blocks with "GL Entry cannot have both Debit and Credit"<br>- GIVEN a GL Entry violating the rule, WHEN it is saved, THEN the system blocks with "Account is mandatory"<br>- GIVEN a GL Entry violating the rule, WHEN it is saved, THEN the system blocks with "Voucher Type and Voucher No are mandatory"<br>- GIVEN a GL Entry violating the rule, WHEN it is saved, THEN the system blocks with "Account ${doc.account} is frozen"<br>- GIVEN a submitted GL Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `gl_entry` in service `accounts`; controller `services/accounts/controllers/gl_entry.js` |

### AC-38: Invoice Discounting [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-38 |
| Requirement Name | Invoice Discounting |
| Module | Accounts / DocType Invoice Discounting |
| Priority | P0 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/invoice_discounting.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\invoice_discounting\invoice_discounting.py` — 13 class members, 2 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: get_invoices |
| Description | The system shall maintain Invoice Discounting records in the Accounts module. Each record shall be named per rule `ACC-INV-DISC-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `company` (Company), `invoices` (Invoices), `short_term_loan` (Short Term Loan Account), `bank_account` (Bank Account), `bank_charges_account` (Bank Charges Account), `accounts_receivable_credit` (Accounts Receivable Credit Account), `accounts_receivable_discounted` (Accounts Receivable Discounted Account), `accounts_receivable_unpaid` (Accounts Receivable Unpaid Account). References: `company` → Company; `short_term_loan` → Account; `bank_account` → Account; `bank_charges_account` → Account; `accounts_receivable_credit` → Account; `accounts_receivable_discounted` → Account; `accounts_receivable_unpaid` → Account; `amended_from` → Invoice Discounting. Child tables: `invoices` (Discounted Invoice). Reads/writes other doctypes: `Sales Invoice`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 22 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Invoice Discounting, WHEN required fields (posting_date, company, invoices) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Invoice Discounting, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `invoice_discounting` in service `accounts`; controller `services/accounts/controllers/invoice_discounting.js` |

### AC-39: Item Tax Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-39 |
| Requirement Name | Item Tax Template |
| Module | Accounts / DocType Item Tax Template |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/item_tax_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\item_tax_template\item_tax_template.py` — 4 class members, 0 module functions |
| Description | The system shall maintain Item Tax Template records in the Accounts module. Required fields: `title` (Title), `taxes` (Tax Rates), `company` (Company). References: `company` → Company. Child tables: `taxes` (Item Tax Template Detail). Flags: `disabled`. The system shall reject the record with `Title is mandatory` when the rule fails. The system shall reject the record with `Tax Type (account head) required in tax rows` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 6 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Item Tax Template, WHEN required fields (title, taxes, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Tax Template violating the rule, WHEN it is saved, THEN the system blocks with "Title is mandatory"<br>- GIVEN a Item Tax Template violating the rule, WHEN it is saved, THEN the system blocks with "Tax Type (account head) required in tax rows" |
| System Impact | table `item_tax_template` in service `accounts`; controller `services/accounts/controllers/item_tax_template.js` |

### AC-40: Journal Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-40 |
| Requirement Name | Journal Entry |
| Module | Accounts / DocType Journal Entry |
| Priority | P0 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/journal_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\journal_entry\journal_entry.py` — 62 class members, 8 module functions; lifecycle hooks pending port: on_submit, on_update_after_submit, on_cancel, on_trash; whitelisted: get_default_bank_cash_account, get_outstanding, get_party_account_and_currency, get_account_details_and_party_type, get_exchange_rate |
| Description | The system shall maintain Journal Entry records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `voucher_type` (Entry Type), `naming_series` (Series), `posting_date` (Posting Date), `company` (Company), `accounts` (Accounting Entries). References: `company` → Company; `finance_book` → Finance Book; `total_amount_currency` → Currency; `inter_company_journal_entry_reference` → Journal Entry; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `mode_of_payment` → Mode of Payment; `payment_order` → Payment Order; `stock_entry` → Stock Entry; `auto_repeat` → Auto Repeat; `amended_from` → Journal Entry; `from_template` → Journal Entry Template; `tax_withholding_category` → Tax Withholding Category; `reversal_of` → Journal Entry; `process_deferred_accounting` → Process Deferred Accounting; `periodic_entry_difference_account` → Account; `stock_asset_account` → Account; `tax_withholding_group` → Tax Withholding Group. Child tables: `accounts` (Journal Entry Account); `tax_withholding_entries` (Tax Withholding Entry). Flags: `multi_currency`, `apply_tds`, `is_system_generated`, `for_all_stock_asset_accounts`, `party_not_required`, `ignore_tax_withholding_threshold`, `override_tax_withholding_entries`, `custom_remark`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 74 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Journal Entry, WHEN required fields (voucher_type, naming_series, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Journal Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `journal_entry` in service `accounts`; controller `services/accounts/controllers/journal_entry.js` |

### AC-41: Journal Entry Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-41 |
| Requirement Name | Journal Entry Template |
| Module | Accounts / DocType Journal Entry Template |
| Priority | P1 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/journal_entry_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\journal_entry_template\journal_entry_template.py` — 3 class members, 1 module functions; whitelisted: get_naming_series |
| Description | The system shall maintain Journal Entry Template records in the Accounts module. Each record shall be named per rule `field:template_title`. Required fields: `voucher_type` (Journal Entry Type), `company` (Company), `naming_series` (Series), `template_title` (Template Title). References: `company` → Company. Child tables: `accounts` (Journal Entry Template Account). Flags: `multi_currency`. The system shall reject the record with `Journal Entry Template not found` when the rule fails. The system shall reject the record with `Journal Entry Template requires at least one account row` when the rule fails. Reads/writes other doctypes: `Journal Entry Template`, `Journal Entry`. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Journal Entry Template, WHEN required fields (voucher_type, company, naming_series) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Journal Entry Template violating the rule, WHEN it is saved, THEN the system blocks with "Journal Entry Template not found"<br>- GIVEN a Journal Entry Template violating the rule, WHEN it is saved, THEN the system blocks with "Journal Entry Template requires at least one account row" |
| System Impact | table `journal_entry_template` in service `accounts`; controller `services/accounts/controllers/journal_entry_template.js` |

### AC-42: Ledger Health [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-42 |
| Requirement Name | Ledger Health |
| Module | Accounts / DocType Ledger Health |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/ledger_health.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\ledger_health\ledger_health.py` — 0 class members, 3 module functions |
| Description | The system shall maintain Ledger Health records in the Accounts module. Each record shall be named per rule `autoincrement`. Flags: `debit_credit_mismatch`, `general_and_payment_ledger_mismatch`. Reads/writes other doctypes: `GL Entry`. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid Ledger Health, WHEN saved, THEN it is persisted and readable via /api/resource/Ledger Health |
| System Impact | table `ledger_health` in service `accounts`; controller `services/accounts/controllers/ledger_health.js` |

### AC-43: Ledger Health Monitor [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-43 |
| Requirement Name | Ledger Health Monitor |
| Module | Accounts / DocType Ledger Health Monitor |
| Priority | P2 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/ledger_health_monitor.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\ledger_health_monitor\ledger_health_monitor.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Ledger Health Monitor records in the Accounts module. Required fields: `monitor_for_last_x_days` (Monitor for Last 'X' days). Child tables: `companies` (Ledger Health Monitor Company). Flags: `enable_health_monitor`, `debit_credit_mismatch`, `general_and_payment_ledger_mismatch`. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Ledger Health Monitor, WHEN required fields (monitor_for_last_x_days) are missing, THEN the system blocks save with a validation error |
| System Impact | table `ledger_health_monitor` in service `accounts`; controller `services/accounts/controllers/ledger_health_monitor.js` |

### AC-44: Ledger Merge [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-44 |
| Requirement Name | Ledger Merge |
| Module | Accounts / DocType Ledger Merge |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/ledger_merge.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\ledger_merge\ledger_merge.py` — 1 class members, 2 module functions; whitelisted: form_start_merge |
| Description | The system shall maintain Ledger Merge records in the Accounts module. Each record shall be named per rule `format:{account_name} merger on {creation}`. Required fields: `account` (Account), `merge_accounts` (Accounts to Merge), `company` (Company), `root_type` (Root Type), `account_name` (Account Name). References: `account` → Account; `company` → Company. Child tables: `merge_accounts` (Ledger Merge Accounts). Flags: `is_group`. The system shall reject the record with `Ledger Merge requires accounts to merge` when the rule fails. The system shall reject the record with `Cannot merge an account into itself` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 11 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Ledger Merge, WHEN required fields (account, merge_accounts, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Ledger Merge violating the rule, WHEN it is saved, THEN the system blocks with "Ledger Merge requires accounts to merge"<br>- GIVEN a Ledger Merge violating the rule, WHEN it is saved, THEN the system blocks with "Cannot merge an account into itself" |
| System Impact | table `ledger_merge` in service `accounts`; controller `services/accounts/controllers/ledger_merge.js` |

### AC-45: Loyalty Point Entry [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-45 |
| Requirement Name | Loyalty Point Entry |
| Module | Accounts / DocType Loyalty Point Entry |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/loyalty_point_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\loyalty_point_entry\loyalty_point_entry.py` — 0 class members, 2 module functions |
| Description | The system shall maintain Loyalty Point Entry records in the Accounts module. Required fields: `loyalty_program` (Loyalty Program), `customer` (Customer), `loyalty_points` (Loyalty Points), `expiry_date` (Expiry Date), `posting_date` (Posting Date), `company` (Company), `invoice_type` (Invoice Type). References: `loyalty_program` → Loyalty Program; `customer` → Customer; `redeem_against` → Loyalty Point Entry; `company` → Company; `invoice_type` → DocType. The system shall reject the record with `Expiry Date cannot be before Posting Date` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Loyalty Point Entry, WHEN required fields (loyalty_program, customer, loyalty_points) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Loyalty Point Entry violating the rule, WHEN it is saved, THEN the system blocks with "Expiry Date cannot be before Posting Date" |
| System Impact | table `loyalty_point_entry` in service `accounts`; controller `services/accounts/controllers/loyalty_point_entry.js` |

### AC-46: Loyalty Program [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-46 |
| Requirement Name | Loyalty Program |
| Module | Accounts / DocType Loyalty Program |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/loyalty_program.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\loyalty_program\loyalty_program.py` — 2 class members, 9 module functions; whitelisted: get_loyalty_program_details_with_points, get_loyalty_program_details, get_redeemption_factor |
| Description | The system shall maintain Loyalty Program records in the Accounts module. Each record shall be named per rule `field:loyalty_program_name`. Required fields: `loyalty_program_name` (Loyalty Program Name), `from_date` (From Date), `collection_rules` (Collection Rules). References: `customer_group` → Customer Group; `customer_territory` → Territory; `expense_account` → Account; `cost_center` → Cost Center; `company` → Company; `project` → Project. Child tables: `collection_rules` (Loyalty Program Collection). Flags: `auto_opt_in`. The system shall reject the record with `Tier factor must be positive` when the rule fails. The system shall reject the record with `Expiry duration must be positive` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 22 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Loyalty Program, WHEN required fields (loyalty_program_name, from_date, collection_rules) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Loyalty Program violating the rule, WHEN it is saved, THEN the system blocks with "Tier factor must be positive"<br>- GIVEN a Loyalty Program violating the rule, WHEN it is saved, THEN the system blocks with "Expiry duration must be positive" |
| System Impact | table `loyalty_program` in service `accounts`; controller `services/accounts/controllers/loyalty_program.js` |

### AC-47: Mode of Payment [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-47 |
| Requirement Name | Mode of Payment |
| Module | Accounts / DocType Mode of Payment |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/mode_of_payment.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\mode_of_payment\mode_of_payment.py` — 4 class members, 1 module functions |
| Description | The system shall maintain Mode of Payment records in the Accounts module. Each record shall be named per rule `field:mode_of_payment`. Required fields: `mode_of_payment` (Mode of Payment). Child tables: `accounts` (Mode of Payment Account). Flags: `enabled`. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Mode of Payment, WHEN required fields (mode_of_payment) are missing, THEN the system blocks save with a validation error |
| System Impact | table `mode_of_payment` in service `accounts`; controller `services/accounts/controllers/mode_of_payment.js` |

### AC-48: Monthly Distribution [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-48 |
| Requirement Name | Monthly Distribution |
| Module | Accounts / DocType Monthly Distribution |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/monthly_distribution.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\monthly_distribution\monthly_distribution.py` — 2 class members, 2 module functions |
| Description | The system shall maintain Monthly Distribution records in the Accounts module. Each record shall be named per rule `field:distribution_id`. Required fields: `distribution_id` (Distribution Name). References: `fiscal_year` → Fiscal Year. Child tables: `percentages` (Monthly Distribution Percentage). The system shall reject the record with `Percentage allocation must total 100% (got ${total}%)` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Monthly Distribution, WHEN required fields (distribution_id) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Monthly Distribution violating the rule, WHEN it is saved, THEN the system blocks with "Percentage allocation must total 100% (got ${total}%)" |
| System Impact | table `monthly_distribution` in service `accounts`; controller `services/accounts/controllers/monthly_distribution.js` |

### AC-49: Opening Invoice Creation Tool [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-49 |
| Requirement Name | Opening Invoice Creation Tool |
| Module | Accounts / DocType Opening Invoice Creation Tool |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/opening_invoice_creation_tool.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\opening_invoice_creation_tool\opening_invoice_creation_tool.py` — 10 class members, 3 module functions; lifecycle hooks pending port: onload; whitelisted: get_temporary_opening_account |
| Description | The system shall maintain Opening Invoice Creation Tool records in the Accounts module. Required fields: `company` (Company), `invoice_type` (Invoice Type), `invoices`. References: `company` → Company; `cost_center` → Cost Center; `project` → Project. Child tables: `invoices` (Opening Invoice Creation Tool Item). Flags: `create_missing_party`. The system shall reject the record with `Each invoice row needs a Party and Outstanding Amount` when the rule fails. The system shall reject the record with `Tool doc not found` when the rule fails. Reads/writes other doctypes: `Opening Invoice Creation Tool`, `Opening Invoice Creation Tool Item`. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Opening Invoice Creation Tool, WHEN required fields (company, invoice_type, invoices) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Opening Invoice Creation Tool violating the rule, WHEN it is saved, THEN the system blocks with "Each invoice row needs a Party and Outstanding Amount"<br>- GIVEN a Opening Invoice Creation Tool violating the rule, WHEN it is saved, THEN the system blocks with "Tool doc not found" |
| System Impact | table `opening_invoice_creation_tool` in service `accounts`; controller `services/accounts/controllers/opening_invoice_creation_tool.js` |

### AC-50: Party Link [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-50 |
| Requirement Name | Party Link |
| Module | Accounts / DocType Party Link |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/party_link.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\party_link\party_link.py` — 1 class members, 1 module functions; whitelisted: create_party_link |
| Description | The system shall maintain Party Link records in the Accounts module. Each record shall be named per rule `ACC-PT-LNK-.###.`. Required fields: `primary_role` (Primary Role). References: `primary_role` → DocType; `secondary_role` → DocType. The system shall reject the record with `Primary party details are mandatory` when the rule fails. The system shall reject the record with `Secondary party details are mandatory` when the rule fails. The system shall reject the record with `Cannot link a party to itself` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Party Link, WHEN required fields (primary_role) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Party Link violating the rule, WHEN it is saved, THEN the system blocks with "Primary party details are mandatory"<br>- GIVEN a Party Link violating the rule, WHEN it is saved, THEN the system blocks with "Secondary party details are mandatory"<br>- GIVEN a Party Link violating the rule, WHEN it is saved, THEN the system blocks with "Cannot link a party to itself" |
| System Impact | table `party_link` in service `accounts`; controller `services/accounts/controllers/party_link.js` |

### AC-51: Payment Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-51 |
| Requirement Name | Payment Entry |
| Module | Accounts / DocType Payment Entry |
| Priority | P0 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_entry\payment_entry.py` — 89 class members, 52 module functions; lifecycle hooks pending port: before_save, on_submit, on_update_after_submit, on_cancel, on_trash, on_recurring; whitelisted: get_outstanding_reference_documents, get_party_details, get_party_balance, get_account_details, get_company_defaults, get_reference_details, get_payment_entry, make_payment_order, get_linked_bank_transactions |
| Description | The system shall maintain Payment Entry records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `payment_type` (Payment Type), `posting_date` (Posting Date), `company` (Company), `paid_from` (Account Paid From), `paid_from_account_currency` (Account Currency (From)), `paid_to` (Account Paid To), `paid_to_account_currency` (Account Currency (To)), `paid_amount` (Paid Amount), `source_exchange_rate` (Source Exchange Rate), `base_paid_amount` (Paid Amount (Company Currency)), `received_amount` (Received Amount), `target_exchange_rate` (Target Exchange Rate), `base_received_amount` (Received Amount (Company Currency)). References: `company` → Company; `cost_center` → Cost Center; `mode_of_payment` → Mode of Payment; `party_type` → DocType; `contact_person` → Contact; `paid_from` → Account; `paid_from_account_currency` → Currency; `paid_from_bank_account` → Bank Account; `paid_to` → Account; `paid_to_account_currency` → Currency; `paid_to_bank_account` → Bank Account; `project` → Project; `letter_head` → Letter Head; `print_heading` → Print Heading; `payment_order` → Payment Order; `auto_repeat` → Auto Repeat; `amended_from` → Payment Entry; `bank_account` → Bank Account; `party_bank_account` → Bank Account; `tax_withholding_category` → Tax Withholding Category; `purchase_taxes_and_charges_template` → Purchase Taxes and Charges Template; `sales_taxes_and_charges_template` → Sales Taxes and Charges Template; `tax_withholding_group` → Tax Withholding Group. Child tables: `references` (Payment Entry Reference); `deductions` (Payment Entry Deduction); `taxes` (Advance Taxes and Charges); `tax_withholding_entries` (Tax Withholding Entry). Flags: `custom_remarks`, `book_advance_payments_in_separate_party_account`, `reconcile_on_advance_payment_date`, `apply_tds`, `ignore_tax_withholding_threshold`, `override_tax_withholding_entries`, `payment_term_discounts_calculated`. The system shall reject the record with `Paid From and Paid To accounts are mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 105 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Payment Entry, WHEN required fields (naming_series, payment_type, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payment Entry violating the rule, WHEN it is saved, THEN the system blocks with "Paid From and Paid To accounts are mandatory"<br>- GIVEN a submitted Payment Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `payment_entry` in service `accounts`; controller `services/accounts/controllers/payment_entry.js` |

### AC-52: Payment Ledger Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-52 |
| Requirement Name | Payment Ledger Entry |
| Module | Accounts / DocType Payment Ledger Entry |
| Priority | P0 |
| Actor | System Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_ledger_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_ledger_entry\payment_ledger_entry.py` — 6 class members, 2 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Payment Ledger Entry records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `account` → Account; `party_type` → DocType; `voucher_type` → DocType; `against_voucher_type` → DocType; `account_currency` → Currency; `company` → Company; `cost_center` → Cost Center; `project` → Project; `finance_book` → Finance Book. Flags: `delinked`. Business logic hooks executed on the document pipeline: validate. Data model: 20 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a submitted Payment Ledger Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `payment_ledger_entry` in service `accounts`; controller `services/accounts/controllers/payment_ledger_entry.js` |

### AC-53: Payment Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-53 |
| Requirement Name | Payment Order |
| Module | Accounts / DocType Payment Order |
| Priority | P0 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_order.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_order\payment_order.py` — 15 class members, 20 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: make_payment_records |
| Description | The system shall maintain Payment Order records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `company` (Company), `references` (Payment Order Reference), `payment_order_type` (Payment Order Type), `company_bank_account` (Company Bank Account). References: `company` → Company; `amended_from` → Payment Order; `company_bank_account` → Bank Account; `company_bank` → Bank. Child tables: `references` (Payment Order Reference). Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Payment Order, WHEN required fields (naming_series, company, references) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Payment Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `payment_order` in service `accounts`; controller `services/accounts/controllers/payment_order.js` |

### AC-54: Payment Reconciliation [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-54 |
| Requirement Name | Payment Reconciliation |
| Module | Accounts / DocType Payment Reconciliation |
| Priority | P2 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_reconciliation.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_reconciliation\payment_reconciliation.py` — 39 class members, 4 module functions; whitelisted: get_queries_for_dimension_filters, is_auto_process_enabled |
| Description | The system shall maintain Payment Reconciliation records in the Accounts module. Required fields: `company` (Company), `party_type` (Party Type), `party` (Party), `receivable_payable_account` (Receivable / Payable Account). References: `company` → Company; `party_type` → DocType; `receivable_payable_account` → Account; `currency` → Currency; `bank_cash_account` → Account; `cost_center` → Cost Center; `project` → Project; `default_advance_account` → Account. Child tables: `payments` (Payment Reconciliation Payment); `invoices` (Payment Reconciliation Invoice); `allocation` (Payment Reconciliation Allocation). The system shall reject the record with `Party and Party Type are mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 38 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Payment Reconciliation, WHEN required fields (company, party_type, party) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payment Reconciliation violating the rule, WHEN it is saved, THEN the system blocks with "Party and Party Type are mandatory" |
| System Impact | table `payment_reconciliation` in service `accounts`; controller `services/accounts/controllers/payment_reconciliation.js` |

### AC-55: Payment Request [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-55 |
| Requirement Name | Payment Request |
| Module | Accounts / DocType Payment Request |
| Priority | P0 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_request.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_request\payment_request.py` — 55 class members, 47 module functions; lifecycle hooks pending port: onload, on_submit, on_cancel, on_payment_authorized; whitelisted: make_payment_request, make_payment_entry, get_default_message, get_subscription_details, make_payment_order, get_open_payment_requests_query, get_available_payment_schedules |
| Description | The system shall maintain Payment Request records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `payment_request_type` (Payment Request Type), `naming_series` (Series), `grand_total` (Amount). References: `mode_of_payment` → Mode of Payment; `party_type` → DocType; `reference_doctype` → DocType; `currency` → Currency; `bank_account` → Bank Account; `bank` → Bank; `cost_center` → Cost Center; `project` → Project; `print_format` → Print Format; `amended_from` → Payment Request; `company` → Company; `party_account_currency` → Currency. Child tables: `subscription_plans` (Subscription Plan Detail); `payment_reference` (Payment Reference). Flags: `is_a_subscription`, `make_sales_invoice`, `mute_email`. The system shall reject the record with `Amount must be positive` when the rule fails. The system shall reject the record with `Payment Request not found` when the rule fails. Reads/writes other doctypes: `Payment Request`, `Payment Entry`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 49 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Payment Request, WHEN required fields (payment_request_type, naming_series, grand_total) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payment Request violating the rule, WHEN it is saved, THEN the system blocks with "Amount must be positive"<br>- GIVEN a Payment Request violating the rule, WHEN it is saved, THEN the system blocks with "Payment Request not found"<br>- GIVEN a submitted Payment Request, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `payment_request` in service `accounts`; controller `services/accounts/controllers/payment_request.js` |

### AC-56: Payment Term [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-56 |
| Requirement Name | Payment Term |
| Module | Accounts / DocType Payment Term |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_term.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_term\payment_term.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Payment Term records in the Accounts module. Each record shall be named per rule `field:payment_term_name`. References: `mode_of_payment` → Mode of Payment. The system shall reject the record with `Invoice Portion must be between 0 and 100` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 15 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Payment Term violating the rule, WHEN it is saved, THEN the system blocks with "Invoice Portion must be between 0 and 100" |
| System Impact | table `payment_term` in service `accounts`; controller `services/accounts/controllers/payment_term.js` |

### AC-57: Payment Terms Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-57 |
| Requirement Name | Payment Terms Template |
| Module | Accounts / DocType Payment Terms Template |
| Priority | P1 |
| Actor | System Manager, Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/payment_terms_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\payment_terms_template\payment_terms_template.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Payment Terms Template records in the Accounts module. Each record shall be named per rule `field:template_name`. Required fields: `terms` (Payment Terms). Child tables: `terms` (Payment Terms Template Detail). Flags: `allocate_payment_based_on_payment_terms`. The system shall reject the record with `Payment Terms Template requires at least one term` when the rule fails. The system shall reject the record with `Invoice portions must total 100% (got ${total}%)` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Payment Terms Template, WHEN required fields (terms) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payment Terms Template violating the rule, WHEN it is saved, THEN the system blocks with "Payment Terms Template requires at least one term"<br>- GIVEN a Payment Terms Template violating the rule, WHEN it is saved, THEN the system blocks with "Invoice portions must total 100% (got ${total}%)" |
| System Impact | table `payment_terms_template` in service `accounts`; controller `services/accounts/controllers/payment_terms_template.js` |

### AC-58: Pegged Currencies [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-58 |
| Requirement Name | Pegged Currencies |
| Module | Accounts / DocType Pegged Currencies |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pegged_currencies.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pegged_currencies\pegged_currencies.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Pegged Currencies records in the Accounts module. Child tables: `pegged_currency_item` (Pegged Currency Details). The system shall reject the record with `Each peg row needs source and pegged currency` when the rule fails. The system shall reject the record with `Pegged exchange rate must be positive` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Pegged Currencies violating the rule, WHEN it is saved, THEN the system blocks with "Each peg row needs source and pegged currency"<br>- GIVEN a Pegged Currencies violating the rule, WHEN it is saved, THEN the system blocks with "Pegged exchange rate must be positive" |
| System Impact | table `pegged_currencies` in service `accounts`; controller `services/accounts/controllers/pegged_currencies.js` |

### AC-59: Period Closing Voucher [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-59 |
| Requirement Name | Period Closing Voucher |
| Module | Accounts / DocType Period Closing Voucher |
| Priority | P0 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/period_closing_voucher.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\period_closing_voucher\period_closing_voucher.py` — 48 class members, 13 module functions; lifecycle hooks pending port: on_submit, on_cancel, on_trash; whitelisted: get_period_start_end_date |
| Description | The system shall maintain Period Closing Voucher records in the Accounts module. Each record shall be named per rule `ACC-PCV-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `fiscal_year` (Fiscal Year), `company` (Company), `closing_account_head` (Closing Account Head), `remarks` (Remarks), `period_end_date` (Period End Date), `period_start_date` (Period Start Date). References: `fiscal_year` → Fiscal Year; `amended_from` → Period Closing Voucher; `company` → Company; `closing_account_head` → Account. The system shall reject the record with `Closing Account Head is mandatory` when the rule fails. The system shall reject the record with `Posting Date must be within the Fiscal Year` when the rule fails. Reads/writes other doctypes: `Fiscal Year`, `Account`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Period Closing Voucher, WHEN required fields (fiscal_year, company, closing_account_head) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Period Closing Voucher violating the rule, WHEN it is saved, THEN the system blocks with "Closing Account Head is mandatory"<br>- GIVEN a Period Closing Voucher violating the rule, WHEN it is saved, THEN the system blocks with "Posting Date must be within the Fiscal Year"<br>- GIVEN a submitted Period Closing Voucher, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `period_closing_voucher` in service `accounts`; controller `services/accounts/controllers/period_closing_voucher.js` |

### AC-60: POS Closing Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-60 |
| Requirement Name | POS Closing Entry |
| Module | Accounts / DocType POS Closing Entry |
| Priority | P0 |
| Actor | System Manager, Sales Manager, Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pos_closing_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pos_closing_entry\pos_closing_entry.py` — 21 class members, 10 module functions; lifecycle hooks pending port: on_submit, onload, on_cancel; whitelisted: get_invoices |
| Description | The system shall maintain POS Closing Entry records in the Accounts module. Each record shall be named per rule `POS-CLO-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `period_start_date` (Period Start Date), `period_end_date` (Period End Date), `posting_date` (Posting Date), `company` (Company), `pos_profile` (POS Profile), `user` (Cashier), `pos_opening_entry` (POS Opening Entry), `posting_time` (Posting Time). References: `company` → Company; `pos_profile` → POS Profile; `user` → User; `amended_from` → POS Closing Entry; `pos_opening_entry` → POS Opening Entry. Child tables: `payment_reconciliation` (POS Closing Entry Detail); `taxes` (POS Closing Entry Taxes); `pos_invoices` (POS Invoice Reference); `sales_invoices` (Sales Invoice Reference). Reads/writes other doctypes: `POS Invoice`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 31 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new POS Closing Entry, WHEN required fields (period_start_date, period_end_date, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted POS Closing Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `pos_closing_entry` in service `accounts`; controller `services/accounts/controllers/pos_closing_entry.js` |

### AC-61: POS Invoice [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-61 |
| Requirement Name | POS Invoice |
| Module | Accounts / DocType POS Invoice |
| Priority | P0 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pos_invoice.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pos_invoice\pos_invoice.py` — 39 class members, 20 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: get_stock_availability, make_sales_return, make_merge_log |
| Description | The system shall maintain POS Invoice records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `is_pos` (Include Payment (POS)), `company` (Company), `posting_date` (Date), `currency` (Currency), `conversion_rate` (Exchange Rate), `selling_price_list` (Price List), `price_list_currency` (Price List Currency), `plc_conversion_rate` (Price List Exchange Rate), `items` (Items), `base_net_total` (Net Total (Company Currency)), `base_grand_total` (Grand Total (Company Currency)), `grand_total` (Grand Total), `debit_to` (Debit To). References: `customer` → Customer; `pos_profile` → POS Profile; `company` → Company; `amended_from` → POS Invoice; `return_against` → POS Invoice; `project` → Project; `cost_center` → Cost Center; `customer_address` → Address; `contact_person` → Contact; `territory` → Territory; `shipping_address_name` → Address; `company_address` → Address; `currency` → Currency; `selling_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `taxes_and_charges` → Sales Taxes and Charges Template; `shipping_rule` → Shipping Rule; `tax_category` → Tax Category; `loyalty_program` → Loyalty Program; `loyalty_redemption_account` → Account; `loyalty_redemption_cost_center` → Cost Center; `payment_terms_template` → Payment Terms Template; `cash_bank_account` → Account; `account_for_change_amount` → Account; `write_off_account` → Account; `write_off_cost_center` → Cost Center; `tc_name` → Terms and Conditions; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `inter_company_invoice_reference` → Purchase Invoice; `customer_group` → Customer Group; `debit_to` → Account; `party_account_currency` → Currency; `sales_partner` → Sales Partner; `auto_repeat` → Auto Repeat; `consolidated_invoice` → Sales Invoice; `coupon_code` → Coupon Code; `utm_medium` → UTM Medium; `utm_campaign` → UTM Campaign; `utm_source` → UTM Source; `company_contact_person` → Contact; `change_adjustment_account` → Account. Child tables: `items` (POS Invoice Item); `pricing_rules` (Pricing Rule Detail); `packed_items` (Packed Item); `timesheets` (Sales Invoice Timesheet); `taxes` (Sales Taxes and Charges); `advances` (Sales Invoice Advance); `payment_schedule` (Payment Schedule); `payments` (Sales Invoice Payment); `sales_team` (Sales Team); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `is_pos`, `is_return`, `set_posting_time`, `update_billed_amount_in_sales_order`, `ignore_pricing_rule`, `update_stock`, `redeem_loyalty_points`, `allocate_advances_automatically`, `write_off_outstanding_amount_automatically`, `group_same_items`, `is_discounted`, `update_billed_amount_in_delivery_note`. Reads/writes other doctypes: `Company`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 188 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new POS Invoice, WHEN required fields (naming_series, is_pos, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted POS Invoice, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `pos_invoice` in service `accounts`; controller `services/accounts/controllers/pos_invoice.js` |

### AC-62: POS Invoice Merge Log [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-62 |
| Requirement Name | POS Invoice Merge Log |
| Module | Accounts / DocType POS Invoice Merge Log |
| Priority | P0 |
| Actor | System Manager, Sales Manager, Sales User, Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pos_invoice_merge_log.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pos_invoice_merge_log\pos_invoice_merge_log.py` — 22 class members, 18 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain POS Invoice Merge Log records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `customer` (Customer), `pos_invoices` (POS Invoices), `merge_invoices_based_on` (Merge Invoices Based On), `posting_time` (Posting Time), `company` (Company). References: `customer` → Customer; `amended_from` → POS Invoice Merge Log; `consolidated_invoice` → Sales Invoice; `consolidated_credit_note` → Sales Invoice; `pos_closing_entry` → POS Closing Entry; `customer_group` → Customer Group; `company` → Company. Child tables: `pos_invoices` (POS Invoice Reference). Reads/writes other doctypes: `POS Invoice`, `Sales Invoice`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 15 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new POS Invoice Merge Log, WHEN required fields (posting_date, customer, pos_invoices) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted POS Invoice Merge Log, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `pos_invoice_merge_log` in service `accounts`; controller `services/accounts/controllers/pos_invoice_merge_log.js` |

### AC-63: POS Opening Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-63 |
| Requirement Name | POS Opening Entry |
| Module | Accounts / DocType POS Opening Entry |
| Priority | P0 |
| Actor | System Manager, Sales Manager, Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pos_opening_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pos_opening_entry\pos_opening_entry.py` — 11 class members, 0 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain POS Opening Entry records in the Accounts module. Each record shall be named per rule `POS-OPE-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `period_start_date` (Period Start Date), `posting_date` (Posting Date), `company` (Company), `pos_profile` (POS Profile), `user` (Cashier), `balance_details` (Opening Balance Details). References: `company` → Company; `pos_profile` → POS Profile; `user` → User; `amended_from` → POS Opening Entry. Child tables: `balance_details` (POS Opening Entry Detail). Flags: `set_posting_date`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 16 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new POS Opening Entry, WHEN required fields (period_start_date, posting_date, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted POS Opening Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `pos_opening_entry` in service `accounts`; controller `services/accounts/controllers/pos_opening_entry.js` |

### AC-64: POS Profile [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-64 |
| Requirement Name | POS Profile |
| Module | Accounts / DocType POS Profile |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pos_profile.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pos_profile\pos_profile.py` — 11 class members, 4 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain POS Profile records in the Accounts module. Each record shall be named per rule `Prompt`. Required fields: `company` (Company), `payments` (Payment Methods), `currency` (Currency), `write_off_account` (Write Off Account), `write_off_cost_center` (Write Off Cost Center), `warehouse` (Warehouse), `write_off_limit` (Write Off Limit). References: `customer` → Customer; `company` → Company; `company_address` → Address; `letter_head` → Letter Head; `tc_name` → Terms and Conditions; `select_print_heading` → Print Heading; `selling_price_list` → Price List; `currency` → Currency; `write_off_account` → Account; `write_off_cost_center` → Cost Center; `account_for_change_amount` → Account; `income_account` → Account; `expense_account` → Account; `cost_center` → Cost Center; `taxes_and_charges` → Sales Taxes and Charges Template; `tax_category` → Tax Category; `print_format` → Print Format; `receipt_email_template` → Email Template; `warehouse` → Warehouse; `utm_campaign` → UTM Campaign; `utm_source` → UTM Source; `utm_medium` → UTM Campaign; `project` → Project; `change_adjustment_account` → Account. Child tables: `applicable_for_users` (POS Profile User); `payments` (POS Payment Method); `item_groups` (POS Item Group); `customer_groups` (POS Customer Group). Flags: `disabled`, `ignore_pricing_rule`, `update_stock`, `hide_unavailable_items`, `hide_images`, `auto_add_item_to_cart`, `allow_rate_change`, `allow_discount_change`, `validate_stock_on_save`, `disable_rounded_total`, `print_receipt_on_order_complete`, `set_grand_total_to_default_mop`, `allow_partial_payment`, `allow_warehouse_change`. The system shall reject the record with `Warehouse is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 80 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new POS Profile, WHEN required fields (company, payments, currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a POS Profile violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse is mandatory" |
| System Impact | table `pos_profile` in service `accounts`; controller `services/accounts/controllers/pos_profile.js` |

### AC-65: POS Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-65 |
| Requirement Name | POS Settings |
| Module | Accounts / DocType POS Settings |
| Priority | P2 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pos_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pos_settings\pos_settings.py` — 7 class members, 4 module functions; whitelisted: get_pos_search_field_options |
| Description | The system shall maintain POS Settings records in the Accounts module. Child tables: `invoice_fields` (POS Field); `pos_search_fields` (POS Search Fields). Flags: `post_change_gl_entries`. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid POS Settings, WHEN saved, THEN it is persisted and readable via /api/resource/POS Settings |
| System Impact | table `pos_settings` in service `accounts`; controller `services/accounts/controllers/pos_settings.js` |

### AC-66: Pricing Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-66 |
| Requirement Name | Pricing Rule |
| Module | Accounts / DocType Pricing Rule |
| Priority | P1 |
| Actor | Accounts Manager, Sales Manager, Purchase Manager, Website Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/pricing_rule.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\pricing_rule\pricing_rule.py` — 15 class members, 22 module functions; whitelisted: apply_pricing_rule, remove_pricing_rule_for_item, remove_pricing_rules |
| Description | The system shall maintain Pricing Rule records in the Accounts module. Each record shall be named per rule `naming_series:`. Required fields: `title` (Title), `apply_on` (Apply On), `price_or_product_discount` (Price or Product Discount), `currency` (Currency). References: `warehouse` → Warehouse; `other_item_code` → Item; `other_item_group` → Item Group; `other_brand` → Brand; `customer` → Customer; `customer_group` → Customer Group; `territory` → Territory; `sales_partner` → Sales Partner; `campaign` → UTM Campaign; `supplier` → Supplier; `supplier_group` → Supplier Group; `company` → Company; `currency` → Currency; `for_price_list` → Price List; `free_item` → Item; `free_item_uom` → UOM; `promotional_scheme` → Promotional Scheme. Child tables: `items` (Pricing Rule Item Code); `item_groups` (Pricing Rule Item Group); `brands` (Pricing Rule Brand). Flags: `disable`, `mixed_conditions`, `is_cumulative`, `coupon_code_based`, `selling`, `buying`, `same_item`, `apply_multiple_pricing_rules`, `apply_discount_on_rate`, `validate_applied_rule`, `is_recursive`, `round_free_qty`, `has_priority`, `dont_enforce_free_item_qty`. The system shall reject the record with `Min Qty cannot be greater than Max Qty` when the rule fails. The system shall reject the record with `Valid Upto cannot be before Valid From` when the rule fails. Reads/writes other doctypes: `Pricing Rule`. Business logic hooks executed on the document pipeline: validate. Data model: 88 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Pricing Rule, WHEN required fields (title, apply_on, price_or_product_discount) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Pricing Rule violating the rule, WHEN it is saved, THEN the system blocks with "Min Qty cannot be greater than Max Qty"<br>- GIVEN a Pricing Rule violating the rule, WHEN it is saved, THEN the system blocks with "Valid Upto cannot be before Valid From" |
| System Impact | table `pricing_rule` in service `accounts`; controller `services/accounts/controllers/pricing_rule.js` |

### AC-67: Process Deferred Accounting [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-67 |
| Requirement Name | Process Deferred Accounting |
| Module | Accounts / DocType Process Deferred Accounting |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/process_deferred_accounting.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\process_deferred_accounting\process_deferred_accounting.py` — 4 class members, 0 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Process Deferred Accounting records in the Accounts module. Each record shall be named per rule `ACC-PDA-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `type` (Type), `start_date` (Service Start Date), `end_date` (Service End Date), `posting_date` (Posting Date), `company` (Company). References: `amended_from` → Process Deferred Accounting; `account` → Account; `company` → Company. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 8 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Process Deferred Accounting, WHEN required fields (type, start_date, end_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Process Deferred Accounting, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `process_deferred_accounting` in service `accounts`; controller `services/accounts/controllers/process_deferred_accounting.js` |

### AC-68: Process Payment Reconciliation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-68 |
| Requirement Name | Process Payment Reconciliation |
| Module | Accounts / DocType Process Payment Reconciliation |
| Priority | P0 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/process_payment_reconciliation.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\process_payment_reconciliation\process_payment_reconciliation.py` — 7 class members, 13 module functions; lifecycle hooks pending port: before_save, on_submit, on_cancel; whitelisted: get_reconciled_count, pause_job_for_doc, trigger_job_for_doc, is_any_doc_running |
| Description | The system shall maintain Process Payment Reconciliation records in the Accounts module. Each record shall be named per rule `format:ACC-PPR-{#####}`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `party_type` (Party Type), `party` (Party), `receivable_payable_account` (Receivable/Payable Account). References: `company` → Company; `party_type` → DocType; `receivable_payable_account` → Account; `cost_center` → Cost Center; `bank_cash_account` → Account; `amended_from` → Process Payment Reconciliation; `default_advance_account` → Account. The system shall reject the record with `Company is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 20 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Process Payment Reconciliation, WHEN required fields (company, party_type, party) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Process Payment Reconciliation violating the rule, WHEN it is saved, THEN the system blocks with "Company is mandatory"<br>- GIVEN a submitted Process Payment Reconciliation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `process_payment_reconciliation` in service `accounts`; controller `services/accounts/controllers/process_payment_reconciliation.js` |

### AC-69: Process Payment Reconciliation Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-69 |
| Requirement Name | Process Payment Reconciliation Log |
| Module | Accounts / DocType Process Payment Reconciliation Log |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/process_payment_reconciliation_log.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\process_payment_reconciliation_log\process_payment_reconciliation_log.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Process Payment Reconciliation Log records in the Accounts module. Each record shall be named per rule `format:PPR-LOG-{##}`. Required fields: `process_pr` (Parent Document). References: `process_pr` → Process Payment Reconciliation. Child tables: `allocations` (Process Payment Reconciliation Log Allocations). Flags: `reconciled`, `allocated`. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Process Payment Reconciliation Log, WHEN required fields (process_pr) are missing, THEN the system blocks save with a validation error |
| System Impact | table `process_payment_reconciliation_log` in service `accounts`; controller `services/accounts/controllers/process_payment_reconciliation_log.js` |

### AC-70: Process Period Closing Voucher [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-70 |
| Requirement Name | Process Period Closing Voucher |
| Module | Accounts / DocType Process Period Closing Voucher |
| Priority | P0 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/process_period_closing_voucher.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\process_period_closing_voucher\process_period_closing_voucher.py` — 10 class members, 22 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: start_pcv_processing, pause_pcv_processing, cancel_pcv_processing, resume_pcv_processing, schedule_next_date |
| Description | The system shall maintain Process Period Closing Voucher records in the Accounts module. Each record shall be named per rule `format:Process-PCV-{###}`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `parent_pcv` (PCV). References: `parent_pcv` → Period Closing Voucher; `amended_from` → Process Period Closing Voucher. Child tables: `normal_balances` (Process Period Closing Voucher Detail); `z_opening_balances` (Process Period Closing Voucher Detail). The system shall reject the record with `From year cannot be after To year` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 9 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Process Period Closing Voucher, WHEN required fields (parent_pcv) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Process Period Closing Voucher violating the rule, WHEN it is saved, THEN the system blocks with "From year cannot be after To year"<br>- GIVEN a submitted Process Period Closing Voucher, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `process_period_closing_voucher` in service `accounts`; controller `services/accounts/controllers/process_period_closing_voucher.js` |

### AC-71: Process Statement Of Accounts [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-71 |
| Requirement Name | Process Statement Of Accounts |
| Module | Accounts / DocType Process Statement Of Accounts |
| Priority | P1 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/process_statement_of_accounts.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\process_statement_of_accounts\process_statement_of_accounts.py` — 3 class members, 16 module functions; whitelisted: fetch_customers, get_customer_emails, download_statements, send_emails, send_auto_email |
| Description | The system shall maintain Process Statement Of Accounts records in the Accounts module. Each record shall be named per rule `Prompt`. Required fields: `company` (Company), `customers` (Customers), `report` (Report). References: `company` → Company; `account` → Account; `finance_book` → Finance Book; `currency` → Currency; `letter_head` → Letter Head; `terms_and_conditions` → Terms and Conditions; `sender` → Email Account; `payment_terms_template` → Payment Terms Template; `sales_partner` → Sales Partner; `sales_person` → Sales Person; `territory` → Territory; `print_format` → Print Format. Child tables: `customers` (Process Statement Of Accounts Customer). Flags: `include_ageing`, `enable_auto_email`, `primary_mandatory`, `include_break`, `show_net_values_in_party_account`, `based_on_payment_terms`, `ignore_exchange_rate_revaluation_journals`, `ignore_cr_dr_notes`, `show_remarks`, `show_future_payments`, `show_opening_entries`. The system shall reject the record with `To Date cannot be before From Date` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 58 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Process Statement Of Accounts, WHEN required fields (company, customers, report) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Process Statement Of Accounts violating the rule, WHEN it is saved, THEN the system blocks with "To Date cannot be before From Date" |
| System Impact | table `process_statement_of_accounts` in service `accounts`; controller `services/accounts/controllers/process_statement_of_accounts.js` |

### AC-72: Process Subscription [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-72 |
| Requirement Name | Process Subscription |
| Module | Accounts / DocType Process Subscription |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/process_subscription.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\process_subscription\process_subscription.py` — 3 class members, 1 module functions; lifecycle hooks pending port: on_submit |
| Description | The system shall maintain Process Subscription records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date). References: `amended_from` → Process Subscription; `subscription` → Subscription. Reads/writes other doctypes: `Subscription`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 3 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Process Subscription, WHEN required fields (posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Process Subscription, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `process_subscription` in service `accounts`; controller `services/accounts/controllers/process_subscription.js` |

### AC-73: Promotional Scheme [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-73 |
| Requirement Name | Promotional Scheme |
| Module | Accounts / DocType Promotional Scheme |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Sales Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/promotional_scheme.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\promotional_scheme\promotional_scheme.py` — 10 class members, 12 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Promotional Scheme records in the Accounts module. Each record shall be named per rule `Prompt`. Required fields: `apply_on` (Apply On), `company` (Company). References: `other_item_code` → Item; `other_item_group` → Item Group; `other_brand` → Brand; `company` → Company; `currency` → Currency. Child tables: `items` (Pricing Rule Item Code); `item_groups` (Pricing Rule Item Group); `brands` (Pricing Rule Brand); `price_discount_slabs` (Promotional Scheme Price Discount); `product_discount_slabs` (Promotional Scheme Product Discount). Flags: `disable`, `mixed_conditions`, `is_cumulative`, `selling`, `buying`. The system shall reject the record with `Specify either Discount Percentage or Discount Amount, not both` when the rule fails. Reads/writes other doctypes: `Pricing Rule`. Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 37 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Promotional Scheme, WHEN required fields (apply_on, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Promotional Scheme violating the rule, WHEN it is saved, THEN the system blocks with "Specify either Discount Percentage or Discount Amount, not both" |
| System Impact | table `promotional_scheme` in service `accounts`; controller `services/accounts/controllers/promotional_scheme.js` |

### AC-74: Purchase Invoice [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-74 |
| Requirement Name | Purchase Invoice |
| Module | Accounts / DocType Purchase Invoice |
| Priority | P0 |
| Actor | Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/purchase_invoice.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\purchase_invoice\purchase_invoice.py` — 50 class members, 3 module functions; lifecycle hooks pending port: onload, before_save, on_submit, on_update_after_submit, on_cancel, on_recurring |
| Description | The system shall maintain Purchase Invoice records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `supplier` (Supplier), `posting_date` (Posting Date), `items` (Items), `credit_to` (Credit To). References: `supplier` → Supplier; `company` → Company; `cost_center` → Cost Center; `amended_from` → Purchase Invoice; `return_against` → Purchase Invoice; `supplier_address` → Address; `contact_person` → Contact; `shipping_address` → Address; `currency` → Currency; `buying_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `rejected_warehouse` → Warehouse; `tax_category` → Tax Category; `shipping_rule` → Shipping Rule; `taxes_and_charges` → Purchase Taxes and Charges Template; `mode_of_payment` → Mode of Payment; `cash_bank_account` → Account; `write_off_account` → Account; `write_off_cost_center` → Cost Center; `payment_terms_template` → Payment Terms Template; `tc_name` → Terms and Conditions; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `credit_to` → Account; `party_account_currency` → Currency; `inter_company_invoice_reference` → Sales Invoice; `auto_repeat` → Auto Repeat; `billing_address` → Address; `project` → Project; `unrealized_profit_loss_account` → Account; `represents_company` → Company; `set_from_warehouse` → Warehouse; `supplier_warehouse` → Warehouse; `subscription` → Subscription; `incoterm` → Incoterm; `supplier_group` → Supplier Group; `dispatch_address` → Address; `tax_withholding_group` → Tax Withholding Group. Child tables: `items` (Purchase Invoice Item); `pricing_rules` (Pricing Rule Detail); `supplied_items` (Purchase Receipt Item Supplied); `taxes` (Purchase Taxes and Charges); `advances` (Purchase Invoice Advance); `payment_schedule` (Payment Schedule); `item_wise_tax_details` (Item Wise Tax Detail); `tax_withholding_entries` (Tax Withholding Entry). Flags: `is_paid`, `is_return`, `apply_tds`, `set_posting_time`, `on_hold`, `update_billed_amount_in_purchase_order`, `update_billed_amount_in_purchase_receipt`, `ignore_pricing_rule`, `is_subcontracted`, `update_stock`, `disable_rounded_total`, `allocate_advances_automatically`, `group_same_items`, `is_internal_supplier`, `ignore_default_payment_terms_template`, `only_include_allocated_payments`, `use_company_roundoff_cost_center`, `use_transaction_date_exchange_rate`, `update_outstanding_for_self`, `ignore_tax_withholding_threshold`, `override_tax_withholding_entries`. The system shall reject the record with `Credit To account is mandatory for Purchase Invoice` when the rule fails. The system shall reject the record with `Purchase Invoice requires at least one item row` when the rule fails. Reads/writes other doctypes: `Company`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 199 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Purchase Invoice, WHEN required fields (naming_series, supplier, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Purchase Invoice violating the rule, WHEN it is saved, THEN the system blocks with "Credit To account is mandatory for Purchase Invoice"<br>- GIVEN a Purchase Invoice violating the rule, WHEN it is saved, THEN the system blocks with "Purchase Invoice requires at least one item row"<br>- GIVEN a submitted Purchase Invoice, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `purchase_invoice` in service `accounts`; controller `services/accounts/controllers/purchase_invoice.js` |

### AC-75: Purchase Taxes and Charges Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-75 |
| Requirement Name | Purchase Taxes and Charges Template |
| Module | Accounts / DocType Purchase Taxes and Charges Template |
| Priority | P1 |
| Actor | Purchase Master Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/purchase_taxes_and_charges_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\purchase_taxes_and_charges_template\purchase_taxes_and_charges_template.py` — 2 class members, 0 module functions |
| Description | The system shall maintain Purchase Taxes and Charges Template records in the Accounts module. Required fields: `title` (Title), `company` (Company). References: `company` → Company; `tax_category` → Tax Category. Child tables: `taxes` (Purchase Taxes and Charges). Flags: `is_default`, `disabled`. The system shall reject the record with `Account Head required in tax rows` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 8 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Purchase Taxes and Charges Template, WHEN required fields (title, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Purchase Taxes and Charges Template violating the rule, WHEN it is saved, THEN the system blocks with "Account Head required in tax rows" |
| System Impact | table `purchase_taxes_and_charges_template` in service `accounts`; controller `services/accounts/controllers/purchase_taxes_and_charges_template.js` |

### AC-76: Repost Accounting Ledger [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-76 |
| Requirement Name | Repost Accounting Ledger |
| Module | Accounts / DocType Repost Accounting Ledger |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/repost_accounting_ledger.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\repost_accounting_ledger\repost_accounting_ledger.py` — 17 class members, 16 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Repost Accounting Ledger records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `company` → Company; `amended_from` → Repost Accounting Ledger; `scheduled_job` → RQ Job. Child tables: `vouchers` (Repost Accounting Ledger Items). Flags: `delete_cancelled_entries`. The system shall reject the record with `Specify vouchers or a company to repost` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Repost Accounting Ledger violating the rule, WHEN it is saved, THEN the system blocks with "Specify vouchers or a company to repost"<br>- GIVEN a submitted Repost Accounting Ledger, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `repost_accounting_ledger` in service `accounts`; controller `services/accounts/controllers/repost_accounting_ledger.js` |

### AC-77: Repost Payment Ledger [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-77 |
| Requirement Name | Repost Payment Ledger |
| Module | Accounts / DocType Repost Payment Ledger |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/repost_payment_ledger.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\repost_payment_ledger\repost_payment_ledger.py` — 6 class members, 3 module functions; lifecycle hooks pending port: before_validate, on_submit; whitelisted: start_payment_ledger_repost, execute_repost_payment_ledger |
| Description | The system shall maintain Repost Payment Ledger records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `company` (Company). References: `voucher_type` → DocType; `amended_from` → Repost Payment Ledger; `company` → Company. Child tables: `repost_vouchers` (Repost Payment Ledger Items). Flags: `add_manually`. The system shall reject the record with `Specify vouchers or a company to repost` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Repost Payment Ledger, WHEN required fields (posting_date, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Repost Payment Ledger violating the rule, WHEN it is saved, THEN the system blocks with "Specify vouchers or a company to repost"<br>- GIVEN a submitted Repost Payment Ledger, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `repost_payment_ledger` in service `accounts`; controller `services/accounts/controllers/repost_payment_ledger.js` |

### AC-78: Sales Invoice [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-78 |
| Requirement Name | Sales Invoice |
| Module | Accounts / DocType Sales Invoice |
| Priority | P0 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/sales_invoice.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\sales_invoice\sales_invoice.py` — 69 class members, 5 module functions; lifecycle hooks pending port: onload, before_save, on_submit, on_cancel, on_recurring, on_update_after_submit; whitelisted: get_bank_cash_account, get_loyalty_programs |
| Description | The system shall maintain Sales Invoice records in the Accounts module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `customer` (Customer), `company` (Company), `posting_date` (Posting Date), `currency` (Currency), `conversion_rate` (Exchange Rate), `selling_price_list` (Price List), `price_list_currency` (Price List Currency), `plc_conversion_rate` (Price List Exchange Rate), `items` (Items), `base_net_total` (Net Total (Company Currency)), `base_grand_total` (Grand Total), `grand_total` (Grand Total), `debit_to` (Debit To). References: `customer` → Customer; `project` → Project; `pos_profile` → POS Profile; `company` → Company; `cost_center` → Cost Center; `amended_from` → Sales Invoice; `return_against` → Sales Invoice; `customer_address` → Address; `contact_person` → Contact; `territory` → Territory; `shipping_address_name` → Address; `shipping_contact_person` → Contact; `company_address` → Address; `currency` → Currency; `selling_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `taxes_and_charges` → Sales Taxes and Charges Template; `shipping_rule` → Shipping Rule; `tax_category` → Tax Category; `loyalty_program` → Loyalty Program; `loyalty_redemption_account` → Account; `loyalty_redemption_cost_center` → Cost Center; `payment_terms_template` → Payment Terms Template; `cash_bank_account` → Account; `account_for_change_amount` → Account; `write_off_account` → Account; `write_off_cost_center` → Cost Center; `tc_name` → Terms and Conditions; `letter_head` → Letter Head; `language` → Language; `select_print_heading` → Print Heading; `inter_company_invoice_reference` → Purchase Invoice; `customer_group` → Customer Group; `debit_to` → Account; `party_account_currency` → Currency; `sales_partner` → Sales Partner; `auto_repeat` → Auto Repeat; `unrealized_profit_loss_account` → Account; `represents_company` → Company; `set_target_warehouse` → Warehouse; `additional_discount_account` → Account; `dispatch_address_name` → Address; `subscription` → Subscription; `incoterm` → Incoterm; `coupon_code` → Coupon Code; `utm_medium` → UTM Medium; `utm_campaign` → UTM Campaign; `utm_source` → UTM Source; `company_contact_person` → Contact; `pos_closing_entry` → POS Closing Entry; `tax_withholding_group` → Tax Withholding Group; `change_adjustment_account` → Account. Child tables: `items` (Sales Invoice Item); `pricing_rules` (Pricing Rule Detail); `packed_items` (Packed Item); `timesheets` (Sales Invoice Timesheet); `taxes` (Sales Taxes and Charges); `advances` (Sales Invoice Advance); `payment_schedule` (Payment Schedule); `payments` (Sales Invoice Payment); `sales_team` (Sales Team); `item_wise_tax_details` (Item Wise Tax Detail); `tax_withholding_entries` (Tax Withholding Entry). Flags: `is_pos`, `is_return`, `set_posting_time`, `update_billed_amount_in_sales_order`, `ignore_pricing_rule`, `update_stock`, `redeem_loyalty_points`, `allocate_advances_automatically`, `write_off_outstanding_amount_automatically`, `group_same_items`, `is_discounted`, `is_consolidated`, `is_internal_customer`, `is_debit_note`, `disable_rounded_total`, `ignore_default_payment_terms_template`, `is_cash_or_non_trade_discount`, `only_include_allocated_payments`, `use_company_roundoff_cost_center`, `update_billed_amount_in_delivery_note`, `dont_create_loyalty_points`, `update_outstanding_for_self`, `is_created_using_pos`, `has_subcontracted`, `apply_tds`, `ignore_tax_withholding_threshold`, `override_tax_withholding_entries`. The system shall reject the record with `Debit To account is mandatory for Sales Invoice` when the rule fails. The system shall reject the record with `Sales Invoice requires at least one item row` when the rule fails. Reads/writes other doctypes: `Company`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 238 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Sales Invoice, WHEN required fields (naming_series, customer, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Sales Invoice violating the rule, WHEN it is saved, THEN the system blocks with "Debit To account is mandatory for Sales Invoice"<br>- GIVEN a Sales Invoice violating the rule, WHEN it is saved, THEN the system blocks with "Sales Invoice requires at least one item row"<br>- GIVEN a submitted Sales Invoice, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `sales_invoice` in service `accounts`; controller `services/accounts/controllers/sales_invoice.js` |

### AC-79: Sales Taxes and Charges Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-79 |
| Requirement Name | Sales Taxes and Charges Template |
| Module | Accounts / DocType Sales Taxes and Charges Template |
| Priority | P1 |
| Actor | Accounts Manager, Sales Master Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/sales_taxes_and_charges_template.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\sales_taxes_and_charges_template\sales_taxes_and_charges_template.py` — 3 class members, 3 module functions |
| Description | The system shall maintain Sales Taxes and Charges Template records in the Accounts module. Required fields: `title` (Title), `company` (Company). References: `company` → Company; `tax_category` → Tax Category. Child tables: `taxes` (Sales Taxes and Charges). Flags: `is_default`, `disabled`. The system shall reject the record with `Account Head required in tax rows` when the rule fails. The system shall reject the record with `Duplicate tax row: ${t.account_head}` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 8 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Sales Taxes and Charges Template, WHEN required fields (title, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Sales Taxes and Charges Template violating the rule, WHEN it is saved, THEN the system blocks with "Account Head required in tax rows"<br>- GIVEN a Sales Taxes and Charges Template violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate tax row: ${t.account_head}" |
| System Impact | table `sales_taxes_and_charges_template` in service `accounts`; controller `services/accounts/controllers/sales_taxes_and_charges_template.js` |

### AC-80: Share Transfer [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-80 |
| Requirement Name | Share Transfer |
| Module | Accounts / DocType Share Transfer |
| Priority | P0 |
| Actor | System Manager, Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/share_transfer.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\share_transfer\share_transfer.py` — 11 class members, 1 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: make_jv_entry |
| Description | The system shall maintain Share Transfer records in the Accounts module. Each record shall be named per rule `ACC-SHT-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `transfer_type` (Transfer Type), `date` (Date), `equity_or_liability_account` (Equity/Liability Account), `share_type` (Share Type), `from_no` (From No), `rate` (Rate), `no_of_shares` (No of Shares), `to_no` (To No), `company` (Company). References: `from_shareholder` → Shareholder; `equity_or_liability_account` → Account; `asset_account` → Account; `to_shareholder` → Shareholder; `share_type` → Share Type; `company` → Company; `amended_from` → Share Transfer. The system shall reject the record with `No. of Shares must be positive` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 26 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Share Transfer, WHEN required fields (transfer_type, date, equity_or_liability_account) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Share Transfer violating the rule, WHEN it is saved, THEN the system blocks with "No. of Shares must be positive"<br>- GIVEN a submitted Share Transfer, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `share_transfer` in service `accounts`; controller `services/accounts/controllers/share_transfer.js` |

### AC-81: Share Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-81 |
| Requirement Name | Share Type |
| Module | Accounts / DocType Share Type |
| Priority | P1 |
| Actor | System Manager, Accounts User, Accounts Manager, Sales Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/share_type.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\share_type\share_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Share Type records in the Accounts module. Each record shall be named per rule `field:title`. Required fields: `title` (Title). The system shall reject the record with `Share Type is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Share Type, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Share Type violating the rule, WHEN it is saved, THEN the system blocks with "Share Type is mandatory" |
| System Impact | table `share_type` in service `accounts`; controller `services/accounts/controllers/share_type.js` |

### AC-82: Shareholder [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-82 |
| Requirement Name | Shareholder |
| Module | Accounts / DocType Shareholder |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/shareholder.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\shareholder\shareholder.py` — 5 class members, 0 module functions; lifecycle hooks pending port: onload, on_trash, before_save |
| Description | The system shall maintain Shareholder records in the Accounts module. Each record shall be named per rule `naming_series:`. Required fields: `title` (Title), `company` (Company). References: `company` → Company. Child tables: `share_balance` (Share Balance). Flags: `is_company`. The system shall reject the record with `Shareholder title is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 15 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Shareholder, WHEN required fields (title, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Shareholder violating the rule, WHEN it is saved, THEN the system blocks with "Shareholder title is mandatory" |
| System Impact | table `shareholder` in service `accounts`; controller `services/accounts/controllers/shareholder.js` |

### AC-83: Shipping Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-83 |
| Requirement Name | Shipping Rule |
| Module | Accounts / DocType Shipping Rule |
| Priority | P1 |
| Actor | Accounts Manager, Sales Master Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/shipping_rule.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\shipping_rule\shipping_rule.py` — 11 class members, 4 module functions |
| Description | The system shall maintain Shipping Rule records in the Accounts module. Each record shall be named per rule `field:label`. Required fields: `label` (Shipping Rule Label), `company` (Company), `account` (Shipping Account). References: `company` → Company; `account` → Account; `cost_center` → Cost Center; `project` → Project. Child tables: `conditions` (Shipping Rule Condition); `countries` (Shipping Rule Country). Flags: `disabled`. The system shall reject the record with `From value cannot exceed To value in shipping conditions` when the rule fails. Reads/writes other doctypes: `Shipping Rule`. Business logic hooks executed on the document pipeline: validate. Data model: 20 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Shipping Rule, WHEN required fields (label, company, account) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Shipping Rule violating the rule, WHEN it is saved, THEN the system blocks with "From value cannot exceed To value in shipping conditions" |
| System Impact | table `shipping_rule` in service `accounts`; controller `services/accounts/controllers/shipping_rule.js` |

### AC-84: Subscription [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-84 |
| Requirement Name | Subscription |
| Module | Accounts / DocType Subscription |
| Priority | P1 |
| Actor | System Manager, Accounts User, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/subscription.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\subscription\subscription.py` — 58 class members, 5 module functions; lifecycle hooks pending port: before_insert, after_insert; whitelisted: get_plan_dimensions |
| Description | The system shall maintain Subscription records in the Accounts module. Each record shall be named per rule `ACC-SUB-.YYYY.-.#####`. Required fields: `plans` (Plans), `party_type` (Party Type), `party` (Party), `generate_invoice_at` (Generate Invoice At). References: `party_type` → DocType; `sales_tax_template` → Sales Taxes and Charges Template; `purchase_tax_template` → Purchase Taxes and Charges Template; `cost_center` → Cost Center; `company` → Company. Child tables: `plans` (Subscription Plan Detail). Flags: `cancel_at_period_end`, `follow_calendar_months`, `generate_new_invoices_past_due_date`, `submit_invoice`. The system shall reject the record with `End Date cannot be before Start Date` when the rule fails. The system shall reject the record with `Subscription requires at least one plan` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 40 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Subscription, WHEN required fields (plans, party_type, party) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Subscription violating the rule, WHEN it is saved, THEN the system blocks with "End Date cannot be before Start Date"<br>- GIVEN a Subscription violating the rule, WHEN it is saved, THEN the system blocks with "Subscription requires at least one plan" |
| System Impact | table `subscription` in service `accounts`; controller `services/accounts/controllers/subscription.js` |

### AC-85: Subscription Plan [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-85 |
| Requirement Name | Subscription Plan |
| Module | Accounts / DocType Subscription Plan |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/subscription_plan.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\subscription_plan\subscription_plan.py` — 2 class members, 2 module functions; whitelisted: get_plan_rate |
| Description | The system shall maintain Subscription Plan records in the Accounts module. Each record shall be named per rule `field:plan_name`. Required fields: `plan_name` (Plan Name), `currency` (Currency), `item` (Item), `price_determination` (Subscription Price Based On), `billing_interval` (Billing Interval), `billing_interval_count` (Billing Interval Count). References: `currency` → Currency; `item` → Item; `price_list` → Price List; `cost_center` → Cost Center. The system shall reject the record with `Subscription Plan requires an Item` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Subscription Plan, WHEN required fields (plan_name, currency, item) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Subscription Plan violating the rule, WHEN it is saved, THEN the system blocks with "Subscription Plan requires an Item" |
| System Impact | table `subscription_plan` in service `accounts`; controller `services/accounts/controllers/subscription_plan.js` |

### AC-86: Subscription Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-86 |
| Requirement Name | Subscription Settings |
| Module | Accounts / DocType Subscription Settings |
| Priority | P2 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/subscription_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\subscription_settings\subscription_settings.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Subscription Settings records in the Accounts module. Flags: `cancel_after_grace`, `prorate`. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a valid Subscription Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Subscription Settings |
| System Impact | table `subscription_settings` in service `accounts`; controller `services/accounts/controllers/subscription_settings.js` |

### AC-87: Tax Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-87 |
| Requirement Name | Tax Category |
| Module | Accounts / DocType Tax Category |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/tax_category.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\tax_category\tax_category.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Tax Category records in the Accounts module. Each record shall be named per rule `field:title`. Required fields: `title` (Title). Flags: `disabled`. The system shall reject the record with `Title is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Tax Category, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Tax Category violating the rule, WHEN it is saved, THEN the system blocks with "Title is mandatory" |
| System Impact | table `tax_category` in service `accounts`; controller `services/accounts/controllers/tax_category.js` |

### AC-88: Tax Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-88 |
| Requirement Name | Tax Rule |
| Module | Accounts / DocType Tax Rule |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/tax_rule.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\tax_rule\tax_rule.py` — 5 class members, 3 module functions; whitelisted: get_party_details |
| Description | The system shall maintain Tax Rule records in the Accounts module. Each record shall be named per rule `ACC-TAX-RULE-.YYYY.-.#####`. References: `sales_tax_template` → Sales Taxes and Charges Template; `purchase_tax_template` → Purchase Taxes and Charges Template; `customer` → Customer; `supplier` → Supplier; `billing_country` → Country; `tax_category` → Tax Category; `customer_group` → Customer Group; `supplier_group` → Supplier Group; `shipping_country` → Country; `company` → Company. Flags: `use_for_shopping_cart`. The system shall reject the record with `At least one filter condition is required` when the rule fails. The system shall reject the record with `Tax Template is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 30 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Tax Rule violating the rule, WHEN it is saved, THEN the system blocks with "At least one filter condition is required"<br>- GIVEN a Tax Rule violating the rule, WHEN it is saved, THEN the system blocks with "Tax Template is mandatory" |
| System Impact | table `tax_rule` in service `accounts`; controller `services/accounts/controllers/tax_rule.js` |

### AC-89: Tax Withholding Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-89 |
| Requirement Name | Tax Withholding Category |
| Module | Accounts / DocType Tax Withholding Category |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/tax_withholding_category.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\tax_withholding_category\tax_withholding_category.py` — 11 class members, 1 module functions |
| Description | The system shall maintain Tax Withholding Category records in the Accounts module. Each record shall be named per rule `Prompt`. Required fields: `rates` (Rates), `accounts` (Accounts), `tax_deduction_basis` (Deduct Tax On Basis). Child tables: `rates` (Tax Withholding Rate); `accounts` (Tax Withholding Account). Flags: `tax_on_excess_amount`, `round_off_tax_amount`, `disable_cumulative_threshold`, `disable_transaction_threshold`. The system shall reject the record with `To Date cannot be before From Date in withholding rates` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Tax Withholding Category, WHEN required fields (rates, accounts, tax_deduction_basis) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Tax Withholding Category violating the rule, WHEN it is saved, THEN the system blocks with "To Date cannot be before From Date in withholding rates" |
| System Impact | table `tax_withholding_category` in service `accounts`; controller `services/accounts/controllers/tax_withholding_category.js` |

### AC-90: Tax Withholding Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-90 |
| Requirement Name | Tax Withholding Group |
| Module | Accounts / DocType Tax Withholding Group |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/tax_withholding_group.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\tax_withholding_group\tax_withholding_group.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Tax Withholding Group records in the Accounts module. Each record shall be named per rule `field:group_name`. Required fields: `group_name` (Group Name). The system shall reject the record with `Group name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a new Tax Withholding Group, WHEN required fields (group_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Tax Withholding Group violating the rule, WHEN it is saved, THEN the system blocks with "Group name is mandatory" |
| System Impact | table `tax_withholding_group` in service `accounts`; controller `services/accounts/controllers/tax_withholding_group.js` |

### AC-91: Unreconcile Payment [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AC-91 |
| Requirement Name | Unreconcile Payment |
| Module | Accounts / DocType Unreconcile Payment |
| Priority | P0 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Accounts module — doctype spec `accounts/doctypes/unreconcile_payment.json` + ported controller |
| Python Source | `erpnext\erpnext\accounts\doctype\unreconcile_payment\unreconcile_payment.py` — 10 class members, 4 module functions; lifecycle hooks pending port: on_submit; whitelisted: doc_has_references, get_linked_payments_for_doc, create_unreconcile_doc_for_selection |
| Description | The system shall maintain Unreconcile Payment records in the Accounts module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `amended_from` → Unreconcile Payment; `company` → Company; `voucher_type` → DocType. Child tables: `allocations` (Unreconcile Payment Entries). The system shall reject the record with `Nothing to unreconcile — no allocations listed` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 6 spec fields — see Data Model §Accounts. |
| Acceptance Criteria | - GIVEN a Unreconcile Payment violating the rule, WHEN it is saved, THEN the system blocks with "Nothing to unreconcile — no allocations listed"<br>- GIVEN a submitted Unreconcile Payment, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `unreconcile_payment` in service `accounts`; controller `services/accounts/controllers/unreconcile_payment.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Accounting Dimension Detail** (`accounting_dimension_detail`) — child rows
- **Advance Taxes and Charges** (`advance_taxes_and_charges`) — child rows
- **Allowed Dimension** (`allowed_dimension`) — child rows
- **Allowed To Transact With** (`allowed_to_transact_with`) — child rows
- **Applicable On Account** (`applicable_on_account`) — child rows
- **Bank Clearance Detail** (`bank_clearance_detail`) — child rows
- **Bank Statement Import Log Column Map** (`bank_statement_import_log_column_map`) — child rows
- **Bank Transaction Mapping** (`bank_transaction_mapping`) — child rows
- **Bank Transaction Payments** (`bank_transaction_payments`) — child rows
- **Bank Transaction Rule Accounts** (`bank_transaction_rule_accounts`) — child rows
- **Bank Transaction Rule Description Conditions** (`bank_transaction_rule_description_conditions`) — child rows
- **Budget Account** (`budget_account`) — child rows
- **Budget Distribution** (`budget_distribution`) — child rows
- **Campaign Item** (`campaign_item`) — child rows
- **Cashier Closing Payments** (`cashier_closing_payments`) — child rows
- **Closed Document** (`closed_document`) — child rows
- **Cost Center Allocation Percentage** (`cost_center_allocation_percentage`) — child rows
- **Currency Exchange Settings Details** (`currency_exchange_settings_details`) — child rows
- **Currency Exchange Settings Result** (`currency_exchange_settings_result`) — child rows
- **Customer Group Item** (`customer_group_item`) — child rows
- **Customer Item** (`customer_item`) — child rows
- **Discounted Invoice** (`discounted_invoice`) — child rows
- **Dunning Letter Text** (`dunning_letter_text`) — child rows
- **Exchange Rate Revaluation Account** (`exchange_rate_revaluation_account`) — child rows
- **Financial Report Row** (`financial_report_row`) — child rows
- **Fiscal Year Company** (`fiscal_year_company`) — child rows
- **Item Tax Template Detail** (`item_tax_template_detail`) — child rows
- **Item Wise Tax Detail** (`item_wise_tax_detail`) — child rows
- **Journal Entry Account** (`journal_entry_account`) — child rows
- **Journal Entry Template Account** (`journal_entry_template_account`) — child rows
- **Ledger Health Monitor Company** (`ledger_health_monitor_company`) — child rows
- **Ledger Merge Accounts** (`ledger_merge_accounts`) — child rows
- **Loyalty Point Entry Redemption** (`loyalty_point_entry_redemption`) — child rows
- **Loyalty Program Collection** (`loyalty_program_collection`) — child rows
- **Mode of Payment Account** (`mode_of_payment_account`) — child rows
- **Monthly Distribution Percentage** (`monthly_distribution_percentage`) — child rows
- **Opening Invoice Creation Tool Item** (`opening_invoice_creation_tool_item`) — child rows
- **Overdue Payment** (`overdue_payment`) — child rows
- **Party Account** (`party_account`) — child rows
- **Payment Entry Deduction** (`payment_entry_deduction`) — child rows
- **Payment Entry Reference** (`payment_entry_reference`) — child rows
- **Payment Order Reference** (`payment_order_reference`) — child rows
- **Payment Reconciliation Allocation** (`payment_reconciliation_allocation`) — child rows
- **Payment Reconciliation Invoice** (`payment_reconciliation_invoice`) — child rows
- **Payment Reconciliation Payment** (`payment_reconciliation_payment`) — child rows
- **Payment Reference** (`payment_reference`) — child rows
- **Payment Schedule** (`payment_schedule`) — child rows
- **Payment Terms Template Detail** (`payment_terms_template_detail`) — child rows
- **Pegged Currency Details** (`pegged_currency_details`) — child rows
- **POS Closing Entry Detail** (`pos_closing_entry_detail`) — child rows
- **POS Closing Entry Taxes** (`pos_closing_entry_taxes`) — child rows
- **POS Customer Group** (`pos_customer_group`) — child rows
- **POS Field** (`pos_field`) — child rows
- **POS Invoice Item** (`pos_invoice_item`) — child rows
- **POS Invoice Reference** (`pos_invoice_reference`) — child rows
- **POS Item Group** (`pos_item_group`) — child rows
- **POS Opening Entry Detail** (`pos_opening_entry_detail`) — child rows
- **POS Payment Method** (`pos_payment_method`) — child rows
- **POS Profile User** (`pos_profile_user`) — child rows
- **POS Search Fields** (`pos_search_fields`) — child rows
- **Pricing Rule Brand** (`pricing_rule_brand`) — child rows
- **Pricing Rule Detail** (`pricing_rule_detail`) — child rows
- **Pricing Rule Item Code** (`pricing_rule_item_code`) — child rows
- **Pricing Rule Item Group** (`pricing_rule_item_group`) — child rows
- **Process Payment Reconciliation Log Allocations** (`process_payment_reconciliation_log_allocations`) — child rows
- **Process Period Closing Voucher Detail** (`process_period_closing_voucher_detail`) — child rows
- **Process Statement Of Accounts CC** (`process_statement_of_accounts_cc`) — child rows
- **Process Statement Of Accounts Customer** (`process_statement_of_accounts_customer`) — child rows
- **Promotional Scheme Price Discount** (`promotional_scheme_price_discount`) — child rows
- **Promotional Scheme Product Discount** (`promotional_scheme_product_discount`) — child rows
- **PSOA Cost Center** (`psoa_cost_center`) — child rows
- **PSOA Project** (`psoa_project`) — child rows
- **Purchase Invoice Advance** (`purchase_invoice_advance`) — child rows
- **Purchase Invoice Item** (`purchase_invoice_item`) — child rows
- **Purchase Taxes and Charges** (`purchase_taxes_and_charges`) — child rows
- **Repost Accounting Ledger Items** (`repost_accounting_ledger_items`) — child rows
- **Repost Allowed Types** (`repost_allowed_types`) — child rows
- **Repost Payment Ledger Items** (`repost_payment_ledger_items`) — child rows
- **Sales Invoice Advance** (`sales_invoice_advance`) — child rows
- **Sales Invoice Item** (`sales_invoice_item`) — child rows
- **Sales Invoice Payment** (`sales_invoice_payment`) — child rows
- **Sales Invoice Reference** (`sales_invoice_reference`) — child rows
- **Sales Invoice Timesheet** (`sales_invoice_timesheet`) — child rows
- **Sales Partner Item** (`sales_partner_item`) — child rows
- **Sales Taxes and Charges** (`sales_taxes_and_charges`) — child rows
- **Share Balance** (`share_balance`) — child rows
- **Shipping Rule Condition** (`shipping_rule_condition`) — A condition for a Shipping Rule
- **Shipping Rule Country** (`shipping_rule_country`) — child rows
- **South Africa VAT Account** (`south_africa_vat_account`) — child rows
- **Subscription Invoice** (`subscription_invoice`) — child rows
- **Subscription Plan Detail** (`subscription_plan_detail`) — child rows
- **Supplier Group Item** (`supplier_group_item`) — child rows
- **Supplier Item** (`supplier_item`) — child rows
- **Tax Withholding Account** (`tax_withholding_account`) — child rows
- **Tax Withholding Entry** (`tax_withholding_entry`) — child rows
- **Tax Withholding Rate** (`tax_withholding_rate`) — child rows
- **Territory Item** (`territory_item`) — child rows
- **Transaction Deletion Record Details** (`transaction_deletion_record_details`) — child rows
- **Unreconcile Payment Entries** (`unreconcile_payment_entries`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart Source** (1):

- Account Balance Timeline

**Dashboard Chart** (7):

- Accounts Payable Ageing
- Accounts Receivable Ageing
- Bank Balance
- Budget Variance
- Incoming Bills (Purchase Invoice)
- Outgoing Bills (Sales Invoice)
- Profit and Loss

**Financial Report Template** (6):

- Financial Ratios Analysis
- Horizontal Balance Sheet (Columnar)
- Horizontal Profit and Loss (Columnar)
- Standard Balance Sheet (IFRS)
- Standard Cash Flow Statement (IFRS)
- Standard Profit and Loss (IFRS)

**Insights Workbook** (2):

- Business Overview
- Receivables

**Letter Head** (2):

- Company Letterhead
- Company Letterhead Report

**Module Onboarding** (1):

- Get your books ready

**Notification** (1):

- Notification for new fiscal year (Email)

**Number Card** (4):

- Total Incoming Bills
- Total Incoming Payment
- Total Outgoing Bills
- Total Outgoing Payment

**Print Format Field Template** (2):

- Purchase Invoice Taxes
- Sales Invoice Taxes

**Print Format** (36):

- Accounts Payable Standard
- Accounts Payable Summary Standard
- Accounts Receivable Standard
- Accounts Receivable Summary Standard
- Balance Sheet Standard
- Bank and Cash Payment Voucher
- Cash Flow Statement Standard
- Credit Note
- Customer Balance Confirmation
- Customer Bill-wise Pending
- Day Book
- Dunning Letter
- General Ledger Standard
- Journal Auditing Voucher
- P&L Statement Standard
- POS Invoice Bordered
- POS Invoice Classic
- POS Invoice Modern
- POS Invoice Modern with Images
- Purchase Auditing Voucher
- Purchase Invoice Bordered
- Purchase Invoice Classic
- Purchase Invoice Modern
- Purchase Invoice Modern with Images
- Purchase Register
- Sales Auditing Voucher
- Sales Invoice Bordered
- Sales Invoice Classic
- Sales Invoice Modern
- Sales Invoice Modern with Images
- Sales Invoice Return
- Sales Register
- Statement of Account
- Supplier Balance Confirmation
- Supplier Bill-wise Pending
- Trial Balance Standard

**Report** (57):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Account Balance | Script Report | Bank Account | .py script |  | not ported |
| Accounts Payable | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Accounts Payable Summary | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Accounts Receivable | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Accounts Receivable Summary | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Asset Depreciation Ledger | Script Report | Asset | .py script | Accounts User | not ported |
| Asset Depreciations and Balances | Script Report | Asset | .py script | Accounts User | not ported |
| Balance Sheet | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Bank Clearance Summary | Script Report | Journal Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Bank Reconciliation Statement | Script Report | Journal Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Billed Items To Be Received | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor, Stock User | not ported |
| Budget Variance Report | Script Report | Cost Center | .py script | Accounts Manager, Auditor, Accounts User, Sales User, Purchase User | not ported |
| Calculated Discount Mismatch | Script Report | Sales Invoice | .py script | System Manager, Administrator, Accounts Manager, Accounts User | not ported |
| Cash Flow | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Cheques and Deposits Incorrectly cleared | Script Report | Payment Entry | .py script | Accounts User, Accounts Manager | not ported |
| Consolidated Accounts Payable | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Consolidated Accounts Payable Summary | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Consolidated Accounts Receivable | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Consolidated Accounts Receivable Summary | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Consolidated Financial Statement | Script Report | Account | .py script | Accounts User, Auditor, Accounts Manager | not ported |
| Consolidated Trial Balance | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Custom Financial Statement | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Customer Ledger Summary | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Day Book | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Deferred Revenue and Expense | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Delivered Items To Be Billed | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Dimension-wise Accounts Balance Report | Script Report | GL Entry | .py script |  | not ported |
| Financial Ratios | Script Report | Account | .py script | Accounts User, Auditor, Accounts Manager | not ported |
| General and Payment Ledger Comparison | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| General Ledger | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Gross and Net Profit Report | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Gross Profit | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Inactive Sales Items | Script Report | Sales Invoice | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Invalid Ledger Entries | Script Report | GL Entry | .py script |  | not ported |
| Item-wise Purchase Register | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Auditor, Accounts Manager | not ported |
| Item-wise Sales Register | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Payment Ledger | Script Report | Payment Ledger Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Payment Period Based On Invoice Date | Script Report | Journal Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| POS Register | Script Report | POS Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Profit and Loss Statement | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Profitability Analysis | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Purchase Invoice Trends | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Purchase Register | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Received Items To Be Billed | Script Report | Purchase Invoice | .py script | Accounts User, Purchase User, Accounts Manager, Auditor | not ported |
| Sales Invoice Trends | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Sales Partners Commission | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Sales Payment Summary | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Sales Register | Script Report | Sales Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Share Balance | Script Report | Share Transfer | .py script | System Manager | not ported |
| Share Ledger | Script Report | Share Transfer | .py script | Administrator, System Manager | not ported |
| Supplier Ledger Summary | Script Report | Purchase Invoice | .py script | Accounts Manager, Accounts User | not ported |
| Tax Withholding Details | Script Report | Purchase Invoice | .py script | Purchase User, Accounts Manager, Accounts User, Auditor | not ported |
| TDS Computation Summary | Script Report | Purchase Invoice | .py script | Purchase User, Accounts Manager, Accounts User, Auditor | not ported |
| Trial Balance | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Trial Balance (Simple) | Query Report | GL Entry | SQL query | Accounts User, Accounts Manager, Auditor | not ported |
| Trial Balance for Party | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Voucher-wise Balance | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |

**Sidebar** (1):

- Accounts

**Workspace** (4):

- Accounting
- Financial Reports
- Invoicing
- Payments

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `accounts/bulk_payment.py` | 7 | create_payment_entries, get_payable_invoices |
| `accounts/default_accounts.py` | 7 | get_purpose_options, get_company_default_account |
| `accounts/deferred_revenue.py` | 21 | — |
| `accounts/general_ledger.py` | 25 | — |
| `accounts/party.py` | 44 | get_party_details, get_party_account, get_due_date, get_address_tax_category, set_taxes, get_payment_terms_template |
| `accounts/test_party.py` | 1 | — |
| `accounts/utils.py` | 91 | get_fiscal_year, get_fiscal_year_filter_field, add_ac, add_cc, get_company_default, get_companies, get_children, get_account_balances, get_account_balances_coa, update_cost_center, get_coa |
