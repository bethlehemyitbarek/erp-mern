# Module 2: Accounts

**190 DocTypes** — 91 standalone, 99 child tables.

## Functional Requirements

Double-entry bookkeeping: Chart of Accounts (nested set), journals, invoices, payments (with advance allocation + party ledger), payment terms, taxes (item templates + rules), fiscal years + periods, budgets, cost centers + allocation, dunning, exchange rate revaluation, period closing, opening balances, reconciliations (payment, bank, clearance), POS invoicing + closing, subscriptions, invoice discounting, share transfers, promotions/pricing rules, ledger merges and repost tooling, deferred revenue/expense, process statements of account.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Account | doc | `auto` | accounts | ✓ |
| Account Category | doc | `field:account_category_name` | accounts | ✓ |
| Account Closing Balance | submittable | `auto` | accounts | ✓ |
| Accounting Dimension | doc | `field:label` | accounts | ✓ |
| Accounting Dimension Detail | child | `auto` | accounts | — |
| Accounting Dimension Filter | doc | `format:{accounting_dimension}-{#####}` | accounts | ✓ |
| Accounting Period | doc | `field:period_name` | accounts | ✓ |
| Accounts Settings | single | `auto` | accounts | ✓ |
| Advance Payment Ledger Entry | submittable | `auto` | accounts | ✓ |
| Advance Taxes and Charges | child | `auto` | accounts | — |
| Allowed Dimension | child | `auto` | accounts | — |
| Allowed To Transact With | child | `auto` | accounts | — |
| Applicable On Account | child | `auto` | accounts | — |
| Bank | doc | `field:bank_name` | accounts | ✓ |
| Bank Account | doc | `auto` | accounts | ✓ |
| Bank Account Balance | doc | `auto` | accounts | ✓ |
| Bank Account Subtype | doc | `field:account_subtype` | accounts | ✓ |
| Bank Account Type | doc | `field:account_type` | accounts | ✓ |
| Bank Clearance | single | `auto` | accounts | ✓ |
| Bank Clearance Detail | child | `auto` | accounts | — |
| Bank Guarantee | submittable | `ACC-BG-.YYYY.-.#####` | accounts | ✓ |
| Bank Reconciliation Tool | single | `auto` | accounts | ✓ |
| Bank Statement Import | doc | `format:Bank Statement Import on {creation}` | accounts | ✓ |
| Bank Statement Import Log | doc | `hash` | accounts | ✓ |
| Bank Statement Import Log Column Map | child | `auto` | accounts | — |
| Bank Transaction | submittable | `naming_series:` | accounts | ✓ |
| Bank Transaction Mapping | child | `auto` | accounts | — |
| Bank Transaction Payments | child | `auto` | accounts | — |
| Bank Transaction Rule | doc | `field:rule_name` | accounts | ✓ |
| Bank Transaction Rule Accounts | child | `auto` | accounts | — |
| Bank Transaction Rule Description Conditions | child | `auto` | accounts | — |
| Bisect Accounting Statements | single | `auto` | accounts | ✓ |
| Bisect Nodes | doc | `autoincrement` | accounts | ✓ |
| Budget | submittable | `naming_series:` | accounts | ✓ |
| Budget Account | child | `auto` | accounts | — |
| Budget Distribution | child | `auto` | accounts | — |
| Campaign Item | child | `auto` | accounts | — |
| Cashier Closing | submittable | `naming_series:` | accounts | ✓ |
| Cashier Closing Payments | child | `auto` | accounts | — |
| Chart of Accounts Importer | single | `auto` | accounts | ✓ |
| Cheque Print Template | doc | `field:bank_name` | accounts | ✓ |
| Closed Document | child | `auto` | accounts | — |
| Cost Center | doc | `auto` | accounts | ✓ |
| Cost Center Allocation | submittable | `CC-ALLOC-.#####` | accounts | ✓ |
| Cost Center Allocation Percentage | child | `auto` | accounts | — |
| Coupon Code | doc | `field:coupon_name` | accounts | ✓ |
| Currency Exchange Settings | single | `auto` | accounts | ✓ |
| Currency Exchange Settings Details | child | `auto` | accounts | — |
| Currency Exchange Settings Result | child | `auto` | accounts | — |
| Customer Group Item | child | `auto` | accounts | — |
| Customer Item | child | `auto` | accounts | — |
| Discounted Invoice | child | `auto` | accounts | — |
| Dunning | submittable | `naming_series:` | accounts | ✓ |
| Dunning Letter Text | child | `auto` | accounts | — |
| Dunning Type | doc | `auto` | accounts | ✓ |
| Exchange Rate Revaluation | submittable | `ACC-ERR-.YYYY.-.#####` | accounts | ✓ |
| Exchange Rate Revaluation Account | child | `auto` | accounts | — |
| Finance Book | doc | `field:finance_book_name` | accounts | ✓ |
| Financial Report Row | child | `auto` | accounts | — |
| Financial Report Template | doc | `field:template_name` | accounts | ✓ |
| Fiscal Year | doc | `field:year` | accounts | ✓ |
| Fiscal Year Company | child | `auto` | accounts | — |
| GL Entry | submittable | `hash` | accounts | ✓ |
| Invoice Discounting | submittable | `ACC-INV-DISC-.YYYY.-.#####` | accounts | ✓ |
| Item Tax Template | doc | `auto` | accounts | ✓ |
| Item Tax Template Detail | child | `auto` | accounts | — |
| Item Wise Tax Detail | child | `auto` | accounts | — |
| Journal Entry | submittable | `naming_series:` | accounts | ✓ |
| Journal Entry Account | child | `hash` | accounts | — |
| Journal Entry Template | doc | `field:template_title` | accounts | ✓ |
| Journal Entry Template Account | child | `auto` | accounts | — |
| Ledger Health | doc | `autoincrement` | accounts | ✓ |
| Ledger Health Monitor | single | `auto` | accounts | ✓ |
| Ledger Health Monitor Company | child | `auto` | accounts | — |
| Ledger Merge | doc | `format:{account_name} merger on {creation}` | accounts | ✓ |
| Ledger Merge Accounts | child | `auto` | accounts | — |
| Loyalty Point Entry | doc | `auto` | accounts | ✓ |
| Loyalty Point Entry Redemption | child | `auto` | accounts | — |
| Loyalty Program | doc | `field:loyalty_program_name` | accounts | ✓ |
| Loyalty Program Collection | child | `auto` | accounts | — |
| Mode of Payment | doc | `field:mode_of_payment` | accounts | ✓ |
| Mode of Payment Account | child | `auto` | accounts | — |
| Monthly Distribution | doc | `field:distribution_id` | accounts | ✓ |
| Monthly Distribution Percentage | child | `hash` | accounts | — |
| Opening Invoice Creation Tool | single | `auto` | accounts | ✓ |
| Opening Invoice Creation Tool Item | child | `auto` | accounts | — |
| Overdue Payment | child | `auto` | accounts | — |
| Party Account | child | `auto` | accounts | — |
| Party Link | doc | `ACC-PT-LNK-.###.` | accounts | ✓ |
| Payment Entry | submittable | `naming_series:` | accounts | ✓ |
| Payment Entry Deduction | child | `auto` | accounts | — |
| Payment Entry Reference | child | `auto` | accounts | — |
| Payment Ledger Entry | submittable | `auto` | accounts | ✓ |
| Payment Order | submittable | `naming_series:` | accounts | ✓ |
| Payment Order Reference | child | `auto` | accounts | — |
| Payment Reconciliation | single | `auto` | accounts | ✓ |
| Payment Reconciliation Allocation | child | `auto` | accounts | — |
| Payment Reconciliation Invoice | child | `auto` | accounts | — |
| Payment Reconciliation Payment | child | `auto` | accounts | — |
| Payment Reference | child | `auto` | accounts | — |
| Payment Request | submittable | `naming_series:` | accounts | ✓ |
| Payment Schedule | child | `auto` | accounts | — |
| Payment Term | doc | `field:payment_term_name` | accounts | ✓ |
| Payment Terms Template | doc | `field:template_name` | accounts | ✓ |
| Payment Terms Template Detail | child | `auto` | accounts | — |
| Pegged Currencies | single | `auto` | accounts | ✓ |
| Pegged Currency Details | child | `auto` | accounts | — |
| Period Closing Voucher | submittable | `ACC-PCV-.YYYY.-.#####` | accounts | ✓ |
| POS Closing Entry | submittable | `POS-CLO-.YYYY.-.#####` | accounts | ✓ |
| POS Closing Entry Detail | child | `auto` | accounts | — |
| POS Closing Entry Taxes | child | `auto` | accounts | — |
| POS Customer Group | child | `auto` | accounts | — |
| POS Field | child | `auto` | accounts | — |
| POS Invoice | submittable | `naming_series:` | accounts | ✓ |
| POS Invoice Item | child | `hash` | accounts | — |
| POS Invoice Merge Log | submittable | `auto` | accounts | ✓ |
| POS Invoice Reference | child | `auto` | accounts | — |
| POS Item Group | child | `auto` | accounts | — |
| POS Opening Entry | submittable | `POS-OPE-.YYYY.-.#####` | accounts | ✓ |
| POS Opening Entry Detail | child | `auto` | accounts | — |
| POS Payment Method | child | `auto` | accounts | — |
| POS Profile | doc | `Prompt` | accounts | ✓ |
| POS Profile User | child | `auto` | accounts | — |
| POS Search Fields | child | `auto` | accounts | — |
| POS Settings | single | `auto` | accounts | ✓ |
| Pricing Rule | doc | `naming_series:` | accounts | ✓ |
| Pricing Rule Brand | child | `auto` | accounts | — |
| Pricing Rule Detail | child | `auto` | accounts | — |
| Pricing Rule Item Code | child | `auto` | accounts | — |
| Pricing Rule Item Group | child | `auto` | accounts | — |
| Process Deferred Accounting | submittable | `ACC-PDA-.#####` | accounts | ✓ |
| Process Payment Reconciliation | submittable | `format:ACC-PPR-{#####}` | accounts | ✓ |
| Process Payment Reconciliation Log | doc | `format:PPR-LOG-{##}` | accounts | ✓ |
| Process Payment Reconciliation Log Allocations | child | `auto` | accounts | — |
| Process Period Closing Voucher | submittable | `format:Process-PCV-{###}` | accounts | ✓ |
| Process Period Closing Voucher Detail | child | `auto` | accounts | — |
| Process Statement Of Accounts | doc | `Prompt` | accounts | ✓ |
| Process Statement Of Accounts CC | child | `auto` | accounts | — |
| Process Statement Of Accounts Customer | child | `auto` | accounts | — |
| Process Subscription | submittable | `auto` | accounts | ✓ |
| Promotional Scheme | doc | `Prompt` | accounts | ✓ |
| Promotional Scheme Price Discount | child | `auto` | accounts | — |
| Promotional Scheme Product Discount | child | `auto` | accounts | — |
| PSOA Cost Center | child | `auto` | accounts | — |
| PSOA Project | child | `auto` | accounts | — |
| Purchase Invoice | submittable | `naming_series:` | accounts | ✓ |
| Purchase Invoice Advance | child | `auto` | accounts | — |
| Purchase Invoice Item | child | `hash` | accounts | — |
| Purchase Taxes and Charges | child | `hash` | accounts | — |
| Purchase Taxes and Charges Template | doc | `auto` | accounts | ✓ |
| Repost Accounting Ledger | submittable | `auto` | accounts | ✓ |
| Repost Accounting Ledger Items | child | `auto` | accounts | — |
| Repost Allowed Types | child | `auto` | accounts | — |
| Repost Payment Ledger | submittable | `auto` | accounts | ✓ |
| Repost Payment Ledger Items | child | `auto` | accounts | — |
| Sales Invoice | submittable | `naming_series:` | accounts | ✓ |
| Sales Invoice Advance | child | `auto` | accounts | — |
| Sales Invoice Item | child | `hash` | accounts | — |
| Sales Invoice Payment | child | `auto` | accounts | — |
| Sales Invoice Reference | child | `auto` | accounts | — |
| Sales Invoice Timesheet | child | `auto` | accounts | — |
| Sales Partner Item | child | `auto` | accounts | — |
| Sales Taxes and Charges | child | `auto` | accounts | — |
| Sales Taxes and Charges Template | doc | `auto` | accounts | ✓ |
| Share Balance | child | `auto` | accounts | — |
| Share Transfer | submittable | `ACC-SHT-.YYYY.-.#####` | accounts | ✓ |
| Share Type | doc | `field:title` | accounts | ✓ |
| Shareholder | doc | `naming_series:` | accounts | ✓ |
| Shipping Rule | doc | `field:label` | accounts | ✓ |
| Shipping Rule Condition | child | `auto` | accounts | — |
| Shipping Rule Country | child | `auto` | accounts | — |
| South Africa VAT Account | child | `account` | accounts | — |
| Subscription | doc | `ACC-SUB-.YYYY.-.#####` | accounts | ✓ |
| Subscription Invoice | child | `auto` | accounts | — |
| Subscription Plan | doc | `field:plan_name` | accounts | ✓ |
| Subscription Plan Detail | child | `auto` | accounts | — |
| Subscription Settings | single | `auto` | accounts | ✓ |
| Supplier Group Item | child | `auto` | accounts | — |
| Supplier Item | child | `auto` | accounts | — |
| Tax Category | doc | `field:title` | accounts | ✓ |
| Tax Rule | doc | `ACC-TAX-RULE-.YYYY.-.#####` | accounts | ✓ |
| Tax Withholding Account | child | `auto` | accounts | — |
| Tax Withholding Category | doc | `Prompt` | accounts | ✓ |
| Tax Withholding Entry | child | `auto` | accounts | — |
| Tax Withholding Group | doc | `field:group_name` | accounts | ✓ |
| Tax Withholding Rate | child | `auto` | accounts | — |
| Territory Item | child | `auto` | accounts | — |
| Transaction Deletion Record Details | child | `auto` | accounts | — |
| Unreconcile Payment | submittable | `auto` | accounts | ✓ |
| Unreconcile Payment Entries | child | `auto` | accounts | — |

---

### Account

*standalone · tree · tracked — module Accounts, service `accounts`*
- A ledger in your chart of accounts that entries are posted to.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `properties` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `account_name` | Account Name | Data |  | ✓ |  | ✓ |  |  |  |
| 4 | `account_number` | Account Number | Data |  |  |  | ✓ |  |  |  |
| 5 | `is_group` | Is Group | Check |  |  | 0 |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `root_type` | Root Type | Select |  Asset Liability Income Expense Equity |  |  |  |  |  |  |
| 8 | `report_type` | Report Type | Select |  Balance Sheet Profit and Loss |  |  |  |  |  |  |
| 9 | `account_currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 10 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `parent_account` | Parent Account | Link | Account | ✓ |  |  |  |  |  |
| 12 | `account_type` | Account Type | Select |  Accumulated Depreciation Asset Received But Not Billed Bank Cash Chargeable Capital Work in Progress Cost of Goods Sold Current Asset Current Liability Depreciation Direct Expense Direct Income Equity Expense Account Expenses Included In Asset Valuation Expenses Included In Valuation Fixed Asset Income Account Indirect Expense Indirect Income Liability Payable Receivable Round Off Round Off for Opening Stock Stock Adjustment Stock Received But Not Billed Stock Delivered But Not Billed Service Received But Not Billed Tax Temporary |  |  |  |  |  | Setting Account Type helps in selecting this Account in transactions. |
| 13 | `tax_rate` | Tax Rate | Float |  |  |  |  |  |  | Rate at which this tax is applied |
| 14 | `freeze_account` | Frozen | Select | No Yes |  |  |  |  |  | If the account is frozen, entries are allowed to restricted users. |
| 15 | `balance_must_be` | Balance must be | Select |  Debit Credit |  |  |  |  |  |  |
| 16 | `lft` | Lft | Int |  |  |  |  |  | ✓ |  |
| 17 | `rgt` | Rgt | Int |  |  |  |  |  | ✓ |  |
| 18 | `old_parent` | Old Parent | Data |  |  |  |  |  | ✓ |  |
| 19 | `include_in_gross` | Include in gross | Check |  |  | 0 |  |  |  |  |
| 20 | `disabled` | Disable | Check |  |  | 0 |  |  |  |  |
| 21 | `account_category` | Account Category | Link | Account Category |  |  |  |  |  | Used with Financial Report Template |

- **Ported logic** (`services/accounts/controllers/account.js`): hooks [autoname, validate]

### Account Category

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:account_category_name`
- Groups accounts into the lines your financial statements show.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account_category_name` | Account Category Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 3 | `column_break_qluu` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `root_type` | Root Type | Select |  Asset Liability Income Expense Equity |  |  | ✓ |  |  |  |

- **Ported logic** (`services/accounts/controllers/account_category.js`): hooks [validate]

### Account Closing Balance

*standalone · submittable — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `closing_date` | Closing Date | Date |  |  |  | ✓ |  |  |  |
| 2 | `account` | Account | Link | Account |  |  | ✓ |  |  |  |
| 3 | `cost_center` | Cost Center | Link | Cost Center |  |  | ✓ |  |  |  |
| 4 | `debit` | Debit Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 5 | `credit` | Credit Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 6 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 7 | `debit_in_account_currency` | Debit Amount in Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 8 | `credit_in_account_currency` | Credit Amount in Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 9 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 10 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 11 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 12 | `period_closing_voucher` | Period Closing Voucher | Link | Period Closing Voucher |  |  |  |  |  |  |
| 13 | `is_period_closing_voucher_entry` | Is Period Closing Voucher Entry | Check |  |  | 0 |  |  |  |  |
| 14 | `debit_in_reporting_currency` | Debit Amount in Reporting Currency | Currency | Company:company:reporting_currency |  |  |  |  |  |  |
| 15 | `credit_in_reporting_currency` | Credit Amount in Reporting Currency | Currency | Company:company:reporting_currency |  |  |  |  |  |  |
| 16 | `reporting_currency_exchange_rate` | Reporting Currency Exchange Rate | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/account_closing_balance.js`): hooks [validate]

### Accounting Dimension

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:label`
- An extra way to tag entries, like branch or region, beyond cost centers.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Dimension Name | Data |  |  |  | ✓ | ✓ |  |  |
| 2 | `fieldname` | Fieldname | Data |  |  |  |  |  | ✓ |  |
| 3 | `document_type` | Reference Document Type | Link | DocType | ✓ |  |  |  |  |  |
| 4 | `disabled` | Disable | Check |  |  | 0 |  |  | ✓ |  |
| 5 | `dimension_defaults` | Dimension Defaults | Table | Accounting Dimension Detail |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/accounting_dimension.js`): hooks [validate]

### Accounting Dimension Filter

*standalone · tracked · naming:Expression — module Accounts, service `accounts`*
- **Naming:** `format:{accounting_dimension}-{#####}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `accounting_dimension` | Accounting Dimension | Select |  Cost Center Project | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `allow_or_restrict` | Allow Or Restrict Dimension | Select | Allow Restrict | ✓ |  |  |  |  |  |
| 6 | `accounts` | Applicable On Account | Table | Applicable On Account | ✓ |  |  |  |  |  |
| 7 | `dimensions` | Applicable Dimension | Table | Allowed Dimension |  |  |  |  |  |  |
| 8 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 9 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 10 | `dimension_filter_help` | Dimension Filter Help | HTML |  |  |  |  |  |  |  |
| 11 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `apply_restriction_on_values` | Apply restriction on dimension values | Check |  |  | 1 |  |  |  |  |
| 13 | `fieldname` | Fieldname | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/accounts/controllers/accounting_dimension_filter.js`): hooks [validate]

### Accounting Period

*standalone · tracked · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:period_name`
- A date range you can close so no one posts into it.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `period_name` | Period Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `start_date` | Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `end_date` | End Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 6 | `disabled` | Disabled | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `closed_documents` | Closed Documents | Table | Closed Document | ✓ |  |  |  |  |  |
| 9 | `exempted_role` | Exempted Role | Link | Role |  |  |  |  |  | Role allowed to bypass period restrictions. |

- **Ported logic** (`services/accounts/controllers/accounting_period.js`): hooks [autoname, validate]

### Accounts Settings

*standalone · single · tracked — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `determine_address_tax_category_from` | Determine Address Tax Category from | Select | Billing Address Shipping Address |  | Billing Address |  |  |  | Address used to determine Tax Category in transactions |
| 2 | `credit_controller` | Role allowed to bypass credit limit | Link | Role |  |  | ✓ |  |  |  |
| 3 | `check_supplier_invoice_uniqueness` | Check Supplier invoice number uniqueness | Check |  |  | 0 |  |  |  | Enabling this ensures each Purchase Invoice has a unique value in Supplier Invoice No. field within a particular fiscal year |
| 4 | `make_payment_via_journal_entry` | Make Payment via Journal Entry | Check |  |  | 0 |  |  | ✓ |  |
| 5 | `unlink_payment_on_cancellation_of_invoice` | Unlink Payment on cancellation of invoice | Check |  |  | 1 |  |  |  |  |
| 6 | `unlink_advance_payment_on_cancelation_of_order` | Unlink Advance Payment on cancellation of order | Check |  |  | 1 |  |  |  |  |
| 7 | `book_asset_depreciation_entry_automatically` | Book Asset Depreciation entry automatically | Check |  |  | 1 |  |  |  |  |
| 8 | `add_taxes_from_item_tax_template` | Automatically add Taxes and Charges from Item Tax Template | Check |  |  | 1 |  |  |  |  |
| 9 | `print_settings` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 10 | `show_inclusive_tax_in_print` | Show inclusive tax in print | Check |  |  | 0 |  |  |  |  |
| 11 | `show_payment_schedule_in_print` | Show Payment Schedule in print | Check |  |  | 0 |  |  |  |  |
| 12 | `currency_exchange_section` | Currency Exchange Settings | Section Break |  |  |  |  |  |  |  |
| 13 | `allow_stale` | Allow Stale Exchange Rates | Check |  |  | 1 | ✓ |  |  | System will use the latest saved Currency Exchange rate on or before the transaction date, however old it is. <br> Uncheck to ignore rates older than Stale Days and fetch a fresh rate from the exchange rate provider instead. |
| 14 | `stale_days` | Stale Days | Int |  |  | 1 |  |  |  |  |
| 15 | `automatically_fetch_payment_terms` | Automatically fetch Payment Terms from Order/Quotation | Check |  |  | 0 |  |  |  | Payment Terms from orders will be fetched into the invoices as is |
| 16 | `over_billing_allowance` | Over Billing Allowance (%) | Currency |  |  |  |  |  |  | The percentage you are allowed to bill more against the amount ordered. For example, if the order value is $100 for an item and tolerance is set as 10%, then you are allowed to bill up to $110  |
| 17 | `automatically_process_deferred_accounting_entry` | Automatically process deferred Accounting entry | Check |  |  | 1 |  |  |  |  |
| 18 | `deferred_accounting_settings_section` | Deferred Accounting Settings | Section Break |  |  |  |  |  |  |  |
| 19 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `book_deferred_entries_via_journal_entry` | Book deferred entries via Journal Entry | Check |  |  | 0 |  |  |  | If this is unchecked, direct GL entries will be created to book deferred revenue or expense |
| 21 | `submit_journal_entries` | Submit Journal entries | Check |  |  | 0 |  |  |  | If this is unchecked Journal Entries will be saved in a Draft state and will have to be submitted manually |
| 22 | `book_deferred_entries_based_on` | Book Deferred entries based on | Select | Days Months |  | Days |  |  |  | If "Months" is selected, a fixed amount will be booked as deferred revenue or expense for each month irrespective of the number of days in a month. It will be prorated if deferred revenue or expense is not booked for an entire month |
| 23 | `delete_linked_ledger_entries` | Delete Accounting and Stock Ledger entries on deletion of transaction | Check |  |  | 0 |  |  |  |  |
| 24 | `role_allowed_to_over_bill` | Role Allowed to over bill  | Link | Role |  |  |  |  |  | Users with this role are allowed to over bill above the allowance percentage |
| 25 | `enable_overdue_billing_threshold` | Prevent Sales Invoice when Customer is Overdue | Check |  |  | 0 |  |  |  | Enabling this option prevents the creation of a new Sales Invoice when the customer has an overdue limit set and their outstanding overdue amount exceeds that limit. |
| 26 | `role_allowed_to_bypass_overdue_billing` | Role Allowed to Bypass Over Billing Restriction | Link | Role |  |  |  |  |  | Users with this role can still submit invoices for customers who have crossed their Overdue Limit. |
| 27 | `period_closing_settings_section` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `accounts_transactions_settings_section` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `tax_settings_section` | Tax Settings | Section Break |  |  |  |  |  |  |  |
| 31 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `enable_common_party_accounting` | Enable Common Party Accounting | Check |  |  | 0 |  |  |  | Learn about <a href="https://docs.frappe.io/erpnext/user/manual/en/common_party_accounting" rel="noopener noreferrer">Common Party</a> |
| 33 | `enable_features_section` | Invoice Cancellation | Section Break |  |  |  |  |  |  |  |
| 34 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `asset_settings_section` | Asset Settings | Section Break |  |  |  |  |  |  |  |
| 37 | `invoicing_settings_tab` | Credit Limits | Tab Break |  |  |  |  |  |  |  |
| 38 | `assets_tab` | Assets | Tab Break |  |  |  |  |  |  |  |
| 39 | `closing_settings_tab` | Accounts Closing | Tab Break |  |  |  |  |  |  |  |
| 40 | `invoice_and_billing_tab` | Invoice and Billing | Tab Break |  |  |  |  |  |  |  |
| 41 | `invoicing_features_section` | Invoicing Features | Section Break |  |  |  |  |  |  |  |
| 42 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `allow_multi_currency_invoices_against_single_party_account` | Allow multi-currency invoices against single party account  | Check |  |  | 0 |  |  |  | Enabling this will allow creation of multi-currency invoices against single party account in company currency |
| 44 | `tab_break_dpet` | Others | Tab Break |  |  |  |  |  |  |  |
| 45 | `show_balance_in_coa` | Show balances in Chart of Accounts | Check |  |  | 1 |  |  |  |  |
| 46 | `book_tax_discount_loss` | Book tax loss on early payment discount | Check |  |  | 0 |  |  |  | Split Early Payment Discount Loss into Income and Tax Loss |
| 47 | `journals_section` | Journals | Section Break |  |  |  |  |  |  |  |
| 48 | `merge_similar_account_heads` | Merge similar Account Heads | Check |  |  | 0 |  |  |  | Merge rows with the same account head in the ledger for Journal Entries and Payment Entries only. |
| 49 | `section_break_jpd0` | Payment Reconciliation Settings | Section Break |  |  |  |  |  |  |  |
| 50 | `auto_reconcile_payments` | Auto reconcile Payments | Check |  |  | 0 |  |  |  |  |
| 51 | `show_taxes_as_table_in_print` | Show taxes as table in print | Check |  |  | 0 |  |  |  |  |
| 52 | `enable_party_matching` | Enable Automatic Party Matching | Check |  |  | 0 |  |  |  | Auto match and set the Party in Bank Transactions |
| 53 | `enable_fuzzy_matching` | Enable Fuzzy Matching | Check |  |  | 0 |  |  |  | Approximately match the description/party name against parties |
| 54 | `ignore_account_closing_balance` | Ignore Account closing balance | Check |  |  | 0 |  |  |  | Financial reports will be generated using GL Entry doctypes (should be enabled if Period Closing Voucher is not posted for all years sequentially or missing)  |
| 55 | `round_row_wise_tax` | Round tax amount row-wise | Check |  |  | 0 |  |  |  | Tax Amount will be rounded on a row(items) level |
| 56 | `reports_tab` | Reports | Tab Break |  |  |  |  |  |  |  |
| 57 | `general_ledger_remarks_length` | General Ledger remarks length | Int |  |  | 0 |  |  |  | Truncates 'Remarks' column to set character length |
| 58 | `receivable_payable_remarks_length` | Accounts Receivable / Payable remarks length | Int |  |  | 0 |  |  |  | Truncates 'Remarks' column to set character length |
| 59 | `column_break_lvjk` |  | Column Break |  |  |  |  |  |  |  |
| 60 | `remarks_section` | General Ledger Report | Section Break |  |  |  |  |  |  |  |
| 61 | `enable_immutable_ledger` | Enable Immutable Ledger | Check |  |  | 0 |  |  |  | On enabling this cancellation entries will be posted on the actual cancellation date and reports will consider cancelled entries as well |
| 62 | `column_break_gjcc` |  | Column Break |  |  |  |  |  |  |  |
| 63 | `calculate_depr_using_total_days` | Calculate daily depreciation using total days in depreciation period | Check |  |  | 0 |  |  |  | Enable this option to calculate daily depreciation by considering the total number of days in the entire depreciation period, (including leap years) while using daily pro-rata based depreciation |
| 64 | `create_pr_in_draft_status` | Create payment requests in Draft status | Check |  |  | 1 |  |  |  | Payment Requests made from Sales / Purchase Invoice will be put in Draft explicitly |
| 65 | `column_break_yuug` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `column_break_resa` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `auto_reconciliation_job_trigger` | Auto Reconciliation job trigger | Int |  |  | 15 |  |  |  | Interval should be between 1 to 59 MInutes |
| 68 | `reconciliation_queue_size` | Reconciliation queue size | Int |  |  | 5 |  |  |  | Documents Processed on each trigger. Queue Size should be between 5 and 100 |
| 69 | `ignore_is_opening_check_for_reporting` | Ignore Is Opening check for reporting | Check |  |  | 0 |  |  |  | Ignores legacy Is Opening field in GL Entry that allows adding opening balance post the system is in use while generating reports |
| 70 | `exchange_gain_loss_posting_date` | Posting Date inheritance for exchange gain / loss | Select | Invoice Payment Reconciliation Date |  | Payment |  |  |  | Only applies for Normal Payments |
| 71 | `receivable_payable_fetch_method` | Data fetch method | Select | Buffered Cursor UnBuffered Cursor |  | Buffered Cursor |  |  |  |  |
| 72 | `accounts_receivable_payable_tuning_section` | Accounts Receivable / Payable Report | Section Break |  |  |  |  |  |  |  |
| 73 | `legacy_section` | Legacy Fields | Section Break |  |  |  |  |  |  |  |
| 74 | `maintain_same_internal_transaction_rate` | Maintain same rate throughout internal Transaction | Check |  |  | 0 |  |  |  |  |
| 75 | `maintain_same_rate_action` | Action if same rate is not maintained throughout internal transaction | Select | Stop Warn |  | Stop |  |  |  |  |
| 76 | `role_to_override_stop_action` | Role allowed to override stop action | Link | Role |  |  |  |  |  |  |
| 77 | `confirm_before_resetting_posting_date` | Confirm before resetting posting date | Check |  |  | 1 |  |  |  | If enabled, user will be alerted before resetting posting date to current date in relevant transactions |
| 78 | `item_price_settings_section` | Item Price Settings | Section Break |  |  |  |  |  |  |  |
| 79 | `column_break_feyo` |  | Column Break |  |  |  |  |  |  |  |
| 80 | `allow_pegged_currencies_exchange_rates` | Allow Implicit Pegged Currency Conversion | Check |  |  | 0 |  |  |  | System will do an implicit conversion using the pegged currency. <br> Ex: Instead of AED -&gt; INR, system will do AED -&gt; USD -&gt; INR using the pegged exchange rate of AED against USD. |
| 81 | `add_taxes_from_taxes_and_charges_template` | Automatically add taxes from Taxes and Charges Template | Check |  |  | 0 |  |  |  | If no taxes are set, and Taxes and Charges Template is selected, the system will automatically apply the taxes from the chosen template. |
| 82 | `column_break_ntmi` |  | Column Break |  |  |  |  |  |  |  |
| 83 | `fetch_valuation_rate_for_internal_transaction` | Fetch valuation rate for internal Transaction | Check |  |  | 0 |  |  |  |  |
| 84 | `use_legacy_budget_controller` | Use legacy Budget Controller | Check |  |  | 0 |  |  |  | Enable this if you are experiencing issues with the new budget controller. Uses the older budget validation logic |
| 85 | `use_legacy_controller_for_pcv` | Use legacy controller for Period Closing Voucher | Check |  |  | 1 |  |  |  |  |
| 86 | `pcv_job_timeout` | PCV Job Timeout (seconds) | Int |  |  | 3600 |  |  |  | Timeout (in seconds) for each background job enqueued by Process Period Closing Voucher |
| 87 | `role_to_notify_on_depreciation_failure` | Role to Notify on Depreciation Failure | Link | Role |  |  |  |  |  | Users with this role will be notified if the asset depreciation gets failed |
| 88 | `default_ageing_range` | Default Ageing Range | Data |  |  | 30, 60, 90, 120 |  |  |  |  |
| 89 | `chart_of_accounts_section` | Chart of Accounts | Section Break |  |  |  |  |  |  |  |
| 90 | `banking_section` | Banking | Section Break |  |  |  |  |  |  |  |
| 91 | `payment_request_section` | Payment Request | Section Break |  |  |  |  |  |  |  |
| 92 | `budget_section` | Budget | Section Break |  |  |  |  |  |  |  |
| 93 | `analytics_section` | Analytical Accounting | Section Break |  |  |  |  |  |  |  |
| 94 | `column_break_vtnr` |  | Column Break |  |  |  |  |  |  |  |
| 95 | `enable_discounts_and_margin` | Enable Discounts and Margin | Check |  |  | 0 |  |  |  | Apply discounts and margins on products |
| 96 | `payments_tab` | Payments | Tab Break |  |  |  |  |  |  |  |
| 97 | `payment_options_section` | Payment Options | Section Break |  |  |  |  |  |  |  |
| 98 | `enable_loyalty_point_program` | Enable Loyalty Point Program | Check |  |  | 0 |  |  |  |  |
| 99 | `column_break_ctam` |  | Column Break |  |  |  |  |  |  |  |
| 100 | `enable_accounting_dimensions` | Enable Accounting Dimensions | Check |  |  | 0 |  |  |  | Enable cost center, projects and other custom accounting dimensions |
| 101 | `enable_subscription` | Enable Subscription | Check |  |  | 1 |  |  |  | Enable Subscription tracking in invoice |
| 102 | `fetch_payment_schedule_in_payment_request` | Fetch Payment Schedule in Payment Request | Check |  |  | 1 |  |  |  |  |
| 103 | `transfer_match_days` | Match transfers within 'N' days | Int |  |  | 3 |  |  |  | Number of days to consider for matching transfers across bank accounts |
| 104 | `automatically_run_rules_on_unreconciled_transactions` | Automatically run rules on unreconciled transactions | Check |  |  | 1 |  |  |  | If enabled, rule matching algorithm will run every hour |
| 105 | `repost_section` | Repost | Section Break |  |  |  |  |  |  |  |
| 106 | `repost_allowed_types` | Allowed DocTypes | Table | Repost Allowed Types |  |  |  |  |  |  |
| 107 | `preview_mode` | Preview mode | Check |  |  | 0 |  |  |  | Runs a preview check on save before submission without making any actual changes. |
| 108 | `document_naming_tab` | Document Naming | Tab Break |  |  |  |  |  |  |  |
| 109 | `transaction_naming_html` |  | HTML |  |  |  |  |  |  |  |
| 110 | `column_break_mfor` |  | Column Break |  |  |  |  |  |  | Changing the account in any transaction of the DocTypes listed below will trigger a repost. To prevent reposting, remove the relevant DocType from the list. |
| 111 | `stock_expense_section` | Stock Expense Accounting | Section Break |  |  |  |  |  |  |  |
| 112 | `book_stock_expense_gl_entries` | Book Stock Expense GL Entries | Check |  |  | 0 |  |  |  | Books Purchase Expense and Expenses Added To Stock account pairs against stock value. On enabling this, the accounts become mandatory in Company or Item Defaults for Purchase Receipt, Purchase Invoice, Stock Entry, Stock Reconciliation and Landed Cost Voucher |
| 113 | `disable_include_dimensions` | Disable "Consider Accounting Dimension" Filter | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/accounts_settings.js`): hooks [validate]

