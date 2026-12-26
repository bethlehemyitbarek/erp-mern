# W6: Subcontracting — Functional Requirements

> ERPNext-MERN · 13 DocTypes (4 standalone, 9 child) · 4 requirements

## Overview

Outsourced manufacturing: subcontracting BOMs, orders with raw-material supply to supplier warehouses, receipts with consumption, and inward orders.

## Requirements

### SC-01: Subcontracting BOM [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SC-01 |
| Requirement Name | Subcontracting BOM |
| Module | Subcontracting / DocType Subcontracting BOM |
| Priority | P1 |
| Actor | System Manager, Purchase Manager, Manufacturing Manager |
| Source | ERPNext Subcontracting module — doctype spec `buying/doctypes/subcontracting_bom.json` + ported controller |
| Python Source | `erpnext\erpnext\subcontracting\doctype\subcontracting_bom\subcontracting_bom.py` — 8 class members, 9 module functions; lifecycle hooks pending port: before_save; whitelisted: get_subcontracting_boms_for_finished_goods, get_subcontracting_boms_for_service_item |
| Description | The system shall maintain Subcontracting BOM records in the Subcontracting module. Each record shall be named per rule `format:SB-{####}`. Required fields: `finished_good` (Finished Good), `finished_good_qty` (Finished Good Qty), `finished_good_bom` (Finished Good BOM), `service_item` (Service Item), `service_item_qty` (Service Item Qty), `service_item_uom` (Service Item UOM). References: `finished_good` → Item; `finished_good_bom` → BOM; `service_item` → Item; `service_item_uom` → UOM; `finished_good_uom` → UOM. Flags: `is_active`. The system shall reject the record with `Finished Good is required` when the rule fails. The system shall reject the record with `Service Item is required` when the rule fails. The system shall reject the record with `Service Item Qty must be > 0` when the rule fails. The system shall reject the record with `Subcontracting BOM requires raw material items` when the rule fails. The system shall reject the record with `Row missing rm_item_code` when the rule fails. The system shall reject the record with `Qty must be > 0 for ${it.rm_item_code}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Subcontracting. |
| Acceptance Criteria | - GIVEN a new Subcontracting BOM, WHEN required fields (finished_good, finished_good_qty, finished_good_bom) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Subcontracting BOM violating the rule, WHEN it is saved, THEN the system blocks with "Finished Good is required"<br>- GIVEN a Subcontracting BOM violating the rule, WHEN it is saved, THEN the system blocks with "Service Item is required"<br>- GIVEN a Subcontracting BOM violating the rule, WHEN it is saved, THEN the system blocks with "Service Item Qty must be > 0"<br>- GIVEN a Subcontracting BOM violating the rule, WHEN it is saved, THEN the system blocks with "Subcontracting BOM requires raw material items"<br>- GIVEN a Subcontracting BOM violating the rule, WHEN it is saved, THEN the system blocks with "Row missing rm_item_code"<br>- GIVEN a Subcontracting BOM violating the rule, WHEN it is saved, THEN the system blocks with "Qty must be > 0 for ${it.rm_item_code}" |
| System Impact | table `subcontracting_bom` in service `buying`; controller `services/buying/controllers/subcontracting_bom.js` |

### SC-02: Subcontracting Inward Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SC-02 |
| Requirement Name | Subcontracting Inward Order |
| Module | Subcontracting / DocType Subcontracting Inward Order |
| Priority | P0 |
| Actor | Sales Manager, Sales User |
| Source | ERPNext Subcontracting module — doctype spec `buying/doctypes/subcontracting_inward_order.json` + ported controller |
| Python Source | `erpnext\erpnext\subcontracting\doctype\subcontracting_inward_order\subcontracting_inward_order.py` — 25 class members, 2 module functions; lifecycle hooks pending port: onload, before_validate, on_submit, on_cancel; whitelisted: update_subcontracting_inward_order_status |
| Description | The system shall maintain Subcontracting Inward Order records in the Subcontracting module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `sales_order` (Subcontracting Sales Order), `customer` (Customer), `customer_name` (Customer Name), `company` (Company), `transaction_date` (Date), `items` (Items), `service_items` (Service Items), `status` (Status), `customer_warehouse` (Customer Warehouse). References: `sales_order` → Sales Order; `customer` → Customer; `company` → Company; `amended_from` → Subcontracting Inward Order; `set_delivery_warehouse` → Warehouse; `customer_warehouse` → Warehouse; `currency` → Currency. Child tables: `items` (Subcontracting Inward Order Item); `service_items` (Subcontracting Inward Order Service Item); `received_items` (Subcontracting Inward Order Received Item); `secondary_items` (Subcontracting Inward Order Secondary Item). The system shall reject the record with `Subcontracting Inward Order requires items` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 31 spec fields — see Data Model §Subcontracting. |
| Acceptance Criteria | - GIVEN a new Subcontracting Inward Order, WHEN required fields (naming_series, sales_order, customer) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Subcontracting Inward Order violating the rule, WHEN it is saved, THEN the system blocks with "Subcontracting Inward Order requires items"<br>- GIVEN a submitted Subcontracting Inward Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `subcontracting_inward_order` in service `buying`; controller `services/buying/controllers/subcontracting_inward_order.js` |

### SC-03: Subcontracting Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SC-03 |
| Requirement Name | Subcontracting Order |
| Module | Subcontracting / DocType Subcontracting Order |
| Priority | P0 |
| Actor | Purchase Manager, Purchase User |
| Source | ERPNext Subcontracting module — doctype spec `buying/doctypes/subcontracting_order.json` + ported controller |
| Python Source | `erpnext\erpnext\subcontracting\doctype\subcontracting_order\subcontracting_order.py` — 36 class members, 8 module functions; lifecycle hooks pending port: onload, before_validate, on_submit, on_cancel; whitelisted: make_subcontracting_receipt, update_subcontracting_order_status |
| Description | The system shall maintain Subcontracting Order records in the Subcontracting module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `purchase_order` (Subcontracting Purchase Order), `supplier` (Job Worker), `supplier_name` (Job Worker Name), `supplier_warehouse` (Job Worker Warehouse), `company` (Company), `transaction_date` (Date), `items` (Items), `service_items` (Service Items), `status` (Status). References: `purchase_order` → Purchase Order; `supplier` → Supplier; `supplier_warehouse` → Warehouse; `company` → Company; `amended_from` → Subcontracting Order; `supplier_address` → Address; `contact_person` → Contact; `shipping_address` → Address; `billing_address` → Address; `set_warehouse` → Warehouse; `set_reserve_warehouse` → Warehouse; `select_print_heading` → Print Heading; `letter_head` → Letter Head; `cost_center` → Cost Center; `project` → Project; `supplier_currency` → Currency. Child tables: `items` (Subcontracting Order Item); `service_items` (Subcontracting Order Service Item); `supplied_items` (Subcontracting Order Supplied Item); `additional_costs` (Landed Cost Taxes and Charges). Flags: `reserve_stock`. The system shall reject the record with `Subcontracting Order requires items` when the rule fails. The system shall reject the record with `Supplier is required` when the rule fails. Reads/writes other doctypes: `Company`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 58 spec fields — see Data Model §Subcontracting. |
| Acceptance Criteria | - GIVEN a new Subcontracting Order, WHEN required fields (naming_series, purchase_order, supplier) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Subcontracting Order violating the rule, WHEN it is saved, THEN the system blocks with "Subcontracting Order requires items"<br>- GIVEN a Subcontracting Order violating the rule, WHEN it is saved, THEN the system blocks with "Supplier is required"<br>- GIVEN a submitted Subcontracting Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `subcontracting_order` in service `buying`; controller `services/buying/controllers/subcontracting_order.js` |

### SC-04: Subcontracting Receipt [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SC-04 |
| Requirement Name | Subcontracting Receipt |
| Module | Subcontracting / DocType Subcontracting Receipt |
| Priority | P0 |
| Actor | Stock Manager, Stock User, Purchase User |
| Source | ERPNext Subcontracting module — doctype spec `buying/doctypes/subcontracting_receipt.json` + ported controller |
| Python Source | `erpnext\erpnext\subcontracting\doctype\subcontracting_receipt\subcontracting_receipt.py` — 78 class members, 0 module functions; lifecycle hooks pending port: onload, before_validate, on_submit, on_update, on_cancel |
| Description | The system shall maintain Subcontracting Receipt records in the Subcontracting module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `supplier` (Job Worker), `posting_date` (Date), `posting_time` (Posting Time), `company` (Company), `items` (Items), `status` (Status). References: `supplier` → Supplier; `company` → Company; `supplier_address` → Address; `contact_person` → Contact; `shipping_address` → Address; `set_warehouse` → Warehouse; `rejected_warehouse` → Warehouse; `supplier_warehouse` → Warehouse; `amended_from` → Subcontracting Receipt; `auto_repeat` → Auto Repeat; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `billing_address` → Address; `represents_company` → Company; `return_against` → Subcontracting Receipt; `cost_center` → Cost Center; `project` → Project. Child tables: `items` (Subcontracting Receipt Item); `supplied_items` (Subcontracting Receipt Supplied Item); `additional_costs` (Landed Cost Taxes and Charges). Flags: `is_return`, `set_posting_time`. The system shall reject the record with `Subcontracting Receipt requires items` when the rule fails. The system shall reject the record with `Supplier is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 80 spec fields — see Data Model §Subcontracting. |
| Acceptance Criteria | - GIVEN a new Subcontracting Receipt, WHEN required fields (naming_series, supplier, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Subcontracting Receipt violating the rule, WHEN it is saved, THEN the system blocks with "Subcontracting Receipt requires items"<br>- GIVEN a Subcontracting Receipt violating the rule, WHEN it is saved, THEN the system blocks with "Supplier is required"<br>- GIVEN a submitted Subcontracting Receipt, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `subcontracting_receipt` in service `buying`; controller `services/buying/controllers/subcontracting_receipt.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Subcontracting Inward Order Item** (`subcontracting_inward_order_item`) — child rows
- **Subcontracting Inward Order Received Item** (`subcontracting_inward_order_received_item`) — child rows
- **Subcontracting Inward Order Secondary Item** (`subcontracting_inward_order_secondary_item`) — child rows
- **Subcontracting Inward Order Service Item** (`subcontracting_inward_order_service_item`) — child rows
- **Subcontracting Order Item** (`subcontracting_order_item`) — child rows
- **Subcontracting Order Service Item** (`subcontracting_order_service_item`) — child rows
- **Subcontracting Order Supplied Item** (`subcontracting_order_supplied_item`) — child rows
- **Subcontracting Receipt Item** (`subcontracting_receipt_item`) — child rows
- **Subcontracting Receipt Supplied Item** (`subcontracting_receipt_supplied_item`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (1):

- Subcontracting Order

**Number Card** (3):

- Active Subcontracted Items
- Subcontracting Inward Order Count
- Subcontracting Outward Order Count

**Report** (3):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Subcontracted Items To Be Delivered | Script Report | Subcontracting Inward Order | .py script | Stock User, Sales Manager, Sales User | not ported |
| Subcontracted Raw Materials To Be Received | Script Report | Subcontracting Inward Order | .py script | Stock User, Sales Manager, Sales User | not ported |
| Subcontracting Inward Order Summary | Script Report | Subcontracting Inward Order | .py script | Stock User, Sales Manager, Sales User | not ported |
