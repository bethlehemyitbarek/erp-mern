# Module 8: Assets

**26 DocTypes** — 14 standalone, 12 child tables.

## Functional Requirements

Fixed assets: asset categories (depreciation rules + account maps), assets (purchase, CWIP, depreciation schedules, splits/movements/repairs), depreciation schedules + journal posting, asset value adjustments, maintenance (teams, tasks, logs), repairs with consumed stock, shift allocation/factors, capitalization, locations (tree), activity log.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Asset | submittable | `naming_series:` | assets | ✓ |
| Asset Activity | doc | `auto` | assets | ✓ |
| Asset Capitalization | submittable | `naming_series:` | assets | ✓ |
| Asset Capitalization Asset Item | child | `auto` | assets | — |
| Asset Capitalization Service Item | child | `auto` | assets | — |
| Asset Capitalization Stock Item | child | `auto` | assets | — |
| Asset Category | doc | `field:asset_category_name` | assets | ✓ |
| Asset Category Account | child | `auto` | assets | — |
| Asset Depreciation Schedule | submittable | `naming_series:` | assets | ✓ |
| Asset Finance Book | child | `auto` | assets | — |
| Asset Maintenance | doc | `field:asset_name` | assets | ✓ |
| Asset Maintenance Log | submittable | `naming_series:` | assets | ✓ |
| Asset Maintenance Task | child | `auto` | assets | — |
| Asset Maintenance Team | doc | `field:maintenance_team_name` | assets | ✓ |
| Asset Movement | submittable | `format:ACC-ASM-{YYYY}-{#####}` | assets | ✓ |
| Asset Movement Item | child | `auto` | assets | — |
| Asset Repair | submittable | `naming_series:` | assets | ✓ |
| Asset Repair Consumed Item | child | `auto` | assets | — |
| Asset Repair Purchase Invoice | child | `auto` | assets | — |
| Asset Shift Allocation | submittable | `naming_series:` | assets | ✓ |
| Asset Shift Factor | doc | `field:shift_name` | assets | ✓ |
| Asset Value Adjustment | submittable | `auto` | assets | ✓ |
| Depreciation Schedule | child | `auto` | assets | — |
| Linked Location | child | `auto` | assets | — |
| Location | doc | `field:location_name` | assets | ✓ |
| Maintenance Team Member | child | `hash` | assets | — |

---

### Asset