### Advance Payment Ledger Entry

*standalone · submittable — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `voucher_type` | Voucher Type | Link | DocType |  |  |  |  |  |  |
| 2 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  |  |  |  |  |
| 3 | `against_voucher_type` | Against Voucher Type | Link | DocType |  |  |  |  |  |  |
| 4 | `against_voucher_no` | Against Voucher No | Dynamic Link | against_voucher_type |  |  |  |  |  |  |
| 5 | `amount` | Amount | Currency | currency |  |  |  |  |  |  |
| 6 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 7 | `event` | Event | Data |  |  |  |  |  |  |  |
| 8 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 9 | `delinked` | DeLinked | Check |  |  | 0 |  |  |  |  |
| 10 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 11 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/advance_payment_ledger_entry.js`): hooks [validate]

### Bank

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:bank_name`
- A bank you or your customers and suppliers hold accounts with.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bank_name` | Bank Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `bank_details_section` | Bank Details | Section Break |  |  |  |  |  |  |  |
| 3 | `swift_number` | SWIFT number | Data |  |  |  | ✓ | ✓ |  |  |
| 4 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `address_and_contact` | Address and Contact | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 6 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 7 | `website` | Website | Data |  |  |  |  |  |  |  |
| 8 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 10 | `data_import_configuration_section` | Data Import Configuration | Section Break |  |  |  |  |  |  |  |
| 11 | `bank_transaction_mapping` | Bank Transaction Mapping | Table | Bank Transaction Mapping |  |  |  |  |  |  |
| 12 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `plaid_access_token` | Plaid Access Token | Password |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/accounts/controllers/bank.js`): hooks [validate]

### Bank Account

*standalone · tracked — module Accounts, service `accounts`*
- A bank account of yours or of a customer or supplier.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account_name` | Account Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `account` | Company Account | Link | Account |  |  | ✓ |  |  |  |
| 3 | `bank` | Bank | Link | Bank | ✓ |  |  |  |  |  |
| 4 | `account_type` | Account Type | Link | Bank Account Type |  |  |  |  |  |  |
| 5 | `account_subtype` | Account Subtype | Link | Bank Account Subtype |  |  |  |  |  |  |
| 6 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `is_default` | Is Default Account | Check |  |  | 0 |  |  |  |  |
| 8 | `is_company_account` | Is Company Account | Check |  |  | 0 |  |  |  | Setting the account as a Company Account is necessary for Bank Reconciliation |
| 9 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 10 | `section_break_11` | Party Details | Section Break |  |  |  |  |  |  |  |
| 11 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 12 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 14 | `account_details_section` | Account Details | Section Break |  |  |  |  |  |  |  |
| 15 | `iban` | IBAN | Data | IBAN |  |  | ✓ |  |  |  |
| 16 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `bank_account_no` | Bank Account No | Data |  |  |  | ✓ |  |  |  |
| 18 | `statement_password` | Statement PDF Password | Password |  |  |  |  |  |  | Password used to open password-protected PDF statements for this account. Stored encrypted. |
| 19 | `address_and_contact` | Address and Contact | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 20 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 21 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 23 | `integration_details_section` | Integration Details | Section Break |  |  |  |  |  |  |  |
| 24 | `integration_id` | Integration ID | Data |  |  |  |  | ✓ | ✓ |  |
| 25 | `last_integration_date` | Last Integration Date | Date |  |  |  |  |  |  | Change this date manually to setup the next synchronization start date |
| 26 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `mask` | Mask | Data |  |  |  |  |  |  |  |
| 28 | `branch_code` | Branch Code | Data |  |  |  |  |  |  |  |
| 29 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 30 | `is_credit_card` | Is Credit Card | Check |  |  | 0 |  |  |  | If checked, journal entries made using bank reconciliation will be of type "Credit Card Entry" |

- **Ported logic** (`services/accounts/controllers/bank_account.js`): hooks [validate]

### Bank Account Balance

*standalone — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bank_account` | Bank Account | Link | Bank Account | ✓ |  | ✓ |  |  |  |
| 2 | `date` | Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `balance` | Balance | Currency |  | ✓ |  | ✓ |  |  |  |
| 4 | `company` | Company | Link | Company |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_account_balance.js`): hooks [validate]

### Bank Account Subtype

*standalone — module Accounts, service `accounts`*
- **Naming:** `field:account_subtype`
- A finer grouping of bank accounts, like savings or current.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account_subtype` | Account Subtype | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/accounts/controllers/bank_account_subtype.js`): hooks [validate]

### Bank Account Type

*standalone — module Accounts, service `accounts`*
- **Naming:** `field:account_type`
- A grouping of bank accounts, like checking or credit card.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account_type` | Account Type | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/accounts/controllers/bank_account_type.js`): hooks [validate]

### Bank Clearance

*standalone · single — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `account_currency` | Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 3 | `from_date` | From Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `to_date` | To Date | Date |  | ✓ |  | ✓ |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  | Select the Bank Account to reconcile. |
| 7 | `include_reconciled_entries` | Include Reconciled Entries | Check |  |  | 0 | ✓ |  |  |  |
| 8 | `include_pos_transactions` | Include POS Transactions | Check |  |  | 0 |  |  |  |  |
| 9 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `payment_entries` | Payment Entries | Table | Bank Clearance Detail |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_clearance.js`): hooks [validate]

### Bank Guarantee

*standalone · submittable · naming:Expression — module Accounts, service `accounts`*
- **Naming:** `ACC-BG-.YYYY.-.#####`
- A guarantee a bank gives on your behalf, or on a customer's or supplier's.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bg_type` | Bank Guarantee Type | Select |  Receiving Providing | ✓ |  |  |  |  |  |
| 2 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 3 | `reference_docname` | Reference Document Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 5 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 6 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 7 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `amount` | Amount | Currency |  | ✓ |  | ✓ |  |  |  |
| 9 | `start_date` | Start Date | Date |  | ✓ |  |  |  |  |  |
| 10 | `validity` | Validity in Days | Int |  |  |  |  |  |  |  |
| 11 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 12 | `bank_account_info` | Bank Account Info | Section Break |  |  |  |  |  |  |  |
| 13 | `bank` | Bank | Link | Bank |  |  |  |  |  |  |
| 14 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 15 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 16 | `bank_account_no` | Bank Account No | Data |  |  |  |  |  |  |  |
| 17 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `iban` | IBAN | Data | IBAN |  |  |  |  |  |  |
| 19 | `branch_code` | Branch Code | Data |  |  |  |  |  |  |  |
| 20 | `swift_number` | SWIFT number | Data |  |  |  |  |  |  |  |
| 21 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 22 | `more_information` | Clauses and Conditions | Text Editor |  |  |  |  |  |  |  |
| 23 | `margin_details` | Other Details | Section Break |  |  |  |  |  |  |  |
| 24 | `bank_guarantee_number` | Bank Guarantee Number | Data |  |  |  |  | ✓ |  |  |
| 25 | `name_of_beneficiary` | Name of Beneficiary | Data |  |  |  |  |  |  |  |
| 26 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `margin_money` | Margin Money | Currency |  |  |  |  |  |  |  |
| 28 | `charges` | Charges Incurred | Currency |  |  |  |  |  |  |  |
| 29 | `fixed_deposit_number` | Fixed Deposit Number | Data |  |  |  |  |  |  |  |
| 30 | `amended_from` | Amended From | Link | Bank Guarantee |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_guarantee.js`): hooks [validate]

### Bank Reconciliation Tool

*standalone · single — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 2 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 3 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `bank_statement_from_date` | From Date | Date |  |  |  |  |  |  |  |
| 5 | `bank_statement_to_date` | To Date | Date |  |  |  |  |  |  |  |
| 6 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `account_opening_balance` | Account Opening Balance | Currency | account_currency |  |  |  |  |  |  |
| 8 | `bank_statement_closing_balance` | Closing Balance | Currency | account_currency |  |  |  |  |  |  |
| 9 | `section_break_1` | Reconcile | Section Break |  |  |  |  |  |  |  |
| 10 | `reconciliation_tool_cards` |  | HTML |  |  |  |  |  |  |  |
| 11 | `reconciliation_tool_dt` |  | HTML |  |  |  |  |  |  |  |
| 12 | `no_bank_transactions` |  | HTML | <div class="text-muted text-center">No Matching Bank Transactions Found</div> |  |  |  |  |  |  |
| 13 | `from_reference_date` | From Reference Date | Date |  |  |  |  |  |  |  |
| 14 | `to_reference_date` | To Reference Date | Date |  |  |  |  |  |  |  |
| 15 | `filter_by_reference_date` | Filter by Reference Date | Check |  |  | 0 |  |  |  |  |
| 16 | `account_currency` | Account Currency | Link | Currency |  |  |  |  | ✓ |  |

- **Ported logic** (`services/accounts/controllers/bank_reconciliation_tool.js`): hooks [validate]

### Bank Statement Import

*standalone · tracked · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `format:Bank Statement Import on {creation}`
- Bring in a bank statement to match its lines against your books.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 2 | `bank_account` | Bank Account | Link | Bank Account | ✓ |  |  |  |  |  |
| 3 | `bank` | Bank | Link | Bank |  |  |  |  |  |  |
| 4 | `download_template` | Download Template | Button |  |  |  |  |  |  |  |
| 5 | `import_file` | Import File | Attach |  |  |  | ✓ |  |  |  |
| 6 | `import_preview` | Import Preview | HTML |  |  |  |  |  |  |  |
| 7 | `section_import_preview` | Preview | Section Break |  |  |  |  |  |  |  |
| 8 | `template_options` | Template Options | Code | JSON |  |  |  |  | ✓ |  |
| 9 | `import_log_section` | Import Log | Section Break |  |  |  |  |  |  |  |
| 10 | `import_log_preview` | Import Log Preview | HTML |  |  |  |  |  |  |  |
| 11 | `status` | Status | Select | Pending Success Partial Success Error |  | Pending |  |  | ✓ |  |
| 12 | `template_warnings` | Template Warnings | Code | JSON |  |  |  |  | ✓ |  |
| 13 | `import_warnings_section` | Import File Errors and Warnings | Section Break |  |  |  |  |  |  |  |
| 14 | `import_warnings` | Import Warnings | HTML |  |  |  |  |  |  |  |
| 15 | `show_failed_logs` | Show Failed Logs | Check |  |  | 0 |  |  |  |  |
| 16 | `html_5` |  | HTML | <h5 class="text-muted uppercase">Or</h5> |  |  |  |  |  |  |
| 17 | `google_sheets_url` | Import from Google Sheets | Data |  |  |  |  |  |  | Must be a publicly accessible Google Sheets URL and adding Bank Account column is necessary for importing via Google Sheets |
| 18 | `refresh_google_sheet` | Refresh Google Sheet | Button |  |  |  |  |  |  |  |
| 19 | `reference_doctype` | Document Type | Link | DocType | ✓ | Bank Transaction | ✓ |  | ✓ |  |
| 20 | `import_type` | Import Type | Select |  Insert New Records Update Existing Records | ✓ | Insert New Records | ✓ |  | ✓ |  |
| 21 | `submit_after_import` | Submit After Import | Check |  |  | 1 |  |  | ✓ |  |
| 22 | `mute_emails` | Don't Send Emails | Check |  |  | 1 |  |  | ✓ |  |
| 23 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `custom_delimiters` | Custom delimiters | Check |  |  | 0 |  |  |  |  |
| 25 | `delimiter_options` | Delimiter options | Data |  |  | ,;\t\| |  |  |  | If your CSV uses a different delimiter, add that character here, ensuring no spaces or additional characters are included. |
| 26 | `use_csv_sniffer` | Use CSV Sniffer | Check |  |  | 0 |  |  | ✓ |  |
| 27 | `import_mt940_fromat` | Import MT940 Format | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_statement_import.js`): hooks [validate]

### Bank Statement Import Log

*standalone · naming:Random — module Accounts, service `accounts`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bank_account` | Bank Account | Link | Bank Account | ✓ |  | ✓ |  |  |  |
| 2 | `number_of_transactions` | Number of Transactions | Int |  |  |  | ✓ |  |  |  |
| 3 | `closing_balance` | Closing Balance | Currency | currency |  |  | ✓ |  |  |  |
| 4 | `column_break_zhdv` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `start_date` | Start Date | Date |  |  |  | ✓ |  |  |  |
| 6 | `end_date` | End Date | Date |  |  |  | ✓ |  |  |  |
| 7 | `file` | File | Attach |  | ✓ |  |  |  |  |  |
| 8 | `statement_format_section` | Statement Format | Section Break |  |  |  |  |  |  |  |
| 9 | `detected_date_format` | Detected Date Format | Data |  |  |  |  |  |  |  |
| 10 | `detected_amount_format` | Detected Amount Format | Select | Separate columns for withdrawal and deposit Amount column has "CR"/"DR" values Amount column has positive/negative values Transaction type column has "CR"/"DR" values Transaction type column has "Deposit"/"Withdrawal" values Transaction type column has "C"/"D" values |  |  |  |  |  |  |
| 11 | `detected_header_index` | Detected Header Index | Int |  |  |  |  |  |  |  |
| 12 | `detected_transaction_starting_index` | Detected Transaction Starting Index | Int |  |  |  |  |  |  |  |
| 13 | `detected_transaction_ending_index` | Detected Transaction Ending Index | Int |  |  |  |  |  |  |  |
| 14 | `section_break_yulq` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `column_mapping` | Column Mapping | Table | Bank Statement Import Log Column Map |  |  |  |  |  |  |
| 16 | `pdf_tables` | PDF Tables | JSON |  |  |  |  |  |  | Per-table extraction data for PDF statements (rows, bbox, page image, column mapping). Edited via the banking app. |
| 17 | `status` | Status | Select | Not Started Completed |  | Not Started |  |  |  |  |
| 18 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 19 | `section_break_xomd` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `total_debits` | Total Debits | Currency | currency |  |  |  |  |  |  |
| 21 | `total_credits` | Total Credits | Currency | currency |  |  |  |  |  |  |
| 22 | `column_break_mydu` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `total_debit_transactions` | Total Debit Transactions | Int |  |  |  |  |  |  |  |
| 24 | `total_credit_transactions` | Total Credit Transactions | Int |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_statement_import_log.js`): hooks [validate]

### Bank Transaction

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A line from your bank statement, ready to be matched with a payment.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | ACC-BTN-.YYYY.- | ✓ | ACC-BTN-.YYYY.- |  |  |  |  |
| 2 | `date` | Date | Date |  |  |  |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `status` | Status | Select |  Pending Settled Unreconciled Reconciled Cancelled |  | Pending |  |  |  |  |
| 5 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 7 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 10 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 12 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `reference_number` | Reference Number | Small Text |  |  |  |  |  |  |  |
| 14 | `transaction_id` | Transaction ID | Data |  |  |  |  |  |  |  |
| 15 | `payment_entries` | Payment Entries | Table | Bank Transaction Payments |  |  |  |  |  |  |
| 16 | `section_break_18` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `allocated_amount` | Allocated Amount | Currency | currency |  |  |  |  |  |  |
| 18 | `amended_from` | Amended From | Link | Bank Transaction |  |  |  |  |  |  |
| 19 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `unallocated_amount` | Unallocated Amount | Currency | currency |  |  |  |  |  |  |
| 21 | `party_section` | Payment From / To | Section Break |  |  |  |  |  |  |  |
| 22 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 23 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 24 | `deposit` | Deposit | Currency | currency |  |  | ✓ |  |  |  |
| 25 | `withdrawal` | Withdrawal | Currency | currency |  |  | ✓ |  |  |  |
| 26 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `transaction_type` | Transaction Type | Data |  |  |  |  |  |  |  |
| 28 | `column_break_3czf` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `bank_party_name` | Party Name/Account Holder (Bank Statement) | Data |  |  |  |  |  |  |  |
| 30 | `bank_party_iban` | Party IBAN (Bank Statement) | Data | IBAN |  |  |  |  |  |  |
| 31 | `bank_party_account_number` | Party Account No. (Bank Statement) | Data |  |  |  |  |  |  |  |
| 32 | `column_break_oufv` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `extended_bank_statement_section` | Extended Bank Statement | Section Break |  |  |  |  |  |  |  |
| 34 | `included_fee` | Included Fee | Currency | currency |  |  |  |  |  |  |
| 35 | `excluded_fee` | Excluded Fee | Currency | currency |  |  |  |  |  | On save, the Excluded Fee will be converted to an Included Fee. |
| 36 | `is_rule_evaluated` | Is Rule Evaluated | Check |  |  | 0 |  |  |  |  |
| 37 | `matched_transaction_rule` | Matched Transaction Rule | Link | Bank Transaction Rule |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_transaction.js`): hooks [validate, onSubmit, onCancel]

### Bank Transaction Rule

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:rule_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `rule_name` | Rule Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `transaction_type` | Transaction Type | Select | Any Withdrawal Deposit | ✓ | Any |  |  |  |  |
| 3 | `min_amount` | Min Amount | Currency |  |  |  |  |  |  |  |
| 4 | `max_amount` | Max Amount | Currency |  |  |  |  |  |  |  |
| 5 | `column_break_zcez` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `rule_description` | Rule Description | Small Text |  |  |  |  |  |  |  |
| 7 | `section_break_licn` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `description_rules` | Description Rules | Table | Bank Transaction Rule Description Conditions | ✓ |  |  |  |  |  |
| 9 | `action_section` | Action | Section Break |  |  |  |  |  |  |  |
| 10 | `classify_as` | Classify As | Select | Bank Entry Payment Entry Transfer | ✓ |  |  |  |  |  |
| 11 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 12 | `column_break_jdyr` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 14 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 15 | `priority` | Priority | Int |  | ✓ |  |  |  |  |  |
| 16 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 17 | `bank_entry_type` | Bank Entry Type | Select | Single Account Multiple Accounts |  |  |  |  |  |  |
| 18 | `section_break_zdro` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `accounts` | Accounts | Table | Bank Transaction Rule Accounts |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bank_transaction_rule.js`): hooks [validate]

### Bisect Accounting Statements

*standalone · single — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `column_break_qxbi` |  | Column Break |  |  |  |  |  |  |  |
| 2 | `from_date` | From Date | Datetime |  |  |  |  |  |  |  |
| 3 | `to_date` | To Date | Datetime |  |  |  |  |  |  |  |
| 4 | `algorithm` | Algorithm | Select | BFS DFS |  | BFS |  |  |  |  |
| 5 | `column_break_iwny` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `current_node` | Current Node | Link | Bisect Nodes |  |  |  |  |  |  |
| 7 | `section_break_hmsy` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `current_from_date` |  | Datetime |  |  |  |  |  |  |  |
| 9 | `current_to_date` |  | Datetime |  |  |  |  |  |  |  |
| 10 | `column_break_uqyd` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_hbyo` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `p_l_summary` |  | Float |  |  |  |  |  |  |  |
| 13 | `b_s_summary` |  | Float |  |  |  |  |  |  |  |
| 14 | `difference` |  | Float |  |  |  |  |  |  |  |
| 15 | `column_break_aivo` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `column_break_gvwx` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 18 | `column_break_hcam` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `section_break_ngid` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `section_break_8ph9` |  | Section Break |  |  |  |  |  | ✓ |  |
| 21 | `bisect_heatmap` | Heatmap | HTML |  |  |  |  |  |  |  |
| 22 | `heading_cppb` | Profit and Loss Summary | Heading |  |  |  |  |  |  |  |
| 23 | `balance_sheet_summary` | Balance Sheet Summary | Heading |  |  |  |  |  |  |  |
| 24 | `difference_heading` | Difference | Heading |  |  |  |  |  |  |  |
| 25 | `bisecting_from` | Bisecting From | Heading |  |  |  |  |  |  |  |
| 26 | `bisecting_to` | Bisecting To | Heading |  |  |  |  |  |  |  |
| 27 | `section_break_cvfg` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bisect_accounting_statements.js`): hooks [validate]

### Bisect Nodes

*standalone · naming:Autoincrement — module Accounts, service `accounts`*
- **Naming:** `autoincrement`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `root` | Root | Link | Bisect Nodes |  |  |  |  |  |  |
| 2 | `left_child` | Left Child | Link | Bisect Nodes |  |  |  |  |  |  |
| 3 | `right_child` | Right Child | Link | Bisect Nodes |  |  |  |  |  |  |
| 4 | `period_from_date` | Period_from_date | Datetime |  |  |  |  |  |  |  |
| 5 | `period_to_date` | Period To Date | Datetime |  |  |  |  |  |  |  |
| 6 | `difference` | Difference | Float |  |  |  |  |  |  |  |
| 7 | `balance_sheet_summary` | Balance Sheet Summary | Float |  |  |  |  |  |  |  |
| 8 | `profit_loss_summary` | Profit and Loss Summary | Float |  |  |  |  |  |  |  |
| 9 | `generated` | Generated | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/bisect_nodes.js`): hooks [validate]

### Budget

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- How much a cost center or project may spend over a fiscal year.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `budget_against` | Budget Against | Select |  Cost Center Project | ✓ | Cost Center | ✓ |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 4 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `amended_from` | Amended From | Link | Budget |  |  |  |  |  |  |
| 7 | `section_break_6` | Control Action | Section Break |  |  |  |  |  |  |  |
| 8 | `applicable_on_material_request` | Applicable on Material Request | Check |  |  | 0 |  |  |  |  |
| 9 | `action_if_annual_budget_exceeded_on_mr` | Action if Annual Budget Exceeded on MR | Select |  Stop Warn Ignore |  | Stop |  |  |  |  |
| 10 | `action_if_accumulated_monthly_budget_exceeded_on_mr` | Action if Accumulated Monthly Budget Exceeded on MR | Select |  Stop Warn Ignore |  | Warn |  |  |  |  |
| 11 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `applicable_on_purchase_order` | Applicable on Purchase Order | Check |  |  | 0 |  |  |  |  |
| 13 | `action_if_annual_budget_exceeded_on_po` | Action if Annual Budget Exceeded on PO | Select |  Stop Warn Ignore |  | Stop |  |  |  |  |
| 14 | `action_if_accumulated_monthly_budget_exceeded_on_po` | Action if Accumulated Monthly Budget Exceeded on PO | Select |  Stop Warn Ignore |  | Warn |  |  |  |  |
| 15 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `applicable_on_booking_actual_expenses` | Applicable on booking actual expenses | Check |  |  | 0 |  |  |  |  |
| 17 | `action_if_annual_budget_exceeded` | Action if Annual Budget Exceeded on Actual | Select |  Stop Warn Ignore |  | Stop |  |  |  |  |
| 18 | `action_if_accumulated_monthly_budget_exceeded` | Action if Accumulated Monthly Budget Exceeded on Actual | Select |  Stop Warn Ignore |  | Warn |  |  |  |  |
| 19 | `naming_series` | Series | Select | BUDGET-.######## | ✓ | BUDGET-.######## |  |  |  |  |
| 20 | `control_action_for_cumulative_expense_section` | Control Action for Cumulative Expense | Section Break |  |  |  |  |  |  |  |
| 21 | `applicable_on_cumulative_expense` | Applicable on Cumulative Expense | Check |  |  | 0 |  |  |  | (Purchase Order + Material Request + Actual Expense) |
| 22 | `action_if_annual_exceeded_on_cumulative_expense` | Action if Anual Budget Exceeded on Cumulative Expense | Select |  Stop Warn Ignore |  |  |  |  |  |  |
| 23 | `action_if_accumulated_monthly_exceeded_on_cumulative_expense` | Action if Accumulative Monthly Budget Exceeded on Cumulative Expense | Select |  Stop Warn Ignore |  |  |  |  |  |  |
| 24 | `section_break_fpdt` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `budget_distribution` | Budget Distribution | Table | Budget Distribution |  |  |  |  |  |  |
| 26 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 27 | `budget_amount` | Budget Amount | Currency |  | ✓ |  |  |  |  |  |
| 28 | `section_break_kkan` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `revision_of` | Revision Of | Data |  |  |  |  |  |  |  |
| 30 | `commitment_version` | Commitment Version | Int |  |  | 0 |  |  | ✓ |  |
| 31 | `distribute_equally` | Distribute Equally | Check |  |  | 1 |  |  |  |  |
| 32 | `section_break_nwug` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `from_fiscal_year` | From Fiscal Year | Link | Fiscal Year | ✓ |  |  |  |  |  |
| 34 | `to_fiscal_year` | To Fiscal Year | Link | Fiscal Year | ✓ |  |  |  |  |  |
| 35 | `budget_start_date` | Budget Start Date | Date |  |  |  |  |  | ✓ |  |
| 36 | `budget_end_date` | Budget End Date | Date |  |  |  |  |  | ✓ |  |
| 37 | `distribution_frequency` | Distribution Frequency | Select | Monthly Quarterly Half-Yearly Yearly | ✓ | Monthly |  |  |  |  |
| 38 | `section_break_wkqb` |  | Section Break |  |  |  |  |  |  |  |
| 39 | `column_break_paum` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `column_break_nwor` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `budget_distribution_total` | Budget Distribution Total | Currency |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/budget.js`): hooks [validate, onSubmit, onCancel]

### Cashier Closing

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | POS-CLO- |  | POS-CLO- |  |  |  |  |
| 2 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 3 | `date` | Date | Date |  |  | Today |  |  |  |  |
| 4 | `from_time` | From Time | Time |  | ✓ |  |  |  |  |  |
| 5 | `time` | To Time | Time |  | ✓ |  |  |  |  |  |
| 6 | `expense` | Expense | Float |  |  | 0.00 |  |  |  |  |
| 7 | `custody` | Custody | Float |  |  | 0.00 |  |  |  |  |
| 8 | `returns` | Returns | Float |  |  | 0.00 |  |  |  |  |
| 9 | `outstanding_amount` | Outstanding Amount | Float |  |  | 0.00 |  |  |  |  |
| 10 | `payments` | Payments | Table | Cashier Closing Payments |  |  |  |  |  |  |
| 11 | `net_amount` | Net Amount | Float |  |  |  | ✓ |  |  |  |
| 12 | `amended_from` | Amended From | Link | Cashier Closing |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/cashier_closing.js`): hooks [validate]

### Chart of Accounts Importer

*standalone · single — module Accounts, service `accounts`*
- Bring in your chart of accounts from a spreadsheet.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `import_file` | Attach custom Chart of Accounts file | Attach |  |  |  |  |  |  |  |
| 3 | `chart_preview` | Chart Preview | Section Break |  |  |  |  |  |  |  |
| 4 | `chart_tree` | Chart Tree | HTML |  |  |  |  |  |  |  |
| 5 | `download_template` | Download Template | Button |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/chart_of_accounts_importer.js`): hooks [validate]

### Cheque Print Template

*standalone — module Accounts, service `accounts`*
- **Naming:** `field:bank_name`
- Where each detail goes when you print on your bank's cheque.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `settings` |  | HTML | <div> <h3> All dimensions in centimeter only </h3> </div> |  |  |  |  |  |  |
| 2 | `has_print_format` | Has Print Format | Check |  |  | 0 |  |  | ✓ |  |
| 3 | `print_format_creation` | Print Format Creation | Datetime |  |  |  |  |  | ✓ |  |
| 4 | `primary_settings` | Primary Settings | Section Break |  |  |  |  |  |  |  |
| 5 | `bank_name` | Bank Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 6 | `cheque_size` | Cheque Size | Select |  Regular A4 |  | Regular |  |  |  |  |
| 7 | `starting_position_from_top_edge` | Starting position from top edge | Float |  |  |  |  |  |  |  |
| 8 | `cheque_width` | Cheque Width | Float |  |  | 20.00 |  |  |  |  |
| 9 | `cheque_height` | Cheque Height | Float |  |  | 9.00 |  |  |  |  |
| 10 | `scanned_cheque` | Scanned Cheque | Attach |  |  |  |  |  |  |  |
| 11 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `is_account_payable` | Is Account Payable | Check |  |  | 1 |  |  |  |  |
| 13 | `acc_pay_dist_from_top_edge` | Distance from top edge | Float |  |  | 1.00 |  |  |  |  |
| 14 | `acc_pay_dist_from_left_edge` | Distance from left edge | Float |  |  | 9.00 |  |  |  |  |
| 15 | `message_to_show` | Message to show | Data |  |  | Acc. Payee |  |  |  |  |
| 16 | `date_and_payer_settings` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `date_settings` | Date Settings | HTML | <label class="control-label" style="margin-bottom: 0px;">Date Settings</label> |  |  |  |  |  |  |
| 18 | `date_dist_from_top_edge` | Distance from top edge | Float |  |  | 1.00 |  |  |  |  |
| 19 | `date_dist_from_left_edge` | Starting location from left edge | Float |  |  | 15.00 |  |  |  |  |
| 20 | `payer_settings` | Payer Settings | Column Break |  |  |  |  |  |  |  |
| 21 | `payer_name_from_top_edge` | Distance from top edge | Float |  |  | 2.00 |  |  |  |  |
| 22 | `payer_name_from_left_edge` | Starting location from left edge | Float |  |  | 3.00 |  |  |  |  |
| 23 | `amount_in_words_and_figure_settings` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `html_19` |  | HTML | <label class="control-label" style="margin-bottom: 0px;">Amount In Words</label> |  |  |  |  |  |  |
| 25 | `amt_in_words_from_top_edge` | Distance from top edge | Float |  |  | 3.00 |  |  |  |  |
| 26 | `amt_in_words_from_left_edge` | Starting location from left edge | Float |  |  | 4.00 |  |  |  |  |
| 27 | `amt_in_word_width` | Width of amount in word | Float |  |  | 15.00 |  |  |  |  |
| 28 | `amt_in_words_line_spacing` | Line spacing for amount in words | Float |  |  | 0.50 |  |  |  |  |
| 29 | `amount_in_figure` | Amount In Figure | Column Break |  |  |  |  |  |  |  |
| 30 | `amt_in_figures_from_top_edge` | Distance from top edge | Float |  |  | 3.50 |  |  |  |  |
| 31 | `amt_in_figures_from_left_edge` | Starting location from left edge | Float |  |  | 16.00 |  |  |  |  |
| 32 | `account_number_and_signatory_settings` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `account_no_settings` |  | HTML | <label class="control-label" style="margin-bottom: 0px;">Account Number Settings</label> |  |  |  |  |  |  |
| 34 | `acc_no_dist_from_top_edge` | Distance from top edge | Float |  |  | 5.00 |  |  |  |  |
| 35 | `acc_no_dist_from_left_edge` | Starting location from left edge | Float |  |  | 4.00 |  |  |  |  |
| 36 | `signatory_position` | Signatory Position | Column Break |  |  |  |  |  |  |  |
| 37 | `signatory_from_top_edge` | Distance from top edge | Float |  |  | 6.00 |  |  |  |  |
| 38 | `signatory_from_left_edge` | Starting location from left edge | Float |  |  | 15.00 |  |  |  |  |
| 39 | `preview` | Preview | Section Break |  |  |  |  |  |  |  |
| 40 | `cheque_print_preview` |  | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/cheque_print_template.js`): hooks [validate]

### Cost Center

*standalone · tree — module Accounts, service `accounts`*
- A part of your business you track income and expenses for, like a branch or product line.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Employee | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sb0` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `cost_center_name` | Cost Center Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `cost_center_number` | Cost Center Number | Data |  |  |  | ✓ |  |  |  |
| 4 | `parent_cost_center` | Parent Cost Center | Link | Cost Center | ✓ |  | ✓ |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 6 | `cb0` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `is_group` | Is Group | Check |  |  | 0 |  |  |  |  |
| 8 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 9 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 10 | `old_parent` | old_parent | Link | Cost Center |  |  |  |  | ✓ |  |
| 11 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/cost_center.js`): hooks [autoname, validate]

### Cost Center Allocation

*standalone · submittable · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `CC-ALLOC-.#####`
- Splits one cost center's amounts across others by percentage.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `main_cost_center` | Main Cost Center | Link | Cost Center | ✓ |  | ✓ |  |  |  |
| 2 | `valid_from` | Valid From | Date |  | ✓ | Today | ✓ |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 6 | `allocation_percentages` | Cost Center Allocation Percentages | Table | Cost Center Allocation Percentage | ✓ |  |  |  |  |  |
| 7 | `amended_from` | Amended From | Link | Cost Center Allocation |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/cost_center_allocation.js`): hooks [validate, onSubmit, onCancel]

### Coupon Code

*standalone · tracked · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:coupon_name`
- A code customers enter to get a discount from a pricing rule.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `coupon_name` | Coupon Name | Data |  | ✓ |  |  | ✓ |  | e.g. "Summer Holiday 2019 Offer 20" |
| 2 | `coupon_type` | Coupon Type | Select | Promotional Gift Card | ✓ |  | ✓ |  |  |  |
| 3 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `coupon_code` | Coupon Code | Data |  |  |  |  | ✓ |  | unique e.g. SAVE20  To be used to get discount |
| 6 | `pricing_rule` | Pricing Rule | Link | Pricing Rule |  |  |  |  |  |  |
| 7 | `uses` | Validity and Usage | Section Break |  |  |  |  |  |  |  |
| 8 | `valid_from` | Valid From | Date |  |  |  | ✓ |  |  |  |
| 9 | `valid_upto` | Valid Up To | Date |  |  |  |  |  |  |  |
| 10 | `maximum_use` | Maximum Use | Int |  |  |  |  |  |  |  |
| 11 | `used` | Used | Int |  |  | 0 |  |  |  |  |
| 12 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `description` | Coupon Description | Text Editor |  |  |  |  |  |  |  |
| 14 | `amended_from` | Amended From | Link | Coupon Code |  |  |  |  |  |  |
| 15 | `from_external_ecomm_platform` | From External Ecomm Platform | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/coupon_code.js`): hooks [validate]

### Currency Exchange Settings

*standalone · single · tracked — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `api_details_section` | API Details | Section Break |  |  |  |  |  |  |  |
| 2 | `api_endpoint` | API Endpoint | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `url` | Example URL | Data |  |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `help` | Help | HTML | <h3>Currency Exchange Settings Help</h3> <p>There are 3 variables that could be used within the endpoint, result key and in values of the parameter.</p> <p>Exchange rate between {from_currency} and {to_currency} on {transaction_date} is fetched by the API.</p> <p>Example: If your endpoint is exchange.com/2021-08-01, then, you will have to input exchange.com/{transaction_date}</p> |  |  |  |  |  |  |
| 6 | `section_break_2` | Request Parameters | Section Break |  |  |  |  |  |  |  |
| 7 | `req_params` | Parameters | Table | Currency Exchange Settings Details | ✓ |  |  |  |  |  |
| 8 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `result_key` | Result Key | Table | Currency Exchange Settings Result | ✓ |  |  |  |  |  |
| 10 | `service_provider` | Service Provider | Select | frankfurter.dev exchangerate.host frankfurter.dev - v2 Custom | ✓ |  |  |  |  |  |
| 11 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 12 | `access_key` | Access Key | Password |  |  |  |  |  |  |  |
| 13 | `use_http` | Use HTTP Protocol | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/currency_exchange_settings.js`): hooks [validate]

