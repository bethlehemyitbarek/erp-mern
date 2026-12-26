# W3: Stock — Functional Requirements

> ERPNext-MERN · 78 DocTypes (45 standalone, 33 child) · 45 requirements

## Overview

Inventory control: item masters (variants, barcodes, UOMs, reorder levels), price lists and item prices, warehouses and bins, the stock ledger (SLE) with moving-average and FIFO valuation, serial numbers, batches and serial/batch bundles, stock entries, delivery notes, purchase receipts, material requests, pick lists, shipments, stock reservations, stock reconciliation and repost valuation, landed cost vouchers, quality inspections and stock settings.

## Requirements

### ST-01: Batch [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-01 |
| Requirement Name | Batch |
| Module | Stock / DocType Batch |
| Priority | P1 |
| Actor | Item Manager, Stock User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/batch.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\batch\batch.py` — 13 class members, 18 module functions; lifecycle hooks pending port: before_naming, onload, before_save; whitelisted: get_batch_qty, get_batches_by_oldest, split_batch, get_pos_reserved_batch_qty |
| Description | The system shall maintain Batch records in the Stock module. Required fields: `batch_id` (Batch No), `item` (Item). References: `item` → Item; `parent_batch` → Batch; `supplier` → Supplier; `reference_doctype` → DocType; `stock_uom` → UOM. Flags: `disabled`, `use_batchwise_valuation`, `allow_negative_stock_for_batch`. The system shall reject the record with `Batch requires an Item` when the rule fails. The system shall reject the record with `Expiry Date cannot be before Manufacturing Date` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 26 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Batch, WHEN required fields (batch_id, item) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Batch violating the rule, WHEN it is saved, THEN the system blocks with "Batch requires an Item"<br>- GIVEN a Batch violating the rule, WHEN it is saved, THEN the system blocks with "Expiry Date cannot be before Manufacturing Date" |
| System Impact | table `batch` in service `stock`; controller `services/stock/controllers/batch.js` |

### ST-02: Bin [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-02 |
| Requirement Name | Bin |
| Module | Stock / DocType Bin |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/bin.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\bin\bin.py` — 11 class members, 7 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain Bin records in the Stock module. Required fields: `warehouse` (Warehouse), `item_code` (Item Code). References: `warehouse` → Warehouse; `item_code` → Item; `stock_uom` → UOM; `company` → Company. The system shall reject the record with `Bin requires Item Code and Warehouse` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 26 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Bin, WHEN required fields (warehouse, item_code) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bin violating the rule, WHEN it is saved, THEN the system blocks with "Bin requires Item Code and Warehouse" |
| System Impact | table `bin` in service `stock`; controller `services/stock/controllers/bin.js` |

### ST-03: Customs Tariff Number [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-03 |
| Requirement Name | Customs Tariff Number |
| Module | Stock / DocType Customs Tariff Number |
| Priority | P1 |
| Actor | Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/customs_tariff_number.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\customs_tariff_number\customs_tariff_number.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Customs Tariff Number records in the Stock module. Each record shall be named per rule `field:tariff_number`. Required fields: `tariff_number` (Tariff Number). The system shall reject the record with `Tariff Number is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 2 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Customs Tariff Number, WHEN required fields (tariff_number) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Customs Tariff Number violating the rule, WHEN it is saved, THEN the system blocks with "Tariff Number is mandatory" |
| System Impact | table `customs_tariff_number` in service `stock`; controller `services/stock/controllers/customs_tariff_number.js` |

### ST-04: Delivery Note [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-04 |
| Requirement Name | Delivery Note |
| Module | Stock / DocType Delivery Note |
| Priority | P0 |
| Actor | Stock User, Stock Manager, Sales User, Delivery User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/delivery_note.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\delivery_note\delivery_note.py` — 28 class members, 2 module functions; lifecycle hooks pending port: onload, before_print, before_insert, on_submit, on_cancel; whitelisted: update_delivery_note_status |
| Description | The system shall maintain Delivery Note records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `customer` (Customer), `company` (Company), `posting_date` (Date), `posting_time` (Posting Time), `currency` (Currency), `conversion_rate` (Exchange Rate), `selling_price_list` (Price List), `price_list_currency` (Price List Currency), `plc_conversion_rate` (Price List Exchange Rate), `items` (Delivery Note Item), `status` (Status). References: `customer` → Customer; `amended_from` → Delivery Note; `company` → Company; `return_against` → Delivery Note; `shipping_address_name` → Address; `shipping_contact_person` → Contact; `contact_person` → Contact; `customer_address` → Address; `company_address` → Address; `currency` → Currency; `selling_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `tax_category` → Tax Category; `shipping_rule` → Shipping Rule; `taxes_and_charges` → Sales Taxes and Charges Template; `tc_name` → Terms and Conditions; `transporter` → Supplier; `driver` → Driver; `project` → Project; `customer_group` → Customer Group; `territory` → Territory; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `language` → Language; `auto_repeat` → Auto Repeat; `sales_partner` → Sales Partner; `inter_company_reference` → Purchase Receipt; `set_target_warehouse` → Warehouse; `represents_company` → Company; `dispatch_address_name` → Address; `cost_center` → Cost Center; `incoterm` → Incoterm; `delivery_trip` → Delivery Trip; `utm_medium` → UTM Medium; `utm_source` → UTM Source; `utm_campaign` → UTM Campaign; `company_contact_person` → Contact. Child tables: `items` (Delivery Note Item); `pricing_rules` (Pricing Rule Detail); `packed_items` (Packed Item); `taxes` (Sales Taxes and Charges); `sales_team` (Sales Team); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `set_posting_time`, `is_return`, `issue_credit_note`, `ignore_pricing_rule`, `print_without_amount`, `group_same_items`, `is_internal_customer`, `disable_rounded_total`. The system shall reject the record with `Warehouse required for item ${item.item_code}` when the rule fails. Reads/writes other doctypes: `Company`, `Sales Order`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 169 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Delivery Note, WHEN required fields (naming_series, customer, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Delivery Note violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse required for item ${item.item_code}"<br>- GIVEN a submitted Delivery Note, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `delivery_note` in service `stock`; controller `services/stock/controllers/delivery_note.js` |

### ST-05: Delivery Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-05 |
| Requirement Name | Delivery Settings |
| Module | Stock / DocType Delivery Settings |
| Priority | P2 |
| Actor | Delivery Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/delivery_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\delivery_settings\delivery_settings.py` — 2 class members, 0 module functions |
| Description | The system shall maintain Delivery Settings records in the Stock module. References: `dispatch_template` → Email Template; `dispatch_attachment` → Print Format. Flags: `send_with_attachment`. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a valid Delivery Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Delivery Settings |
| System Impact | table `delivery_settings` in service `stock`; controller `services/stock/controllers/delivery_settings.js` |

