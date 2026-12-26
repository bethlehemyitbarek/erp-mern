# W1: Setup — Functional Requirements

> ERPNext-MERN · 40 DocTypes (28 standalone, 12 child) · 28 requirements

## Overview

Company and master-data foundation: companies with default accounts, customer/supplier/item groups as nested-set trees, territories, UOMs and conversion factors, currency exchange, holiday lists, branches, departments, brands, sales partners and salespersons, authorization rules and global defaults.

## Requirements

### SU-01: Authorization Control [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-01 |
| Requirement Name | Authorization Control |
| Module | Setup / DocType Authorization Control |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/authorization_control.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\authorization_control\authorization_control.py` — 5 class members, 0 module functions |
| Description | The system shall maintain Authorization Control records in the Setup module. The system shall reject the record with `Transaction is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 0 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a Authorization Control violating the rule, WHEN it is saved, THEN the system blocks with "Transaction is required" |
| System Impact | table `authorization_control` in service `setup`; controller `services/setup/controllers/authorization_control.js` |

### SU-02: Authorization Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-02 |
| Requirement Name | Authorization Rule |
| Module | Setup / DocType Authorization Rule |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/authorization_rule.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\authorization_rule\authorization_rule.py` — 4 class members, 0 module functions |
| Description | The system shall maintain Authorization Rule records in the Setup module. Each record shall be named per rule `HR-ARU-.#####`. Required fields: `transaction` (Transaction), `based_on` (Based On). References: `company` → Company; `system_role` → Role; `to_emp` → Employee; `system_user` → User; `to_designation` → Designation; `approving_role` → Role; `approving_user` → User. The system shall reject the record with `Transaction (doctype) is required` when the rule fails. The system shall reject the record with `Based On is required` when the rule fails. The system shall reject the record with `Approving User or Role is required` when the rule fails. The system shall reject the record with `Value cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Authorization Rule, WHEN required fields (transaction, based_on) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Authorization Rule violating the rule, WHEN it is saved, THEN the system blocks with "Transaction (doctype) is required"<br>- GIVEN a Authorization Rule violating the rule, WHEN it is saved, THEN the system blocks with "Based On is required"<br>- GIVEN a Authorization Rule violating the rule, WHEN it is saved, THEN the system blocks with "Approving User or Role is required"<br>- GIVEN a Authorization Rule violating the rule, WHEN it is saved, THEN the system blocks with "Value cannot be negative" |
| System Impact | table `authorization_rule` in service `setup`; controller `services/setup/controllers/authorization_rule.js` |

### SU-03: Branch [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-03 |
| Requirement Name | Branch |
| Module | Setup / DocType Branch |
| Priority | P1 |
| Actor | HR User, HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/branch.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\branch\branch.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Branch records in the Setup module. Each record shall be named per rule `field:branch`. Required fields: `branch` (Branch). Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Branch, WHEN required fields (branch) are missing, THEN the system blocks save with a validation error |
| System Impact | table `branch` in service `setup`; controller `services/setup/controllers/branch.js` |

