# Module 1: Setup

**40 DocTypes** — 28 standalone, 12 child tables.

## Functional Requirements

Company and master data foundation: Companies (with default accounts), Customers/Suppliers/Item groups (nested-set trees), Territories, UOMs + conversions, currencies, holiday lists, branches, departments, brands, sales partners/persons, authorization rules, global defaults, and regional tax settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Authorization Control | single | `auto` | setup | ✓ |
| Authorization Rule | doc | `HR-ARU-.#####` | setup | ✓ |
| Branch | doc | `field:branch` | setup | ✓ |
| Brand | doc | `field:brand` | setup | ✓ |
| Company | doc | `field:company_name` | setup | ✓ |
| Currency Exchange | doc | `auto` | setup | ✓ |
| Customer Group | doc | `field:customer_group_name` | setup | ✓ |
| Department | doc | `auto` | setup | ✓ |
| Designation | doc | `field:designation_name` | setup | ✓ |
| Driver | doc | `naming_series:` | setup | ✓ |
| Driving License Category | child | `auto` | setup | — |
| Email Digest | doc | `Prompt` | setup | ✓ |
| Email Digest Recipient | child | `auto` | setup | — |
| Employee | doc | `naming_series:` | setup | ✓ |
| Employee Education | child | `auto` | setup | — |
| Employee External Work History | child | `auto` | setup | — |
| Employee Group | doc | `field:employee_group_name` | setup | ✓ |
| Employee Group Table | child | `auto` | setup | — |
| Employee Internal Work History | child | `auto` | setup | — |
| Global Defaults | single | `auto` | setup | ✓ |
| Holiday | child | `auto` | setup | — |
| Holiday List | doc | `field:holiday_list_name` | setup | ✓ |
| Incoterm | doc | `field:code` | setup | ✓ |
| Item Group | doc | `field:item_group_name` | setup | ✓ |
| Party Type | doc | `field:party_type` | setup | ✓ |
| Quotation Lost Reason | doc | `field:order_lost_reason` | setup | ✓ |
| Quotation Lost Reason Detail | child | `auto` | setup | — |
| Sales Partner | doc | `field:partner_name` | setup | ✓ |
| Sales Person | doc | `field:sales_person_name` | setup | ✓ |
| Supplier Group | doc | `field:supplier_group_name` | setup | ✓ |
| Target Detail | child | `auto` | setup | — |
| Terms and Conditions | doc | `field:title` | setup | ✓ |
| Territory | doc | `field:territory_name` | setup | ✓ |
| Transaction Deletion Record | submittable | `TDL.####` | setup | ✓ |
| Transaction Deletion Record Item | child | `auto` | setup | — |
| Transaction Deletion Record To Delete | child | `auto` | setup | — |
| UOM | doc | `field:uom_name` | setup | ✓ |
| UOM Conversion Factor | doc | `MAT-UOM-CNV-.#####` | setup | ✓ |
| Vehicle | doc | `field:license_plate` | setup | ✓ |
| Website Item Group | child | `auto` | setup | — |

---

### Authorization Control

*standalone · single — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|

- **Ported logic** (`services/setup/controllers/authorization_control.js`): hooks [validate]

### Authorization Rule

*standalone · naming:Expression (old style) — module Setup, service `setup`*
- **Naming:** `HR-ARU-.#####`
- Requires approval for transactions above a limit.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `transaction` | Transaction | Select |  Sales Order Purchase Order Quotation Delivery Note Sales Invoice Purchase Invoice Purchase Receipt | ✓ |  | ✓ |  |  |  |
| 2 | `based_on` | Based On | Select |  Grand Total Average Discount Customerwise Discount Itemwise Discount Item Group wise Discount Not Applicable | ✓ |  | ✓ |  |  |  |
| 3 | `customer_or_item` | Customer or Item | Select | Customer Item Item Group |  |  |  |  | ✓ |  |
| 4 | `master_name` | Customer / Item / Item Group | Dynamic Link | customer_or_item |  |  | ✓ |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 7 | `section_break_17` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `value` | Authorized Value | Float |  |  |  |  |  |  |  |
| 9 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `system_role` | Applicable To (Role) | Link | Role |  |  | ✓ |  |  |  |
| 11 | `to_emp` | Applicable To (Employee) | Link | Employee |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `system_user` | Applicable To (User) | Link | User |  |  |  |  |  |  |
| 14 | `to_designation` | Applicable To (Designation) | Link | Designation |  |  |  |  |  |  |
| 15 | `section_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `approving_role` | Approving Role (above authorized value) | Link | Role |  |  |  |  |  |  |
| 17 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `approving_user` | Approving User  (above authorized value) | Link | User |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/authorization_rule.js`): hooks [validate]

### Branch