### ST-06: Delivery Trip [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-06 |
| Requirement Name | Delivery Trip |
| Module | Stock / DocType Delivery Trip |
| Priority | P0 |
| Actor | Fulfillment User, Stock User, Delivery User, Delivery Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/delivery_trip.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\delivery_trip\delivery_trip.py` — 22 class members, 12 module functions; lifecycle hooks pending port: on_update, on_trash, on_submit, on_update_after_submit, on_cancel; whitelisted: get_contact_and_address, get_contact_display, notify_customers, get_driver_email |
| Description | The system shall maintain Delivery Trip records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `vehicle` (Vehicle), `departure_time` (Departure Time), `delivery_stops` (Delivery Stop). References: `company` → Company; `driver` → Driver; `uom` → UOM; `vehicle` → Vehicle; `amended_from` → Delivery Trip; `driver_address` → Address; `employee` → Employee. Child tables: `delivery_stops` (Delivery Stop). Flags: `email_notification_sent`. The system shall reject the record with `Each stop needs a Delivery Note` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 23 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Delivery Trip, WHEN required fields (company, vehicle, departure_time) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Delivery Trip violating the rule, WHEN it is saved, THEN the system blocks with "Each stop needs a Delivery Note"<br>- GIVEN a submitted Delivery Trip, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `delivery_trip` in service `stock`; controller `services/stock/controllers/delivery_trip.js` |

### ST-07: Inventory Dimension [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-07 |
| Requirement Name | Inventory Dimension |
| Module | Stock / DocType Inventory Dimension |
| Priority | P1 |
| Actor | System Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/inventory_dimension.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\inventory_dimension\inventory_dimension.py` — 18 class members, 16 module functions; lifecycle hooks pending port: onload, before_save, on_trash, on_update; whitelisted: get_inventory_documents, delete_dimension, get_parent_fields |
| Description | The system shall maintain Inventory Dimension records in the Stock module. Each record shall be named per rule `field:dimension_name`. Required fields: `reference_document` (Reference Document), `dimension_name` (Dimension Name). References: `reference_document` → DocType; `document_type` → DocType. Flags: `istable`, `apply_to_all_doctypes`, `reqd`, `validate_negative_stock`. The system shall reject the record with `Fieldname is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 24 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Inventory Dimension, WHEN required fields (reference_document, dimension_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Inventory Dimension violating the rule, WHEN it is saved, THEN the system blocks with "Fieldname is mandatory" |
| System Impact | table `inventory_dimension` in service `stock`; controller `services/stock/controllers/inventory_dimension.js` |

### ST-08: Item [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-08 |
| Requirement Name | Item |
| Module | Stock / DocType Item |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item\item.py` — 65 class members, 34 module functions; lifecycle hooks pending port: onload, autoname, after_insert, on_update, on_trash, before_rename, after_rename; whitelisted: get_item_details, get_uom_conv_factor, get_item_attribute, get_asset_naming_series, get_item_prices, make_opening_stock_entry |
| Description | The system shall maintain Item records in the Stock module. Each record shall be named per rule `field:item_code`. Required fields: `item_code` (Item Code), `item_group` (Item Group), `stock_uom` (Default Unit of Measure). References: `variant_of` → Item; `item_group` → Item Group; `stock_uom` → UOM; `asset_category` → Asset Category; `brand` → Brand; `weight_uom` → UOM; `purchase_uom` → UOM; `country_of_origin` → Country; `customs_tariff_number` → Customs Tariff Number; `sales_uom` → UOM; `quality_inspection_template` → Quality Inspection Template; `default_bom` → BOM; `default_item_manufacturer` → Manufacturer; `purchase_tax_withholding_category` → Tax Withholding Category; `sales_tax_withholding_category` → Tax Withholding Category. Child tables: `barcodes` (Item Barcode); `reorder_levels` (Item Reorder); `uoms` (UOM Conversion Detail); `attributes` (Item Variant Attribute); `item_defaults` (Item Default); `supplier_items` (Item Supplier); `customer_items` (Item Customer Detail); `taxes` (Item Tax). Flags: `disabled`, `allow_alternative_item`, `is_stock_item`, `include_item_in_manufacturing`, `is_fixed_asset`, `has_batch_no`, `create_new_batch`, `has_expiry_date`, `retain_sample`, `has_serial_no`, `use_serial_no_wise_valuation`, `has_variants`, `is_purchase_item`, `is_customer_provided_item`, `delivered_by_supplier`, `is_sales_item`, `enable_deferred_revenue`, `enable_deferred_expense`, `inspection_required_before_purchase`, `inspection_required_before_delivery`, `is_sub_contracted_item`, `auto_create_assets`, `grant_commission`, `is_grouped_asset`, `allow_negative_stock`, `restrict_to_companies`. The system shall reject the record with `Item Code is mandatory` when the rule fails. The system shall reject the record with `A variant cannot itself have variants` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 135 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Item, WHEN required fields (item_code, item_group, stock_uom) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is mandatory"<br>- GIVEN a Item violating the rule, WHEN it is saved, THEN the system blocks with "A variant cannot itself have variants" |
| System Impact | table `item` in service `stock`; controller `services/stock/controllers/item.js` |

### ST-09: Item Alternative [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-09 |
| Requirement Name | Item Alternative |
| Module | Stock / DocType Item Alternative |
| Priority | P1 |
| Actor | Stock User, Stock Manager, Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_alternative.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_alternative\item_alternative.py` — 4 class members, 2 module functions |
| Description | The system shall maintain Item Alternative records in the Stock module. Required fields: `item_code` (Item Code), `alternative_item_code` (Alternative Item Code). References: `item_code` → Item; `alternative_item_code` → Item. Flags: `two_way`. The system shall reject the record with `Item Code and Alternative Item Code are mandatory` when the rule fails. The system shall reject the record with `An item cannot be its own alternative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Item Alternative, WHEN required fields (item_code, alternative_item_code) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Alternative violating the rule, WHEN it is saved, THEN the system blocks with "Item Code and Alternative Item Code are mandatory"<br>- GIVEN a Item Alternative violating the rule, WHEN it is saved, THEN the system blocks with "An item cannot be its own alternative" |
| System Impact | table `item_alternative` in service `stock`; controller `services/stock/controllers/item_alternative.js` |

### ST-10: Item Attribute [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-10 |
| Requirement Name | Item Attribute |
| Module | Stock / DocType Item Attribute |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_attribute.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_attribute\item_attribute.py` — 9 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Item Attribute records in the Stock module. Each record shall be named per rule `field:attribute_name`. Required fields: `attribute_name` (Attribute Name). Child tables: `item_attribute_values` (Item Attribute Value). Flags: `numeric_values`, `disabled`. The system shall reject the record with `Attribute Name is mandatory` when the rule fails. The system shall reject the record with `From Range must be less than To Range` when the rule fails. The system shall reject the record with `Attribute requires at least one value (or set numeric range)` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 11 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Item Attribute, WHEN required fields (attribute_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Attribute violating the rule, WHEN it is saved, THEN the system blocks with "Attribute Name is mandatory"<br>- GIVEN a Item Attribute violating the rule, WHEN it is saved, THEN the system blocks with "From Range must be less than To Range"<br>- GIVEN a Item Attribute violating the rule, WHEN it is saved, THEN the system blocks with "Attribute requires at least one value (or set numeric range)" |
| System Impact | table `item_attribute` in service `stock`; controller `services/stock/controllers/item_attribute.js` |

### ST-11: Item Lead Time [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-11 |
| Requirement Name | Item Lead Time |
| Module | Stock / DocType Item Lead Time |
| Priority | P1 |
| Actor | System Manager, Manufacturing Manager, Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_lead_time.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_lead_time\item_lead_time.py` — 4 class members, 0 module functions |
| Description | The system shall maintain Item Lead Time records in the Stock module. Each record shall be named per rule `field:item_code`. References: `item_code` → Item; `stock_uom` → UOM. Child tables: `supplier_lead_times` (Item Lead Time Supplier). The system shall reject the record with `Lead time cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a Item Lead Time violating the rule, WHEN it is saved, THEN the system blocks with "Lead time cannot be negative" |
| System Impact | table `item_lead_time` in service `stock`; controller `services/stock/controllers/item_lead_time.js` |

### ST-12: Item Manufacturer [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-12 |
| Requirement Name | Item Manufacturer |
| Module | Stock / DocType Item Manufacturer |
| Priority | P1 |
| Actor | Stock User, Stock Manager, Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_manufacturer.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_manufacturer\item_manufacturer.py` — 7 class members, 2 module functions; lifecycle hooks pending port: on_trash; whitelisted: get_item_manufacturer_part_no |
| Description | The system shall maintain Item Manufacturer records in the Stock module. Required fields: `manufacturer` (Manufacturer), `manufacturer_part_no` (Manufacturer Part Number), `item_code` (Item Code). References: `manufacturer` → Manufacturer; `item_code` → Item. Flags: `is_default`. The system shall reject the record with `Item Code and Manufacturer are mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Item Manufacturer, WHEN required fields (manufacturer, manufacturer_part_no, item_code) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Manufacturer violating the rule, WHEN it is saved, THEN the system blocks with "Item Code and Manufacturer are mandatory" |
| System Impact | table `item_manufacturer` in service `stock`; controller `services/stock/controllers/item_manufacturer.js` |

### ST-13: Item Price [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-13 |
| Requirement Name | Item Price |
| Module | Stock / DocType Item Price |
| Priority | P1 |
| Actor | Sales Master Manager, Purchase Master Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_price.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_price\item_price.py` — 11 class members, 0 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain Item Price records in the Stock module. Required fields: `item_code` (Item Code), `uom` (UOM), `price_list` (Price List), `price_list_rate` (Rate). References: `item_code` → Item; `uom` → UOM; `brand` → Brand; `price_list` → Price List; `customer` → Customer; `supplier` → Supplier; `currency` → Currency; `batch_no` → Batch. Flags: `buying`, `selling`. The system shall reject the record with `Item Code is mandatory` when the rule fails. The system shall reject the record with `Price List is mandatory` when the rule fails. The system shall reject the record with `Price cannot be negative` when the rule fails. The system shall reject the record with `Valid Upto cannot be before Valid From` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Item Price, WHEN required fields (item_code, uom, price_list) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Price violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is mandatory"<br>- GIVEN a Item Price violating the rule, WHEN it is saved, THEN the system blocks with "Price List is mandatory"<br>- GIVEN a Item Price violating the rule, WHEN it is saved, THEN the system blocks with "Price cannot be negative"<br>- GIVEN a Item Price violating the rule, WHEN it is saved, THEN the system blocks with "Valid Upto cannot be before Valid From" |
| System Impact | table `item_price` in service `stock`; controller `services/stock/controllers/item_price.js` |

