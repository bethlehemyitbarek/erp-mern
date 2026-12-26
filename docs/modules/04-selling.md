# Module 4: Selling

**20 DocTypes** — 12 standalone, 8 child tables.

## Functional Requirements

Sales cycle: Quotations → Sales Orders (with delivery/payment schedules, taxes, discounts, POS profile links) → invoices; proforma invoices, installation notes, product bundles, party-specific item restrictions, SMS center, industry types, sales partner types, selling settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Customer | doc | `naming_series:` | selling | ✓ |
| Customer Credit Limit | child | `auto` | selling | — |
| Delivery Schedule Item | doc | `auto` | selling | ✓ |
| Industry Type | doc | `field:industry` | selling | ✓ |
| Installation Note | submittable | `naming_series:` | selling | ✓ |
| Installation Note Item | child | `hash` | selling | — |
| Party Specific Item | doc | `auto` | selling | ✓ |
| Product Bundle | submittable | `auto` | selling | ✓ |
| Product Bundle Item | child | `auto` | selling | — |
| Proforma Invoice | submittable | `naming_series:` | selling | ✓ |
| Proforma Invoice Item | child | `auto` | selling | — |
| Quotation | submittable | `naming_series:` | selling | ✓ |
| Quotation Item | child | `auto` | selling | — |
| Sales Order | submittable | `naming_series:` | selling | ✓ |
| Sales Order Item | child | `hash` | selling | — |
| Sales Partner Type | doc | `field:sales_partner_type` | selling | ✓ |
| Sales Team | child | `auto` | selling | — |
| Selling Settings | single | `auto` | selling | ✓ |
| SMS Center | single | `auto` | selling | ✓ |
| Supplier Number At Customer | child | `auto` | selling | — |

---

### Customer

*standalone · tracked · naming:By "Naming Series" field — module Selling, service `selling`*
- **Naming:** `naming_series:`
- A company or person you sell goods or services to.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Employee | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fulfillment User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Support Team | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `overview_tab` | Overview | Tab Break |  |  |  |  |  |  |  |
| 2 | `overview_html` | Overview HTML | HTML |  |  |  |  |  |  |  |
| 3 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 4 | `basic_info` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 5 | `naming_series` | Series | Select | CUST-.YYYY.- |  |  |  |  |  |  |
| 6 | `customer_name` | Customer Name | Data |  | ✓ |  |  |  |  |  |
| 7 | `gender` | Gender | Link | Gender |  |  |  |  |  |  |
| 8 | `customer_type` | Customer Type | Select | Company Individual Partnership | ✓ | Company | ✓ |  |  |  |
| 9 | `default_bank_account` | Company Bank Account | Link | Bank Account |  |  |  |  |  | Pre-filled on payment entries for this customer. Must be a company account. |
| 10 | `lead_name` | Lead | Link | Lead |  |  |  |  |  |  |
| 11 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 12 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `account_manager` | Account Manager | Link | User |  |  |  |  |  |  |
| 14 | `customer_group` | Customer Group | Link | Customer Group |  |  | ✓ |  |  |  |
| 15 | `territory` | Territory | Link | Territory |  |  | ✓ |  |  |  |
| 16 | `tax_id` | Tax ID | Data |  |  |  |  |  |  |  |
| 17 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  | Controls which tax template is auto-applied when this customer is selected on a transaction. |
| 18 | `disabled` | Disabled | Check |  |  | 0 |  |  |  | Blocks this customer from being used on any new transaction. |
| 19 | `is_internal_customer` | Is Internal Customer | Check |  |  | 0 |  |  |  | Mark if this customer represents an internal company. Enables inter-company transactions. |
| 20 | `represents_company` | Represents Company | Link | Company |  |  |  | ✓ |  | Select the related company that this Customer represents for inter-company transactions. |
| 21 | `companies` | Allowed to transact with | Table | Allowed To Transact With |  |  |  |  |  |  |
| 22 | `default_currency` | Billing Currency | Link | Currency |  |  | ✓ |  |  | All invoices and orders for this customer will be created in this currency. |
| 23 | `default_price_list` | Price List | Link | Price List |  |  |  |  |  | Fetched automatically on sales orders and invoices for this customer. |
| 24 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 25 | `address_contacts` |  | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 26 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 27 | `website` | Website | Data |  |  |  |  |  |  |  |
| 28 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 30 | `primary_address_and_contact_detail` | Primary Address and Contact | Section Break |  |  |  |  |  |  | Select, to make the customer searchable with these fields |
| 31 | `customer_primary_contact` | Customer Primary Contact | Link | Contact |  |  |  |  | ✓ | Reselect, if the chosen contact is edited after save |
| 32 | `mobile_no` | Mobile No | Read Only | Mobile |  |  |  |  | ✓ |  |
| 33 | `email_id` | Email Id | Read Only | Email |  |  |  |  | ✓ |  |
| 34 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `customer_primary_address` | Customer Primary Address | Link | Address |  |  |  |  | ✓ | Reselect, if the chosen address is edited after save |
| 36 | `primary_address` | Primary Address | Text Editor |  |  |  |  |  | ✓ |  |
| 37 | `default_receivable_accounts` |  | Section Break |  |  |  |  |  |  |  |
| 38 | `accounts` | Default Accounts | Table | Party Account |  |  |  |  |  | If set, accounting entries for this customer will post to these accounts instead of the company default. |
| 39 | `credit_limit_section` |  | Section Break |  |  |  |  |  |  |  |
| 40 | `payment_terms` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  | Defines when payment is due (e.g. Net 30, 50% advance). Applied automatically on invoices for this customer. |
| 41 | `customer_details` | Customer Details | Text |  |  |  |  |  |  | Internal notes about this customer. Not visible on transactions or the portal. |
| 42 | `market_segment` | Market Segment | Link | Market Segment |  |  |  |  |  | Classify the type of market this customer belongs to, used for sales analysis and targeting. |
| 43 | `industry` | Industry | Link | Industry Type |  |  |  |  |  |  |
| 44 | `is_frozen` | Is Frozen | Check |  |  | 0 |  |  |  | Blocks new transactions and further accounting entries on this customer's account. Only users with the role set in Company's "Roles Allowed to Set and Edit Frozen Account Entries" can transact. |
| 45 | `block_customer_section` | Block Customer | Section Break |  |  |  |  |  |  |  |
| 46 | `on_hold` | Block Customer | Check |  |  | 0 |  |  |  | Blocks saving or submitting Sales Orders, Delivery Notes, Sales Invoices and POS Invoices for this customer. |
| 47 | `release_date` | Release Date | Date |  |  |  |  |  |  | Leave blank if the Customer is blocked indefinitely |
| 48 | `loyalty_program` | Loyalty Program | Link | Loyalty Program |  |  |  |  |  | Loyalty scheme this customer earns points under. Auto-assigned if a matching program exists. |
| 49 | `loyalty_program_tier` | Loyalty Program Tier | Data |  |  |  |  |  |  | Current tier based on accumulated points. Updated automatically on each invoice. |
| 50 | `default_sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 51 | `default_commission_rate` | Commission Rate | Float |  |  |  |  |  |  |  |
| 52 | `sales_team_section` | Sales Partner | Section Break |  |  |  |  |  |  | Commission paid to the Sales Partner on transactions with this customer. |
| 53 | `sales_team` | Sales Team | Table | Sales Team |  |  |  |  |  | Split commission credit across multiple sales persons. |
| 54 | `customer_pos_id` | Customer POS ID | Data |  |  |  |  |  |  |  |
| 55 | `credit_limits` | Credit & Overdue Limits | Table | Customer Credit Limit |  |  |  |  |  | Transactions are blocked when the outstanding balance exceeds the credit limit. When Restrict Customer Over Billing is enabled, new invoices are also blocked when the customer's overdue amount exceeds the Overdue Limit. |
| 56 | `so_required` | Allow sales invoice creation without sales order | Check |  |  | 0 |  |  |  |  |
| 57 | `dn_required` | Allow sales invoice creation without delivery note | Check |  |  | 0 |  |  |  |  |
| 58 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  | TDS/TCS is calculated at the rate defined here on every payment from this customer. |
| 59 | `opportunity_name` | Opportunity | Link | Opportunity |  |  |  |  |  |  |
| 60 | `contact_and_address_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 61 | `settings_tab` | Settings | Tab Break |  |  |  |  |  |  |  |
| 62 | `company_restrictions_section` | Company Restrictions | Section Break |  |  |  |  |  |  |  |
| 63 | `restrict_to_companies` | Restrict to Companies | Check |  |  | 0 |  |  |  | If checked, this Customer is only available for transactions in the companies listed below. |
| 64 | `allowed_companies` | Allowed Companies | Table MultiSelect | Company Restriction |  |  |  |  |  |  |
| 65 | `sales_team_tab` | Sales Team | Tab Break | fa fa-group |  |  |  |  |  |  |
| 66 | `column_break_66` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `column_break_53` |  | Column Break |  |  |  |  |  |  |  |
| 69 | `loyalty_points_tab` | Loyalty Points | Section Break |  |  |  |  |  |  |  |
| 70 | `taxation_section` |  | Section Break |  |  |  |  |  |  |  |
| 71 | `accounting_tab` | Accounting | Tab Break |  |  |  |  |  |  |  |
| 72 | `tax_tab` | Tax | Tab Break |  |  |  |  |  |  |  |
| 73 | `internal_customer_section` | Internal Customer Accounting | Section Break |  |  |  |  |  |  |  |
| 74 | `column_break_54` |  | Column Break |  |  |  |  |  |  |  |
| 75 | `portal_users_tab` | Portal Users | Tab Break |  |  |  |  |  |  | Website users who act for this customer. |
| 76 | `portal_users` | Customer Portal Users | Table | Portal User |  |  |  |  |  |  |
| 77 | `column_break_nwor` |  | Column Break |  |  |  |  |  |  |  |
| 78 | `prospect_name` | Prospect | Link | Prospect |  |  |  |  |  |  |
| 79 | `first_name` | First Name | Read Only |  |  |  |  |  | ✓ |  |
| 80 | `last_name` | Last Name | Read Only |  |  |  |  |  | ✓ |  |
| 81 | `supplier_numbers` | Supplier Numbers | Table | Supplier Number At Customer |  |  |  |  |  | Numbers this customer uses to identify your company in their own system. |
| 82 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  |  |  |  | Select the group first to filter the applicable withholding categories below. |
| 83 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 84 | `references_section` | References | Section Break |  |  |  |  |  |  |  |
| 85 | `column_break_wlbg` |  | Column Break |  |  |  |  |  |  |  |
| 86 | `section_break_objq` |  | Section Break |  |  |  |  |  |  |  |
| 87 | `column_break_hdmn` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 89 | `supplier_numbers_section` |  | Section Break |  |  |  |  |  |  |  |
| 90 | `section_break_hwkr` | Defaults | Section Break |  |  |  |  |  |  |  |
| 91 | `column_break_yvyu` |  | Column Break |  |  |  |  |  |  |  |
| 92 | `default_accounts_column` |  | Column Break |  |  |  |  |  |  |  |
| 93 | `supplier_numbers_column` |  | Column Break |  |  |  |  |  |  |  |
| 94 | `section_break_nrvh` |  | Section Break |  |  |  |  |  |  |  |
| 95 | `credit_limit_column` |  | Column Break |  |  |  |  |  |  |  |
| 96 | `alias` | Alias | Data |  |  |  |  | ✓ |  |  |
| 97 | `section_break_ario` |  | Section Break |  |  |  |  |  |  |  |
| 98 | `items_tab` | Items | Tab Break |  |  |  |  |  |  |  |
| 99 | `frequently_bought_html` | Frequently Bought HTML | HTML |  |  |  |  |  |  |  |
| 100 | `party_specific_items_section` |  | Section Break |  |  |  |  |  |  |  |
| 101 | `party_specific_items_html` | Party Specific Items HTML | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/customer.js`): hooks [validate]

### Delivery Schedule Item

*standalone — module Selling, service `selling`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  |  |  |  |  |
| 2 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 3 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  |  |
| 4 | `column_break_sfve` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `stock_qty` | Stock Qty | Float |  |  |  |  |  |  |  |
| 6 | `delivery_date` | Delivery Date | Date |  |  |  | ✓ |  |  |  |
| 7 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 8 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  |  |  |
| 9 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 10 | `section_break_gttb` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 12 | `column_break_gsks` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/delivery_schedule_item.js`): hooks [validate]