*standalone — module Setup, service `setup`*
- **Naming:** `field:branch`
- A branch of your company.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `branch` | Branch | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/setup/controllers/branch.js`): hooks [autoname]

### Brand

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:brand`
- A brand your items are sold under.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `brand` | Brand Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `description` | Description | Text |  |  |  | ✓ |  |  |  |
| 3 | `defaults` | Defaults | Section Break |  |  |  |  |  |  |  |
| 4 | `brand_defaults` | Brand Defaults | Table | Item Default |  |  |  |  |  |  |
| 5 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/setup/controllers/brand.js`): hooks [autoname]

### Company

*standalone · tree · tracked · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:company_name`
- A legal entity with its own books, like your business or a subsidiary.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `details` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `company_name` | Company | Data |  | ✓ |  |  | ✓ |  |  |
| 3 | `abbr` | Abbr | Data |  | ✓ |  |  |  |  |  |
| 4 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `default_finance_book` | Default Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 6 | `cb0` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `domain` | Domain | Data |  |  |  |  |  |  |  |
| 8 | `parent_company` | Parent Company | Link | Company |  |  |  |  |  |  |
| 9 | `company_logo` | Company Logo | Attach Image |  |  |  |  |  | ✓ |  |
| 10 | `company_description` | Company Description | Text Editor |  |  |  |  |  |  |  |
| 11 | `sales_settings` | Buying & Selling Settings | Section Break |  |  |  |  |  |  |  |
| 12 | `sales_monthly_history` | Sales Monthly History | Small Text |  |  |  |  |  | ✓ |  |
| 13 | `transactions_annual_history` | Transactions Annual History | Code |  |  |  |  |  | ✓ |  |
| 14 | `monthly_sales_target` | Monthly Sales Target | Currency | default_currency |  |  |  |  |  |  |
| 15 | `column_break_goals` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `total_monthly_sales` | Total Monthly Sales | Currency | default_currency |  |  |  |  |  |  |
| 17 | `default_currency` | Default Currency | Link | Currency | ✓ |  | ✓ |  |  |  |
| 18 | `default_letter_head` | Default Letter Head (DocType) | Link | Letter Head |  |  |  |  |  |  |
| 19 | `default_holiday_list` | Default Holiday List | Link | Holiday List |  |  |  |  |  |  |
| 20 | `default_warehouse_for_sales_return` | Default Warehouse for Sales Return | Link | Warehouse |  |  |  |  |  |  |
| 21 | `country` | Country | Link | Country | ✓ |  | ✓ |  |  |  |
| 22 | `create_chart_of_accounts_based_on` | Create Chart Of Accounts Based On | Select |  Standard Template Existing Company |  |  |  |  |  |  |
| 23 | `chart_of_accounts` | Chart Of Accounts Template | Select |  |  |  |  |  |  |  |
| 24 | `existing_company` | Existing Company  | Link | Company |  |  |  |  |  |  |
| 25 | `tax_id` | Tax ID | Data |  |  |  |  |  |  |  |
| 26 | `date_of_establishment` | Date of Establishment | Date |  |  |  |  |  |  |  |
| 27 | `default_settings` | Default Accounts | Section Break |  |  |  |  |  |  |  |
| 28 | `default_bank_account` | Default Bank Account | Link | Account |  |  |  |  |  |  |
| 29 | `default_cash_account` | Default Cash Account | Link | Account |  |  |  |  |  |  |
| 30 | `default_receivable_account` | Default Receivable Account | Link | Account |  |  |  |  |  |  |
| 31 | `round_off_account` | Round Off Account | Link | Account |  |  |  |  |  |  |
| 32 | `round_off_cost_center` | Round Off Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 33 | `write_off_account` | Write Off Account | Link | Account |  |  |  |  |  |  |
| 34 | `bank_charges_account` | Bank Charges Account | Link | Account |  |  |  |  |  |  |
| 35 | `exchange_gain_loss_account` | Exchange Gain / Loss Account | Link | Account |  |  |  |  |  |  |
| 36 | `exchange_gain_account` | Exchange Gain Account | Link | Account |  |  |  |  |  |  |
| 37 | `exchange_loss_account` | Exchange Loss Account | Link | Account |  |  |  |  |  |  |
| 38 | `unrealized_exchange_gain_loss_account` | Unrealized Exchange Gain/Loss Account | Link | Account |  |  |  |  |  |  |
| 39 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `allow_account_creation_against_child_company` | Allow Account Creation Against Child Company | Check |  |  | 0 |  |  |  |  |
| 41 | `default_payable_account` | Default Payable Account | Link | Account |  |  |  |  |  |  |
| 42 | `default_expense_account` | Default Cost of Goods Sold Account | Link | Account |  |  |  |  |  |  |
| 43 | `default_income_account` | Default Income Account | Link | Account |  |  |  |  |  |  |
| 44 | `default_deferred_revenue_account` | Default Deferred Revenue Account | Link | Account |  |  |  |  |  |  |
| 45 | `default_deferred_expense_account` | Default Deferred Expense Account | Link | Account |  |  |  |  |  |  |
| 46 | `cost_center` | Default Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 47 | `credit_limit` | Credit Limit | Currency | default_currency |  |  |  |  |  |  |
| 48 | `payment_terms` | Default Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 49 | `auto_accounting_for_stock_settings` | Stock Settings | Section Break |  |  |  |  |  |  |  |
| 50 | `enable_perpetual_inventory` | Enable Perpetual Inventory | Check |  |  | 1 | ✓ |  |  |  |
| 51 | `default_inventory_account` | Default Inventory Account | Link | Account |  |  |  |  |  |  |
| 52 | `stock_adjustment_account` | Stock Adjustment Account | Link | Account |  |  |  |  |  |  |
| 53 | `default_purchase_price_variance_account` | Default Purchase Price Variance Account | Link | Account |  |  |  |  |  | Used for items valued at Standard Cost: the difference between the purchase price and the standard rate is booked here. |
| 54 | `default_manufacturing_variance_account` | Default Manufacturing Variance Account | Link | Account |  |  |  |  |  | For Standard Cost items: the Manufacture/Repack consumed cost vs standard rate difference is booked here. |
| 55 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 56 | `stock_received_but_not_billed` | Stock Received But Not Billed | Link | Account |  |  |  |  |  |  |
| 57 | `accumulated_depreciation_account` | Accumulated Depreciation Account | Link | Account |  |  |  |  |  |  |
| 58 | `depreciation_expense_account` | Depreciation Expense Account | Link | Account |  |  |  |  |  |  |
| 59 | `series_for_depreciation_entry` | Series for Asset Depreciation Entry (Journal Entry) | Data |  |  |  |  |  |  |  |
| 60 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `disposal_account` | Gain/Loss Account on Asset Disposal | Link | Account |  |  |  |  |  |  |
| 62 | `depreciation_cost_center` | Asset Depreciation Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 63 | `capital_work_in_progress_account` | Capital Work In Progress Account | Link | Account |  |  |  |  |  |  |
| 64 | `asset_received_but_not_billed` | Asset Received But Not Billed | Link | Account |  |  |  |  |  |  |
| 65 | `budget_detail` | Budget Detail | Section Break |  |  |  |  |  |  |  |
| 66 | `exception_budget_approver_role` | Exception Budget Approver Role | Link | Role |  |  |  |  |  |  |
| 67 | `company_info` | Address & Contact | Section Break |  |  |  |  |  |  |  |
| 68 | `date_of_incorporation` | Date of Incorporation | Date |  |  |  |  |  |  |  |
| 69 | `address_html` |  | HTML |  |  |  |  |  |  |  |
| 70 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `date_of_commencement` | Date of Commencement | Date |  |  |  |  |  |  |  |
| 72 | `phone_no` | Phone No | Data | Phone |  |  |  |  |  |  |
| 73 | `fax` | Fax | Data | Phone |  |  |  |  |  |  |
| 74 | `email` | Email | Data | Email |  |  |  |  |  |  |
| 75 | `website` | Website | Data |  |  |  |  |  |  |  |
| 76 | `registration_info` |  | Section Break |  |  |  |  |  |  |  |
| 77 | `registration_details` | Registration Details | Code |  |  |  |  |  |  | Company registration numbers for your reference. Tax numbers etc. |
| 78 | `lft` | Lft | Int |  |  |  |  |  | ✓ |  |
| 79 | `rgt` | Rgt | Int |  |  |  |  |  | ✓ |  |
| 80 | `old_parent` | old_parent | Data |  |  |  |  |  | ✓ |  |
| 81 | `default_selling_terms` | Default Selling Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 82 | `default_buying_terms` | Default Buying Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 83 | `default_in_transit_warehouse` | Default In-Transit Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 84 | `warehouse_defaults_section` | Warehouse Defaults | Section Break |  |  |  |  |  |  |  |
| 85 | `default_warehouse` | Default Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 86 | `sample_retention_warehouse` | Sample Retention Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 87 | `column_break_ware` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `unrealized_profit_loss_account` | Unrealized Profit / Loss Account | Link | Account |  |  |  |  |  |  |
| 89 | `default_discount_account` | Default Payment Discount Account | Link | Account |  |  |  |  |  |  |
| 90 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 91 | `fixed_asset_defaults` | Fixed Asset Defaults | Section Break |  |  |  |  |  |  |  |
| 92 | `section_break_28` | Chart of Accounts | Section Break |  |  |  |  |  |  |  |
| 93 | `enable_provisional_accounting_for_non_stock_items` | Enable Provisional Accounting For Non Stock Items | Check |  |  | 0 |  |  |  |  |
| 94 | `default_provisional_account` | Default Provisional Account | Link | Account |  |  |  |  |  |  |
| 95 | `advance_payments_section` | Advance Payments | Section Break |  |  |  |  |  |  |  |
| 96 | `default_advance_received_account` | Default Advance Received Account | Link | Account |  |  |  |  |  | Only 'Payment Entries' made against this advance account are supported. |
| 97 | `default_advance_paid_account` | Default Advance Paid Account | Link | Account |  |  |  |  |  | Only 'Payment Entries' made against this advance account are supported. |
| 98 | `column_break_fwcf` |  | Column Break |  |  |  |  |  |  |  |
| 99 | `book_advance_payments_in_separate_party_account` | Book Advance Payments in Separate Party Account | Check |  |  | 0 |  |  |  | Enabling this option will allow you to record - <br><br> 1. Advances Received in a <b>Liability Account</b> instead of the <b>Asset Account</b><br><br>2. Advances Paid in an <b>Asset Account</b> instead of the <b> Liability Account</b> |
| 100 | `exchange_rate_revaluation_settings_section` | Exchange Rate Revaluation Settings | Section Break |  |  |  |  |  |  |  |
| 101 | `auto_exchange_rate_revaluation` | Auto Create Exchange Rate Revaluation | Check |  |  | 0 |  |  |  |  |
| 102 | `auto_err_frequency` | Frequency | Select | Daily Weekly Monthly |  |  |  |  |  |  |
| 103 | `submit_err_jv` | Submit ERR Journals? | Check |  |  | 0 |  |  |  | Upon enabling this, the JV will be submitted for a different exchange rate. |
| 104 | `accounts_tab` | Accounts | Tab Break |  |  |  |  |  |  |  |
| 105 | `buying_and_selling_tab` | Buying and Selling | Tab Break |  |  |  |  |  |  |  |
| 106 | `stock_tab` | Stock and Manufacturing | Tab Break |  |  |  |  |  |  |  |
| 107 | `dashboard_tab` | Dashboard | Tab Break |  |  |  |  |  |  |  |
| 108 | `reconcile_on_advance_payment_date` | Reconcile on Advance Payment Date | Check |  |  | 0 |  |  | ✓ | If <b>Enabled</b> - Reconciliation happens on the <b>Advance Payment posting date</b><br> If <b>Disabled</b> - Reconciliation happens on oldest of 2 Dates: <b>Invoice Date</b> or the <b>Advance Payment posting date</b><br>  |
| 109 | `manufacturing_section` | Manufacturing | Section Break |  |  |  |  |  |  |  |
| 110 | `default_operating_cost_account` | Default Operating Cost Account | Link | Account |  |  |  |  |  |  |
| 111 | `round_off_for_opening` | Round Off for Opening | Link | Account |  |  |  |  |  |  |
| 112 | `exchange_gain__loss_section` | Exchange Gain / Loss | Section Break |  |  |  |  |  |  |  |
| 113 | `round_off_section` | Round Off | Section Break |  |  |  |  |  |  |  |
| 114 | `deferred_accounting_section` | Deferred Accounting | Section Break |  |  |  |  |  |  |  |
| 115 | `column_break_sttp` |  | Column Break |  |  |  |  |  |  |  |
| 116 | `column_break_jqfo` |  | Column Break |  |  |  |  |  |  |  |
| 117 | `column_break_dcdl` |  | Column Break |  |  |  |  |  |  |  |
| 118 | `reconciliation_takes_effect_on` | Reconciliation Takes Effect On | Select | Advance Payment Date Oldest Of Invoice Or Advance Reconciliation Date |  | Oldest Of Invoice Or Advance |  |  |  |  |
| 119 | `reporting_currency` | Reporting Currency | Link | Currency |  |  |  |  |  |  |
| 120 | `purchase_expense_section` | Purchase Expense | Section Break |  |  |  |  |  |  |  |
| 121 | `column_break_ereg` |  | Column Break |  |  |  |  |  |  |  |
| 122 | `purchase_expense_account` | Purchase Expense Account | Link | Account |  |  |  |  |  |  |
| 123 | `purchase_expense_contra_account` | Purchase Expense Contra Account | Link | Account |  |  |  |  |  |  |
| 124 | `service_expense_account` | Service Expense Account | Link | Account |  |  |  |  |  | For service item |
| 125 | `expenses_added_to_stock_account` | Expenses Added To Stock Account | Link | Account |  |  |  |  |  |  |
| 126 | `expenses_added_to_stock_contra_account` | Expenses Added To Stock Contra Account | Link | Account |  |  |  |  |  |  |
| 127 | `enable_item_wise_inventory_account` | Enable Item-wise Inventory Account | Check |  |  | 0 |  |  |  | If enabled, the system will use the inventory account set in the Item Master or Item Group or Brand. Otherwise, it will use the inventory account set in the Warehouse. |
| 128 | `valuation_method` | Default Stock Valuation Method | Select | FIFO Moving Average LIFO | ✓ | FIFO |  |  |  |  |
| 129 | `default_wip_warehouse` |  Default Work In Progress Warehouse  | Link | Warehouse |  |  |  |  |  |  |
| 130 | `default_fg_warehouse` | Default Finished Goods Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 131 | `default_scrap_warehouse` | Default Scrap Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 132 | `default_sales_contact` | Default Sales Contact | Link | Contact |  |  |  |  |  |  |
| 133 | `accounts_frozen_till_date` | Accounts Frozen Till Date | Date |  |  |  |  |  |  | Accounting entries are frozen up to this date. Only users with the specified role can create or modify entries before this date. |
| 134 | `accounts_closing_tab` | Accounts Closing | Tab Break |  |  |  |  |  |  |  |
| 135 | `column_break_tawz` |  | Column Break |  |  |  |  |  |  |  |
| 136 | `role_allowed_for_frozen_entries` | Roles Allowed to Set and Edit Frozen Account Entries | Link | Role |  |  |  |  |  |  |
| 137 | `accounts_closing_section` |  | Section Break |  |  |  |  |  |  |  |
| 138 | `default_letter_head_report` | Default Letter Head (Report) | Link | Letter Head |  |  |  |  |  |  |
| 139 | `section_break_soma` |  | Section Break |  |  |  |  |  |  |  |
| 140 | `column_break_zqmp` |  | Column Break |  |  |  |  |  |  |  |
| 141 | `disable_sdbnb_in_sr` | Disable Stock Delivered But Not Billed in Sales Return | Check |  |  | 0 |  |  |  |  |
| 142 | `stock_delivered_but_not_billed` | Stock Delivered But Not Billed | Link | Account |  |  |  |  |  |  |
| 143 | `enable_stock_delivered_but_not_billed` | Enable Stock Delivered But Not Billed | Check |  |  | 0 |  |  |  | If enabled, the value of goods delivered before invoicing will be recorded in the Stock Delivered But Not Billed account. |
| 144 | `stock_expense_section` | Stock Expense | Section Break |  |  |  |  |  |  |  |
| 145 | `column_break_gthb` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/company.js`): hooks [validate, onUpdate]

### Currency Exchange

*standalone — module Setup, service `setup`*
- The rate to convert one currency into another.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `date` | Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `from_currency` | From Currency | Link | Currency | ✓ |  | ✓ |  |  |  |
| 3 | `to_currency` | To Currency | Link | Currency | ✓ |  | ✓ |  |  |  |
| 4 | `exchange_rate` | Exchange Rate | Float |  | ✓ |  | ✓ |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `for_buying` | For Buying | Check |  |  | 1 |  |  |  |  |
| 7 | `for_selling` | For Selling | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/setup/controllers/currency_exchange.js`): hooks [validate]