### Dunning

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A reminder to a customer about an overdue invoice.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | DUNN-.MM.-.YY.- |  | DUNN-.MM.-.YY.- |  |  |  |  |
| 3 | `customer_name` | Customer Name | Data |  |  |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `posting_date` | Date | Date |  | ✓ | Today |  |  |  |  |
| 6 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `dunning_type` | Dunning Type | Link | Dunning Type |  |  | ✓ |  |  |  |
| 8 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `dunning_fee` | Dunning Fee | Currency | currency |  |  |  |  |  |  |
| 10 | `section_break_12` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 13 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 14 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `amended_from` | Amended From | Link | Dunning |  |  |  |  |  |  |
| 16 | `body_text` | Body Text | Text Editor |  |  |  |  |  |  |  |
| 17 | `closing_text` | Closing Text | Text Editor |  |  |  |  |  |  |  |
| 18 | `posting_time` | Posting Time | Time |  |  |  |  |  |  |  |
| 19 | `rate_of_interest` | Rate of Interest (%) Yearly | Float |  |  | 0 |  |  |  |  |
| 20 | `address_and_contact_section` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 22 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 23 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 24 | `company_address_display` | Company Address Display | Text Editor |  |  |  |  |  |  |  |
| 25 | `contact_email` | Contact Email | Data | Email |  |  |  |  |  |  |
| 26 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 27 | `grand_total` | Grand Total | Currency | currency |  | 0 |  |  |  |  |
| 28 | `status` | Status | Select | Draft Resolved Unresolved Cancelled |  | Draft |  |  |  |  |
| 29 | `superseded_by` | Superseded By | Link | Dunning |  |  |  |  | ✓ |  |
| 30 | `income_account` | Income Account | Link | Account |  |  |  |  |  | For dunning fee and interest |
| 31 | `overdue_payments` | Overdue Payments | Table | Overdue Payment |  |  |  |  |  |  |
| 32 | `section_break_28` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `total_interest` | Total Interest | Currency | currency |  | 0 |  |  |  |  |
| 34 | `total_outstanding` | Total Outstanding | Currency | currency |  |  |  |  |  |  |
| 35 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 36 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 37 | `dunning_amount` | Dunning Amount | Currency | currency |  | 0 |  |  |  |  |
| 38 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 39 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 40 | `printing_settings_section` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 41 | `section_break_32` |  | Section Break |  |  |  |  |  |  |  |
| 42 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `spacer` | Spacer | Data |  |  |  |  |  | ✓ |  |
| 44 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `company_address` | Company Address | Link | Address |  |  |  |  |  |  |
| 46 | `section_break_9` | Currency | Section Break |  |  |  |  |  |  |  |
| 47 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 48 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `conversion_rate` | Conversion Rate | Float |  |  |  |  |  |  |  |
| 50 | `base_dunning_amount` | Dunning Amount (Company Currency) | Currency | Company:company:default_currency |  | 0 |  |  |  |  |
| 51 | `column_break_48` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 53 | `column_break_vodj` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `section_break_xban` |  | Section Break |  |  |  |  |  |  |  |
| 55 | `column_break_lqmf` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/dunning.js`): hooks [validate, onSubmit, onCancel]

### Dunning Type

*standalone · tracked · naming:By script — module Accounts, service `accounts`*
- The wording and fee for a kind of payment reminder.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `dunning_type` | Dunning Type | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `dunning_fee` | Dunning Fee | Currency |  |  |  | ✓ |  |  |  |
| 3 | `text_block_section` | Dunning Letter | Section Break |  |  |  |  |  |  | This section allows the user to set the Body and Closing text of the Dunning Letter for the Dunning Type based on language, which can be used in Print. |
| 4 | `dunning_letter_text` |  | Table | Dunning Letter Text |  |  |  |  |  |  |
| 5 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `rate_of_interest` | Rate of Interest (%) Yearly | Float |  |  |  | ✓ |  |  |  |
| 8 | `is_default` | Is Default | Check |  |  | 0 |  |  |  |  |
| 9 | `section_break_9` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 10 | `income_account` | Income Account | Link | Account |  |  |  |  |  |  |
| 11 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 12 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 14 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/dunning_type.js`): hooks [validate]

### Exchange Rate Revaluation

*standalone · submittable · tracked · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `ACC-ERR-.YYYY.-.#####`
- Restates foreign currency balances at today's exchange rate.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 4 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `get_entries` | Get Entries | Button |  |  |  |  |  |  |  |
| 6 | `accounts` | Exchange Rate Revaluation Account | Table | Exchange Rate Revaluation Account | ✓ |  |  |  |  |  |
| 7 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `amended_from` | Amended From | Link | Exchange Rate Revaluation |  |  |  |  |  |  |
| 9 | `gain_loss_unbooked` | Gain/Loss from Revaluation | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 10 | `gain_loss_booked` | Gain/Loss already booked | Currency | Company:company:default_currency |  |  |  |  |  | Gain/Loss accumulated in foreign currency account. Accounts with '0' balance in either Base or Account currency |
| 11 | `total_gain_loss` | Total Gain/Loss | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `rounding_loss_allowance` | Rounding Loss Allowance | Float |  |  | 0.05 |  |  |  | Only values between [0,1) are allowed. Like {0.00, 0.04, 0.09, ...} Ex: If allowance is set at 0.07, accounts that have balance of 0.07 in either of the currencies will be considered as zero balance account |

- **Ported logic** (`services/accounts/controllers/exchange_rate_revaluation.js`): hooks [validate, onSubmit, onCancel]

### Finance Book

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:finance_book_name`
- A separate set of books, for example to depreciate assets under another rule.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `finance_book_name` | Name | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/accounts/controllers/finance_book.js`): hooks [validate]

### Financial Report Template

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:template_name`
- The rows and formulas of a custom financial statement.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `template_name` | Template Name | Data |  | ✓ |  | ✓ | ✓ |  | Descriptive name for your template (e.g., 'Standard P&L', 'Detailed Balance Sheet') |
| 2 | `report_type` | Report Type | Select |  Profit and Loss Statement Balance Sheet Cash Flow Custom Financial Statement | ✓ |  | ✓ |  |  | Type of financial statement this template generates |
| 3 | `module` | Module (for Export) | Link | Module Def |  |  |  |  |  |  |
| 4 | `column_break_lvnq` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `section_break_fvlw` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `rows` | Report Line Items | Table | Financial Report Row |  |  |  |  |  |  |
| 7 | `disabled` | Disabled | Check |  |  | 0 |  |  |  | Disable template to prevent use in reports |

- **Ported logic** (`services/accounts/controllers/financial_report_template.js`): hooks [validate]

### Fiscal Year

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:year`
- The year your books are kept and closed for.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `year` | Year Name | Data |  | ✓ |  | ✓ | ✓ |  | For e.g. 2012, 2012-13 |
| 2 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 3 | `year_start_date` | Year Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `year_end_date` | Year End Date | Date |  | ✓ |  | ✓ |  |  |  |
| 5 | `companies` | Companies | Table | Fiscal Year Company |  |  |  |  |  |  |
| 6 | `auto_created` | Auto Created | Check |  |  | 0 |  |  | ✓ |  |
| 7 | `is_short_year` | Is Short/Long Year | Check |  |  | 0 |  |  |  | More/Less than 12 months. |

- **Ported logic** (`services/accounts/controllers/fiscal_year.js`): hooks [autoname, validate]

### GL Entry

*standalone · submittable · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  |  |  | ✓ |  |  |  |
| 2 | `transaction_date` | Transaction Date | Date |  |  |  | ✓ |  |  |  |
| 3 | `account` | Account | Link | Account |  |  | ✓ |  |  |  |
| 4 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 5 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 6 | `cost_center` | Cost Center | Link | Cost Center |  |  | ✓ |  |  |  |
| 7 | `debit` | Debit Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 8 | `credit` | Credit Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 9 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 10 | `debit_in_account_currency` | Debit Amount in Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 11 | `credit_in_account_currency` | Credit Amount in Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 12 | `against` | Against | Text |  |  |  |  |  |  |  |
| 13 | `against_voucher_type` | Against Voucher Type | Link | DocType |  |  |  |  |  |  |
| 14 | `against_voucher` | Against Voucher | Dynamic Link | against_voucher_type |  |  |  |  |  |  |
| 15 | `voucher_type` | Voucher Type | Link | DocType |  |  |  |  |  |  |
| 16 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  |  |  |  |  |
| 17 | `voucher_detail_no` | Voucher Detail No | Data |  |  |  |  |  |  |  |
| 18 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 19 | `remarks` | Remarks | Text |  |  |  |  |  |  |  |
| 20 | `is_opening` | Is Opening | Select | No Yes |  |  |  |  |  |  |
| 21 | `is_advance` | Is Advance | Select | No Yes |  |  |  |  |  |  |
| 22 | `fiscal_year` | Fiscal Year | Link | Fiscal Year |  |  |  |  |  |  |
| 23 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 24 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 25 | `due_date` | Due Date | Date |  |  |  |  |  |  |  |
| 26 | `is_cancelled` | Is Cancelled | Check |  |  | 0 |  |  |  |  |
| 27 | `transaction_currency` | Transaction Currency | Link | Currency |  |  |  |  |  |  |
| 28 | `transaction_exchange_rate` | Transaction Exchange Rate | Float |  |  |  |  |  |  |  |
| 29 | `debit_in_transaction_currency` | Debit Amount in Transaction Currency | Currency | transaction_currency |  |  |  |  |  |  |
| 30 | `credit_in_transaction_currency` | Credit Amount in Transaction Currency | Currency | transaction_currency |  |  |  |  |  |  |
| 31 | `voucher_subtype` | Voucher Subtype | Small Text |  |  |  |  |  |  |  |
| 32 | `dates_section` | Dates | Section Break |  |  |  |  |  |  |  |
| 33 | `column_break_avko` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `account_details_section` | Account Details | Section Break |  |  |  |  |  |  |  |
| 35 | `column_break_ifvf` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `transaction_details_section` | Transaction Details | Section Break |  |  |  |  |  |  |  |
| 37 | `amounts_section` | Amounts | Section Break |  |  |  |  |  |  |  |
| 38 | `column_break_dpsx` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `more_info_section` | More Info | Section Break |  |  |  |  |  |  |  |
| 40 | `column_break_bm1w` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `dimensions_section` | Dimensions | Section Break |  |  |  |  |  |  |  |
| 42 | `column_break_lmnm` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `column_break_8abq` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `debit_in_reporting_currency` | Debit Amount in Reporting Currency | Currency | Company:company:reporting_currency |  |  |  |  |  |  |
| 45 | `credit_in_reporting_currency` | Credit Amount in Reporting Currency | Currency | Company:company:reporting_currency |  |  |  |  |  |  |
| 46 | `reporting_currency_exchange_rate` | Reporting Currency Exchange Rate | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/gl_entry.js`): hooks [validate, beforeInsert]

### Invoice Discounting

*standalone · submittable · tracked — module Accounts, service `accounts`*
- **Naming:** `ACC-INV-DISC-.YYYY.-.#####`
- Raise money against unpaid sales invoices.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 2 | `loan_start_date` | Loan Start Date | Date |  |  |  |  |  |  |  |
| 3 | `loan_period` | Loan Period (Days) | Int |  |  |  |  |  |  |  |
| 4 | `loan_end_date` | Loan End Date | Date |  |  |  |  |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `status` | Status | Select | Draft Sanctioned Disbursed Settled Cancelled |  |  |  |  |  |  |
| 7 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 8 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `invoices` | Invoices | Table | Discounted Invoice | ✓ |  |  |  |  |  |
| 10 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `total_amount` | Total Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 12 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `bank_charges` | Bank Charges | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 14 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `short_term_loan` | Short Term Loan Account | Link | Account | ✓ |  |  |  |  |  |
| 16 | `bank_account` | Bank Account | Link | Account | ✓ |  |  |  |  |  |
| 17 | `bank_charges_account` | Bank Charges Account | Link | Account | ✓ |  |  |  |  |  |
| 18 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `accounts_receivable_credit` | Accounts Receivable Credit Account | Link | Account | ✓ |  |  |  |  |  |
| 20 | `accounts_receivable_discounted` | Accounts Receivable Discounted Account | Link | Account | ✓ |  |  |  |  |  |
| 21 | `accounts_receivable_unpaid` | Accounts Receivable Unpaid Account | Link | Account | ✓ |  |  |  |  |  |
| 22 | `amended_from` | Amended From | Link | Invoice Discounting |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/invoice_discounting.js`): hooks [validate, onSubmit, onCancel]

### Item Tax Template

*standalone · tracked — module Accounts, service `accounts`*
- Tax rates for items that are taxed differently from the rest.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Item Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `taxes` | Tax Rates | Table | Item Tax Template Detail | ✓ |  |  |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 6 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/item_tax_template.js`): hooks [autoname, validate]

### Journal Entry

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A direct entry in your books, for anything without its own form.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `entry_type_and_date` |  | Section Break | fa fa-flag |  |  |  |  |  |  |
| 2 | `title` | Title | Data |  |  |  |  |  | ✓ |  |
| 3 | `voucher_type` | Entry Type | Select | Journal Entry Inter Company Journal Entry Bank Entry Cash Entry Credit Card Entry Debit Note Credit Note Contra Entry Excise Entry Write Off Entry Opening Entry Depreciation Entry Asset Disposal Periodic Accounting Entry Exchange Rate Revaluation Exchange Gain Or Loss Deferred Revenue Deferred Expense | ✓ | Journal Entry | ✓ |  |  |  |
| 4 | `naming_series` | Series | Select | ACC-JV-.YYYY.- | ✓ |  |  |  |  |  |
| 5 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `posting_date` | Posting Date | Date |  | ✓ |  |  |  |  |  |
| 7 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 8 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 9 | `2_add_edit_gl_entries` |  | Section Break | fa fa-table |  |  |  |  |  |  |
| 10 | `accounts` | Accounting Entries | Table | Journal Entry Account | ✓ |  |  |  |  |  |
| 11 | `section_break99` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `cheque_no` | Reference Number | Data |  |  |  |  |  |  |  |
| 13 | `cheque_date` | Reference Date | Date |  |  |  |  |  |  |  |
| 14 | `user_remark` | User Remark | Small Text |  |  |  |  |  | ✓ |  |
| 15 | `total_debit` | Total Debit | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 16 | `total_credit` | Total Credit | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `difference` | Difference (Dr - Cr) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `get_balance` | Make Difference Entry | Button |  |  |  |  |  |  |  |
| 19 | `multi_currency` | Multi Currency | Check |  |  | 0 |  |  |  |  |
| 20 | `total_amount_currency` | Total Amount Currency | Link | Currency |  |  |  |  | ✓ |  |
| 21 | `total_amount` | Total Amount | Currency | total_amount_currency |  |  |  |  | ✓ |  |
| 22 | `total_amount_in_words` | Total Amount in Words | Data |  |  |  |  |  | ✓ |  |
| 23 | `reference` | Reference | Section Break | fa fa-pushpin |  |  |  |  |  |  |
| 24 | `clearance_date` | Clearance Date | Date |  |  |  |  |  |  |  |
| 25 | `remark` | Remark | Small Text |  |  |  |  |  |  |  |
| 26 | `inter_company_journal_entry_reference` | Inter Company Journal Entry Reference | Link | Journal Entry |  |  |  |  |  |  |
| 27 | `column_break98` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `bill_no` | Bill No | Data |  |  |  |  |  |  |  |
| 29 | `bill_date` | Bill Date | Date |  |  |  |  |  |  |  |
| 30 | `due_date` | Due Date | Date |  |  |  |  |  |  |  |
| 31 | `write_off` | Write Off | Section Break |  |  |  |  |  |  |  |
| 32 | `write_off_based_on` | Write Off Based On | Select | Accounts Receivable Accounts Payable |  | Accounts Receivable |  |  |  |  |
| 33 | `get_outstanding_invoices` | Get Outstanding Invoices | Button | get_outstanding_invoices |  |  |  |  |  |  |
| 34 | `column_break_30` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `write_off_amount` | Write Off Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 37 | `pay_to_recd_from` | Pay To / Recd From | Data |  |  |  |  |  |  |  |
| 38 | `column_break_35` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 40 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 41 | `addtional_info` | Additional Info | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 42 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 43 | `payment_order` | Payment Order | Link | Payment Order |  |  |  |  |  |  |
| 44 | `column_break3` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `is_opening` | Is Opening | Select | No Yes |  | No |  |  |  |  |
| 46 | `stock_entry` | Stock Entry | Link | Stock Entry |  |  |  |  |  |  |
| 47 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 48 | `amended_from` | Amended From | Link | Journal Entry |  |  |  |  |  |  |
| 49 | `from_template` | From Template | Link | Journal Entry Template |  |  |  |  |  |  |
| 50 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  |  |
| 51 | `apply_tds` | Consider for Tax Withholding  | Check |  |  | 0 |  |  |  |  |
| 52 | `reversal_of` | Reversal Of | Link | Journal Entry |  |  |  |  |  |  |
| 53 | `process_deferred_accounting` | Process Deferred Accounting | Link | Process Deferred Accounting |  |  |  |  |  |  |
| 54 | `is_system_generated` | Is System Generated | Check |  |  | 0 |  |  |  |  |
| 55 | `periodic_entry_difference_account` | Periodic Entry Difference Account | Link | Account |  |  |  |  |  |  |
| 56 | `section_break_tcvw` | Periodic Accounting | Section Break |  |  |  |  |  |  |  |
| 57 | `for_all_stock_asset_accounts` | For All Stock Asset Accounts | Check |  |  | 1 |  |  |  |  |
| 58 | `stock_asset_account` | Stock Asset Account | Link | Account |  |  |  |  |  |  |
| 59 | `column_break_wpau` |  | Column Break |  |  |  |  |  |  |  |
| 60 | `get_balance_for_periodic_accounting` | Get Balance | Button |  |  |  |  |  |  |  |
| 61 | `party_not_required` | Party Not Required | Check |  |  | 0 |  |  | ✓ |  |
| 62 | `section_tax_withholding_entry` |  | Section Break |  |  |  |  |  |  |  |
| 63 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  |  |  |  |  |
| 64 | `ignore_tax_withholding_threshold` | Ignore Tax Withholding Threshold | Check |  |  | 0 |  |  |  |  |
| 65 | `override_tax_withholding_entries` | Edit Tax Withholding Entries | Check |  |  | 0 |  |  |  |  |
| 66 | `tax_withholding_entries` | Tax Withholding Entries | Table | Tax Withholding Entry |  |  |  |  |  |  |
| 67 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 68 | `section_break_ouaq` |  | Section Break |  |  |  |  |  |  |  |
| 69 | `column_break_cixu` |  | Column Break |  |  |  |  |  |  |  |
| 70 | `column_break_oizh` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `column_break_isfa` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `tax_withholding_tab` | Tax Withholding | Tab Break |  |  |  |  |  |  |  |
| 73 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 74 | `custom_remark` | Custom Remark | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/journal_entry.js`): hooks [validate, onSubmit, onCancel]

### Journal Entry Template

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:template_title`
- A saved set of accounts to start journal entries from.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `voucher_type` | Journal Entry Type | Select | Journal Entry Inter Company Journal Entry Bank Entry Cash Entry Credit Card Entry Debit Note Credit Note Contra Entry Excise Entry Write Off Entry Opening Entry Depreciation Entry Exchange Rate Revaluation | ✓ |  | ✓ |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `is_opening` | Is Opening | Select | No Yes |  | No |  |  |  |  |
| 6 | `accounts` | Accounting Entries | Table | Journal Entry Template Account |  |  |  |  |  |  |
| 7 | `naming_series` | Series | Select |  | ✓ |  |  |  |  |  |
| 8 | `template_title` | Template Title | Data |  | ✓ |  |  | ✓ |  |  |
| 9 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `multi_currency` | Multi Currency | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/journal_entry_template.js`): hooks [validate]

### Ledger Health

*standalone · naming:Autoincrement — module Accounts, service `accounts`*
- **Naming:** `autoincrement`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `voucher_type` | Voucher Type | Data |  |  |  |  |  |  |  |
| 2 | `voucher_no` | Voucher No | Data |  |  |  |  |  |  |  |
| 3 | `debit_credit_mismatch` | Debit-Credit mismatch | Check |  |  | 0 |  |  |  |  |
| 4 | `checked_on` | Checked On | Datetime |  |  |  |  |  |  |  |
| 5 | `general_and_payment_ledger_mismatch` | General and Payment Ledger mismatch | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/ledger_health.js`): hooks [validate]

### Ledger Health Monitor

*standalone · single · tracked — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable_health_monitor` | Enable Health Monitor | Check |  |  | 0 |  |  |  |  |
| 2 | `monitor_section` | Configuration | Section Break |  |  |  |  |  |  |  |
| 3 | `debit_credit_mismatch` | Debit-Credit Mismatch | Check |  |  | 0 |  |  |  |  |
| 4 | `general_and_payment_ledger_mismatch` | Discrepancy between General and Payment Ledger | Check |  |  | 0 |  |  |  |  |
| 5 | `monitor_for_last_x_days` | Monitor for Last 'X' days | Int |  | ✓ | 60 | ✓ |  |  |  |
| 6 | `section_break_xdsp` | Companies | Section Break |  |  |  |  |  |  |  |
| 7 | `companies` |  | Table | Ledger Health Monitor Company |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/ledger_health_monitor.js`): hooks [validate]

### Ledger Merge

*standalone · tracked · naming:Expression — module Accounts, service `accounts`*
- **Naming:** `format:{account_name} merger on {creation}`
- Combine two or more accounts into one.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  |  |  |  |  |
| 2 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `merge_accounts` | Accounts to Merge | Table | Ledger Merge Accounts | ✓ |  |  |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `status` | Status | Select | Pending Success Partial Success Error |  |  | ✓ |  |  |  |
| 8 | `root_type` | Root Type | Select |  Asset Liability Income Expense Equity | ✓ |  |  |  |  |  |
| 9 | `account_name` | Account Name | Data |  | ✓ |  |  |  |  |  |
| 10 | `is_group` | Is Group | Check |  |  | 0 |  |  |  |  |
| 11 | `account_type` | Account Type | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/ledger_merge.js`): hooks [validate, onSubmit, onCancel]

### Loyalty Point Entry

*standalone · tracked — module Accounts, service `accounts`*
- Points a customer earned or spent under a loyalty program.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `loyalty_program` | Loyalty Program | Link | Loyalty Program | ✓ |  |  |  |  |  |
| 2 | `loyalty_program_tier` | Loyalty Program Tier | Data |  |  |  |  |  |  |  |
| 3 | `customer` | Customer | Link | Customer | ✓ |  | ✓ |  |  |  |
| 4 | `redeem_against` | Redeem Against | Link | Loyalty Point Entry |  |  |  |  |  |  |
| 5 | `loyalty_points` | Loyalty Points | Int |  | ✓ |  | ✓ |  |  |  |
| 6 | `purchase_amount` | Purchase Amount | Currency |  |  |  |  |  |  |  |
| 7 | `expiry_date` | Expiry Date | Date |  | ✓ |  | ✓ |  |  |  |
| 8 | `posting_date` | Posting Date | Date |  | ✓ |  |  |  |  |  |
| 9 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 10 | `invoice_type` | Invoice Type | Link | DocType | ✓ |  |  |  |  |  |
| 11 | `invoice` | Invoice | Dynamic Link | invoice_type |  |  | ✓ |  |  |  |
| 12 | `discretionary_reason` | Discretionary Reason | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/loyalty_point_entry.js`): hooks [validate]

### Loyalty Program

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:loyalty_program_name`
- Rewards customers with points they can spend on later purchases.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `loyalty_program_name` | Loyalty Program Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `loyalty_program_type` | Loyalty Program Type | Select | Single Tier Program Multiple Tier Program |  |  |  |  |  |  |
| 3 | `from_date` | From Date | Date |  | ✓ |  |  |  |  |  |
| 4 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 5 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 7 | `customer_territory` | Customer Territory | Link | Territory |  |  |  |  |  |  |
| 8 | `auto_opt_in` | Auto Opt In (For all customers) | Check |  |  | 0 |  |  |  |  |
| 9 | `rules` | Collection Tier | Section Break |  |  |  |  |  |  |  |
| 10 | `collection_rules` | Collection Rules | Table | Loyalty Program Collection | ✓ |  |  |  |  |  |
| 11 | `redemption` | Redemption | Section Break |  |  |  |  |  |  |  |
| 12 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  | 1 Loyalty Points = How much base currency? |
| 13 | `expiry_duration` | Expiry Duration (in days) | Int |  |  |  |  |  |  |  |
| 14 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 16 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 17 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 18 | `help_section` | Help Section | Section Break |  |  |  |  |  |  |  |
| 19 | `loyalty_program_help` | Loyalty Program Help | HTML |  |  |  |  |  |  |  |
| 20 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 21 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `project` | Project | Link | Project |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/loyalty_program.js`): hooks [validate]

### Mode of Payment

*standalone — module Accounts, service `accounts`*
- **Naming:** `field:mode_of_payment`
- A way you pay or get paid, like cash, bank transfer or card.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `mode_of_payment` | Mode of Payment | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `type` | Type | Select | Cash Bank General Phone |  |  |  |  |  |  |
| 3 | `accounts` | Accounts | Table | Mode of Payment Account |  |  |  |  |  |  |
| 4 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/mode_of_payment.js`): hooks [validate]

### Monthly Distribution

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:distribution_id`
- Spreads a yearly budget or target across months for seasonal businesses.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `distribution_id` | Distribution Name | Data |  | ✓ |  | ✓ | ✓ |  | Name of the Monthly Distribution |
| 2 | `fiscal_year` | Fiscal Year | Link | Fiscal Year |  |  | ✓ |  |  |  |
| 3 | `percentages` | Monthly Distribution Percentages | Table | Monthly Distribution Percentage |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/monthly_distribution.js`): hooks [validate]

### Opening Invoice Creation Tool

*standalone · single · tracked — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `create_missing_party` | Create Missing Party | Check |  |  | 0 |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `invoice_type` | Invoice Type | Select | Sales Purchase | ✓ |  | ✓ |  |  |  |
| 5 | `section_break_4` | Invoices | Section Break |  |  |  |  |  |  |  |
| 6 | `invoices` |  | Table | Opening Invoice Creation Tool Item | ✓ |  |  |  |  |  |
| 7 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 8 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 9 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 10 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_ynel` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/opening_invoice_creation_tool.js`): hooks [validate]

### Party Link

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `ACC-PT-LNK-.###.`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `primary_role` | Primary Role | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `secondary_role` | Secondary Role | Link | DocType |  |  |  |  |  |  |
| 4 | `primary_party` | Primary Party | Dynamic Link | primary_role |  |  |  |  |  |  |
| 5 | `secondary_party` | Secondary Party | Dynamic Link | secondary_role |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/party_link.js`): hooks [validate]

### Payment Entry

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- Money you received or paid, matched against invoices.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type_of_payment` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | ACC-PAY-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `payment_type` | Payment Type | Select | Receive Pay Internal Transfer | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 8 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 9 | `mode_of_payment_type` | Mode of Payment Type | Data |  |  |  |  |  | ✓ |  |
| 10 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 11 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 12 | `party_name` | Party Name | Data |  |  |  |  |  |  |  |
| 13 | `contact_person` | Contact | Link | Contact |  |  |  |  |  |  |
| 14 | `contact_email` | Email | Data | Email |  |  |  |  |  |  |
| 15 | `payment_accounts_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 16 | `paid_from` | Account Paid From | Link | Account | ✓ |  | ✓ |  |  |  |
| 17 | `paid_from_account_currency` | Account Currency (From) | Link | Currency | ✓ |  |  |  |  |  |
| 18 | `paid_from_bank_account` | Bank Account (From) | Link | Bank Account |  |  |  |  |  |  |
| 19 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `paid_to` | Account Paid To | Link | Account | ✓ |  | ✓ |  |  |  |
| 21 | `paid_to_account_currency` | Account Currency (To) | Link | Currency | ✓ |  |  |  |  |  |
| 22 | `paid_to_bank_account` | Bank Account (To) | Link | Bank Account |  |  |  |  |  |  |
| 23 | `payment_amounts_section` | Payment Details | Section Break |  |  |  |  |  |  |  |
| 24 | `paid_amount` | Paid Amount | Currency | paid_from_account_currency | ✓ |  | ✓ |  |  |  |
| 25 | `source_exchange_rate` | Source Exchange Rate | Float |  | ✓ |  |  |  |  |  |
| 26 | `base_paid_amount` | Paid Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 27 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `received_amount` | Received Amount | Currency | paid_to_account_currency | ✓ |  |  |  |  |  |
| 29 | `target_exchange_rate` | Target Exchange Rate | Float |  | ✓ |  |  |  |  |  |
| 30 | `base_received_amount` | Received Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 31 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 32 | `references` | Payment References | Table | Payment Entry Reference |  |  |  |  |  |  |
| 33 | `section_break_34` | Adjustments and Deductions | Section Break |  |  |  |  |  |  |  |
| 34 | `total_allocated_amount` | Total Allocated Amount | Currency |  |  |  |  |  |  |  |
| 35 | `base_total_allocated_amount` | Total Allocated Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `column_break_36` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `unallocated_amount` | Unallocated Amount | Currency |  |  |  |  |  |  | Not matched to any invoice or order, so it stays on the party's account as an advance until you allocate it. |
| 38 | `difference_amount` | Difference Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  | Must be zero to submit. Use Write Off Difference Amount, or add a row under Deductions or Loss. |
| 39 | `write_off_difference_amount` | Write Off Difference Amount | Button |  |  |  |  |  |  |  |
| 40 | `deductions` | Payment Deductions or Loss | Table | Payment Entry Deduction |  |  |  |  |  | Bank charges, discounts or rounding that make up the difference between the amount paid and the invoices settled. Each row is booked to its own account. |
| 41 | `reference_no` | Cheque/Reference No | Data |  |  |  |  |  |  | Cheque Number, UTR or Bank Transaction ID. |
| 42 | `reference_date` | Cheque/Reference Date | Date |  |  |  |  |  |  |  |
| 43 | `clearance_date` | Clearance Date | Date |  |  |  |  |  |  | Date the payment cleared in the bank. Set from Bank Clearance or the Bank Reconciliation Tool. |
| 44 | `section_break_12` | Other Details | Section Break |  |  |  |  |  |  |  |
| 45 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 46 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 47 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 49 | `print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 50 | `bank` | Bank | Read Only |  |  |  |  |  |  | Fetched from the Company Bank Account. |
| 51 | `bank_account_no` | Bank Account No | Read Only |  |  |  |  |  |  | Fetched from the Company Bank Account. |
| 52 | `payment_order` | Payment Order | Link | Payment Order |  |  |  |  |  |  |
| 53 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 54 | `amended_from` | Amended From | Link | Payment Entry |  |  |  |  |  |  |
| 55 | `title` | Title | Data |  |  |  |  |  | ✓ |  |
| 56 | `bank_account` | Company Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 57 | `party_bank_account` | Party Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 58 | `payment_order_status` | Payment Order Status | Select | Initiated Payment Ordered |  |  |  |  | ✓ |  |
| 59 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 60 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `status` | Status | Select |  Draft Submitted Cancelled |  | Draft |  |  | ✓ |  |
| 62 | `custom_remarks` | Custom Remarks | Check |  |  | 0 |  |  |  | Enable to write your own remarks. Otherwise, remarks are generated automatically on save. |
| 63 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  |  |
| 64 | `taxes_and_charges_section` | Taxes and Charges | Section Break |  |  |  |  |  |  | Taxes and charges that apply to this payment, such as tax on an advance. |
| 65 | `purchase_taxes_and_charges_template` | Purchase Taxes and Charges Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 66 | `sales_taxes_and_charges_template` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 67 | `taxes` | Advance Taxes and Charges | Table | Advance Taxes and Charges |  |  |  |  |  |  |
| 68 | `section_break_60` |  | Section Break |  |  |  |  |  |  |  |
| 69 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 70 | `column_break_61` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `total_taxes_and_charges` | Total Taxes and Charges | Currency |  |  |  |  |  |  |  |
| 72 | `paid_amount_after_tax` | Paid Amount After Tax | Currency | paid_from_account_currency |  |  |  |  |  |  |
| 73 | `base_paid_amount_after_tax` | Paid Amount After Tax (Company Currency) | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 74 | `received_amount_after_tax` | Received Amount After Tax | Currency | paid_to_account_currency |  |  |  |  |  |  |
| 75 | `base_received_amount_after_tax` | Received Amount After Tax (Company Currency) | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 76 | `paid_from_account_type` | Paid From Account Type | Data |  |  |  |  |  | ✓ |  |
| 77 | `paid_to_account_type` | Paid To Account Type | Data |  |  |  |  |  | ✓ |  |
| 78 | `get_outstanding_invoices` | Get Outstanding Invoices | Button |  |  |  |  |  | ✓ |  |
| 79 | `get_outstanding_orders` | Get Outstanding Orders | Button |  |  |  |  |  | ✓ |  |
| 80 | `book_advance_payments_in_separate_party_account` | Book Advance Payments in Separate Party Account | Check |  |  | 0 |  |  |  | Enabled when the Company books advances in a separate account and this payment is an advance. |
| 81 | `base_in_words` | In Words (Company Currency) | Small Text |  |  |  |  |  |  |  |
| 82 | `in_words` | In Words | Small Text |  |  |  |  |  |  |  |
| 83 | `reconcile_on_advance_payment_date` | Reconcile on Advance Payment Date | Check |  |  | 0 |  |  | ✓ |  |
| 84 | `is_opening` | Is Opening | Select | No Yes |  | No |  |  |  | Set to Yes only for an advance entered as part of your opening balances. |
| 85 | `apply_tds` | Consider for Tax Withholding | Check |  |  | 0 |  |  |  | Applies only to the advance part of this payment: the unallocated amount and any amount allocated to orders. |
| 86 | `section_tax_withholding_entry` |  | Section Break |  |  |  |  |  |  |  |
| 87 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  |  |  |  | Selects which rates of the Tax Withholding Category apply. Leave empty to use the rates that have no group. |
| 88 | `ignore_tax_withholding_threshold` | Ignore Tax Withholding Threshold | Check |  |  | 0 |  |  |  |  |
| 89 | `tax_withholding_entries` | Tax Withholding Entries | Table | Tax Withholding Entry |  |  |  |  |  |  |
| 90 | `override_tax_withholding_entries` | Edit Tax Withholding Entries | Check |  |  | 0 |  |  |  | Enable to edit the entries below manually. Otherwise, they are calculated automatically on save. |
| 91 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 92 | `payment_term_discounts_calculated` | Payment Term Discounts Calculated | Check |  |  | 0 |  |  | ✓ |  |
| 93 | `references_totals_section` |  | Section Break |  |  |  |  |  |  |  |
| 94 | `total_outstanding_amount` | Total Outstanding | Currency |  |  |  |  |  |  |  |
| 95 | `payment_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 96 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 97 | `column_break_allocation` |  | Column Break |  |  |  |  |  |  |  |
| 98 | `taxes_tab` | Taxes | Tab Break |  |  |  |  |  |  |  |
| 99 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 100 | `remarks_section` | Remarks | Section Break |  |  |  |  |  |  |  |
| 101 | `print_settings_section` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 102 | `column_break_print` |  | Column Break |  |  |  |  |  |  |  |
| 103 | `tax_withholding_section` | Tax Withholding | Section Break |  |  |  |  |  |  |  |
| 104 | `column_break_tax_withholding_entry` |  | Column Break |  |  |  |  |  |  |  |
| 105 | `tax_withholding_entries_section` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/payment_entry.js`): hooks [validate, onSubmit, onCancel]