### Industry Type

*standalone · naming:By fieldname — module Selling, service `selling`*
- **Naming:** `field:industry`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `industry` | Industry | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/selling/controllers/industry_type.js`): hooks [autoname]

### Installation Note

*standalone · submittable · naming:By "Naming Series" field — module Selling, service `selling`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `installation_note` | Installation Note | Section Break |  |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `naming_series` | Series | Select | MAT-INS-.YYYY.- | ✓ |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 5 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 6 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 7 | `customer_name` | Name | Data |  |  |  |  |  |  |  |
| 8 | `address_display` | Address | Text Editor |  |  |  |  |  | ✓ |  |
| 9 | `contact_display` | Contact | Small Text |  |  |  |  |  | ✓ |  |
| 10 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 11 | `contact_email` | Contact Email | Data | Email |  |  |  |  |  |  |
| 12 | `territory` | Territory | Link | Territory | ✓ |  |  |  |  |  |
| 13 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 14 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `inst_date` | Installation Date | Date |  | ✓ |  |  |  |  |  |
| 16 | `inst_time` | Installation Time | Time |  |  |  |  |  |  |  |
| 17 | `status` | Status | Select | Draft Submitted Cancelled | ✓ | Draft |  |  |  |  |
| 18 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 19 | `amended_from` | Amended From | Link | Installation Note |  |  |  |  |  |  |
| 20 | `remarks` | Remarks | Small Text |  |  |  | ✓ |  |  |  |
| 21 | `item_details` |  | Section Break | Simple |  |  |  |  |  |  |
| 22 | `items` | Items | Table | Installation Note Item | ✓ |  |  |  |  |  |
| 23 | `project` | Project | Link | Project |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/installation_note.js`): hooks [validate, onSubmit, onCancel]

### Party Specific Item