### Customer Group

*standalone · tree · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:customer_group_name`
- Groups customers, for pricing and reporting.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Customer | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Item Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_group_name` | Customer Group Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `parent_customer_group` | Parent Customer Group | Link | Customer Group |  |  | ✓ |  |  |  |
| 3 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  | Only leaf nodes are allowed in transaction |
| 4 | `cb0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `default_price_list` | Default Price List | Link | Price List |  |  |  |  |  |  |
| 6 | `payment_terms` | Default Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 7 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 8 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 9 | `old_parent` | old_parent | Link | Customer Group |  |  |  |  | ✓ |  |
| 10 | `default_receivable_account` | Default Accounts | Section Break |  |  |  |  |  |  |  |
| 11 | `accounts` | Accounts | Table | Party Account |  |  |  |  |  | Mention if non-standard receivable account applicable |
| 12 | `credit_limit_section` | Credit Limits | Section Break |  |  |  |  |  |  |  |
| 13 | `credit_limits` | Credit & Overdue Limits | Table | Customer Credit Limit |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/customer_group.js`): hooks [validate]

### Department

*standalone · tree — module Setup, service `setup`*
- A department of your company.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Academics User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `department_name` | Department | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `parent_department` | Parent Department | Link | Department |  |  | ✓ |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 4 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 6 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 7 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 8 | `old_parent` | Old Parent | Data |  |  |  |  |  | ✓ |  |
| 9 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/department.js`): hooks [autoname, validate]

### Designation

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:designation_name`
- A job title, like manager or accountant.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `designation_name` | Designation | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/designation.js`): hooks [autoname]

### Driver

*standalone · tracked · naming:By "Naming Series" field — module Setup, service `setup`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fleet Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| Delivery Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Fulfillment User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | HR-DRI-.YYYY.- |  |  |  |  |  |  |
| 2 | `full_name` | Full Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `status` | Status | Select | Active Suspended Left | ✓ |  | ✓ |  |  |  |
| 4 | `transporter` | Transporter | Link | Supplier |  |  |  |  |  | Applicable for external driver |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `employee` | Employee | Link | Employee |  |  | ✓ |  |  |  |
| 7 | `cell_number` | Cellphone Number | Data |  |  |  |  |  |  |  |
| 8 | `license_details` | License Details | Section Break |  |  |  |  |  |  |  |
| 9 | `license_number` | License Number | Data |  |  |  |  |  |  |  |
| 10 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `issuing_date` | Issuing Date | Date |  |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `expiry_date` | Expiry Date | Date |  |  |  |  |  |  |  |
| 14 | `driving_license_categories` | Driving License Categories | Section Break |  |  |  |  |  |  |  |
| 15 | `driving_license_category` | Driving License Category | Table | Driving License Category |  |  |  |  |  |  |
| 16 | `address` | Address | Link | Address |  |  |  |  |  |  |
| 17 | `user` | User | Link | User |  |  | ✓ |  |  |  |

- **Ported logic** (`services/setup/controllers/driver.js`): hooks [autoname, validate]

### Email Digest

*standalone — module Setup, service `setup`*
- **Naming:** `Prompt`
- A regular email summing up how the business is doing.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `settings` | Email Digest Settings | Section Break |  |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `enabled` | Enabled | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `company` | For Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 5 | `frequency` | How frequently? | Select | Daily Weekly Monthly | ✓ |  | ✓ |  |  |  |
| 6 | `next_send` | Next email will be sent on: | Data |  |  |  |  |  |  |  |
| 7 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `accounts` | Accounts | Section Break |  |  |  |  |  |  |  |
| 9 | `accounts_module` | Profit & Loss | Column Break |  |  |  |  |  | ✓ |  |
| 10 | `income` | New Income | Check |  |  | 0 |  |  |  |  |
| 11 | `expenses_booked` | New Expenses | Check |  |  | 0 |  |  |  |  |
| 12 | `income_year_to_date` | Annual Income | Check |  |  | 0 |  |  |  |  |
| 13 | `expense_year_to_date` | Annual Expenses | Check |  |  | 0 |  |  |  |  |
| 14 | `column_break_16` | Balance Sheet | Column Break |  |  |  |  |  |  |  |
| 15 | `bank_balance` | Bank Balance | Check |  |  | 0 |  |  |  |  |
| 16 | `credit_balance` | Bank Credit Balance | Check |  |  | 0 |  |  |  |  |
| 17 | `invoiced_amount` | Receivables | Check |  |  | 0 |  |  |  |  |
| 18 | `payables` | Payables | Check |  |  | 0 |  |  |  |  |
| 19 | `work_in_progress` | Work in Progress | Column Break |  |  |  |  |  |  |  |
| 20 | `sales_orders_to_bill` | Sales Orders to Bill | Check |  |  | 0 |  |  |  |  |
| 21 | `purchase_orders_to_bill` | Purchase Orders to Bill | Check |  |  | 0 |  |  |  |  |
| 22 | `operation` | Operations | Section Break |  |  |  |  |  |  |  |
| 23 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `sales_order` | New Sales Orders | Check |  |  | 0 |  |  |  |  |
| 25 | `purchase_order` | New Purchase Orders | Check |  |  | 0 |  |  |  |  |
| 26 | `sales_orders_to_deliver` | Sales Orders to Deliver | Check |  |  | 0 |  |  |  |  |
| 27 | `purchase_orders_to_receive` | Purchase Orders to Receive | Check |  |  | 0 |  |  |  |  |
| 28 | `sales_invoice` | New Sales Invoice | Check |  |  | 0 |  |  |  |  |
| 29 | `purchase_invoice` | New Purchase Invoice | Check |  |  | 0 |  |  |  |  |
| 30 | `column_break_operation` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `new_quotations` | New Quotations | Check |  |  | 0 |  |  |  |  |
| 32 | `pending_quotations` | Open Quotations | Check |  |  | 0 |  |  |  |  |
| 33 | `issue` | Open Issues | Check |  |  | 0 |  |  |  |  |
| 34 | `project` | Open Projects | Check |  |  | 0 |  |  |  |  |
| 35 | `purchase_orders_items_overdue` | Purchase Orders Items Overdue | Check |  |  | 0 |  |  |  |  |
| 36 | `other` | Other | Section Break |  |  |  |  |  |  |  |
| 37 | `tools` | Tools | Column Break |  |  |  |  |  |  |  |
| 38 | `calendar_events` | Upcoming Calendar Events | Check |  |  | 0 |  |  |  |  |
| 39 | `todo_list` | Open To Do | Check |  |  | 0 |  |  |  |  |
| 40 | `notifications` | Open Notifications | Check |  |  | 0 |  |  |  |  |
| 41 | `column_break_32` |    | Column Break |  |  |  |  |  |  |  |
| 42 | `add_quote` | Add Quote | Check |  |  | 0 |  |  |  |  |
| 43 | `recipients` | Recipients | Table MultiSelect | Email Digest Recipient | ✓ |  |  |  |  | Financial digests are sent only to enabled System Users with read access to the company and all records behind the enabled financial sections. |

- **Ported logic** (`services/setup/controllers/email_digest.js`): hooks [validate]; whitelisted methods: sendnow

### Employee

*standalone · tree · tracked · naming:By "Naming Series" field — module Setup, service `setup`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fleet Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `basic_information` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `employee` | Employee | Data |  |  |  |  |  | ✓ |  |
| 3 | `naming_series` | Series | Select | HR-EMP- |  |  |  |  |  |  |
| 4 | `salutation` | Salutation | Link | Salutation |  |  |  |  |  |  |
| 5 | `first_name` | First Name | Data |  | ✓ |  |  |  |  |  |
| 6 | `middle_name` | Middle Name | Data |  |  |  |  |  |  |  |
| 7 | `last_name` | Last Name | Data |  |  |  |  |  |  |  |
| 8 | `employee_name` | Full Name | Data |  |  |  | ✓ |  |  |  |
| 9 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 10 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 12 | `status` | Status | Select | Active Inactive Suspended Left | ✓ | Active |  |  |  |  |
| 13 | `employee_number` | Employee Number | Data |  |  |  |  |  |  |  |
| 14 | `gender` | Gender | Link | Gender | ✓ |  |  |  |  |  |
| 15 | `date_of_birth` | Date of Birth | Date |  | ✓ |  |  |  |  |  |
| 16 | `date_of_joining` | Date of Joining | Date |  | ✓ |  |  |  |  |  |
| 17 | `emergency_contact_details` | Emergency Contact | Section Break |  |  |  |  |  |  |  |
| 18 | `emergency_phone_number` | Emergency Phone | Data | Phone |  |  |  |  |  |  |
| 19 | `person_to_be_contacted` | Emergency Contact Name | Data |  |  |  |  |  |  |  |
| 20 | `relation` | Relation | Data |  |  |  |  |  |  |  |
| 21 | `erpnext_user` | User Details | Section Break |  |  |  |  |  |  |  |
| 22 | `user_id` | User ID | Link | User |  |  |  |  |  | System User (login) ID. If set, it will become default for all HR forms. |
| 23 | `create_user_permission` | Create User Permission | Check |  |  | 1 |  |  |  | This will restrict user access to other employee records |
| 24 | `create_user_automatically` | Create User Automatically | Check |  |  | 0 |  |  |  | Creates a User account for this employee using the Preferred, Company, or Personal email. |
| 25 | `employment_details` | Joining | Tab Break |  |  |  |  |  |  |  |
| 26 | `scheduled_confirmation_date` | Offer Date | Date |  |  |  |  |  |  |  |
| 27 | `final_confirmation_date` | Confirmation Date | Date |  |  |  |  |  |  |  |
| 28 | `col_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `contract_end_date` | Contract End Date | Date |  |  |  |  |  |  |  |
| 30 | `notice_number_of_days` | Notice (days) | Int |  |  |  |  |  |  |  |
| 31 | `date_of_retirement` | Date Of Retirement | Date |  |  |  |  |  |  |  |
| 32 | `department` | Department | Link | Department |  |  | ✓ |  |  |  |
| 33 | `designation` | Designation | Link | Designation |  |  | ✓ |  |  |  |
| 34 | `reports_to` | Reports to | Link | Employee |  |  |  |  |  |  |
| 35 | `branch` | Branch | Link | Branch |  |  | ✓ |  |  |  |
| 36 | `holiday_list` | Holiday List | Link | Holiday List |  |  |  |  |  | Applicable Holiday List |
| 37 | `salary_information` | Salary | Tab Break |  |  |  |  |  |  |  |
| 38 | `salary_mode` | Salary Mode | Select |  Bank Cash Cheque |  |  |  |  |  |  |
| 39 | `bank_name` | Bank Name | Data |  |  |  |  |  |  |  |
| 40 | `bank_ac_no` | Bank A/C No. | Data |  |  |  |  |  |  |  |
| 41 | `contact_details` | Address & Contacts | Tab Break |  |  |  |  |  |  |  |
| 42 | `cell_number` | Mobile | Data | Phone |  |  |  |  |  |  |
| 43 | `prefered_contact_email` | Preferred Contact Email | Select |  Company Email Personal Email User Email |  |  |  |  |  |  |
| 44 | `prefered_email` | Preferred Email | Data | Email |  |  |  |  |  |  |
| 45 | `company_email` | Company Email | Data | Email |  |  |  |  |  | Provide Email Address registered in company |
| 46 | `personal_email` | Personal Email | Data | Email |  |  |  |  |  |  |
| 47 | `unsubscribed` | Unsubscribed | Check |  |  | 0 |  |  |  |  |
| 48 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `permanent_accommodation_type` | Permanent Address Is | Select |  Rented Owned |  |  |  |  |  |  |
| 50 | `permanent_address` | Permanent Address | Small Text |  |  |  |  |  |  |  |
| 51 | `current_accommodation_type` | Current Address Is | Select |  Rented Owned |  |  |  |  |  |  |
| 52 | `current_address` | Current Address | Small Text |  |  |  |  |  |  |  |
| 53 | `bio` | Bio / Cover Letter | Text Editor |  |  |  |  |  |  | Short biography for website and other publications. |
| 54 | `personal_details` | Personal Details | Tab Break |  |  |  |  |  |  |  |
| 55 | `passport_number` | Passport Number | Data |  |  |  |  |  |  |  |
| 56 | `date_of_issue` | Date of Issue | Date |  |  |  |  |  |  |  |
| 57 | `valid_upto` | Valid Up To | Date |  |  |  |  |  |  |  |
| 58 | `place_of_issue` | Place of Issue | Data |  |  |  |  |  |  |  |
| 59 | `column_break6` |  | Column Break |  |  |  |  |  |  |  |
| 60 | `marital_status` | Marital Status | Select |  Single Married Divorced Widowed |  |  |  |  |  |  |
| 61 | `blood_group` | Blood Group | Select |  A+ A- B+ B- AB+ AB- O+ O- |  |  |  |  |  |  |
| 62 | `family_background` | Family Background | Small Text |  |  |  |  |  |  | Here you can maintain family details like name and occupation of parent, spouse and children |
| 63 | `health_details` | Health Details | Small Text |  |  |  |  |  |  | Here you can maintain height, weight, allergies, medical concerns etc |
| 64 | `educational_qualification` | Educational Qualification | Section Break |  |  |  |  |  |  |  |
| 65 | `education` | Education | Table | Employee Education |  |  |  |  |  |  |
| 66 | `previous_work_experience` | Previous Work Experience | Section Break | Simple |  |  |  |  |  |  |
| 67 | `external_work_history` | External Work History | Table | Employee External Work History |  |  |  |  |  |  |
| 68 | `history_in_company` | History In Company | Section Break | Simple |  |  |  |  |  |  |
| 69 | `internal_work_history` | Internal Work History | Table | Employee Internal Work History |  |  |  |  |  |  |
| 70 | `exit` | Exit | Tab Break |  |  |  |  |  |  |  |
| 71 | `resignation_letter_date` | Resignation Letter Date | Date |  |  |  |  |  |  |  |
| 72 | `relieving_date` | Relieving Date | Date |  |  |  |  |  |  |  |
| 73 | `reason_for_leaving` | Reason for Leaving | Small Text |  |  |  |  |  |  |  |
| 74 | `leave_encashed` | Leave Encashed? | Select |  Yes No |  |  |  |  |  |  |
| 75 | `encashment_date` | Encashment Date | Date |  |  |  |  |  |  |  |
| 76 | `exit_interview_details` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `held_on` | Exit Interview Held On | Date |  |  |  |  |  |  |  |
| 78 | `new_workplace` | New Workplace | Data |  |  |  |  |  |  |  |
| 79 | `feedback` | Feedback | Small Text |  |  |  |  |  |  |  |
| 80 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 81 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 82 | `old_parent` | Old Parent | Data |  |  |  |  |  | ✓ |  |
| 83 | `attendance_device_id` | Attendance Device ID (Biometric/RF tag ID) | Data |  |  |  |  | ✓ |  |  |
| 84 | `attendance_and_leave_details` | Attendance & Leaves | Tab Break |  |  |  |  |  |  |  |
| 85 | `column_break_44` |  | Column Break |  |  |  |  |  |  |  |
| 86 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `salary_currency` | Salary Currency | Link | Currency |  |  |  |  |  |  |
| 88 | `ctc` | Cost to Company (CTC) | Currency | salary_currency |  |  |  |  |  |  |
| 89 | `basic_details_tab` | Overview | Tab Break |  |  |  |  |  |  |  |
| 90 | `company_details_section` | Company Details | Section Break |  |  |  |  |  |  |  |
| 91 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 92 | `address_section` | Address | Section Break |  |  |  |  |  |  |  |
| 93 | `column_break_46` |  | Column Break |  |  |  |  |  |  |  |
| 94 | `profile_tab` | Profile | Tab Break |  |  |  |  |  |  |  |
| 95 | `passport_details_section` | Passport Details | Section Break |  |  |  |  |  |  |  |
| 96 | `column_break_73` |  | Column Break |  |  |  |  |  |  |  |
| 97 | `bank_details_section` | Bank Details | Section Break |  |  |  |  |  |  |  |
| 98 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 99 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 100 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 101 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 102 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 103 | `column_break_55` |  | Column Break |  |  |  |  |  |  |  |
| 104 | `column_break_99` |  | Column Break |  |  |  |  |  |  |  |
| 105 | `feedback_section` | Feedback | Section Break |  |  |  |  |  |  |  |
| 106 | `column_break_104` |  | Column Break |  |  |  |  |  |  |  |
| 107 | `column_break_heye` |  | Column Break |  |  |  |  |  |  |  |
| 108 | `iban` | IBAN | Data | IBAN |  |  |  |  |  |  |
| 109 | `column_break_xwnm` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/employee.js`): hooks [validate]

### Employee Group

*standalone · tracked — module Setup, service `setup`*
- **Naming:** `field:employee_group_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR User | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee_group_name` | Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `section_break_00` | Employee | Section Break |  |  |  |  |  |  |  |
| 3 | `employee_list` | Employee | Table | Employee Group Table |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/employee_group.js`): hooks [autoname]