### Payment Ledger Entry

*standalone · submittable — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  |  |  |  |  |  |  |
| 2 | `account_type` | Account Type | Select | Receivable Payable |  |  |  |  |  |  |
| 3 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 4 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 5 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 6 | `voucher_type` | Voucher Type | Link | DocType |  |  |  |  |  |  |
| 7 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  | ✓ |  |  |  |
| 8 | `against_voucher_type` | Against Voucher Type | Link | DocType |  |  |  |  |  |  |
| 9 | `against_voucher_no` | Against Voucher No | Dynamic Link | against_voucher_type |  |  | ✓ |  |  |  |
| 10 | `amount` | Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 11 | `account_currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 12 | `amount_in_account_currency` | Amount in Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 13 | `delinked` | DeLinked | Check |  |  | 0 | ✓ |  |  |  |
| 14 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 15 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 16 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 17 | `due_date` | Due Date | Date |  |  |  |  |  |  |  |
| 18 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 19 | `remarks` | Remarks | Text |  |  |  |  |  |  |  |
| 20 | `voucher_detail_no` | Voucher Detail No | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/payment_ledger_entry.js`): hooks [validate]

### Payment Order

*standalone · submittable · tracked — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A batch of payments to send to your bank.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | PMO- | ✓ | PMO- |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `posting_date` | Posting Date | Date |  |  | Today | ✓ |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `references` | Payment Order Reference | Table | Payment Order Reference | ✓ |  |  |  |  |  |
| 7 | `amended_from` | Amended From | Link | Payment Order |  |  |  |  |  |  |
| 8 | `payment_order_type` | Payment Order Type | Select |  Payment Request Payment Entry | ✓ |  |  |  |  |  |
| 9 | `status` | Status | Select | Draft Pending Partially Paid Completed Cancelled |  | Draft |  |  | ✓ |  |
| 10 | `company_bank_account` | Company Bank Account | Link | Bank Account | ✓ |  |  |  |  |  |
| 11 | `company_bank` | Bank | Link | Bank |  |  | ✓ |  |  |  |
| 12 | `account` | Account | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/payment_order.js`): hooks [validate, onSubmit, onCancel]

### Payment Reconciliation

*standalone · single — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 2 | `party_type` | Party Type | Link | DocType | ✓ |  |  |  |  |  |
| 3 | `party` | Party | Dynamic Link | party_type | ✓ |  |  |  |  |  |
| 4 | `receivable_payable_account` | Receivable / Payable Account | Link | Account | ✓ |  |  |  |  |  |
| 5 | `currency` | Currency | Link | Currency |  |  |  |  | ✓ |  |
| 6 | `bank_cash_account` | Bank / Cash Account | Link | Account |  |  | ✓ |  |  | This filter will be applied to Journal Entry. |
| 7 | `col_break1` | Filters | Section Break |  |  |  |  |  |  |  |
| 8 | `sec_break1` | Unreconciled Entries | Section Break |  |  |  |  |  |  | If you need to reconcile particular transactions against each other, then please select accordingly. If not, all the transactions will be allocated in FIFO order. |
| 9 | `payments` | Payments | Table | Payment Reconciliation Payment |  |  |  |  |  |  |
| 10 | `totals_section` | Totals | Section Break |  |  |  |  |  |  |  |
| 11 | `total_invoice_amount` | Total Invoice Amount | Currency | currency |  |  |  |  |  |  |
| 12 | `column_break_totals_1` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `total_payment_amount` | Total Payment Amount | Currency | currency |  |  |  |  |  |  |
| 14 | `column_break_totals_2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `difference_amount` | Difference Amount | Currency | currency |  |  |  |  |  |  |
| 16 | `sec_break2` | Allocated Entries | Section Break |  |  |  |  |  |  |  |
| 17 | `invoices` | Invoices | Table | Payment Reconciliation Invoice |  |  |  |  |  |  |
| 18 | `allocation` | Allocation | Table | Payment Reconciliation Allocation |  |  |  |  |  |  |
| 19 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `from_invoice_date` | From Invoice Date | Date |  |  |  | ✓ |  |  |  |
| 21 | `to_invoice_date` | To Invoice Date | Date |  |  |  | ✓ |  |  |  |
| 22 | `minimum_invoice_amount` | Minimum Invoice Amount | Currency |  |  |  |  |  |  |  |
| 23 | `invoice_limit` | Invoice Limit | Int |  |  | 50 |  |  |  | System will fetch all the entries if limit value is zero. |
| 24 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `from_payment_date` | From Payment Date | Date |  |  |  |  |  |  |  |
| 26 | `to_payment_date` | To Payment Date | Date |  |  |  |  |  |  |  |
| 27 | `minimum_payment_amount` | Minimum Payment Amount | Currency |  |  |  |  |  |  |  |
| 28 | `maximum_payment_amount` | Maximum Payment Amount | Currency |  |  |  |  |  |  |  |
| 29 | `payment_limit` | Payment Limit | Int |  |  | 50 |  |  |  | System will fetch all the entries if limit value is zero. |
| 30 | `maximum_invoice_amount` | Maximum Invoice Amount | Currency |  |  |  |  |  |  |  |
| 31 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 33 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 34 | `default_advance_account` | Default Advance Account | Link | Account |  |  |  |  |  | Only 'Payment Entries' made against this advance account are supported. |
| 35 | `invoice_name` | Filter on Invoice | Data |  |  |  |  |  |  |  |
| 36 | `payment_name` | Filter on Payment | Data |  |  |  |  |  |  |  |
| 37 | `accounting_dimensions_section` | Accounting Dimensions Filter | Section Break |  |  |  |  |  |  |  |
| 38 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/payment_reconciliation.js`): hooks [validate, onSubmit]

### Payment Request

*standalone · submittable · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- Ask a customer to pay, by email with a payment link.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_request_type` | Payment Request Type | Select | Outward Inward | ✓ | Inward |  |  |  |  |
| 2 | `transaction_date` | Transaction Date | Date |  |  | Today |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `naming_series` | Series | Select | ACC-PRQ-.YYYY.- | ✓ |  | ✓ |  |  |  |
| 5 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 6 | `party_details` | Party Details | Section Break |  |  |  |  |  |  |  |
| 7 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 8 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 9 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `reference_doctype` | Reference Doctype | Link | DocType |  |  |  |  |  |  |
| 11 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 12 | `transaction_details` | Transaction Details | Section Break |  |  |  |  |  |  |  |
| 13 | `grand_total` | Amount | Currency | currency | ✓ |  |  |  |  | Amount in transaction currency |
| 14 | `is_a_subscription` | Is a Subscription | Check |  |  | 0 |  |  |  | Charges the customer automatically every billing period. Untick to collect only this payment. Works with Stripe. |
| 15 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `currency` | Transaction Currency | Link | Currency |  |  |  |  |  |  |
| 17 | `subscription_section` | Subscription | Section Break |  |  |  |  |  |  |  |
| 18 | `subscription_plans` | Subscription Plans | Table | Subscription Plan Detail |  |  |  |  |  |  |
| 19 | `bank_account_details` | Bank Details | Section Break |  |  |  |  |  |  |  |
| 20 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 21 | `bank` | Bank | Link | Bank |  |  |  |  |  |  |
| 22 | `bank_account_no` | Bank Account No | Read Only |  |  |  |  |  |  |  |
| 23 | `account` | Account | Read Only |  |  |  |  |  |  |  |
| 24 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `iban` | IBAN | Read Only | IBAN |  |  |  |  |  |  |
| 26 | `branch_code` | Branch Code | Read Only |  |  |  |  |  |  |  |
| 27 | `swift_number` | SWIFT Number | Read Only |  |  |  |  |  |  |  |
| 28 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 29 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 30 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 32 | `recipient_and_message` | Email Details | Section Break |  |  |  |  |  |  |  |
| 33 | `print_format` | Attachment Print Format | Link | Print Format |  |  |  |  |  | Layout of the invoice or order PDF attached to the email. Leave empty to use its default print format. |
| 34 | `email_to` | To | Data |  |  |  |  |  |  |  |
| 35 | `subject` | Subject | Data |  |  |  |  |  |  |  |
| 36 | `status` | Status | Select |  Draft Requested Initiated Partially Paid Payment Ordered Paid Failed Cancelled |  | Draft |  |  | ✓ |  |
| 37 | `make_sales_invoice` | Make Sales Invoice | Check |  |  | 0 |  |  | ✓ |  |
| 38 | `message` | Message | Text |  |  |  |  |  |  |  |
| 39 | `message_examples` | Message Examples | HTML | <pre><h5>Message Example</h5>  &lt;p&gt;Dear {{ doc.contact_display }},&lt;/p&gt;  &lt;p&gt;Requesting payment of {{ payment_request.get_formatted("grand_total") }} for {{ doc.doctype }} {{ doc.name }}.&lt;/p&gt;  When paid through a payment gateway: &lt;a href="{{ payment_url }}"&gt;Click here to pay&lt;/a&gt;  When paid into a bank account: {{ bank_details }}  </pre>  |  |  |  |  |  |  |
| 40 | `mute_email` | Mute Email | Check |  |  | 0 |  |  |  | Submit without emailing the customer. The email can be sent later from the form. |
| 41 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 42 | `amended_from` | Amended From | Link | Payment Request |  |  |  |  |  |  |
| 43 | `failed_reason` | Reason for Failure | Data |  |  |  |  |  | ✓ |  |
| 44 | `outstanding_amount` | Outstanding Amount | Currency | party_account_currency |  |  |  |  |  |  |
| 45 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 46 | `party_account_currency` | Party Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 47 | `party_name` | Party Name | Data |  |  |  |  |  |  |  |
| 48 | `payment_reference_section` |  | Section Break |  |  |  |  |  |  |  |
| 49 | `payment_reference` | Payment Terms | Table | Payment Reference |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/payment_request.js`): hooks [validate, onSubmit, onCancel]

### Payment Term

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:payment_term_name`
- When part of an invoice is due, like 50% in 30 days.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_term_name` | Payment Term Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `invoice_portion` | Invoice Portion (%) | Float |  |  |  |  |  |  |  |
| 3 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `due_date_based_on` | Due Date Based On | Select | Day(s) after invoice date Day(s) after the end of the invoice month Month(s) after the end of the invoice month |  |  |  |  |  |  |
| 6 | `credit_days` | Credit Days | Int |  |  |  |  |  |  |  |
| 7 | `credit_months` | Credit Months | Int |  |  |  |  |  |  |  |
| 8 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 10 | `section_break_8` | Discount Settings | Section Break |  |  |  |  |  |  |  |
| 11 | `discount_type` | Discount Type | Select | Percentage Amount |  | Percentage |  |  |  |  |
| 12 | `discount` | Discount | Float |  |  |  |  |  |  |  |
| 13 | `discount_validity_based_on` | Discount Validity Based On | Select | Day(s) after invoice date Day(s) after the end of the invoice month Month(s) after the end of the invoice month |  | Day(s) after invoice date |  |  |  |  |
| 14 | `discount_validity` | Discount Validity | Int |  |  |  |  |  |  |  |
| 15 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/payment_term.js`): hooks [validate]

### Payment Terms Template

*standalone · tracked · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:template_name`
- A set of payment terms to apply to invoices and orders.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `template_name` | Template Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `terms` | Payment Terms | Table | Payment Terms Template Detail | ✓ |  |  |  |  |  |
| 3 | `allocate_payment_based_on_payment_terms` | Allocate Payment Based On Payment Terms | Check |  |  | 0 |  |  |  | If this checkbox is checked, paid amount will be splitted and allocated as per the amounts in payment schedule against each payment term |

- **Ported logic** (`services/accounts/controllers/payment_terms_template.js`): hooks [validate]

### Pegged Currencies

*standalone · single — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `pegged_currencies_item_section` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `pegged_currency_item` |  | Table | Pegged Currency Details |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/pegged_currencies.js`): hooks [validate]

### Period Closing Voucher

*standalone · submittable · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `ACC-PCV-.YYYY.-.#####`
- Closes a fiscal year by moving its profit or loss to equity.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `transaction_date` | Transaction Date | Date |  |  | Today |  |  |  |  |
| 2 | `fiscal_year` | Fiscal Year | Link | Fiscal Year | ✓ |  | ✓ |  |  |  |
| 3 | `amended_from` | Amended From | Link | Period Closing Voucher |  |  |  |  |  |  |
| 4 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 5 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `closing_account_head` | Closing Account Head | Link | Account | ✓ |  |  |  |  | The account head under Liability or Equity, in which Profit/Loss will be booked |
| 7 | `stock_value_difference` | Accepted Stock Value Difference | Currency | Company:company:default_currency |  |  |  |  |  | Difference between the Stock Asset accounts balance and the Stock Balance value accepted while submitting |
| 8 | `remarks` | Remarks | Small Text |  | ✓ |  |  |  |  |  |
| 9 | `gle_processing_status` | GL Entry Processing Status | Select | In Progress Completed Failed |  |  |  |  |  |  |
| 10 | `error_message` | Error Message | Text |  |  |  |  |  |  |  |
| 11 | `period_end_date` | Period End Date | Date |  | ✓ |  |  |  |  |  |
| 12 | `period_start_date` | Period Start Date | Date |  | ✓ |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/period_closing_voucher.js`): hooks [validate, onSubmit, onCancel]

### POS Closing Entry

*standalone · submittable · tracked · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `POS-CLO-.YYYY.-.#####`
- Closes a POS shift and totals what was collected.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `period_start_date` | Period Start Date | Datetime |  | ✓ |  | ✓ |  |  |  |
| 2 | `period_end_date` | Period End Date | Datetime |  | ✓ | Today | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 5 | `section_break_5` | User Details | Section Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `pos_profile` | POS Profile | Link | POS Profile | ✓ |  | ✓ |  |  |  |
| 9 | `user` | Cashier | Link | User | ✓ |  |  |  |  |  |
| 10 | `section_break_11` | Modes of Payment | Section Break |  |  |  |  |  |  |  |
| 11 | `payment_reconciliation` | Payment Reconciliation | Table | POS Closing Entry Detail |  |  |  |  |  |  |
| 12 | `section_break_13` | Totals | Section Break |  |  |  |  |  |  |  |
| 13 | `grand_total` | Grand Total | Currency |  |  | 0 |  |  |  |  |
| 14 | `net_total` | Net Total | Currency |  |  | 0 |  |  |  |  |
| 15 | `total_quantity` | Total Quantity | Float |  |  |  |  |  |  |  |
| 16 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `taxes` | Taxes | Table | POS Closing Entry Taxes |  |  |  |  |  |  |
| 18 | `section_break_12` | Linked Invoices | Section Break |  |  |  |  |  |  |  |
| 19 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `amended_from` | Amended From | Link | POS Closing Entry |  |  |  |  |  |  |
| 21 | `pos_opening_entry` | POS Opening Entry | Link | POS Opening Entry | ✓ |  |  |  |  |  |
| 22 | `status` | Status | Select | Draft Submitted Queued Failed Cancelled |  | Draft |  |  | ✓ |  |
| 23 | `period_details_section` | Period Details | Section Break |  |  |  |  |  |  |  |
| 24 | `failure_description_section` | Failure Description | Section Break |  |  |  |  |  |  |  |
| 25 | `error_message` | Error | Small Text |  |  |  |  |  |  |  |
| 26 | `posting_time` | Posting Time | Time |  | ✓ | Now |  |  |  |  |
| 27 | `pos_invoices` | POS Transactions | Table | POS Invoice Reference |  |  |  |  |  |  |
| 28 | `sales_invoices` | Sales Invoice Transactions | Table | Sales Invoice Reference |  |  |  |  |  |  |
| 29 | `taxes_and_charges_section` | Taxes and Charges | Section Break |  |  |  |  |  |  |  |
| 30 | `column_break_ywgl` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `total_taxes_and_charges` | Total Taxes and Charges | Currency |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/pos_closing_entry.js`): hooks [validate, onSubmit, onCancel]

### POS Invoice

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A sale made at the point of sale.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | ACC-PSINV-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 4 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 5 | `tax_id` | Tax Id | Data |  |  |  |  |  |  |  |
| 6 | `is_pos` | Include Payment (POS) | Check |  | ✓ | 1 |  |  |  |  |
| 7 | `pos_profile` | POS Profile | Link | POS Profile |  |  |  |  |  |  |
| 8 | `is_return` | Is Return (Credit Note) | Check |  |  | 0 |  |  |  |  |
| 9 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 11 | `posting_date` | Date | Date |  | ✓ | Today |  |  |  |  |
| 12 | `posting_time` | Posting Time | Time |  |  | Now |  |  |  |  |
| 13 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 14 | `due_date` | Payment Due Date | Date |  |  |  |  |  |  |  |
| 15 | `amended_from` | Amended From | Link | POS Invoice |  |  |  |  |  |  |
| 16 | `return_against` | Return Against | Link | POS Invoice |  |  |  |  |  |  |
| 17 | `update_billed_amount_in_sales_order` | Update Billed Amount in Sales Order | Check |  |  | 0 |  |  |  |  |
| 18 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 19 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 20 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 22 | `customer_po_details` | Customer PO Details | Section Break |  |  |  |  |  |  |  |
| 23 | `po_no` | Customer's Purchase Order | Data |  |  |  |  |  |  |  |
| 24 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `po_date` | Customer's Purchase Order Date | Date |  |  |  |  |  |  |  |
| 26 | `address_and_contact` | Address and Contact | Section Break |  |  |  |  |  |  |  |
| 27 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 28 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 29 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 30 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 31 | `contact_mobile` | Mobile No | Data | Phone |  |  |  |  | ✓ |  |
| 32 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 33 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 34 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `shipping_address_name` | Shipping Address Name | Link | Address |  |  |  |  |  |  |
| 36 | `shipping_address` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 37 | `company_address` | Company Address Name | Link | Address |  |  |  |  |  |  |
| 38 | `company_address_display` | Company Address | Text Editor |  |  |  |  |  | ✓ |  |
| 39 | `currency_and_price_list` | Currency and Price List | Section Break |  |  |  |  |  |  |  |
| 40 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 41 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Customer Currency is converted to customer's base currency |
| 42 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `selling_price_list` | Price List | Link | Price List | ✓ |  |  |  |  |  |
| 44 | `price_list_currency` | Price List Currency | Link | Currency | ✓ |  |  |  |  |  |
| 45 | `plc_conversion_rate` | Price List Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Price list currency is converted to customer's base currency |
| 46 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 47 | `sec_warehouse` | Warehouse | Section Break |  |  |  |  |  |  |  |
| 48 | `set_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 49 | `items_section` | Items | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 50 | `update_stock` | Update Stock | Check |  |  | 0 |  |  |  |  |
| 51 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 52 | `items` | Items | Table | POS Invoice Item | ✓ |  |  |  |  |  |
| 53 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 54 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 55 | `packing_list` | Packing List | Section Break | fa fa-suitcase |  |  |  |  |  |  |
| 56 | `packed_items` | Packed Items | Table | Packed Item |  |  |  |  |  |  |
| 57 | `product_bundle_help` | Product Bundle Help | HTML |  |  |  |  |  |  |  |
| 58 | `time_sheet_list` | Time Sheet List | Section Break |  |  |  |  |  |  |  |
| 59 | `timesheets` | Time Sheets | Table | Sales Invoice Timesheet |  |  |  |  |  |  |
| 60 | `total_billing_amount` | Total Billing Amount | Currency | currency |  | 0 |  |  |  |  |
| 61 | `section_break_30` |  | Section Break |  |  |  |  |  |  |  |
| 62 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 63 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 64 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 65 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 67 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 68 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 69 | `taxes_section` |  | Section Break | fa fa-money |  |  |  |  |  |  |
| 70 | `taxes_and_charges` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 71 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 73 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 74 | `section_break_40` |  | Section Break |  |  |  |  |  |  |  |
| 75 | `taxes` | Sales Taxes and Charges | Table | Sales Taxes and Charges |  |  |  |  |  |  |
| 76 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 77 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 78 | `section_break_43` |  | Section Break |  |  |  |  |  |  |  |
| 79 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 80 | `column_break_47` |  | Column Break |  |  |  |  |  |  |  |
| 81 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 82 | `loyalty_points_redemption` | Loyalty Points Redemption | Section Break |  |  |  |  |  |  |  |
| 83 | `loyalty_points` | Loyalty Points | Int |  |  |  |  |  |  |  |
| 84 | `loyalty_amount` | Loyalty Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 85 | `redeem_loyalty_points` | Redeem Loyalty Points | Check |  |  | 0 |  |  |  |  |
| 86 | `column_break_77` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `loyalty_program` | Loyalty Program | Link | Loyalty Program |  |  |  |  |  |  |
| 88 | `loyalty_redemption_account` | Redemption Account | Link | Account |  |  |  |  |  |  |
| 89 | `loyalty_redemption_cost_center` | Redemption Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 90 | `section_break_49` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 91 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 92 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 93 | `column_break_51` |  | Column Break |  |  |  |  |  |  |  |
| 94 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 95 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 96 | `totals` |  | Section Break | fa fa-money |  |  |  |  |  |  |
| 97 | `base_grand_total` | Grand Total (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 98 | `base_rounding_adjustment` | Rounding Adjustment (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 99 | `base_rounded_total` | Rounded Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 100 | `base_in_words` | In Words (Company Currency) | Data |  |  |  |  |  |  | In Words will be visible once you save the Sales Invoice. |
| 101 | `column_break5` |  | Column Break |  |  |  |  |  |  |  |
| 102 | `grand_total` | Grand Total | Currency | currency | ✓ |  | ✓ |  |  |  |
| 103 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 104 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 105 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 106 | `total_advance` | Total Advance | Currency | party_account_currency |  |  |  |  |  |  |
| 107 | `outstanding_amount` | Outstanding Amount | Currency | party_account_currency |  |  |  |  |  |  |
| 108 | `advances_section` | Advance Payments | Section Break | fa fa-money |  |  |  |  |  |  |
| 109 | `allocate_advances_automatically` | Allocate Advances Automatically (FIFO) | Check |  |  | 0 |  |  |  |  |
| 110 | `get_advances` | Get Advances Received | Button | set_advances |  |  |  |  |  |  |
| 111 | `advances` | Advances | Table | Sales Invoice Advance |  |  |  |  |  |  |
| 112 | `payment_schedule_section` | Payment Terms | Section Break |  |  |  |  |  |  |  |
| 113 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 114 | `payment_schedule` | Payment Schedule | Table | Payment Schedule |  |  |  |  |  |  |
| 115 | `payments_section` | Payments | Section Break | fa fa-money |  |  |  |  |  |  |
| 116 | `cash_bank_account` | Cash/Bank Account | Link | Account |  |  |  |  | ✓ |  |
| 117 | `payments` | Sales Invoice Payment | Table | Sales Invoice Payment |  |  |  |  |  |  |
| 118 | `section_break_84` |  | Section Break |  |  |  |  |  |  |  |
| 119 | `base_paid_amount` | Paid Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 120 | `column_break_86` |  | Column Break |  |  |  |  |  |  |  |
| 121 | `paid_amount` | Paid Amount | Currency | currency |  |  |  |  |  |  |
| 122 | `section_break_88` | Changes | Section Break |  |  |  |  |  |  |  |
| 123 | `base_change_amount` | Base Change Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 124 | `column_break_90` |  | Column Break |  |  |  |  |  |  |  |
| 125 | `change_amount` | Change Amount | Currency | currency |  |  |  |  |  |  |
| 126 | `account_for_change_amount` | Account for Change Amount | Link | Account |  |  |  |  |  |  |
| 127 | `column_break4` | Write Off | Section Break |  |  |  |  |  |  |  |
| 128 | `write_off_amount` | Write Off Amount | Currency | currency |  |  |  |  |  |  |
| 129 | `base_write_off_amount` | Write Off Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 130 | `write_off_outstanding_amount_automatically` | Write Off Outstanding Amount | Check |  |  | 0 |  |  |  |  |
| 131 | `column_break_74` |  | Column Break |  |  |  |  |  |  |  |
| 132 | `write_off_account` | Write Off Account | Link | Account |  |  |  |  |  |  |
| 133 | `write_off_cost_center` | Write Off Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 134 | `terms_section_break` | Terms and Conditions | Section Break |  |  |  |  |  |  |  |
| 135 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 136 | `terms` | Terms and Conditions Details | Text Editor |  |  |  |  |  |  |  |
| 137 | `edit_printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 138 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 139 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 140 | `language` | Print Language | Data |  |  |  |  |  |  |  |
| 141 | `column_break_84` |  | Column Break |  |  |  |  |  |  |  |
| 142 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 143 | `more_information` | More Information | Section Break |  |  |  |  |  |  |  |
| 144 | `inter_company_invoice_reference` | Inter Company Invoice Reference | Link | Purchase Invoice |  |  |  |  |  |  |
| 145 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  | ✓ |  |
| 146 | `is_discounted` | Is Discounted | Check |  |  | 0 |  |  |  |  |
| 147 | `col_break23` |  | Column Break |  |  |  |  |  |  |  |
| 148 | `status` | Status | Select |  Draft Return Credit Note Issued Consolidated Submitted Paid Partly Paid Unpaid Partly Paid and Discounted Unpaid and Discounted Overdue and Discounted Overdue Cancelled |  | Draft |  |  |  |  |
| 149 | `more_info` | Accounting Details | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 150 | `debit_to` | Debit To | Link | Account | ✓ |  |  |  |  |  |
| 151 | `party_account_currency` | Party Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 152 | `is_opening` | Is Opening Entry | Select | No Yes |  | No |  |  |  |  |
| 153 | `column_break8` |  | Column Break |  |  |  |  |  |  |  |
| 154 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 155 | `sales_team_section_break` | Commission | Section Break | fa fa-group |  |  |  |  |  |  |
| 156 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 157 | `column_break10` |  | Column Break |  |  |  |  |  |  |  |
| 158 | `commission_rate` | Commission Rate (%) | Float |  |  |  |  |  |  |  |
| 159 | `total_commission` | Total Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 160 | `section_break2` | Sales Team | Section Break |  |  |  |  |  |  |  |
| 161 | `sales_team` | Sales Team | Table | Sales Team |  |  |  |  |  |  |
| 162 | `subscription_section` | Subscription | Section Break |  |  |  |  |  |  |  |
| 163 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 164 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 165 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 166 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 167 | `against_income_account` | Against Income Account | Small Text |  |  |  |  |  | ✓ |  |
| 168 | `consolidated_invoice` | Consolidated Sales Invoice | Link | Sales Invoice |  |  |  |  |  |  |
| 169 | `coupon_code` | Coupon Code | Link | Coupon Code |  |  |  |  |  |  |
| 170 | `amount_eligible_for_commission` | Amount Eligible for Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 171 | `update_billed_amount_in_delivery_note` | Update Billed Amount in Delivery Note | Check |  |  | 1 |  |  |  |  |
| 172 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 173 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 174 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 175 | `company_contact_person` | Company Contact Person | Link | Contact |  |  |  |  |  |  |
| 176 | `payments_tab` | Payments | Tab Break |  |  |  |  |  |  |  |
| 177 | `contact_and_address_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 178 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 179 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 180 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 181 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 182 | `utm_analytics_section` | UTM Analytics | Section Break |  |  |  |  |  |  |  |
| 183 | `column_break_bhao` |  | Column Break |  |  |  |  |  |  |  |
| 184 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 185 | `title` | Title | Data |  |  |  |  |  |  |  |
| 186 | `change_adjustment` | Change Adjustment | Currency | currency |  |  |  |  |  | Change kept by the store (positive) or extra change given (negative). Change Amount is reduced by this amount. |
| 187 | `base_change_adjustment` | Base Change Adjustment (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 188 | `change_adjustment_account` | Change Adjustment Account | Link | Account |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/pos_invoice.js`): hooks [validate, onSubmit, onCancel]

### POS Invoice Merge Log

*standalone · submittable · tracked — module Accounts, service `accounts`*
- Shows which POS invoices were merged into a sales invoice.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `customer` | Customer | Link | Customer | ✓ |  | ✓ |  |  |  |
| 3 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `pos_invoices` | POS Invoices | Table | POS Invoice Reference | ✓ |  |  |  |  |  |
| 5 | `references_section` | References | Section Break |  |  |  |  |  |  |  |
| 6 | `amended_from` | Amended From | Link | POS Invoice Merge Log |  |  |  |  |  |  |
| 7 | `consolidated_invoice` | Consolidated Sales Invoice | Link | Sales Invoice |  |  |  |  |  |  |
| 8 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `consolidated_credit_note` | Consolidated Credit Note | Link | Sales Invoice |  |  |  |  |  |  |
| 10 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `pos_closing_entry` | POS Closing Entry | Link | POS Closing Entry |  |  |  |  |  |  |
| 12 | `merge_invoices_based_on` | Merge Invoices Based On | Select | Customer Customer Group | ✓ |  |  |  |  |  |
| 13 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 14 | `posting_time` | Posting Time | Time |  | ✓ |  |  |  |  |  |
| 15 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/pos_invoice_merge_log.js`): hooks [validate, onSubmit, onCancel]

### POS Opening Entry

*standalone · submittable · tracked — module Accounts, service `accounts`*
- **Naming:** `POS-OPE-.YYYY.-.#####`
- Opens a POS shift with the cash in the drawer.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `period_start_date` | Period Start Date | Datetime |  | ✓ |  | ✓ |  |  |  |
| 2 | `period_end_date` | Period End Date | Date |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `pos_profile` | POS Profile | Link | POS Profile | ✓ |  | ✓ |  |  |  |
| 8 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `user` | Cashier | Link | User | ✓ |  |  |  |  |  |
| 10 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `amended_from` | Amended From | Link | POS Opening Entry |  |  |  |  |  |  |
| 12 | `set_posting_date` | Set Posting Date | Check |  |  | 0 |  |  |  |  |
| 13 | `status` | Status | Select | Draft Open Closed Cancelled |  | Draft |  |  | ✓ |  |
| 14 | `pos_closing_entry` | POS Closing Entry | Data |  |  |  |  |  |  |  |
| 15 | `opening_balance_details_section` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `balance_details` | Opening Balance Details | Table | POS Opening Entry Detail | ✓ |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/pos_opening_entry.js`): hooks [validate, onSubmit, onCancel]

### POS Profile

*standalone · naming:Set by user — module Accounts, service `accounts`*
- **Naming:** `Prompt`
- Settings for a point of sale, like its warehouse, price list and payment methods.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 2 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 4 | `country` | Country | Read Only |  |  |  |  |  |  |  |
| 5 | `company_address` | Company Address | Link | Address |  |  |  |  |  |  |
| 6 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `section_break_15` | Applicable for Users | Section Break |  |  |  |  |  |  |  |
| 8 | `applicable_for_users` | Applicable for Users | Table | POS Profile User |  |  |  |  |  |  |
| 9 | `section_break_11` | Payment Methods | Section Break |  |  |  |  |  |  |  |
| 10 | `payments` | Payment Methods | Table | POS Payment Method | ✓ |  |  |  |  |  |
| 11 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `item_groups` | Item Groups | Table | POS Item Group |  |  |  |  |  | Only show Items from these Item Groups |
| 13 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `customer_groups` | Customer Groups | Table | POS Customer Group |  |  |  |  |  | Only show Customer of these Customer Groups |
| 15 | `section_break_16` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 16 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 17 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `tc_name` | Terms and Conditions | Link | Terms and Conditions |  |  |  |  |  |  |
| 19 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 20 | `section_break_19` | Miscellaneous | Section Break |  |  |  |  |  |  |  |
| 21 | `selling_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 22 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 23 | `write_off_account` | Write Off Account | Link | Account | ✓ |  |  |  |  |  |
| 24 | `write_off_cost_center` | Write Off Cost Center | Link | Cost Center | ✓ |  |  |  |  |  |
| 25 | `account_for_change_amount` | Account for Change Amount | Link | Account |  |  |  |  |  |  |
| 26 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `income_account` | Income Account | Link | Account |  |  |  |  |  |  |
| 28 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 29 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 30 | `taxes_and_charges` | Taxes and Charges | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 31 | `apply_discount_on` | Apply Discount On | Select | Grand Total Net Total |  | Grand Total |  |  |  |  |
| 32 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 33 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 34 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `print_format` | Print Format | Link | Print Format |  |  |  |  |  |  |
| 36 | `receipt_email_template` | Receipt Email Template | Link | Email Template |  |  |  |  |  | Subject and message for receipts emailed from the POS. The template gets the invoice as doc. A message typed by the cashier replaces the template message. Leave empty to send the default email. |
| 37 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  |  |  |  |  |
| 38 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 39 | `update_stock` | Update Stock | Check |  |  | 1 |  |  | ✓ |  |
| 40 | `hide_unavailable_items` | Hide Unavailable Items | Check |  |  | 0 |  |  |  |  |
| 41 | `hide_images` | Hide Images | Check |  |  | 0 |  |  |  |  |
| 42 | `auto_add_item_to_cart` | Automatically Add Filtered Item To Cart | Check |  |  | 0 |  |  |  |  |
| 43 | `allow_rate_change` | Allow User to Edit Rate | Check |  |  | 0 |  |  |  |  |
| 44 | `allow_discount_change` | Allow User to Edit Discount | Check |  |  | 0 |  |  |  |  |
| 45 | `section_break_23` | Filters | Section Break |  |  |  |  |  |  |  |
| 46 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `validate_stock_on_save` | Validate Stock on Save | Check |  |  | 0 |  |  |  |  |
| 48 | `write_off_limit` | Write Off Limit | Currency |  | ✓ | 1 |  |  |  | Auto write off precision loss while consolidation |
| 49 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  | If enabled, the consolidated invoices will have rounded total disabled |
| 50 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 51 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 52 | `utm_medium` | Medium | Link | UTM Campaign |  |  |  |  |  |  |
| 53 | `print_receipt_on_order_complete` | Print Receipt on Order Complete | Check |  |  | 0 |  |  |  |  |
| 54 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 55 | `set_grand_total_to_default_mop` | Set Grand Total to Default Payment Method | Check |  |  | 1 |  |  |  |  |
| 56 | `action_on_new_invoice` | Action on New Invoice | Select | Always Ask Save Changes and Load New Invoice Discard Changes and Load New Invoice |  | Always Ask |  |  |  |  |
| 57 | `allow_partial_payment` | Allow Partial Payment | Check |  |  | 0 |  |  |  | Applicable only on Transactions made using POS |
| 58 | `column_break_tvls` |  | Column Break |  |  |  |  |  |  |  |
| 59 | `column_break_xygw` |  | Column Break |  |  |  |  |  |  |  |
| 60 | `accounting_tab` | Accounting | Tab Break |  |  |  |  |  |  |  |
| 61 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 62 | `pos_configurations_tab` | POS Configurations | Tab Break |  |  |  |  |  |  |  |
| 63 | `price_list_and_currency_section` | Price List & Currency | Section Break |  |  |  |  |  |  |  |
| 64 | `column_break_bptt` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `write_off_section` | Write Off | Section Break |  |  |  |  |  |  |  |
| 66 | `column_break_ukpz` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `column_break_pkca` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `income_and_expense_account` | Income and Expense | Section Break |  |  |  |  |  |  |  |
| 69 | `column_break_byzk` |  | Column Break |  |  |  |  |  |  |  |
| 70 | `taxes_section` | Taxes | Section Break |  |  |  |  |  |  |  |
| 71 | `column_break_cjpp` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `pos_item_selector_section` | POS Item Selector | Section Break |  |  |  |  |  |  |  |
| 73 | `column_break_rpny` |  | Column Break |  |  |  |  |  |  |  |
| 74 | `column_break_stcl` |  | Column Break |  |  |  |  |  |  |  |
| 75 | `pos_item_details_section` | POS Item Details | Section Break |  |  |  |  |  |  |  |
| 76 | `column_break_hwfg` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `column_break_egpi` |  | Column Break |  |  |  |  |  |  |  |
| 78 | `allow_warehouse_change` | Allow User to Edit Warehouse | Check |  |  | 0 |  |  |  |  |
| 79 | `utm_analytics_section` | Campaign | Section Break |  |  |  |  |  |  |  |
| 80 | `change_adjustment_account` | Change Adjustment Account | Link | Account |  |  |  |  |  | Change kept by the store, or extra change given, is posted to this account |

- **Ported logic** (`services/accounts/controllers/pos_profile.js`): hooks [validate]

### POS Settings

*standalone · single · tracked — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `invoice_fields` | POS Additional Fields | Table | POS Field |  |  |  |  |  |  |
| 2 | `pos_search_fields` | POS Search Fields | Table | POS Search Fields |  |  |  |  |  |  |
| 3 | `invoice_type` | Invoice Type Created via POS Screen | Select | Sales Invoice POS Invoice |  | Sales Invoice |  |  |  | The system will create a Sales Invoice or a POS Invoice from the POS interface based on this setting. For high-volume transactions, it is recommended to use POS Invoice. |
| 4 | `section_break_gyos` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `column_break_vwwt` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `post_change_gl_entries` | Create Ledger Entries for Change Amount | Check | 1 |  | 0 |  |  |  | If enabled, ledger entries will be posted for change amount in POS transactions |

- **Ported logic** (`services/accounts/controllers/pos_settings.js`): hooks [validate]

### Pricing Rule

*standalone · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- Changes a price or gives a discount when its conditions are met.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| Purchase Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `applicability_section` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 3 | `disable` | Disable | Check |  |  | 0 |  |  |  |  |
| 4 | `apply_on` | Apply On | Select | Item Code Item Group Brand Transaction | ✓ | Item Code | ✓ |  |  |  |
| 5 | `price_or_product_discount` | Price or Product Discount | Select | Price Product | ✓ |  |  |  |  |  |
| 6 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 7 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `items` | Apply Rule On Item Code | Table | Pricing Rule Item Code |  |  |  |  |  |  |
| 9 | `item_groups` | Apply Rule On Item Group | Table | Pricing Rule Item Group |  |  |  |  |  |  |
| 10 | `brands` | Apply Rule On Brand | Table | Pricing Rule Brand |  |  |  |  |  |  |
| 11 | `mixed_conditions` | Mixed Conditions | Check |  |  | 0 |  |  |  | Conditions will be applied on all the selected items combined.  |
| 12 | `is_cumulative` | Is Cumulative | Check |  |  | 0 |  |  |  |  |
| 13 | `coupon_code_based` | Coupon Code Based | Check |  |  | 0 |  |  |  |  |
| 14 | `section_break_18` | Discount on Other Item | Section Break |  |  |  |  |  |  |  |
| 15 | `apply_rule_on_other` | Apply Rule On Other | Select |  Item Code Item Group Brand |  |  |  |  |  |  |
| 16 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `other_item_code` | Item Code | Link | Item |  |  |  |  |  |  |
| 18 | `other_item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 19 | `other_brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 20 | `section_break_7` | Party Information | Section Break |  |  |  |  |  |  |  |
| 21 | `selling` | Selling | Check |  |  | 0 |  |  |  |  |
| 22 | `buying` | Buying | Check |  |  | 0 |  |  |  |  |
| 23 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `applicable_for` | Applicable For | Select |  Customer Customer Group Territory Sales Partner Campaign Supplier Supplier Group |  |  |  |  |  |  |
| 25 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 26 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 27 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 28 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 29 | `campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 30 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 31 | `supplier_group` | Supplier Group | Link | Supplier Group |  |  |  |  |  |  |
| 32 | `section_break_19` | Quantity and Amount | Section Break |  |  |  |  |  |  |  |
| 33 | `min_qty` | Min Qty (As Per Stock UOM) | Float |  |  |  |  |  |  |  |
| 34 | `max_qty` | Max Qty (As Per Stock UOM) | Float |  |  |  |  |  |  |  |
| 35 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `min_amt` | Min Amt | Currency | currency |  | 0 |  |  |  |  |
| 37 | `max_amt` | Max Amt | Currency | currency |  | 0 |  |  |  |  |
| 38 | `section_break_23` | Period Settings | Section Break |  |  |  |  |  |  |  |
| 39 | `valid_from` | Valid From | Date |  |  | Today |  |  |  |  |
| 40 | `valid_upto` | Valid Up To | Date |  |  |  |  |  |  |  |
| 41 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 43 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 44 | `margin` | Margin | Section Break |  |  |  |  |  |  |  |
| 45 | `margin_type` | Margin Type | Select |  Percentage Amount |  | Percentage |  |  |  |  |
| 46 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  | 0 |  |  |  |  |
| 48 | `price_discount_scheme_section` | Price Discount Scheme | Section Break |  |  |  |  |  |  |  |
| 49 | `rate_or_discount` | Rate or Discount | Select |  Rate Discount Percentage Discount Amount |  | Discount Percentage |  |  |  |  |
| 50 | `apply_discount_on` | Apply Discount On | Select | Grand Total Net Total |  | Grand Total |  |  |  |  |
| 51 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `rate` | Rate | Currency | currency |  | 0 |  |  |  |  |
| 53 | `discount_amount` | Discount Amount | Currency | currency |  | 0 |  |  |  |  |
| 54 | `discount_percentage` | Discount Percentage | Float |  |  |  |  |  |  |  |
| 55 | `for_price_list` | For Price List | Link | Price List |  |  |  |  |  |  |
| 56 | `product_discount_scheme_section` | Product Discount Scheme | Section Break |  |  |  |  |  |  |  |
| 57 | `same_item` | Same Item | Check |  |  | 0 |  |  |  |  |
| 58 | `free_item` | Free Item | Link | Item |  |  |  |  |  |  |
| 59 | `free_qty` | Qty | Float |  |  | 0 |  |  |  |  |
| 60 | `free_item_uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 61 | `free_item_rate` | Free Item Rate | Currency |  |  |  |  |  |  | If rate is zero then item will be treated as "Free Item" |
| 62 | `section_break_13` | Advanced Settings | Tab Break |  |  |  |  |  |  |  |
| 63 | `threshold_percentage` | Threshold for Suggestion (In Percentage) | Percent |  |  |  |  |  |  | System will notify to increase or decrease quantity or amount  |
| 64 | `priority` | Priority | Select |  1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 |  |  |  |  |  | Higher the number, higher the priority |
| 65 | `column_break_66` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `apply_multiple_pricing_rules` | Apply Multiple Pricing Rules | Check |  |  | 0 |  |  |  |  |
| 67 | `apply_discount_on_rate` | Apply Discount on Discounted Rate | Check |  |  | 0 |  |  |  |  |
| 68 | `validate_applied_rule` | Validate Applied Rule | Check |  |  | 0 |  |  |  | If enabled, then system will only validate the pricing rule and not apply automatically. User has to manually set the discount percentage / margin / free items to validate the pricing rule |
| 69 | `rule_description` | Rule Description | Small Text |  |  |  |  |  |  |  |
| 70 | `help_section` | Help Article | Tab Break | Simple |  |  |  |  |  |  |
| 71 | `pricing_rule_help` | Pricing Rule Help | HTML |  |  |  |  |  |  |  |
| 72 | `reference_section` | Reference | Section Break |  |  |  |  |  | ✓ |  |
| 73 | `promotional_scheme_id` | Promotional Scheme Id | Data |  |  |  |  |  | ✓ |  |
| 74 | `promotional_scheme` | Promotional Scheme | Link | Promotional Scheme |  |  |  |  |  |  |
| 75 | `condition` | Condition | Code | PythonExpression |  |  |  |  |  | Simple Python Expression, Example: territory != 'All Territories' |
| 76 | `column_break_42` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `is_recursive` | Is Recursive | Check |  |  | 0 |  |  |  | Discounts to be applied in sequential ranges like buy 1 get 1, buy 2 get 2, buy 3 get 3 and so on |
| 78 | `naming_series` | Naming Series | Select | PRLE-.#### |  | PRLE-.#### |  |  |  |  |
| 79 | `round_free_qty` | Round Free Qty | Check |  |  | 0 |  |  |  |  |
| 80 | `recurse_for` | Recurse Every (As Per Transaction UOM) | Float |  |  |  |  |  |  | Give free item for every N quantity |
| 81 | `apply_recursion_over` | Apply Recursion Over (As Per Transaction UOM) | Float |  |  | 0 |  |  |  | Qty for which recursion isn't applicable. |
| 82 | `priority_section` | Priority | Section Break |  |  |  |  |  |  |  |
| 83 | `dynamic_condition_tab` | Dynamic Condition | Tab Break |  |  |  |  |  |  |  |
| 84 | `validate_pricing_rule_section` | Validate Pricing Rule | Section Break |  |  |  |  |  |  |  |
| 85 | `column_break_texp` |  | Column Break |  |  |  |  |  |  |  |
| 86 | `column_break_sayg` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `has_priority` | Has Priority | Check |  |  | 0 |  |  |  | Enable this checkbox even if you want to set the zero priority |
| 88 | `dont_enforce_free_item_qty` | Don't Enforce Free Item Qty | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/pricing_rule.js`): hooks [validate]

### Process Deferred Accounting

*standalone · submittable — module Accounts, service `accounts`*
- **Naming:** `ACC-PDA-.#####`
- Books deferred revenue or expense for a period.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type` | Type | Select |  Income Expense | ✓ |  | ✓ |  |  |  |
| 2 | `amended_from` | Amended From | Link | Process Deferred Accounting |  |  |  |  |  |  |
| 3 | `start_date` | Service Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `end_date` | Service End Date | Date |  | ✓ |  | ✓ |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 7 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/process_deferred_accounting.js`): hooks [validate, onSubmit, onCancel]

### Process Payment Reconciliation

*standalone · submittable · naming:Expression — module Accounts, service `accounts`*
- **Naming:** `format:ACC-PPR-{#####}`
- Matches payments to invoices in the background.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select |  Queued Running Paused Completed Partially Reconciled Failed Cancelled |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `party_type` | Party Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_io6c` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `party` | Party | Dynamic Link | party_type | ✓ |  | ✓ |  |  |  |
| 6 | `receivable_payable_account` | Receivable/Payable Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 7 | `filter_section` | Filters | Section Break |  |  |  |  |  |  |  |
| 8 | `from_invoice_date` | From Invoice Date | Date |  |  |  |  |  |  |  |
| 9 | `to_invoice_date` | To Invoice Date | Date |  |  |  |  |  |  |  |
| 10 | `column_break_kegk` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `from_payment_date` | From Payment Date | Date |  |  |  |  |  |  |  |
| 12 | `to_payment_date` | To Payment Date | Date |  |  |  |  |  |  |  |
| 13 | `column_break_uj04` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 15 | `bank_cash_account` | Bank/Cash Account | Link | Account |  |  |  |  |  |  |
| 16 | `section_break_2n02` | Status | Section Break |  |  |  |  |  |  |  |
| 17 | `error_log` | Error Log | Long Text |  |  |  |  |  |  |  |
| 18 | `amended_from` | Amended From | Link | Process Payment Reconciliation |  |  |  |  |  |  |
| 19 | `section_break_a8yx` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `default_advance_account` | Default Advance Account | Link | Account |  |  |  |  |  | Only 'Payment Entries' made against this advance account are supported. |

- **Ported logic** (`services/accounts/controllers/process_payment_reconciliation.js`): hooks [validate, onSubmit]

### Process Payment Reconciliation Log

*standalone · naming:Expression — module Accounts, service `accounts`*
- **Naming:** `format:PPR-LOG-{##}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `allocations` | Allocations | Table | Process Payment Reconciliation Log Allocations |  |  |  |  |  |  |
| 2 | `reconciled` | Reconciled | Check |  |  | 0 |  |  |  | All allocations have been successfully reconciled |
| 3 | `total_allocations` | Total Allocations | Int |  |  |  | ✓ |  |  |  |
| 4 | `allocated` | Allocated | Check |  |  | 0 |  |  |  | Invoices and Payments have been Fetched and Allocated |
| 5 | `reconciled_entries` | Reconciled Entries | Int |  |  |  | ✓ |  |  |  |
| 6 | `tasks_section` | Tasks | Section Break |  |  |  |  |  |  |  |
| 7 | `allocations_section` | Allocations | Section Break |  |  |  |  |  |  |  |
| 8 | `column_break_yhin` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_4ywv` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `error_log` | Reconciliation Error Log | Long Text |  |  |  |  |  |  |  |
| 11 | `process_pr` | Parent Document | Link | Process Payment Reconciliation | ✓ |  | ✓ |  |  |  |
| 12 | `section_break_fvdw` | Status | Section Break |  |  |  |  |  |  |  |
| 13 | `status` | Status | Select | Running Paused Reconciled Partially Reconciled Failed Cancelled |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/process_payment_reconciliation_log.js`): hooks [validate]

### Process Period Closing Voucher

*standalone · submittable · naming:Expression (old style) — module Accounts, service `accounts`*
- **Naming:** `format:Process-PCV-{###}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parent_pcv` | PCV | Link | Period Closing Voucher | ✓ |  | ✓ |  |  |  |
| 2 | `status` | Status | Select | Queued Running Paused Completed Cancelled |  | Queued |  |  |  |  |
| 3 | `amended_from` | Amended From | Link | Process Period Closing Voucher |  |  |  |  |  |  |
| 4 | `p_l_closing_balance` | P&L Closing Balance | JSON |  |  |  |  |  |  |  |
| 5 | `normal_balances` | Dates to Process | Table | Process Period Closing Voucher Detail |  |  |  |  |  |  |
| 6 | `z_opening_balances` | Opening Balances | Table | Process Period Closing Voucher Detail |  |  |  |  |  |  |
| 7 | `bs_closing_balance` | Balance Sheet Closing Balance | JSON |  |  |  |  |  |  |  |
| 8 | `section_normal_balances` | Normal Balances | Tab Break |  |  |  |  |  |  |  |
| 9 | `section_opening_balances` | Opening Balances | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/process_period_closing_voucher.js`): hooks [validate, onSubmit]

### Process Statement Of Accounts

*standalone · tracked · naming:Set by user — module Accounts, service `accounts`*
- **Naming:** `Prompt`
- Emails customers their statements on a schedule.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `frequency` | Frequency | Select | Daily Weekly Biweekly Monthly Quarterly |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 4 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 5 | `cost_center` | Cost Center | Table MultiSelect | PSOA Cost Center |  |  |  |  |  |  |
| 6 | `project` | Project | Table MultiSelect | PSOA Project |  |  |  |  |  |  |
| 7 | `section_break_3` | Customers | Section Break |  |  |  |  |  |  |  |
| 8 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_11` | Report Filters | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `column_break_17` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `customer_collection` | Select Customers By | Select |  Customer Group Territory Sales Partner Sales Person |  |  |  |  |  |  |
| 13 | `collection_name` | Recipient | Dynamic Link | customer_collection |  |  |  |  |  |  |
| 14 | `section_break_1` | Email Settings | Section Break |  |  |  |  |  |  |  |
| 15 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 16 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 17 | `preferences` | Print Preferences | Section Break |  |  |  |  |  |  |  |
| 18 | `orientation` | Orientation | Select | Landscape Portrait |  |  |  |  |  |  |
| 19 | `start_date` | Start Date | Date |  |  | Today |  |  |  |  |
| 20 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 21 | `include_ageing` | Include Ageing Summary | Check |  |  | 0 | ✓ |  |  |  |
| 22 | `ageing_based_on` | Ageing Based On | Select | Due Date Posting Date |  | Due Date |  |  |  |  |
| 23 | `enable_auto_email` | Enable Auto Email | Check |  |  | 0 | ✓ |  |  |  |
| 24 | `section_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `section_break_18` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `fetch_customers` | Fetch Customers | Button | fetch_customers |  |  |  |  |  |  |
| 28 | `primary_mandatory` | Send To Primary Contact | Check |  |  | 1 |  |  |  | A customer must have primary contact email. |
| 29 | `cc_to` | CC To | Table MultiSelect | Process Statement Of Accounts CC |  |  |  |  |  |  |
| 30 | `filter_duration` | Filter Duration (Months) | Int |  |  | 1 |  |  |  |  |
| 31 | `customers` | Customers | Table | Process Statement Of Accounts Customer | ✓ |  |  |  |  |  |
| 32 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `section_break_30` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `section_break_33` |  | Section Break |  |  |  |  |  |  |  |
| 35 | `help_text` | Help Text | HTML | <br> <h4>Note</h4> <ul> <li> You can use <a href="https://jinja.palletsprojects.com/en/2.11.x/" target="_blank">Jinja tags</a> in <b>Subject</b> and <b>Body</b> fields for dynamic values. </li><li>     All fields in this doctype are available under the <b>doc</b> object and all fields for the customer to whom the mail will go to is available under the  <b>customer</b> object. </li></ul> <h4> Examples</h4> <!-- {% raw %} --> <ul>     <li><b>Subject</b>:<br><br><pre><code>Statement Of Accounts for {{ customer.customer_name }}</code></pre><br></li>     <li><b>Body</b>: <br><br> <pre><code>Hello {{ customer.customer_name }},<br>PFA your Statement Of Accounts from {{ doc.from_date }} to {{ doc.to_date }}.</code> </pre></li> </ul> <!-- {% endraw %} --> |  |  |  |  |  |  |
| 36 | `subject` | Subject | Data |  |  |  |  |  |  |  |
| 37 | `body` | Body | Text Editor |  |  |  |  |  |  |  |
| 38 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 39 | `terms_and_conditions` | Terms and Conditions | Link | Terms and Conditions |  |  |  |  |  |  |
| 40 | `include_break` | Page Break After Each SoA | Check |  |  | 1 |  |  |  |  |
| 41 | `show_net_values_in_party_account` | Show Net Values in Party Account | Check |  |  | 0 |  |  |  |  |
| 42 | `sender` | Sender | Link | Email Account |  |  |  |  |  |  |
| 43 | `column_break_ocfq` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `report` | Report | Select | General Ledger Accounts Receivable | ✓ |  |  |  |  |  |
| 45 | `posting_date` | Posting Date | Date |  |  | Today |  |  |  |  |
| 46 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 47 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 48 | `sales_person` | Sales Person | Link | Sales Person |  |  |  |  |  |  |
| 49 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 50 | `based_on_payment_terms` | Based On Payment Terms | Check |  |  | 0 |  |  |  |  |
| 51 | `pdf_name` | PDF Name | Data |  |  |  |  |  |  |  |
| 52 | `ignore_exchange_rate_revaluation_journals` | Ignore Exchange Rate Revaluation and Gain / Loss Journals | Check |  |  | 0 |  |  |  |  |
| 53 | `ignore_cr_dr_notes` | Ignore System Generated Credit / Debit Notes | Check |  |  | 0 |  |  |  |  |
| 54 | `show_remarks` | Show Remarks | Check |  |  | 0 |  |  |  |  |
| 55 | `categorize_by` | Categorize By | Select |  Categorize by Voucher Categorize by Voucher (Consolidated) |  | Categorize by Voucher (Consolidated) |  |  |  |  |
| 56 | `show_future_payments` | Show Future Payments | Check |  |  | 0 |  |  |  |  |
| 57 | `print_format` | Print Format | Link | Print Format |  |  |  |  |  |  |
| 58 | `show_opening_entries` | Show Opening Entries | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/process_statement_of_accounts.js`): hooks [validate]