*standalone · submittable · tracked · naming:By "Naming Series" field — module Assets, service `assets`*
- **Naming:** `naming_series:`
- Something your business owns and uses over time, like a machine or a laptop.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| System Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | ACC-ASS-.YYYY.- |  |  |  |  |  |  |
| 2 | `asset_name` | Asset Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `item_code` | Item Code | Link | Item | ✓ |  |  |  |  |  |
| 4 | `asset_category` | Asset Category | Link | Asset Category |  |  | ✓ |  |  |  |
| 5 | `asset_owner` | Asset Owner | Select |  Company Supplier Customer |  | Company |  |  |  |  |
| 6 | `asset_owner_company` | Asset Owner Company | Link | Company |  |  |  |  |  |  |
| 7 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 8 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 9 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 10 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 12 | `location` | Location | Link | Location | ✓ |  | ✓ |  |  |  |
| 13 | `custodian` | Custodian | Link | Employee |  |  |  |  |  |  |
| 14 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 15 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 16 | `purchase_date` | Purchase Date | Date |  | ✓ |  |  |  |  |  |
| 17 | `disposal_date` | Disposal Date | Date |  |  |  |  |  |  |  |
| 18 | `journal_entry_for_scrap` | Journal Entry for Scrap | Link | Journal Entry |  |  |  |  |  |  |
| 19 | `available_for_use_date` | Available for Use Date | Date |  |  |  |  |  |  |  |
| 20 | `calculate_depreciation` | Calculate Depreciation | Check |  |  | 0 |  |  |  |  |
| 21 | `opening_accumulated_depreciation` | Opening Accumulated Depreciation | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 22 | `finance_books` | Finance Books | Table | Asset Finance Book |  |  |  |  |  |  |
| 23 | `section_break_33` | Depreciation Details | Section Break |  |  |  |  |  | ✓ |  |
| 24 | `depreciation_method` | Depreciation Method | Select |  Straight Line Double Declining Balance Written Down Value Manual |  |  |  |  |  |  |
| 25 | `value_after_depreciation` | Value After Depreciation | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 26 | `total_number_of_depreciations` | Total Number of Depreciations | Int |  |  |  |  |  |  |  |
| 27 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `frequency_of_depreciation` | Frequency of Depreciation (Months) | Int |  |  |  |  |  |  |  |
| 29 | `next_depreciation_date` | Next Depreciation Date | Date |  |  |  |  |  | ✓ |  |
| 30 | `policy_number` | Policy number | Data |  |  |  |  |  |  |  |
| 31 | `insurer` | Insurer | Data |  |  |  |  |  |  |  |
| 32 | `insured_value` | Insured value | Data |  |  |  |  |  |  |  |
| 33 | `column_break_48` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `insurance_start_date` | Insurance Start Date | Date |  |  |  |  |  |  |  |
| 35 | `insurance_end_date` | Insurance End Date | Date |  |  |  |  |  |  |  |
| 36 | `comprehensive_insurance` | Comprehensive Insurance | Data |  |  |  |  |  |  |  |
| 37 | `maintenance_required` | Maintenance Required | Check |  |  | 0 |  |  |  |  |
| 38 | `status` | Status | Select | Draft Submitted Cancelled Partially Depreciated Fully Depreciated Sold Scrapped In Maintenance Out of Order Issue Receipt Capitalized Work In Progress |  | Draft | ✓ |  |  |  |
| 39 | `booked_fixed_asset` | Booked Fixed Asset | Check |  |  | 0 |  |  | ✓ |  |
| 40 | `column_break_51` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `purchase_receipt` | Purchase Receipt | Link | Purchase Receipt |  |  |  |  |  |  |
| 42 | `purchase_invoice` | Purchase Invoice | Link | Purchase Invoice |  |  |  |  |  |  |
| 43 | `default_finance_book` | Default Finance Book | Link | Finance Book |  |  |  |  | ✓ |  |
| 44 | `amended_from` | Amended From | Link | Asset |  |  |  |  |  |  |
| 45 | `purchase_details_section` | Purchase Details | Section Break |  |  |  |  |  |  |  |
| 46 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `section_break_36` |  | Section Break |  |  |  |  |  |  |  |
| 49 | `split_from` | Split From | Link | Asset |  |  |  |  |  |  |
| 50 | `asset_quantity` | Asset Quantity | Int |  |  | 1 |  |  |  |  |
| 51 | `depr_entry_posting_status` | Depreciation Entry Posting Status | Select |  Successful Failed |  |  |  |  | ✓ |  |
| 52 | `depreciation_schedule_sb` | Depreciation Schedule | Section Break |  |  |  |  |  |  |  |
| 53 | `depreciation_schedule_view` | Depreciation Schedule View | HTML |  |  |  |  |  | ✓ |  |
| 54 | `is_fully_depreciated` | Is Fully Depreciated | Check |  |  | 0 |  |  |  |  |
| 55 | `total_asset_cost` | Total Asset Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 56 | `additional_asset_cost` | Additional Asset Cost | Currency | Company:company:default_currency |  | 0 |  |  |  |  |
| 57 | `value_adjustment_amount` | Value Adjustment Amount | Currency | Company:company:default_currency |  |  |  |  |  | Net change from Asset Value Adjustments |
| 58 | `purchase_amount` | Purchase Amount | Currency |  |  |  |  |  | ✓ |  |
| 59 | `opening_number_of_booked_depreciations` | Opening Number of Booked Depreciations | Int |  |  |  |  |  |  |  |
| 60 | `purchase_receipt_item` | Purchase Receipt Item | Data |  |  |  |  |  | ✓ |  |
| 61 | `purchase_invoice_item` | Purchase Invoice Item | Data |  |  |  |  |  | ✓ |  |
| 62 | `other_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 63 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 64 | `depreciation_tab` | Depreciation | Tab Break |  |  |  |  |  |  |  |
| 65 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 66 | `section_break_jtou` | Additional Info | Section Break |  |  |  |  |  |  |  |
| 67 | `net_purchase_amount` | Net Purchase Amount | Currency | currency |  |  |  |  |  |  |
| 68 | `asset_type` | Asset Type | Select |  Existing Asset Composite Asset Composite Component |  |  |  |  |  |  |
| 69 | `column_break_wqzi` |  | Column Break |  |  |  |  |  |  |  |
| 70 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `insurance_section` | Insurance | Section Break |  |  |  |  |  |  |  |
| 72 | `section_break_uiyd` |  | Section Break |  |  |  |  |  |  |  |
| 73 | `column_break_bbwr` |  | Column Break |  |  |  |  |  |  |  |
| 74 | `column_break_bfkm` |  | Column Break |  |  |  |  |  |  |  |
| 75 | `item_name` | Item Name | Read Only |  |  |  |  |  | ✓ |  |
| 76 | `asset_owner_section` | Ownership | Section Break |  |  |  |  |  |  |  |
| 77 | `column_break_yeds` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset.js`): hooks [validate, onSubmit, onCancel]