### Global Defaults

*standalone · single — module Setup, service `setup`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `default_company` | Default Company | Link | Company |  |  |  |  |  |  |
| 2 | `country` | Default Country | Link | Country |  |  |  |  |  |  |
| 3 | `default_distance_unit` | Default Distance Unit | Link | UOM |  |  |  |  |  |  |
| 4 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `default_currency` | Default Currency | Link | Currency | ✓ | INR | ✓ |  |  |  |
| 6 | `hide_currency_symbol` | Hide Currency Symbol | Check |  |  | 0 | ✓ |  |  | Do not show any symbol like $ etc next to currencies. |
| 7 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 | ✓ |  |  | If disable, 'Rounded Total' field will not be visible in any transaction |
| 8 | `disable_in_words` | Disable In Words | Check |  |  | 0 | ✓ |  |  | If disable, 'In Words' field will not be visible in any transaction |
| 9 | `demo_company` | Demo Company | Link | Company |  |  |  |  | ✓ |  |
| 10 | `use_posting_datetime_for_naming_documents` | Use Posting Date for Naming Documents | Check |  |  | 1 |  |  |  | When checked, the system will use the posting date of the document for naming instead of the creation date. |
| 11 | `enable_item_search_index` | Enable Item Search Index | Check |  |  | 0 |  |  |  | Speeds up Item search on large catalogues. Requires a single app server: the index is a file on that server's disk, and several servers would each answer from a different copy. Building it takes about 20 minutes for 3 million items, and runs in the background. |
| 12 | `defaults_section` | Defaults | Section Break |  |  |  |  |  |  |  |
| 13 | `general_settings_section` | General Settings | Section Break |  |  |  |  |  |  |  |
| 14 | `column_break_hnew` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/global_defaults.js`): hooks [validate]

### Holiday List

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:holiday_list_name`
- The holidays and weekly offs of a company or employee.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `holiday_list_name` | Holiday List Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `from_date` | From Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `to_date` | To Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `total_holidays` | Total Holidays | Float |  |  |  | ✓ |  |  |  |
| 6 | `add_weekly_holidays` | Add Weekly Holidays | Section Break |  |  |  |  |  |  |  |
| 7 | `weekly_off` | Weekly Off | Select |  Sunday Monday Tuesday Wednesday Thursday Friday Saturday |  |  |  |  |  |  |
| 8 | `get_weekly_off_dates` | Add to Holidays | Button | get_weekly_off_dates |  |  |  |  |  |  |
| 9 | `holidays_section` | Holidays | Section Break |  |  |  |  |  |  |  |
| 10 | `holidays` | Holidays | Table | Holiday |  |  |  |  |  |  |
| 11 | `clear_table` | Clear Table | Button | clear_table |  |  |  |  |  |  |
| 12 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `color` | Color | Color |  |  |  |  |  |  |  |
| 14 | `country` | Country | Autocomplete |  |  |  |  |  |  |  |
| 15 | `subdivision` | Subdivision | Autocomplete |  |  |  |  |  |  |  |
| 16 | `add_local_holidays` | Add Local Holidays | Section Break |  |  |  |  |  |  |  |
| 17 | `get_local_holidays` | Add to Holidays | Button | get_local_holidays |  |  |  |  |  |  |
| 18 | `column_break_euok` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `is_half_day` | Is Half Day | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/setup/controllers/holiday_list.js`): hooks [validate]

### Incoterm

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:code`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `code` | Code | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `description` | Description | Long Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/incoterm.js`): hooks [autoname, validate]

### Item Group

*standalone · tree · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:item_group_name`
- Groups items, for pricing, defaults and reporting.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `gs` | General Settings | Section Break |  |  |  |  |  |  |  |
| 2 | `item_group_name` | Item Group Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 3 | `parent_item_group` | Parent Item Group | Link | Item Group |  |  | ✓ |  |  |  |
| 4 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  | Only leaf nodes are allowed in transaction |
| 5 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 6 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `defaults` | Defaults | Section Break |  |  |  |  |  |  |  |
| 8 | `item_group_defaults` | Item Group Defaults | Table | Item Default |  |  |  |  |  |  |
| 9 | `sec_break_taxes` | Item Tax | Section Break |  |  |  |  |  |  |  |
| 10 | `taxes` | Taxes | Table | Item Tax |  |  |  |  |  |  |
| 11 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 12 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 13 | `old_parent` | old_parent | Link | Item Group |  |  |  |  | ✓ |  |