### Process Subscription

*standalone · submittable — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `amended_from` | Amended From | Link | Process Subscription |  |  |  |  |  |  |
| 2 | `posting_date` | Posting Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `subscription` | Subscription | Link | Subscription |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/process_subscription.js`): hooks [validate, onSubmit]

### Promotional Scheme

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `Prompt`
- A set of discounts and free items, like buy two get one free.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `apply_on` | Apply On | Select |  Item Code Item Group Brand Transaction | ✓ | Item Code | ✓ |  |  |  |
| 3 | `disable` | Disable | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `items` | Pricing Rule Item Code | Table | Pricing Rule Item Code |  |  |  |  |  |  |
| 6 | `item_groups` | Pricing Rule Item Group | Table | Pricing Rule Item Group |  |  |  |  |  |  |
| 7 | `brands` | Pricing Rule Brand | Table | Pricing Rule Brand |  |  |  |  |  |  |
| 8 | `mixed_conditions` | Mixed Conditions | Check |  |  | 0 |  |  |  |  |
| 9 | `is_cumulative` | Is Cumulative | Check |  |  | 0 |  |  |  |  |
| 10 | `section_break_10` | Discount on Other Item | Section Break |  |  |  |  |  |  |  |
| 11 | `apply_rule_on_other` | Apply Rule On Other | Select |  Item Code Item Group Brand |  |  |  |  |  |  |
| 12 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `other_item_code` | Item Code | Link | Item |  |  |  |  |  |  |
| 14 | `other_item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 15 | `other_brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 16 | `section_break_8` | Party Information | Section Break |  |  |  |  |  |  |  |
| 17 | `selling` | Selling | Check |  |  | 0 |  |  |  |  |
| 18 | `buying` | Buying | Check |  |  | 0 |  |  |  |  |
| 19 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `applicable_for` | Applicable For | Select |  Customer Customer Group Territory Sales Partner Campaign Supplier Supplier Group |  |  |  |  |  |  |
| 21 | `customer` | Customer | Table MultiSelect | Customer Item |  |  |  |  |  |  |
| 22 | `customer_group` | Customer Group | Table MultiSelect | Customer Group Item |  |  |  |  |  |  |
| 23 | `territory` | Territory | Table MultiSelect | Territory Item |  |  |  |  |  |  |
| 24 | `sales_partner` | Sales Partner | Table MultiSelect | Sales Partner Item |  |  |  |  |  |  |
| 25 | `campaign` | Campaign | Table MultiSelect | Campaign Item |  |  |  |  |  |  |
| 26 | `supplier` | Supplier | Table MultiSelect | Supplier Item |  |  |  |  |  |  |
| 27 | `supplier_group` | Supplier Group | Table MultiSelect | Supplier Group Item |  |  |  |  |  |  |
| 28 | `period_settings_section` | Period Settings | Section Break |  |  |  |  |  |  |  |
| 29 | `valid_from` | Valid From | Date |  |  | Today |  |  |  |  |
| 30 | `valid_upto` | Valid Up To | Date |  |  |  |  |  |  |  |
| 31 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 33 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 34 | `section_break_14` | Price Discount Slabs | Section Break |  |  |  |  |  |  |  |
| 35 | `price_discount_slabs` | Promotional Scheme Price Discount | Table | Promotional Scheme Price Discount |  |  |  |  |  |  |
| 36 | `section_break_15` | Product Discount Slabs | Section Break |  |  |  |  |  |  |  |
| 37 | `product_discount_slabs` | Promotional Scheme Product Discount | Table | Promotional Scheme Product Discount |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/promotional_scheme.js`): hooks [validate, onUpdate]

### Purchase Invoice

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A bill from a supplier for what you bought.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | ACC-PINV-.YYYY.- ACC-PINV-RET-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `supplier` | Supplier | Link | Supplier | ✓ |  |  |  |  |  |
| 4 | `supplier_name` | Supplier Name | Data |  |  |  |  |  |  |  |
| 5 | `tax_id` | Tax Id | Read Only |  |  |  |  |  |  |  |
| 6 | `due_date` | Due Date | Date |  |  |  | ✓ |  |  |  |
| 7 | `is_paid` | Is Paid | Check |  |  | 0 |  |  |  |  |
| 8 | `is_return` | Is Return (Debit Note) | Check |  |  | 0 |  |  |  |  |
| 9 | `apply_tds` | Consider for Tax Withholding | Check |  |  | 0 |  |  |  |  |
| 10 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 12 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 13 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 14 | `posting_time` | Posting Time | Time |  |  | Now |  |  |  |  |
| 15 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 16 | `amended_from` | Amended From | Link | Purchase Invoice |  |  |  |  |  |  |
| 17 | `sb_14` | Hold Invoice | Section Break |  |  |  |  |  |  |  |
| 18 | `on_hold` | Hold Invoice | Check |  |  | 0 |  |  |  |  |
| 19 | `release_date` | Release Date | Date |  |  |  |  |  |  | Once set, this invoice will be on hold till the set date |
| 20 | `cb_17` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `hold_comment` | Reason For Putting On Hold | Small Text |  |  |  |  |  |  |  |
| 22 | `supplier_invoice_details` | Supplier Invoice | Section Break |  |  |  |  |  |  |  |
| 23 | `bill_no` | Supplier Invoice No | Data |  |  |  | ✓ |  |  |  |
| 24 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `bill_date` | Supplier Invoice Date | Date |  |  |  |  |  |  |  |
| 26 | `return_against` | Return Against Purchase Invoice | Link | Purchase Invoice |  |  |  |  |  |  |
| 27 | `update_billed_amount_in_purchase_order` | Update Billed Amount in Purchase Order | Check |  |  | 0 |  |  |  |  |
| 28 | `update_billed_amount_in_purchase_receipt` | Update Billed Amount in Purchase Receipt | Check |  |  | 1 |  |  |  |  |
| 29 | `section_addresses` | Supplier Address | Section Break |  |  |  |  |  |  |  |
| 30 | `supplier_address` | Select Supplier Address | Link | Address |  |  |  |  |  |  |
| 31 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 32 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 33 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 34 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 35 | `contact_email` | Contact Email | Small Text | Email |  |  |  |  |  |  |
| 36 | `col_break_address` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `shipping_address` | Select Shipping Address | Link | Address |  |  |  |  |  |  |
| 38 | `shipping_address_display` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 39 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 40 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 41 | `conversion_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 42 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 44 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 45 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  |  |
| 46 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 47 | `sec_warehouse` | Items | Section Break |  |  |  |  |  |  |  |
| 48 | `set_warehouse` | Set Accepted Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 49 | `rejected_warehouse` | Rejected Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 50 | `col_break_warehouse` |  | Column Break |  |  |  |  |  |  |  |
| 51 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 52 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 53 | `update_stock` | Update Stock | Check |  |  | 0 |  |  |  | If checked, updates inventory; stock and accounting entries are created together. Leave unchecked if a Purchase Receipt is created separately. |
| 54 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 55 | `items` | Items | Table | Purchase Invoice Item | ✓ |  |  |  |  |  |
| 56 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 57 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 58 | `raw_materials_supplied` | Raw Materials Supplied | Section Break |  |  |  |  |  |  |  |
| 59 | `supplied_items` | Supplied Items | Table | Purchase Receipt Item Supplied |  |  |  |  |  |  |
| 60 | `section_break_26` |  | Section Break |  |  |  |  |  |  |  |
| 61 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 62 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 63 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 64 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 66 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 67 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 68 | `taxes_section` | Taxes and Charges | Section Break | fa fa-money |  |  |  |  |  |  |
| 69 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 70 | `column_break_49` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 72 | `section_break_51` |  | Section Break |  |  |  |  |  |  |  |
| 73 | `taxes_and_charges` | Purchase Taxes and Charges Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 74 | `taxes` | Purchase Taxes and Charges | Table | Purchase Taxes and Charges |  |  |  |  |  |  |
| 75 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 76 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 77 | `totals` |  | Section Break | fa fa-money |  |  |  |  |  |  |
| 78 | `base_taxes_and_charges_added` | Taxes and Charges Added (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 79 | `base_taxes_and_charges_deducted` | Taxes and Charges Deducted (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 80 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 81 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 82 | `taxes_and_charges_added` | Taxes and Charges Added | Currency | currency |  |  |  |  |  |  |
| 83 | `taxes_and_charges_deducted` | Taxes and Charges Deducted | Currency | currency |  |  |  |  |  |  |
| 84 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 85 | `section_break_44` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 86 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 87 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 88 | `column_break_46` |  | Column Break |  |  |  |  |  |  |  |
| 89 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 90 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 91 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 92 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 93 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 94 | `base_in_words` | In Words | Data |  |  |  |  |  |  |  |
| 95 | `column_break8` |  | Column Break |  |  |  |  |  |  |  |
| 96 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 97 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 98 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 99 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 100 | `total_advance` | Total Advance | Currency | party_account_currency |  |  |  |  |  |  |
| 101 | `outstanding_amount` | Outstanding Amount | Currency | party_account_currency |  |  |  |  |  |  |
| 102 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 103 | `payments_section` | Payments | Section Break |  |  |  |  |  |  |  |
| 104 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 105 | `cash_bank_account` | Cash/Bank Account | Link | Account |  |  |  |  |  |  |
| 106 | `clearance_date` | Clearance Date | Date |  |  |  |  |  |  |  |
| 107 | `col_br_payments` |  | Column Break |  |  |  |  |  |  |  |
| 108 | `paid_amount` | Paid Amount | Currency | currency |  |  |  |  |  |  |
| 109 | `base_paid_amount` | Paid Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 110 | `write_off` | Write Off | Section Break |  |  |  |  |  |  |  |
| 111 | `write_off_amount` | Write Off Amount | Currency | currency |  |  |  |  |  |  |
| 112 | `base_write_off_amount` | Write Off Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 113 | `column_break_61` |  | Column Break |  |  |  |  |  |  |  |
| 114 | `write_off_account` | Write Off Account | Link | Account |  |  |  |  |  |  |
| 115 | `write_off_cost_center` | Write Off Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 116 | `advances_section` | Advance Payments | Section Break | fa fa-money |  |  |  |  |  |  |
| 117 | `allocate_advances_automatically` | Set Advances and Allocate (FIFO) | Check |  |  | 0 |  |  |  |  |
| 118 | `get_advances` | Get Advances Paid | Button | set_advances |  |  |  |  |  |  |
| 119 | `advances` | Advances | Table | Purchase Invoice Advance |  |  |  |  |  |  |
| 120 | `payment_schedule_section` | Payment Terms | Section Break |  |  |  |  |  |  |  |
| 121 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 122 | `payment_schedule` | Payment Schedule | Table | Payment Schedule |  |  |  |  |  |  |
| 123 | `terms_section_break` | Terms and Conditions | Section Break | fa fa-legal |  |  |  |  |  |  |
| 124 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 125 | `terms` | Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 126 | `printing_settings` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 127 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 128 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 129 | `column_break_112` |  | Column Break |  |  |  |  |  |  |  |
| 130 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 131 | `language` | Print Language | Data |  |  |  |  |  |  |  |
| 132 | `is_internal_supplier` | Is Internal Supplier | Check |  |  | 0 |  |  |  |  |
| 133 | `credit_to` | Credit To | Link | Account | ✓ |  |  |  |  |  |
| 134 | `party_account_currency` | Party Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 135 | `is_opening` | Is Opening Entry | Select | No Yes |  | No |  |  |  |  |
| 136 | `against_expense_account` | Against Expense Account | Small Text |  |  |  |  |  | ✓ |  |
| 137 | `column_break_63` |  | Column Break |  |  |  |  |  |  |  |
| 138 | `status` | Status | Select |  Draft Return Debit Note Issued Submitted Paid Partly Paid Unpaid Overdue Cancelled Internal Transfer |  | Draft |  |  |  |  |
| 139 | `inter_company_invoice_reference` | Inter Company Invoice Reference | Link | Sales Invoice |  |  |  |  |  |  |
| 140 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 141 | `subscription_section` | Subscription | Section Break |  |  |  |  |  |  |  |
| 142 | `from_date` | From Date | Date |  |  |  |  |  |  | Start date of current invoice's period |
| 143 | `to_date` | To Date | Date |  |  |  |  |  |  | End date of current invoice's period |
| 144 | `column_break_114` |  | Column Break |  |  |  |  |  |  |  |
| 145 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 146 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 147 | `accounting_dimensions_section` | Accounting Dimensions  | Section Break |  |  |  |  |  |  |  |
| 148 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 149 | `billing_address` | Select Billing Address | Link | Address |  |  |  |  |  |  |
| 150 | `billing_address_display` | Billing Address | Text Editor |  |  |  |  |  |  |  |
| 151 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 152 | `unrealized_profit_loss_account` | Unrealized Profit / Loss Account | Link | Account |  |  |  |  |  | Unrealized Profit/Loss account for intra-company transfers |
| 153 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  | Company which internal supplier represents |
| 154 | `set_from_warehouse` | Set From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 155 | `supplier_warehouse` | Supplier Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 156 | `per_received` | Per Received | Percent |  |  |  |  |  | ✓ |  |
| 157 | `ignore_default_payment_terms_template` | Ignore Default Payment Terms Template | Check |  |  | 0 |  |  | ✓ |  |
| 158 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 159 | `column_break_147` |  | Column Break |  |  |  |  |  |  |  |
| 160 | `subscription` | Subscription | Link | Subscription |  |  |  |  |  |  |
| 161 | `payments_tab` | Payments | Tab Break |  |  |  |  |  |  |  |
| 162 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 163 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 164 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 165 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 166 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 167 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 168 | `column_break_58` |  | Column Break |  |  |  |  |  |  |  |
| 169 | `company_shipping_address_section` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 170 | `column_break_126` |  | Column Break |  |  |  |  |  |  |  |
| 171 | `company_billing_address_section` | Company Billing Address | Section Break |  |  |  |  |  |  |  |
| 172 | `column_break_130` |  | Column Break |  |  |  |  |  |  |  |
| 173 | `status_section` | Status | Section Break |  |  |  |  |  |  |  |
| 174 | `column_break_177` |  | Column Break |  |  |  |  |  |  |  |
| 175 | `additional_info_section` | Additional Info | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 176 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 177 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 178 | `only_include_allocated_payments` | Only Include Allocated Payments | Check |  |  | 0 |  |  |  | Advance payments allocated against orders will only be fetched |
| 179 | `use_company_roundoff_cost_center` | Use Company Default Round Off Cost Center | Check |  |  | 0 |  |  |  |  |
| 180 | `use_transaction_date_exchange_rate` | Use Transaction Date Exchange Rate | Check |  |  | 0 |  |  |  |  |
| 181 | `supplier_group` | Supplier Group | Link | Supplier Group |  |  |  |  |  |  |
| 182 | `update_outstanding_for_self` | Update Outstanding for Self | Check |  |  | 1 |  |  |  | Debit Note will update it's own outstanding amount, even if 'Return Against' is specified. |
| 183 | `sender` | Sender | Data | Email |  |  |  |  |  |  |
| 184 | `dispatch_address_display` | Dispatch Address | Text Editor |  |  |  |  |  |  |  |
| 185 | `dispatch_address` | Select Dispatch Address  | Link | Address |  |  |  |  |  |  |
| 186 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 187 | `claimed_landed_cost_amount` | Claimed Landed Cost Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 188 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 189 | `section_tax_withholding_entry` | Tax Withholding Entry | Section Break |  |  |  |  |  |  |  |
| 190 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  |  |  |  |  |
| 191 | `tax_withholding_entries` | Tax Withholding Entries | Table | Tax Withholding Entry |  |  |  |  |  |  |
| 192 | `ignore_tax_withholding_threshold` | Ignore Tax Withholding Threshold | Check |  |  | 0 |  |  |  |  |
| 193 | `override_tax_withholding_entries` | Edit Tax Withholding Entries | Check |  |  | 0 |  |  |  |  |
| 194 | `column_break_hcca` |  | Column Break |  |  |  |  |  |  |  |
| 195 | `section_break_ttrv` |  | Section Break |  |  |  |  |  |  |  |
| 196 | `column_break_peap` |  | Column Break |  |  |  |  |  |  |  |
| 197 | `base_totals_section` | Totals (Company Currency) | Section Break |  |  |  |  |  |  |  |
| 198 | `totals_section` | Totals | Section Break |  |  |  |  |  |  |  |
| 199 | `automation_section` | Automation | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/purchase_invoice.js`): hooks [validate, onSubmit, onCancel]