*standalone · tracked — module Selling, service `selling`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `party_type` | Party Type | Select | Customer Customer Group Supplier Supplier Group | ✓ |  | ✓ |  |  |  |
| 2 | `party` | Party Name | Dynamic Link | party_type | ✓ |  | ✓ |  |  |  |
| 3 | `restrict_based_on` | Restrict Items Based On | Select | Item Item Group Brand | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `based_on_value` | Based On Value | Dynamic Link | restrict_based_on | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/selling/controllers/party_specific_item.js`): hooks [validate]

### Product Bundle

*standalone · submittable — module Selling, service `selling`*
- Sells several items together as one item.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `basic_section` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `new_item_code` | Parent Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `description` | Description | Data |  |  |  | ✓ |  |  |  |
| 4 | `item_section` | Items | Section Break |  |  |  |  |  |  | List items that form the package. |
| 5 | `items` | Items | Table | Product Bundle Item | ✓ |  |  |  |  |  |
| 6 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `about` |  | HTML | <h3>About Product Bundle</h3>  <p>Aggregate group of <b>Items</b> into another <b>Item</b>. This is useful if you are bundling a certain <b>Items</b> into a package and you maintain stock of the packed <b>Items</b> and not the aggregate <b>Item</b>.</p> <p>The package <b>Item</b> will have <code>Is Stock Item</code> as <b>No</b> and <code>Is Sales Item</code> as <b>Yes</b>.</p> <h4>Example:</h4> <p>If you are selling Laptops and Backpacks separately and have a special price if the customer buys both, then the Laptop + Backpack will be a new Product Bundle Item.</p> |  |  |  |  |  |  |
| 8 | `is_active` | Is Active | Check |  |  | 1 | ✓ |  |  | Only one version of a Product Bundle can be active at a time for a given Parent Item. Activating a version deactivates the previously active one. |
| 9 | `disabled` | Disabled | Check |  |  | 0 |  |  |  | A disabled Product Bundle cannot be selected in transactions. |
| 10 | `amended_from` | Amended From | Link | Product Bundle |  |  |  |  |  |  |
| 11 | `column_break_eonk` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/product_bundle.js`): hooks [validate]

### Proforma Invoice

*standalone · submittable · naming:By "Naming Series" field — module Selling, service `selling`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `details_section` | Details | Section Break |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | PRO-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `sales_order` | Sales Order | Link | Sales Order | ✓ |  | ✓ |  |  |  |
| 4 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 5 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 6 | `column_break_header` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `proforma_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 9 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 10 | `based_on` | Based On | Select | Quantity Amount |  | Quantity |  |  |  |  |
| 11 | `hide_item_qty` | Hide Item Quantity in Print | Check |  |  | 0 |  |  |  | Hide the item quantity and rate on the printed proforma. |
| 12 | `items_section` | Items | Section Break |  |  |  |  |  |  |  |
| 13 | `items` | Items | Table | Proforma Invoice Item | ✓ |  |  |  |  |  |
| 14 | `totals_section` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `column_break_totals` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 17 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 18 | `print_section` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 19 | `print_format` | Print Format | Link | Print Format |  |  |  |  |  |  |
| 20 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 21 | `column_break_print` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `proforma_pdf` | Proforma PDF | Attach |  |  |  |  |  |  |  |
| 23 | `status_section` | Status | Section Break |  |  |  |  |  |  |  |
| 24 | `status` | Status | Select | Draft Issued Cancelled |  | Draft | ✓ |  |  |  |
| 25 | `sent_on` | Sent On | Datetime |  |  |  |  |  |  |  |
| 26 | `column_break_status` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `emailed_to` | Emailed To | Small Text |  |  |  |  |  |  |  |
| 28 | `amended_from` | Amended From | Link | Proforma Invoice |  |  |  |  |  |  |
| 29 | `column_break_fukr` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/proforma_invoice.js`): hooks [validate]

### Quotation

*standalone · submittable · naming:By "Naming Series" field — module Selling, service `selling`*
- **Naming:** `naming_series:`
- Prices you offer a customer or lead.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Maintenance Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | SAL-QTN-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `quotation_to` | Quotation To | Link | DocType | ✓ | Customer |  |  |  |  |
| 4 | `party_name` | Party | Dynamic Link | quotation_to |  |  |  |  |  |  |
| 5 | `customer_name` | Customer Name | Data |  |  |  |  |  | ✓ |  |
| 6 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `amended_from` | Amended From | Link | Quotation |  |  |  |  |  |  |
| 8 | `revision_of` | Revision Of | Link | Quotation |  |  |  |  |  |  |
| 9 | `is_latest_revision` | Is Latest Revision | Check |  |  | 0 |  |  | ✓ |  |
| 10 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 11 | `transaction_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 12 | `valid_till` | Valid Till | Date |  |  |  |  |  |  |  |
| 13 | `is_active` | Is Active | Check |  |  | 1 |  |  |  |  |
| 14 | `order_type` | Order Type | Select |  Sales Maintenance Shopping Cart | ✓ | Sales |  |  |  |  |
| 15 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 16 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 17 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 18 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 19 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 20 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 21 | `col_break98` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `shipping_address_name` | Shipping Address | Link | Address |  |  |  |  |  |  |
| 23 | `shipping_address` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 24 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  | ✓ |  |
| 25 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 26 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 27 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 28 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which customer's currency is converted to company's base currency |
| 29 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `selling_price_list` | Price List | Link | Price List | ✓ |  |  |  |  |  |
| 31 | `price_list_currency` | Price List Currency | Link | Currency | ✓ |  |  |  |  |  |
| 32 | `plc_conversion_rate` | Price List Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Price list currency is converted to company's base currency |
| 33 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 34 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 35 | `items` | Items | Table | Quotation Item | ✓ |  |  |  |  |  |
| 36 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 37 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 38 | `sec_break23` |  | Section Break |  |  |  |  |  |  |  |
| 39 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 40 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 41 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 42 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 44 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 45 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 46 | `taxes_section` | Taxes and Charges | Section Break | fa fa-money |  |  |  |  |  |  |
| 47 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 48 | `column_break_34` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 50 | `section_break_36` |  | Section Break |  |  |  |  |  |  |  |
| 51 | `taxes_and_charges` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 52 | `taxes` | Sales Taxes and Charges | Table | Sales Taxes and Charges |  |  |  |  |  |  |
| 53 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 54 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 55 | `section_break_39` |  | Section Break |  |  |  |  |  |  |  |
| 56 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 57 | `column_break_42` |  | Column Break |  |  |  |  |  |  |  |
| 58 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 59 | `coupon_code` | Coupon Code | Link | Coupon Code |  |  |  |  |  |  |
| 60 | `referral_sales_partner` | Referral Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 61 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 62 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 63 | `column_break_46` |  | Column Break |  |  |  |  |  |  |  |
| 64 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 65 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 66 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 67 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 68 | `base_in_words` | In Words | Data |  |  |  |  |  |  |  |
| 69 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 70 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 71 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 72 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 73 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 74 | `payment_schedule_section` | Payment Terms | Section Break |  |  |  |  |  |  |  |
| 75 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 76 | `payment_schedule` | Payment Schedule | Table | Payment Schedule |  |  |  |  |  |  |
| 77 | `terms_section_break` | Terms and Conditions | Section Break | fa fa-legal |  |  |  |  |  |  |
| 78 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 79 | `terms` | Term Details | Text Editor |  |  |  |  |  |  |  |
| 80 | `print_settings` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 81 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 82 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 83 | `column_break_73` |  | Column Break |  |  |  |  |  |  |  |
| 84 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 85 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 86 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 87 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 88 | `order_lost_reason` | Detailed Reason | Small Text |  |  |  |  |  |  |  |
| 89 | `status` | Status | Select | Draft Open Replied Partially Ordered Ordered Lost Cancelled Expired | ✓ | Draft | ✓ |  |  |  |
| 90 | `enq_det` | Opportunity Item | Text |  |  |  |  |  | ✓ |  |
| 91 | `supplier_quotation` | Supplier Quotation | Link | Supplier Quotation |  |  |  |  |  |  |
| 92 | `opportunity` | Opportunity | Link | Opportunity |  |  |  |  |  |  |
| 93 | `lost_reasons` | Lost Reasons | Table MultiSelect | Quotation Lost Reason Detail |  |  |  |  |  |  |
| 94 | `packed_items` | Bundle Items | Table | Packed Item |  |  |  |  |  |  |
| 95 | `bundle_items_section` | Bundle Items | Section Break | fa fa-suitcase |  |  |  |  |  |  |
| 96 | `competitors` | Competitors | Table MultiSelect | Competitor Detail |  |  |  |  |  |  |
| 97 | `company_address` | Company Address Name | Link | Address |  |  |  |  |  |  |
| 98 | `company_address_display` | Company Address | Text Editor |  |  |  |  |  |  |  |
| 99 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 100 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 101 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 102 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 103 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 104 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 105 | `column_break_31` |  | Column Break |  |  |  |  |  |  |  |
| 106 | `column_break_36` |  | Column Break |  |  |  |  |  |  |  |
| 107 | `billing_address_section` | Billing Address | Section Break | fa fa-bullhorn |  |  |  |  |  |  |
| 108 | `shipping_address_section` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 109 | `column_break_81` |  | Column Break |  |  |  |  |  |  |  |
| 110 | `company_address_section` | Company Address | Section Break |  |  |  |  |  |  |  |
| 111 | `column_break_87` |  | Column Break |  |  |  |  |  |  |  |
| 112 | `lost_reasons_section` | Lost Reasons | Section Break |  |  |  |  |  |  |  |
| 113 | `column_break_117` |  | Column Break |  |  |  |  |  |  |  |
| 114 | `additional_info_section` | Additional Info | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 115 | `column_break_108` |  | Column Break |  |  |  |  |  |  |  |
| 116 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 117 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 118 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 119 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 120 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 121 | `utm_content` | Content | Data |  |  |  |  |  |  |  |
| 122 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 123 | `company_contact_person` | Company Contact Person | Link | Contact |  |  |  |  |  |  |
| 124 | `has_unit_price_items` | Has Unit Price Items | Check |  |  | 0 |  |  | ✓ |  |
| 125 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 126 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 127 | `additional_discount_section` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 128 | `totals_section` | Totals | Section Break | fa fa-money |  |  |  |  |  |  |
| 129 | `base_totals_section` | Totals (Company Currency) | Section Break |  |  |  |  |  |  |  |
| 130 | `column_break_vyhp` |  | Column Break |  |  |  |  |  |  |  |
| 131 | `column_break_bffp` |  | Column Break |  |  |  |  |  |  |  |
| 132 | `column_break_fozg` |  | Column Break |  |  |  |  |  |  |  |
| 133 | `utm_analytics_section` | UTM Analytics | Section Break |  |  |  |  |  |  |  |
| 134 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 135 | `title` | Title | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/quotation.js`): hooks [validate, onSubmit, onCancel]