### Asset Activity

*standalone — module Assets, service `assets`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| Quality Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset` | Asset | Link | Asset | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_vkdy` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `section_break_romx` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `subject` | Subject | Text Editor |  | ✓ |  | ✓ |  |  |  |
| 5 | `date` | Date | Datetime |  | ✓ | now | ✓ |  |  |  |
| 6 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 7 | `column_break_kkxv` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_activity.js`): hooks [validate]

### Asset Capitalization

*standalone · submittable · tracked · naming:By "Naming Series" field — module Assets, service `assets`*
- **Naming:** `naming_series:`
- Turns stock items or services into an asset, or one asset into another.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  | ✓ |  |
| 2 | `target_item_code` | Target Item Code | Link | Item |  |  |  |  | ✓ |  |
| 3 | `target_asset` | Target Asset | Link | Asset | ✓ |  |  |  |  |  |
| 4 | `target_asset_name` | Asset Name | Data |  |  |  |  |  |  |  |
| 5 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 8 | `posting_time` | Posting Time | Time |  | ✓ | Now |  |  |  |  |
| 9 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 10 | `naming_series` | Series | Select | ACC-ASC-.YYYY.- | ✓ |  |  |  |  |  |
| 11 | `amended_from` | Amended From | Link | Asset Capitalization |  |  |  |  |  |  |
| 12 | `section_break_16` | Consumed Stock Items | Section Break |  |  |  |  |  |  |  |
| 13 | `stock_items` | Stock Items | Table | Asset Capitalization Stock Item |  |  |  |  |  |  |
| 14 | `section_break_26` | Consumed Assets | Section Break |  |  |  |  |  |  |  |
| 15 | `asset_items` | Assets | Table | Asset Capitalization Asset Item |  |  |  |  |  |  |
| 16 | `stock_items_total` | Consumed Stock Total Value | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `asset_items_total` | Consumed Asset Total Value | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 19 | `service_expenses_section` | Service Expenses | Section Break |  |  |  |  |  |  |  |
| 20 | `service_items` | Services | Table | Asset Capitalization Service Item |  |  |  |  |  |  |
| 21 | `service_items_total` | Service Expense Total Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 22 | `totals_section` | Totals | Section Break |  |  |  |  |  |  |  |
| 23 | `total_value` | Total Value | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 24 | `column_break_36` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `target_incoming_rate` | Target Incoming Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 26 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 27 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 28 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 29 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `target_fixed_asset_account` | Target Fixed Asset Account | Link | Account |  |  |  |  |  |  |
| 31 | `section_break_urtz` |  | Section Break |  |  |  |  |  |  |  |
| 32 | `column_break_gqep` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `column_break_yvlx` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `section_break_arbh` |  | Section Break |  |  |  |  |  |  |  |
| 35 | `column_break_boeu` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `column_break_qecy` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `section_break_ptna` |  | Section Break |  |  |  |  |  |  |  |
| 38 | `column_break_szvh` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `column_break_katv` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_capitalization.js`): hooks [validate, onSubmit]

### Asset Category

*standalone · tracked — module Assets, service `assets`*
- **Naming:** `field:asset_category_name`
- Groups assets that share accounts and depreciation rules.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset_category_name` | Asset Category Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `finance_book_detail` | Finance Book Detail | Section Break |  |  |  |  |  |  |  |
| 4 | `finance_books` | Finance Books | Table | Asset Finance Book |  |  |  |  |  |  |
| 5 | `section_break_2` | Accounts | Section Break |  |  |  |  |  |  |  |
| 6 | `accounts` | Accounts | Table | Asset Category Account | ✓ |  |  |  |  |  |
| 7 | `depreciation_options` | Depreciation Options | Section Break |  |  |  |  |  |  |  |
| 8 | `enable_cwip_accounting` | Enable Capital Work in Progress Accounting | Check |  |  | 0 |  |  |  |  |
| 9 | `non_depreciable_category` | Non Depreciable Category | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_category.js`): hooks [validate]

### Asset Depreciation Schedule