- **Ported logic** (`services/setup/controllers/item_group.js`): hooks [validate]

### Party Type

*standalone · tracked — module Setup, service `setup`*
- **Naming:** `field:party_type`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `party_type` | Party Type | Link | DocType | ✓ |  | ✓ | ✓ |  |  |
| 2 | `account_type` | Account Type | Select | Payable Receivable | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/setup/controllers/party_type.js`): hooks [validate]

### Quotation Lost Reason

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:order_lost_reason`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `order_lost_reason` | Quotation Lost Reason | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/setup/controllers/quotation_lost_reason.js`): hooks [autoname]

### Sales Partner

*standalone — module Setup, service `setup`*
- **Naming:** `field:partner_name`
- A distributor, dealer or reseller who sells for you on commission.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `partner_name` | Sales Partner Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `partner_type` | Partner Type | Link | Sales Partner Type |  |  | ✓ |  |  |  |
| 3 | `territory` | Territory | Link | Territory | ✓ |  | ✓ |  |  |  |
| 4 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `commission_rate` | Commission Rate | Float |  | ✓ |  |  |  |  |  |
| 6 | `address_contacts` | Address & Contacts | Section Break |  |  |  |  |  |  |  |
| 7 | `address_desc` | Address Desc | HTML |  |  |  |  |  |  |  |
| 8 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 9 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `contact_desc` | Contact Desc | HTML |  |  |  |  |  |  |  |
| 11 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 12 | `partner_target_details_section_break` | Sales Partner Target | Section Break |  |  |  |  |  |  |  |
| 13 | `targets` | Targets | Table | Target Detail |  |  |  |  |  |  |
| 14 | `website` | Website | Section Break |  |  |  |  |  |  |  |
| 15 | `show_in_website` | Show In Website | Check |  |  | 0 |  |  |  |  |
| 16 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `referral_code` | Referral Code | Data |  |  |  |  | ✓ |  | To Track inbound purchase |
| 18 | `section_break_17` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `route` | Route | Data |  |  |  |  | ✓ |  |  |
| 20 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `logo` | Logo | Attach |  |  |  |  |  |  |  |
| 22 | `partner_website` | Partner website | Data |  |  |  |  |  |  |  |
| 23 | `section_break_22` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `introduction` | Introduction | Text |  |  |  |  |  |  |  |
| 25 | `description` | Description | Text Editor |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/sales_partner.js`): hooks [validate]