### Sales Order

*standalone · submittable · tracked · naming:By "Naming Series" field — module Selling, service `selling`*
- **Naming:** `naming_series:`
- A customer's confirmed order.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `naming_series` | Series | Select | SAL-ORD-.YYYY.- | ✓ |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 5 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 6 | `order_type` | Order Type | Select |  Sales Maintenance Shopping Cart | ✓ | Sales |  |  |  |  |
| 7 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `amended_from` | Amended From | Link | Sales Order |  |  |  |  | ✓ |  |
| 9 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 10 | `transaction_date` | Date | Date |  | ✓ | Today |  |  |  |  |
| 11 | `delivery_date` | Delivery Date | Date |  |  |  | ✓ |  |  |  |
| 12 | `po_no` | Customer's Purchase Order | Data |  |  |  |  |  |  |  |
| 13 | `po_date` | Customer's Purchase Order Date | Date |  |  |  |  |  |  |  |
| 14 | `tax_id` | Tax Id | Data |  |  |  |  |  |  |  |
| 15 | `contact_info` | Address & Contact | Tab Break | fa fa-bullhorn |  |  |  |  |  |  |
| 16 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 17 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 18 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 19 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 20 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 21 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 22 | `company_address_display` | Company Address | Text Editor |  |  |  |  |  |  |  |
| 23 | `company_address` | Company Address Name | Link | Address |  |  |  |  |  |  |
| 24 | `col_break46` | Company Address | Section Break |  |  |  |  |  |  |  |
| 25 | `shipping_address_name` | Shipping Address Name | Link | Address |  |  |  |  |  |  |
| 26 | `shipping_address` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 27 | `shipping_contact_person` | Shipping Contact Person | Link | Contact |  |  |  |  |  |  |
| 28 | `shipping_contact_display` | Shipping Contact | Small Text |  |  |  |  |  |  |  |
| 29 | `shipping_contact_mobile` | Shipping Contact Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 30 | `shipping_contact_email` | Shipping Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 31 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  | ✓ |  |
| 32 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 33 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 34 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 35 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which customer's currency is converted to company's base currency |
| 36 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `selling_price_list` | Price List | Link | Price List | ✓ |  |  |  |  |  |
| 38 | `price_list_currency` | Price List Currency | Link | Currency | ✓ |  |  |  |  |  |
| 39 | `plc_conversion_rate` | Price List Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Price list currency is converted to company's base currency |
| 40 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 41 | `sec_warehouse` | Items | Section Break |  |  |  |  |  |  |  |
| 42 | `set_warehouse` | Set Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 43 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 44 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 45 | `items` | Items | Table | Sales Order Item | ✓ |  |  |  |  |  |
| 46 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 47 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 48 | `section_break_31` |  | Section Break |  |  |  |  |  |  |  |
| 49 | `column_break_33a` |  | Column Break |  |  |  |  |  |  |  |
| 50 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 51 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 52 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 53 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 55 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 56 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 57 | `taxes_section` | Taxes | Section Break | fa fa-money |  |  |  |  |  |  |
| 58 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 59 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 60 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 61 | `section_break_40` |  | Section Break |  |  |  |  |  |  |  |
| 62 | `taxes_and_charges` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 63 | `taxes` | Sales Taxes and Charges | Table | Sales Taxes and Charges |  |  |  |  |  |  |
| 64 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 65 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 66 | `section_break_43` |  | Section Break |  |  |  |  |  |  |  |
| 67 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 68 | `column_break_46` |  | Column Break |  |  |  |  |  |  |  |
| 69 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 70 | `loyalty_points_redemption` | Loyalty Points | Section Break |  |  |  |  |  | ✓ |  |
| 71 | `loyalty_points` | Loyalty Points | Int |  |  |  |  |  | ✓ |  |
| 72 | `loyalty_amount` | Loyalty Amount | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 73 | `coupon_code` | Coupon Code | Link | Coupon Code |  |  |  |  |  |  |
| 74 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 75 | `base_discount_amount` | Additional Discount Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 76 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 78 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  | Applying a Discount Amount? When this Sales Order is partially fulfilled through multiple Delivery Notes and Sales Invoices, the Discount Amount is allocated on a FIFO basis. The earlier transactions receive a larger share of the discount. To spread the discount proportionally across item prices, use Additional Discount Percentage instead. |
| 79 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 80 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 81 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 82 | `base_in_words` | In Words | Data |  |  |  |  |  |  | In Words will be visible once you save the Sales Order. |
| 83 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 84 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 85 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 86 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 87 | `advance_paid` | Advance Paid | Currency | party_account_currency |  |  |  |  |  |  |
| 88 | `packing_list` | Packing List | Section Break | fa fa-suitcase |  |  |  |  |  |  |
| 89 | `packed_items` | Packed Items | Table | Packed Item |  |  |  |  |  |  |
| 90 | `payment_schedule_section` | Terms | Tab Break |  |  |  |  |  |  |  |
| 91 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 92 | `payment_schedule` | Payment Schedule | Table | Payment Schedule |  |  |  |  |  |  |
| 93 | `terms_section_break` | Terms & Conditions | Section Break | fa fa-legal |  |  |  |  |  |  |
| 94 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 95 | `terms` | Terms and Conditions Details | Text Editor |  |  |  |  |  |  |  |
| 96 | `more_info` | More Info | Tab Break | fa fa-file-text |  |  |  |  |  |  |
| 97 | `inter_company_order_reference` | Inter Company Order Reference | Link | Purchase Order |  |  |  |  |  |  |
| 98 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 99 | `party_account_currency` | Party Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 100 | `printing_details` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 101 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 102 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 103 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 104 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 105 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 106 | `section_break_78` | Status | Section Break |  |  |  |  |  |  |  |
| 107 | `status` | Status | Select |  Draft On Hold To Pay To Deliver and Bill To Bill To Deliver Completed Cancelled Closed | ✓ | Draft | ✓ |  |  |  |
| 108 | `delivery_status` | Delivery Status | Select | Not Delivered Fully Delivered Partly Delivered Closed Not Applicable |  |  |  |  | ✓ |  |
| 109 | `per_delivered` | %  Delivered | Percent |  |  |  | ✓ |  |  | % of materials delivered against this Sales Order |
| 110 | `column_break_81` |  | Column Break |  |  |  |  |  |  |  |
| 111 | `per_billed` | % Amount Billed | Percent |  |  |  | ✓ |  |  | % of materials billed against this Sales Order |
| 112 | `billing_status` | Billing Status | Select | Not Billed Fully Billed Partly Billed Closed |  |  |  |  | ✓ |  |
| 113 | `sales_team_section_break` | Commission | Section Break | fa fa-group |  |  |  |  |  |  |
| 114 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 115 | `column_break7` |  | Column Break |  |  |  |  |  |  |  |
| 116 | `commission_rate` | Commission Rate | Float |  |  |  |  |  |  |  |
| 117 | `total_commission` | Total Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 118 | `section_break1` | Sales Team | Section Break |  |  |  |  |  |  |  |
| 119 | `sales_team` | Sales Team | Table | Sales Team |  |  |  |  |  |  |
| 120 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 121 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 122 | `column_break_108` |  | Column Break |  |  |  |  |  |  |  |
| 123 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 124 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 125 | `contact_phone` | Phone | Data | Phone |  |  |  |  |  |  |
| 126 | `is_internal_customer` | Is Internal Customer | Check |  |  | 0 |  |  |  |  |
| 127 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  |  |
| 128 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 129 | `dispatch_address_name` | Dispatch Address Name | Link | Address |  |  |  |  |  |  |
| 130 | `dispatch_address` | Dispatch Address | Text Editor |  |  |  |  |  |  |  |
| 131 | `amount_eligible_for_commission` | Amount Eligible for Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 132 | `per_picked` | % Picked | Percent |  |  |  |  |  |  |  |
| 133 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 134 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 135 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 136 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 137 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 138 | `column_break_49` |  | Column Break |  |  |  |  |  |  |  |
| 139 | `proforma_tab` | Proforma | Tab Break |  |  |  |  |  | ✓ |  |
| 140 | `proforma_html` | Proforma Invoices | HTML |  |  |  |  |  |  |  |
| 141 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 142 | `payment_terms_section` | Payment Terms | Section Break |  |  |  |  |  |  |  |
| 143 | `column_break_116` |  | Column Break |  |  |  |  |  |  |  |
| 144 | `billing_address_column` | Billing Address | Section Break |  |  |  |  |  |  |  |
| 145 | `shipping_address_column` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 146 | `column_break_93` |  | Column Break |  |  |  |  |  |  |  |
| 147 | `column_break_84` |  | Column Break |  |  |  |  |  |  |  |
| 148 | `column_break_92` |  | Column Break |  |  |  |  |  |  |  |
| 149 | `additional_info_section` | Additional Info | Section Break |  |  |  |  |  |  |  |
| 150 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 151 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 152 | `reserve_stock` | Reserve Stock | Check |  |  | 0 |  |  |  | If checked, Stock will be reserved on <b>Submit</b> |
| 153 | `advance_payment_status` | Advance Payment Status | Select | Not Requested Requested Partially Paid Fully Paid |  |  |  |  | ✓ |  |
| 154 | `column_break_yvzv` |  | Column Break |  |  |  |  |  |  |  |
| 155 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 156 | `utm_content` | Content | Data |  |  |  |  |  |  |  |
| 157 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 158 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 159 | `company_contact_person` | Company Contact Person | Link | Contact |  |  |  |  |  |  |
| 160 | `skip_delivery_note` | Skip Delivery Note | Check |  |  | 0 |  |  | ✓ |  |
| 161 | `has_unit_price_items` | Has Unit Price Items | Check |  |  | 0 |  |  | ✓ |  |
| 162 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 163 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 164 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 165 | `totals_section` | Totals | Section Break | fa fa-money |  |  |  |  |  |  |
| 166 | `base_totals_section` | Totals (Company Currency) | Section Break |  |  |  |  |  |  |  |
| 167 | `column_break_nuxg` |  | Column Break |  |  |  |  |  |  |  |
| 168 | `column_break_bgfw` |  | Column Break |  |  |  |  |  |  |  |
| 169 | `section_break_efew` |  | Section Break |  |  |  |  |  |  |  |
| 170 | `additional_discount_section` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 171 | `column_break_ijxt` |  | Column Break |  |  |  |  |  |  |  |
| 172 | `utm_analytics_section` | UTM Analytics | Section Break |  |  |  |  |  |  |  |
| 173 | `transaction_time` | Time | Time |  |  | Now |  |  |  |  |
| 174 | `ignore_default_payment_terms_template` | Ignore Default Payment Terms Template | Check |  |  | 0 |  |  | ✓ |  |
| 175 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 176 | `title` | Title | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/sales_order.js`): hooks [validate, onSubmit, onCancel]

### Sales Partner Type

*standalone · naming:By fieldname — module Selling, service `selling`*
- **Naming:** `field:sales_partner_type`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_partner_type` | Sales Partner Type | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/selling/controllers/sales_partner_type.js`): hooks [autoname]

### Selling Settings

*standalone · single · tracked — module Selling, service `selling`*
- How quotations, sales orders and pricing work.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cust_master_name` | Customer Naming By | Select | Customer Name Naming Series Auto Name |  | Customer Name | ✓ |  |  |  |
| 2 | `customer_group` | Default Customer Group | Link | Customer Group |  |  | ✓ |  |  |  |
| 3 | `territory` | Default Territory | Link | Territory |  |  | ✓ |  |  |  |
| 4 | `selling_price_list` | Default Price List | Link | Price List |  |  | ✓ |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `so_required` | Is Sales Order required to create Sales Invoice/Delivery Note? | Select | No Yes |  |  |  |  |  |  |
| 7 | `dn_required` | Is Delivery Note required to create Sales Invoice? | Select | No Yes |  |  |  |  |  |  |
| 8 | `skip_delivery_note_for_service_items` | Skip Delivery Note Creation for Service Items | Check |  |  | 0 |  |  |  | Non-stock items will not require a Delivery Note. Sales Orders will be marked as Completed once all stock items are delivered and the order is fully billed |
| 9 | `sales_update_frequency` | How often should sales data be updated in Company/Project? | Select | Monthly Each Transaction Daily | ✓ | Daily |  |  |  | The frequency at which project progress and company transaction details will be updated. Set it to daily or monthly if you post a lot of transactions. Daily refreshes nightly; Monthly refreshes on the 1st of each month. |
| 10 | `maintain_same_sales_rate` | Maintain same rate throughout sales cycle | Check |  |  | 0 |  |  |  | Warn or stop if Item rate is changed in Delivery Notes and Sales Invoices generated from a Sales Order. |
| 11 | `editable_price_list_rate` | Allow editing Price List rate in transactions | Check |  |  | 0 |  |  |  |  |
| 12 | `allow_multiple_items` | Allow same Item to be added multiple times in a transaction | Check |  |  | 0 |  |  |  |  |
| 13 | `allow_against_multiple_purchase_orders` | Allow multiple Sales Orders against a customer's Purchase Order | Check |  |  | 0 |  |  |  |  |
| 14 | `validate_selling_price` | Validate selling price for Item against purchase or valuation rate | Check |  |  | 0 |  |  |  | Enable this to block transactions where the selling price is less than the purchase or valuation rate |
| 15 | `hide_tax_id` | Hide Customer's Tax ID from sales transactions | Check |  |  | 0 |  |  |  | Most Customers have a unique Tax ID that is fetched into selling transactions. Enable this setting if you do not want Customer Tax IDs to appear in sales transactions. |
| 16 | `maintain_same_rate_action` | Action if same rate is not maintained throughout sales cycle | Select | Stop Warn |  | Stop |  |  |  |  |
| 17 | `role_to_override_stop_action` | Role allowed to override stop action | Link | Role |  |  |  |  |  |  |
| 18 | `customer_defaults_section` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `item_price_settings_section` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `sales_transactions_settings_section` | Transaction Settings | Section Break |  |  |  |  |  |  |  |
| 22 | `editable_bundle_item_rates` | Calculate Product Bundle price based on child Item's rates | Check |  |  | 0 |  |  |  | Enabling this will do the following: <ul style="padding-left:16px"> <li>Make the rate column of all Packed/Bundle Items tables editable.</li> <li>Calculate the prices of all <a href="/desk/product-bundle" rel="noopener noreferrer">Product Bundles</a> in the Items table, based on the prices of its child Items, specified in the Packed/Bundle Items table. </li> </ul> Note: If this is enabled, updating the rate of the Product Bundle in the Items table will not change its price. It will get reset to the price based on its Child Items on saving the doc. |
| 23 | `enable_discount_accounting` | Enable discount accounting for selling | Check |  |  | 0 |  |  |  | If enabled, additional ledger entries will be made for discounts in a separate Discount Account |
| 24 | `allow_sales_order_creation_for_expired_quotation` | Allow Sales Order creation for expired Quotation | Check |  |  | 0 |  |  |  | This allows creation of sales orders from quotations that have passed their expiration date, providing flexibility in processing orders despite outdated quotes. |
| 25 | `dont_reserve_sales_order_qty_on_sales_return` | Don't reserve Sales Order qty on sales return | Check |  |  | 0 |  |  |  | Prevents the automatic reservation of stock quantities from sales orders when processing sales returns. |
| 26 | `allow_negative_rates_for_items` | Allow negative rates for Items | Check |  |  | 0 |  |  |  | Enable this option to permit the use of negative rates for items in sales transactions. This setting is useful for applying substantial discounts, processing refunds or returns, and handling special promotional pricing. |
| 27 | `blanket_order_allowance` | Blanket Order Allowance (%) | Float |  |  |  |  |  |  | Percentage you are allowed to sell beyond the Blanket Order quantity. |
| 28 | `enable_cutoff_date_on_bulk_delivery_note_creation` | Enable cut-off date on creating bulk Delivery Notes | Check |  |  | 0 |  |  |  | When enabled, it adds a cutoff date filter to Delivery Notes created in bulk from Sales Orders. This allows you to process orders only with a transaction date up to the specified cutoff date, which is useful for period-end processing and batch fulfillment. |
| 29 | `experimental_section` | Experimental | Section Break |  |  |  |  |  |  |  |
| 30 | `allow_zero_qty_in_sales_order` | Allow Sales Order with zero quantity | Check |  |  | 0 |  |  |  |  |
| 31 | `allow_zero_qty_in_quotation` | Allow Quotation with zero quantity | Check |  |  | 0 |  |  |  |  |
| 32 | `section_break_zwh6` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `allow_delivery_of_overproduced_qty` | Allow delivery of overproduced quantity | Check |  |  | 0 |  |  |  | If enabled, system will allow user to deliver the entire quantity of the finished goods produced against the Subcontracting Inward Order. If disabled, system will allow delivery of only the ordered quantity. |
| 34 | `column_break_mla9` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `item_price_tab` | Pricing | Tab Break |  |  |  |  |  |  |  |
| 36 | `transaction_tab` | Transaction | Tab Break |  |  |  |  |  |  |  |
| 37 | `subcontracting_inward_tab` | Subcontracting Inward | Tab Break |  |  |  |  |  |  |  |
| 38 | `fallback_to_default_price_list` | Use prices from Default Price List as fallback | Check |  |  | 0 |  |  |  | If no Item Price is found for an item in the Price List set in the transaction, prices from the Default Price List will be fetched. |
| 39 | `use_legacy_js_reactivity` | Use Legacy (Client side) Reactivity | Check |  |  | 0 |  |  |  |  |
| 40 | `set_zero_rate_for_expired_batch` | Set incoming rate as zero for expired Batch | Check |  |  | 0 |  |  |  | If enabled, system will set incoming rate as zero for stand-alone credit notes with expired batch item. |
| 41 | `enable_tracking_sales_commissions` | Enable tracking sales commissions | Check |  |  | 0 |  |  |  | Manage sales partner's and sales team's commissions |
| 42 | `section_break_avhb` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `enable_utm` | Enable UTM | Check |  |  | 0 |  |  |  | Enable Urchin Tracking Module parameters in Quotation, Sales Order, Sales Invoice, POS Invoice, Lead,  and Delivery Note. |
| 44 | `deliver_secondary_items` | Deliver secondary Items | Check |  |  | 0 |  |  |  | If enabled, the Secondary Items generated against a Finished Good will also be added in the Stock Entry when delivering that Finished Good. |
| 45 | `proforma_invoice_section` | Proforma Invoice | Section Break |  |  |  |  |  |  |  |
| 46 | `enable_proforma_invoice` | Enable Proforma Invoice | Check |  |  | 0 |  |  |  | Allow issuing Proforma Invoices against a Sales Order. |
| 47 | `default_proforma_print_format` | Default Proforma Print Format | Link | Print Format |  |  |  |  |  | Default print format used when generating a Proforma Invoice PDF. |
| 48 | `proforma_email_template` | Proforma Email Template | Link | Email Template |  |  |  |  |  | Subject and message used when emailing a Proforma Invoice. The template gets the Proforma Invoice as doc, e.g. {{ doc.customer_name }}. Leave empty to send the default text. |
| 49 | `customer_defaults_tab` | Customer Defaults | Tab Break |  |  |  |  |  |  |  |
| 50 | `section_break_lpfl` |  | Section Break |  |  |  |  |  |  |  |
| 51 | `column_break_hkqv` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `section_break_htyx` |  | Section Break |  |  |  |  |  |  |  |
| 53 | `advanced_features_tab` | Advanced Features | Tab Break |  |  |  |  |  |  |  |
| 54 | `section_break_zero_qty` | Zero-Quantity Line Items | Section Break |  |  |  |  |  |  | Allow sales transactions with zero quantities if the rate is fixed but the quantities are not. e.g. Rate Contracts |
| 55 | `section_break_jcmi` |  | Section Break |  |  |  |  |  |  |  |
| 56 | `column_break_zwvf` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `blanket_orders_section` | Blanket Orders | Section Break |  |  |  |  |  |  |  |
| 58 | `configure` | Configure Series | Button |  |  |  |  |  | ✓ |  |
| 59 | `naming_series_details` | Naming Series options | Small Text |  |  |  |  |  | ✓ |  |
| 60 | `default_naming_tab` | Document Naming | Tab Break |  |  |  |  |  |  |  |
| 61 | `transaction_naming_html` |  | HTML |  |  |  |  |  |  |  |
| 62 | `customer_overview_section` | Customer Overview | Section Break |  |  |  |  |  |  |  |
| 63 | `load_customer_overview` | Enable Customer Overview Dashboard | Check |  |  | 1 |  |  |  | When off, the Overview tab on a customer shows a Load Overview button and loads only when clicked. |