### Purchase Taxes and Charges Template

*standalone · tracked — module Accounts, service `accounts`*
- The taxes and charges, like shipping or insurance, to add to purchases.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 2 | `is_default` | Default | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `disabled` | Disabled | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 6 | `section_break6` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `taxes` | Purchase Taxes and Charges | Table | Purchase Taxes and Charges |  |  |  |  |  |  |
| 8 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/purchase_taxes_and_charges_template.js`): hooks [autoname, validate]

### Repost Accounting Ledger

*standalone · submittable · tracked — module Accounts, service `accounts`*
- Rebuilds the ledger entries of transactions that were posted wrongly.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `amended_from` | Amended From | Link | Repost Accounting Ledger |  |  |  |  |  |  |
| 3 | `vouchers` | Vouchers | Table | Repost Accounting Ledger Items |  |  |  |  |  |  |
| 4 | `column_break_vpup` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `section_break_metl` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `delete_cancelled_entries` | Delete Cancelled Ledger Entries | Check |  |  | 0 |  |  |  |  |
| 7 | `error_section` | Error | Section Break |  |  |  |  |  |  |  |
| 8 | `error_log` | Error Log | Code |  |  |  |  |  |  |  |
| 9 | `miscellaneous_section` | Miscellaneous | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_hrah` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `status` | Status | Select |  Queued In Progress Partially Reposted Completed Failed Cancelled |  |  | ✓ |  |  |  |
| 12 | `scheduled_job` | Scheduled Job | Link | RQ Job |  |  |  |  | ✓ |  |

- **Ported logic** (`services/accounts/controllers/repost_accounting_ledger.js`): hooks [validate, onSubmit]

### Repost Payment Ledger

*standalone · submittable · tracked — module Accounts, service `accounts`*
- Rebuilds the payment ledger so outstanding amounts are right again.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  | ✓ | Today |  |  |  |  |
| 2 | `voucher_type` | Voucher Type | Link | DocType |  |  |  |  |  |  |
| 3 | `amended_from` | Amended From | Link | Repost Payment Ledger |  |  |  |  |  |  |
| 4 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 5 | `selected_vouchers_section` | Vouchers | Section Break |  |  |  |  |  |  |  |
| 6 | `filters_section` | Filters | Section Break |  |  |  |  |  |  |  |
| 7 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `repost_vouchers` | Selected Vouchers | Table | Repost Payment Ledger Items |  |  |  |  |  |  |
| 9 | `repost_status` | Repost Status | Select |  Queued Failed Completed |  |  |  |  |  |  |
| 10 | `status_section` | Status | Section Break |  |  |  |  |  |  |  |
| 11 | `add_manually` | Add Manually | Check |  |  | 0 |  |  |  | Ignore Voucher Type filter and Select Vouchers Manually |
| 12 | `repost_error_log` | Repost Error Log | Long Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/repost_payment_ledger.js`): hooks [validate, onSubmit]

### Sales Invoice

*standalone · submittable · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A bill to a customer for what you sold.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | ACC-SINV-.YYYY.- ACC-SINV-RET-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 4 | `customer_name` | Customer Name | Small Text |  |  |  |  |  |  |  |
| 5 | `tax_id` | Tax Id | Data |  |  |  |  |  |  |  |
| 6 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 7 | `is_pos` | Include Payment (POS) | Check |  |  | 0 |  |  |  |  |
| 8 | `pos_profile` | POS Profile | Link | POS Profile |  |  |  |  |  |  |
| 9 | `is_return` | Is Return (Credit Note) | Check |  |  | 0 |  |  |  |  |
| 10 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 12 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 13 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 14 | `posting_time` | Posting Time | Time |  |  | Now |  |  |  |  |
| 15 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 16 | `due_date` | Payment Due Date | Date |  |  |  | ✓ |  |  |  |
| 17 | `amended_from` | Amended From | Link | Sales Invoice |  |  |  |  |  |  |
| 18 | `return_against` | Return Against | Link | Sales Invoice |  |  |  |  |  |  |
| 19 | `update_billed_amount_in_sales_order` | Update Billed Amount in Sales Order | Check |  |  | 0 |  |  |  |  |
| 20 | `customer_po_details` | Customer PO Details | Section Break |  |  |  |  |  |  |  |
| 21 | `po_no` | Customer's Purchase Order | Data |  |  |  |  |  |  |  |
| 22 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `po_date` | Customer's Purchase Order Date | Date |  |  |  |  |  |  |  |
| 24 | `address_and_contact` | Billing Address | Section Break |  |  |  |  |  |  |  |
| 25 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 26 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 27 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 28 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 29 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  | ✓ |  |
| 30 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 31 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 32 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `shipping_address_name` | Shipping Address Name | Link | Address |  |  |  |  |  |  |
| 34 | `shipping_address` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 35 | `shipping_contact_person` | Shipping Contact Person | Link | Contact |  |  |  |  |  |  |
| 36 | `shipping_contact_display` | Shipping Contact | Small Text |  |  |  |  |  |  |  |
| 37 | `shipping_contact_mobile` | Shipping Contact Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 38 | `shipping_contact_email` | Shipping Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 39 | `company_address` | Company Address Name | Link | Address |  |  |  |  |  |  |
| 40 | `company_address_display` | Company Address | Text Editor |  |  |  |  |  |  |  |
| 41 | `currency_and_price_list` | Currency and Price List | Section Break |  |  |  |  |  |  |  |
| 42 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 43 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Customer Currency is converted to customer's base currency |
| 44 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `selling_price_list` | Price List | Link | Price List | ✓ |  |  |  |  |  |
| 46 | `price_list_currency` | Price List Currency | Link | Currency | ✓ |  |  |  |  |  |
| 47 | `plc_conversion_rate` | Price List Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Price list currency is converted to customer's base currency |
| 48 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 49 | `set_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 50 | `items_section` | Items | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 51 | `update_stock` | Update Stock | Check |  |  | 0 |  |  |  | If checked, updates inventory; stock and accounting entries are created together. Leave unchecked if a Delivery Note is created separately. |
| 52 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 53 | `items` | Items | Table | Sales Invoice Item | ✓ |  |  |  |  |  |
| 54 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 55 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 56 | `packing_list` | Packing List | Section Break | fa fa-suitcase |  |  |  |  |  |  |
| 57 | `packed_items` | Packed Items | Table | Packed Item |  |  |  |  |  |  |
| 58 | `product_bundle_help` | Product Bundle Help | HTML |  |  |  |  |  |  |  |
| 59 | `time_sheet_list` | Time Sheet List | Section Break |  |  |  |  |  |  |  |
| 60 | `timesheets` | Time Sheets | Table | Sales Invoice Timesheet |  |  |  |  |  |  |
| 61 | `total_billing_amount` | Total Billing Amount | Currency | currency |  | 0 |  |  |  |  |
| 62 | `section_break_30` |  | Section Break |  |  |  |  |  |  |  |
| 63 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 64 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 65 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 66 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 68 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 69 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 70 | `taxes_section` | Taxes and Charges | Section Break | fa fa-money |  |  |  |  |  |  |
| 71 | `taxes_and_charges` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 72 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 73 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 74 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 75 | `section_break_40` |  | Section Break |  |  |  |  |  |  |  |
| 76 | `taxes` | Sales Taxes and Charges | Table | Sales Taxes and Charges |  |  |  |  |  |  |
| 77 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 78 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 79 | `section_break_43` |  | Section Break |  |  |  |  |  |  |  |
| 80 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 81 | `column_break_47` |  | Column Break |  |  |  |  |  |  |  |
| 82 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 83 | `loyalty_points_redemption` | Loyalty Points Redemption | Section Break |  |  |  |  |  |  |  |
| 84 | `loyalty_points` | Loyalty Points | Int |  |  |  |  |  |  |  |
| 85 | `loyalty_amount` | Loyalty Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 86 | `redeem_loyalty_points` | Redeem Loyalty Points | Check |  |  | 0 |  |  |  |  |
| 87 | `column_break_77` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `loyalty_program` | Loyalty Program | Link | Loyalty Program |  |  |  |  |  |  |
| 89 | `loyalty_redemption_account` | Redemption Account | Link | Account |  |  |  |  |  |  |
| 90 | `loyalty_redemption_cost_center` | Redemption Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 91 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 92 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 93 | `column_break_51` |  | Column Break |  |  |  |  |  |  |  |
| 94 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 95 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 96 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 97 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 98 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 99 | `base_in_words` | In Words | Small Text |  |  |  |  |  |  | In Words will be visible once you save the Sales Invoice. |
| 100 | `column_break5` |  | Column Break |  |  |  |  |  |  |  |
| 101 | `grand_total` | Grand Total | Currency | currency | ✓ |  | ✓ |  |  |  |
| 102 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 103 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 104 | `in_words` | In Words | Small Text |  |  |  |  |  |  |  |
| 105 | `total_advance` | Total Advance | Currency | party_account_currency |  |  |  |  |  |  |
| 106 | `outstanding_amount` | Outstanding Amount | Currency | party_account_currency |  |  |  |  |  |  |
| 107 | `advances_section` | Advance Payments | Section Break | fa fa-money |  |  |  |  |  |  |
| 108 | `allocate_advances_automatically` | Allocate Advances Automatically (FIFO) | Check |  |  | 0 |  |  |  |  |
| 109 | `get_advances` | Get Advances Received | Button | set_advances |  |  |  |  |  |  |
| 110 | `advances` | Advances | Table | Sales Invoice Advance |  |  |  |  |  |  |
| 111 | `payment_schedule_section` | Payment Terms | Section Break |  |  |  |  |  |  |  |
| 112 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 113 | `payment_schedule` | Payment Schedule | Table | Payment Schedule |  |  |  |  |  |  |
| 114 | `payments_section` | Payments | Section Break | fa fa-money |  |  |  |  |  |  |
| 115 | `cash_bank_account` | Cash/Bank Account | Link | Account |  |  |  |  | ✓ |  |
| 116 | `payments` | Sales Invoice Payment | Table | Sales Invoice Payment |  |  |  |  |  |  |
| 117 | `section_break_84` |  | Section Break |  |  |  |  |  |  |  |
| 118 | `base_paid_amount` | Paid Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 119 | `column_break_86` |  | Column Break |  |  |  |  |  |  |  |
| 120 | `paid_amount` | Paid Amount | Currency | currency |  |  |  |  |  |  |
| 121 | `section_break_88` | Changes | Section Break |  |  |  |  |  |  |  |
| 122 | `base_change_amount` | Base Change Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 123 | `column_break_90` |  | Column Break |  |  |  |  |  |  |  |
| 124 | `change_amount` | Change Amount | Currency | currency |  |  |  |  |  |  |
| 125 | `account_for_change_amount` | Account for Change Amount | Link | Account |  |  |  |  |  |  |
| 126 | `write_off_amount` | Write Off Amount | Currency | currency |  |  |  |  |  |  |
| 127 | `base_write_off_amount` | Write Off Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 128 | `write_off_outstanding_amount_automatically` | Write Off Outstanding Amount | Check |  |  | 0 |  |  |  |  |
| 129 | `column_break_74` |  | Column Break |  |  |  |  |  |  |  |
| 130 | `write_off_account` | Write Off Account | Link | Account |  |  |  |  |  |  |
| 131 | `write_off_cost_center` | Write Off Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 132 | `terms_section_break` | Terms and Conditions | Section Break |  |  |  |  |  |  |  |
| 133 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 134 | `terms` | Terms and Conditions Details | Text Editor |  |  |  |  |  |  |  |
| 135 | `edit_printing_settings` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 136 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 137 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 138 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 139 | `column_break_84` |  | Column Break |  |  |  |  |  |  |  |
| 140 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 141 | `more_information` | Additional Info | Section Break |  |  |  |  |  |  |  |
| 142 | `inter_company_invoice_reference` | Inter Company Invoice Reference | Link | Purchase Invoice |  |  |  |  |  |  |
| 143 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  | ✓ |  |
| 144 | `is_discounted` | Is Discounted | Check |  |  | 0 |  |  |  |  |
| 145 | `status` | Status | Select |  Draft Return Credit Note Issued Submitted Paid Partly Paid Unpaid Unpaid and Discounted Partly Paid and Discounted Overdue and Discounted Overdue Cancelled Internal Transfer |  | Draft | ✓ |  |  |  |
| 146 | `more_info` | Accounting Details | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 147 | `debit_to` | Debit To | Link | Account | ✓ |  |  |  |  |  |
| 148 | `party_account_currency` | Party Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 149 | `is_opening` | Is Opening Entry | Select | No Yes |  | No |  |  | ✓ |  |
| 150 | `column_break8` |  | Column Break |  |  |  |  |  |  |  |
| 151 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 152 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 153 | `column_break10` |  | Column Break |  |  |  |  |  |  |  |
| 154 | `commission_rate` | Commission Rate (%) | Float |  |  |  |  |  |  |  |
| 155 | `total_commission` | Total Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 156 | `sales_team` | Sales Contributions and Incentives | Table | Sales Team |  |  |  |  |  |  |
| 157 | `subscription_section` | Subscription | Section Break |  |  |  |  |  |  |  |
| 158 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 159 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 160 | `column_break_140` |  | Column Break |  |  |  |  |  |  |  |
| 161 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 162 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 163 | `against_income_account` | Against Income Account | Small Text |  |  |  |  |  | ✓ |  |
| 164 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 165 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 166 | `is_consolidated` | Is Consolidated | Check |  |  | 0 |  |  |  |  |
| 167 | `is_internal_customer` | Is Internal Customer | Check |  |  | 0 |  |  |  |  |
| 168 | `company_tax_id` | Company Tax ID | Data |  |  |  |  |  |  |  |
| 169 | `unrealized_profit_loss_account` | Unrealized Profit / Loss Account | Link | Account |  |  |  |  |  | Unrealized Profit / Loss account for intra-company transfers |
| 170 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  | Company which internal customer represents |
| 171 | `set_target_warehouse` | Set Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 172 | `is_debit_note` | Is Rate Adjustment Entry (Debit Note) | Check |  |  | 0 |  |  |  | Issue a debit note against an existing Sales Invoice to adjust the rate. The quantity will be retained from the original invoice. |
| 173 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 174 | `additional_discount_account` | Discount Account | Link | Account |  |  |  |  | ✓ |  |
| 175 | `dispatch_address_name` | Dispatch Address Name | Link | Address |  |  |  |  |  |  |
| 176 | `dispatch_address` | Dispatch Address | Text Editor |  |  |  |  |  |  |  |
| 177 | `ignore_default_payment_terms_template` | Ignore Default Payment Terms Template | Check |  |  | 0 |  |  | ✓ |  |
| 178 | `total_billing_hours` | Total Billing Hours | Float |  |  |  |  |  |  |  |
| 179 | `amount_eligible_for_commission` | Amount Eligible for Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 180 | `subscription` | Subscription | Link | Subscription |  |  |  |  |  |  |
| 181 | `is_cash_or_non_trade_discount` | Is Cash or Non Trade Discount | Check |  |  | 0 |  |  |  |  |
| 182 | `contact_and_address_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 183 | `payments_tab` | Payments | Tab Break |  |  |  |  |  |  |  |
| 184 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 185 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 186 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 187 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 188 | `column_break_39` |  | Column Break |  |  |  |  |  |  |  |
| 189 | `section_break_42` |  | Section Break |  |  |  |  |  |  |  |
| 190 | `column_break_55` |  | Column Break |  |  |  |  |  |  |  |
| 191 | `shipping_address_section` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 192 | `company_address_section` | Company Address | Section Break |  |  |  |  |  |  |  |
| 193 | `shipping_addr_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 194 | `company_addr_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 195 | `column_break_52` |  | Column Break |  |  |  |  |  |  |  |
| 196 | `section_break_104` |  | Section Break |  |  |  |  |  |  |  |
| 197 | `column_break_106` |  | Column Break |  |  |  |  |  |  |  |
| 198 | `write_off_section` | Write Off | Section Break |  |  |  |  |  |  |  |
| 199 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 200 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 201 | `only_include_allocated_payments` | Only Include Allocated Payments | Check |  |  | 0 |  |  |  | Advance payments allocated against orders will only be fetched |
| 202 | `use_company_roundoff_cost_center` | Use Company default Cost Center for Round off | Check |  |  | 0 |  |  |  |  |
| 203 | `update_billed_amount_in_delivery_note` | Update Billed Amount in Delivery Note | Check |  |  | 1 |  |  |  |  |
| 204 | `dont_create_loyalty_points` | Don't Create Loyalty Points | Check |  |  | 0 |  |  |  |  |
| 205 | `coupon_code` | Coupon Code | Link | Coupon Code |  |  |  |  |  |  |
| 206 | `update_outstanding_for_self` | Update Outstanding for Self | Check |  |  | 1 |  |  |  | Credit Note will update it's own outstanding amount, even if 'Return Against' is specified. |
| 207 | `column_break_imbx` |  | Column Break |  |  |  |  |  |  |  |
| 208 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 209 | `utm_content` | Content | Data |  |  |  |  |  |  |  |
| 210 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 211 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 212 | `company_contact_person` | Company Contact Person | Link | Contact |  |  |  |  |  |  |
| 213 | `is_created_using_pos` | Is created using POS | Check |  |  | 0 |  |  | ✓ |  |
| 214 | `pos_closing_entry` | POS Closing Entry | Link | POS Closing Entry |  |  |  |  | ✓ |  |
| 215 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 216 | `has_subcontracted` | Has Subcontracted | Check |  |  | 0 |  |  | ✓ |  |
| 217 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 218 | `apply_tds` | Consider for Tax Withholding | Check |  |  | 0 |  |  |  |  |
| 219 | `section_tax_withholding_entry` | Tax Withholding Entry | Section Break |  |  |  |  |  |  |  |
| 220 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  |  |  |  |  |
| 221 | `tax_withholding_entries` | Tax Withholding Entries | Table | Tax Withholding Entry |  |  |  |  |  |  |
| 222 | `ignore_tax_withholding_threshold` | Ignore Tax Withholding Threshold | Check |  |  | 0 |  |  |  |  |
| 223 | `override_tax_withholding_entries` | Edit Tax Withholding Entries | Check |  |  | 0 |  |  |  |  |
| 224 | `totals_section` | Totals | Section Break | fa fa-money |  |  |  |  |  |  |
| 225 | `base_totals_section` | Totals (Company Currency) | Section Break | Company:company:default_currency |  |  |  |  |  |  |
| 226 | `column_break_xjag` |  | Column Break |  |  |  |  |  |  |  |
| 227 | `additional_discount_section` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 228 | `sales_team_section` | Sales Team | Section Break |  |  |  |  |  |  |  |
| 229 | `commission_section` | Commission | Section Break | fa fa-group |  |  |  |  |  |  |
| 230 | `column_break_ixxw` |  | Column Break |  |  |  |  |  |  |  |
| 231 | `utm_analytics_section` | UTM Analytics | Section Break |  |  |  |  |  |  |  |
| 232 | `section_break_vacb` |  | Section Break |  |  |  |  |  |  |  |
| 233 | `column_break_rdks` |  | Column Break |  |  |  |  |  |  |  |
| 234 | `automation_section` | Automation | Section Break |  |  |  |  |  |  |  |
| 235 | `title` | Title | Data |  |  |  |  |  |  |  |
| 236 | `change_adjustment` | Change Adjustment | Currency | currency |  |  |  |  |  | Change kept by the store (positive) or extra change given (negative). Change Amount is reduced by this amount. |
| 237 | `base_change_adjustment` | Base Change Adjustment (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 238 | `change_adjustment_account` | Change Adjustment Account | Link | Account |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/sales_invoice.js`): hooks [validate, onSubmit, onCancel]

### Sales Taxes and Charges Template

*standalone · tracked — module Accounts, service `accounts`*
- The taxes and charges, like shipping or insurance, to add to sales.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 2 | `is_default` | Default | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 6 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `taxes` | Sales Taxes and Charges | Table | Sales Taxes and Charges |  |  |  |  |  | * Will be calculated in the transaction. |
| 8 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/sales_taxes_and_charges_template.js`): hooks [autoname, validate]

### Share Transfer

*standalone · submittable · tracked — module Accounts, service `accounts`*
- **Naming:** `ACC-SHT-.YYYY.-.#####`
- A record of shares issued, bought back or moved between shareholders.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `transfer_type` | Transfer Type | Select |  Issue Purchase Transfer | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `date` | Date | Date |  | ✓ |  |  |  |  |  |
| 4 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `from_shareholder` | From Shareholder | Link | Shareholder |  |  |  |  |  |  |
| 6 | `from_folio_no` | From Folio No | Data |  |  |  |  |  |  |  |
| 7 | `equity_or_liability_account` | Equity/Liability Account | Link | Account | ✓ |  |  |  |  |  |
| 8 | `asset_account` | Asset Account | Link | Account |  |  |  |  |  |  |
| 9 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `to_shareholder` | To Shareholder | Link | Shareholder |  |  |  |  |  |  |
| 11 | `to_folio_no` | To Folio No | Data |  |  |  |  |  |  |  |
| 12 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `share_type` | Share Type | Link | Share Type | ✓ |  |  |  |  |  |
| 14 | `from_no` | From No | Int |  | ✓ |  |  |  |  | (including) |
| 15 | `rate` | Rate | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 16 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `no_of_shares` | No of Shares | Int |  | ✓ |  |  |  |  |  |
| 18 | `to_no` | To No | Int |  | ✓ |  |  |  |  | (including) |
| 19 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 20 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 22 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 23 | `remarks` | Remarks | Long Text |  |  |  |  |  |  |  |
| 24 | `amended_from` | Amended From | Link | Share Transfer |  |  |  |  |  |  |
| 25 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/share_transfer.js`): hooks [validate, onSubmit, onCancel]

### Share Type

*standalone · tracked — module Accounts, service `accounts`*
- **Naming:** `field:title`
- A class of shares, like equity or preference.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Long Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/share_type.js`): hooks [validate]

### Shareholder

*standalone · tracked · naming:By "Naming Series" field — module Accounts, service `accounts`*
- **Naming:** `naming_series:`
- A person or company that owns shares in your company.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `naming_series` |  | Select | ACC-SH-.YYYY.- |  |  |  |  |  |  |
| 4 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `folio_no` | Folio no. | Data |  |  |  |  | ✓ |  |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 8 | `is_company` | Is Company | Check |  |  | 0 |  |  | ✓ |  |
| 9 | `address_contacts` | Address and Contacts | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 10 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 11 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 13 | `section_break_3` | Share Balance | Section Break |  |  |  |  |  |  |  |
| 14 | `share_balance` | Share Balance | Table | Share Balance |  |  |  |  |  |  |
| 15 | `contact_list` | Contact List | Code |  |  |  |  |  | ✓ | Hidden list maintaining the list of contacts linked to Shareholder |

- **Ported logic** (`services/accounts/controllers/shareholder.js`): hooks [validate]

### Shipping Rule

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:label`
- Works out the shipping charge on a sale or purchase.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Shipping Rule Label | Data |  | ✓ |  |  | ✓ |  | example: Next Day Shipping |
| 2 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `shipping_rule_type` | Shipping Rule Type | Select | Selling Buying |  |  |  |  |  |  |
| 5 | `section_break_10` | Accounting | Section Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `account` | Shipping Account | Link | Account | ✓ |  |  |  |  |  |
| 9 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 10 | `shipping_amount_section` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `calculate_based_on` | Calculate Based On | Select | Fixed Net Total Net Weight |  | Fixed | ✓ |  |  | With a discount on Grand Total, Net Total is taken before the discount. |
| 12 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `shipping_amount` | Shipping Amount | Currency |  |  |  |  |  |  |  |
| 14 | `rule_conditions_section` | Shipping Rule Conditions | Section Break |  |  |  |  |  |  |  |
| 15 | `conditions` | Shipping Rule Conditions | Table | Shipping Rule Condition |  |  |  |  |  |  |
| 16 | `section_break_6` | Restrict to Countries | Section Break |  |  |  |  |  |  |  |
| 17 | `countries` | Valid for Countries | Table | Shipping Rule Country |  |  |  |  |  |  |
| 18 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 19 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `project` | Project | Link | Project |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/shipping_rule.js`): hooks [validate]

### Subscription

*standalone · tracked · naming:Expression — module Accounts, service `accounts`*
- **Naming:** `ACC-SUB-.YYYY.-.#####`
- Bills a customer or supplier for the same things on a schedule.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cb_1` |  | Column Break |  |  |  |  |  |  |  |
| 2 | `status` | Status | Select |  Trialing Active Grace Period Cancelled Unpaid Completed Refunded |  |  |  |  |  |  |
| 3 | `subscription_period` | Subscription Period | Section Break |  |  |  |  |  |  |  |
| 4 | `cancelation_date` | Cancelation Date | Date |  |  |  |  |  |  |  |
| 5 | `trial_period_start` | Trial Period Start Date | Date |  |  |  |  |  |  |  |
| 6 | `trial_period_end` | Trial Period End Date | Date |  |  |  |  |  |  |  |
| 7 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `billing_period_section` | Billing Period | Section Break |  |  |  |  |  |  |  |
| 9 | `current_invoice_start` | Current Invoice Start | Date |  |  |  |  |  |  |  |
| 10 | `current_invoice_end` | Current Invoice End | Date |  |  |  |  |  |  |  |
| 11 | `billing_period_cb` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `next_billing_period_start` | Next Billing Period Start | Date |  |  |  |  |  |  |  |
| 13 | `next_billing_period_end` | Next Billing Period End | Date |  |  |  |  |  |  |  |
| 14 | `days_until_due` | Days Until Due | Int |  |  | 0 |  |  |  | Number of days that the subscriber has to pay invoices generated by this subscription |
| 15 | `cancel_at_period_end` | Cancel When Period Ends | Check |  |  | 0 |  |  |  |  |
| 16 | `billing_history_section` | Billing History | Section Break |  |  |  |  |  |  |  |
| 17 | `billing_heatmap` | Billing Heatmap | HTML |  |  |  |  |  |  |  |
| 18 | `sb_4` | Plans | Section Break |  |  |  |  |  |  |  |
| 19 | `plans` | Plans | Table | Subscription Plan Detail | ✓ |  |  |  |  |  |
| 20 | `sb_1` | Taxes | Section Break |  |  |  |  |  |  |  |
| 21 | `sb_2` | Discounts | Section Break |  |  |  |  |  |  |  |
| 22 | `apply_additional_discount` | Apply Additional Discount On | Select |  Grand Total Net Total |  |  |  |  |  |  |
| 23 | `cb_2` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `additional_discount_percentage` | Additional Discount Percentage | Percent |  |  |  |  |  |  |  |
| 25 | `additional_discount_amount` | Additional Discount Amount | Currency |  |  |  |  |  |  |  |
| 26 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 27 | `party_type` | Party Type | Link | DocType | ✓ |  |  |  |  |  |
| 28 | `party` | Party | Dynamic Link | party_type | ✓ |  | ✓ |  |  |  |
| 29 | `sales_tax_template` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 30 | `purchase_tax_template` | Purchase Taxes and Charges Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 31 | `follow_calendar_months` | Follow Calendar Months | Check |  |  | 0 |  |  |  | If this is checked subsequent new invoices will be created on calendar  month and quarter start dates irrespective of current invoice start date |
| 32 | `generate_new_invoices_past_due_date` | Bill Even If Previous Invoice Unpaid | Check |  |  | 0 |  |  |  | New invoices will be generated as per schedule even if current invoices are unpaid or past due date |
| 33 | `end_date` | Subscription End Date | Date |  |  |  |  |  |  |  |
| 34 | `start_date` | Subscription Start Date | Date |  |  |  |  |  |  |  |
| 35 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 36 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 37 | `submit_invoice` | Submit Generated Invoices | Check |  |  | 1 |  |  |  |  |
| 38 | `generate_invoice_at` | Generate Invoice At | Select | Postpaid (bill at period end) Prepaid (bill at period start) Bill N days before period start | ✓ | Postpaid (bill at period end) |  |  |  |  |
| 39 | `number_of_days` | Number of Days | Int |  |  |  |  |  |  |  |
| 40 | `section_break_jznv` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/subscription.js`): hooks [validate, onSubmit, onCancel]

### Subscription Plan

*standalone · tracked · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:plan_name`
- What a subscription bills for, and at what price.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `plan_name` | Plan Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `item` | Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `price_determination` | Subscription Price Based On | Select |  Fixed Rate Based On Price List Monthly Rate | ✓ |  |  |  |  |  |
| 7 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `cost` | Cost | Currency | currency |  |  | ✓ |  |  |  |
| 9 | `price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 10 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `billing_interval` | Billing Interval | Select | Day Week Month Year | ✓ | Day | ✓ |  |  |  |
| 12 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `billing_interval_count` | Billing Interval Count | Int |  | ✓ | 1 |  |  |  | Number of intervals for the interval field e.g if Interval is 'Days' and Billing Interval Count is 3, invoices will be generated every 3 days |
| 14 | `payment_plan_section` | Payment Plan | Section Break |  |  |  |  |  |  |  |
| 15 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 17 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 19 | `product_price_id` | Product Price ID | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/subscription_plan.js`): hooks [validate]

### Subscription Settings

*standalone · single · tracked — module Accounts, service `accounts`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `grace_period` | Grace Period | Int |  |  | 1 |  |  |  | Number of days after the invoice due date before canceling the subscription or marking it as unpaid |
| 2 | `cancel_after_grace` | Cancel Subscription After Grace Period | Check |  |  | 0 |  |  |  |  |
| 3 | `prorate` | Prorate | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/subscription_settings.js`): hooks [validate]

### Tax Category

*standalone · tracked · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:title`
- Picks the right tax template for a customer, supplier or address.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Item Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/tax_category.js`): hooks [validate]

### Tax Rule

*standalone — module Accounts, service `accounts`*
- **Naming:** `ACC-TAX-RULE-.YYYY.-.#####`
- Applies a tax template automatically when its conditions match.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tax_type` | Tax Type | Select | Sales Purchase |  | Sales | ✓ |  |  |  |
| 2 | `use_for_shopping_cart` | Use for Shopping Cart | Check |  |  | 1 |  |  |  |  |
| 3 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `sales_tax_template` | Sales Tax Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 5 | `purchase_tax_template` | Purchase Tax Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 6 | `filters` | Filters | Section Break |  |  |  |  |  |  |  |
| 7 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 8 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 9 | `billing_city` | Billing City | Data |  |  |  |  |  |  |  |
| 10 | `billing_county` | Billing County | Data |  |  |  |  |  |  |  |
| 11 | `billing_state` | Billing State | Data |  |  |  |  |  |  |  |
| 12 | `billing_zipcode` | Billing Zipcode | Data |  |  |  |  |  |  |  |
| 13 | `billing_country` | Billing Country | Link | Country |  |  |  |  |  |  |
| 14 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 15 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 17 | `supplier_group` | Supplier Group | Link | Supplier Group |  |  |  |  |  |  |
| 18 | `shipping_city` | Shipping City | Data |  |  |  |  |  |  |  |
| 19 | `shipping_county` | Shipping County | Data |  |  |  |  |  |  |  |
| 20 | `shipping_state` | Shipping State | Data |  |  |  |  |  |  |  |
| 21 | `shipping_zipcode` | Shipping Zipcode | Data |  |  |  |  |  |  |  |
| 22 | `shipping_country` | Shipping Country | Link | Country |  |  |  |  |  |  |
| 23 | `section_break_4` | Validity | Section Break |  |  |  |  |  |  |  |
| 24 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 25 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 27 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `priority` | Priority | Int |  |  | 1 |  |  |  |  |
| 29 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `company` | Company | Link | Company |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/tax_rule.js`): hooks [validate]

### Tax Withholding Category

*standalone · tracked · naming:Set by user — module Accounts, service `accounts`*
- **Naming:** `Prompt`
- Rates and thresholds for tax withheld on payments, like TDS.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `category_name` | Category Name | Data |  |  |  | ✓ |  |  |  |
| 2 | `section_break_8` | Tax Withholding Rates | Section Break |  |  |  |  |  |  |  |
| 3 | `rates` | Rates | Table | Tax Withholding Rate | ✓ |  |  |  |  |  |
| 4 | `section_break_7` | Account Details | Section Break |  |  |  |  |  |  |  |
| 5 | `accounts` | Accounts | Table | Tax Withholding Account | ✓ |  |  |  |  |  |
| 6 | `category_details_section` | Category Details | Section Break |  |  |  |  |  |  |  |
| 7 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `tax_on_excess_amount` | Only Deduct Tax On Excess Amount  | Check |  |  | 0 |  |  |  | Tax withheld only for amount exceeding cumulative threshold |
| 9 | `round_off_tax_amount` | Round Off Tax Amount | Check |  |  | 0 |  |  |  | Checking this will round off the tax amount to the nearest integer |
| 10 | `tax_deduction_basis` | Deduct Tax On Basis | Select |  Gross Total Net Total | ✓ | Net Total |  |  |  |  |
| 11 | `disable_cumulative_threshold` | Disable Cumulative Threshold | Check |  |  | 0 |  |  |  | When checked, only transaction threshold will be applied for transaction individually |
| 12 | `disable_transaction_threshold` | Disable Transaction Threshold | Check |  |  | 0 |  |  |  | When checked, only cumulative threshold will be applied |

- **Ported logic** (`services/accounts/controllers/tax_withholding_category.js`): hooks [validate]

### Tax Withholding Group