### SU-04: Brand [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-04 |
| Requirement Name | Brand |
| Module | Setup / DocType Brand |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/brand.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\brand\brand.py` — 1 class members, 1 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Brand records in the Setup module. Each record shall be named per rule `field:brand`. Required fields: `brand` (Brand Name). Child tables: `brand_defaults` (Item Default). Business logic hooks executed on the document pipeline: autoname. Data model: 5 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Brand, WHEN required fields (brand) are missing, THEN the system blocks save with a validation error |
| System Impact | table `brand` in service `setup`; controller `services/setup/controllers/brand.js` |

### SU-05: Company [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-05 |
| Requirement Name | Company |
| Module | Setup / DocType Company |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/company.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\company\company.py` — 38 class members, 14 module functions; lifecycle hooks pending port: onload, on_update, after_rename, on_trash; whitelisted: get_children, add_node, get_default_company_address, get_billing_shipping_address, create_transaction_deletion_request |
| Description | The system shall maintain Company records in the Setup module. Each record shall be named per rule `field:company_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `company_name` (Company), `abbr` (Abbr), `default_currency` (Default Currency), `country` (Country), `valuation_method` (Default Stock Valuation Method). References: `default_finance_book` → Finance Book; `parent_company` → Company; `default_currency` → Currency; `default_letter_head` → Letter Head; `default_holiday_list` → Holiday List; `default_warehouse_for_sales_return` → Warehouse; `country` → Country; `existing_company` → Company; `default_bank_account` → Account; `default_cash_account` → Account; `default_receivable_account` → Account; `round_off_account` → Account; `round_off_cost_center` → Cost Center; `write_off_account` → Account; `bank_charges_account` → Account; `exchange_gain_loss_account` → Account; `exchange_gain_account` → Account; `exchange_loss_account` → Account; `unrealized_exchange_gain_loss_account` → Account; `default_payable_account` → Account; `default_expense_account` → Account; `default_income_account` → Account; `default_deferred_revenue_account` → Account; `default_deferred_expense_account` → Account; `cost_center` → Cost Center; `payment_terms` → Payment Terms Template; `default_inventory_account` → Account; `stock_adjustment_account` → Account; `default_purchase_price_variance_account` → Account; `default_manufacturing_variance_account` → Account; `stock_received_but_not_billed` → Account; `accumulated_depreciation_account` → Account; `depreciation_expense_account` → Account; `disposal_account` → Account; `depreciation_cost_center` → Cost Center; `capital_work_in_progress_account` → Account; `asset_received_but_not_billed` → Account; `exception_budget_approver_role` → Role; `default_selling_terms` → Terms and Conditions; `default_buying_terms` → Terms and Conditions; `default_in_transit_warehouse` → Warehouse; `default_warehouse` → Warehouse; `sample_retention_warehouse` → Warehouse; `unrealized_profit_loss_account` → Account; `default_discount_account` → Account; `default_provisional_account` → Account; `default_advance_received_account` → Account; `default_advance_paid_account` → Account; `default_operating_cost_account` → Account; `round_off_for_opening` → Account; `reporting_currency` → Currency; `purchase_expense_account` → Account; `purchase_expense_contra_account` → Account; `service_expense_account` → Account; `expenses_added_to_stock_account` → Account; `expenses_added_to_stock_contra_account` → Account; `default_wip_warehouse` → Warehouse; `default_fg_warehouse` → Warehouse; `default_scrap_warehouse` → Warehouse; `default_sales_contact` → Contact; `role_allowed_for_frozen_entries` → Role; `default_letter_head_report` → Letter Head; `stock_delivered_but_not_billed` → Account. Flags: `is_group`, `allow_account_creation_against_child_company`, `enable_perpetual_inventory`, `enable_provisional_accounting_for_non_stock_items`, `book_advance_payments_in_separate_party_account`, `auto_exchange_rate_revaluation`, `submit_err_jv`, `reconcile_on_advance_payment_date`, `enable_item_wise_inventory_account`, `disable_sdbnb_in_sr`, `enable_stock_delivered_but_not_billed`. The system shall reject the record with `Company Name is mandatory` when the rule fails. The system shall reject the record with `Company cannot be its own parent` when the rule fails. Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 145 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Company, WHEN required fields (company_name, abbr, default_currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Company violating the rule, WHEN it is saved, THEN the system blocks with "Company Name is mandatory"<br>- GIVEN a Company violating the rule, WHEN it is saved, THEN the system blocks with "Company cannot be its own parent" |
| System Impact | table `company` in service `setup`; controller `services/setup/controllers/company.js` |

### SU-06: Currency Exchange [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-06 |
| Requirement Name | Currency Exchange |
| Module | Setup / DocType Currency Exchange |
| Priority | P1 |
| Actor | Accounts Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/currency_exchange.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\currency_exchange\currency_exchange.py` — 2 class members, 0 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Currency Exchange records in the Setup module. Required fields: `date` (Date), `from_currency` (From Currency), `to_currency` (To Currency), `exchange_rate` (Exchange Rate). References: `from_currency` → Currency; `to_currency` → Currency. Flags: `for_buying`, `for_selling`. The system shall reject the record with `From/To Currency required` when the rule fails. The system shall reject the record with `From and To Currency cannot be same` when the rule fails. The system shall reject the record with `Exchange Rate must be > 0` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Currency Exchange, WHEN required fields (date, from_currency, to_currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Currency Exchange violating the rule, WHEN it is saved, THEN the system blocks with "From/To Currency required"<br>- GIVEN a Currency Exchange violating the rule, WHEN it is saved, THEN the system blocks with "From and To Currency cannot be same"<br>- GIVEN a Currency Exchange violating the rule, WHEN it is saved, THEN the system blocks with "Exchange Rate must be > 0" |
| System Impact | table `currency_exchange` in service `setup`; controller `services/setup/controllers/currency_exchange.js` |

### SU-07: Customer Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-07 |
| Requirement Name | Customer Group |
| Module | Setup / DocType Customer Group |
| Priority | P1 |
| Actor | Sales Master Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/customer_group.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\customer_group\customer_group.py` — 4 class members, 2 module functions; lifecycle hooks pending port: before_rename, on_update |
| Description | The system shall maintain Customer Group records in the Setup module. Each record shall be named per rule `field:customer_group_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `customer_group_name` (Customer Group Name). References: `parent_customer_group` → Customer Group; `default_price_list` → Price List; `payment_terms` → Payment Terms Template; `old_parent` → Customer Group. Child tables: `accounts` (Party Account); `credit_limits` (Customer Credit Limit). Flags: `is_group`. The system shall reject the record with `Customer Group Name is required` when the rule fails. The system shall reject the record with `Cannot be its own parent` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Customer Group, WHEN required fields (customer_group_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Customer Group violating the rule, WHEN it is saved, THEN the system blocks with "Customer Group Name is required"<br>- GIVEN a Customer Group violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be its own parent" |
| System Impact | table `customer_group` in service `setup`; controller `services/setup/controllers/customer_group.js` |

### SU-08: Department [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-08 |
| Requirement Name | Department |
| Module | Setup / DocType Department |
| Priority | P1 |
| Actor | HR User, Academics User, HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/department.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\department\department.py` — 5 class members, 4 module functions; lifecycle hooks pending port: before_rename, on_update, on_trash; whitelisted: get_children, add_node |
| Description | The system shall maintain Department records in the Setup module. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `department_name` (Department), `company` (Company). References: `parent_department` → Department; `company` → Company. Flags: `is_group`, `disabled`. The system shall reject the record with `Department Name is required` when the rule fails. The system shall reject the record with `Cannot be its own parent` when the rule fails. Reads/writes other doctypes: `Company`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 9 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Department, WHEN required fields (department_name, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Department violating the rule, WHEN it is saved, THEN the system blocks with "Department Name is required"<br>- GIVEN a Department violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be its own parent" |
| System Impact | table `department` in service `setup`; controller `services/setup/controllers/department.js` |

### SU-09: Designation [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-09 |
| Requirement Name | Designation |
| Module | Setup / DocType Designation |
| Priority | P1 |
| Actor | HR User, HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/designation.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\designation\designation.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Designation records in the Setup module. Each record shall be named per rule `field:designation_name`. Required fields: `designation_name` (Designation). Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Designation, WHEN required fields (designation_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `designation` in service `setup`; controller `services/setup/controllers/designation.js` |

### SU-10: Driver [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-10 |
| Requirement Name | Driver |
| Module | Setup / DocType Driver |
| Priority | P1 |
| Actor | Fleet Manager, Delivery Manager, System Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/driver.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\driver\driver.py` — 2 class members, 0 module functions |
| Description | The system shall maintain Driver records in the Setup module. Each record shall be named per rule `naming_series:`. Required fields: `full_name` (Full Name), `status` (Status). References: `transporter` → Supplier; `employee` → Employee; `address` → Address; `user` → User. Child tables: `driving_license_category` (Driving License Category). The system shall reject the record with `Full Name is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 17 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Driver, WHEN required fields (full_name, status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Driver violating the rule, WHEN it is saved, THEN the system blocks with "Full Name is required" |
| System Impact | table `driver` in service `setup`; controller `services/setup/controllers/driver.js` |

### SU-11: Email Digest [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-11 |
| Requirement Name | Email Digest |
| Module | Setup / DocType Email Digest |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/email_digest.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\email_digest\email_digest.py` — 56 class members, 6 module functions; lifecycle hooks pending port: onload; whitelisted: get_digest_msg |
| Description | The system shall maintain Email Digest records in the Setup module. Each record shall be named per rule `Prompt`. Required fields: `company` (For Company), `frequency` (How frequently?), `recipients` (Recipients). References: `company` → Company. Flags: `enabled`, `income`, `expenses_booked`, `income_year_to_date`, `expense_year_to_date`, `bank_balance`, `credit_balance`, `invoiced_amount`, `payables`, `sales_orders_to_bill`, `purchase_orders_to_bill`, `sales_order`, `purchase_order`, `sales_orders_to_deliver`, `purchase_orders_to_receive`, `sales_invoice`, `purchase_invoice`, `new_quotations`, `pending_quotations`, `issue`, `project`, `purchase_orders_items_overdue`, `calendar_events`, `todo_list`, `notifications`, `add_quote`. Business logic hooks executed on the document pipeline: validate. Whitelisted methods exposed: sendnow (POST /api/method/setup.<method>). Data model: 43 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Email Digest, WHEN required fields (company, frequency, recipients) are missing, THEN the system blocks save with a validation error |
| System Impact | table `email_digest` in service `setup`; controller `services/setup/controllers/email_digest.js` |

### SU-12: Employee [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-12 |
| Requirement Name | Employee |
| Module | Setup / DocType Employee |
| Priority | P1 |
| Actor | HR User, HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/employee.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\employee\employee.py` — 33 class members, 23 module functions; lifecycle hooks pending port: autoname, after_rename, on_update, before_insert, after_insert, on_trash; whitelisted: deactivate_sales_person, create_user, get_children, get_contact_details |
| Description | The system shall maintain Employee records in the Setup module. Each record shall be named per rule `naming_series:`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `first_name` (First Name), `company` (Company), `status` (Status), `gender` (Gender), `date_of_birth` (Date of Birth), `date_of_joining` (Date of Joining). References: `salutation` → Salutation; `company` → Company; `gender` → Gender; `user_id` → User; `department` → Department; `designation` → Designation; `reports_to` → Employee; `branch` → Branch; `holiday_list` → Holiday List; `salary_currency` → Currency. Child tables: `education` (Employee Education); `external_work_history` (Employee External Work History); `internal_work_history` (Employee Internal Work History). Flags: `create_user_permission`, `create_user_automatically`, `unsubscribed`. The system shall reject the record with `Relieving Date cannot be before Date of Joining` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 109 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Employee, WHEN required fields (first_name, company, status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee violating the rule, WHEN it is saved, THEN the system blocks with "Relieving Date cannot be before Date of Joining" |
| System Impact | table `employee` in service `setup`; controller `services/setup/controllers/employee.js` |

### SU-13: Employee Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-13 |
| Requirement Name | Employee Group |
| Module | Setup / DocType Employee Group |
| Priority | P1 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/employee_group.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\employee_group\employee_group.py` — 1 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Employee Group records in the Setup module. Each record shall be named per rule `field:employee_group_name`. Required fields: `employee_group_name` (Name). Child tables: `employee_list` (Employee Group Table). Business logic hooks executed on the document pipeline: autoname. Data model: 3 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Employee Group, WHEN required fields (employee_group_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `employee_group` in service `setup`; controller `services/setup/controllers/employee_group.js` |

### SU-14: Global Defaults [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-14 |
| Requirement Name | Global Defaults |
| Module | Setup / DocType Global Defaults |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/global_defaults.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\global_defaults\global_defaults.py` — 7 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Global Defaults records in the Setup module. Required fields: `default_currency` (Default Currency). References: `default_company` → Company; `country` → Country; `default_distance_unit` → UOM; `default_currency` → Currency; `demo_company` → Company. Flags: `hide_currency_symbol`, `disable_rounded_total`, `disable_in_words`, `use_posting_datetime_for_naming_documents`, `enable_item_search_index`. The system shall reject the record with `Company ${doc.default_company} does not exist` when the rule fails. Reads/writes other doctypes: `Company`. Business logic hooks executed on the document pipeline: validate. Data model: 14 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Global Defaults, WHEN required fields (default_currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Global Defaults violating the rule, WHEN it is saved, THEN the system blocks with "Company ${doc.default_company} does not exist" |
| System Impact | table `global_defaults` in service `setup`; controller `services/setup/controllers/global_defaults.js` |

### SU-15: Holiday List [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-15 |
| Requirement Name | Holiday List |
| Module | Setup / DocType Holiday List |
| Priority | P1 |
| Actor | HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/holiday_list.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\holiday_list\holiday_list.py` — 11 class members, 4 module functions; whitelisted: get_events |
| Description | The system shall maintain Holiday List records in the Setup module. Each record shall be named per rule `field:holiday_list_name`. Required fields: `holiday_list_name` (Holiday List Name), `from_date` (From Date), `to_date` (To Date). Child tables: `holidays` (Holiday). Flags: `is_half_day`. The system shall reject the record with `From/To Date are required` when the rule fails. The system shall reject the record with `From Date cannot be after To Date` when the rule fails. The system shall reject the record with `Duplicate holiday date ${key}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Holiday List, WHEN required fields (holiday_list_name, from_date, to_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Holiday List violating the rule, WHEN it is saved, THEN the system blocks with "From/To Date are required"<br>- GIVEN a Holiday List violating the rule, WHEN it is saved, THEN the system blocks with "From Date cannot be after To Date"<br>- GIVEN a Holiday List violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate holiday date ${key}" |
| System Impact | table `holiday_list` in service `setup`; controller `services/setup/controllers/holiday_list.js` |

### SU-16: Incoterm [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-16 |
| Requirement Name | Incoterm |
| Module | Setup / DocType Incoterm |
| Priority | P1 |
| Actor | Accounts Manager, Sales Manager, Purchase Manager, Stock Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/incoterm.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\incoterm\incoterm.py` — 0 class members, 1 module functions |
| Description | The system shall maintain Incoterm records in the Setup module. Each record shall be named per rule `field:code`. Required fields: `code` (Code), `title` (Title). The system shall reject the record with `Incoterm is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 3 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Incoterm, WHEN required fields (code, title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Incoterm violating the rule, WHEN it is saved, THEN the system blocks with "Incoterm is required" |
| System Impact | table `incoterm` in service `setup`; controller `services/setup/controllers/incoterm.js` |

### SU-17: Item Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-17 |
| Requirement Name | Item Group |
| Module | Setup / DocType Item Group |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/item_group.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\item_group\item_group.py` — 6 class members, 4 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: get_company_resolved_defaults |
| Description | The system shall maintain Item Group records in the Setup module. Each record shall be named per rule `field:item_group_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `item_group_name` (Item Group Name). References: `parent_item_group` → Item Group; `old_parent` → Item Group. Child tables: `item_group_defaults` (Item Default); `taxes` (Item Tax). Flags: `is_group`. The system shall reject the record with `Item Group Name is required` when the rule fails. The system shall reject the record with `Cannot be its own parent` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Item Group, WHEN required fields (item_group_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Group violating the rule, WHEN it is saved, THEN the system blocks with "Item Group Name is required"<br>- GIVEN a Item Group violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be its own parent" |
| System Impact | table `item_group` in service `setup`; controller `services/setup/controllers/item_group.js` |

### SU-18: Party Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-18 |
| Requirement Name | Party Type |
| Module | Setup / DocType Party Type |
| Priority | P1 |
| Actor | System Manager, Accounts Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/party_type.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\party_type\party_type.py` — 1 class members, 1 module functions |
| Description | The system shall maintain Party Type records in the Setup module. Each record shall be named per rule `field:party_type`. Required fields: `party_type` (Party Type), `account_type` (Account Type). References: `party_type` → DocType. The system shall reject the record with `Invalid Account Type` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Party Type, WHEN required fields (party_type, account_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Party Type violating the rule, WHEN it is saved, THEN the system blocks with "Invalid Account Type" |
| System Impact | table `party_type` in service `setup`; controller `services/setup/controllers/party_type.js` |

### SU-19: Quotation Lost Reason [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-19 |
| Requirement Name | Quotation Lost Reason |
| Module | Setup / DocType Quotation Lost Reason |
| Priority | P1 |
| Actor | Sales Master Manager, Sales User, Sales Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/quotation_lost_reason.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\quotation_lost_reason\quotation_lost_reason.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Quotation Lost Reason records in the Setup module. Each record shall be named per rule `field:order_lost_reason`. Required fields: `order_lost_reason` (Quotation Lost Reason). Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Quotation Lost Reason, WHEN required fields (order_lost_reason) are missing, THEN the system blocks save with a validation error |
| System Impact | table `quotation_lost_reason` in service `setup`; controller `services/setup/controllers/quotation_lost_reason.js` |

### SU-20: Sales Partner [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-20 |
| Requirement Name | Sales Partner |
| Module | Setup / DocType Sales Partner |
| Priority | P1 |
| Actor | Sales Master Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/sales_partner.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\sales_partner\sales_partner.py` — 6 class members, 3 module functions; lifecycle hooks pending port: onload, autoname; whitelisted: get_commission_rate |
| Description | The system shall maintain Sales Partner records in the Setup module. Each record shall be named per rule `field:partner_name`. Required fields: `partner_name` (Sales Partner Name), `territory` (Territory), `commission_rate` (Commission Rate). References: `partner_type` → Sales Partner Type; `territory` → Territory. Child tables: `targets` (Target Detail). Flags: `show_in_website`. The system shall reject the record with `Partner Name is required` when the rule fails. The system shall reject the record with `Commission rate must be between 0 and 100` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 25 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Sales Partner, WHEN required fields (partner_name, territory, commission_rate) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Sales Partner violating the rule, WHEN it is saved, THEN the system blocks with "Partner Name is required"<br>- GIVEN a Sales Partner violating the rule, WHEN it is saved, THEN the system blocks with "Commission rate must be between 0 and 100" |
| System Impact | table `sales_partner` in service `setup`; controller `services/setup/controllers/sales_partner.js` |

### SU-21: Sales Person [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-21 |
| Requirement Name | Sales Person |
| Module | Setup / DocType Sales Person |
| Priority | P1 |
| Actor | Sales Master Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/sales_person.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\sales_person\sales_person.py` — 9 class members, 3 module functions; lifecycle hooks pending port: onload, on_update; whitelisted: get_commission_rate |
| Description | The system shall maintain Sales Person records in the Setup module. Each record shall be named per rule `field:sales_person_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `sales_person_name` (Sales Person Name), `is_group` (Is Group). References: `parent_sales_person` → Sales Person; `employee` → Employee; `department` → Department. Child tables: `targets` (Target Detail). Flags: `is_group`, `enabled`. The system shall reject the record with `Cannot be its own parent` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 14 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Sales Person, WHEN required fields (sales_person_name, is_group) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Sales Person violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be its own parent" |
| System Impact | table `sales_person` in service `setup`; controller `services/setup/controllers/sales_person.js` |

### SU-22: Supplier Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-22 |
| Requirement Name | Supplier Group |
| Module | Setup / DocType Supplier Group |
| Priority | P1 |
| Actor | Purchase Master Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/supplier_group.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\supplier_group\supplier_group.py` — 4 class members, 1 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Supplier Group records in the Setup module. Each record shall be named per rule `field:supplier_group_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `supplier_group_name` (Supplier Group Name). References: `parent_supplier_group` → Supplier Group; `payment_terms` → Payment Terms Template; `old_parent` → Supplier Group. Child tables: `accounts` (Party Account). Flags: `is_group`. The system shall reject the record with `Supplier Group Name is required` when the rule fails. The system shall reject the record with `Cannot be its own parent` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Supplier Group, WHEN required fields (supplier_group_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier Group violating the rule, WHEN it is saved, THEN the system blocks with "Supplier Group Name is required"<br>- GIVEN a Supplier Group violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be its own parent" |
| System Impact | table `supplier_group` in service `setup`; controller `services/setup/controllers/supplier_group.js` |

### SU-23: Terms and Conditions [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-23 |
| Requirement Name | Terms and Conditions |
| Module | Setup / DocType Terms and Conditions |
| Priority | P1 |
| Actor | Sales Master Manager, System Manager, Accounts Manager, HR Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/terms_and_conditions.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\terms_and_conditions\terms_and_conditions.py` — 2 class members, 13 module functions; whitelisted: get_terms_and_conditions |
| Description | The system shall maintain Terms and Conditions records in the Setup module. Each record shall be named per rule `field:title`. Required fields: `title` (Title). Flags: `disabled`, `selling`, `buying`, `copy_attachments_to_transaction`. The system shall reject the record with `Title is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Terms and Conditions, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Terms and Conditions violating the rule, WHEN it is saved, THEN the system blocks with "Title is required" |
| System Impact | table `terms_and_conditions` in service `setup`; controller `services/setup/controllers/terms_and_conditions.js` |

### SU-24: Territory [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-24 |
| Requirement Name | Territory |
| Module | Setup / DocType Territory |
| Priority | P1 |
| Actor | Sales Master Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/territory.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\territory\territory.py` — 2 class members, 2 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Territory records in the Setup module. Each record shall be named per rule `field:territory_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `territory_name` (Territory Name). References: `parent_territory` → Territory; `territory_manager` → Sales Person; `old_parent` → Territory. Child tables: `targets` (Target Detail). Flags: `is_group`. The system shall reject the record with `Territory Name is required` when the rule fails. The system shall reject the record with `Cannot be its own parent` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Territory, WHEN required fields (territory_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Territory violating the rule, WHEN it is saved, THEN the system blocks with "Territory Name is required"<br>- GIVEN a Territory violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be its own parent" |
| System Impact | table `territory` in service `setup`; controller `services/setup/controllers/territory.js` |

### SU-25: Transaction Deletion Record [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-25 |
| Requirement Name | Transaction Deletion Record |
| Module | Setup / DocType Transaction Deletion Record |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/transaction_deletion_record.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\transaction_deletion_record\transaction_deletion_record.py` — 52 class members, 8 module functions; lifecycle hooks pending port: before_save, on_submit, on_cancel; whitelisted: get_protected_doctypes, get_company_link_fields, get_doctypes_to_be_ignored, export_to_delete_template, process_import_template |
| Description | The system shall maintain Transaction Deletion Record records in the Setup module. Each record shall be named per rule `TDL.####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company). References: `company` → Company; `amended_from` → Transaction Deletion Record. Child tables: `doctypes` (Transaction Deletion Record Details); `doctypes_to_delete` (Transaction Deletion Record To Delete); `doctypes_to_be_ignored` (Transaction Deletion Record Item). Flags: `process_in_single_transaction`. The system shall reject the record with `DocType Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 19 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Transaction Deletion Record, WHEN required fields (company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Transaction Deletion Record violating the rule, WHEN it is saved, THEN the system blocks with "DocType Name is required"<br>- GIVEN a submitted Transaction Deletion Record, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `transaction_deletion_record` in service `setup`; controller `services/setup/controllers/transaction_deletion_record.js` |

### SU-26: UOM [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-26 |
| Requirement Name | UOM |
| Module | Setup / DocType UOM |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/uom.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\uom\uom.py` — 1 class members, 1 module functions; lifecycle hooks pending port: before_rename |
| Description | The system shall maintain UOM records in the Setup module. Each record shall be named per rule `field:uom_name`. Required fields: `uom_name` (UOM Name). References: `category` → UOM Category. Flags: `must_be_whole_number`, `enabled`. The system shall reject the record with `UOM Name is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 8 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new UOM, WHEN required fields (uom_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a UOM violating the rule, WHEN it is saved, THEN the system blocks with "UOM Name is required" |
| System Impact | table `uom` in service `setup`; controller `services/setup/controllers/uom.js` |

### SU-27: UOM Conversion Factor [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-27 |
| Requirement Name | UOM Conversion Factor |
| Module | Setup / DocType UOM Conversion Factor |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/uom_conversion_factor.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\uom_conversion_factor\uom_conversion_factor.py` — 1 class members, 0 module functions |
| Description | The system shall maintain UOM Conversion Factor records in the Setup module. Each record shall be named per rule `MAT-UOM-CNV-.#####`. Required fields: `category` (Category), `from_uom` (From), `to_uom` (To), `value` (Value). References: `category` → UOM Category; `from_uom` → UOM; `to_uom` → UOM. The system shall reject the record with `From UOM and To UOM cannot be same` when the rule fails. The system shall reject the record with `Conversion value must be > 0` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new UOM Conversion Factor, WHEN required fields (category, from_uom, to_uom) are missing, THEN the system blocks save with a validation error<br>- GIVEN a UOM Conversion Factor violating the rule, WHEN it is saved, THEN the system blocks with "From UOM and To UOM cannot be same"<br>- GIVEN a UOM Conversion Factor violating the rule, WHEN it is saved, THEN the system blocks with "Conversion value must be > 0" |
| System Impact | table `uom_conversion_factor` in service `setup`; controller `services/setup/controllers/uom_conversion_factor.js` |

### SU-28: Vehicle [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SU-28 |
| Requirement Name | Vehicle |
| Module | Setup / DocType Vehicle |
| Priority | P1 |
| Actor | Fleet Manager, Delivery Manager |
| Source | ERPNext Setup module — doctype spec `setup/doctypes/vehicle.json` + ported controller |
| Python Source | `erpnext\erpnext\setup\doctype\vehicle\vehicle.py` — 1 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Vehicle records in the Setup module. Each record shall be named per rule `field:license_plate`. Required fields: `license_plate` (License Plate), `make` (Make), `model` (Model), `last_odometer` (Odometer Value (Last)), `fuel_type` (Fuel Type), `uom` (Fuel UOM). References: `employee` → Employee; `uom` → UOM; `amended_from` → Vehicle; `company` → Company. Business logic hooks executed on the document pipeline: autoname. Data model: 28 spec fields — see Data Model §Setup. |
| Acceptance Criteria | - GIVEN a new Vehicle, WHEN required fields (license_plate, make, model) are missing, THEN the system blocks save with a validation error |
| System Impact | table `vehicle` in service `setup`; controller `services/setup/controllers/vehicle.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Driving License Category** (`driving_license_category`) — child rows
- **Email Digest Recipient** (`email_digest_recipient`) — child rows
- **Employee Education** (`employee_education`) — child rows
- **Employee External Work History** (`employee_external_work_history`) — child rows
- **Employee Group Table** (`employee_group_table`) — child rows
- **Employee Internal Work History** (`employee_internal_work_history`) — child rows
- **Holiday** (`holiday`) — child rows
- **Quotation Lost Reason Detail** (`quotation_lost_reason_detail`) — child rows
- **Target Detail** (`target_detail`) — child rows
- **Transaction Deletion Record Item** (`transaction_deletion_record_item`) — child rows
- **Transaction Deletion Record To Delete** (`transaction_deletion_record_to_delete`) — child rows
- **Website Item Group** (`website_item_group`) — Cross Listing of Item in multiple groups

## ERPNext Source Surface (fixtures — porting status)

**Module Onboarding** (1):

- Get to know ERPNext

**Sidebar** (1):

- Setup

**Workspace** (2):

- ERPNext Settings
- Home

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `setup/default_success_action.py` | 3 | — |
| `setup/demo.py` | 6 | clear_demo_data |
| `setup/install.py` | 24 | — |
| `setup/utils.py` | 12 | get_exchange_rate |