*standalone · submittable · naming:By "Naming Series" field — module Assets, service `assets`*
- **Naming:** `naming_series:`
- When an asset depreciates, and by how much.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset` | Asset | Link | Asset | ✓ |  | ✓ |  |  |  |
| 2 | `naming_series` | Naming Series | Select | ACC-ADS-.YYYY.- |  |  |  |  |  |  |
| 3 | `amended_from` | Amended From | Link | Asset Depreciation Schedule |  |  |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `depreciation_details_section` | Depreciation Details | Section Break |  |  |  |  |  |  |  |
| 6 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 7 | `depreciation_method` | Depreciation Method | Select |  Straight Line Double Declining Balance Written Down Value Manual |  |  |  |  |  |  |
| 8 | `rate_of_depreciation` | Rate of Depreciation | Percent |  |  |  |  |  |  | In Percentage |
| 9 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `total_number_of_depreciations` | Total Number of Depreciations | Int |  |  |  |  |  |  |  |
| 11 | `depreciation_schedule_section` | Depreciation Schedule | Section Break |  |  |  |  |  |  |  |
| 12 | `depreciation_schedule` | Depreciation Schedule | Table | Depreciation Schedule |  |  |  |  |  |  |
| 13 | `details_section` | Details | Section Break |  |  |  |  |  |  |  |
| 14 | `notes` | Notes | Text Editor |  |  |  |  |  |  |  |
| 15 | `status` | Status | Select | Draft Active Cancelled |  |  |  |  | ✓ |  |
| 16 | `frequency_of_depreciation` | Frequency of Depreciation (Months) | Int |  |  |  |  |  |  |  |
| 17 | `expected_value_after_useful_life` | Expected Value After Useful Life | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `finance_book_id` | Finance Book Id | Int |  |  |  |  |  | ✓ |  |
| 19 | `opening_accumulated_depreciation` | Opening Accumulated Depreciation | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 20 | `opening_number_of_booked_depreciations` | Opening Number of Booked Depreciations | Int |  |  |  |  |  | ✓ |  |
| 21 | `daily_prorata_based` | Depreciate based on daily pro-rata | Check |  |  | 0 |  |  |  |  |
| 22 | `shift_based` | Depreciate based on shifts | Check |  |  | 0 |  |  |  |  |
| 23 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 24 | `value_after_depreciation` | Value After Depreciation | Currency |  |  |  |  |  |  |  |
| 25 | `net_purchase_amount` | Net Purchase Amount | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |

- **Ported logic** (`services/assets/controllers/asset_depreciation_schedule.js`): hooks [validate, onSubmit]

### Asset Maintenance

*standalone · tracked — module Assets, service `assets`*
- **Naming:** `field:asset_name`
- The upkeep tasks an asset needs, and who does them.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset_name` | Asset Name | Link | Asset | ✓ |  | ✓ | ✓ |  |  |
| 2 | `asset_category` | Asset Category | Link | Asset Category |  |  |  |  |  |  |
| 3 | `item_code` | Item Code | Read Only |  |  |  |  |  |  |  |
| 4 | `item_name` | Item Name | Read Only |  |  |  |  |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `maintenance_team` | Maintenance Team | Link | Asset Maintenance Team | ✓ |  | ✓ |  |  |  |
| 9 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `maintenance_manager` | Maintenance Manager | Data |  |  |  |  |  | ✓ |  |
| 11 | `maintenance_manager_name` | Maintenance Manager Name | Read Only |  |  |  |  |  |  |  |
| 12 | `section_break_8` | Tasks | Section Break |  |  |  |  |  |  |  |
| 13 | `asset_maintenance_tasks` | Maintenance Tasks | Table | Asset Maintenance Task | ✓ |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_maintenance.js`): hooks [validate]

### Asset Maintenance Log

*standalone · submittable · tracked · naming:By "Naming Series" field — module Assets, service `assets`*
- **Naming:** `naming_series:`
- A record of maintenance done on an asset.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset_maintenance` | Asset Maintenance | Link | Asset Maintenance |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | ACC-AML-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `asset_name` | Asset Name | Read Only |  |  |  |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `item_code` | Item Code | Read Only |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Read Only |  |  |  |  |  |  |  |
| 7 | `section_break_5` | Maintenance Details | Section Break |  |  |  |  |  |  |  |
| 8 | `task` | Task | Link | Asset Maintenance Task |  |  |  |  |  |  |
| 9 | `maintenance_type` | Maintenance Type | Read Only |  |  |  |  |  |  |  |
| 10 | `periodicity` | Periodicity | Data |  |  |  |  |  |  |  |
| 11 | `assign_to_name` | Assign To | Read Only |  |  |  |  |  |  |  |
| 12 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `due_date` | Due Date | Date |  |  |  | ✓ |  |  |  |
| 14 | `completion_date` | Completion Date | Date |  |  |  | ✓ |  |  |  |
| 15 | `maintenance_status` | Maintenance Status | Select | Planned Completed Cancelled Overdue | ✓ |  |  |  |  |  |
| 16 | `has_certificate` | Has Certificate  | Check |  |  | 0 |  |  |  |  |
| 17 | `certificate_attachement` | Certificate | Attach |  |  |  |  |  |  |  |
| 18 | `description` | Description | Read Only |  |  |  |  |  |  |  |
| 19 | `column_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `actions_performed` | Actions performed | Text Editor |  |  |  |  |  |  |  |
| 21 | `amended_from` | Amended From | Link | Asset Maintenance Log |  |  |  |  |  |  |
| 22 | `task_name` | Task Name | Data |  |  |  |  |  |  |  |
| 23 | `task_assignee_email` | Task Assignee Email | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_maintenance_log.js`): hooks [validate]

