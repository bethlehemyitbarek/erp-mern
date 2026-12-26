# W7: Manufacturing — Functional Requirements

> ERPNext-MERN · 53 DocTypes (19 standalone, 34 child) · 19 requirements

## Overview

Production: BOMs with exploded items, operations and cost rollups; work orders with material transfer, job cards and required items; production plans; routings, operations, workstations, plant floors; downtime, BOM tooling and manufacturing settings.

## Requirements

### MF-01: Blanket Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-01 |
| Requirement Name | Blanket Order |
| Module | Manufacturing / DocType Blanket Order |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/blanket_order.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\blanket_order\blanket_order.py` — 29 class members, 7 module functions; lifecycle hooks pending port: before_validate, before_update_after_submit, on_submit, on_cancel; whitelisted: apply_price_list, update_status, make_order |
| Description | The system shall maintain Blanket Order records in the Manufacturing module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `blanket_order_type` (Order Type), `from_date` (From Date), `to_date` (To Date), `company` (Company), `currency` (Currency), `conversion_rate` (Exchange Rate), `items` (Item). References: `customer` → Customer; `supplier` → Supplier; `company` → Company; `currency` → Currency; `selling_price_list` → Price List; `buying_price_list` → Price List; `price_list_currency` → Currency; `amended_from` → Blanket Order; `tc_name` → Terms and Conditions. Child tables: `items` (Blanket Order Item). The system shall reject the record with `Blanket Order Type is required` when the rule fails. The system shall reject the record with `From/To Date required` when the rule fails. The system shall reject the record with `To Date cannot be before From Date` when the rule fails. The system shall reject the record with `Blanket Order requires items` when the rule fails. The system shall reject the record with `Row missing item_code` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Blanket Order, WHEN required fields (naming_series, blanket_order_type, from_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Blanket Order violating the rule, WHEN it is saved, THEN the system blocks with "Blanket Order Type is required"<br>- GIVEN a Blanket Order violating the rule, WHEN it is saved, THEN the system blocks with "From/To Date required"<br>- GIVEN a Blanket Order violating the rule, WHEN it is saved, THEN the system blocks with "To Date cannot be before From Date"<br>- GIVEN a Blanket Order violating the rule, WHEN it is saved, THEN the system blocks with "Blanket Order requires items"<br>- GIVEN a Blanket Order violating the rule, WHEN it is saved, THEN the system blocks with "Row missing item_code"<br>- GIVEN a submitted Blanket Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `blanket_order` in service `manufacturing`; controller `services/manufacturing/controllers/blanket_order.js` |

### MF-02: BOM [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-02 |
| Requirement Name | BOM |
| Module | Manufacturing / DocType BOM |
| Priority | P0 |
| Actor | Manufacturing Manager, Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/bom.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\bom\bom.py` — 110 class members, 30 module functions; lifecycle hooks pending port: autoname, onload, before_validate, on_update, on_submit, on_cancel, on_update_after_submit; whitelisted: get_secondary_item_valuation_rate, get_bom_items |
| Description | The system shall maintain BOM records in the Manufacturing module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `item` (Item to manufacture), `quantity` (Quantity (Output Qty)), `company` (Company), `conversion_rate` (Conversion rate), `currency` (Currency), `items`. References: `item` → Item; `uom` → UOM; `quality_inspection_template` → Quality Inspection Template; `company` → Company; `currency` → Currency; `buying_price_list` → Price List; `routing` → Routing; `project` → Project; `amended_from` → BOM; `price_list_currency` → Currency; `bom_creator` → BOM Creator; `default_source_warehouse` → Warehouse; `default_target_warehouse` → Warehouse. Child tables: `operations` (BOM Operation); `items` (BOM Item); `exploded_items` (BOM Explosion Item); `secondary_items` (BOM Secondary Item). Flags: `set_qty_based_on_percentage`, `is_active`, `is_default`, `with_operations`, `inspection_required`, `allow_alternative_item`, `show_in_website`, `show_items`, `show_operations`, `has_variants`, `fg_based_operating_cost`, `track_semi_finished_goods`, `skip_semi_finished_goods`, `is_phantom_bom`. The system shall reject the record with `BOM requires an item` when the rule fails. The system shall reject the record with `BOM requires raw material rows` when the rule fails. Reads/writes other doctypes: `Company`, `BOM`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 96 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new BOM, WHEN required fields (item, quantity, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a BOM violating the rule, WHEN it is saved, THEN the system blocks with "BOM requires an item"<br>- GIVEN a BOM violating the rule, WHEN it is saved, THEN the system blocks with "BOM requires raw material rows"<br>- GIVEN a submitted BOM, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `bom` in service `manufacturing`; controller `services/manufacturing/controllers/bom.js` |

### MF-03: BOM Creator [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-03 |
| Requirement Name | BOM Creator |
| Module | Manufacturing / DocType BOM Creator |
| Priority | P0 |
| Actor | Manufacturing Manager, Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/bom_creator.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\bom_creator\bom_creator.py` — 44 class members, 14 module functions; lifecycle hooks pending port: on_update, on_submit, before_update_after_submit, on_update_after_submit, on_cancel; whitelisted: get_bom_tree |
| Description | The system shall maintain BOM Creator records in the Manufacturing module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `item_code` (Finished Good), `company` (Company), `manufacturing_type` (Type of Manufacturing), `qty` (Finished Good Quantity), `rm_cost_as_per` (Rate Of Materials Based On), `currency` (Currency), `naming_series` (Series). References: `item_code` → Item; `company` → Company; `buying_price_list` → Price List; `price_list_currency` → Currency; `default_warehouse` → Warehouse; `currency` → Currency; `item_group` → Item Group; `project` → Project; `previous_revision` → BOM Creator; `uom` → UOM; `amended_from` → BOM Creator; `raw_material_warehouse` → Warehouse. Child tables: `items` (BOM Creator Item); `operations` (BOM Creator Operation); `materials` (BOM Creator Material); `secondary_items` (BOM Creator Secondary Item). Flags: `with_operations`, `skip_semi_finished_goods`, `set_rate_based_on_warehouse`, `is_phantom`. The system shall reject the record with `Item Code is required` when the rule fails. The system shall reject the record with `BOM Creator rows need item_code` when the rule fails. The system shall reject the record with `Qty must be > 0 for ${it.item_code}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 51 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new BOM Creator, WHEN required fields (item_code, company, manufacturing_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a BOM Creator violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is required"<br>- GIVEN a BOM Creator violating the rule, WHEN it is saved, THEN the system blocks with "BOM Creator rows need item_code"<br>- GIVEN a BOM Creator violating the rule, WHEN it is saved, THEN the system blocks with "Qty must be > 0 for ${it.item_code}"<br>- GIVEN a submitted BOM Creator, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `bom_creator` in service `manufacturing`; controller `services/manufacturing/controllers/bom_creator.js` |

### MF-04: BOM Update Log [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-04 |
| Requirement Name | BOM Update Log |
| Module | Manufacturing / DocType BOM Update Log |
| Priority | P0 |
| Actor | System Manager, Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/bom_update_log.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\bom_update_log\bom_update_log.py` — 9 class members, 5 module functions; lifecycle hooks pending port: on_submit |
| Description | The system shall maintain BOM Update Log records in the Manufacturing module. Each record shall be named per rule `BOM-UPDT-LOG-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `current_bom` → BOM; `new_bom` → BOM; `amended_from` → BOM Update Log; `error_log` → Error Log. Child tables: `bom_batches` (BOM Update Batch). Business logic hooks executed on the document pipeline: validate, onUpdate. Data model: 11 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a submitted BOM Update Log, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `bom_update_log` in service `manufacturing`; controller `services/manufacturing/controllers/bom_update_log.js` |

### MF-05: BOM Update Tool [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-05 |
| Requirement Name | BOM Update Tool |
| Module | Manufacturing / DocType BOM Update Tool |
| Priority | P2 |
| Actor | Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/bom_update_tool.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\bom_update_tool\bom_update_tool.py` — 0 class members, 5 module functions; whitelisted: enqueue_replace_bom, enqueue_update_cost |
| Description | The system shall maintain BOM Update Tool records in the Manufacturing module. Required fields: `current_bom` (Current BOM), `new_bom` (New BOM). References: `current_bom` → BOM; `new_bom` → BOM. The system shall reject the record with `Current + New BOM are required` when the rule fails. The system shall reject the record with `BOMs must differ` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new BOM Update Tool, WHEN required fields (current_bom, new_bom) are missing, THEN the system blocks save with a validation error<br>- GIVEN a BOM Update Tool violating the rule, WHEN it is saved, THEN the system blocks with "Current + New BOM are required"<br>- GIVEN a BOM Update Tool violating the rule, WHEN it is saved, THEN the system blocks with "BOMs must differ" |
| System Impact | table `bom_update_tool` in service `manufacturing`; controller `services/manufacturing/controllers/bom_update_tool.js` |

### MF-06: Downtime Entry [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-06 |
| Requirement Name | Downtime Entry |
| Module | Manufacturing / DocType Downtime Entry |
| Priority | P1 |
| Actor | System Manager, Manufacturing User, Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/downtime_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\downtime_entry\downtime_entry.py` — 2 class members, 0 module functions |
| Description | The system shall maintain Downtime Entry records in the Manufacturing module. Each record shall be named per rule `naming_series:`. Required fields: `workstation` (Workstation / Machine), `from_time` (From Time), `to_time` (To Time), `operator` (Operator), `stop_reason` (Stop Reason), `naming_series` (Naming Series). References: `workstation` → Workstation; `operator` → Employee. The system shall reject the record with `From/To Time are required` when the rule fails. The system shall reject the record with `To Time cannot be before From Time` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Downtime Entry, WHEN required fields (workstation, from_time, to_time) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Downtime Entry violating the rule, WHEN it is saved, THEN the system blocks with "From/To Time are required"<br>- GIVEN a Downtime Entry violating the rule, WHEN it is saved, THEN the system blocks with "To Time cannot be before From Time" |
| System Impact | table `downtime_entry` in service `manufacturing`; controller `services/manufacturing/controllers/downtime_entry.js` |

### MF-07: Job Card [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-07 |
| Requirement Name | Job Card |
| Module | Manufacturing / DocType Job Card |
| Priority | P0 |
| Actor | System Manager, Manufacturing User, Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/job_card.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\job_card\job_card.py` — 169 class members, 15 module functions; lifecycle hooks pending port: onload, on_trash, before_validate, on_update, before_save, on_submit, on_cancel; whitelisted: make_time_log, get_operation_details, get_operations, get_job_details |
| Description | The system shall maintain Job Card records in the Manufacturing module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `work_order` (Work Order), `workstation` (Workstation), `operation` (Operation), `company` (Company), `naming_series` (Naming Series). References: `work_order` → Work Order; `bom_no` → BOM; `workstation` → Workstation; `operation` → Operation; `company` → Company; `stock_uom` → UOM; `wip_warehouse` → Warehouse; `project` → Project; `amended_from` → Job Card; `production_item` → Item; `quality_inspection` → Quality Inspection; `for_job_card` → Job Card; `for_operation` → Operation; `batch_no` → Batch; `quality_inspection_template` → Quality Inspection Template; `workstation_type` → Workstation Type; `serial_and_batch_bundle` → Serial and Batch Bundle; `finished_good` → Item; `target_warehouse` → Warehouse; `source_warehouse` → Warehouse; `semi_fg_bom` → BOM. Child tables: `time_logs` (Job Card Time Log); `items` (Job Card Item); `sub_operations` (Job Card Operation); `scheduled_time_logs` (Job Card Scheduled Time); `secondary_items` (Job Card Secondary Item). Flags: `is_corrective_job_card`, `batch_split`, `is_subcontracted`, `skip_material_transfer`, `backflush_from_wip_warehouse`, `is_paused`, `track_semi_finished_goods`, `skip_semi_finished_goods`. The system shall reject the record with `Work Order is required` when the rule fails. The system shall reject the record with `Operation is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 94 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Job Card, WHEN required fields (work_order, workstation, operation) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Job Card violating the rule, WHEN it is saved, THEN the system blocks with "Work Order is required"<br>- GIVEN a Job Card violating the rule, WHEN it is saved, THEN the system blocks with "Operation is required"<br>- GIVEN a submitted Job Card, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `job_card` in service `manufacturing`; controller `services/manufacturing/controllers/job_card.js` |

### MF-08: Manufacturing Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-08 |
| Requirement Name | Manufacturing Settings |
| Module | Manufacturing / DocType Manufacturing Settings |
| Priority | P2 |
| Actor | Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/manufacturing_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\manufacturing_settings\manufacturing_settings.py` — 6 class members, 3 module functions; lifecycle hooks pending port: on_update, before_save; whitelisted: is_material_consumption_enabled |
| Description | The system shall maintain Manufacturing Settings records in the Manufacturing module. Flags: `allow_overtime`, `allow_production_on_holidays`, `material_consumption`, `update_bom_costs_automatically`, `disable_capacity_planning`, `make_serial_no_batch_from_work_order`, `add_corrective_operation_cost_in_finished_good_valuation`, `job_card_excess_transfer`, `get_rm_cost_from_consumption_entry`, `validate_components_quantities_per_bom`, `enforce_time_logs`, `allow_editing_of_items_and_quantities_in_work_order`, `allow_alternative_finished_goods`, `set_op_cost_and_secondary_items_from_sub_assemblies`, `enable_operations_and_job_cards`. The system shall reject the record with `Overproduction allowance must be 0-100` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 38 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a Manufacturing Settings violating the rule, WHEN it is saved, THEN the system blocks with "Overproduction allowance must be 0-100" |
| System Impact | table `manufacturing_settings` in service `manufacturing`; controller `services/manufacturing/controllers/manufacturing_settings.js` |

### MF-09: Master Production Schedule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-09 |
| Requirement Name | Master Production Schedule |
| Module | Manufacturing / DocType Master Production Schedule |
| Priority | P1 |
| Actor | System Manager, Manufacturing User, Manufacturing Manager, Stock User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/master_production_schedule.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\master_production_schedule\master_production_schedule.py` — 29 class members, 3 module functions; lifecycle hooks pending port: on_update; whitelisted: get_mps_details |
| Description | The system shall maintain Master Production Schedule records in the Manufacturing module. Each record shall be named per rule `naming_series:`. Required fields: `company` (Company), `posting_date` (Posting Date), `naming_series` (Naming Series), `from_date` (From Date). References: `company` → Company; `parent_warehouse` → Warehouse; `amended_from` → Master Production Schedule; `sales_forecast` → Sales Forecast. Child tables: `items` (Master Production Schedule Item); `sales_orders` (Production Plan Sales Order); `material_requests` (Production Plan Material Request). The system shall reject the record with `MPS rows need item_code` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Master Production Schedule, WHEN required fields (company, posting_date, naming_series) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Master Production Schedule violating the rule, WHEN it is saved, THEN the system blocks with "MPS rows need item_code" |
| System Impact | table `master_production_schedule` in service `manufacturing`; controller `services/manufacturing/controllers/master_production_schedule.js` |

### MF-10: Operation [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-10 |
| Requirement Name | Operation |
| Module | Manufacturing / DocType Operation |
| Priority | P1 |
| Actor | Manufacturing User, Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/operation.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\operation\operation.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Operation records in the Manufacturing module. Each record shall be named per rule `Prompt`. References: `workstation` → Workstation; `quality_inspection_template` → Quality Inspection Template. Child tables: `sub_operations` (Sub Operation). Flags: `create_job_card_based_on_batch_size`, `is_corrective_operation`. The system shall reject the record with `Workstation is required` when the rule fails. The system shall reject the record with `Operation time cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 14 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a Operation violating the rule, WHEN it is saved, THEN the system blocks with "Workstation is required"<br>- GIVEN a Operation violating the rule, WHEN it is saved, THEN the system blocks with "Operation time cannot be negative" |
| System Impact | table `operation` in service `manufacturing`; controller `services/manufacturing/controllers/operation.js` |

### MF-11: Plant Floor [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-11 |
| Requirement Name | Plant Floor |
| Module | Manufacturing / DocType Plant Floor |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/plant_floor.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\plant_floor\plant_floor.py` — 4 class members, 2 module functions; lifecycle hooks pending port: validate; whitelisted: get_stock_summary |
| Description | The system shall maintain Plant Floor records in the Manufacturing module. Each record shall be named per rule `field:floor_name`. References: `warehouse` → Warehouse; `company` → Company. Business logic hooks executed on the document pipeline: autoname. Data model: 9 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a valid Plant Floor, WHEN saved, THEN it is persisted and readable via /api/resource/Plant Floor |
| System Impact | table `plant_floor` in service `manufacturing`; controller `services/manufacturing/controllers/plant_floor.js` |

### MF-12: Production Plan [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-12 |
| Requirement Name | Production Plan |
| Module | Manufacturing / DocType Production Plan |
| Priority | P0 |
| Actor | Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/production_plan.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\production_plan\production_plan.py` — 69 class members, 6 module functions; lifecycle hooks pending port: onload, on_update, on_submit, on_cancel, on_trash |
| Description | The system shall maintain Production Plan records in the Manufacturing module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Naming Series), `company` (Company), `posting_date` (Posting Date), `po_items` (Assembly Items). References: `company` → Company; `item_code` → Item; `customer` → Customer; `warehouse` → Warehouse; `project` → Project; `amended_from` → Production Plan; `for_warehouse` → Warehouse; `raw_material_group_warehouse` → Warehouse; `sub_assembly_warehouse` → Warehouse. Child tables: `sales_orders` (Production Plan Sales Order); `material_requests` (Production Plan Material Request); `po_items` (Production Plan Item); `mr_items` (Material Request Plan Item); `prod_plan_references` (Production Plan Item Reference); `sub_assembly_items` (Production Plan Sub Assembly Item). Flags: `include_non_stock_items`, `include_subcontracted_items`, `ignore_existing_ordered_qty`, `include_safety_stock`, `combine_items`, `combine_sub_items`, `skip_available_sub_assembly_item`, `consider_minimum_order_qty`, `reserve_stock`, `consider_process_loss`. The system shall reject the record with `Company is required` when the rule fails. The system shall reject the record with `Planned qty cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 65 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Production Plan, WHEN required fields (naming_series, company, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Production Plan violating the rule, WHEN it is saved, THEN the system blocks with "Company is required"<br>- GIVEN a Production Plan violating the rule, WHEN it is saved, THEN the system blocks with "Planned qty cannot be negative"<br>- GIVEN a submitted Production Plan, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `production_plan` in service `manufacturing`; controller `services/manufacturing/controllers/production_plan.js` |

### MF-13: Production Plan Schedule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-13 |
| Requirement Name | Production Plan Schedule |
| Module | Manufacturing / DocType Production Plan Schedule |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/production_plan_schedule.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\production_plan_schedule\production_plan_schedule.py` — 3 class members, 5 module functions; lifecycle hooks pending port: before_insert |
| Description | The system shall maintain Production Plan Schedule records in the Manufacturing module. Required fields: `production_plan` (Production Plan), `from_time` (From Time), `to_time` (To Time). References: `production_plan` → Production Plan; `company` → Company; `item_code` → Item; `operation` → Operation; `workstation` → Workstation; `supplier` → Supplier. The system shall reject the record with `Schedule Date is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Production Plan Schedule, WHEN required fields (production_plan, from_time, to_time) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Production Plan Schedule violating the rule, WHEN it is saved, THEN the system blocks with "Schedule Date is required" |
| System Impact | table `production_plan_schedule` in service `manufacturing`; controller `services/manufacturing/controllers/production_plan_schedule.js` |

### MF-14: Routing [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-14 |
| Requirement Name | Routing |
| Module | Manufacturing / DocType Routing |
| Priority | P1 |
| Actor | Manufacturing Manager, Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/routing.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\routing\routing.py` — 6 class members, 1 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Routing records in the Manufacturing module. Each record shall be named per rule `field:routing_name`. Child tables: `operations` (BOM Operation). Flags: `disabled`. The system shall reject the record with `Routing requires at least one operation` when the rule fails. The system shall reject the record with `Operation row missing operation` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a Routing violating the rule, WHEN it is saved, THEN the system blocks with "Routing requires at least one operation"<br>- GIVEN a Routing violating the rule, WHEN it is saved, THEN the system blocks with "Operation row missing operation" |
| System Impact | table `routing` in service `manufacturing`; controller `services/manufacturing/controllers/routing.js` |

### MF-15: Sales Forecast [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-15 |
| Requirement Name | Sales Forecast |
| Module | Manufacturing / DocType Sales Forecast |
| Priority | P0 |
| Actor | System Manager, Sales User, Sales Manager, Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/sales_forecast.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\sales_forecast\sales_forecast.py` — 10 class members, 3 module functions; lifecycle hooks pending port: on_cancel; whitelisted: create_mps |
| Description | The system shall maintain Sales Forecast records in the Manufacturing module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Naming Series), `company` (Company), `selected_items` (Select Items), `parent_warehouse` (Parent Warehouse), `from_date` (From Date), `demand_number` (Number of Weeks / Months), `frequency` (Frequency). References: `company` → Company; `parent_warehouse` → Warehouse; `amended_from` → Sales Forecast. Child tables: `items` (Sales Forecast Item). The system shall reject the record with `Company is required` when the rule fails. The system shall reject the record with `Forecast rows need item_code` when the rule fails. The system shall reject the record with `Forecast qty cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 20 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Sales Forecast, WHEN required fields (naming_series, company, selected_items) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Sales Forecast violating the rule, WHEN it is saved, THEN the system blocks with "Company is required"<br>- GIVEN a Sales Forecast violating the rule, WHEN it is saved, THEN the system blocks with "Forecast rows need item_code"<br>- GIVEN a Sales Forecast violating the rule, WHEN it is saved, THEN the system blocks with "Forecast qty cannot be negative"<br>- GIVEN a submitted Sales Forecast, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `sales_forecast` in service `manufacturing`; controller `services/manufacturing/controllers/sales_forecast.js` |

### MF-16: Work Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-16 |
| Requirement Name | Work Order |
| Module | Manufacturing / DocType Work Order |
| Priority | P0 |
| Actor | Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/work_order.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\work_order\work_order.py` — 91 class members, 10 module functions; lifecycle hooks pending port: onload, before_save, on_submit, on_cancel; whitelisted: set_work_order_ops, get_disassembly_available_qty, get_default_warehouse, stop_unstop, close_work_order |
| Description | The system shall maintain Work Order records in the Manufacturing module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `status` (Status), `production_item` (Item To Manufacture), `bom_no` (BOM No), `company` (Company), `qty` (Qty To Manufacture), `planned_start_date` (Planned Start Date). References: `production_item` → Item; `bom_no` → BOM; `company` → Company; `sales_order` → Sales Order; `project` → Project; `wip_warehouse` → Warehouse; `fg_warehouse` → Warehouse; `scrap_warehouse` → Warehouse; `stock_uom` → UOM; `material_request` → Material Request; `production_plan` → Production Plan; `product_bundle_item` → Item; `amended_from` → Work Order; `source_warehouse` → Warehouse; `mps` → Master Production Schedule; `subcontracting_inward_order` → Subcontracting Inward Order. Child tables: `required_items` (Work Order Item); `operations` (Work Order Operation); `non_stock_items` (Work Order Additional Item); `secondary_items` (Work Order Additional Item). Flags: `allow_alternative_item`, `use_multi_level_bom`, `skip_transfer`, `from_wip_warehouse`, `has_serial_no`, `has_batch_no`, `track_semi_finished_goods`, `skip_semi_finished_goods`, `reserve_stock`. The system shall reject the record with `Work Order requires a BOM` when the rule fails. The system shall reject the record with `Work Order requires production item` when the rule fails. The system shall reject the record with `Work Order qty must be positive` when the rule fails. Reads/writes other doctypes: `BOM`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 91 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Work Order, WHEN required fields (naming_series, status, production_item) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Work Order violating the rule, WHEN it is saved, THEN the system blocks with "Work Order requires a BOM"<br>- GIVEN a Work Order violating the rule, WHEN it is saved, THEN the system blocks with "Work Order requires production item"<br>- GIVEN a Work Order violating the rule, WHEN it is saved, THEN the system blocks with "Work Order qty must be positive"<br>- GIVEN a submitted Work Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `work_order` in service `manufacturing`; controller `services/manufacturing/controllers/work_order.js` |

### MF-17: Workstation [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-17 |
| Requirement Name | Workstation |
| Module | Manufacturing / DocType Workstation |
| Priority | P1 |
| Actor | Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/workstation.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\workstation\workstation.py` — 17 class members, 10 module functions; lifecycle hooks pending port: before_insert, before_save, on_update; whitelisted: get_raw_materials, get_default_holiday_list, get_workstations, update_job_card, validate_job_card |
| Description | The system shall maintain Workstation records in the Manufacturing module. Each record shall be named per rule `field:workstation_name`. Required fields: `workstation_name` (Workstation Name), `production_capacity` (Job Capacity). References: `holiday_list` → Holiday List; `workstation_type` → Workstation Type; `plant_floor` → Plant Floor; `warehouse` → Warehouse. Child tables: `working_hours` (Workstation Working Hour); `workstation_costs` (Workstation Cost). Flags: `disabled`. The system shall reject the record with `Workstation Name is required` when the rule fails. The system shall reject the record with `Invalid working hours row ${h.idx || ''}` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 28 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Workstation, WHEN required fields (workstation_name, production_capacity) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Workstation violating the rule, WHEN it is saved, THEN the system blocks with "Workstation Name is required"<br>- GIVEN a Workstation violating the rule, WHEN it is saved, THEN the system blocks with "Invalid working hours row ${h.idx || ''}" |
| System Impact | table `workstation` in service `manufacturing`; controller `services/manufacturing/controllers/workstation.js` |

### MF-18: Workstation Operating Component [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-18 |
| Requirement Name | Workstation Operating Component |
| Module | Manufacturing / DocType Workstation Operating Component |
| Priority | P1 |
| Actor | System Manager, Manufacturing User, Manufacturing Manager |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/workstation_operating_component.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\workstation_operating_component\workstation_operating_component.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Workstation Operating Component records in the Manufacturing module. Each record shall be named per rule `field:component_name`. Required fields: `component_name` (Component Name). Child tables: `accounts` (Workstation Operating Component Account). The system shall reject the record with `Component is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Workstation Operating Component, WHEN required fields (component_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Workstation Operating Component violating the rule, WHEN it is saved, THEN the system blocks with "Component is required" |
| System Impact | table `workstation_operating_component` in service `manufacturing`; controller `services/manufacturing/controllers/workstation_operating_component.js` |

### MF-19: Workstation Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | MF-19 |
| Requirement Name | Workstation Type |
| Module | Manufacturing / DocType Workstation Type |
| Priority | P1 |
| Actor | Manufacturing User |
| Source | ERPNext Manufacturing module — doctype spec `manufacturing/doctypes/workstation_type.json` + ported controller |
| Python Source | `erpnext\erpnext\manufacturing\doctype\workstation_type\workstation_type.py` — 10 class members, 5 module functions; lifecycle hooks pending port: validate, before_save, on_update |
| Description | The system shall maintain Workstation Type records in the Manufacturing module. Each record shall be named per rule `field:workstation_type`. Required fields: `workstation_type` (Workstation Type). Child tables: `workstation_costs` (Workstation Cost); `shapes` (Workstation Type Shape). Business logic hooks executed on the document pipeline: autoname. Data model: 10 spec fields — see Data Model §Manufacturing. |
| Acceptance Criteria | - GIVEN a new Workstation Type, WHEN required fields (workstation_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `workstation_type` in service `manufacturing`; controller `services/manufacturing/controllers/workstation_type.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Blanket Order Item** (`blanket_order_item`) — child rows
- **BOM Creator Item** (`bom_creator_item`) — child rows
- **BOM Creator Material** (`bom_creator_material`) — child rows
- **BOM Creator Operation** (`bom_creator_operation`) — child rows
- **BOM Creator Secondary Item** (`bom_creator_secondary_item`) — child rows
- **BOM Explosion Item** (`bom_explosion_item`) — child rows
- **BOM Item** (`bom_item`) — child rows
- **BOM Operation** (`bom_operation`) — child rows
- **BOM Secondary Item** (`bom_secondary_item`) — child rows
- **BOM Update Batch** (`bom_update_batch`) — child rows
- **BOM Website Item** (`bom_website_item`) — child rows
- **BOM Website Operation** (`bom_website_operation`) — child rows
- **Job Card Item** (`job_card_item`) — child rows
- **Job Card Operation** (`job_card_operation`) — child rows
- **Job Card Scheduled Time** (`job_card_scheduled_time`) — child rows
- **Job Card Secondary Item** (`job_card_secondary_item`) — child rows
- **Job Card Time Log** (`job_card_time_log`) — child rows
- **Master Production Schedule Item** (`master_production_schedule_item`) — child rows
- **Material Request Plan Item** (`material_request_plan_item`) — child rows
- **Production Plan Item** (`production_plan_item`) — child rows
- **Production Plan Item Reference** (`production_plan_item_reference`) — child rows
- **Production Plan Material Request** (`production_plan_material_request`) — child rows
- **Production Plan Material Request Warehouse** (`production_plan_material_request_warehouse`) — child rows
- **Production Plan Sales Order** (`production_plan_sales_order`) — child rows
- **Production Plan Sub Assembly Item** (`production_plan_sub_assembly_item`) — child rows
- **Sales Forecast Item** (`sales_forecast_item`) — child rows
- **Sub Operation** (`sub_operation`) — child rows
- **Work Order Additional Item** (`work_order_additional_item`) — child rows
- **Work Order Item** (`work_order_item`) — child rows
- **Work Order Operation** (`work_order_operation`) — child rows
- **Workstation Cost** (`workstation_cost`) — child rows
- **Workstation Operating Component Account** (`workstation_operating_component_account`) — child rows
- **Workstation Type Shape** (`workstation_type_shape`) — child rows
- **Workstation Working Hour** (`workstation_working_hour`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (8):

- Completed Operation
- Job Card Analysis
- Last Month Downtime Analysis
- Pending Work Order
- Produced Quantity
- Quality Inspection Analysis
- Work Order Analysis
- Work Order Qty Analysis

**Module Onboarding** (1):

- Plan and run production

**Notification** (1):

- Material Request Receipt Notification (Email)

**Number Card** (7):

- Manufactured Items Value
- Monthly Completed Work Order
- Monthly Quality Inspection
- Monthly Total Work Order
- Ongoing Job Card
- Open Work Orders
- WIP Work Orders

**Page** (5):

- BOM Browser
- BOM Comparison Tool
- Plant Builder
- Production Plan Visualizer
- Visual Plant Floor

**Report** (21):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| BOM Explorer | Script Report | BOM | .py script | Manufacturing Manager, Manufacturing User | not ported |
| BOM Operations Time | Script Report | BOM | .py script | Manufacturing Manager, Manufacturing User | not ported |
| BOM Stock Analysis | Script Report | BOM | .py script | Manufacturing Manager, Manufacturing User | not ported |
| BOM Variance Report | Script Report | Stock Entry | .py script | Manufacturing Manager, Stock Manager, Stock User, Manufacturing User | not ported |
| Completed Work Orders | Query Report | Work Order | SQL query | Manufacturing User, Stock User | not ported |
| Cost of Poor Quality Report | Script Report | Job Card | .py script | System Manager, Manufacturing User, Manufacturing Manager | not ported |
| Downtime Analysis | Script Report | Downtime Entry | .py script | System Manager, Manufacturing User, Manufacturing Manager | not ported |
| Exponential Smoothing Forecasting | Script Report | Sales Order | .py script | Manufacturing User, Stock User, Manufacturing Manager, Stock Manager, Sales Manager, Sales User | not ported |
| Issued Items Against Work Order | Query Report | Work Order | SQL query | Manufacturing User, Stock User | not ported |
| Job Card Summary | Script Report | Job Card | .py script | Manufacturing User, Stock User, Manufacturing Manager, Stock Manager | not ported |
| Material Requirements Planning Report | Script Report | Master Production Schedule | .py script | System Manager, Manufacturing Manager, Manufacturing User, Purchase Manager, Purchase User, Stock User, Stock Manager | not ported |
| Open Work Orders | Query Report | Work Order | SQL query | Manufacturing User, Stock User | not ported |
| Process Loss Report | Script Report | Work Order | .py script | Manufacturing User | not ported |
| Production Analytics | Script Report | Work Order | .py script | Manufacturing User, Stock User | not ported |
| Production Plan Summary | Script Report | Production Plan | .py script | Manufacturing User | not ported |
| Production Planning Report | Script Report | Work Order | .py script | Manufacturing User, Stock User, Manufacturing Manager | not ported |
| Quality Inspection Summary | Script Report | Quality Inspection | .py script | Quality Manager, Stock User, Stock Manager | not ported |
| Work Order Consumed Materials | Script Report | Work Order | .py script | Manufacturing User, Stock User | not ported |
| Work Order Stock Report | Script Report | Work Order | .py script | Manufacturing User, Stock User | not ported |
| Work Order Summary | Script Report | Work Order | .py script | Manufacturing User, Stock User, Manufacturing Manager | not ported |
| Work Orders in Progress | Query Report | Work Order | SQL query | Manufacturing User, Stock User | not ported |

**Sidebar** (1):

- Manufacturing

**Workspace** (1):

- Manufacturing

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `manufacturing/dashboard_fixtures.py` | 4 | — |