*standalone · naming:By fieldname — module Accounts, service `accounts`*
- **Naming:** `field:group_name`
- A group of tax withholding categories that apply together.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `group_name` | Group Name | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/accounts/controllers/tax_withholding_group.js`): hooks [validate]

### Unreconcile Payment

*standalone · submittable · tracked — module Accounts, service `accounts`*
- Undo a payment's match against invoices.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `amended_from` | Amended From | Link | Unreconcile Payment |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 3 | `voucher_type` | Voucher Type | Link | DocType |  |  |  |  |  |  |
| 4 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  |  |  |  |  |
| 5 | `get_allocations` | Get Allocations | Button |  |  |  |  |  |  |  |
| 6 | `allocations` | Allocations | Table | Unreconcile Payment Entries |  |  |  |  |  |  |

- **Ported logic** (`services/accounts/controllers/unreconcile_payment.js`): hooks [validate, onSubmit]

---

## Child Tables

### Accounting Dimension Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `reference_document` | Reference Document | Link | DocType |  |  |  |  | ✓ |  |
| 3 | `default_dimension` | Default Dimension | Dynamic Link | reference_document |  |  | ✓ |  |  |  |
| 4 | `mandatory_for_bs` | Mandatory For Balance Sheet | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `mandatory_for_pl` | Mandatory For Profit and Loss Account | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `automatically_post_balancing_accounting_entry` | Automatically post balancing accounting entry | Check |  |  | 0 |  |  |  |  |
| 7 | `offsetting_account` | Offsetting Account | Link | Account |  |  |  |  |  |  |
| 8 | `column_break_lqns` |  | Column Break |  |  |  |  |  |  |  |

### Advance Taxes and Charges

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `charge_type` | Type | Select |  Actual On Paid Amount On Previous Row Amount On Previous Row Total | ✓ |  | ✓ |  |  |  |
| 2 | `row_id` | Reference Row # | Data |  |  |  |  |  |  |  |
| 3 | `account_head` | Account Head | Link | Account | ✓ |  | ✓ |  |  |  |
| 4 | `col_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Small Text |  | ✓ |  |  |  |  |  |
| 6 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 7 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 8 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 10 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `rate` | Tax Rate | Float |  |  |  | ✓ |  |  |  |
| 12 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `tax_amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 14 | `total` | Total | Currency | currency |  |  | ✓ |  |  |  |
| 15 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `base_tax_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `add_deduct_tax` | Add Or Deduct | Select | Add Deduct | ✓ |  |  |  |  |  |
| 19 | `included_in_paid_amount` | Considered In Paid Amount | Check |  |  | 0 |  |  |  |  |
| 20 | `currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 21 | `net_amount` | Net Amount | Currency | currency |  |  | ✓ |  |  |  |
| 22 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 23 | `set_by_item_tax_template` | Set by Item Tax Template | Check |  |  | 0 |  |  | ✓ |  |
| 24 | `is_tax_withholding_account` | Is Tax Withholding Account | Check |  |  | 0 |  |  |  |  |

### Allowed Dimension

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `accounting_dimension` | Accounting Dimension | Link | DocType |  |  |  |  |  |  |
| 2 | `dimension_value` |  | Dynamic Link | accounting_dimension |  |  | ✓ |  |  |  |

### Allowed To Transact With

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |

### Applicable On Account

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `applicable_on_account` | Accounts | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `is_mandatory` | Is Mandatory | Check |  |  | 0 | ✓ |  |  |  |

### Bank Clearance Detail

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_document` | Payment Document | Link | DocType |  |  |  |  |  |  |
| 2 | `payment_entry` | Payment Entry | Dynamic Link | payment_document |  |  | ✓ |  |  |  |
| 3 | `against_account` | Against Account | Data |  |  |  | ✓ |  |  |  |
| 4 | `amount` | Amount | Data |  |  |  | ✓ |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `posting_date` | Posting Date | Date |  |  |  |  |  |  |  |
| 7 | `cheque_number` | Cheque Number | Data |  |  |  | ✓ |  |  |  |
| 8 | `cheque_date` | Cheque Date | Date |  |  |  | ✓ |  |  |  |
| 9 | `clearance_date` | Clearance Date | Date |  |  |  | ✓ |  |  |  |

### Bank Statement Import Log Column Map

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `header_text` | Header Text | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `maps_to` | Maps To | Select | Do not import Date Withdrawal Deposit Amount Description Reference Transaction Type Debit/Credit Balance Included Fee Excluded Fee Party Name/Account Holder Party Account No. Party IBAN | ✓ |  | ✓ |  |  |  |
| 3 | `index` | Index | Int |  | ✓ |  | ✓ |  |  |  |
| 4 | `variable` | Variable | Data |  |  |  |  |  |  |  |

### Bank Transaction Mapping

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bank_transaction_field` | Field in Bank Transaction | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `file_field` | Column in Bank File | Data |  | ✓ |  | ✓ |  |  |  |

### Bank Transaction Payments

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_document` | Payment Document | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `payment_entry` | Payment Entry | Dynamic Link | payment_document | ✓ |  | ✓ |  |  |  |
| 3 | `allocated_amount` | Allocated Amount | Currency |  | ✓ |  | ✓ |  |  |  |
| 4 | `clearance_date` | Clearance Date | Date |  |  |  |  |  |  |  |
| 5 | `reconciliation_type` | Reconciliation Type | Select | Matched Voucher Created |  | Matched |  |  |  |  |

### Bank Transaction Rule Accounts

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `party_type` | Party Type | Link | Party Type |  |  |  |  |  |  |
| 3 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 4 | `debit` | Debit | Data |  |  |  |  |  |  |  |
| 5 | `credit` | Credit | Data |  |  |  |  |  |  |  |
| 6 | `user_remark` | User Remark | Small Text |  |  |  |  |  |  |  |

### Bank Transaction Rule Description Conditions

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `check` | Check | Select | Contains Starts With Ends With Regex | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Value | Small Text |  | ✓ |  | ✓ |  |  |  |

### Budget Account

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `budget_amount` | Budget Amount | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |

### Budget Distribution

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `start_date` | Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `end_date` | End Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `amount` | Amount | Currency |  | ✓ |  | ✓ |  |  |  |
| 4 | `percent` | Percent | Percent |  | ✓ |  | ✓ |  |  |  |

### Campaign Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `campaign` | Campaign | Link | UTM Campaign |  |  | ✓ |  |  |  |

### Cashier Closing Payments

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment | ✓ |  | ✓ |  |  |  |
| 2 | `amount` | Amount | Float |  |  | 0.00 | ✓ |  |  |  |

### Closed Document

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `closed` | Closed | Check |  |  | 0 | ✓ |  |  |  |

### Cost Center Allocation Percentage

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cost_center` | Cost Center | Link | Cost Center | ✓ |  | ✓ |  |  |  |
| 2 | `percentage` | Percentage (%) | Percent |  | ✓ |  | ✓ |  |  |  |

### Currency Exchange Settings Details

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Value | Data |  | ✓ |  | ✓ |  |  |  |

### Currency Exchange Settings Result

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |

### Customer Group Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_group` | Customer Group | Link | Customer Group |  |  | ✓ |  |  |  |

### Customer Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer` | Customer  | Link | Customer |  |  | ✓ |  |  |  |

### Discounted Invoice

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_invoice` | Invoice | Link | Sales Invoice | ✓ |  | ✓ |  |  |  |
| 2 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 3 | `posting_date` | Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `outstanding_amount` | Outstanding Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `debit_to` | Debit to | Link | Account |  |  |  |  |  |  |

### Dunning Letter Text

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `language` | Language | Link | Language |  |  | ✓ |  |  |  |
| 2 | `is_default_language` | Is Default Language | Check |  |  | 0 |  |  |  |  |
| 3 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `body_text` | Body Text | Text Editor |  |  |  | ✓ |  |  | Letter or Email Body Text |
| 5 | `closing_text` | Closing Text | Text Editor |  |  |  | ✓ |  |  | Letter or Email Closing Text |
| 6 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `body_and_closing_text_help` | Body and Closing Text Help | HTML | <h4>Body Text and Closing Text Example</h4>  <div>We have noticed that the following payments, totaling {{ currency }} {{ total_outstanding }}, are overdue:</div> <ul> {% for row in overdue_payments %} <li>Invoice {{ row.sales_invoice }}: {{ currency }} {{ row.outstanding }}, due on {{ row.due_date }}.</li> {% endfor %} </ul> <div>Please pay the amount due immediately to avoid any further dunning cost.</div>  <h4>How to get fieldnames</h4>  <p>The fieldnames you can use in your template are the fields in the document. You can find out the fields of any documents via Setup &gt; Customize Form View and selecting Dunning or Overdue Payment for the payment rows</p>  <h4>Templating</h4>  <p>Templates are compiled using the Jinja Templating Language. To learn more about Jinja, <a class="strong" href="http://jinja.pocoo.org/docs/dev/templates/">read this documentation.</a></p> |  |  |  |  |  |  |

### Exchange Rate Revaluation Account

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 3 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 6 | `balance_in_account_currency` | Balance In Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 7 | `balances` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `current_exchange_rate` | Current Exchange Rate | Float |  |  |  |  |  |  |  |
| 9 | `balance_in_base_currency` | Balance In Base Currency | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 10 | `column_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `new_exchange_rate` | New Exchange Rate | Float |  | ✓ |  | ✓ |  |  |  |
| 12 | `new_balance_in_base_currency` | New Balance In Base Currency | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 13 | `gain_loss` | Gain/Loss | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 14 | `zero_balance` | Zero Balance | Check |  |  | 0 |  |  |  | This Account has '0' balance in either Base Currency or Account Currency |
| 15 | `new_balance_in_account_currency` | New Balance In Account Currency | Currency | account_currency |  |  |  |  |  |  |
| 16 | `account_balances` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_46yz` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `column_break_xown` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `column_break_ukce` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `section_break_ngrs` |  | Section Break |  |  |  |  |  |  |  |

### Financial Report Row

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_code` | Line Reference | Data |  |  |  | ✓ |  |  | Code to reference this line in formulas (e.g., REV100, EXP200, ASSET100) |
| 2 | `display_name` | Display Name | Data |  |  |  | ✓ |  |  | Text displayed on the financial statement (e.g., 'Total Revenue', 'Cash and Cash Equivalents') |
| 3 | `indentation_level` | Indent Level | Int |  |  |  | ✓ |  |  | Indentation level: 0 = Main heading, 1 = Sub-category, 2 = Individual accounts, etc. |
| 4 | `data_source` | Data Source | Select |  Account Data Calculated Amount Custom API Blank Line Column Break Section Break |  |  | ✓ |  |  | How this line gets its data |
| 5 | `balance_type` | Balance Type | Select |  Opening Balance Closing Balance Period Movement (Debits - Credits) |  |  | ✓ |  |  | Opening Balance = Start of period, Closing Balance = End of period, Period Movement = Net change during period |
| 6 | `column_break_hxqu` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `bold_text` | Bold Text | Check |  |  | 0 |  |  |  | Bold text for emphasis (totals, major headings) |
| 8 | `italic_text` | Italic Text | Check |  |  | 0 |  |  |  | Italic text for subtotals or notes |
| 9 | `hidden_calculation` | Hidden Line (Internal Use Only) | Check |  |  | 0 |  |  |  | Calculate but don't show on final report |
| 10 | `hide_when_empty` | Hide If Zero | Check |  |  | 0 |  |  |  | Hide this line if amount is zero |
| 11 | `reverse_sign` | Reverse Sign | Check |  |  | 0 | ✓ |  |  | Show negative values as positive (for expenses in P&L) |
| 12 | `section_break_ornw` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `calculation_formula` | Formula or Account Filter | Code |  |  |  |  |  |  |  |
| 14 | `formula_description` |  | HTML |  |  |  |  |  |  |  |
| 15 | `include_in_charts` | Include in Charts | Check |  |  | 0 |  |  |  | If enabled, this row's values will be displayed on financial charts |
| 16 | `color` | Color | Color |  |  |  |  |  |  | Color to highlight values (e.g., red for exceptions) |
| 17 | `fieldtype` | Value Type | Select |  Currency Float Int Percent |  |  |  |  |  | How to format and present values in the financial report (only if different from column fieldtype) |
| 18 | `filters_editor` |  | HTML |  |  |  |  |  |  |  |
| 19 | `column_break_asfe` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `advanced_filtering` | Advanced Filtering | Check |  |  | 0 |  |  |  | Use <strong>Python</strong> filters to get Accounts |
| 21 | `section_break_pvro` |  | Section Break |  |  |  |  |  |  |  |

### Fiscal Year Company

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |

### Item Tax Template Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tax_type` | Tax | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `tax_rate` | Tax Rate | Float |  |  |  | ✓ |  |  |  |
| 3 | `not_applicable` | Not Applicable | Check |  |  | 0 | ✓ |  |  | Check if this tax is not applicable to items (distinct from 0% rate) |

### Item Wise Tax Detail

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_row` | Item Row | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `tax_row` | Tax Row | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `rate` | Tax Rate | Float |  |  |  | ✓ |  |  |  |
| 4 | `amount` | Tax Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 5 | `taxable_amount` | Taxable Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |

### Journal Entry Account

*child table · tracked · naming:Random — module Accounts, service `accounts`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `account_type` | Account Type | Data |  |  |  |  |  | ✓ |  |
| 3 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  | If Income or Expense |
| 4 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `party_type` | Party Type | Link | DocType |  |  | ✓ |  |  |  |
| 6 | `party` | Party | Dynamic Link | party_type |  |  | ✓ |  |  |  |
| 7 | `currency_section` | Currency | Section Break |  |  |  |  |  |  |  |
| 8 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 9 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 11 | `sec_break1` | Amount | Section Break |  |  |  |  |  |  |  |
| 12 | `debit_in_account_currency` | Debit | Currency | account_currency |  |  | ✓ |  |  |  |
| 13 | `debit` | Debit in Company Currency | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 14 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `credit_in_account_currency` | Credit | Currency | account_currency |  |  | ✓ |  |  |  |
| 16 | `credit` | Credit in Company Currency | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `reference` | Reference | Section Break |  |  |  |  |  |  |  |
| 18 | `reference_type` | Reference Type | Select |  Sales Invoice Purchase Invoice Journal Entry Sales Order Purchase Order Expense Claim Asset Loan Payroll Entry Employee Advance Exchange Rate Revaluation Invoice Discounting Fees Full and Final Statement Payment Entry Bank Transaction |  |  |  |  |  |  |
| 19 | `reference_name` | Reference Name | Dynamic Link | reference_type |  |  |  |  |  |  |
| 20 | `reference_due_date` | Reference Due Date | Date |  |  |  |  |  |  |  |
| 21 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 22 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `is_advance` | Is Advance | Select | No Yes |  |  |  |  |  |  |
| 24 | `user_remark` | User Remark | Small Text |  |  |  |  |  |  |  |
| 25 | `against_account` | Against Account | Text |  |  |  |  |  | ✓ |  |
| 26 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 27 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 29 | `reference_detail_no` | Reference Detail No | Data |  |  |  |  |  | ✓ |  |
| 30 | `advance_voucher_type` | Advance Voucher Type | Link | DocType |  |  |  |  |  |  |
| 31 | `advance_voucher_no` | Advance Voucher No | Dynamic Link | advance_voucher_type |  |  |  |  |  |  |
| 32 | `is_tax_withholding_account` | Is Tax Withholding Account | Check |  |  | 0 |  |  |  |  |

### Journal Entry Template Account

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `party_type` | Party Type | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `party` | Party | Dynamic Link | party_type |  |  | ✓ |  |  |  |
| 4 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 5 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 6 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 7 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |

### Ledger Health Monitor Company

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |

### Ledger Merge Accounts

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `merged` | Merged | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `account_name` | Account Name | Data |  | ✓ |  |  |  |  |  |

### Loyalty Point Entry Redemption

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_invoice` | Sales Invoice | Data |  |  |  | ✓ |  |  |  |
| 2 | `redemption_date` | Redemption Date | Date |  |  |  | ✓ |  |  |  |
| 3 | `redeemed_points` | Redeemed Points | Int |  |  |  | ✓ |  |  |  |

### Loyalty Program Collection

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tier_name` | Tier Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `min_spent` | Minimum Total Spent | Currency |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `collection_factor` | Collection Factor (=1 LP) | Currency |  | ✓ |  | ✓ |  |  | For how much spent = 1 Loyalty Point |

### Mode of Payment Account

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `default_account` | Default Account | Link | Account |  |  | ✓ |  |  | Default account will be automatically updated in POS Invoice when this mode is selected. |

### Monthly Distribution Percentage

*child table — module Accounts, service `accounts`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `month` | Month | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `percentage_allocation` | Percentage Allocation | Float |  |  |  | ✓ |  |  |  |

### Opening Invoice Creation Tool Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `party_type` | Party Type | Link | DocType |  |  |  |  | ✓ |  |
| 2 | `party` | Party ID | Dynamic Link | party_type |  |  | ✓ |  |  |  |
| 3 | `temporary_opening_account` | Temporary Opening Account | Link | Account |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `posting_date` | Posting Date | Date |  |  | Today | ✓ |  |  |  |
| 6 | `due_date` | Due Date | Date |  |  | Today | ✓ |  |  |  |
| 7 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `item_name` | Item Name | Data |  |  | Opening Invoice Item | ✓ |  |  |  |
| 9 | `currency` | Currency | Link | Currency |  |  | ✓ |  |  | Currency of the outstanding amount. Defaults to the Company currency. |
| 10 | `outstanding_amount` | Outstanding Amount | Currency | currency | ✓ | 0 | ✓ |  |  |  |
| 11 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `qty` | Quantity | Data |  |  | 1 |  |  |  | Must be positive. If the unit rate would change the opening amount through rounding, the invoice uses quantity 1 and records this quantity in the description. |
| 13 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 14 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 15 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `invoice_number` | Invoice Number | Data |  |  |  |  |  |  | Reference number of the invoice from the previous system |
| 17 | `supplier_invoice_no` | Supplier Invoice No | Data |  |  |  |  |  |  |  |
| 18 | `supplier_invoice_date` | Supplier Invoice Date | Date |  |  |  |  |  |  |  |
| 19 | `party_name` | Party Name | Data |  |  |  | ✓ |  |  |  |
| 20 | `project` | Project | Link | Project |  |  |  |  |  |  |

### Overdue Payment

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_term` | Payment Term | Link | Payment Term |  |  |  |  |  |  |
| 2 | `section_break_15` | Description | Section Break |  |  |  |  |  |  |  |
| 3 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 4 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `due_date` | Due Date | Date |  |  |  |  |  |  |  |
| 6 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 7 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `invoice_portion` | Invoice Portion | Percent |  |  |  |  |  |  |  |
| 9 | `payment_amount` | Payment Amount | Currency | currency |  |  |  |  |  |  |
| 10 | `outstanding` | Outstanding | Currency | currency |  |  | ✓ |  |  |  |
| 11 | `paid_amount` | Paid Amount | Currency | currency |  |  |  |  |  |  |
| 12 | `discounted_amount` | Discounted Amount | Currency |  |  | 0 |  |  |  |  |
| 13 | `sales_invoice` | Sales Invoice | Link | Sales Invoice | ✓ |  | ✓ |  |  |  |
| 14 | `payment_schedule` | Payment Schedule | Data |  |  |  |  |  |  |  |
| 15 | `overdue_days` | Overdue Days | Data |  |  |  | ✓ |  |  |  |
| 16 | `interest_from` | Interest From | Date |  |  |  |  |  |  | Interest is charged from this date: the due date, or the date of the latest earlier dunning that has been paid |
| 17 | `dunning_level` | Dunning Level | Int |  |  | 1 | ✓ |  |  |  |
| 18 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `interest` | Interest | Currency | currency |  |  | ✓ |  |  |  |

### Party Account

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `account` | Default Account | Link | Account |  |  | ✓ |  |  |  |
| 3 | `advance_account` | Advance Account | Link | Account |  |  | ✓ |  |  |  |

### Payment Entry Deduction

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 2 | `cost_center` | Cost Center | Link | Cost Center | ✓ |  | ✓ |  |  |  |
| 3 | `amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 6 | `is_exchange_gain_loss` | System Generated | Check |  |  | 0 |  |  |  |  |
| 7 | `dunning` | Dunning | Link | Dunning |  |  |  |  |  |  |

### Payment Entry Reference

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `reference_name` | Name | Dynamic Link | reference_doctype | ✓ |  | ✓ |  |  |  |
| 3 | `posting_date` | Posting Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `due_date` | Due Date | Date |  |  |  | ✓ |  |  |  |
| 5 | `bill_no` | Supplier Invoice No | Data |  |  |  |  |  |  |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `total_amount` | Grand Total | Currency |  |  |  | ✓ |  |  |  |
| 8 | `outstanding_amount` | Outstanding | Currency |  |  |  | ✓ |  |  |  |
| 9 | `allocated_amount` | Allocated | Currency |  |  |  | ✓ |  |  |  |
| 10 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 11 | `payment_term` | Payment Term | Link | Payment Term |  |  |  |  |  |  |
| 12 | `exchange_gain_loss` | Exchange Gain/Loss | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 13 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 14 | `account_type` | Account Type | Data |  |  |  |  |  |  |  |
| 15 | `payment_type` | Payment Type | Data |  |  |  |  |  |  |  |
| 16 | `payment_request` | Payment Request | Link | Payment Request |  |  |  |  |  |  |
| 17 | `payment_term_outstanding` | Payment Term Outstanding | Float |  |  |  |  |  |  |  |
| 18 | `payment_request_outstanding` | Payment Request Outstanding | Float |  |  |  |  |  |  |  |
| 19 | `reconcile_effect_on` | Reconcile Effect On | Date |  |  |  |  |  |  |  |
| 20 | `advance_voucher_type` | Advance Voucher Type | Link | DocType |  |  |  |  |  |  |
| 21 | `advance_voucher_no` | Advance Voucher No | Dynamic Link | advance_voucher_type |  |  |  |  |  |  |
| 22 | `payment_term_discount` | Payment Term Discount | Currency |  |  |  |  |  |  | Discount applied in the reference document currency. |

### Payment Order Reference

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Reference Doctype | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `reference_name` | Reference Name | Dynamic Link | reference_doctype | ✓ |  | ✓ |  |  |  |
| 3 | `amount` | Amount | Currency |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 6 | `payment_request` | Payment Request | Link | Payment Request |  |  |  |  |  |  |
| 7 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 8 | `bank_account` | Supplier Bank Account | Link | Bank Account | ✓ |  |  |  |  |  |
| 9 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 10 | `payment_reference` | Payment Reference | Data |  |  |  |  |  |  |  |

### Payment Reconciliation Allocation

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `invoice_number` | Invoice Number | Dynamic Link | invoice_type | ✓ |  | ✓ |  |  |  |
| 2 | `allocated_amount` | Allocated Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `difference_account` | Difference Account | Link | Account |  |  |  |  |  |  |
| 6 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `difference_amount` | Difference Amount | Currency | Currency |  |  | ✓ |  |  |  |
| 8 | `reference_name` | Reference Name | Dynamic Link | reference_type | ✓ |  | ✓ |  |  |  |
| 9 | `is_advance` | Is Advance | Data |  |  |  |  |  | ✓ |  |
| 10 | `reference_type` | Reference Type | Link | DocType | ✓ |  |  |  |  |  |
| 11 | `invoice_type` | Invoice Type | Link | DocType | ✓ |  |  |  |  |  |
| 12 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `unreconciled_amount` | Unreconciled Amount | Currency | currency |  |  |  |  | ✓ |  |
| 15 | `amount` | Amount | Currency | currency |  |  |  |  | ✓ |  |
| 16 | `reference_row` | Reference Row | Data |  |  |  |  |  | ✓ |  |
| 17 | `currency` | Currency | Link | Currency |  |  |  |  | ✓ |  |
| 18 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 19 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 20 | `gain_loss_posting_date` | Difference Posting Date | Date |  |  |  |  |  |  |  |
| 21 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 22 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `debit_or_credit_note_posting_date` | Debit / Credit Note Posting Date | Date |  |  |  |  |  |  |  |

### Payment Reconciliation Invoice

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `invoice_type` | Invoice Type | Select | Sales Invoice Purchase Invoice Journal Entry |  |  | ✓ |  |  |  |
| 2 | `invoice_number` | Invoice Number | Dynamic Link | invoice_type |  |  | ✓ |  |  |  |
| 3 | `invoice_date` | Invoice Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `amount` | Amount | Currency | currency |  |  |  |  |  |  |
| 6 | `outstanding_amount` | Outstanding Amount | Currency | currency |  |  | ✓ |  |  |  |
| 7 | `currency` | Currency | Link | Currency |  |  |  |  | ✓ |  |
| 8 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  | ✓ |  |

### Payment Reconciliation Payment

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_type` | Reference Type | Link | DocType |  |  |  |  |  |  |
| 2 | `reference_name` | Reference Name | Dynamic Link | reference_type |  |  | ✓ |  |  |  |
| 3 | `posting_date` | Posting Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `is_advance` | Is Advance | Data |  |  |  |  |  | ✓ |  |
| 5 | `reference_row` | Reference Row | Data |  |  |  |  |  | ✓ |  |
| 6 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 8 | `sec_break1` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `currency` | Currency | Link | Currency |  |  |  |  | ✓ |  |
| 10 | `difference_amount` | Difference Amount | Currency | currency |  |  |  |  |  |  |
| 11 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  | ✓ |  |
| 12 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 13 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |

### Payment Reference

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_term` | Payment Term | Link | Payment Term |  |  | ✓ |  |  |  |
| 2 | `section_break_fjhh` | Description | Section Break |  |  |  |  |  |  |  |
| 3 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 4 | `section_break_mjlv` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `due_date` | Due Date | Date |  |  |  | ✓ |  |  |  |
| 6 | `column_break_qghl` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 8 | `currency` | Currency | Link | Currency |  |  |  |  | ✓ |  |
| 9 | `column_break_lnjp` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `payment_schedule` | Payment Schedule | Link | Payment Schedule |  |  |  |  |  |  |

### Payment Schedule

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_term` | Payment Term | Link | Payment Term |  |  | ✓ |  |  |  |
| 2 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 3 | `due_date` | Due Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `invoice_portion` | Invoice Portion | Percent |  |  |  | ✓ |  |  |  |
| 5 | `payment_amount` | Payment Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 6 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 7 | `paid_amount` | Paid Amount | Currency | currency |  |  |  |  |  |  |
| 8 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `discounted_amount` | Discounted Amount | Currency |  |  | 0 |  |  |  |  |
| 10 | `outstanding` | Outstanding | Currency | currency |  |  |  |  |  |  |
| 11 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `discount_date` | Discount Date | Date |  |  |  |  |  |  |  |
| 13 | `discount_type` | Discount Type | Select | Percentage Amount |  | Percentage |  |  |  |  |
| 14 | `discount` | Discount | Float |  |  |  |  |  |  |  |
| 15 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `section_break_15` | Description | Section Break |  |  |  |  |  |  |  |
| 17 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `base_payment_amount` | Payment Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 21 | `base_outstanding` | Outstanding (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 22 | `base_paid_amount` | Paid Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 23 | `due_date_based_on` | Due Date Based On | Select |  Day(s) after invoice date Day(s) after the end of the invoice month Month(s) after the end of the invoice month |  |  |  |  |  |  |
| 24 | `credit_days` | Credit Days | Int |  |  |  |  |  |  |  |
| 25 | `credit_months` | Credit Months | Int |  |  |  |  |  |  |  |
| 26 | `discount_validity_based_on` | Discount Validity Based On | Select |  Day(s) after invoice date Day(s) after the end of the invoice month Month(s) after the end of the invoice month |  |  |  |  |  |  |
| 27 | `discount_validity` | Discount Validity | Int |  |  |  |  |  |  |  |

### Payment Terms Template Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payment_term` | Payment Term | Link | Payment Term |  |  | ✓ |  |  |  |
| 2 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 3 | `invoice_portion` | Invoice Portion (%) | Float |  | ✓ |  | ✓ |  |  |  |
| 4 | `due_date_based_on` | Due Date Based On | Select | Day(s) after invoice date Day(s) after the end of the invoice month Month(s) after the end of the invoice month | ✓ |  | ✓ |  |  |  |
| 5 | `credit_days` | Credit Days | Int |  |  | 0 | ✓ |  |  |  |
| 6 | `credit_months` | Credit Months | Int |  |  | 0 |  |  |  |  |
| 7 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 8 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_8` | Discount Settings | Section Break |  |  |  |  |  |  |  |
| 10 | `discount_type` | Discount Type | Select | Percentage Amount |  | Percentage |  |  |  |  |
| 11 | `discount` | Discount | Float |  |  |  |  |  |  |  |
| 12 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `discount_validity_based_on` | Discount Validity Based On | Select | Day(s) after invoice date Day(s) after the end of the invoice month Month(s) after the end of the invoice month |  | Day(s) after invoice date |  |  |  |  |
| 14 | `section_break_13` | Description | Section Break |  |  |  |  |  |  |  |
| 15 | `discount_validity` | Discount Validity | Int |  |  |  |  |  |  |  |
| 16 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |

### Pegged Currency Details

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `source_currency` | Currency | Link | Currency |  |  | ✓ |  |  |  |
| 2 | `pegged_exchange_rate` | Exchange Rate | Data |  |  |  | ✓ |  |  |  |
| 3 | `pegged_against` | Pegged Against | Link | Currency |  |  | ✓ |  |  |  |

### POS Closing Entry Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment | ✓ |  | ✓ |  |  |  |
| 2 | `expected_amount` | Expected Amount | Currency | company:company_currency |  |  | ✓ |  |  |  |
| 3 | `difference` | Difference | Currency | company:company_currency |  |  | ✓ |  |  |  |
| 4 | `opening_amount` | Opening Amount | Currency | company:company_currency | ✓ |  | ✓ |  |  |  |
| 5 | `closing_amount` | Closing Amount | Currency | company:company_currency | ✓ | 0 | ✓ |  |  |  |

### POS Closing Entry Taxes

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `amount` | Amount | Currency |  |  |  | ✓ |  |  |  |
| 2 | `account_head` | Account Head | Link | Account |  |  | ✓ |  |  |  |

### POS Customer Group

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_group` | Customer Group | Link | Customer Group | ✓ |  | ✓ |  |  |  |

### POS Field

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Select |  |  |  | ✓ |  |  |  |
| 2 | `fieldtype` | Fieldtype | Data |  |  |  | ✓ |  |  |  |
| 3 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 4 | `options` | Options | Text |  |  |  | ✓ |  |  |  |
| 5 | `reqd` | Mandatory | Check |  |  | 0 |  |  |  |  |
| 6 | `read_only` | Read Only | Check |  |  | 0 |  |  |  |  |
| 7 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `default_value` | Default Value | Data |  |  |  |  |  |  |  |

### POS Invoice Item

*child table · naming:Random — module Accounts, service `accounts`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  |  |  |  |  |  |  |
| 2 | `item_code` | Item | Link | Item |  |  | ✓ |  |  |  |
| 3 | `is_product_bundle` | Is Product Bundle | Check |  |  | 0 |  |  | ✓ |  |
| 4 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  |  |  |
| 5 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 7 | `customer_item_code` | Customer's Item Code | Data |  |  |  |  |  | ✓ |  |
| 8 | `description_section` | Description | Section Break |  |  |  |  |  |  |  |
| 9 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 10 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 11 | `brand` | Brand Name | Data |  |  |  |  |  | ✓ |  |
| 12 | `image_section` | Image | Section Break |  |  |  |  |  |  |  |
| 13 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 14 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 15 | `quantity_and_rate` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `qty` | Quantity | Float |  |  |  | ✓ |  |  |  |
| 17 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 18 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 20 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 21 | `stock_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 22 | `section_break_17` |  | Section Break |  |  |  |  |  |  |  |
| 23 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 24 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 25 | `discount_and_margin` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 26 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 27 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 28 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 29 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `discount_percentage` | Discount (%) on Price List Rate with Margin | Percent |  |  |  |  |  |  |  |
| 31 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 32 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 33 | `section_break1` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 35 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 36 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 37 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 39 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 40 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 41 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 42 | `section_break_21` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 44 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 45 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 46 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 47 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 48 | `drop_ship` | Drop Ship | Section Break |  |  |  |  |  |  |  |
| 49 | `delivered_by_supplier` | Delivered By Supplier | Check |  |  | 0 |  |  |  |  |
| 50 | `accounting` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 51 | `income_account` | Income Account | Link | Account | ✓ |  |  |  |  |  |
| 52 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 |  |  | ✓ |  |
| 53 | `asset` | Asset | Link | Asset |  |  |  |  |  |  |
| 54 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 55 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 56 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 57 | `deferred_revenue` | Deferred Revenue | Section Break |  |  |  |  |  |  |  |
| 58 | `deferred_revenue_account` | Deferred Revenue Account | Link | Account |  |  |  |  |  |  |
| 59 | `service_stop_date` | Service Stop Date | Date |  |  |  |  |  |  |  |
| 60 | `enable_deferred_revenue` | Enable Deferred Revenue | Check |  |  | 0 |  |  |  |  |
| 61 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 62 | `service_start_date` | Service Start Date | Date |  |  |  |  |  |  |  |
| 63 | `service_end_date` | Service End Date | Date |  |  |  |  |  |  |  |
| 64 | `section_break_18` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 65 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 66 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 67 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 69 | `warehouse_and_reference` | Stock Details | Section Break |  |  |  |  |  |  |  |
| 70 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 71 | `target_warehouse` | Customer Warehouse (Optional) | Link | Warehouse |  |  |  |  | ✓ |  |
| 72 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 73 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 74 | `col_break5` |  | Column Break |  |  |  |  |  |  |  |
| 75 | `incoming_rate` | Incoming Rate (Costing) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 76 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 77 | `serial_no` | Serial No | Text |  |  |  | ✓ |  |  |  |
| 78 | `item_tax_rate` | Item Tax Rate | Small Text |  |  |  |  |  | ✓ |  |
| 79 | `actual_batch_qty` | Available Batch Qty at Warehouse | Float |  |  |  |  |  |  |  |
| 80 | `actual_qty` | Available Qty at Warehouse | Float |  |  |  |  |  |  |  |
| 81 | `edit_references` | References | Section Break |  |  |  |  |  |  |  |
| 82 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 83 | `so_detail` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 84 | `column_break_74` |  | Column Break |  |  |  |  |  |  |  |
| 85 | `delivery_note` | Delivery Note | Link | Delivery Note |  |  |  |  |  |  |
| 86 | `dn_detail` | Delivery Note Item | Data |  |  |  |  |  | ✓ |  |
| 87 | `delivered_qty` | Delivered Qty | Float |  |  |  |  |  |  |  |
| 88 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 89 | `cost_center` | Cost Center | Link | Cost Center | ✓ | :Company |  |  |  |  |
| 90 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 91 | `section_break_54` |  | Section Break |  |  |  |  |  |  |  |
| 92 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 93 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 94 | `pos_invoice_item` | POS Invoice Item | Data |  |  |  |  |  |  |  |
| 95 | `grant_commission` | Grant Commission | Check |  |  | 0 |  |  |  |  |
| 96 | `has_item_scanned` | Has Item Scanned | Check |  |  | 0 |  |  |  |  |
| 97 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 98 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 99 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 100 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 101 | `section_break_tlhi` |  | Section Break |  |  |  |  |  |  |  |
| 102 | `column_break_ciit` |  | Column Break |  |  |  |  |  |  |  |
| 103 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 104 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |

### POS Invoice Reference

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `pos_invoice` | POS Invoice | Link | POS Invoice | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 4 | `posting_date` | Date | Date |  | ✓ |  | ✓ |  |  |  |
| 5 | `grand_total` | Amount | Currency |  | ✓ |  | ✓ |  |  |  |
| 6 | `is_return` | Is Return | Check |  |  | 0 |  |  |  |  |
| 7 | `return_against` | Return Against | Link | POS Invoice |  |  |  |  |  |  |

### POS Item Group

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_group` | Item Group | Link | Item Group | ✓ |  | ✓ |  |  |  |

### POS Opening Entry Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment | ✓ |  | ✓ |  |  |  |
| 2 | `opening_amount` | Opening Amount | Currency | company:company_currency | ✓ | 0 | ✓ |  |  |  |

### POS Payment Method

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `default` | Default | Check |  |  | 0 | ✓ |  |  |  |
| 2 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment | ✓ |  | ✓ |  |  |  |
| 3 | `allow_in_returns` | Allow In Returns | Check |  |  | 0 | ✓ |  |  |  |

### POS Profile User

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `default` | Default | Check |  |  | 0 | ✓ |  |  |  |
| 2 | `user` | User | Link | User |  |  | ✓ |  |  |  |

### POS Search Fields

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Data |  |  |  | ✓ |  |  |  |
| 2 | `field` | Field | Select |  | ✓ |  | ✓ |  |  |  |

### Pricing Rule Brand

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `brand` | Brand | Link | Brand |  |  | ✓ |  |  |  |
| 2 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |

### Pricing Rule Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `pricing_rule` | Pricing Rule | Link | Pricing Rule |  |  | ✓ |  |  |  |
| 2 | `item_code` | Item Code | Data |  |  |  | ✓ |  |  |  |
| 3 | `margin_type` | Margin Type | Data |  |  |  |  |  | ✓ |  |
| 4 | `rate_or_discount` | Rate or Discount | Data |  |  |  |  |  | ✓ |  |
| 5 | `child_docname` | Child Docname | Data |  |  |  |  |  | ✓ |  |
| 6 | `rule_applied` | Rule Applied | Check |  |  | 1 |  |  |  |  |

### Pricing Rule Item Code

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |

### Pricing Rule Item Group

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_group` | Item Group | Link | Item Group |  |  | ✓ |  |  |  |
| 2 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |

### Process Payment Reconciliation Log Allocations

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_type` | Reference Type | Link | DocType | ✓ |  |  |  |  |  |
| 2 | `reference_name` | Reference Name | Dynamic Link | reference_type | ✓ |  | ✓ |  |  |  |
| 3 | `reference_row` | Reference Row | Data |  |  |  |  |  | ✓ |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `invoice_type` | Invoice Type | Link | DocType | ✓ |  |  |  |  |  |
| 6 | `invoice_number` | Invoice Number | Dynamic Link | invoice_type | ✓ |  | ✓ |  |  |  |
| 7 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `allocated_amount` | Allocated Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 9 | `unreconciled_amount` | Unreconciled Amount | Currency | currency |  |  |  |  | ✓ |  |
| 10 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `amount` | Amount | Currency | currency |  |  |  |  | ✓ |  |
| 12 | `is_advance` | Is Advance | Data |  |  |  |  |  | ✓ |  |
| 13 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `difference_amount` | Difference Amount | Currency | Currency |  |  | ✓ |  |  |  |
| 15 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `difference_account` | Difference Account | Link | Account |  |  |  |  |  |  |
| 17 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 18 | `currency` | Currency | Link | Currency |  |  |  |  | ✓ |  |
| 19 | `reconciled` | Reconciled | Check |  |  | 0 | ✓ |  |  |  |
| 20 | `gain_loss_posting_date` | Difference Posting Date | Date |  |  |  |  |  |  |  |

### Process Period Closing Voucher Detail

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `processing_date` | Processing Date | Date |  |  |  | ✓ |  |  |  |
| 2 | `status` | Status | Select | Queued Running Paused Completed Cancelled |  | Queued | ✓ |  |  |  |
| 3 | `closing_balance` | Closing Balance | JSON |  |  |  | ✓ |  |  |  |
| 4 | `report_type` | Report Type | Select | Profit and Loss Balance Sheet |  | Profit and Loss | ✓ |  |  |  |

### Process Statement Of Accounts CC

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cc` | CC | Link | User |  |  | ✓ |  |  |  |

### Process Statement Of Accounts Customer

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer` | Customer | Link | Customer | ✓ |  | ✓ |  |  |  |
| 2 | `primary_email` | Primary Contact Email | Read Only |  |  |  | ✓ |  |  |  |
| 3 | `billing_email` | Billing Email | Data |  |  |  | ✓ |  |  |  |
| 4 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |

### Promotional Scheme Price Discount

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `disable` | Disable | Check |  |  | 0 |  |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `rule_description` | Rule Description | Small Text |  | ✓ |  |  |  |  |  |
| 4 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `min_qty` | Min Qty | Float |  |  | 0 | ✓ |  |  |  |
| 6 | `max_qty` | Max Qty | Float |  |  | 0 | ✓ |  |  |  |
| 7 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `min_amount` | Min Amount | Currency |  |  | 0 | ✓ |  |  |  |
| 9 | `max_amount` | Max Amount | Currency |  |  | 0 | ✓ |  |  |  |
| 10 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `rate_or_discount` | Discount Type | Select |  Rate Discount Percentage Discount Amount |  | Discount Percentage | ✓ |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `rate` | Rate | Currency |  |  |  |  |  |  |  |
| 14 | `discount_amount` | Discount Amount | Currency |  |  |  |  |  |  |  |
| 15 | `discount_percentage` | Discount Percentage | Float |  |  |  |  |  |  |  |
| 16 | `for_price_list` | For Price List | Link | Price List |  |  |  |  |  |  |
| 17 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 19 | `threshold_percentage` | Threshold for Suggestion | Percent |  |  |  |  |  |  |  |
| 20 | `validate_applied_rule` | Validate Applied Rule | Check |  |  | 0 |  |  |  |  |
| 21 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `priority` | Priority | Select |  1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 |  |  |  |  |  |  |
| 23 | `apply_multiple_pricing_rules` | Apply Multiple Pricing Rules | Check |  |  | 0 |  |  |  |  |
| 24 | `apply_discount_on_rate` | Apply Discount on Rate | Check |  |  | 0 |  |  |  |  |

### Promotional Scheme Product Discount

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `disable` | Disable | Check |  |  | 0 |  |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `rule_description` | Rule Description | Small Text |  | ✓ |  |  |  |  |  |
| 4 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `min_qty` | Min Qty | Float |  |  | 0 | ✓ |  |  |  |
| 6 | `max_qty` | Max Qty | Float |  |  | 0 | ✓ |  |  |  |
| 7 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `min_amount` | Min Amount | Currency |  |  | 0 | ✓ |  |  |  |
| 9 | `max_amount` | Max Amount | Currency |  |  | 0 | ✓ |  |  |  |
| 10 | `section_break_6` | Free Item | Section Break |  |  |  |  |  |  |  |
| 11 | `same_item` | Same Item | Check |  |  | 0 |  |  |  |  |
| 12 | `free_item` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 13 | `free_qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 14 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `free_item_uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 16 | `free_item_rate` | Rate | Currency |  |  |  |  |  |  |  |
| 17 | `section_break_12` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 19 | `threshold_percentage` | Threshold for Suggestion | Percent |  |  |  |  |  |  |  |
| 20 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `priority` | Priority | Select |  1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 |  |  |  |  |  |  |
| 22 | `apply_multiple_pricing_rules` | Apply Multiple Pricing Rules | Check |  |  | 0 |  |  |  |  |
| 23 | `is_recursive` | Is Recursive | Check |  |  | 0 |  |  |  | Discounts to be applied in sequential ranges like buy 1 get 1, buy 2 get 2, buy 3 get 3 and so on |
| 24 | `recurse_for` | Recurse Every (As Per Transaction UOM) | Float |  |  | 0 |  |  |  | Give free item for every N quantity |
| 25 | `apply_recursion_over` | Apply Recursion Over (As Per Transaction UOM) | Float |  |  | 0 |  |  |  | Qty for which recursion isn't applicable. |
| 26 | `round_free_qty` | Round Free Qty | Check |  |  | 0 |  |  |  |  |

### PSOA Cost Center

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cost_center_name` | Cost Center | Link | Cost Center | ✓ |  | ✓ |  |  |  |

### PSOA Project

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `project_name` | Project | Link | Project |  |  |  |  |  |  |

### Purchase Invoice Advance

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_type` | Reference Type | Link | DocType |  |  |  |  |  |  |
| 2 | `reference_name` | Reference Name | Dynamic Link | reference_type |  |  | ✓ |  |  |  |
| 3 | `remarks` | Remarks | Text |  |  |  | ✓ |  |  |  |
| 4 | `reference_row` | Reference Row | Data |  |  |  |  |  | ✓ |  |
| 5 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `advance_amount` | Advance Amount | Currency | party_account_currency |  |  | ✓ |  |  |  |
| 7 | `allocated_amount` | Allocated Amount | Currency | party_account_currency |  |  | ✓ |  |  |  |
| 8 | `exchange_gain_loss` | Exchange Gain/Loss | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 9 | `ref_exchange_rate` | Reference Exchange Rate | Float |  |  |  |  |  |  |  |
| 10 | `difference_posting_date` | Difference Posting Date | Date |  |  |  | ✓ |  |  |  |

### Purchase Invoice Item

*child table · naming:Random — module Accounts, service `accounts`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item | Link | Item |  |  | ✓ |  |  |  |
| 2 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 4 | `description_section` | Description | Section Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 6 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 7 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 8 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 9 | `received_qty` | Received Qty | Float |  |  |  |  |  |  |  |
| 10 | `qty` | Accepted Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 11 | `rejected_qty` | Rejected Qty | Float |  |  |  |  |  |  |  |
| 12 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 13 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 15 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 16 | `stock_qty` | Accepted Qty in Stock UOM | Float |  | ✓ |  |  |  |  |  |
| 17 | `sec_break1` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 19 | `discount_percentage` | Discount on Price List Rate (%) | Percent |  |  |  |  |  |  |  |
| 20 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 21 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 23 | `sec_break2` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 25 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 26 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 28 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 29 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 30 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 31 | `section_break_22` |  | Section Break |  |  |  |  |  |  |  |
| 32 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 33 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 34 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 37 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 38 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 39 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 40 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 42 | `warehouse_section` | Warehouse | Section Break |  |  |  |  |  |  |  |
| 43 | `warehouse` | Accepted Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 44 | `rejected_warehouse` | Rejected Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 45 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 46 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 47 | `col_br_wh` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 49 | `rejected_serial_no` | Rejected Serial No | Text |  |  |  |  |  |  |  |
| 50 | `accounting` | Accounting | Section Break |  |  |  |  |  |  |  |
| 51 | `expense_account` | Expense Head | Link | Account |  |  |  |  |  |  |
| 52 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 53 | `col_break5` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 55 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 56 | `deferred_expense_section` | Deferred Expense | Section Break |  |  |  |  |  |  |  |
| 57 | `deferred_expense_account` | Deferred Expense Account | Link | Account |  |  |  |  |  |  |
| 58 | `service_stop_date` | Service Stop Date | Date |  |  |  |  |  |  |  |
| 59 | `enable_deferred_expense` | Enable Deferred Expense | Check |  |  | 0 |  |  |  |  |
| 60 | `column_break_58` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `service_start_date` | Service Start Date | Date |  |  |  |  |  |  |  |
| 62 | `service_end_date` | Service End Date | Date |  |  |  |  |  |  |  |
| 63 | `reference` | Reference | Section Break |  |  |  |  |  |  |  |
| 64 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 65 | `brand` | Brand | Link | Brand |  |  |  |  | ✓ |  |
| 66 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 67 | `item_tax_rate` | Item Tax Rate | Code |  |  |  |  |  | ✓ | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges |
| 68 | `item_tax_amount` | Item Tax Amount Included in Value | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 69 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 70 | `include_exploded_items` | Include Exploded Items | Check |  |  | 0 |  |  |  |  |
| 71 | `col_break6` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 |  |  | ✓ |  |
| 73 | `asset_location` | Asset Location | Link | Location |  |  |  |  |  |  |
| 74 | `po_detail` | Purchase Order Item | Data |  |  |  |  |  | ✓ |  |
| 75 | `purchase_receipt` | Purchase Receipt | Link | Purchase Receipt |  |  |  |  |  |  |
| 76 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 77 | `pr_detail` | Purchase Receipt Detail | Data |  |  |  |  |  | ✓ |  |
| 78 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 79 | `rm_supp_cost` | Raw Materials Supplied Cost | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 80 | `landed_cost_voucher_amount` | Landed Cost Voucher Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 81 | `section_break_82` |  | Section Break |  |  |  |  |  |  |  |
| 82 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 83 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 84 | `manufacture_details` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 85 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 86 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 88 | `asset_category` | Asset Category | Link | Asset Category |  |  |  |  |  |  |
| 89 | `from_warehouse` | From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 90 | `col_break7` |  | Column Break |  |  |  |  |  |  |  |
| 91 | `purchase_invoice_item` | Purchase Invoice Item | Data |  |  |  |  |  |  |  |
| 92 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 93 | `sales_invoice_item` | Sales Invoice Item | Data |  |  |  |  |  |  |  |
| 94 | `section_break_26` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 95 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 96 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 97 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 98 | `column_break_30` |  | Column Break |  |  |  |  |  |  |  |
| 99 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 100 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  | ✓ | Product Bundle version this row was packed from |
| 101 | `apply_tds` | Consider for Tax Withholding | Check |  |  | 1 |  |  |  |  |
| 102 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 103 | `rejected_serial_and_batch_bundle` | Rejected Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 104 | `wip_composite_asset` | WIP Composite Asset | Link | Asset |  |  |  |  |  |  |
| 105 | `add_serial_batch_bundle` | Add Serial / Batch No | Button |  |  |  |  |  |  |  |
| 106 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 107 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 108 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 109 | `rejected_serial_batch_entries_section` | Rejected Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 110 | `rejected_serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 111 | `section_break_rqbe` |  | Section Break |  |  |  |  |  |  |  |
| 112 | `column_break_vbbb` |  | Column Break |  |  |  |  |  |  |  |
| 113 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 114 | `material_request_item` | Material Request Item | Data |  |  |  |  |  | ✓ |  |
| 115 | `sales_incoming_rate` | Sales Incoming Rate | Currency | Company:company:default_currency |  |  |  |  | ✓ | Valuation rate for the item as per Sales Invoice (Only for Internal Transfers) |
| 116 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 117 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 118 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  |  |
| 119 | `delivered_by_supplier` | Delivered by Supplier | Check |  |  | 0 |  |  | ✓ |  |

### Purchase Taxes and Charges

*child table · tracked · naming:Random — module Accounts, service `accounts`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `category` | Consider Tax or Charge for | Select | Valuation and Total Valuation Total | ✓ | Total |  |  |  |  |
| 2 | `add_deduct_tax` | Add or Deduct | Select | Add Deduct | ✓ | Add |  |  |  |  |
| 3 | `charge_type` | Type | Select |  Actual On Net Total On Previous Row Amount On Previous Row Total On Item Quantity | ✓ | On Net Total | ✓ |  |  |  |
| 4 | `row_id` | Reference Row # | Data |  |  |  |  |  |  |  |
| 5 | `allocate_full_amount_to_stock_items` | Allocate Full Amount to Stock Items | Check |  |  | 1 |  |  |  | If checked, the entire amount (e.g. Freight) is allocated to the valuation of stock & asset items only. If unchecked, the amount is distributed across all items and the portion belonging to non-stock items is not added to valuation. |
| 6 | `included_in_print_rate` | Is this Tax included in Basic Rate? | Check |  |  | 0 |  |  |  | If checked, the tax amount will be considered as already included in the Print Rate / Print Amount |
| 7 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `account_head` | Account Head | Link | Account | ✓ |  | ✓ |  |  |  |
| 9 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 10 | `description` | Description | Small Text |  | ✓ |  |  |  |  |  |
| 11 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `rate` | Tax Rate | Float |  |  |  | ✓ |  |  |  |
| 13 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `tax_amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 15 | `tax_amount_after_discount_amount` | Tax Amount After Discount Amount | Currency | currency |  |  |  |  |  |  |
| 16 | `total` | Total | Currency | currency |  |  | ✓ |  |  |  |
| 17 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `base_tax_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 19 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 20 | `base_tax_amount_after_discount_amount` | Tax Amount After Discount Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 21 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 22 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 24 | `included_in_paid_amount` | Considered In Paid Amount | Check |  |  | 0 |  |  |  | If checked, the tax amount will be considered as already included in the Paid Amount in Payment Entry |
| 25 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 26 | `is_tax_withholding_account` | Is Tax Withholding Account | Check |  |  | 0 |  |  |  |  |
| 27 | `net_amount` | Net Amount | Currency | currency |  |  | ✓ |  |  |  |
| 28 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 29 | `set_by_item_tax_template` | Set by Item Tax Template | Check |  |  | 0 |  |  | ✓ |  |
| 30 | `set_by_shipping_rule` | Set by Shipping Rule | Check |  |  | 0 |  |  | ✓ |  |
| 31 | `dont_recompute_tax` | Don't Recompute Tax | Check |  |  | 0 |  |  | ✓ |  |
| 32 | `allocate_by_item_wise_tax` | Allocate by Item-wise Tax | Check |  |  | 0 |  |  | ✓ |  |
| 33 | `section_break_uhfl` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `column_break_zqtz` |  | Column Break |  |  |  |  |  |  |  |

### Repost Accounting Ledger Items

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `voucher_type` | Voucher Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_ndex` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `voucher_no` | Voucher No | Dynamic Link | voucher_type | ✓ |  | ✓ |  |  |  |
| 4 | `reposting_status_section` | Reposting Status | Section Break |  |  |  |  |  |  |  |
| 5 | `status` | Status | Select | Pending Reposted Skipped Failed |  | Pending | ✓ |  |  |  |
| 6 | `traceback` | Traceback | Code |  |  |  |  |  |  |  |

### Repost Allowed Types

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Doctype | Link | DocType |  |  | ✓ |  |  |  |

### Repost Payment Ledger Items

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `voucher_type` | Voucher Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `voucher_no` | Voucher No | Dynamic Link | voucher_type | ✓ |  | ✓ |  |  |  |

### Sales Invoice Advance

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_type` | Reference Type | Link | DocType |  |  |  |  |  |  |
| 2 | `reference_name` | Reference Name | Dynamic Link | reference_type |  |  | ✓ |  |  |  |
| 3 | `remarks` | Remarks | Text |  |  |  | ✓ |  |  |  |
| 4 | `reference_row` | Reference Row | Data |  |  |  |  |  | ✓ |  |
| 5 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `advance_amount` | Advance amount | Currency | party_account_currency |  |  | ✓ |  |  |  |
| 7 | `allocated_amount` | Allocated amount | Currency | party_account_currency |  |  | ✓ |  |  |  |
| 8 | `exchange_gain_loss` | Exchange Gain/Loss | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 9 | `ref_exchange_rate` | Reference Exchange Rate | Float |  |  |  |  |  |  |  |
| 10 | `difference_posting_date` | Difference Posting Date | Date |  |  |  | ✓ |  |  |  |

### Sales Invoice Item

*child table · naming:Random — module Accounts, service `accounts`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  |  |  |  |  |  |  |
| 2 | `item_code` | Item | Link | Item |  |  | ✓ |  |  |  |
| 3 | `is_product_bundle` | Is Product Bundle | Check |  |  | 0 |  |  | ✓ |  |
| 4 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  |  |  |
| 5 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 7 | `customer_item_code` | Customer's Item Code | Data |  |  |  |  |  | ✓ |  |
| 8 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 9 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 10 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 11 | `quantity_and_rate` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `qty` | Quantity | Float |  |  |  | ✓ |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 14 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 16 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 17 | `stock_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 18 | `section_break_17` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 20 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 21 | `discount_and_margin` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 22 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 23 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 24 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 25 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `discount_percentage` | Discount (%) on Price List Rate with Margin | Percent |  |  |  |  |  |  |  |
| 27 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 28 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 29 | `section_break1` |  | Section Break |  |  |  |  |  |  |  |
| 30 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 31 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 32 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 34 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 35 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 36 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 37 | `section_break_21` |  | Section Break |  |  |  |  |  |  |  |
| 38 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 39 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 40 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 42 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 43 | `drop_ship` | Drop Ship | Section Break |  |  |  |  |  |  |  |
| 44 | `delivered_by_supplier` | Delivered By Supplier | Check |  |  | 0 |  |  |  |  |
| 45 | `accounting` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 46 | `income_account` | Income Account | Link | Account | ✓ |  |  |  |  |  |
| 47 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 48 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 50 | `cost_center` | Cost Center | Link | Cost Center | ✓ | :Company |  |  |  |  |
| 51 | `deferred_revenue` | Deferred Revenue | Section Break |  |  |  |  |  |  |  |
| 52 | `deferred_revenue_account` | Deferred Revenue Account | Link | Account |  |  |  |  |  |  |
| 53 | `service_stop_date` | Service Stop Date | Date |  |  |  |  |  |  |  |
| 54 | `enable_deferred_revenue` | Enable Deferred Revenue | Check |  |  | 0 |  |  |  |  |
| 55 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 56 | `service_start_date` | Service Start Date | Date |  |  |  |  |  |  |  |
| 57 | `service_end_date` | Service End Date | Date |  |  |  |  |  |  |  |
| 58 | `section_break_18` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 59 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 60 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 61 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 62 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 63 | `warehouse_and_reference` | Stock Details | Section Break |  |  |  |  |  |  |  |
| 64 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 65 | `target_warehouse` | Target Warehouse | Link | Warehouse |  |  |  |  | ✓ |  |
| 66 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 67 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 68 | `col_break5` |  | Column Break |  |  |  |  |  |  |  |
| 69 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 70 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 71 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 72 | `brand` | Brand Name | Data |  |  |  |  |  | ✓ |  |
| 73 | `item_tax_rate` | Item Tax Rate | Small Text |  |  |  |  |  | ✓ |  |
| 74 | `actual_batch_qty` | Available Batch Qty at Warehouse | Float |  |  |  |  |  |  |  |
| 75 | `actual_qty` | Qty (Warehouse) | Float |  |  |  |  |  |  |  |
| 76 | `edit_references` | References | Section Break |  |  |  |  |  |  |  |
| 77 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 78 | `so_detail` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 79 | `column_break_74` |  | Column Break |  |  |  |  |  |  |  |
| 80 | `delivery_note` | Delivery Note | Link | Delivery Note |  |  |  |  |  |  |
| 81 | `dn_detail` | Delivery Note Item | Data |  |  |  |  |  | ✓ |  |
| 82 | `delivered_qty` | Delivered Qty | Float |  |  |  |  |  |  |  |
| 83 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 |  |  | ✓ |  |
| 84 | `asset` | Asset | Link | Asset |  |  |  |  |  |  |
| 85 | `section_break_54` |  | Section Break |  |  |  |  |  |  |  |
| 86 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 87 | `description_section` | Description | Section Break |  |  |  |  |  |  |  |
| 88 | `image_section` | Image | Section Break |  |  |  |  |  |  |  |
| 89 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 90 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 91 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 92 | `asset_gross_value` | Asset Gross Value | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 93 | `asset_value_after_depreciation` | Asset Value After Depreciation | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 94 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 95 | `sales_invoice_item` | Sales Invoice Item | Data |  |  |  |  |  |  |  |
| 96 | `incoming_rate` | Incoming Rate (Costing) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 97 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 98 | `discount_account` | Discount Account | Link | Account |  |  |  |  | ✓ |  |
| 99 | `grant_commission` | Grant Commission | Check |  |  | 0 |  |  |  |  |
| 100 | `internal_transfer_section` | Internal Transfer | Section Break |  |  |  |  |  |  |  |
| 101 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 102 | `column_break_92` |  | Column Break |  |  |  |  |  |  |  |
| 103 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  |  |  |
| 104 | `has_item_scanned` | Has Item Scanned | Check |  |  | 0 |  |  |  |  |
| 105 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 106 | `pick_serial_and_batch` | Pick Serial / Batch No | Button |  |  |  |  |  |  |  |
| 107 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 108 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 109 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 110 | `section_break_eoec` |  | Section Break |  |  |  |  |  |  |  |
| 111 | `column_break_ytgd` |  | Column Break |  |  |  |  |  |  |  |
| 112 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 113 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 114 | `available_quantity_section` | Available Quantity | Section Break |  |  |  |  |  |  |  |
| 115 | `column_break_ogff` |  | Column Break |  |  |  |  |  |  |  |
| 116 | `company_total_stock` | Qty (Company) | Float |  |  |  |  |  |  |  |
| 117 | `pos_invoice_item` | POS Invoice Item | Data |  |  |  |  |  |  |  |
| 118 | `column_break_vwhb` |  | Column Break |  |  |  |  |  |  |  |
| 119 | `pos_invoice` | POS Invoice | Link | POS Invoice |  |  |  |  |  |  |
| 120 | `scio_detail` | SCIO Detail | Data |  |  |  |  |  | ✓ |  |
| 121 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  |  |
| 122 | `apply_tds` | Consider for Tax Withholding | Check |  |  | 1 |  |  |  |  |
| 123 | `against_pick_list` | Against Pick List | Link | Pick List |  |  |  |  | ✓ |  |
| 124 | `pick_list_item` | Pick List Item | Data |  |  |  |  |  | ✓ |  |

### Sales Invoice Payment

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment | ✓ |  | ✓ |  |  |  |
| 2 | `amount` | Amount | Currency | currency | ✓ | 0 | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `account` | Account | Link | Account |  |  |  |  |  |  |
| 5 | `type` | Type | Read Only |  |  |  |  |  |  |  |
| 6 | `base_amount` | Base Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 7 | `clearance_date` | Clearance Date | Date |  |  |  |  |  |  |  |
| 8 | `default` | Default | Check |  |  | 0 |  |  | ✓ |  |
| 9 | `reference_no` | Reference No | Data |  |  |  |  |  |  |  |

### Sales Invoice Reference

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_invoice` | Sales Invoice | Link | Sales Invoice | ✓ |  | ✓ |  |  |  |
| 2 | `posting_date` | Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_fear` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 5 | `is_return` | Is Return | Check |  |  | 0 |  |  |  |  |
| 6 | `return_against` | Return Against | Link | Sales Invoice |  |  |  |  |  |  |
| 7 | `grand_total` | Amount | Currency |  | ✓ |  | ✓ |  |  |  |

### Sales Invoice Timesheet

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `time_sheet` | Time Sheet | Link | Timesheet |  |  | ✓ |  |  |  |
| 2 | `billing_hours` | Billing Hours | Float |  |  |  | ✓ |  |  |  |
| 3 | `billing_amount` | Billing Amount | Currency | currency |  |  | ✓ |  |  |  |
| 4 | `timesheet_detail` | Timesheet Detail | Data |  |  |  |  |  | ✓ |  |
| 5 | `activity_type` | Activity Type | Link | Activity Type |  |  | ✓ |  |  |  |
| 6 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 7 | `from_time` | From Time | Datetime |  |  |  |  |  |  |  |
| 8 | `to_time` | To Time | Datetime |  |  |  |  |  |  |  |
| 9 | `section_break_3` | Time | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_7` | Totals | Section Break |  |  |  |  |  |  |  |
| 12 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `section_break_11` | Reference | Section Break |  |  |  |  |  |  |  |
| 14 | `project_name` | Project Name | Data |  |  |  |  |  |  |  |
| 15 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |

### Sales Partner Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_partner` | Sales Partner  | Link | Sales Partner |  |  | ✓ |  |  |  |

### Sales Taxes and Charges

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `charge_type` | Type | Select |  Actual On Net Total On Previous Row Amount On Previous Row Total On Item Quantity | ✓ |  | ✓ |  |  |  |
| 2 | `row_id` | Reference Row # | Data |  |  |  |  |  |  |  |
| 3 | `account_head` | Account Head | Link | Account | ✓ |  | ✓ |  |  |  |
| 4 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 5 | `col_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `description` | Description | Small Text |  | ✓ |  |  |  |  |  |
| 7 | `included_in_print_rate` | Is this Tax included in Basic Rate? | Check |  |  | 0 |  |  |  | If checked, the tax amount will be considered as already included in the Print Rate / Print Amount |
| 8 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `rate` | Tax Rate | Float |  |  |  | ✓ |  |  |  |
| 10 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `tax_amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 12 | `total` | Total | Currency | currency |  |  | ✓ |  |  |  |
| 13 | `tax_amount_after_discount_amount` | Tax Amount After Discount Amount | Currency | currency |  |  |  |  |  |  |
| 14 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `base_tax_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 16 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `base_tax_amount_after_discount_amount` | Tax Amount After Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 19 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 21 | `included_in_paid_amount` | Considered In Paid Amount | Check |  |  | 0 |  |  |  | If checked, the tax amount will be considered as already included in the Paid Amount in Payment Entry |
| 22 | `dont_recompute_tax` | Don't Recompute Tax | Check |  |  | 0 |  |  | ✓ |  |
| 23 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 24 | `net_amount` | Net Amount | Currency | currency |  |  | ✓ |  |  |  |
| 25 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 26 | `set_by_item_tax_template` | Set by Item Tax Template | Check |  |  | 0 |  |  | ✓ |  |
| 27 | `set_by_shipping_rule` | Set by Shipping Rule | Check |  |  | 0 |  |  | ✓ |  |
| 28 | `is_tax_withholding_account` | Is Tax Withholding Account | Check |  |  | 0 |  |  |  |  |

### Share Balance

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `share_type` | Share Type | Link | Share Type | ✓ |  | ✓ |  |  |  |
| 2 | `from_no` | From No | Int |  | ✓ |  |  |  |  |  |
| 3 | `rate` | Rate | Currency |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `no_of_shares` | No of Shares | Int |  | ✓ |  | ✓ |  |  |  |
| 6 | `to_no` | To No | Int |  | ✓ |  |  |  |  |  |
| 7 | `amount` | Amount | Currency |  | ✓ |  | ✓ |  |  |  |
| 8 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `is_company` | Is Company | Check |  |  | 0 |  |  | ✓ |  |
| 10 | `current_state` | Current State | Select |  Issued Purchased |  |  |  |  | ✓ |  |

### Shipping Rule Condition

*child table — module Accounts, service `accounts`*
- A condition for a Shipping Rule

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `from_value` | From Value | Float |  | ✓ |  | ✓ |  |  |  |
| 2 | `to_value` | To Value | Float |  |  |  | ✓ |  |  |  |
| 3 | `shipping_amount` | Shipping Amount | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |

### Shipping Rule Country

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `country` | Country | Link | Country | ✓ |  | ✓ |  |  |  |

### South Africa VAT Account

*child table · tracked — module Accounts, service `accounts`*
- **Naming:** `account`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account |  |  | ✓ |  |  |  |

### Subscription Invoice

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type  | Link | DocType |  |  |  |  |  |  |
| 2 | `invoice` | Invoice | Dynamic Link | document_type |  |  | ✓ |  |  |  |

### Subscription Plan Detail

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `qty` | Quantity | Int |  | ✓ |  | ✓ |  |  |  |
| 2 | `plan` | Plan | Link | Subscription Plan | ✓ |  | ✓ |  |  |  |

### Supplier Group Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier_group` | Supplier Group | Link | Supplier Group |  |  | ✓ |  |  |  |

### Supplier Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier` | Supplier | Link | Supplier |  |  | ✓ |  |  |  |

### Tax Withholding Account

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `account` | Account | Link | Account | ✓ |  | ✓ |  |  |  |

### Tax Withholding Entry

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_krko` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `party_type` | Party Type | Link | DocType |  |  |  |  |  |  |
| 3 | `party` | Party | Dynamic Link | party_type |  |  |  |  |  |  |
| 4 | `tax_id` | Tax ID | Data |  |  |  |  |  |  |  |
| 5 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  | ✓ |  |  |  |
| 6 | `column_break_egzm` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `tax_rate` | Tax Rate | Percent |  |  |  | ✓ |  |  |  |
| 8 | `taxable_amount` | Base Taxable Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 9 | `source_section` | Deducted From | Section Break |  |  |  |  |  |  | Transaction from which tax is withheld |
| 10 | `column_break_dahw` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `target_section` | Applicable For | Section Break |  |  |  |  |  |  | Transaction for which tax is withheld |
| 12 | `column_break_fqoe` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `section_break_ggna` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `column_break_jfjf` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `lower_deduction_certificate` | Lower Deduction Certificate | Link | Lower Deduction Certificate |  |  |  |  |  |  |
| 16 | `status` | Status | Select |  Settled Under Withheld Over Withheld Duplicate Cancelled |  |  |  |  |  |  |
| 17 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 18 | `conversion_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 19 | `withholding_doctype` | Withholding Document Type | Link | DocType |  |  |  |  |  |  |
| 20 | `withholding_name` | Withholding Document Name | Dynamic Link | withholding_doctype |  |  |  |  |  |  |
| 21 | `taxable_doctype` | Taxable Document Type | Link | DocType |  |  |  |  |  |  |
| 22 | `taxable_name` | Taxable Document Name | Dynamic Link | taxable_doctype |  |  | ✓ |  |  |  |
| 23 | `taxable_date` | Taxable Date | Date |  |  |  |  |  |  |  |
| 24 | `withholding_date` | Withholding Date | Date |  |  |  |  |  |  |  |
| 25 | `under_withheld_reason` | Under Withheld Reason | Select |  Threshold Exemption Lower Deduction Certificate |  |  |  |  |  |  |
| 26 | `withholding_amount` | Base Tax Withheld | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 27 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  | ✓ |  |  |  |
| 28 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 29 | `created_by_migration` | Created By Migration | Check |  |  | 0 |  |  | ✓ |  |

### Tax Withholding Rate

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tax_withholding_rate` | Tax Withholding Rate | Float |  | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `single_threshold` | Transaction Threshold | Float |  |  |  | ✓ |  |  |  |
| 4 | `cumulative_threshold` | Cumulative Threshold | Float |  |  |  | ✓ |  |  |  |
| 5 | `from_date` | From Date | Date |  | ✓ |  | ✓ |  |  |  |
| 6 | `to_date` | To Date | Date |  | ✓ |  | ✓ |  |  |  |
| 7 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  | ✓ |  |  |  |

### Territory Item

*child table · tracked — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `territory` | Territory | Link | Territory |  |  | ✓ |  |  |  |

### Transaction Deletion Record Details

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `doctype_name` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `docfield_name` | DocField | Data |  |  |  |  |  |  |  |
| 3 | `no_of_docs` | No of Docs | Int |  |  |  | ✓ |  |  |  |
| 4 | `done` | Done | Check |  |  | 0 | ✓ |  |  |  |

### Unreconcile Payment Entries

*child table — module Accounts, service `accounts`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  | ✓ |  |  |  |
| 2 | `allocated_amount` | Allocated Amount | Currency | account_currency |  |  | ✓ |  |  |  |
| 3 | `unlinked` | Unlinked | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `reference_doctype` | Reference Type | Link | DocType |  |  | ✓ |  |  |  |
| 5 | `account` | Account | Data |  |  |  |  |  |  |  |
| 6 | `party_type` | Party Type | Data |  |  |  |  |  |  |  |
| 7 | `party` | Party | Data |  |  |  |  |  |  |  |
| 8 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