### Asset Maintenance Team

*standalone · tracked — module Assets, service `assets`*
- **Naming:** `field:maintenance_team_name`
- The people responsible for maintaining assets.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `maintenance_team_name` | Maintenance Team Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `maintenance_manager` | Maintenance Manager | Link | User |  |  |  |  |  |  |
| 3 | `maintenance_manager_name` | Maintenance Manager Name | Read Only |  |  |  |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 6 | `section_break_2` | Team | Section Break |  |  |  |  |  |  |  |
| 7 | `maintenance_team_members` | Maintenance Team Members | Table | Maintenance Team Member | ✓ |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_maintenance_team.js`): hooks [validate]

### Asset Movement

*standalone · submittable · naming:Expression — module Assets, service `assets`*
- **Naming:** `format:ACC-ASM-{YYYY}-{#####}`
- Moves an asset to another location or person.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `purpose` | Purpose | Select |  Issue Receipt Transfer Transfer and Issue | ✓ |  | ✓ |  |  |  |
| 3 | `transaction_date` | Transaction Date | Datetime |  | ✓ | Now | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `reference` | Reference | Section Break |  |  |  |  |  |  |  |
| 6 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 7 | `reference_name` | Reference Document Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 8 | `amended_from` | Amended From | Link | Asset Movement |  |  |  |  |  |  |
| 9 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `assets` | Assets | Table | Asset Movement Item | ✓ |  |  |  |  |  |
| 11 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_movement.js`): hooks [validate]

### Asset Repair

*standalone · submittable · tracked · naming:By "Naming Series" field — module Assets, service `assets`*
- **Naming:** `naming_series:`
- A repair made to an asset, and what it cost.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | ACC-ASR-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `failure_date` | Failure Date | Datetime |  | ✓ |  |  |  |  |  |
| 4 | `completion_date` | Completion Date | Datetime |  |  |  |  |  |  |  |
| 5 | `repair_status` | Repair Status | Select | Pending Completed Cancelled |  | Pending |  |  |  |  |
| 6 | `section_break_9` | Description | Section Break |  |  |  |  |  |  |  |
| 7 | `description` | Error Description | Long Text |  |  |  |  |  |  |  |
| 8 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `actions_performed` | Actions performed | Long Text |  |  |  |  |  |  |  |
| 10 | `downtime` | Downtime | Data |  |  |  | ✓ |  |  |  |
| 11 | `repair_cost` | Repair Cost | Currency |  |  | 0 |  |  |  |  |
| 12 | `amended_from` | Amended From | Link | Asset Repair |  |  |  |  |  |  |
| 13 | `asset` | Asset | Link | Asset | ✓ |  | ✓ |  |  |  |
| 14 | `asset_name` | Asset Name | Read Only |  |  |  |  |  |  |  |
| 15 | `capitalize_repair_cost` | Capitalize Repair Cost | Check |  |  | 0 |  |  |  |  |
| 16 | `accounting_details` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `stock_items` | Stock Items | Table | Asset Repair Consumed Item |  |  |  |  |  |  |
| 18 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 19 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 20 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `stock_consumption_details_section` | Consumed Stock Items | Section Break |  |  |  |  |  |  |  |
| 22 | `total_repair_cost` | Total Repair Cost | Currency |  |  |  |  |  |  |  |
| 23 | `increase_in_asset_life` | Increase In Asset Life(Months) | Int |  |  |  |  |  |  |  |
| 24 | `asset_value_updated` | Asset Value Updated | Check |  |  | 0 |  |  | ✓ |  |
| 25 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 26 | `invoices` | Repair Purchase Invoices | Table | Asset Repair Purchase Invoice |  |  |  |  |  |  |
| 27 | `section_break_muyc` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `column_break_hkem` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `capitalizations_section` | Totals | Section Break |  |  |  |  |  |  |  |
| 30 | `column_break_spre` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `column_break_ajbh` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `section_break_ltbb` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `column_break_ewor` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `column_break_ceuc` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `consumed_items_cost` | Consumed Items Cost | Currency |  |  |  |  |  |  |  |
| 36 | `column_break_xebe` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `accounting_dimensions_section` | Accounting Dimension | Section Break |  |  |  |  |  |  |  |
| 38 | `connection_tab` | Connection | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_repair.js`): hooks [validate]