### ST-14: Item Standard Cost [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-14 |
| Requirement Name | Item Standard Cost |
| Module | Stock / DocType Item Standard Cost |
| Priority | P0 |
| Actor | Stock Manager, Accounts Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_standard_cost.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_standard_cost\item_standard_cost.py` — 20 class members, 8 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Item Standard Cost records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `item_code` (Item), `company` (Company), `standard_rate` (Standard Valuation Rate), `effective_date` (Effective Date). References: `item_code` → Item; `company` → Company; `revaluation_entry` → Stock Reconciliation; `amended_from` → Item Standard Cost. The system shall reject the record with `Standard cost cannot be negative` when the rule fails. Reads/writes other doctypes: `Item`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 9 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Item Standard Cost, WHEN required fields (naming_series, item_code, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Item Standard Cost violating the rule, WHEN it is saved, THEN the system blocks with "Standard cost cannot be negative"<br>- GIVEN a submitted Item Standard Cost, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `item_standard_cost` in service `stock`; controller `services/stock/controllers/item_standard_cost.js` |

### ST-15: Item Variant Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-15 |
| Requirement Name | Item Variant Settings |
| Module | Stock / DocType Item Variant Settings |
| Priority | P2 |
| Actor | System Manager, Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/item_variant_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\item_variant_settings\item_variant_settings.py` — 3 class members, 0 module functions |
| Description | The system shall maintain Item Variant Settings records in the Stock module. Child tables: `fields` (Variant Field). Flags: `do_not_update_variants`, `allow_rename_attribute_value`, `allow_different_uom`. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a valid Item Variant Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Item Variant Settings |
| System Impact | table `item_variant_settings` in service `stock`; controller `services/stock/controllers/item_variant_settings.js` |