- **Ported logic** (`services/selling/controllers/selling_settings.js`): hooks [validate]

### SMS Center

*standalone · single — module Selling, service `selling`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `send_to` | Send To | Select |  All Contact All Customer Contact All Supplier Contact All Sales Partner Contact All Lead (Open) All Employee (Active) All Sales Person |  |  | ✓ |  |  |  |
| 2 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 3 | `supplier` | Supplier | Link | Supplier |  |  | ✓ |  |  |  |
| 4 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 5 | `department` | Department | Link | Department |  |  | ✓ |  |  |  |
| 6 | `branch` | Branch | Link | Branch |  |  |  |  |  |  |
| 7 | `create_receiver_list` | Create Receiver List | Button | create_receiver_list |  |  |  |  |  |  |
| 8 | `receiver_list` | Receiver List | Code |  |  |  |  |  |  |  |
| 9 | `column_break9` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `message` | Message | Text |  | ✓ |  |  |  |  | Messages greater than 160 characters will be split into multiple messages |
| 11 | `total_characters` | Total Characters | Int |  |  |  |  |  |  |  |
| 12 | `total_messages` | Total Message(s) | Int |  |  |  |  |  |  |  |
| 13 | `send_sms` | Send SMS | Button | send_sms |  |  |  |  |  |  |