### Asset Shift Allocation

*standalone · submittable · naming:By "Naming Series" field — module Assets, service `assets`*
- **Naming:** `naming_series:`
- Changes how many shifts an asset works, which changes its depreciation.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_esaa` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `amended_from` | Amended From | Link | Asset Shift Allocation |  |  |  |  |  |  |
| 3 | `asset` | Asset | Link | Asset | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_tdae` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 6 | `previous_depreciation_schedule` | Previous Depreciation Schedule | Link | Asset Depreciation Schedule |  |  |  |  |  | The depreciation schedule this allocation replaced, restored when the allocation is cancelled |
| 7 | `depreciation_schedule_section` | Depreciation Schedule | Section Break |  |  |  |  |  |  |  |
| 8 | `depreciation_schedule` | Depreciation Schedule | Table | Depreciation Schedule |  |  |  |  |  |  |
| 9 | `naming_series` | Naming Series | Select | ACC-ASA-.YYYY.- | ✓ |  |  |  |  |  |
| 10 | `column_break_jomc` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_shift_allocation.js`): hooks [validate]

### Asset Shift Factor

*standalone · naming:By fieldname — module Assets, service `assets`*
- **Naming:** `field:shift_name`
- How much faster an asset depreciates on a given shift.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `shift_name` | Shift Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `shift_factor` | Shift Factor | Float |  | ✓ |  | ✓ |  |  |  |
| 3 | `default` | Default | Check |  |  | 0 | ✓ |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_shift_factor.js`): hooks [validate]

### Asset Value Adjustment

*standalone · submittable · tracked — module Assets, service `assets`*
- Changes an asset's value outside its depreciation.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 2 | `asset` | Asset | Link | Asset | ✓ |  |  |  |  |  |
| 3 | `asset_category` | Asset Category | Read Only |  |  |  |  |  |  |  |
| 4 | `finance_book` | Finance Book | Link | Finance Book |  |  | ✓ |  |  |  |
| 5 | `journal_entry` | Journal Entry | Link | Journal Entry |  |  |  |  |  |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `date` | Date | Date |  | ✓ |  |  |  |  |  |
| 8 | `current_asset_value` | Current Asset Value | Currency |  | ✓ |  | ✓ |  |  |  |
| 9 | `new_asset_value` | New Asset Value | Currency |  | ✓ |  | ✓ |  |  |  |
| 10 | `difference_amount` | Difference Amount | Currency |  |  |  |  |  |  |  |
| 11 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 12 | `amended_from` | Amended From | Link | Asset Value Adjustment |  |  |  |  |  |  |
| 13 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 14 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `value_details_section` | Value Details | Section Break |  |  |  |  |  |  |  |
| 16 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `difference_account` | Difference Account | Link | Account | ✓ |  |  |  |  |  |

- **Ported logic** (`services/assets/controllers/asset_value_adjustment.js`): hooks [validate, onSubmit]

### Location

