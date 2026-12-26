# W8: Assets — Functional Requirements

> ERPNext-MERN · 26 DocTypes (14 standalone, 12 child) · 14 requirements

## Overview

Fixed assets: asset categories with depreciation rules, asset register, depreciation schedules, movements, repairs, value adjustments, shift factors, maintenance teams/logs, capitalization and locations.

## Requirements

### AA-01: Asset [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-01 |
| Requirement Name | Asset |
| Module | Assets / DocType Asset |
| Priority | P0 |
| Actor | Accounts User, Quality Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset\asset.py` — 69 class members, 16 module functions; lifecycle hooks pending port: before_save, on_update, on_submit, on_cancel, after_insert, on_trash; whitelisted: get_item_details, get_asset_value_after_depreciation, has_active_capitalization, get_values_from_purchase_doc |
| Description | The system shall maintain Asset records in the Assets module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `asset_name` (Asset Name), `item_code` (Item Code), `company` (Company), `location` (Location), `purchase_date` (Purchase Date). References: `item_code` → Item; `asset_category` → Asset Category; `asset_owner_company` → Company; `supplier` → Supplier; `customer` → Customer; `company` → Company; `location` → Location; `custodian` → Employee; `cost_center` → Cost Center; `department` → Department; `journal_entry_for_scrap` → Journal Entry; `purchase_receipt` → Purchase Receipt; `purchase_invoice` → Purchase Invoice; `default_finance_book` → Finance Book; `amended_from` → Asset; `split_from` → Asset. Child tables: `finance_books` (Asset Finance Book). Flags: `calculate_depreciation`, `maintenance_required`, `booked_fixed_asset`, `is_fully_depreciated`. The system shall reject the record with `Item Code is required` when the rule fails. The system shall reject the record with `Asset Owner is required` when the rule fails. The system shall reject the record with `Asset Owner Company is required` when the rule fails. Reads/writes other doctypes: `Company`, `Asset Category`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 77 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset, WHEN required fields (asset_name, item_code, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is required"<br>- GIVEN a Asset violating the rule, WHEN it is saved, THEN the system blocks with "Asset Owner is required"<br>- GIVEN a Asset violating the rule, WHEN it is saved, THEN the system blocks with "Asset Owner Company is required"<br>- GIVEN a submitted Asset, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset` in service `assets`; controller `services/assets/controllers/asset.js` |