- **Ported logic** (`services/selling/controllers/sms_center.js`): hooks [validate, onSubmit]

---

## Child Tables

### Customer Credit Limit

*child table — module Selling, service `selling`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `credit_limit` | Credit Limit | Currency |  |  |  | ✓ |  |  |  |
| 2 | `overdue_billing_threshold` | Overdue Limit | Currency |  |  |  | ✓ |  | ✓ | New Sales Invoices are blocked when the customer's overdue amount exceeds this. Requires 'Restrict Customer Over Billing' in Accounts Settings. |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 5 | `bypass_credit_limit_check` | Bypass credit limit check at sales order | Check |  |  | 0 | ✓ |  |  |  |

### Installation Note Item

*child table · tracked · naming:Random — module Selling, service `selling`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `serial_no` | Serial No | Small Text |  |  |  |  |  |  |  |
| 3 | `qty` | Installed Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 4 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |
| 5 | `prevdoc_detail_docname` | Against Document Detail No | Data |  |  |  |  |  | ✓ |  |
| 6 | `prevdoc_docname` | Against Document No | Data |  |  |  |  |  | ✓ |  |
| 7 | `prevdoc_doctype` | Document Type | Data |  |  |  |  |  | ✓ |  |
| 8 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |

### Product Bundle Item

*child table · tracked — module Selling, service `selling`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `qty` | Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 3 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |
| 4 | `rate` | Rate | Float |  |  |  |  |  | ✓ |  |
| 5 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |

### Proforma Invoice Item

*child table — module Selling, service `selling`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 4 | `column_break_qty` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 6 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 7 | `rate` | Rate | Currency |  |  |  | ✓ |  |  |  |
| 8 | `amount` | Amount | Currency |  |  |  | ✓ |  |  |  |
| 9 | `so_detail` | Sales Order Item | Data |  |  |  |  |  |  |  |

### Quotation Item

*child table · tracked — module Selling, service `selling`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `is_product_bundle` | Is Product Bundle | Check |  |  | 0 |  |  | ✓ |  |
| 3 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  |  |  |
| 4 | `customer_item_code` | Customer's Item Code | Data |  |  |  |  |  | ✓ |  |
| 5 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 7 | `section_break_5` | Description | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 9 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 10 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 11 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 12 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 14 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 16 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 17 | `stock_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 18 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 20 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 21 | `discount_and_margin` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 22 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 23 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 24 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 25 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `discount_percentage` | Discount (%) on Price List Rate with Margin | Percent |  |  |  |  |  |  |  |
| 27 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 28 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 29 | `section_break1` |  | Section Break |  |  |  |  |  |  |  |
| 30 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 31 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 32 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 33 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 34 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 37 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 38 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 39 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 40 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 41 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 42 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 43 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 44 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 46 | `item_balance` | Planning | Section Break |  |  |  |  |  |  |  |
| 47 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 48 | `column_break_30` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `projected_qty` | Projected Qty | Float |  |  |  |  |  |  |  |
| 50 | `actual_qty` | Qty (Warehouse) | Float |  |  |  |  |  |  |  |
| 51 | `stock_balance` | Stock Balance | Button |  |  |  |  |  |  |  |
| 52 | `reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 53 | `prevdoc_doctype` | Against Doctype | Link | DocType |  |  |  |  | ✓ |  |
| 54 | `prevdoc_docname` | Against Docname | Dynamic Link | prevdoc_doctype |  |  |  |  |  |  |
| 55 | `item_tax_rate` | Item Tax Rate | Code |  |  |  |  |  | ✓ |  |
| 56 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 58 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 59 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 60 | `brand` | Brand | Link | Brand |  |  |  |  | ✓ |  |
| 61 | `shopping_cart_section` | Shopping Cart | Section Break |  |  |  |  |  |  |  |
| 62 | `additional_notes` | Additional Notes | Text |  |  |  |  |  |  |  |
| 63 | `section_break_61` |  | Section Break |  |  |  |  |  |  |  |
| 64 | `image_section` | Image | Section Break |  |  |  |  |  |  |  |
| 65 | `blanket_order` | Blanket Order | Link | Blanket Order |  |  |  |  |  |  |
| 66 | `blanket_order_rate` | Blanket Order Rate | Currency | currency |  |  |  |  |  |  |
| 67 | `against_blanket_order` | Against Blanket Order | Check |  |  | 0 |  |  |  |  |
| 68 | `section_break_43` |  | Section Break |  |  |  |  |  |  |  |
| 69 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 70 | `column_break_45` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `gross_profit` | Gross Profit | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 72 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 73 | `is_alternative` | Is Alternative | Check |  |  | 0 |  |  |  |  |
| 74 | `has_alternative_item` | Has Alternative Item | Check |  |  | 0 |  |  | ✓ |  |
| 75 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 76 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 77 | `available_quantity_section` | Available Quantity | Section Break |  |  |  |  |  |  |  |
| 78 | `column_break_ylrv` |  | Column Break |  |  |  |  |  |  |  |
| 79 | `company_total_stock` | Qty (Company) | Float |  |  |  |  |  |  |  |
| 80 | `ordered_qty` | Ordered Qty | Float |  | ✓ | 0 |  |  | ✓ |  |