*standalone · tree · tracked · naming:By fieldname — module Assets, service `assets`*
- **Naming:** `field:location_name`
- A place where your assets are kept.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `location_name` | Location Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `parent_location` | Parent Location | Link | Location |  |  |  |  |  |  |
| 3 | `cb_details` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `is_container` | Is Container | Check |  |  | 0 |  |  |  | Check if it is a hydroponic unit |
| 5 | `is_group` | Is Group | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `sb_location_details` | Location Details | Section Break |  |  |  |  |  |  |  |
| 7 | `latitude` | Latitude | Float |  |  |  |  |  |  |  |
| 8 | `longitude` | Longitude | Float |  |  |  |  |  |  |  |
| 9 | `cb_latlong` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `area` | Area | Float |  |  |  |  |  |  |  |
| 11 | `area_uom` | Area UOM | Link | UOM |  |  |  |  |  |  |
| 12 | `sb_geolocation` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `location` | Location | Geolocation |  |  |  |  |  |  |  |
| 14 | `tree_details` | Tree Details | Section Break |  |  |  |  |  | ✓ |  |
| 15 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 16 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 17 | `old_parent` | Old Parent | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/assets/controllers/location.js`): hooks [—]

---

## Child Tables

### Asset Capitalization Asset Item

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset` | Asset | Link | Asset | ✓ |  | ✓ |  |  |  |
| 2 | `asset_name` | Asset Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 5 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 6 | `section_break_6` | Value | Section Break |  |  |  |  |  |  |  |
| 7 | `asset_value` | Asset Value | Currency | Company:company:default_currency |  | 0 | ✓ |  |  |  |
| 8 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `fixed_asset_account` | Fixed Asset Account | Link | Account |  |  |  |  |  |  |
| 10 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 11 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 12 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 14 | `finance_book` | Finance Book | Link | Finance Book |  |  |  |  |  |  |
| 15 | `current_asset_value` | Current Asset Value | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |

### Asset Capitalization Service Item

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `expense_account` | Expense Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 5 | `section_break_6` | Qty and Rate | Section Break |  |  |  |  |  |  |  |
| 6 | `qty` | Qty | Float |  |  | 1 | ✓ |  |  |  |
| 7 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 8 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `rate` | Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 10 | `amount` | Amount | Currency | Company:company:default_currency |  | 0 | ✓ |  |  |  |
| 11 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 12 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 13 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |

### Asset Capitalization Stock Item

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 2 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 3 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 4 | `section_break_6` | Purchase Details | Section Break |  |  |  |  |  |  |  |
| 5 | `stock_qty` | Quantity | Float |  |  |  | ✓ |  |  |  |
| 6 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 7 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 9 | `amount` | Amount | Currency | Company:company:default_currency |  | 0 | ✓ |  |  |  |
| 10 | `batch_and_serial_no_section` | Batch and Serial No | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 13 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 14 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 15 | `actual_qty` | Actual Qty in Warehouse | Float |  |  |  |  |  |  |  |
| 16 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 17 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 18 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 20 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 21 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 22 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 23 | `section_break_bfqc` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `column_break_mbuv` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `purchase_receipt_item` | Purchase Receipt Item | Data |  |  |  |  |  | ✓ |  |

### Asset Category Account

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company_name` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `fixed_asset_account` | Fixed Asset Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 3 | `accumulated_depreciation_account` | Accumulated Depreciation Account | Link | Account |  |  | ✓ |  |  |  |
| 4 | `depreciation_expense_account` | Depreciation Expense Account | Link | Account |  |  | ✓ |  |  |  |
| 5 | `capital_work_in_progress_account` | Capital Work In Progress Account | Link | Account |  |  | ✓ |  |  |  |

### Asset Finance Book

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `finance_book` | Finance Book | Link | Finance Book |  |  | ✓ |  |  |  |
| 2 | `depreciation_method` | Depreciation Method | Select |  Straight Line Double Declining Balance Written Down Value Manual | ✓ |  | ✓ |  |  |  |
| 3 | `total_number_of_depreciations` | Total Number of Depreciations | Int |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `frequency_of_depreciation` | Frequency of Depreciation (Months) | Int |  | ✓ |  | ✓ |  |  |  |
| 6 | `depreciation_start_date` | Depreciation Posting Date | Date |  |  |  | ✓ |  |  |  |
| 7 | `expected_value_after_useful_life` | Salvage Value | Currency | Company:company:default_currency |  | 0 |  |  |  | Expected Value After Useful Life |
| 8 | `value_after_depreciation` | Value After Depreciation | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 9 | `value_adjustment_amount` | Value Adjustment Amount | Currency | Company:company:default_currency |  |  |  |  |  | Net change from Asset Value Adjustments |
| 10 | `rate_of_depreciation` | Rate of Depreciation (%) | Percent |  |  |  |  |  |  |  |
| 11 | `is_rate_of_depreciation_entered` | Is Rate of Depreciation Entered | Check |  |  | 0 |  |  | ✓ |  |
| 12 | `salvage_value_percentage` | Salvage Value Percentage | Percent |  |  |  |  |  |  |  |
| 13 | `daily_prorata_based` | Depreciate based on daily pro-rata | Check |  |  | 0 |  |  |  |  |
| 14 | `shift_based` | Depreciate based on shifts | Check |  |  | 0 |  |  |  |  |
| 15 | `total_number_of_booked_depreciations` | Total Number of Booked Depreciations  | Int |  |  | 0 |  |  |  |  |
| 16 | `section_break_jkdf` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_sigk` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `increase_in_asset_life` | Increase In Asset Life (Months) | Int |  |  |  |  |  |  | via Asset Repair |