### ST-16: Landed Cost Voucher [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-16 |
| Requirement Name | Landed Cost Voucher |
| Module | Stock / DocType Landed Cost Voucher |
| Priority | P0 |
| Actor | Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/landed_cost_voucher.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\landed_cost_voucher\landed_cost_voucher.py` — 28 class members, 15 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Landed Cost Voucher records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `company` (Company), `purchase_receipts` (Vouchers), `items` (Receipt Items), `taxes` (Landed Cost), `total_taxes_and_charges` (Total Landed Cost (Company Currency)), `distribute_charges_based_on` (Distribute Charges Based On), `posting_date` (Posting Date). References: `company` → Company; `amended_from` → Landed Cost Voucher. Child tables: `purchase_receipts` (Landed Cost Purchase Receipt); `items` (Landed Cost Item); `taxes` (Landed Cost Taxes and Charges); `vendor_invoices` (Landed Cost Vendor Invoice). Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 20 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Landed Cost Voucher, WHEN required fields (naming_series, company, purchase_receipts) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Landed Cost Voucher, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `landed_cost_voucher` in service `stock`; controller `services/stock/controllers/landed_cost_voucher.js` |

### ST-17: Manufacturer [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-17 |
| Requirement Name | Manufacturer |
| Module | Stock / DocType Manufacturer |
| Priority | P1 |
| Actor | Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/manufacturer.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\manufacturer\manufacturer.py` — 1 class members, 0 module functions; lifecycle hooks pending port: onload |
| Description | The system shall maintain Manufacturer records in the Stock module. Each record shall be named per rule `field:short_name`. Required fields: `short_name` (Short Name). References: `country` → Country. The system shall reject the record with `Manufacturer name required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 11 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Manufacturer, WHEN required fields (short_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Manufacturer violating the rule, WHEN it is saved, THEN the system blocks with "Manufacturer name required" |
| System Impact | table `manufacturer` in service `stock`; controller `services/stock/controllers/manufacturer.js` |

### ST-18: Material Request [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-18 |
| Requirement Name | Material Request |
| Module | Stock / DocType Material Request |
| Priority | P0 |
| Actor | Purchase Manager, Stock Manager, Stock User, Purchase User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/material_request.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\material_request\material_request.py` — 35 class members, 10 module functions; lifecycle hooks pending port: on_update, before_update_after_submit, on_submit, before_save, on_cancel; whitelisted: update_status, raise_work_orders |
| Description | The system shall maintain Material Request records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `material_request_type` (Purpose), `company` (Company), `items` (Items), `transaction_date` (Transaction Date). References: `customer` → Customer; `company` → Company; `amended_from` → Material Request; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `tc_name` → Terms and Conditions; `job_card` → Job Card; `set_warehouse` → Warehouse; `set_from_warehouse` → Warehouse; `work_order` → Work Order; `buying_price_list` → Price List. Child tables: `items` (Material Request Item). Flags: `auto_created_via_reorder`. The system shall reject the record with `Invalid Material Request Type ${doc.material_request_type}` when the rule fails. The system shall reject the record with `Material Request requires items` when the rule fails. The system shall reject the record with `Each row needs an Item Code` when the rule fails. The system shall reject the record with `Qty must be positive for ${item.item_code}` when the rule fails. The system shall reject the record with `From Warehouse required for ${item.item_code}` when the rule fails. The system shall reject the record with `Warehouse required for ${item.item_code}` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 40 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Material Request, WHEN required fields (naming_series, material_request_type, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Material Request violating the rule, WHEN it is saved, THEN the system blocks with "Invalid Material Request Type ${doc.material_request_type}"<br>- GIVEN a Material Request violating the rule, WHEN it is saved, THEN the system blocks with "Material Request requires items"<br>- GIVEN a Material Request violating the rule, WHEN it is saved, THEN the system blocks with "Each row needs an Item Code"<br>- GIVEN a Material Request violating the rule, WHEN it is saved, THEN the system blocks with "Qty must be positive for ${item.item_code}"<br>- GIVEN a Material Request violating the rule, WHEN it is saved, THEN the system blocks with "From Warehouse required for ${item.item_code}"<br>- GIVEN a Material Request violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse required for ${item.item_code}"<br>- GIVEN a submitted Material Request, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `material_request` in service `stock`; controller `services/stock/controllers/material_request.js` |

### ST-19: Packing Slip [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-19 |
| Requirement Name | Packing Slip |
| Module | Stock / DocType Packing Slip |
| Priority | P0 |
| Actor | Stock User, Sales User, Item Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/packing_slip.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\packing_slip\packing_slip.py` — 17 class members, 2 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Packing Slip records in the Stock module. Each record shall be named per rule `MAT-PAC-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `delivery_note` (Delivery Note), `naming_series` (Series), `from_case_no` (From Package No.), `items` (Items). References: `delivery_note` → Delivery Note; `net_weight_uom` → UOM; `gross_weight_uom` → UOM; `letter_head` → Letter Head; `amended_from` → Packing Slip. Child tables: `items` (Packing Slip Item). The system shall reject the record with `Delivery Note is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 22 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Packing Slip, WHEN required fields (delivery_note, naming_series, from_case_no) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Packing Slip violating the rule, WHEN it is saved, THEN the system blocks with "Delivery Note is mandatory"<br>- GIVEN a submitted Packing Slip, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `packing_slip` in service `stock`; controller `services/stock/controllers/packing_slip.js` |

### ST-20: Pick List [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-20 |
| Requirement Name | Pick List |
| Module | Stock / DocType Pick List |
| Priority | P0 |
| Actor | Stock Manager, Stock User, Manufacturing Manager, Manufacturing User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/pick_list.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\pick_list\pick_list.py` — 67 class members, 45 module functions; lifecycle hooks pending port: onload, before_save, on_submit, on_update_after_submit, on_cancel, on_update, on_trash, before_print; whitelisted: get_stock_availability, get_pending_work_orders, get_item_details, get_pick_list_query |
| Description | The system shall maintain Pick List records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `naming_series` (Series), `status` (Status). References: `company` → Company; `parent_warehouse` → Warehouse; `customer` → Customer; `work_order` → Work Order; `amended_from` → Pick List; `material_request` → Material Request. Child tables: `locations` (Pick List Item). Flags: `group_same_items`, `scan_mode`, `prompt_qty`, `consider_rejected_warehouses`, `pick_manually`, `ignore_pricing_rule`. The system shall reject the record with `Sales Order not found` when the rule fails. The system shall reject the record with `Nothing left to pick` when the rule fails. Reads/writes other doctypes: `Sales Order`, `Pick List`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 35 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Pick List, WHEN required fields (company, naming_series, status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Pick List violating the rule, WHEN it is saved, THEN the system blocks with "Sales Order not found"<br>- GIVEN a Pick List violating the rule, WHEN it is saved, THEN the system blocks with "Nothing left to pick"<br>- GIVEN a submitted Pick List, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `pick_list` in service `stock`; controller `services/stock/controllers/pick_list.js` |

### ST-21: Price List [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-21 |
| Requirement Name | Price List |
| Module | Stock / DocType Price List |
| Priority | P1 |
| Actor | Sales Master Manager, Purchase Master Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/price_list.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\price_list\price_list.py` — 9 class members, 5 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Price List records in the Stock module. Each record shall be named per rule `field:price_list_name`. Required fields: `price_list_name` (Price List Name), `currency` (Currency). References: `currency` → Currency. Child tables: `countries` (Price List Country). Flags: `enabled`, `buying`, `selling`, `price_not_uom_dependent`. The system shall reject the record with `Price List Name is mandatory` when the rule fails. The system shall reject the record with `Price List must be Buying and/or Selling` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 9 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Price List, WHEN required fields (price_list_name, currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Price List violating the rule, WHEN it is saved, THEN the system blocks with "Price List Name is mandatory"<br>- GIVEN a Price List violating the rule, WHEN it is saved, THEN the system blocks with "Price List must be Buying and/or Selling" |
| System Impact | table `price_list` in service `stock`; controller `services/stock/controllers/price_list.js` |

### ST-22: Purchase Receipt [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-22 |
| Requirement Name | Purchase Receipt |
| Module | Stock / DocType Purchase Receipt |
| Priority | P0 |
| Actor | Stock Manager, Stock User, Purchase User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/purchase_receipt.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\purchase_receipt\purchase_receipt.py` — 26 class members, 4 module functions; lifecycle hooks pending port: before_validate, on_submit, on_cancel; whitelisted: update_purchase_receipt_status, make_lcv |
| Description | The system shall maintain Purchase Receipt records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `supplier` (Supplier), `posting_date` (Date), `posting_time` (Posting Time), `company` (Company), `currency` (Currency), `conversion_rate` (Exchange Rate), `items` (Items), `base_net_total` (Net Total (Company Currency)), `status` (Status). References: `supplier` → Supplier; `company` → Company; `return_against` → Purchase Receipt; `supplier_address` → Address; `contact_person` → Contact; `shipping_address` → Address; `currency` → Currency; `buying_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `rejected_warehouse` → Warehouse; `supplier_warehouse` → Warehouse; `tax_category` → Tax Category; `shipping_rule` → Shipping Rule; `taxes_and_charges` → Purchase Taxes and Charges Template; `tc_name` → Terms and Conditions; `amended_from` → Purchase Receipt; `project` → Project; `auto_repeat` → Auto Repeat; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `inter_company_reference` → Delivery Note; `billing_address` → Address; `set_from_warehouse` → Warehouse; `represents_company` → Company; `cost_center` → Cost Center; `incoterm` → Incoterm; `subcontracting_receipt` → Subcontracting Receipt; `dispatch_address` → Address. Child tables: `items` (Purchase Receipt Item); `pricing_rules` (Pricing Rule Detail); `supplied_items` (Purchase Receipt Item Supplied); `taxes` (Purchase Taxes and Charges); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `set_posting_time`, `is_return`, `use_transaction_date_exchange_rate`, `ignore_pricing_rule`, `is_subcontracted`, `disable_rounded_total`, `group_same_items`, `is_internal_supplier`, `apply_putaway_rule`. The system shall reject the record with `Warehouse required for item ${item.item_code}` when the rule fails. Reads/writes other doctypes: `Company`, `Purchase Order`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 148 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Purchase Receipt, WHEN required fields (naming_series, supplier, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Purchase Receipt violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse required for item ${item.item_code}"<br>- GIVEN a submitted Purchase Receipt, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `purchase_receipt` in service `stock`; controller `services/stock/controllers/purchase_receipt.js` |

### ST-23: Putaway Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-23 |
| Requirement Name | Putaway Rule |
| Module | Stock / DocType Putaway Rule |
| Priority | P1 |
| Actor | Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/putaway_rule.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\putaway_rule\putaway_rule.py` — 6 class members, 18 module functions; whitelisted: get_available_putaway_capacity, apply_putaway_rule |
| Description | The system shall maintain Putaway Rule records in the Stock module. Each record shall be named per rule `PUT-.####`. Required fields: `item_code` (Item), `warehouse` (Warehouse), `capacity` (Capacity), `company` (Company). References: `item_code` → Item; `warehouse` → Warehouse; `stock_uom` → UOM; `company` → Company; `uom` → UOM. Flags: `disable`. The system shall reject the record with `Item Code is mandatory` when the rule fails. The system shall reject the record with `Warehouse is mandatory` when the rule fails. The system shall reject the record with `Capacity cannot be negative` when the rule fails. Reads/writes other doctypes: `Putaway Rule`, `Bin`. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Putaway Rule, WHEN required fields (item_code, warehouse, capacity) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Putaway Rule violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is mandatory"<br>- GIVEN a Putaway Rule violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse is mandatory"<br>- GIVEN a Putaway Rule violating the rule, WHEN it is saved, THEN the system blocks with "Capacity cannot be negative" |
| System Impact | table `putaway_rule` in service `stock`; controller `services/stock/controllers/putaway_rule.js` |

### ST-24: Quality Inspection [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-24 |
| Requirement Name | Quality Inspection |
| Module | Stock / DocType Quality Inspection |
| Priority | P0 |
| Actor | Quality Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/quality_inspection.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\quality_inspection\quality_inspection.py` — 32 class members, 7 module functions; lifecycle hooks pending port: on_update, on_submit, on_cancel, on_trash; whitelisted: make_quality_inspection |
| Description | The system shall maintain Quality Inspection records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `report_date` (Report Date), `inspection_type` (Inspection Type), `reference_type` (Reference Type), `reference_name` (Reference Name), `item_code` (Item Code), `sample_size` (Sample Size), `inspected_by` (Inspected By), `status` (Status). References: `item_code` → Item; `item_serial_no` → Serial No; `batch_no` → Batch; `inspected_by` → User; `bom_no` → BOM; `amended_from` → Quality Inspection; `quality_inspection_template` → Quality Inspection Template; `company` → Company; `letter_head` → Letter Head. Child tables: `readings` (Quality Inspection Reading). Flags: `manual_inspection`. Business logic hooks executed on the document pipeline: validate. Data model: 30 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Quality Inspection, WHEN required fields (naming_series, report_date, inspection_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Quality Inspection, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `quality_inspection` in service `stock`; controller `services/stock/controllers/quality_inspection.js` |

### ST-25: Quality Inspection Parameter [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-25 |
| Requirement Name | Quality Inspection Parameter |
| Module | Stock / DocType Quality Inspection Parameter |
| Priority | P1 |
| Actor | System Manager, Stock User, Quality Manager, Manufacturing User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/quality_inspection_parameter.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\quality_inspection_parameter\quality_inspection_parameter.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Quality Inspection Parameter records in the Stock module. Each record shall be named per rule `field:parameter`. Required fields: `parameter` (Parameter). References: `parameter_group` → Quality Inspection Parameter Group. The system shall reject the record with `Parameter name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 3 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Quality Inspection Parameter, WHEN required fields (parameter) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Inspection Parameter violating the rule, WHEN it is saved, THEN the system blocks with "Parameter name is mandatory" |
| System Impact | table `quality_inspection_parameter` in service `stock`; controller `services/stock/controllers/quality_inspection_parameter.js` |

### ST-26: Quality Inspection Parameter Group [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-26 |
| Requirement Name | Quality Inspection Parameter Group |
| Module | Stock / DocType Quality Inspection Parameter Group |
| Priority | P1 |
| Actor | System Manager, Stock User, Quality Manager, Manufacturing User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/quality_inspection_parameter_group.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\quality_inspection_parameter_group\quality_inspection_parameter_group.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Quality Inspection Parameter Group records in the Stock module. Each record shall be named per rule `field:group_name`. Required fields: `group_name` (Parameter Group Name). The system shall reject the record with `Group Name is mandatory` when the rule fails. The system shall reject the record with `Add at least one parameter` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Quality Inspection Parameter Group, WHEN required fields (group_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Inspection Parameter Group violating the rule, WHEN it is saved, THEN the system blocks with "Group Name is mandatory"<br>- GIVEN a Quality Inspection Parameter Group violating the rule, WHEN it is saved, THEN the system blocks with "Add at least one parameter" |
| System Impact | table `quality_inspection_parameter_group` in service `stock`; controller `services/stock/controllers/quality_inspection_parameter_group.js` |

### ST-27: Quality Inspection Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-27 |
| Requirement Name | Quality Inspection Template |
| Module | Stock / DocType Quality Inspection Template |
| Priority | P1 |
| Actor | System Manager, Stock User, Quality Manager, Manufacturing User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/quality_inspection_template.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\quality_inspection_template\quality_inspection_template.py` — 4 class members, 1 module functions |
| Description | The system shall maintain Quality Inspection Template records in the Stock module. Each record shall be named per rule `field:quality_inspection_template_name`. Required fields: `quality_inspection_template_name` (Quality Inspection Template Name), `item_quality_inspection_parameter` (Item Quality Inspection Parameter). Child tables: `item_quality_inspection_parameter` (Item Quality Inspection Parameter). The system shall reject the record with `Template needs at least one parameter` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 2 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Quality Inspection Template, WHEN required fields (quality_inspection_template_name, item_quality_inspection_parameter) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quality Inspection Template violating the rule, WHEN it is saved, THEN the system blocks with "Template needs at least one parameter" |
| System Impact | table `quality_inspection_template` in service `stock`; controller `services/stock/controllers/quality_inspection_template.js` |

### ST-28: Quick Stock Balance [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-28 |
| Requirement Name | Quick Stock Balance |
| Module | Stock / DocType Quick Stock Balance |
| Priority | P2 |
| Actor | System Manager, Stock User, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/quick_stock_balance.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\quick_stock_balance\quick_stock_balance.py` — 0 class members, 3 module functions; whitelisted: get_stock_item_details |
| Description | The system shall maintain Quick Stock Balance records in the Stock module. Required fields: `warehouse` (Warehouse), `item` (Item Code), `date` (Date). References: `warehouse` → Warehouse; `item` → Item. The system shall reject the record with `Item and Warehouse are mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Quick Stock Balance, WHEN required fields (warehouse, item, date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quick Stock Balance violating the rule, WHEN it is saved, THEN the system blocks with "Item and Warehouse are mandatory" |
| System Impact | table `quick_stock_balance` in service `stock`; controller `services/stock/controllers/quick_stock_balance.js` |

### ST-29: Repost Item Valuation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-29 |
| Requirement Name | Repost Item Valuation |
| Module | Stock / DocType Repost Item Valuation |
| Priority | P0 |
| Actor | System Manager, Stock Manager, Accounts Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/repost_item_valuation.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\repost_item_valuation\repost_item_valuation.py` — 41 class members, 38 module functions; lifecycle hooks pending port: on_cancel, on_trash, on_submit; whitelisted: bulk_restart_reposting, execute_repost_item_valuation |
| Description | The system shall maintain Repost Item Valuation records in the Stock module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `based_on` (Based On). References: `item_code` → Item; `warehouse` → Warehouse; `amended_from` → Repost Item Valuation; `company` → Company; `voucher_type` → DocType. Flags: `allow_negative_stock`, `via_landed_cost_voucher`, `allow_zero_rate`, `recreate_stock_ledgers`, `repost_only_accounting_ledgers`, `recalculate_valuation_rate`, `skip_unchanged_entries`, `created_by_scheduler`. The system shall reject the record with `Specify Item and/or Warehouse, or a repost basis` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 33 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Repost Item Valuation, WHEN required fields (posting_date, based_on) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Repost Item Valuation violating the rule, WHEN it is saved, THEN the system blocks with "Specify Item and/or Warehouse, or a repost basis"<br>- GIVEN a submitted Repost Item Valuation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `repost_item_valuation` in service `stock`; controller `services/stock/controllers/repost_item_valuation.js` |

### ST-30: Serial and Batch Bundle [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-30 |
| Requirement Name | Serial and Batch Bundle |
| Module | Stock / DocType Serial and Batch Bundle |
| Priority | P0 |
| Actor | System Manager, Purchase User, Purchase Manager, Stock User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/serial_and_batch_bundle.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\serial_and_batch_bundle\serial_and_batch_bundle.py` — 28 class members, 2 module functions; lifecycle hooks pending port: autoname, on_submit, on_cancel, on_trash |
| Description | The system shall maintain Serial and Batch Bundle records in the Stock module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `item_code` (Item Code), `voucher_type` (Voucher Type), `type_of_transaction` (Type of Transaction), `entries`. References: `company` → Company; `item_group` → Item Group; `item_code` → Item; `voucher_type` → DocType; `amended_from` → Serial and Batch Bundle; `warehouse` → Warehouse. Child tables: `entries` (Serial and Batch Entry). Flags: `has_serial_no`, `has_batch_no`, `is_cancelled`, `is_rejected`, `is_packed`. The system shall reject the record with `Bundle requires serial/batch entries` when the rule fails. The system shall reject the record with `Duplicate entry ${key}` when the rule fails. Reads/writes other doctypes: `Serial No`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 30 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Serial and Batch Bundle, WHEN required fields (company, item_code, voucher_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Serial and Batch Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Bundle requires serial/batch entries"<br>- GIVEN a Serial and Batch Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate entry ${key}"<br>- GIVEN a submitted Serial and Batch Bundle, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `serial_and_batch_bundle` in service `stock`; controller `services/stock/controllers/serial_and_batch_bundle.js` |

### ST-31: Serial No [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-31 |
| Requirement Name | Serial No |
| Module | Stock / DocType Serial No |
| Priority | P1 |
| Actor | Item Manager, Stock Manager, Stock User, Purchase User |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/serial_no.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\serial_no\serial_no.py` — 7 class members, 13 module functions; lifecycle hooks pending port: before_naming, on_trash; whitelisted: auto_fetch_serial_number, get_pos_reserved_serial_nos |
| Description | The system shall maintain Serial No records in the Stock module. Required fields: `serial_no` (Serial No), `item_code` (Item Code), `company` (Company). References: `item_code` → Item; `item_group` → Item Group; `brand` → Brand; `asset` → Asset; `location` → Location; `employee` → Employee; `company` → Company; `work_order` → Work Order; `warehouse` → Warehouse; `batch_no` → Batch; `customer` → Customer; `reference_doctype` → DocType. The system shall reject the record with `Serial No is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 36 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Serial No, WHEN required fields (serial_no, item_code, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Serial No violating the rule, WHEN it is saved, THEN the system blocks with "Serial No is mandatory" |
| System Impact | table `serial_no` in service `stock`; controller `services/stock/controllers/serial_no.js` |

### ST-32: Shipment [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-32 |
| Requirement Name | Shipment |
| Module | Stock / DocType Shipment |
| Priority | P0 |
| Actor | Stock Manager, System Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/shipment.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\shipment\shipment.py` — 16 class members, 5 module functions; lifecycle hooks pending port: before_update_after_submit, on_submit, on_cancel; whitelisted: get_address_name, get_contact_name, get_company_contact |
| Description | The system shall maintain Shipment records in the Stock module. Each record shall be named per rule `SHIPMENT-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `pickup_address_name` (Address), `delivery_address_name` (Address), `value_of_goods` (Value of Goods), `pickup_date` (Pickup Date), `pickup_from` (Pickup from), `pickup_to` (Pickup to), `description_of_content` (Description of Content). References: `pickup_company` → Company; `pickup_customer` → Customer; `pickup_supplier` → Supplier; `pickup_address_name` → Address; `pickup_contact_name` → Contact; `delivery_company` → Company; `delivery_customer` → Customer; `delivery_supplier` → Supplier; `delivery_address_name` → Address; `delivery_contact_name` → Contact; `parcel_template` → Shipment Parcel Template; `amended_from` → Shipment; `incoterm` → Incoterm; `pickup_contact_person` → User. Child tables: `shipment_parcel` (Shipment Parcel); `shipment_delivery_note` (Shipment Delivery Note). The system shall reject the record with `Delivery Note required in shipment rows` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 56 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Shipment, WHEN required fields (pickup_address_name, delivery_address_name, value_of_goods) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Shipment violating the rule, WHEN it is saved, THEN the system blocks with "Delivery Note required in shipment rows"<br>- GIVEN a submitted Shipment, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `shipment` in service `stock`; controller `services/stock/controllers/shipment.js` |

### ST-33: Shipment Parcel Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-33 |
| Requirement Name | Shipment Parcel Template |
| Module | Stock / DocType Shipment Parcel Template |
| Priority | P1 |
| Actor | System Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/shipment_parcel_template.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\shipment_parcel_template\shipment_parcel_template.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Shipment Parcel Template records in the Stock module. Each record shall be named per rule `field:parcel_template_name`. Required fields: `length` (Length (cm)), `width` (Width (cm)), `height` (Height (cm)), `weight` (Weight (kg)), `parcel_template_name` (Parcel Template Name). Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Shipment Parcel Template, WHEN required fields (length, width, height) are missing, THEN the system blocks save with a validation error |
| System Impact | table `shipment_parcel_template` in service `stock`; controller `services/stock/controllers/shipment_parcel_template.js` |

### ST-34: Stock Closing Balance [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-34 |
| Requirement Name | Stock Closing Balance |
| Module | Stock / DocType Stock Closing Balance |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_closing_balance.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_closing_balance\stock_closing_balance.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Stock Closing Balance records in the Stock module. References: `item_code` → Item; `warehouse` → Warehouse; `company` → Company; `stock_uom` → UOM; `item_group` → Item Group; `stock_closing_entry` → Stock Closing Entry; `batch_no` → Batch. Business logic hooks executed on the document pipeline: validate. Data model: 25 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a valid Stock Closing Balance, WHEN saved, THEN it is persisted and readable via /api/resource/Stock Closing Balance |
| System Impact | table `stock_closing_balance` in service `stock`; controller `services/stock/controllers/stock_closing_balance.js` |

### ST-35: Stock Closing Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-35 |
| Requirement Name | Stock Closing Entry |
| Module | Stock / DocType Stock Closing Entry |
| Priority | P0 |
| Actor | System Manager, Stock User, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_closing_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_closing_entry\stock_closing_entry.py` — 34 class members, 10 module functions; lifecycle hooks pending port: before_save, on_submit, on_cancel |
| Description | The system shall maintain Stock Closing Entry records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `to_date` (To Date). References: `company` → Company; `amended_from` → Stock Closing Entry. The system shall reject the record with `Company is mandatory` when the rule fails. Reads/writes other doctypes: `Bin`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 7 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Stock Closing Entry, WHEN required fields (company, to_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Stock Closing Entry violating the rule, WHEN it is saved, THEN the system blocks with "Company is mandatory"<br>- GIVEN a submitted Stock Closing Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `stock_closing_entry` in service `stock`; controller `services/stock/controllers/stock_closing_entry.js` |

### ST-36: Stock Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-36 |
| Requirement Name | Stock Entry |
| Module | Stock / DocType Stock Entry |
| Priority | P0 |
| Actor | Stock User, Manufacturing User, Manufacturing Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_entry\stock_entry.py` — 140 class members, 14 module functions; lifecycle hooks pending port: onload, before_print, before_insert, before_validate, on_submit, on_cancel, on_update; whitelisted: make_stock_in_entry, get_work_order_details, get_uom_details, get_warehouse_details |
| Description | The system shall maintain Stock Entry records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `stock_entry_type` (Stock Entry Type), `company` (Company), `items` (Items). References: `stock_entry_type` → Stock Entry Type; `outgoing_stock_entry` → Stock Entry; `source_stock_entry` → Stock Entry; `company` → Company; `work_order` → Work Order; `purchase_order` → Purchase Order; `subcontracting_order` → Subcontracting Order; `delivery_note_no` → Delivery Note; `sales_invoice_no` → Sales Invoice; `purchase_receipt_no` → Purchase Receipt; `bom_no` → BOM; `from_warehouse` → Warehouse; `source_warehouse_address` → Address; `to_warehouse` → Warehouse; `target_warehouse_address` → Address; `supplier` → Supplier; `supplier_address` → Address; `select_print_heading` → Print Heading; `letter_head` → Letter Head; `project` → Project; `job_card` → Job Card; `amended_from` → Stock Entry; `credit_note` → Journal Entry; `pick_list` → Pick List; `asset_repair` → Asset Repair; `subcontracting_inward_order` → Subcontracting Inward Order; `cost_center` → Cost Center. Child tables: `items` (Stock Entry Detail); `additional_costs` (Landed Cost Taxes and Charges). Flags: `is_fg_conversion`, `set_posting_time`, `inspection_required`, `from_bom`, `use_multi_level_bom`, `add_to_transit`, `apply_putaway_rule`, `is_return`, `is_additional_transfer_entry`. The system shall reject the record with `Source warehouse required for ${item.item_code}` when the rule fails. The system shall reject the record with `Target warehouse required for ${item.item_code}` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 88 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Stock Entry, WHEN required fields (naming_series, stock_entry_type, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Stock Entry violating the rule, WHEN it is saved, THEN the system blocks with "Source warehouse required for ${item.item_code}"<br>- GIVEN a Stock Entry violating the rule, WHEN it is saved, THEN the system blocks with "Target warehouse required for ${item.item_code}"<br>- GIVEN a submitted Stock Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `stock_entry` in service `stock`; controller `services/stock/controllers/stock_entry.js` |

### ST-37: Stock Entry Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-37 |
| Requirement Name | Stock Entry Type |
| Module | Stock / DocType Stock Entry Type |
| Priority | P1 |
| Actor | System Manager, Manufacturing Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_entry_type.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_entry_type\stock_entry_type.py` — 16 class members, 1 module functions; lifecycle hooks pending port: on_trash |
| Description | The system shall maintain Stock Entry Type records in the Stock module. Each record shall be named per rule `Prompt`. Required fields: `purpose` (Purpose). Flags: `add_to_transit`, `batch_split`, `is_standard`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 4 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Stock Entry Type, WHEN required fields (purpose) are missing, THEN the system blocks save with a validation error |
| System Impact | table `stock_entry_type` in service `stock`; controller `services/stock/controllers/stock_entry_type.js` |

### ST-38: Stock Ledger Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-38 |
| Requirement Name | Stock Ledger Entry |
| Module | Stock / DocType Stock Ledger Entry |
| Priority | P0 |
| Actor | System Administrator |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_ledger_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_ledger_entry\stock_ledger_entry.py` — 23 class members, 2 module functions; lifecycle hooks pending port: autoname, on_submit, on_cancel |
| Description | The system shall maintain Stock Ledger Entry records in the Stock module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `item_code` → Item; `warehouse` → Warehouse; `voucher_type` → DocType; `stock_uom` → UOM; `project` → Project; `company` → Company; `serial_and_batch_bundle` → Serial and Batch Bundle. Flags: `is_cancelled`, `recalculate_rate`, `has_batch_no`, `has_serial_no`, `is_adjustment_entry`, `auto_created_serial_and_batch_bundle`. The system shall reject the record with `Item Code is mandatory` when the rule fails. The system shall reject the record with `Warehouse is mandatory` when the rule fails. The system shall reject the record with `Stock Ledger Entry requires a voucher link` when the rule fails. Business logic hooks executed on the document pipeline: validate, beforeInsert. Data model: 35 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a Stock Ledger Entry violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is mandatory"<br>- GIVEN a Stock Ledger Entry violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse is mandatory"<br>- GIVEN a Stock Ledger Entry violating the rule, WHEN it is saved, THEN the system blocks with "Stock Ledger Entry requires a voucher link"<br>- GIVEN a submitted Stock Ledger Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `stock_ledger_entry` in service `stock`; controller `services/stock/controllers/stock_ledger_entry.js` |

### ST-39: Stock Reconciliation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-39 |
| Requirement Name | Stock Reconciliation |
| Module | Stock / DocType Stock Reconciliation |
| Priority | P0 |
| Actor | Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_reconciliation.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_reconciliation\stock_reconciliation.py` — 52 class members, 14 module functions; lifecycle hooks pending port: on_update, on_submit, on_cancel; whitelisted: get_items, get_stock_balance_for, get_difference_account |
| Description | The system shall maintain Stock Reconciliation records in the Stock module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `company` (Company), `purpose` (Purpose), `posting_date` (Posting Date), `posting_time` (Posting Time), `items` (Items). References: `company` → Company; `expense_account` → Account; `cost_center` → Cost Center; `amended_from` → Stock Reconciliation; `set_warehouse` → Warehouse. Child tables: `items` (Stock Reconciliation Item). Flags: `is_made_from_valuation_comparison`, `set_posting_time`, `scan_mode`. The system shall reject the record with `Reconciliation requires item rows` when the rule fails. The system shall reject the record with `Each row needs Item Code and Warehouse` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 25 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Stock Reconciliation, WHEN required fields (naming_series, company, purpose) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Stock Reconciliation violating the rule, WHEN it is saved, THEN the system blocks with "Reconciliation requires item rows"<br>- GIVEN a Stock Reconciliation violating the rule, WHEN it is saved, THEN the system blocks with "Each row needs Item Code and Warehouse"<br>- GIVEN a submitted Stock Reconciliation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `stock_reconciliation` in service `stock`; controller `services/stock/controllers/stock_reconciliation.js` |

### ST-40: Stock Reposting Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-40 |
| Requirement Name | Stock Reposting Settings |
| Module | Stock / DocType Stock Reposting Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_reposting_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_reposting_settings\stock_reposting_settings.py` — 5 class members, 3 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain Stock Reposting Settings records in the Stock module. References: `notify_reposting_error_to_role` → Role. Flags: `limit_reposting_timeslot`, `item_based_reposting`, `enable_parallel_reposting`, `enable_separate_reposting_for_gl`, `do_not_fetch_incoming_rate_from_serial_no`, `repost_incorrect_valuation_entries`. Business logic hooks executed on the document pipeline: validate. Data model: 17 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a valid Stock Reposting Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Stock Reposting Settings |
| System Impact | table `stock_reposting_settings` in service `stock`; controller `services/stock/controllers/stock_reposting_settings.js` |

### ST-41: Stock Reservation Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-41 |
| Requirement Name | Stock Reservation Entry |
| Module | Stock / DocType Stock Reservation Entry |
| Priority | P0 |
| Actor | System Manager, Sales Manager, Purchase Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_reservation_entry.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_reservation_entry\stock_reservation_entry.py` — 54 class members, 36 module functions; lifecycle hooks pending port: before_insert, on_submit, on_update_after_submit, on_cancel; whitelisted: get_stock_reservation_entries_for_voucher |
| Description | The system shall maintain Stock Reservation Entry records in the Stock module. Each record shall be named per rule `MAT-SRE-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. References: `item_code` → Item; `warehouse` → Warehouse; `stock_uom` → UOM; `project` → Project; `company` → Company; `amended_from` → Stock Reservation Entry. Child tables: `sb_entries` (Serial and Batch Entry). Flags: `has_serial_no`, `has_batch_no`. The system shall reject the record with `Reserved Qty must be positive` when the rule fails. Reads/writes other doctypes: `Bin`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 34 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a Stock Reservation Entry violating the rule, WHEN it is saved, THEN the system blocks with "Reserved Qty must be positive"<br>- GIVEN a submitted Stock Reservation Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `stock_reservation_entry` in service `stock`; controller `services/stock/controllers/stock_reservation_entry.js` |

### ST-42: Stock Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-42 |
| Requirement Name | Stock Settings |
| Module | Stock / DocType Stock Settings |
| Priority | P2 |
| Actor | Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/stock_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\stock_settings\stock_settings.py` — 16 class members, 4 module functions; lifecycle hooks pending port: on_update; whitelisted: get_enable_stock_uom_editing |
| Description | The system shall maintain Stock Settings records in the Stock module. References: `item_group` → Item Group; `stock_uom` → UOM; `stock_auth_role` → Role; `role_allowed_to_create_edit_back_dated_transactions` → Role; `role_allowed_to_over_deliver_receive` → Role. Flags: `show_barcode_field`, `clean_description_html`, `auto_insert_price_list_rate_if_missing`, `allow_negative_stock`, `auto_indent`, `reorder_email_notify`, `use_naming_series`, `disable_serial_no_and_batch_selector`, `update_existing_price_list_rate`, `enable_stock_reservation`, `allow_partial_reservation`, `auto_create_serial_and_batch_bundle_for_outward`, `auto_reserve_serial_and_batch`, `allow_to_edit_stock_uom_qty_for_sales`, `allow_to_edit_stock_uom_qty_for_purchase`, `allow_to_edit_stock_uom_qty_for_stock_entry`, `auto_reserve_stock_for_sales_order_on_purchase`, `use_serial_batch_fields`, `do_not_update_serial_batch_on_creation_of_auto_bundle`, `allow_internal_transfer_at_arms_length_price`, `do_not_use_batchwise_valuation`, `allow_existing_serial_no`, `auto_reserve_stock`, `set_serial_and_batch_bundle_naming_based_on_naming_series`, `allow_uom_with_conversion_rate_defined_in_item`, `allow_to_make_quality_inspection_after_purchase_or_delivery`, `validate_material_transfer_warehouses`, `allow_negative_stock_for_batch`, `enable_serial_and_batch_no_for_item`, `use_inline_serial_batch_editor`, `auto_map_raw_materials_to_finished_goods`. Business logic hooks executed on the document pipeline: validate. Data model: 81 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a valid Stock Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Stock Settings |
| System Impact | table `stock_settings` in service `stock`; controller `services/stock/controllers/stock_settings.js` |

### ST-43: UOM Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-43 |
| Requirement Name | UOM Category |
| Module | Stock / DocType UOM Category |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/uom_category.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\uom_category\uom_category.py` — 0 class members, 0 module functions |
| Description | The system shall maintain UOM Category records in the Stock module. Each record shall be named per rule `field:category_name`. Required fields: `category_name` (Category Name). The system shall reject the record with `Category Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 1 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new UOM Category, WHEN required fields (category_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a UOM Category violating the rule, WHEN it is saved, THEN the system blocks with "Category Name is mandatory" |
| System Impact | table `uom_category` in service `stock`; controller `services/stock/controllers/uom_category.js` |

### ST-44: Warehouse [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-44 |
| Requirement Name | Warehouse |
| Module | Stock / DocType Warehouse |
| Priority | P1 |
| Actor | Item Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/warehouse.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\warehouse\warehouse.py` — 22 class members, 7 module functions; lifecycle hooks pending port: onload, on_update, on_trash; whitelisted: get_children, add_node, convert_to_group_or_ledger |
| Description | The system shall maintain Warehouse records in the Stock module. Records shall form a nested-set tree (lft/rgt); a node may not be its own parent. Required fields: `warehouse_name` (Warehouse Name), `company` (Company). References: `company` → Company; `account` → Account; `parent_warehouse` → Warehouse; `old_parent` → Warehouse; `warehouse_type` → Warehouse Type; `default_in_transit_warehouse` → Warehouse; `customer` → Customer. Flags: `is_group`, `disabled`, `is_rejected_warehouse`. The system shall reject the record with `Warehouse cannot be its own parent` when the rule fails. The system shall reject the record with `Parent ${doc.parent_warehouse} is not a group` when the rule fails. The system shall reject the record with `Parent Warehouse must belong to the same Company` when the rule fails. Reads/writes other doctypes: `Company`, `Warehouse`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 35 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a new Warehouse, WHEN required fields (warehouse_name, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Warehouse violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse cannot be its own parent"<br>- GIVEN a Warehouse violating the rule, WHEN it is saved, THEN the system blocks with "Parent ${doc.parent_warehouse} is not a group"<br>- GIVEN a Warehouse violating the rule, WHEN it is saved, THEN the system blocks with "Parent Warehouse must belong to the same Company" |
| System Impact | table `warehouse` in service `stock`; controller `services/stock/controllers/warehouse.js` |

### ST-45: Warehouse Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ST-45 |
| Requirement Name | Warehouse Type |
| Module | Stock / DocType Warehouse Type |
| Priority | P1 |
| Actor | System Manager, Item Manager, Stock Manager |
| Source | ERPNext Stock module — doctype spec `stock/doctypes/warehouse_type.json` + ported controller |
| Python Source | `erpnext\erpnext\stock\doctype\warehouse_type\warehouse_type.py` — 1 class members, 0 module functions; lifecycle hooks pending port: on_trash |
| Description | The system shall maintain Warehouse Type records in the Stock module. Each record shall be named per rule `Prompt`. The system shall reject the record with `Warehouse Type required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 1 spec fields — see Data Model §Stock. |
| Acceptance Criteria | - GIVEN a Warehouse Type violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse Type required" |
| System Impact | table `warehouse_type` in service `stock`; controller `services/stock/controllers/warehouse_type.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Company Restriction** (`company_restriction`) — child rows
- **Delivery Note Item** (`delivery_note_item`) — child rows
- **Delivery Stop** (`delivery_stop`) — child rows
- **Item Attribute Value** (`item_attribute_value`) — child rows
- **Item Barcode** (`item_barcode`) — child rows
- **Item Customer Detail** (`item_customer_detail`) — For the convenience of customers, these codes can be used in print formats like Invoices and Delivery Notes
- **Item Default** (`item_default`) — child rows
- **Item Lead Time Supplier** (`item_lead_time_supplier`) — child rows
- **Item Quality Inspection Parameter** (`item_quality_inspection_parameter`) — child rows
- **Item Reorder** (`item_reorder`) — child rows
- **Item Supplier** (`item_supplier`) — child rows
- **Item Tax** (`item_tax`) — child rows
- **Item Variant** (`item_variant`) — child rows
- **Item Variant Attribute** (`item_variant_attribute`) — child rows
- **Item Website Specification** (`item_website_specification`) — Table for Item that will be shown in Web Site
- **Landed Cost Item** (`landed_cost_item`) — child rows
- **Landed Cost Purchase Receipt** (`landed_cost_purchase_receipt`) — child rows
- **Landed Cost Taxes and Charges** (`landed_cost_taxes_and_charges`) — child rows
- **Landed Cost Vendor Invoice** (`landed_cost_vendor_invoice`) — child rows
- **Material Request Item** (`material_request_item`) — child rows
- **Packed Item** (`packed_item`) — child rows
- **Packing Slip Item** (`packing_slip_item`) — child rows
- **Pick List Item** (`pick_list_item`) — child rows
- **Price List Country** (`price_list_country`) — child rows
- **Purchase Receipt Item** (`purchase_receipt_item`) — child rows
- **Quality Inspection Reading** (`quality_inspection_reading`) — child rows
- **Serial and Batch Entry** (`serial_and_batch_entry`) — child rows
- **Shipment Delivery Note** (`shipment_delivery_note`) — child rows
- **Shipment Parcel** (`shipment_parcel`) — child rows
- **Stock Entry Detail** (`stock_entry_detail`) — child rows
- **Stock Reconciliation Item** (`stock_reconciliation_item`) — child rows
- **UOM Conversion Detail** (`uom_conversion_detail`) — child rows
- **Variant Field** (`variant_field`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart Source** (2):

- Stock Value by Item Group
- Warehouse wise Stock Value

**Dashboard Chart** (6):

- Delivery Trends
- Item Shortage Summary
- Oldest Items
- Purchase Receipt Trends
- Stock Value by Item Group
- Warehouse wise Stock Value

**Insights Workbook** (1):

- Stock

**Module Onboarding** (1):

- Keep track of your stock

**Number Card** (3):

- Total Active Items
- Total Stock Value
- Total Warehouses

**Page** (3):

- Stock Summary
- Valuation Rate Breakdown
- Warehouse Capacity Summary

**Print Format** (7):

- Delivery Note Bordered
- Delivery Note Classic
- Delivery Note Modern
- Delivery Note Modern with Images
- Pick List
- Purchase Receipt Serial and Batch Bundle Print
- Warehouse Stock Summary

**Report** (54):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Available Batch Report | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Available Serial No | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Batch Item Expiry Status | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Batch Split Tree | Script Report | Batch | .py script | Stock User, Stock Manager, Manufacturing User, Manufacturing Manager | not ported |
| Batch-Wise Balance History | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| BOM Search | Script Report | BOM | .py script | Manufacturing Manager, Manufacturing User | not ported |
| COGS By Item Group | Script Report | GL Entry | .py script | Accounts User, Accounts Manager, Auditor | not ported |
| Delayed Item Report | Script Report | Delivery Note | .py script | Accounts User, Sales User, Stock Manager, Stock User, Maintenance User | not ported |
| Delayed Order Report | Script Report | Delivery Note | .py script | Accounts User, Sales User, Stock Manager, Stock User, Maintenance User | not ported |
| Delivery Note Trends | Script Report | Delivery Note | .py script | Stock User, Stock Manager, Sales User, Accounts User | not ported |
| FIFO Queue vs Qty After Transaction Comparison | Script Report | Stock Ledger Entry | .py script | Administrator | not ported |
| Incorrect Balance Qty After Transaction | Script Report | Stock Ledger Entry | .py script | Stock User, Stock Manager, Purchase User | not ported |
| Incorrect Serial and Batch Bundle | Script Report | Serial and Batch Bundle | .py script | Stock User, Purchase Manager, Delivery Manager, System Manager, Delivery User, Manufacturing User, Purchase User, Stock Manager, Manufacturing Manager, Maintenance User | not ported |
| Incorrect Serial No Valuation | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager, Accounts User, Stock Manager | not ported |
| Incorrect Stock Value Report | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Item Balance (Simple) | Script Report | Bin | .py script | Sales User, Purchase User, Stock User | not ported |
| Item Price Stock | Script Report | Item | .py script | Item Manager, Stock Manager, Stock User, Sales User, Purchase User, Maintenance User, Accounts User, Manufacturing User | not ported |
| Item Prices | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Item Shortage Report | Script Report | Bin | .py script | Sales User, Purchase User, Stock User | not ported |
| Item Variant Details | Script Report | Item | .py script | Maintenance User, Accounts User, Stock User, Stock Manager, Purchase User, Sales User, Manufacturing User, Item Manager | not ported |
| Item Where Used | Script Report | Item | .py script | Stock User, Stock Manager, Manufacturing User, Manufacturing Manager, Item Manager | not ported |
| Item Wise Consumption | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Item-wise Price List Rate | Report Builder | Item Price | meta | Sales Master Manager, Purchase Master Manager | not ported |
| Items To Be Requested | Script Report | Material Request | .py script | Purchase Manager, Stock Manager, Stock User, Purchase User | not ported |
| Itemwise Recommended Reorder Level | Script Report | Item | .py script | Item Manager, Stock Manager, Stock User, Sales User, Purchase User, Maintenance User, Accounts User, Manufacturing User | not ported |
| Landed Cost Report | Script Report | Landed Cost Voucher | .py script | Stock Manager, Stock User, Purchase Manager, Purchase User | not ported |
| Material Requests for which Supplier Quotations are not created | Query Report | Material Request | SQL query | Purchase Manager, Stock Manager, Stock User, Purchase User | not ported |
| Negative Batch Report | Script Report | Serial and Batch Bundle | .py script | System Manager, Purchase User, Purchase Manager, Stock User, Stock Manager, Delivery User, Delivery Manager, Manufacturing User, Manufacturing Manager | not ported |
| Product Bundle Balance | Script Report | Stock Ledger Entry | .py script | Stock User | not ported |
| Purchase Receipt Trends | Script Report | Purchase Receipt | .py script | Stock Manager, Stock User, Purchase User, Accounts User | not ported |
| Requested Items To Be Transferred | Query Report | Stock Entry | SQL query | Stock User, Manufacturing User, Manufacturing Manager, Stock Manager | not ported |
| Reserved Stock | Script Report | Stock Reservation Entry | .py script | System Manager, Stock Manager, Stock User, Sales Manager, Sales User, Purchase Manager, Purchase User | not ported |
| Serial and Batch Summary | Script Report | Serial and Batch Bundle | .py script | System Manager, Sales User, Purchase User, Stock User, Maintenance User | not ported |
| Serial and Batch Wise Stock Balance | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Serial No and Batch Traceability | Script Report | Serial and Batch Bundle | .py script | System Manager, Purchase User, Purchase Manager, Stock User, Stock Manager, Delivery User, Delivery Manager, Manufacturing User, Manufacturing Manager | not ported |
| Serial No Ledger | Script Report | Stock Ledger Entry | .py script | Stock User, Purchase User, Sales User | not ported |
| Serial No Service Contract Expiry | Report Builder | Serial No | meta | Item Manager, Stock Manager, Stock User | not ported |
| Serial No Status | Report Builder | Serial No | meta | Item Manager, Stock Manager, Stock User | not ported |
| Serial No Warranty Expiry | Report Builder | Serial No | meta | Item Manager, Stock Manager, Stock User | not ported |
| Stock Ageing | Script Report | Item | .py script | Item Manager, Stock Manager, Stock User, Sales User, Purchase User, Maintenance User, Accounts User, Manufacturing User | not ported |
| Stock Analytics | Script Report | Stock Entry | .py script | Manufacturing Manager, Stock Manager, Stock User, Manufacturing User | not ported |
| Stock and Account Value Comparison | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Stock Balance | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Stock Ledger | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |
| Stock Ledger Entries of Cancelled Vouchers | Script Report | Stock Ledger Entry | .py script | Stock Manager, System Manager | not ported |
| Stock Ledger Invariant Check | Script Report | Stock Ledger Entry | .py script | System Manager | not ported |
| Stock Ledger Variance | Script Report | Stock Ledger Entry | .py script |  | not ported |
| Stock Projected Qty | Script Report | Item | .py script | Item Manager, Stock Manager, Stock User, Sales User, Purchase User, Maintenance User, Accounts User, Manufacturing User | not ported |
| Stock Qty vs Batch Qty | Script Report | Item | .py script | Item Manager | not ported |
| Stock Qty vs Serial No Count | Script Report | Item | .py script | Stock Manager, Stock User | not ported |
| Stock Valuation Comparison | Script Report | Stock Ledger Entry | .py script | Stock Manager, Accounts Manager | not ported |
| Total Stock Summary | Script Report | Stock Entry | .py script | Stock User, Manufacturing User, Manufacturing Manager, Stock Manager | not ported |
| Warehouse wise Item Balance Age and Value | Script Report | Stock Ledger Entry | .py script | Accounts Manager, Stock User, Stock Manager, Sales User | not ported |
| Warehouse Wise Stock Balance | Script Report | Stock Ledger Entry | .py script | Stock User, Accounts Manager | not ported |

**Sidebar** (1):

- Stock

**Workspace** (1):

- Stock

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `stock/expected_valuation.py` | 25 | — |
| `stock/get_item_details.py` | 92 | get_item_tax_info, get_item_tax_map, get_pos_profile, get_conversion_factor, get_projected_qty, get_bin_details, get_batch_qty, get_default_bom, get_valuation_rate, get_serial_no |
| `stock/reorder_item.py` | 13 | — |
| `stock/stock_balance.py` | 13 | — |
| `stock/stock_ledger_audit.py` | 2 | — |
| `stock/stock_ledger.py` | 78 | — |
| `stock/utils.py` | 42 | get_stock_balance, get_latest_stock_qty, get_incoming_rate, scan_barcode |
| `stock/valuation_adjustment.py` | 17 | — |
| `stock/valuation.py` | 2 | — |