### AA-02: Asset Activity [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-02 |
| Requirement Name | Asset Activity |
| Module | Assets / DocType Asset Activity |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_activity.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_activity\asset_activity.py` — 0 class members, 3 module functions |
| Description | The system shall maintain Asset Activity records in the Assets module. Required fields: `asset` (Asset), `subject` (Subject), `date` (Date), `user` (User). References: `asset` → Asset; `user` → User. The system shall reject the record with `Asset is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Activity, WHEN required fields (asset, subject, date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Activity violating the rule, WHEN it is saved, THEN the system blocks with "Asset is required" |
| System Impact | table `asset_activity` in service `assets`; controller `services/assets/controllers/asset_activity.js` |

### AA-03: Asset Capitalization [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-03 |
| Requirement Name | Asset Capitalization |
| Module | Assets / DocType Asset Capitalization |
| Priority | P0 |
| Actor | Manufacturing Manager, Quality Manager, Accounts User, Accounts Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_capitalization.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_capitalization\asset_capitalization.py` — 35 class members, 12 module functions; lifecycle hooks pending port: on_update, on_submit, on_cancel; whitelisted: get_target_item_details, get_target_asset_details, get_items_tagged_to_wip_composite_asset |
| Description | The system shall maintain Asset Capitalization records in the Assets module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `target_asset` (Target Asset), `company` (Company), `posting_date` (Posting Date), `posting_time` (Posting Time), `naming_series` (Series). References: `target_item_code` → Item; `target_asset` → Asset; `company` → Company; `amended_from` → Asset Capitalization; `finance_book` → Finance Book; `cost_center` → Cost Center; `project` → Project; `target_fixed_asset_account` → Account. Child tables: `stock_items` (Asset Capitalization Stock Item); `asset_items` (Asset Capitalization Asset Item); `service_items` (Asset Capitalization Service Item). Flags: `set_posting_time`. The system shall reject the record with `Target Item Code is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 39 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Capitalization, WHEN required fields (target_asset, company, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Capitalization violating the rule, WHEN it is saved, THEN the system blocks with "Target Item Code is required"<br>- GIVEN a submitted Asset Capitalization, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_capitalization` in service `assets`; controller `services/assets/controllers/asset_capitalization.js` |

### AA-04: Asset Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-04 |
| Requirement Name | Asset Category |
| Module | Assets / DocType Asset Category |
| Priority | P1 |
| Actor | Accounts User, Accounts Manager, Quality Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_category.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_category\asset_category.py` — 12 class members, 1 module functions |
| Description | The system shall maintain Asset Category records in the Assets module. Each record shall be named per rule `field:asset_category_name`. Required fields: `asset_category_name` (Asset Category Name), `accounts` (Accounts). Child tables: `finance_books` (Asset Finance Book); `accounts` (Asset Category Account). Flags: `enable_cwip_accounting`, `non_depreciable_category`. The system shall reject the record with `Asset Category Name is required` when the rule fails. The system shall reject the record with `Finance book row missing finance_book` when the rule fails. The system shall reject the record with `Total number of depreciations must be > 0` when the rule fails. The system shall reject the record with `Frequency of depreciation must be > 0` when the rule fails. The system shall reject the record with `Account rows need company_name` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 9 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Category, WHEN required fields (asset_category_name, accounts) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Category violating the rule, WHEN it is saved, THEN the system blocks with "Asset Category Name is required"<br>- GIVEN a Asset Category violating the rule, WHEN it is saved, THEN the system blocks with "Finance book row missing finance_book"<br>- GIVEN a Asset Category violating the rule, WHEN it is saved, THEN the system blocks with "Total number of depreciations must be > 0"<br>- GIVEN a Asset Category violating the rule, WHEN it is saved, THEN the system blocks with "Frequency of depreciation must be > 0"<br>- GIVEN a Asset Category violating the rule, WHEN it is saved, THEN the system blocks with "Account rows need company_name" |
| System Impact | table `asset_category` in service `assets`; controller `services/assets/controllers/asset_category.js` |

### AA-05: Asset Depreciation Schedule [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-05 |
| Requirement Name | Asset Depreciation Schedule |
| Module | Assets / DocType Asset Depreciation Schedule |
| Priority | P0 |
| Actor | Accounts User, Quality Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_depreciation_schedule.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_depreciation_schedule\asset_depreciation_schedule.py` — 13 class members, 16 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: get_asset_depreciation_schedule |
| Description | The system shall maintain Asset Depreciation Schedule records in the Assets module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `asset` (Asset). References: `asset` → Asset; `amended_from` → Asset Depreciation Schedule; `finance_book` → Finance Book; `company` → Company. Child tables: `depreciation_schedule` (Depreciation Schedule). Flags: `daily_prorata_based`, `shift_based`. The system shall reject the record with `Asset is required` when the rule fails. Reads/writes other doctypes: `Asset`, `Asset Category`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 25 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Depreciation Schedule, WHEN required fields (asset) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Depreciation Schedule violating the rule, WHEN it is saved, THEN the system blocks with "Asset is required"<br>- GIVEN a submitted Asset Depreciation Schedule, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_depreciation_schedule` in service `assets`; controller `services/assets/controllers/asset_depreciation_schedule.js` |

### AA-06: Asset Maintenance [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-06 |
| Requirement Name | Asset Maintenance |
| Module | Assets / DocType Asset Maintenance |
| Priority | P1 |
| Actor | Quality Manager, Manufacturing User |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_maintenance.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_maintenance\asset_maintenance.py` — 11 class members, 5 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: calculate_next_due_date, get_maintenance_log |
| Description | The system shall maintain Asset Maintenance records in the Assets module. Each record shall be named per rule `field:asset_name`. Required fields: `asset_name` (Asset Name), `company` (Company), `maintenance_team` (Maintenance Team), `asset_maintenance_tasks` (Maintenance Tasks). References: `asset_name` → Asset; `asset_category` → Asset Category; `company` → Company; `maintenance_team` → Asset Maintenance Team. Child tables: `asset_maintenance_tasks` (Asset Maintenance Task). The system shall reject the record with `Asset Name is required` when the rule fails. The system shall reject the record with `Task rows need maintenance_task` when the rule fails. The system shall reject the record with `Next due before start` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Maintenance, WHEN required fields (asset_name, company, maintenance_team) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Maintenance violating the rule, WHEN it is saved, THEN the system blocks with "Asset Name is required"<br>- GIVEN a Asset Maintenance violating the rule, WHEN it is saved, THEN the system blocks with "Task rows need maintenance_task"<br>- GIVEN a Asset Maintenance violating the rule, WHEN it is saved, THEN the system blocks with "Next due before start" |
| System Impact | table `asset_maintenance` in service `assets`; controller `services/assets/controllers/asset_maintenance.js` |

### AA-07: Asset Maintenance Log [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-07 |
| Requirement Name | Asset Maintenance Log |
| Module | Assets / DocType Asset Maintenance Log |
| Priority | P0 |
| Actor | Manufacturing User |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_maintenance_log.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_maintenance_log\asset_maintenance_log.py` — 8 class members, 2 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Asset Maintenance Log records in the Assets module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `maintenance_status` (Maintenance Status). References: `asset_maintenance` → Asset Maintenance; `task` → Asset Maintenance Task; `amended_from` → Asset Maintenance Log. Flags: `has_certificate`. The system shall reject the record with `Asset Maintenance is required` when the rule fails. The system shall reject the record with `Task is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 23 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Maintenance Log, WHEN required fields (naming_series, maintenance_status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Maintenance Log violating the rule, WHEN it is saved, THEN the system blocks with "Asset Maintenance is required"<br>- GIVEN a Asset Maintenance Log violating the rule, WHEN it is saved, THEN the system blocks with "Task is required"<br>- GIVEN a submitted Asset Maintenance Log, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_maintenance_log` in service `assets`; controller `services/assets/controllers/asset_maintenance_log.js` |

### AA-08: Asset Maintenance Team [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-08 |
| Requirement Name | Asset Maintenance Team |
| Module | Assets / DocType Asset Maintenance Team |
| Priority | P1 |
| Actor | Manufacturing User |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_maintenance_team.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_maintenance_team\asset_maintenance_team.py` — 7 class members, 0 module functions |
| Description | The system shall maintain Asset Maintenance Team records in the Assets module. Each record shall be named per rule `field:maintenance_team_name`. Required fields: `maintenance_team_name` (Maintenance Team Name), `company` (Company), `maintenance_team_members` (Maintenance Team Members). References: `maintenance_manager` → User; `company` → Company. Child tables: `maintenance_team_members` (Maintenance Team Member). The system shall reject the record with `Team name is required` when the rule fails. The system shall reject the record with `Team needs members` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Maintenance Team, WHEN required fields (maintenance_team_name, company, maintenance_team_members) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Maintenance Team violating the rule, WHEN it is saved, THEN the system blocks with "Team name is required"<br>- GIVEN a Asset Maintenance Team violating the rule, WHEN it is saved, THEN the system blocks with "Team needs members" |
| System Impact | table `asset_maintenance_team` in service `assets`; controller `services/assets/controllers/asset_maintenance_team.js` |

### AA-09: Asset Movement [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-09 |
| Requirement Name | Asset Movement |
| Module | Assets / DocType Asset Movement |
| Priority | P0 |
| Actor | System Manager, Accounts Manager, Stock Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_movement.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_movement\asset_movement.py` — 18 class members, 0 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Asset Movement records in the Assets module. Each record shall be named per rule `format:ACC-ASM-{YYYY}-{#####}`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `purpose` (Purpose), `transaction_date` (Transaction Date), `assets` (Assets). References: `company` → Company; `reference_doctype` → DocType; `amended_from` → Asset Movement. Child tables: `assets` (Asset Movement Item). The system shall reject the record with `Asset Movement requires assets` when the rule fails. The system shall reject the record with `Purpose is required` when the rule fails. The system shall reject the record with `Row missing asset` when the rule fails. The system shall reject the record with `Target location required for ${a.asset}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Movement, WHEN required fields (company, purpose, transaction_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Movement violating the rule, WHEN it is saved, THEN the system blocks with "Asset Movement requires assets"<br>- GIVEN a Asset Movement violating the rule, WHEN it is saved, THEN the system blocks with "Purpose is required"<br>- GIVEN a Asset Movement violating the rule, WHEN it is saved, THEN the system blocks with "Row missing asset"<br>- GIVEN a Asset Movement violating the rule, WHEN it is saved, THEN the system blocks with "Target location required for ${a.asset}"<br>- GIVEN a submitted Asset Movement, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_movement` in service `assets`; controller `services/assets/controllers/asset_movement.js` |

### AA-10: Asset Repair [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-10 |
| Requirement Name | Asset Repair |
| Module | Assets / DocType Asset Repair |
| Priority | P0 |
| Actor | Manufacturing Manager, Quality Manager, Manufacturing User, Accounts User |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_repair.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_repair\asset_repair.py` — 34 class members, 10 module functions; lifecycle hooks pending port: on_update, on_submit, on_cancel; whitelisted: get_downtime, get_unallocated_repair_cost |
| Description | The system shall maintain Asset Repair records in the Assets module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `failure_date` (Failure Date), `asset` (Asset). References: `amended_from` → Asset Repair; `asset` → Asset; `cost_center` → Cost Center; `project` → Project; `company` → Company. Child tables: `stock_items` (Asset Repair Consumed Item); `invoices` (Asset Repair Purchase Invoice). Flags: `capitalize_repair_cost`, `asset_value_updated`. The system shall reject the record with `Asset is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 38 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Repair, WHEN required fields (naming_series, failure_date, asset) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Repair violating the rule, WHEN it is saved, THEN the system blocks with "Asset is required"<br>- GIVEN a submitted Asset Repair, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_repair` in service `assets`; controller `services/assets/controllers/asset_repair.js` |

### AA-11: Asset Shift Allocation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-11 |
| Requirement Name | Asset Shift Allocation |
| Module | Assets / DocType Asset Shift Allocation |
| Priority | P0 |
| Actor | System Manager, Accounts User |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_shift_allocation.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_shift_allocation\asset_shift_allocation.py` — 20 class members, 2 module functions; lifecycle hooks pending port: after_insert, on_submit, on_cancel |
| Description | The system shall maintain Asset Shift Allocation records in the Assets module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `asset` (Asset), `naming_series` (Naming Series). References: `amended_from` → Asset Shift Allocation; `asset` → Asset; `finance_book` → Finance Book; `previous_depreciation_schedule` → Asset Depreciation Schedule. Child tables: `depreciation_schedule` (Depreciation Schedule). The system shall reject the record with `Asset is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Shift Allocation, WHEN required fields (asset, naming_series) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Shift Allocation violating the rule, WHEN it is saved, THEN the system blocks with "Asset is required"<br>- GIVEN a submitted Asset Shift Allocation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_shift_allocation` in service `assets`; controller `services/assets/controllers/asset_shift_allocation.js` |

### AA-12: Asset Shift Factor [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-12 |
| Requirement Name | Asset Shift Factor |
| Module | Assets / DocType Asset Shift Factor |
| Priority | P1 |
| Actor | System Manager, Accounts User |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_shift_factor.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_shift_factor\asset_shift_factor.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Asset Shift Factor records in the Assets module. Each record shall be named per rule `field:shift_name`. Required fields: `shift_name` (Shift Name), `shift_factor` (Shift Factor). Flags: `default`. The system shall reject the record with `Shift name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Shift Factor, WHEN required fields (shift_name, shift_factor) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Shift Factor violating the rule, WHEN it is saved, THEN the system blocks with "Shift name is required" |
| System Impact | table `asset_shift_factor` in service `assets`; controller `services/assets/controllers/asset_shift_factor.js` |

### AA-13: Asset Value Adjustment [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-13 |
| Requirement Name | Asset Value Adjustment |
| Module | Assets / DocType Asset Value Adjustment |
| Priority | P0 |
| Actor | System Manager, Accounts User, Accounts Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/asset_value_adjustment.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\asset_value_adjustment\asset_value_adjustment.py` — 24 class members, 1 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: get_value_of_accounting_dimensions |
| Description | The system shall maintain Asset Value Adjustment records in the Assets module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `asset` (Asset), `date` (Date), `current_asset_value` (Current Asset Value), `new_asset_value` (New Asset Value), `difference_account` (Difference Account). References: `company` → Company; `asset` → Asset; `finance_book` → Finance Book; `journal_entry` → Journal Entry; `cost_center` → Cost Center; `amended_from` → Asset Value Adjustment; `difference_account` → Account. The system shall reject the record with `Asset is required` when the rule fails. The system shall reject the record with `New value cannot be negative` when the rule fails. Reads/writes other doctypes: `Asset`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 17 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Asset Value Adjustment, WHEN required fields (asset, date, current_asset_value) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Asset Value Adjustment violating the rule, WHEN it is saved, THEN the system blocks with "Asset is required"<br>- GIVEN a Asset Value Adjustment violating the rule, WHEN it is saved, THEN the system blocks with "New value cannot be negative"<br>- GIVEN a submitted Asset Value Adjustment, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `asset_value_adjustment` in service `assets`; controller `services/assets/controllers/asset_value_adjustment.js` |

### AA-14: Location [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | AA-14 |
| Requirement Name | Location |
| Module | Assets / DocType Location |
| Priority | P1 |
| Actor | System Manager, Stock User, Accounts User, Stock Manager |
| Source | ERPNext Assets module — doctype spec `assets/doctypes/location.json` + ported controller |
| Python Source | `erpnext\erpnext\assets\doctype\location\location.py` — 11 class members, 8 module functions; lifecycle hooks pending port: validate, on_update, on_trash, after_rename; whitelisted: get_children, add_node |
| Description | The system shall maintain Location records in the Assets module. Each record shall be named per rule `field:location_name`. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `location_name` (Location Name). References: `parent_location` → Location; `area_uom` → UOM. Flags: `is_container`, `is_group`. Data model: 17 spec fields — see Data Model §Assets. |
| Acceptance Criteria | - GIVEN a new Location, WHEN required fields (location_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `location` in service `assets`; controller `services/assets/controllers/location.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Asset Capitalization Asset Item** (`asset_capitalization_asset_item`) — child rows
- **Asset Capitalization Service Item** (`asset_capitalization_service_item`) — child rows
- **Asset Capitalization Stock Item** (`asset_capitalization_stock_item`) — child rows
- **Asset Category Account** (`asset_category_account`) — child rows
- **Asset Finance Book** (`asset_finance_book`) — child rows
- **Asset Maintenance Task** (`asset_maintenance_task`) — child rows
- **Asset Movement Item** (`asset_movement_item`) — child rows
- **Asset Repair Consumed Item** (`asset_repair_consumed_item`) — child rows
- **Asset Repair Purchase Invoice** (`asset_repair_purchase_invoice`) — child rows
- **Depreciation Schedule** (`depreciation_schedule`) — child rows
- **Linked Location** (`linked_location`) — child rows
- **Maintenance Team Member** (`maintenance_team_member`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (3):

- Asset Value Analytics
- Category-wise Asset Value
- Location-wise Asset Value

**Insights Workbook** (1):

- Assets

**Module Onboarding** (1):

- Track what your business owns

**Number Card** (3):

- Asset Value
- New Assets (This Year)
- Total Assets

**Report** (3):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Asset Activity | Report Builder | Asset Activity | meta | System Manager, Accounts User, Quality Manager | not ported |
| Asset Maintenance | Report Builder | Asset Maintenance | meta | Quality Manager, Manufacturing User | not ported |
| Fixed Asset Register | Script Report | Asset | .py script | Accounts User, Quality Manager | not ported |

**Sidebar** (1):

- Assets

**Workspace** (1):

- Assets