### Asset Maintenance Task

*child table — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `maintenance_task` | Maintenance Task | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `maintenance_type` | Maintenance Type | Select | Preventive Maintenance Calibration |  |  |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `maintenance_status` | Maintenance Status | Select | Planned Overdue Cancelled | ✓ |  | ✓ |  |  |  |
| 5 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `start_date` | Start Date | Date |  | ✓ | Today |  |  |  |  |
| 7 | `periodicity` | Periodicity | Select |  Daily Weekly Monthly Quarterly Half-yearly Yearly 2 Yearly 3 Yearly | ✓ |  | ✓ |  |  |  |
| 8 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 10 | `certificate_required` | Certificate Required | Check |  |  | 0 |  |  |  |  |
| 11 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `assign_to` | Assign To | Link | User |  |  | ✓ |  |  |  |
| 13 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `assign_to_name` | Assign to Name | Read Only |  |  |  |  |  |  |  |
| 15 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `next_due_date` | Next Due Date | Date |  |  |  | ✓ |  |  |  |
| 17 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `last_completion_date` | Last Completion Date | Date |  |  |  | ✓ |  |  |  |
| 19 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `description` | Description | Text Editor |  |  |  |  |  |  |  |

### Asset Movement Item

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `asset` | Asset | Link | Asset | ✓ |  | ✓ |  |  |  |
| 2 | `asset_name` | Asset Name | Data |  |  |  |  |  |  |  |
| 3 | `source_location` | Source Location | Link | Location |  |  | ✓ |  |  |  |
| 4 | `target_location` | Target Location | Link | Location |  |  | ✓ |  |  |  |
| 5 | `from_employee` | From Employee | Link | Employee |  |  | ✓ |  |  |  |
| 6 | `to_employee` | To Employee | Link | Employee |  |  | ✓ |  |  |  |
| 7 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `company` | Company | Link | Company |  |  |  |  | ✓ |  |

### Asset Repair Consumed Item

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `valuation_rate` | Valuation Rate | Currency |  |  |  | ✓ |  |  |  |
| 2 | `consumed_quantity` | Consumed Quantity | Data |  |  |  | ✓ |  |  |  |
| 3 | `total_value` | Total Value | Currency |  |  |  | ✓ |  |  |  |
| 4 | `serial_no` | Serial No | Small Text |  |  |  |  |  | ✓ |  |
| 5 | `item_code` | Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 6 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 7 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 8 | `pick_serial_and_batch` | Pick Serial / Batch | Button |  |  |  |  |  |  |  |
| 9 | `column_break_xzfr` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 11 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |

### Asset Repair Purchase Invoice

*child table — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `purchase_invoice` | Purchase Invoice | Link | Purchase Invoice |  |  | ✓ |  |  |  |
| 2 | `expense_account` | Expense Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 3 | `repair_cost` | Repair Cost | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |

### Depreciation Schedule

*child table — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `schedule_date` | Schedule Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `depreciation_amount` | Depreciation Amount | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `accumulated_depreciation_amount` | Accumulated Depreciation Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 5 | `journal_entry` | Journal Entry | Link | Journal Entry |  |  | ✓ |  |  |  |
| 6 | `make_depreciation_entry` | Make Depreciation Entry | Button |  |  |  |  |  |  |  |
| 7 | `shift` | Shift | Link | Asset Shift Factor |  |  |  |  |  |  |

### Linked Location

*child table · tracked — module Assets, service `assets`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `location` | Location | Link | Location | ✓ |  | ✓ |  |  |  |

### Maintenance Team Member

*child table — module Assets, service `assets`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `team_member` | Team Member | Link | User | ✓ |  | ✓ |  |  |  |
| 2 | `full_name` | Full Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `maintenance_role` | Maintenance Role | Link | Role | ✓ |  | ✓ |  |  |  |