### Sales Person

*standalone · tree · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:sales_person_name`
- Someone who sells for you, with targets and commission.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `name_and_employee_id` | Name and Employee ID | Section Break | icon-user |  |  |  |  |  |  |
| 2 | `sales_person_name` | Sales Person Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 3 | `parent_sales_person` | Parent Sales Person | Link | Sales Person |  |  | ✓ |  |  | Select company name first. |
| 4 | `commission_rate` | Commission Rate | Percent |  |  |  |  |  |  |  |
| 5 | `is_group` | Is Group | Check |  | ✓ | 0 | ✓ |  |  |  |
| 6 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 7 | `cb0` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `employee` | Employee | Link | Employee |  |  |  |  |  |  |
| 9 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 10 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 11 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 12 | `old_parent` | old_parent | Data |  |  |  |  |  | ✓ |  |
| 13 | `target_details_section_break` | Sales Person Targets | Section Break | icon-bullseye |  |  |  |  |  | Set targets Item Group-wise for this Sales Person. |
| 14 | `targets` | Targets | Table | Target Detail |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/sales_person.js`): hooks [validate]

### Supplier Group

*standalone · tree · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:supplier_group_name`
- Groups suppliers, for terms and reporting.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier_group_name` | Supplier Group Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `parent_supplier_group` | Parent Supplier Group | Link | Supplier Group |  |  | ✓ |  |  |  |
| 3 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  | Only leaf nodes are allowed in transaction |
| 4 | `section_credit_limit` | Credit Limit | Section Break |  |  |  |  |  |  |  |
| 5 | `payment_terms` | Default Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 6 | `default_payable_account` | Default Payable Account | Section Break |  |  |  |  |  |  |  |
| 7 | `accounts` | Accounts | Table | Party Account |  |  |  |  |  | Mention if non-standard receivable account applicable |
| 8 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 9 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 10 | `old_parent` | Old Parent | Link | Supplier Group |  |  |  |  | ✓ |  |