### Sales Order Item

*child table · tracked · naming:Random — module Selling, service `selling`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `is_product_bundle` | Is Product Bundle | Check |  |  | 0 |  |  | ✓ |  |
| 3 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  |  |  |
| 4 | `customer_item_code` | Customer's Item Code | Data |  |  |  |  |  | ✓ |  |
| 5 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 7 | `section_break_5` | Description | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 9 | `delivery_date` | Delivery Date | Date |  |  |  | ✓ |  |  |  |
| 10 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 11 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 12 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 13 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 14 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 15 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 17 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 18 | `stock_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 19 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 21 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 22 | `discount_and_margin` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 23 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 24 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 25 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 26 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `discount_percentage` | Discount (%) on Price List Rate with Margin | Percent |  |  |  |  |  |  |  |
| 28 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 29 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 30 | `section_break_simple1` |  | Section Break |  |  |  |  |  |  |  |
| 31 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 32 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 33 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `base_rate` | Basic Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 35 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 37 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 38 | `section_break_24` |  | Section Break |  |  |  |  |  |  |  |
| 39 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 40 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 41 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 43 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 44 | `drop_ship_section` | Drop Ship | Section Break |  |  |  |  |  |  |  |
| 45 | `delivered_by_supplier` | Supplier delivers to Customer | Check |  |  | 0 |  |  |  |  |
| 46 | `skip_delivery` | Skip Delivery | Check |  |  | 0 |  |  | ✓ |  |
| 47 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 48 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 49 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 50 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 51 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 53 | `warehouse_and_reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 54 | `warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 55 | `target_warehouse` | Customer Warehouse (Optional) | Link | Warehouse |  |  |  |  | ✓ |  |
| 56 | `prevdoc_docname` | Quotation | Link | Quotation |  |  |  |  |  |  |
| 57 | `brand` | Brand Name | Link | Brand |  |  |  |  | ✓ |  |
| 58 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 59 | `billed_amt` | Billed Amt | Currency | currency |  |  |  |  |  |  |
| 60 | `closed` | Closed | Check |  |  | 0 |  |  |  |  |
| 61 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 62 | `gross_profit` | Gross Profit | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 63 | `blanket_order` | Blanket Order | Link | Blanket Order |  |  |  |  |  |  |
| 64 | `blanket_order_rate` | Blanket Order Rate | Currency | currency |  |  |  |  |  |  |
| 65 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `projected_qty` | Projected Qty | Float |  |  |  |  |  |  |  |
| 67 | `actual_qty` | Qty (Warehouse) | Float |  |  |  |  |  |  |  |
| 68 | `ordered_qty` | Ordered Qty | Float |  |  |  |  |  |  |  |
| 69 | `delivered_qty` | Delivered Qty | Float |  |  |  |  |  |  |  |
| 70 | `work_order_qty` | Work Order Qty | Float |  |  |  |  |  |  |  |
| 71 | `returned_qty` | Returned Qty | Float |  |  |  |  |  |  |  |
| 72 | `section_break_63` |  | Section Break |  |  |  |  |  |  |  |
| 73 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 74 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 75 | `planned_qty` | Planned Quantity | Float |  |  |  |  |  | ✓ | For Production |
| 76 | `produced_qty` | Produced Quantity | Float |  |  |  |  |  | ✓ | For Production |
| 77 | `item_tax_rate` | Item Tax Rate | Code |  |  |  |  |  | ✓ |  |
| 78 | `transaction_date` | Sales Order Date | Date |  |  |  |  |  | ✓ | Used for Production Plan |
| 79 | `planning_section` | Planning | Section Break |  |  |  |  |  |  |  |
| 80 | `column_break_69` |  | Column Break |  |  |  |  |  |  |  |
| 81 | `image_section` | Image | Section Break |  |  |  |  |  |  |  |
| 82 | `shopping_cart_section` | Shopping Cart | Section Break |  |  |  |  |  |  |  |
| 83 | `additional_notes` | Additional Notes | Text |  |  |  |  |  |  |  |
| 84 | `against_blanket_order` | Against Blanket Order | Check |  |  | 0 |  |  |  |  |
| 85 | `bom_no` | BOM No | Link | BOM |  |  |  |  |  |  |
| 86 | `manufacturing_section_section` | Manufacturing Section | Section Break |  |  |  |  |  |  |  |
| 87 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 88 | `grant_commission` | Grant Commission | Check |  |  | 0 |  |  |  |  |
| 89 | `picked_qty` | Picked Qty (in Stock UOM) | Float |  |  |  |  |  |  |  |
| 90 | `inter_transfer_reference_section` | Inter Transfer Reference | Section Break |  |  |  |  |  |  |  |
| 91 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 92 | `column_break_89` |  | Column Break |  |  |  |  |  |  |  |
| 93 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  |  |  |
| 94 | `quotation_item` | quotation_item | Data |  |  |  |  |  | ✓ |  |
| 95 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 96 | `material_request_item` | Material Request Item | Data |  |  |  |  |  |  |  |
| 97 | `reserve_stock` | Reserve Stock | Check |  |  | 1 |  |  |  |  |
| 98 | `stock_reserved_qty` | Stock Reserved Qty (in Stock UOM) | Float |  |  | 0 |  |  |  |  |
| 99 | `production_plan_qty` | Production Plan Qty | Float |  |  |  |  |  |  |  |
| 100 | `is_stock_item` | Is Stock Item | Check |  |  | 0 |  |  | ✓ |  |
| 101 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 102 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 103 | `company_total_stock` | Qty (Company) | Float |  |  |  |  |  |  |  |
| 104 | `column_break_jpky` |  | Column Break |  |  |  |  |  |  |  |
| 105 | `available_quantity_section` | Available Quantity | Section Break |  |  |  |  |  |  |  |
| 106 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 107 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 108 | `column_break_ihdh` |  | Column Break |  |  |  |  |  |  |  |
| 109 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 110 | `sales_order_schedule_section` | Sales Order Schedule | Section Break |  |  |  |  |  |  |  |
| 111 | `add_schedule` | Add Schedule | Button |  |  |  |  |  |  |  |
| 112 | `subcontracted_qty` | Subcontracted Quantity | Float |  |  | 0 |  |  |  |  |
| 113 | `fg_item` | Finished Good | Link | Item |  |  |  |  |  |  |
| 114 | `fg_item_qty` | Finished Good Qty | Float |  |  |  |  |  |  |  |
| 115 | `requested_qty` | Requested Qty | Float |  |  |  |  |  |  |  |

### Sales Team

*child table · tracked — module Selling, service `selling`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_person` | Sales Person | Link | Sales Person | ✓ |  | ✓ |  |  |  |
| 2 | `contact_no` | Contact No. | Data |  |  |  | ✓ |  | ✓ |  |
| 3 | `allocated_percentage` | Contribution (%) | Float |  |  |  | ✓ |  |  |  |
| 4 | `allocated_amount` | Contribution to Net Total | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 5 | `commission_rate` | Commission Rate | Percent |  |  |  | ✓ |  |  |  |
| 6 | `incentives` | Incentives | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |

### Supplier Number At Customer

*child table — module Selling, service `selling`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `supplier_number` | Supplier Number | Data |  |  |  | ✓ |  |  |  |