- **Ported logic** (`services/setup/controllers/supplier_group.js`): hooks [validate]

### Terms and Conditions

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:title`
- Standard terms to add to quotes, orders and invoices.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 3 | `terms` | Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 4 | `terms_and_conditions_help` | Terms and Conditions Help | HTML | <h4>Standard Terms and Conditions Example</h4>  <pre>Delivery Terms for Order number {{ name }}  -Order Date : {{ transaction_date }}  -Expected Delivery Date : {{ delivery_date }} </pre>  <h4>How to get fieldnames</h4>  <p>The fieldnames you can use in your email template are the fields in the document from which you are sending the email. You can find out the fields of any documents via Setup &gt; Customize Form View and selecting the document type (e.g. Sales Invoice)</p>  <h4>Templating</h4>  <p>Templates are compiled using the Jinja Templating Language. To learn more about Jinja, <a class="strong" href="http://jinja.pocoo.org/docs/dev/templates/">read this documentation.</a></p> |  |  |  |  |  |  |
| 5 | `applicable_modules_section` | Applicable Modules | Section Break |  |  |  |  |  |  |  |
| 6 | `selling` | Selling | Check |  |  | 1 | ✓ |  |  |  |
| 7 | `buying` | Buying | Check |  |  | 1 | ✓ |  |  |  |
| 8 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `column_break_ofhb` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `copy_attachments_to_transaction` | Copy Attachments to Transaction | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/setup/controllers/terms_and_conditions.js`): hooks [validate]

### Territory

*standalone · tree · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:territory_name`
- A region you sell in, to group customers and set targets.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Customer | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `territory_name` | Territory Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `parent_territory` | Parent Territory | Link | Territory |  |  | ✓ |  |  |  |
| 3 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  | Only leaf nodes are allowed in transaction |
| 4 | `cb0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `territory_manager` | Territory Manager | Link | Sales Person |  |  | ✓ |  |  | For reference |
| 6 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 7 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 8 | `old_parent` | old_parent | Link | Territory |  |  |  |  | ✓ |  |
| 9 | `target_details_section_break` | Territory Targets | Section Break |  |  |  |  |  |  | Set Item Group-wise budgets on this Territory. You can also include seasonality by setting the Distribution. |
| 10 | `targets` | Targets | Table | Target Detail |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/territory.js`): hooks [validate]

### Transaction Deletion Record

*standalone · submittable · tracked · naming:Expression — module Setup, service `setup`*
- **Naming:** `TDL.####`
- Deletes a company's transactions, keeping its masters.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `doctypes` | Summary | Table | Transaction Deletion Record Details |  |  |  |  |  |  |
| 3 | `doctypes_to_delete` | DocTypes To Delete | Table | Transaction Deletion Record To Delete |  |  |  |  |  |  |
| 4 | `doctypes_to_be_ignored` | Excluded DocTypes | Table | Transaction Deletion Record Item |  |  |  |  |  | DocTypes that will NOT be deleted. |
| 5 | `amended_from` | Amended From | Link | Transaction Deletion Record |  |  |  |  |  |  |
| 6 | `status` | Status | Select | Queued Running Failed Completed Cancelled |  |  |  |  |  |  |
| 7 | `section_break_tbej` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `tasks_section` | Tasks | Section Break |  |  |  |  |  |  |  |
| 9 | `delete_bin_data_status` | Rebuild Bins | Select | Pending Completed Skipped |  | Pending |  |  |  |  |
| 10 | `delete_leads_and_addresses_status` | Delete Leads, Addresses and Contacts | Select | Pending Completed Skipped |  | Pending |  |  |  |  |
| 11 | `column_break_tasks_1` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `reset_company_default_values_status` | Reset Company Default Values | Select | Pending Completed Skipped |  | Pending |  |  |  |  |
| 13 | `clear_notifications_status` | Clear Notifications | Select | Pending Completed Skipped |  | Pending |  |  |  |  |
| 14 | `column_break_tasks_2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `initialize_doctypes_table_status` | Initialize Summary Table | Select | Pending Completed Skipped |  | Pending |  |  |  |  |
| 16 | `delete_transactions_status` | Delete Transactions | Select | Pending Completed Skipped |  | Pending |  |  |  |  |
| 17 | `error_log` | Error Log | Long Text |  |  |  |  |  |  |  |
| 18 | `section_break_qpwb` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `process_in_single_transaction` | Process in Single Transaction | Check |  |  | 0 |  |  | ✓ |  |

- **Ported logic** (`services/setup/controllers/transaction_deletion_record.js`): hooks [validate, onSubmit]

### UOM

*standalone · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:uom_name`
- A unit you measure items in, like kg or box.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `uom_name` | UOM Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `must_be_whole_number` | Must be Whole Number | Check |  |  | 0 |  |  |  | Check this to disallow fractions. (for Nos) |
| 3 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 4 | `symbol` | Symbol | Data |  |  |  |  |  |  |  |
| 5 | `common_code` | Common Code | Data |  |  |  |  |  |  | According to CEFACT/ICG/2010/IC013 or CEFACT/ICG/2010/IC010 |
| 6 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 7 | `column_break_obth` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `category` | Category | Link | UOM Category |  |  | ✓ |  |  |  |

- **Ported logic** (`services/setup/controllers/uom.js`): hooks [autoname, validate]

### UOM Conversion Factor

*standalone · tracked — module Setup, service `setup`*
- **Naming:** `MAT-UOM-CNV-.#####`
- How many of one unit make another, like 1000 g in a kg.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `category` | Category | Link | UOM Category | ✓ |  | ✓ |  |  |  |
| 2 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `from_uom` | From | Link | UOM | ✓ |  | ✓ |  |  |  |
| 4 | `to_uom` | To | Link | UOM | ✓ |  | ✓ |  |  |  |
| 5 | `value` | Value | Float |  | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/setup/controllers/uom_conversion_factor.js`): hooks [validate]

### Vehicle

*standalone · tracked · naming:By fieldname — module Setup, service `setup`*
- **Naming:** `field:license_plate`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fleet Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| Delivery Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Fulfillment User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `license_plate` | License Plate | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `make` | Make | Data |  | ✓ |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `model` | Model | Data |  | ✓ |  | ✓ |  |  |  |
| 5 | `vehicle_details` | Details | Section Break |  |  |  |  |  |  |  |
| 6 | `last_odometer` | Odometer Value (Last) | Int |  | ✓ |  | ✓ |  |  |  |
| 7 | `acquisition_date` | Acquisition Date | Date |  |  |  |  |  |  |  |
| 8 | `location` | Location | Data |  |  |  |  |  |  |  |
| 9 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `chassis_no` | Chassis No | Data |  |  |  |  |  |  |  |
| 11 | `vehicle_value` | Vehicle Value | Currency |  |  |  | ✓ |  |  |  |
| 12 | `employee` | Employee | Link | Employee |  |  |  |  |  |  |
| 13 | `insurance_details` | Insurance Details | Section Break |  |  |  |  |  |  |  |
| 14 | `insurance_company` | Insurance Company | Data |  |  |  |  |  |  |  |
| 15 | `policy_no` | Policy No | Data |  |  |  |  |  |  |  |
| 16 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `start_date` | Start Date | Date |  |  |  |  |  |  |  |
| 18 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 19 | `additional_details` | Additional Details | Section Break |  |  |  |  |  |  |  |
| 20 | `fuel_type` | Fuel Type | Select | Petrol Diesel Natural Gas Electric | ✓ |  | ✓ |  |  |  |
| 21 | `uom` | Fuel UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 22 | `carbon_check_date` | Last Carbon Check | Date |  |  |  |  |  |  |  |
| 23 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `color` | Color | Data |  |  |  |  |  |  |  |
| 25 | `wheels` | Wheels | Int |  |  |  |  |  |  |  |
| 26 | `doors` | Doors | Int |  |  |  |  |  |  |  |
| 27 | `amended_from` | Amended From | Link | Vehicle |  |  |  |  |  |  |
| 28 | `company` | Company | Link | Company |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/vehicle.js`): hooks [autoname]

---

## Child Tables

### Driving License Category

*child table · tracked — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `class` | Driver licence class | Data |  |  |  | ✓ |  |  |  |
| 2 | `description` | Description | Data |  |  |  | ✓ |  |  |  |
| 3 | `issuing_date` | Issuing Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `expiry_date` | Expiry Date | Date |  |  |  | ✓ |  |  |  |

### Email Digest Recipient

*child table · tracked — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `recipient` | Recipient | Link | User | ✓ |  | ✓ |  |  |  |

### Employee Education

*child table — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `school_univ` | School/University | Small Text |  |  |  | ✓ |  |  |  |
| 2 | `qualification` | Qualification | Data |  |  |  | ✓ |  |  |  |
| 3 | `level` | Level | Select | Graduate Post Graduate Under Graduate |  |  | ✓ |  |  |  |
| 4 | `year_of_passing` | Year of Passing | Int |  |  |  | ✓ |  |  |  |
| 5 | `class_per` | Class / Percentage | Data |  |  |  | ✓ |  |  |  |
| 6 | `maj_opt_subj` | Major/Optional Subjects | Text |  |  |  | ✓ |  |  |  |

### Employee External Work History

*child table — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company_name` | Company | Data |  |  |  | ✓ |  |  |  |
| 2 | `designation` | Designation | Data |  |  |  | ✓ |  |  |  |
| 3 | `salary` | Salary | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 4 | `address` | Address | Small Text |  |  |  | ✓ |  |  |  |
| 5 | `contact` | Contact | Data |  |  |  | ✓ |  |  |  |
| 6 | `total_experience` | Total Experience | Data |  |  |  | ✓ |  |  |  |

### Employee Group Table

*child table · tracked — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee |  |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `user_id` | ERPNext User ID | Data |  |  |  | ✓ |  |  |  |

### Employee Internal Work History

*child table — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `branch` | Branch | Link | Branch |  |  | ✓ |  |  |  |
| 2 | `department` | Department | Link | Department |  |  | ✓ |  |  |  |
| 3 | `designation` | Designation | Link | Designation |  |  | ✓ |  |  |  |
| 4 | `from_date` | From Date | Date |  |  |  | ✓ |  |  |  |
| 5 | `to_date` | To Date | Date |  |  |  | ✓ |  |  |  |

### Holiday

*child table — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `holiday_date` | Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `description` | Description | Text Editor |  | ✓ |  | ✓ |  |  |  |
| 3 | `weekly_off` | Weekly Off | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `is_half_day` | Is Half Day | Check |  |  | 0 | ✓ |  |  |  |

### Quotation Lost Reason Detail

*child table · tracked — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `lost_reason` | Quotation Lost Reason | Link | Quotation Lost Reason |  |  | ✓ |  |  |  |

### Target Detail

*child table — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_group` | Item Group | Link | Item Group |  |  | ✓ |  |  |  |
| 2 | `fiscal_year` | Fiscal Year | Link | Fiscal Year | ✓ |  | ✓ |  |  |  |
| 3 | `target_qty` | Target Qty | Float |  |  |  | ✓ |  |  |  |
| 4 | `target_amount` | Target  Amount | Float |  |  |  | ✓ |  |  |  |
| 5 | `distribution_id` | Target Distribution | Link | Monthly Distribution | ✓ |  | ✓ |  |  |  |

### Transaction Deletion Record Item

*child table · tracked — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `doctype_name` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |

### Transaction Deletion Record To Delete

*child table · tracked — module Setup, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `doctype_name` | DocType | Link | DocType |  |  | ✓ |  |  |  |
| 2 | `company_field` | Company Field | Data |  |  |  | ✓ |  |  | Company link field name used for filtering (optional - leave empty to delete all records) |
| 3 | `document_count` | Document Count | Int |  |  |  | ✓ |  |  |  |
| 4 | `child_doctypes` | Child DocTypes | Small Text |  |  |  | ✓ |  |  | Child tables that will also be deleted |
| 5 | `deleted` | Deleted | Check |  |  | 0 | ✓ |  |  |  |

### Website Item Group

*child table — module Setup, service `setup`*
- Cross Listing of Item in multiple groups

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_group` | Item Group | Link | Item Group | ✓ |  | ✓ |  |  |  |
