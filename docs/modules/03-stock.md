# Module 3: Stock

**78 DocTypes** — 45 standalone, 33 child tables.

## Functional Requirements

Inventory: Items (variants, barcodes, reorder levels, UOM), item prices + price lists + attribute values, warehouses + bins, stock ledger entries (SLE) with moving-average and FIFO valuation, serial numbers + batch + serial/batch bundles, stock entries (receipt/issue/transfer/manufacture/repack), delivery notes, purchase receipts, material requests, pick lists, shipment parcels, stock reservations, stock reconciliation + repost valuation, landed cost vouchers + additional costs, quality inspections, stock settings + UOM replacement.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Batch | doc | `hash` | stock | ✓ |
| Bin | doc | `hash` | stock | ✓ |
| Company Restriction | child | `auto` | stock | — |
| Customs Tariff Number | doc | `field:tariff_number` | stock | ✓ |
| Delivery Note | submittable | `naming_series:` | stock | ✓ |
| Delivery Note Item | child | `hash` | stock | — |
| Delivery Settings | single | `auto` | stock | ✓ |
| Delivery Stop | child | `auto` | stock | — |
| Delivery Trip | submittable | `naming_series:` | stock | ✓ |
| Inventory Dimension | doc | `field:dimension_name` | stock | ✓ |
| Item | doc | `field:item_code` | stock | ✓ |
| Item Alternative | doc | `auto` | stock | ✓ |
| Item Attribute | doc | `field:attribute_name` | stock | ✓ |
| Item Attribute Value | child | `auto` | stock | — |
| Item Barcode | child | `hash` | stock | — |
| Item Customer Detail | child | `hash` | stock | — |
| Item Default | child | `auto` | stock | — |
| Item Lead Time | doc | `field:item_code` | stock | ✓ |
| Item Lead Time Supplier | child | `auto` | stock | — |
| Item Manufacturer | doc | `auto` | stock | ✓ |
| Item Price | doc | `hash` | stock | ✓ |
| Item Quality Inspection Parameter | child | `hash` | stock | — |
| Item Reorder | child | `hash` | stock | — |
| Item Standard Cost | submittable | `naming_series:` | stock | ✓ |
| Item Supplier | child | `auto` | stock | — |
| Item Tax | child | `auto` | stock | — |
| Item Variant | child | `auto` | stock | — |
| Item Variant Attribute | child | `auto` | stock | — |
| Item Variant Settings | single | `auto` | stock | ✓ |
| Item Website Specification | child | `auto` | stock | — |
| Landed Cost Item | child | `auto` | stock | — |
| Landed Cost Purchase Receipt | child | `auto` | stock | — |
| Landed Cost Taxes and Charges | child | `auto` | stock | — |
| Landed Cost Vendor Invoice | child | `auto` | stock | — |
| Landed Cost Voucher | submittable | `naming_series:` | stock | ✓ |
| Manufacturer | doc | `field:short_name` | stock | ✓ |
| Material Request | submittable | `naming_series:` | stock | ✓ |
| Material Request Item | child | `hash` | stock | — |
| Packed Item | child | `auto` | stock | — |
| Packing Slip | submittable | `MAT-PAC-.YYYY.-.#####` | stock | ✓ |
| Packing Slip Item | child | `hash` | stock | — |
| Pick List | submittable | `naming_series:` | stock | ✓ |
| Pick List Item | child | `auto` | stock | — |
| Price List | doc | `field:price_list_name` | stock | ✓ |
| Price List Country | child | `auto` | stock | — |
| Purchase Receipt | submittable | `naming_series:` | stock | ✓ |
| Purchase Receipt Item | child | `hash` | stock | — |
| Putaway Rule | doc | `PUT-.####` | stock | ✓ |
| Quality Inspection | submittable | `naming_series:` | stock | ✓ |
| Quality Inspection Parameter | doc | `field:parameter` | stock | ✓ |
| Quality Inspection Parameter Group | doc | `field:group_name` | stock | ✓ |
| Quality Inspection Reading | child | `hash` | stock | — |
| Quality Inspection Template | doc | `field:quality_inspection_template_name` | stock | ✓ |
| Quick Stock Balance | single | `auto` | stock | ✓ |
| Repost Item Valuation | submittable | `hash` | stock | ✓ |
| Serial and Batch Bundle | submittable | `hash` | stock | ✓ |
| Serial and Batch Entry | child | `auto` | stock | — |
| Serial No | doc | `hash` | stock | ✓ |
| Shipment | submittable | `SHIPMENT-.#####` | stock | ✓ |
| Shipment Delivery Note | child | `auto` | stock | — |
| Shipment Parcel | child | `auto` | stock | — |
| Shipment Parcel Template | doc | `field:parcel_template_name` | stock | ✓ |
| Stock Closing Balance | doc | `auto` | stock | ✓ |
| Stock Closing Entry | submittable | `naming_series:` | stock | ✓ |
| Stock Entry | submittable | `naming_series:` | stock | ✓ |
| Stock Entry Detail | child | `hash` | stock | — |
| Stock Entry Type | doc | `Prompt` | stock | ✓ |
| Stock Ledger Entry | submittable | `hash` | stock | ✓ |
| Stock Reconciliation | submittable | `naming_series:` | stock | ✓ |
| Stock Reconciliation Item | child | `auto` | stock | — |
| Stock Reposting Settings | single | `auto` | stock | ✓ |
| Stock Reservation Entry | submittable | `MAT-SRE-.YYYY.-.#####` | stock | ✓ |
| Stock Settings | single | `auto` | stock | ✓ |
| UOM Category | doc | `field:category_name` | stock | ✓ |
| UOM Conversion Detail | child | `hash` | stock | — |
| Variant Field | child | `auto` | stock | — |
| Warehouse | doc | `auto` | stock | ✓ |
| Warehouse Type | doc | `Prompt` | stock | ✓ |

---

### Batch

*standalone · tracked · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`
- A group of units of an item made or received together.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 2 | `batch_id` | Batch No | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `item` | Item | Link | Item | ✓ |  |  |  |  |  |
| 4 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 5 | `parent_batch` | Parent Batch | Link | Batch |  |  |  |  |  |  |
| 6 | `manufacturing_date` | Manufacturing Date | Date |  |  |  |  |  |  |  |
| 7 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `expiry_date` | Expiry Date | Date |  |  |  |  |  |  |  |
| 9 | `source` | Source | Section Break |  |  |  |  |  |  |  |
| 10 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 11 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `reference_doctype` | Source Document Type | Link | DocType |  |  |  |  |  |  |
| 13 | `reference_name` | Source Document Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 14 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `description` | Batch Description | Small Text |  |  |  |  |  |  |  |
| 16 | `sb_batch` | Batch Details | Section Break |  |  |  |  |  |  |  |
| 17 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 18 | `batch_qty` | Batch Quantity | Float |  |  |  | ✓ |  |  |  |
| 19 | `stock_uom` | Batch UOM | Link | UOM |  |  |  |  |  |  |
| 20 | `manufacturing_section` | Manufacturing | Section Break |  |  |  |  |  |  |  |
| 21 | `qty_to_produce` | Qty To Produce | Float |  |  |  |  |  |  |  |
| 22 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `produced_qty` | Produced Qty | Float |  |  |  |  |  |  |  |
| 24 | `use_batchwise_valuation` | Use Batch-wise Valuation | Check |  |  | 0 |  |  |  |  |
| 25 | `column_break_xrll` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `allow_negative_stock_for_batch` | Allow Negative Stock for Batch | Check |  |  | 0 |  |  |  | If enabled, the system will allow negative stock entries for this batch, overriding the 'Allow negative stock for Batch' setting in Stock Settings. This may lead to incorrect valuation rates, so it is recommended to avoid using this option. |

- **Ported logic** (`services/stock/controllers/batch.js`): hooks [autoname, validate]

### Bin

*standalone · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 2 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `reserved_qty` | Reserved Qty | Float |  |  | 0.00 | ✓ |  |  |  |
| 4 | `actual_qty` | Actual Qty | Float |  |  | 0.00 | ✓ |  |  |  |
| 5 | `ordered_qty` | Ordered Qty | Float |  |  | 0.00 | ✓ |  |  |  |
| 6 | `indented_qty` | Requested Qty | Float |  |  | 0.00 |  |  |  |  |
| 7 | `planned_qty` | Planned Qty | Float |  |  |  |  |  |  |  |
| 8 | `projected_qty` | Projected Qty | Float |  |  |  |  |  |  |  |
| 9 | `reserved_qty_for_production` | Reserved Qty for Production | Float |  |  |  |  |  |  |  |
| 10 | `reserved_qty_for_sub_contract` | Reserved Qty for Subcontract | Float |  |  |  |  |  |  |  |
| 11 | `stock_uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 12 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 13 | `valuation_rate` | Valuation Rate | Float |  |  |  |  |  |  |  |
| 14 | `stock_value` | Stock Value | Float |  |  |  |  |  |  |  |
| 15 | `reserved_qty_for_production_plan` | Reserved Qty for Production Plan | Float |  |  |  |  |  |  |  |
| 16 | `section_break_stag` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_yreo` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `column_break_xn5j` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `section_break_pmrs` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `column_break_0slj` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `reserved_stock` | Reserved Stock | Float |  |  | 0 |  |  |  |  |
| 22 | `item_and_warehouse_section` | Item and Warehouse | Section Break |  |  |  |  |  |  |  |
| 23 | `available__future_inventory_section` | Available / Future Inventory | Section Break |  |  |  |  |  |  |  |
| 24 | `column_break_sbzf` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `reserved_inventory_section` | Reserved Inventory | Section Break |  |  |  |  |  |  |  |
| 26 | `column_break_qwho` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/bin.js`): hooks [autoname, validate]

### Customs Tariff Number

*standalone · tracked — module Stock, service `stock`*
- **Naming:** `field:tariff_number`
- The tariff code an item is declared under at customs.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tariff_number` | Tariff Number | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Data |  |  |  | ✓ |  |  |  |

- **Ported logic** (`services/stock/controllers/customs_tariff_number.js`): hooks [autoname, validate]

### Delivery Note

*standalone · submittable · tracked · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Items shipped to a customer.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MAT-DN-.YYYY.- MAT-DN-RET-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 3 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 4 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `amended_from` | Amended From | Link | Delivery Note |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `posting_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 8 | `posting_time` | Posting Time | Time |  | ✓ | Now |  |  |  |  |
| 9 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 10 | `is_return` | Is Return | Check |  |  | 0 |  |  |  |  |
| 11 | `issue_credit_note` | Issue Credit Note | Check |  |  | 0 |  |  |  |  |
| 12 | `return_against` | Return Against Delivery Note | Link | Delivery Note |  |  |  |  |  |  |
| 13 | `customer_po_details` | Customer PO Details | Section Break |  |  |  |  |  |  |  |
| 14 | `po_no` | Customer's Purchase Order No | Small Text |  |  |  |  |  |  |  |
| 15 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `po_date` | Customer's Purchase Order Date | Date |  |  |  |  |  |  |  |
| 17 | `contact_info` | Billing Address | Section Break | fa fa-bullhorn |  |  |  |  |  |  |
| 18 | `shipping_address_name` | Shipping Address | Link | Address |  |  |  |  |  |  |
| 19 | `shipping_address` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 20 | `shipping_contact_person` | Shipping Contact Person | Link | Contact |  |  |  |  |  |  |
| 21 | `shipping_contact_display` | Shipping Contact | Small Text |  |  |  |  |  |  |  |
| 22 | `shipping_contact_mobile` | Shipping Contact Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 23 | `shipping_contact_email` | Shipping Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 24 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 25 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 26 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  | ✓ |  |
| 27 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 28 | `col_break21` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `customer_address` | Billing Address Name | Link | Address |  |  |  |  |  |  |
| 30 | `tax_id` | Tax Id | Data |  |  |  |  |  |  |  |
| 31 | `address_display` | Billing Address | Text Editor |  |  |  |  |  |  |  |
| 32 | `company_address` | Company Address Name | Link | Address |  |  |  |  |  |  |
| 33 | `company_address_display` | Company Address | Text Editor |  |  |  |  |  |  |  |
| 34 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 35 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 36 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which customer's currency is converted to company's base currency |
| 37 | `col_break23` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `selling_price_list` | Price List | Link | Price List | ✓ |  |  |  |  |  |
| 39 | `price_list_currency` | Price List Currency | Link | Currency | ✓ |  |  |  |  |  |
| 40 | `plc_conversion_rate` | Price List Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which Price list currency is converted to company's base currency |
| 41 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 42 | `set_warehouse` | Set Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 43 | `col_break_warehouse` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `items_section` | Items | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 45 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 46 | `items` | Delivery Note Item | Table | Delivery Note Item | ✓ |  |  |  |  |  |
| 47 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 48 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 49 | `packing_list` | Packing List | Section Break | fa fa-suitcase |  |  |  |  |  |  |
| 50 | `packed_items` | Packed Items | Table | Packed Item |  |  |  |  |  |  |
| 51 | `product_bundle_help` | Product Bundle Help | HTML |  |  |  |  |  |  |  |
| 52 | `section_break_31` |  | Section Break |  |  |  |  |  |  |  |
| 53 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 54 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 55 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 56 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 58 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 59 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 60 | `taxes_section` | Taxes and Charges | Section Break | fa fa-money |  |  |  |  |  |  |
| 61 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 62 | `column_break_39` |  | Column Break |  |  |  |  |  |  |  |
| 63 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 64 | `section_break_41` |  | Section Break |  |  |  |  |  |  |  |
| 65 | `taxes_and_charges` | Sales Taxes and Charges Template | Link | Sales Taxes and Charges Template |  |  |  |  |  |  |
| 66 | `taxes` | Sales Taxes and Charges | Table | Sales Taxes and Charges |  |  |  |  |  |  |
| 67 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 68 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 69 | `section_break_44` |  | Section Break |  |  |  |  |  |  |  |
| 70 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 71 | `column_break_47` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 73 | `section_break_49` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 74 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 75 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 76 | `column_break_51` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 78 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 79 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 80 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 81 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 82 | `base_in_words` | In Words | Data |  |  |  |  |  |  | In Words will be visible once you save the Delivery Note. |
| 83 | `column_break3` |  | Column Break |  |  |  |  |  |  |  |
| 84 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 85 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 86 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 87 | `in_words` | In Words | Data |  |  |  |  |  |  | In Words (Export) will be visible once you save the Delivery Note. |
| 88 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 89 | `terms` | Terms and Conditions Details | Text Editor |  |  |  |  |  |  |  |
| 90 | `transporter_info` | Transporter Info | Section Break | fa fa-truck |  |  |  |  |  |  |
| 91 | `transporter` | Transporter | Link | Supplier |  |  |  |  |  |  |
| 92 | `driver` | Driver | Link | Driver |  |  |  |  |  |  |
| 93 | `lr_no` | Transport Receipt No | Data |  |  |  |  |  |  |  |
| 94 | `vehicle_no` | Vehicle No | Data |  |  |  |  |  |  |  |
| 95 | `col_break34` |  | Column Break |  |  |  |  |  |  |  |
| 96 | `transporter_name` | Transporter Name | Data |  |  |  |  |  |  |  |
| 97 | `driver_name` | Driver Name | Data |  |  |  |  |  |  |  |
| 98 | `lr_date` | Transport Receipt Date | Date |  |  | Today |  |  |  |  |
| 99 | `more_info` | Additional Info | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 100 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 101 | `column_break5` |  | Column Break |  |  |  |  |  |  |  |
| 102 | `per_billed` | % Amount Billed | Percent |  |  |  | ✓ |  |  |  |
| 103 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  | ✓ |  |
| 104 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 105 | `printing_details` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 106 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 107 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 108 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 109 | `column_break_88` |  | Column Break |  |  |  |  |  |  |  |
| 110 | `print_without_amount` | Print Without Amount | Check |  |  | 0 |  |  |  |  |
| 111 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 112 | `section_break_83` | Status | Section Break |  |  |  |  |  |  |  |
| 113 | `status` | Status | Select |  Draft To Bill Partially Billed Completed Return Return Issued Cancelled Closed | ✓ | Draft | ✓ |  |  |  |
| 114 | `per_installed` | % Installed | Percent |  |  |  |  |  |  |  |
| 115 | `installation_status` | Installation Status | Select |  |  |  |  |  | ✓ |  |
| 116 | `column_break_89` |  | Column Break |  |  |  |  |  |  |  |
| 117 | `excise_page` | Excise Page Number | Data |  |  |  |  |  | ✓ |  |
| 118 | `instructions` | Instructions | Text |  |  |  |  |  |  |  |
| 119 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 120 | `sales_team_section_break` | Commission | Section Break | fa fa-group |  |  |  |  |  |  |
| 121 | `sales_partner` | Sales Partner | Link | Sales Partner |  |  |  |  |  |  |
| 122 | `column_break7` |  | Column Break |  |  |  |  |  |  |  |
| 123 | `commission_rate` | Commission Rate (%) | Float |  |  |  |  |  |  |  |
| 124 | `total_commission` | Total Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 125 | `section_break1` | Sales Team | Section Break |  |  |  |  |  |  |  |
| 126 | `sales_team` | Sales Team | Table | Sales Team |  |  |  |  |  |  |
| 127 | `is_internal_customer` | Is Internal Customer | Check |  |  | 0 |  |  |  |  |
| 128 | `inter_company_reference` | Inter Company Reference | Link | Purchase Receipt |  |  |  |  |  |  |
| 129 | `per_returned` | % Returned | Percent |  |  |  | ✓ |  |  |  |
| 130 | `set_target_warehouse` | Set Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 131 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  | Company which internal customer represents. |
| 132 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 133 | `dispatch_address_name` | Dispatch Address Name | Link | Address |  |  |  |  |  |  |
| 134 | `dispatch_address` | Dispatch Address | Text Editor |  |  |  |  |  |  |  |
| 135 | `amount_eligible_for_commission` | Amount Eligible for Commission | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 136 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 137 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 138 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 139 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 140 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 141 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 142 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 143 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 144 | `section_break_30` |  | Section Break |  |  |  |  |  |  |  |
| 145 | `column_break_35` |  | Column Break |  |  |  |  |  |  |  |
| 146 | `column_break_43` |  | Column Break |  |  |  |  |  |  |  |
| 147 | `shipping_address_section` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 148 | `column_break_95` |  | Column Break |  |  |  |  |  |  |  |
| 149 | `company_address_section` | Company Address | Section Break |  |  |  |  |  |  |  |
| 150 | `column_break_101` |  | Column Break |  |  |  |  |  |  |  |
| 151 | `column_break_112` |  | Column Break |  |  |  |  |  |  |  |
| 152 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 153 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 154 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 155 | `delivery_trip` | Delivery Trip | Link | Delivery Trip |  |  |  |  |  |  |
| 156 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 157 | `utm_content` | Content | Data |  |  |  |  |  |  |  |
| 158 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 159 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 160 | `company_contact_person` | Company Contact Person | Link | Contact |  |  |  |  |  |  |
| 161 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 162 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 163 | `utm_analytics_section` | UTM Analytics | Section Break |  |  |  |  |  |  |  |
| 164 | `column_break_neoj` |  | Column Break |  |  |  |  |  |  |  |
| 165 | `totals_section` | Totals | Section Break | fa fa-money |  |  |  |  |  |  |
| 166 | `base_totals_section` | Totals (Company Currency) | Section Break | Company:company:default_currency |  |  |  |  |  |  |
| 167 | `column_break_ydwe` |  | Column Break |  |  |  |  |  |  |  |
| 168 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 169 | `title` | Title | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/delivery_note.js`): hooks [validate, onSubmit, onCancel]

### Delivery Settings

*standalone · single · tracked — module Stock, service `stock`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Delivery Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sb_dispatch` | Dispatch Settings | Section Break |  |  |  |  |  |  |  |
| 2 | `dispatch_template` | Dispatch Notification Template | Link | Email Template |  |  |  |  |  |  |
| 3 | `dispatch_attachment` | Dispatch Notification Attachment | Link | Print Format |  |  |  |  |  | Leave blank to use the standard Delivery Note format |
| 4 | `send_with_attachment` | Send with Attachment | Check |  |  | 0 |  |  |  |  |
| 5 | `cb_delivery` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `stop_delay` | Delay between Delivery Stops | Int |  |  |  |  |  |  | In minutes |

- **Ported logic** (`services/stock/controllers/delivery_settings.js`): hooks [validate]

### Delivery Trip

*standalone · submittable · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- A vehicle's route to deliver to several customers.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fulfillment User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MAT-DT-.YYYY.- |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `email_notification_sent` | Initial Email Notification Sent | Check |  |  | 0 |  |  |  |  |
| 5 | `section_break_3` | Delivery Details | Section Break |  |  |  |  |  |  |  |
| 6 | `driver` | Driver | Link | Driver |  |  |  |  |  |  |
| 7 | `driver_name` | Driver Name | Data |  |  |  | ✓ |  |  |  |
| 8 | `total_distance` | Total Estimated Distance | Float |  |  |  |  |  |  |  |
| 9 | `uom` | Distance UOM | Link | UOM |  |  |  |  |  |  |
| 10 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `vehicle` | Vehicle | Link | Vehicle | ✓ |  |  |  |  |  |
| 12 | `departure_time` | Departure Time | Datetime |  | ✓ |  | ✓ |  |  |  |
| 13 | `delivery_service_stops` | Delivery Stops | Section Break |  |  |  |  |  |  |  |
| 14 | `delivery_stops` | Delivery Stop | Table | Delivery Stop | ✓ |  |  |  |  |  |
| 15 | `calculate_arrival_time` | Calculate Estimated Arrival Times | Button |  |  |  |  |  |  | Use Google Maps Direction API to calculate estimated arrival times |
| 16 | `optimize_route` | Optimize Route | Button |  |  |  |  |  |  | Use Google Maps Direction API to optimize route |
| 17 | `section_break_15` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `status` | Status | Select | Draft Scheduled In Transit Completed Cancelled |  |  |  |  |  |  |
| 19 | `cb_more_info` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `amended_from` | Amended From | Link | Delivery Trip |  |  |  |  |  |  |
| 21 | `driver_address` | Driver Address | Link | Address |  |  |  |  |  |  |
| 22 | `driver_email` | Driver Email | Data |  |  |  |  |  |  |  |
| 23 | `employee` | Employee | Link | Employee |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/delivery_trip.js`): hooks [validate, onSubmit, onCancel]

### Inventory Dimension

*standalone · naming:By fieldname — module Stock, service `stock`*
- **Naming:** `field:dimension_name`
- An extra way to tag stock, like a rack or bin.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `dimension_details_tab` | Dimension Details | Tab Break |  |  |  |  |  |  |  |
| 2 | `reference_document` | Reference Document | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `dimension_name` | Dimension Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 4 | `applicable_for_documents_tab` | Applicable For | Tab Break |  |  |  |  |  |  |  |
| 5 | `document_type` | Apply to Document | Link | DocType |  |  |  |  |  |  |
| 6 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `istable` |  Is Child Table | Check |  |  | 0 |  |  | ✓ |  |
| 8 | `condition` | Conditional Rule | Code |  |  |  |  |  |  |  |
| 9 | `apply_to_all_doctypes` | Apply to All Inventory Documents | Check |  |  | 1 |  |  |  |  |
| 10 | `target_fieldname` | Target Fieldname (Stock Ledger Entry) | Data |  |  |  |  |  |  |  |
| 11 | `source_fieldname` | Source Fieldname | Data |  |  |  |  |  |  |  |
| 12 | `field_mapping_section` | Field Mapping | Section Break |  |  |  |  |  | ✓ |  |
| 13 | `type_of_transaction` | Type of Transaction | Select |  Inward Outward Both |  |  |  |  |  |  |
| 14 | `html_19` |  | HTML | <table class="table table-bordered table-condensed"> <thead>   <tr>          <th class="table-sr" style="width: 50%;">Child Document</th>          <th class="table-sr" style="width: 50%;">Non Child Document</th>    </tr> </thead> <tbody> <tr>          <td>                   <p> To access parent document field use parent.fieldname and to access child table document field use doc.fieldname </p>           </td>          <td>                     <p>To access document field use doc.fieldname </p>          </td> </tr> <tr>         <td>                    <p><b>Example: </b> parent.doctype == "Stock Entry" and doc.item_code == "Test" </p>          </td>          <td>                    <p><b>Example: </b> doc.doctype == "Stock Entry" and doc.purpose == "Manufacture"</p>               </td> </tr>  </tbody> </table>        |  |  |  |  |  |  |
| 15 | `applicable_condition_example_section` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `fetch_from_parent` | Fetch Value From | Select |  |  |  |  |  |  | Set fieldname from which you want to fetch the data from the parent form. |
| 18 | `column_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `conditional_rule_examples_section` | Conditional Rule Examples | Section Break |  |  |  |  |  |  |  |
| 20 | `conditional_mandatory_section` | Mandatory Section | Section Break |  |  |  |  |  |  |  |
| 21 | `reqd` | Mandatory | Check |  |  | 0 |  |  |  |  |
| 22 | `mandatory_depends_on_backend` | Mandatory Depends On (Backend) | Small Text |  |  |  |  |  |  | Python expression evaluated on the server. Use doc.fieldname for the row and parent.fieldname for the parent document. When it evaluates to true the dimension becomes mandatory. Example: doc.t_warehouse and doc.qty > 0 |
| 23 | `column_break_niy2u` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `validate_negative_stock` | Validate Negative Stock | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/inventory_dimension.js`): hooks [validate]

### Item

*standalone · tracked · naming:By fieldname — module Stock, service `stock`*
- **Naming:** `field:item_code`
- A product or service you buy, sell or keep in stock.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | STO-ITEM-.YYYY.- |  |  |  |  |  |  |
| 2 | `item_code` | Item Code | Data |  | ✓ |  |  | ✓ |  |  |
| 3 | `variant_of` | Variant Of | Link | Item |  |  |  |  |  | If item is a variant of another item then description, image, pricing, taxes etc will be set from the template unless explicitly specified |
| 4 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 5 | `item_group` | Item Group | Link | Item Group | ✓ |  | ✓ |  |  |  |
| 6 | `stock_uom` | Default Unit of Measure | Link | UOM | ✓ |  | ✓ |  |  |  |
| 7 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `disabled` | Disabled | Check |  |  | 0 |  |  |  | Disabled items cannot be selected in any transaction. |
| 9 | `allow_alternative_item` | Allow Alternative Item | Check |  |  | 0 |  |  |  | Allow substituting this item with an alternative from the Item Alternative list when stock is unavailable. |
| 10 | `is_stock_item` | Maintain Stock | Check |  |  | 1 |  |  |  | ERPNext will make a stock ledger entry for each transaction of this item. Keep unchecked for non-stock or service items. |
| 11 | `include_item_in_manufacturing` | Include Item In Manufacturing | Check |  |  | 1 |  |  |  | Enable for raw material items used in BOM. Uncheck for additional services like 'washing' used in manufacturing. |
| 12 | `opening_stock` | Opening Stock | Float |  |  |  |  |  | ✓ |  |
| 13 | `valuation_rate` | Valuation Rate | Currency |  |  |  |  |  |  |  |
| 14 | `standard_rate` | Standard Selling Rate | Currency |  |  |  |  |  |  | Creates an Item Price automatically when the item is saved |
| 15 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 | ✓ |  |  | Enable if this item is a company asset like machinery or furniture. |
| 16 | `asset_category` | Asset Category | Link | Asset Category |  |  |  |  |  |  |
| 17 | `asset_naming_series` | Asset Naming Series | Select |  |  |  |  |  |  |  |
| 18 | `image` | Image | Attach Image | image |  |  |  |  | ✓ |  |
| 19 | `section_break_11` | Description | Section Break |  |  |  |  |  |  |  |
| 20 | `brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 21 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 22 | `sb_barcodes` | Barcodes | Section Break |  |  |  |  |  |  |  |
| 23 | `barcodes` | Barcodes | Table | Item Barcode |  |  |  |  |  |  |
| 24 | `inventory_section` | Inventory | Tab Break | fa fa-truck |  |  |  |  |  |  |
| 25 | `shelf_life_in_days` | Shelf Life In Days | Int |  |  |  |  |  |  |  |
| 26 | `end_of_life` | End of Life | Date |  |  | 2099-12-31 |  |  |  | Defines the date after which the item can no longer be used in transactions or manufacturing |
| 27 | `default_material_request_type` | Default Material Request Type | Select | Purchase Material Transfer Material Issue Manufacture Customer Provided |  | Purchase |  |  |  |  |
| 28 | `valuation_method` | Valuation Method | Select |  FIFO Moving Average LIFO Standard Cost |  |  |  |  |  | Serialized items are valued at Moving Average once stock transactions exist and Serial No Wise Valuation is disabled. |
| 29 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `warranty_period` | Warranty Period (in days) | Data |  |  |  |  |  |  |  |
| 31 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 32 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 33 | `reorder_section` | Auto re-order | Section Break | fa fa-rss |  |  |  |  |  |  |
| 34 | `reorder_levels` | Reorder level based on Warehouse | Table | Item Reorder |  |  |  |  |  | Will also apply for variants unless overridden |
| 35 | `unit_of_measure_conversion` |  | Section Break |  |  |  |  |  |  |  |
| 36 | `uoms` | UOMs | Table | UOM Conversion Detail |  |  |  |  |  |  |
| 37 | `serial_nos_and_batches` | Serial Nos / Batches | Section Break |  |  |  |  |  |  |  |
| 38 | `has_batch_no` | Has Batch No | Check |  |  | 0 |  |  |  | Track this item in batches. Cannot be changed after a stock transaction exists. |
| 39 | `create_new_batch` | Automatically Create New Batch | Check |  |  | 0 |  |  |  | Batch number will be auto-created in format AAAA.00001 if not specified in transactions. Leave blank to always enter batch numbers manually. |
| 40 | `batch_number_series` | Batch Number Series | Data |  |  |  |  |  |  | Example: ABCD.#####. If series is set and Batch No is not mentioned in transactions, then automatic batch number will be created based on this series. If you always want to explicitly mention Batch No for this item, leave this blank. Note: this setting will take priority over the Naming Series Prefix in Stock Settings. |
| 41 | `has_expiry_date` | Has Expiry Date | Check |  |  | 0 |  |  |  | Batch number will be created based on expiry date. Expiry dates can be set in the Batch master. |
| 42 | `retain_sample` | Retain Sample | Check |  |  | 0 |  |  |  | Enable to reserve a small sample from each batch for any analysis arising ahead |
| 43 | `sample_quantity` | Max Sample Quantity | Int |  |  |  |  |  |  | Maximum sample quantity that can be retained |
| 44 | `column_break_37` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `has_serial_no` | Has Serial No | Check |  |  | 0 |  |  |  | Track each unit with a unique serial number for warranty and return tracking. Cannot be changed after a stock transaction exists. |
| 46 | `serial_no_series` | Serial Number Series | Data |  |  |  |  |  |  | Example: ABCD.##### If series is set and Serial No is not mentioned in transactions, then automatic serial number will be created based on this series. If you always want to explicitly mention Serial Nos for this item. leave this blank. |
| 47 | `use_serial_no_wise_valuation` | Use Serial No Wise Valuation | Check |  |  | 1 |  |  |  | Value every outward movement at each Serial No's own incoming rate. If unchecked, the item is valued at Moving Average once stock transactions exist. Cannot be enabled once Serial Nos exist for this item. |
| 48 | `variants_section` | Variants | Tab Break |  |  |  |  |  |  |  |
| 49 | `has_variants` | Has Variants | Check |  |  | 0 |  |  |  | If this item has variants, then it cannot be selected in sales orders etc. |
| 50 | `variant_based_on` | Variant Based On | Select | Item Attribute Manufacturer |  | Item Attribute |  |  |  |  |
| 51 | `attributes` | Variant Attributes | Table | Item Variant Attribute |  |  |  |  | ✓ |  |
| 52 | `item_defaults` | Item Defaults | Table | Item Default |  |  |  |  |  |  |
| 53 | `is_purchase_item` | Allow Purchase | Check |  |  | 1 |  |  |  | Allow this item to be used in purchase transactions. |
| 54 | `purchase_uom` | Default Purchase Unit of Measure | Link | UOM |  |  |  |  |  |  |
| 55 | `min_order_qty` | Minimum Order Qty | Float |  |  | 0.00 |  |  |  | Minimum quantity should be as per Stock UOM   |
| 56 | `safety_stock` | Safety Stock | Float |  |  |  |  |  |  | Minimum stock level to maintain as a buffer. Used to calculate recommended reorder level: Reorder Level = Safety Stock + (Average Daily Consumption × Lead Time). |
| 57 | `purchase_details_cb` |  | Column Break |  |  |  |  |  |  |  |
| 58 | `lead_time_days` | Lead Time in days | Int |  |  |  |  |  |  | Average time taken by the supplier to deliver |
| 59 | `last_purchase_rate` | Last Purchase Rate | Float |  |  |  |  |  |  | The rate at which this item was last purchased via a Purchase Invoice. Auto-updated by the system. |
| 60 | `is_customer_provided_item` | Is Customer Provided Item | Check |  |  | 0 |  |  |  | Enable if this item is provided by a customer and received via Stock Entry. |
| 61 | `supplier_details` | Supplier Details | Section Break |  |  |  |  |  |  |  |
| 62 | `delivered_by_supplier` | Delivered by Supplier (Drop Ship) | Check |  |  | 0 |  |  |  | If checked, this item is treated as drop-shipped by default in Sales Orders, Sales Invoices and Purchase Orders. The flag can be overridden on each transaction line. |
| 63 | `supplier_items` | Item Supplier | Table | Item Supplier |  |  |  |  |  |  |
| 64 | `foreign_trade_details` | Foreign Trade Details | Section Break |  |  |  |  |  |  |  |
| 65 | `country_of_origin` | Country of Origin | Link | Country |  |  |  |  |  |  |
| 66 | `column_break_59` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `customs_tariff_number` | Customs Tariff Number | Link | Customs Tariff Number |  |  |  |  |  |  |
| 68 | `sales_details` | Sales | Tab Break | fa fa-tag |  |  |  |  |  |  |
| 69 | `sales_uom` | Default Sales Unit of Measure | Link | UOM |  |  |  |  |  |  |
| 70 | `is_sales_item` | Allow Sales | Check |  |  | 1 | ✓ |  |  | Allow this item to be used in sales transactions. |
| 71 | `column_break3` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `max_discount` | Max Discount (%) | Float |  |  |  |  |  |  | Maximum discount % allowed when selling this item. Eg: if set to 20%, a discount greater than 20% cannot be applied in sales transactions. |
| 73 | `enable_deferred_revenue` | Enable Deferred Revenue | Check |  |  | 0 |  |  |  | Income from this item will be recognized over a period of months instead of all at once. Eg: annual subscription paid upfront. |
| 74 | `no_of_months` | No of Months (Revenue) | Int |  |  |  |  |  |  |  |
| 75 | `enable_deferred_expense` | Enable Deferred Expense | Check |  |  | 0 |  |  |  | Expense for this item will be recognized over a period of months. Eg: prepaid insurance or annual software license |
| 76 | `no_of_months_exp` | No of Months (Expense) | Int |  |  |  |  |  |  |  |
| 77 | `customer_details` | Customer Details | Section Break |  |  |  |  |  |  |  |
| 78 | `customer_items` | Customer Items | Table | Item Customer Detail |  |  |  |  |  |  |
| 79 | `item_tax_section_break` | Tax | Tab Break | fa fa-money |  |  |  |  |  |  |
| 80 | `taxes` | Taxes | Table | Item Tax |  |  |  |  |  | Will also apply for variants |
| 81 | `inspection_required_before_purchase` | Inspection Required before Purchase | Check |  |  | 0 |  |  |  | A quality inspection must be completed before generating a Purchase Receipt for this item. |
| 82 | `inspection_required_before_delivery` | Inspection Required before Delivery | Check |  |  | 0 |  |  |  | A quality inspection must be completed before generating a Delivery Note for this item. |
| 83 | `quality_inspection_template` | Quality Inspection Template | Link | Quality Inspection Template |  |  |  |  |  |  |
| 84 | `manufacturing` | Manufacturing | Tab Break | fa fa-cogs |  |  |  |  |  |  |
| 85 | `default_bom` | Default BOM | Link | BOM |  |  |  |  |  |  |
| 86 | `is_sub_contracted_item` | Is Subcontracted Item | Check |  |  | 0 |  |  |  | Enable if a vendor manufactures this item for you. You can choose to provide them raw materials using the default BOM. |
| 87 | `column_break_74` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `customer_code` | Customer Code | Small Text |  |  |  |  |  | ✓ |  |
| 89 | `total_projected_qty` | Total Projected Qty | Float |  |  |  |  |  | ✓ |  |
| 90 | `over_delivery_receipt_allowance` | Over Delivery/Receipt Allowance (%) | Float |  |  |  |  |  |  | Percentage by which over-delivery or over-receipt is allowed against a Sales/Purchase Order for this item. If not set, value from Stock Settings will be used. |
| 91 | `over_billing_allowance` | Over Billing Allowance (%) | Float |  |  |  |  |  |  | Percentage by which over-billing is allowed against a Sales/Purchase Order for this item. If not set, value from Accounts Settings will be used. |
| 92 | `auto_create_assets` | Auto create assets on purchase | Check |  |  | 0 |  |  |  |  |
| 93 | `default_item_manufacturer` | Default Item Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 94 | `default_manufacturer_part_no` | Default Manufacturer Part No | Data |  |  |  |  |  |  |  |
| 95 | `grant_commission` | Grant Commission | Check |  |  | 1 |  |  |  | If enabled, sales from this item will be included in Sales Person and Sales Partner commission calculations |
| 96 | `is_grouped_asset` | Create Grouped Asset | Check |  |  | 0 |  |  |  | Creates a single grouped asset instead of individual assets when purchased in bulk. |
| 97 | `allow_negative_stock` | Allow Negative Stock | Check |  |  | 0 |  |  |  | Allow stock to go below zero for this item, even if negative stock is disabled in Stock Settings. |
| 98 | `inventory_settings_section` | Inventory Settings | Section Break |  |  |  |  |  |  |  |
| 99 | `purchasing_tab` | Purchasing | Tab Break |  |  |  |  |  |  |  |
| 100 | `quality_tab` | Quality | Tab Break |  |  |  |  |  |  |  |
| 101 | `details` | Details | Tab Break | fa fa-flag |  |  |  |  |  |  |
| 102 | `dashboard_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 103 | `accounting` | Accounting | Tab Break |  |  |  |  |  |  |  |
| 104 | `column_break_9s9o` |  | Column Break |  |  |  |  |  |  |  |
| 105 | `deferred_accounting_section` | Deferred Accounting | Section Break |  |  |  |  |  |  |  |
| 106 | `section_break_znra` |  | Section Break |  |  |  |  |  |  |  |
| 107 | `column_break_wugd` |  | Column Break |  |  |  |  |  |  |  |
| 108 | `section_break_oilf` |  | Section Break |  |  |  |  |  |  |  |
| 109 | `column_break_aytr` |  | Column Break |  |  |  |  |  |  |  |
| 110 | `section_break_fxqz` |  | Section Break |  |  |  |  |  |  |  |
| 111 | `purchase_tax_withholding_category` | Purchase Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  |  |
| 112 | `column_break_ltlb` |  | Column Break |  |  |  |  |  |  |  |
| 113 | `sales_tax_withholding_category` | Sales Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  |  |
| 114 | `column_break_cqdk` |  | Column Break |  |  |  |  |  |  |  |
| 115 | `inventory_valuation_section` | Inventory Valuation | Section Break |  |  |  |  |  |  |  |
| 116 | `section_break_gjns` |  | Section Break |  |  |  |  |  |  |  |
| 117 | `column_break_ixrh` |  | Column Break |  |  |  |  |  |  |  |
| 118 | `column_break_pxjh` |  | Column Break |  |  |  |  |  |  |  |
| 119 | `section_break_xili` |  | Section Break |  |  |  |  |  |  |  |
| 120 | `column_break_vipt` |  | Column Break |  |  |  |  |  |  |  |
| 121 | `stock_levels_html` | Stock Levels HTML | HTML | <div id="stock-levels-placeholder"></div> |  |  |  |  |  |  |
| 122 | `section_break_wfkx` |  | Section Break |  |  |  |  |  |  |  |
| 123 | `section_break_ylma` |  | Section Break |  |  |  |  |  |  |  |
| 124 | `uom_tab` | UOM | Tab Break |  |  |  |  |  |  |  |
| 125 | `stock_levels_section` | Stock Levels | Section Break |  |  |  |  |  |  |  |
| 126 | `uom_conversion_details_column` | UOM Conversion Details | Column Break |  |  |  |  |  |  |  |
| 127 | `uom_help_html` |  | HTML | <div style="margin-bottom:10px; color: var(--gray-500) !important;">Define alternate units for this item. Eg: 1 Box = 12 Nos, set conversion factor as 12. (Will also apply for variants) <a href="https://docs.frappe.io/erpnext/uom" target="_blank">Learn more &#8594;</a></div> |  |  |  |  |  |  |
| 128 | `section_break_zlmj` | Item Attributes | Section Break |  |  |  |  |  |  |  |
| 129 | `column_break_kpmi` |  | Column Break |  |  |  |  |  |  |  |
| 130 | `prices_html` | Prices HTML | HTML | <div id=\"item-prices-container\"></div> |  |  |  |  |  |  |
| 131 | `pricing_tab` | Pricing | Tab Break |  |  |  |  |  |  |  |
| 132 | `item_prices_column` | Item Prices | Column Break |  |  |  |  |  |  |  |
| 133 | `company_restrictions_section` | Company Restrictions | Section Break |  |  |  |  |  |  |  |
| 134 | `restrict_to_companies` | Restrict to Companies | Check |  |  | 0 |  |  |  | If checked, this Item is only available for transactions in the companies listed below. |
| 135 | `allowed_companies` | Allowed Companies | Table MultiSelect | Company Restriction |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item.js`): hooks [validate]

### Item Alternative

*standalone · tracked — module Stock, service `stock`*
- An item you can use in place of another.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `alternative_item_code` | Alternative Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `two_way` | Two-way | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `item_name` | Item Name | Read Only |  |  |  |  |  |  |  |
| 6 | `alternative_item_name` | Alternative Item Name | Read Only |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item_alternative.js`): hooks [validate]

### Item Attribute

*standalone · tracked · naming:By fieldname — module Stock, service `stock`*
- **Naming:** `field:attribute_name`
- A property item variants differ by, like size or colour.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `attribute_name` | Attribute Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `numeric_values` | Numeric Values | Check |  |  | 0 |  |  |  |  |
| 3 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `from_range` | From Range | Float |  |  | 0 |  |  |  |  |
| 5 | `increment` | Increment | Float |  |  | 0 |  |  |  |  |
| 6 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `to_range` | To Range | Float |  |  | 0 |  |  |  |  |
| 8 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `item_attribute_values` | Item Attribute Values | Table | Item Attribute Value |  |  |  |  |  |  |
| 10 | `column_break_vbik` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item_attribute.js`): hooks [autoname, validate]

### Item Lead Time

*standalone · naming:By fieldname — module Stock, service `stock`*
- **Naming:** `field:item_code`
- How long it takes to get or make an item.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  |  | ✓ |  |  |
| 2 | `column_break_qwyo` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 4 | `section_break_fwyn` | Purchase | Section Break |  |  |  |  |  |  |  |
| 5 | `purchase_and_other_column` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `column_break_lsfp` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `buffer_time` | Buffer Time | Int |  |  |  | ✓ |  |  | In Days |
| 8 | `manufacturing_section` | Workstation | Section Break |  |  |  |  |  |  |  |
| 9 | `no_of_shift` | No of Shift | Int |  |  | 1 |  |  |  |  |
| 10 | `column_break_bbsv` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `manufacturing_time_in_mins` | Manufacturing Time | Int |  |  |  |  |  |  | Per Unit Time in Mins |
| 12 | `total_workstation_time` | Total Workstation Time (In Hours) | Int |  |  |  |  |  |  | Per Day Shift Time (In Hours) * No of Workstations * No of Shift |
| 13 | `daily_yield` | Daily Yield (%) | Percent |  |  | 90 |  |  |  | (Good Units Produced / Total Units Produced) × 100 |
| 14 | `capacity_per_day` | Capacity | Int |  |  |  | ✓ |  |  | (Daily Yield * No of Units Produced) / 100 |
| 15 | `no_of_units_produced` | No of Units Produced | Int |  |  |  |  |  |  | (Total Workstation Time / Manufacturing Time) * 60 |
| 16 | `purchase_time` | Purchase Time | Int |  |  |  | ✓ |  |  | In Days |
| 17 | `shift_time_in_hours` | Shift Time (In Hours) | Int |  |  |  |  |  |  | Per Day |
| 18 | `column_break_yilv` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `section_break_wuqi` | Manufacturing | Section Break |  |  |  |  |  |  |  |
| 20 | `column_break_cdqv` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `no_of_workstations` | No of Workstations | Int |  |  |  |  |  |  | Similar types of workstations where the same operations run in parallel. |
| 22 | `item_details_tab` | Item Details | Tab Break |  |  |  |  |  |  |  |
| 23 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 24 | `purchase_lead_time_tab` | Purchase Time | Tab Break |  |  |  |  |  |  |  |
| 25 | `supplier_lead_time_section` | Supplier Wise Purchase Time | Section Break |  |  |  |  |  |  |  |
| 26 | `supplier_lead_times` | Supplier Lead Times | Table | Item Lead Time Supplier |  |  |  |  |  | Overrides the Purchase Time above for the selected supplier. The row marked as default is used when no supplier is selected. |
| 27 | `manufacturing_time_tab` | Manufacturing Time | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item_lead_time.js`): hooks [validate]

### Item Manufacturer

*standalone · tracked — module Stock, service `stock`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `manufacturer` | Manufacturer | Link | Manufacturer | ✓ |  | ✓ |  |  |  |
| 2 | `manufacturer_part_no` | Manufacturer Part Number | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `item_code` | Item Code | Link | Item | ✓ |  |  |  |  |  |
| 4 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 5 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 7 | `is_default` | Is Default | Check |  |  | 0 | ✓ |  |  |  |

- **Ported logic** (`services/stock/controllers/item_manufacturer.js`): hooks [validate]

### Item Price

*standalone · tracked · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`
- The price of an item in a price list.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 3 | `packing_unit` | Packing Unit | Int |  |  | 0 |  |  |  | Quantity  that must be bought or sold per UOM |
| 4 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 6 | `brand` | Brand | Link | Brand |  |  | ✓ |  |  |  |
| 7 | `item_description` | Item Description | Text Editor |  |  |  |  |  |  |  |
| 8 | `price_list_details` | Price List | Section Break | fa fa-tags |  |  |  |  |  |  |
| 9 | `price_list` | Price List | Link | Price List | ✓ |  | ✓ |  |  |  |
| 10 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 11 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 12 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `buying` | Buying | Check |  |  | 0 |  |  |  |  |
| 14 | `selling` | Selling | Check |  |  | 0 |  |  |  |  |
| 15 | `item_details` |  | Section Break | fa fa-tag |  |  |  |  |  |  |
| 16 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 17 | `col_br_1` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `price_list_rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 19 | `section_break_15` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `valid_from` | Valid From | Date |  |  | Today |  |  |  |  |
| 21 | `lead_time_days` | Lead Time in days | Int |  |  | 0 |  |  |  |  |
| 22 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `valid_upto` | Valid Up To | Date |  |  |  |  |  |  |  |
| 24 | `section_break_24` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `note` | Note | Text |  |  |  |  |  |  |  |
| 26 | `reference` | Reference | Data |  |  |  | ✓ |  |  |  |
| 27 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item_price.js`): hooks [validate]

### Item Standard Cost

*standalone · submittable · tracked · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- The planned cost of an item, to compare with what it actually cost.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | ISC-.YYYY.- | ✓ | ISC-.YYYY.- |  |  |  |  |
| 2 | `item_code` | Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_main` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `standard_rate` | Standard Valuation Rate | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 6 | `effective_date` | Effective Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 7 | `revaluation_section` | Revaluation | Section Break |  |  |  |  |  |  |  |
| 8 | `revaluation_entry` | Revaluation Entry | Link | Stock Reconciliation |  |  |  |  |  | Stock Reconciliation that revalues on-hand stock to this standard rate: auto-created when the rate is changed here, or the reconciliation that captured this rate (opening entry or rate change). |
| 9 | `amended_from` | Amended From | Link | Item Standard Cost |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item_standard_cost.js`): hooks [validate, onSubmit]

### Item Variant Settings

*standalone · single · tracked — module Stock, service `stock`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `do_not_update_variants` | Do not update variants on save | Check |  |  | 0 |  |  |  | Fields will be copied over only at time of creation. |
| 3 | `allow_rename_attribute_value` | Allow Rename Attribute Value | Check |  |  | 0 |  |  |  | Rename Attribute Value in Item Attribute. |
| 4 | `copy_fields_to_variant` | Copy Fields to Variant | Section Break |  |  |  |  |  |  |  |
| 5 | `fields` | Fields | Table | Variant Field |  |  |  |  |  |  |
| 6 | `allow_different_uom` | Allow Variant UOM to be different from Template UOM | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/item_variant_settings.js`): hooks [validate]

### Landed Cost Voucher

*standalone · submittable · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Adds freight, duty and other charges to the cost of received items.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MAT-LCV-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `purchase_receipts` | Vouchers | Table | Landed Cost Purchase Receipt | ✓ |  |  |  |  |  |
| 4 | `purchase_receipt_items` | Items | Section Break |  |  |  |  |  |  |  |
| 5 | `get_items_from_purchase_receipts` | Get Items | Button |  |  |  |  |  |  |  |
| 6 | `items` | Receipt Items | Table | Landed Cost Item | ✓ |  |  |  |  |  |
| 7 | `sec_break1` | Applicable Charges | Section Break |  |  |  |  |  |  |  |
| 8 | `taxes` | Landed Cost | Table | Landed Cost Taxes and Charges | ✓ |  |  |  |  |  |
| 9 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `total_taxes_and_charges` | Total Landed Cost (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 11 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `distribute_charges_based_on` | Distribute Charges Based On | Select | Qty Amount Distribute Manually | ✓ |  |  |  |  |  |
| 13 | `amended_from` | Amended From | Link | Landed Cost Voucher |  |  |  |  |  |  |
| 14 | `sec_break2` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `landed_cost_help` | Landed Cost Help | HTML |  |  |  |  |  |  |  |
| 16 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `posting_date` | Posting Date | Date |  | ✓ | Today |  |  |  |  |
| 18 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `vendor_invoices` | Vendor Invoices | Table | Landed Cost Vendor Invoice |  |  |  |  |  |  |
| 20 | `total_vendor_invoices_cost` | Total Vendor Invoices Cost (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/landed_cost_voucher.js`): hooks [validate, onSubmit, onCancel]

### Manufacturer

*standalone — module Stock, service `stock`*
- **Naming:** `field:short_name`
- A company that makes the items you buy or sell.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `short_name` | Short Name | Data |  | ✓ |  |  | ✓ |  | Limited to 12 characters |
| 2 | `full_name` | Full Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `website` | Website | Data |  |  |  |  |  |  |  |
| 4 | `country` | Country | Link | Country |  |  |  |  |  |  |
| 5 | `logo` | Logo | Attach Image |  |  |  |  |  |  |  |
| 6 | `notes` | Notes | Small Text |  |  |  |  |  |  |  |
| 7 | `address_contacts` | Address and Contacts | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 8 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 9 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 11 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/manufacturer.js`): hooks [autoname, validate]

### Material Request

*standalone · submittable · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- A request to buy, transfer or make items.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type_section` |  | Section Break | fa fa-pushpin |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | MAT-MR-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `title` | Title | Data |  |  |  |  |  | ✓ |  |
| 4 | `material_request_type` | Purpose | Select | Purchase Material Transfer Material Issue Manufacture Subcontracting Customer Provided | ✓ |  | ✓ |  |  |  |
| 5 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 6 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `schedule_date` | Required By | Date |  |  |  | ✓ |  |  |  |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 9 | `amended_from` | Amended From | Link | Material Request |  |  |  |  |  |  |
| 10 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 11 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 12 | `items` | Items | Table | Material Request Item | ✓ |  |  |  |  |  |
| 13 | `transaction_date` | Transaction Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 14 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `status` | Status | Select |  Draft Submitted Stopped Cancelled Pending Partially Ordered Partially Received Ordered Issued Transferred Received |  |  |  |  |  |  |
| 16 | `per_ordered` | % Ordered | Percent |  |  |  |  |  |  |  |
| 17 | `per_received` | % Received | Percent |  |  |  |  |  |  |  |
| 18 | `printing_details` | Printing Details | Section Break |  |  |  |  |  |  |  |
| 19 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 20 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 21 | `terms_section_break` |  | Section Break | fa fa-legal |  |  |  |  |  |  |
| 22 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 23 | `terms` | Terms and Conditions Content | Text Editor |  |  |  |  |  |  |  |
| 24 | `reference` | Reference | Section Break |  |  |  |  |  |  |  |
| 25 | `job_card` | Job Card | Link | Job Card |  |  |  |  |  |  |
| 26 | `warehouse_section` | Items | Section Break |  |  |  |  |  |  |  |
| 27 | `set_warehouse` | Set Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 28 | `column_break5` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `set_from_warehouse` | Set Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 30 | `transfer_status` | Transfer Status | Select |  Not Started In Transit Completed |  |  |  |  |  |  |
| 31 | `work_order` | Work Order | Link | Work Order |  |  |  |  |  |  |
| 32 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 33 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 34 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 35 | `status_section` | Status | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 36 | `column_break_31` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `column_break_35` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 39 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 40 | `auto_created_via_reorder` | Auto Created (Reorder) | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/material_request.js`): hooks [validate, onSubmit, onCancel]

### Packing Slip

*standalone · submittable · naming:Expression (old style) — module Stock, service `stock`*
- **Naming:** `MAT-PAC-.YYYY.-.#####`
- The contents and weight of each package in a delivery.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `packing_slip_details` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `delivery_note` | Delivery Note | Link | Delivery Note | ✓ |  | ✓ |  |  | Indicates that the package is a part of this delivery (Only Draft) |
| 4 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `naming_series` | Series | Select | MAT-PAC-.YYYY.- | ✓ |  |  |  |  |  |
| 6 | `section_break0` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `from_case_no` | From Package No. | Int |  | ✓ |  | ✓ |  |  | Identification of the package for the delivery (for print) |
| 9 | `column_break3` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `to_case_no` | To Package No. | Int |  |  |  | ✓ |  |  | If more than one package of the same type (for print) |
| 11 | `package_item_details` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `items` | Items | Table | Packing Slip Item | ✓ |  |  |  |  |  |
| 13 | `package_weight_details` | Package Weight Details | Section Break |  |  |  |  |  |  |  |
| 14 | `net_weight_pkg` | Net Weight | Float |  |  |  |  |  |  | The net weight of this package. (calculated automatically as sum of net weight of items) |
| 15 | `net_weight_uom` | Net Weight UOM | Link | UOM |  |  |  |  |  |  |
| 16 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `gross_weight_pkg` | Gross Weight | Float |  |  |  |  |  |  | The gross weight of the package. Usually net weight + packaging material weight. (for print) |
| 18 | `gross_weight_uom` | Gross Weight UOM | Link | UOM |  |  |  |  |  |  |
| 19 | `letter_head_details` | Letter Head | Section Break |  |  |  |  |  |  |  |
| 20 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 21 | `misc_details` |  | Section Break |  |  |  |  |  |  |  |
| 22 | `amended_from` | Amended From | Link | Packing Slip |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/packing_slip.js`): hooks [validate]

### Pick List

*standalone · submittable · tracked · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- The items and quantities to pick from the warehouse.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `parent_warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  | Items under this warehouse will be suggested |
| 5 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 6 | `work_order` | Work Order | Link | Work Order |  |  |  |  |  |  |
| 7 | `locations` | Item Locations | Table | Pick List Item |  |  |  |  |  |  |
| 8 | `for_qty` | Qty of Finished Goods Item | Float |  |  |  |  |  |  | Qty of raw materials will be decided based on the qty of the Finished Goods Item |
| 9 | `amended_from` | Amended From | Link | Pick List |  |  |  |  |  |  |
| 10 | `purpose` | Purpose | Select | Material Transfer for Manufacture Material Transfer Delivery |  | Material Transfer for Manufacture |  |  |  |  |
| 11 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 12 | `get_item_locations` | Get Item Locations | Button |  |  |  |  |  |  |  |
| 13 | `naming_series` | Series | Select | STO-PICK-.YYYY.- | ✓ |  |  |  |  |  |
| 14 | `print_settings_section` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 15 | `group_same_items` | Group Same Items | Check |  |  | 0 |  |  |  |  |
| 16 | `section_break_15` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 18 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `scan_mode` | Scan Mode | Check |  |  | 0 |  |  |  | If checked, picked qty won't automatically be fulfilled on submit of pick list. |
| 20 | `prompt_qty` | Prompt Qty | Check |  |  | 0 |  |  |  |  |
| 21 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 22 | `status` | Status | Select | Draft Open Partly Delivered Partially Transferred Completed Cancelled | ✓ | Draft |  |  | ✓ |  |
| 23 | `consider_rejected_warehouses` | Consider Rejected Warehouses | Check |  |  | 0 |  |  |  | Enable it if users want to consider rejected materials to dispatch. |
| 24 | `pick_manually` | Pick Manually | Check |  |  | 0 |  |  |  | If enabled then system won't override the picked qty / batches / serial numbers / warehouse. |
| 25 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  | If enabled then system won't apply the pricing rule on the delivery note which will be create from the pick list |
| 26 | `status_section` | Status | Section Break |  |  |  |  |  |  |  |
| 27 | `delivery_status` | Delivery Status | Select | Not Delivered Fully Delivered Partly Delivered |  |  |  |  | ✓ |  |
| 28 | `per_delivered` | % Delivered | Percent |  |  |  |  |  |  | % of materials delivered against this Pick List |
| 29 | `section_break_cfiw` |  | Section Break |  |  |  |  |  |  |  |
| 30 | `column_break_nwpf` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `other_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 32 | `column_break_refl` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 34 | `column_break_feoy` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/pick_list.js`): hooks [validate, onSubmit, onCancel]

### Price List

*standalone · naming:By fieldname — module Stock, service `stock`*
- **Naming:** `field:price_list_name`
- A set of item prices for buying, selling or both.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| Manufacturing User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 2 | `sb_1` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `price_list_name` | Price List Name | Data |  | ✓ |  |  | ✓ |  |  |
| 4 | `currency` | Currency | Link | Currency | ✓ |  | ✓ |  |  |  |
| 5 | `buying` | Buying | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `selling` | Selling | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `price_not_uom_dependent` | Price Not UOM Dependent | Check |  |  | 0 |  |  |  |  |
| 8 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `countries` | Applicable for Countries | Table | Price List Country |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/price_list.js`): hooks [autoname, validate]

### Purchase Receipt

*standalone · submittable · tracked · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Items received from a supplier.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `title` | Title | Data |  |  |  |  |  |  |  |
| 4 | `naming_series` | Series | Select | MAT-PRE-.YYYY.- MAT-PR-RET-.YYYY.- | ✓ |  |  |  |  |  |
| 5 | `supplier` | Supplier | Link | Supplier | ✓ |  |  |  |  |  |
| 6 | `supplier_name` | Supplier Name | Data |  |  |  |  |  |  |  |
| 7 | `supplier_delivery_note` | Supplier Delivery Note | Data |  |  |  |  |  |  |  |
| 8 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `posting_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 10 | `posting_time` | Posting Time | Time |  | ✓ | Now |  |  |  |  |
| 11 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 12 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 13 | `is_return` | Is Return | Check |  |  | 0 |  |  |  |  |
| 14 | `return_against` | Return Against Purchase Receipt | Link | Purchase Receipt |  |  |  |  |  |  |
| 15 | `section_addresses` | Supplier Address | Section Break |  |  |  |  |  |  |  |
| 16 | `supplier_address` | Supplier Address | Link | Address |  |  |  |  |  |  |
| 17 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 18 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 19 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 20 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 21 | `contact_email` | Contact Email | Small Text | Email |  |  |  |  |  |  |
| 22 | `col_break_address` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `shipping_address` | Shipping Address Template | Link | Address |  |  |  |  |  |  |
| 24 | `shipping_address_display` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 25 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 26 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 27 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which supplier's currency is converted to company's base currency |
| 28 | `use_transaction_date_exchange_rate` | Use Transaction Date Exchange Rate | Check |  |  | 0 |  |  |  |  |
| 29 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 31 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 32 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  |  |
| 33 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 34 | `sec_warehouse` | Items | Section Break |  |  |  |  |  |  |  |
| 35 | `set_warehouse` | Accepted Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 36 | `rejected_warehouse` | Rejected Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 37 | `col_break_warehouse` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 39 | `supplier_warehouse` | Supplier Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 40 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 41 | `items` | Items | Table | Purchase Receipt Item | ✓ |  |  |  |  |  |
| 42 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 43 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 44 | `get_current_stock` | Get Current Stock | Button | get_current_stock |  |  |  |  |  |  |
| 45 | `raw_material_details` | Raw Materials Consumed | Section Break | fa fa-table |  |  |  |  |  |  |
| 46 | `supplied_items` | Consumed Items | Table | Purchase Receipt Item Supplied |  |  |  |  |  |  |
| 47 | `section_break0` |  | Section Break |  |  |  |  |  |  |  |
| 48 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 49 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 50 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 51 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 53 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 54 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 55 | `taxes_charges_section` | Taxes and Charges | Section Break |  |  |  |  |  |  |  |
| 56 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 57 | `shipping_col` |  | Column Break |  |  |  |  |  |  |  |
| 58 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 59 | `taxes_section` |  | Section Break |  |  |  |  |  |  |  |
| 60 | `taxes_and_charges` | Purchase Taxes and Charges Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 61 | `taxes` | Purchase Taxes and Charges | Table | Purchase Taxes and Charges |  |  |  |  |  |  |
| 62 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 63 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 64 | `totals` |  | Section Break | fa fa-money |  |  |  |  |  |  |
| 65 | `base_taxes_and_charges_added` | Taxes and Charges Added (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 66 | `base_taxes_and_charges_deducted` | Taxes and Charges Deducted (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 67 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 68 | `column_break3` |  | Column Break |  |  |  |  |  |  |  |
| 69 | `taxes_and_charges_added` | Taxes and Charges Added | Currency | currency |  |  |  |  |  |  |
| 70 | `taxes_and_charges_deducted` | Taxes and Charges Deducted | Currency | currency |  |  |  |  |  |  |
| 71 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 72 | `section_break_42` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 73 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 74 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 75 | `column_break_44` |  | Column Break |  |  |  |  |  |  |  |
| 76 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 77 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 78 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 79 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 80 | `base_in_words` | In Words | Data |  |  |  |  |  |  |  |
| 81 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 82 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 83 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 84 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 85 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 86 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 87 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 88 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 89 | `terms` | Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 90 | `status` | Status | Select |  Draft Partly Billed To Bill Completed Return Return Issued Cancelled Closed | ✓ | Draft |  |  |  |  |
| 91 | `amended_from` | Amended From | Link | Purchase Receipt |  |  |  |  | ✓ |  |
| 92 | `range` | Range | Data |  |  |  |  |  | ✓ |  |
| 93 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 94 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 95 | `per_billed` | % Amount Billed | Percent |  |  |  | ✓ |  |  |  |
| 96 | `subscription_detail` | Auto Repeat | Section Break |  |  |  |  |  |  |  |
| 97 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 98 | `printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 99 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 100 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 101 | `language` | Print Language | Data |  |  |  |  |  |  |  |
| 102 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 103 | `column_break_97` |  | Column Break |  |  |  |  |  |  |  |
| 104 | `other_details` | Other Details | HTML | <div class="columnHeading">Other Details</div> |  |  |  |  | ✓ |  |
| 105 | `instructions` | Instructions | Small Text |  |  |  |  |  |  |  |
| 106 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 107 | `transporter_info` | Transporter | Section Break | fa fa-truck |  |  |  |  |  |  |
| 108 | `transporter_name` | Transporter Name | Data |  |  |  |  |  |  |  |
| 109 | `column_break5` |  | Column Break |  |  |  |  |  |  |  |
| 110 | `lr_no` | Vehicle Number | Data |  |  |  |  |  |  |  |
| 111 | `lr_date` | Vehicle Date | Date |  |  |  |  |  |  |  |
| 112 | `is_internal_supplier` | Is Internal Supplier | Check |  |  | 0 |  |  |  |  |
| 113 | `inter_company_reference` | Inter Company Reference | Link | Delivery Note |  |  |  |  |  |  |
| 114 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 115 | `billing_address` | Billing Address | Link | Address |  |  |  |  |  |  |
| 116 | `billing_address_display` | Billing Address | Text Editor |  |  |  |  |  |  |  |
| 117 | `apply_putaway_rule` | Apply Putaway Rule | Check |  |  | 0 |  |  |  |  |
| 118 | `per_returned` | % Returned | Percent |  |  |  | ✓ |  |  |  |
| 119 | `set_from_warehouse` | Set From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 120 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  |  |
| 121 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 122 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 123 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 124 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 125 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 126 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 127 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 128 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 129 | `column_break_31` |  | Column Break |  |  |  |  |  |  |  |
| 130 | `column_break_43` |  | Column Break |  |  |  |  |  |  |  |
| 131 | `column_break_53` |  | Column Break |  |  |  |  |  |  |  |
| 132 | `section_break_98` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 133 | `billing_address_section` | Company Billing Address | Section Break |  |  |  |  |  |  |  |
| 134 | `status_section` | Status | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 135 | `additional_info_section` | Additional Info | Section Break |  |  |  |  |  |  |  |
| 136 | `column_break_131` |  | Column Break |  |  |  |  |  |  |  |
| 137 | `column_break_100` |  | Column Break |  |  |  |  |  |  |  |
| 138 | `column_break_104` |  | Column Break |  |  |  |  |  |  |  |
| 139 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 140 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 141 | `subcontracting_receipt` | Subcontracting Receipt | Link | Subcontracting Receipt |  |  |  |  |  |  |
| 142 | `dispatch_address` | Dispatch Address Template | Link | Address |  |  |  |  |  |  |
| 143 | `dispatch_address_display` | Dispatch Address | Text Editor |  |  |  |  |  |  |  |
| 144 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 145 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 146 | `totals_section` | Totals | Section Break |  |  |  |  |  |  |  |
| 147 | `base_totals_section` | Totals (Company Currency) | Section Break | Company:company:default_currency |  |  |  |  |  |  |
| 148 | `column_break_ugyv` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/purchase_receipt.js`): hooks [validate, onSubmit, onCancel]

### Putaway Rule

*standalone · tracked · naming:Expression (old style) — module Stock, service `stock`*
- **Naming:** `PUT-.####`
- Which warehouse received items go to.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| Stock Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item | Link | Item | ✓ |  |  |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 3 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 4 | `col_break_capacity` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `capacity` | Capacity | Float |  | ✓ | 0 | ✓ |  |  |  |
| 6 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 7 | `priority` | Priority | Int |  |  | 1 | ✓ |  |  |  |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 9 | `disable` | Disable | Check |  |  | 0 |  |  |  |  |
| 10 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 11 | `stock_capacity` | Capacity in Stock UOM | Float |  |  |  |  |  |  |  |
| 12 | `conversion_factor` | Conversion Factor | Float |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/putaway_rule.js`): hooks [validate]

### Quality Inspection

*standalone · submittable · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Checks an item against its quality parameters.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MAT-QA-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `report_date` | Report Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `inspection_type` | Inspection Type | Select |  Incoming Outgoing In Process | ✓ |  | ✓ |  |  |  |
| 5 | `reference_type` | Reference Type | Select |  Purchase Receipt Purchase Invoice Subcontracting Receipt Delivery Note Sales Invoice Stock Entry Job Card | ✓ |  |  |  |  |  |
| 6 | `reference_name` | Reference Name | Dynamic Link | reference_type | ✓ |  | ✓ |  |  |  |
| 7 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 9 | `item_serial_no` | Item Serial No | Link | Serial No |  |  |  |  |  |  |
| 10 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 11 | `sample_size` | Sample Size | Float |  | ✓ | 1 |  |  |  |  |
| 12 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 14 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 15 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `inspected_by` | Inspected By | Link | User | ✓ | user |  |  |  |  |
| 17 | `verified_by` | Verified By | Data |  |  |  |  |  |  |  |
| 18 | `bom_no` | BOM No | Link | BOM |  |  |  |  |  |  |
| 19 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `remarks` | Remarks | Text |  |  |  |  |  |  |  |
| 21 | `amended_from` | Amended From | Link | Quality Inspection |  |  |  |  |  |  |
| 22 | `specification_details` |  | Section Break | Simple |  |  |  |  |  |  |
| 23 | `quality_inspection_template` | Quality Inspection Template | Link | Quality Inspection Template |  |  |  |  |  |  |
| 24 | `readings` | Readings | Table | Quality Inspection Reading |  |  |  |  |  |  |
| 25 | `status` | Status | Select |  Accepted Rejected Cancelled | ✓ | Accepted |  |  |  |  |
| 26 | `manual_inspection` | Manual Inspection | Check |  |  | 0 |  |  |  |  |
| 27 | `child_row_reference` | Child Row Reference | Data |  |  |  |  |  | ✓ |  |
| 28 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 29 | `print_settings_section` | Print Settings | Section Break |  |  |  |  |  |  |  |
| 30 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/quality_inspection.js`): hooks [validate]

### Quality Inspection Parameter

*standalone · tracked — module Stock, service `stock`*
- **Naming:** `field:parameter`
- Something an item is checked for, like weight or colour.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parameter` | Parameter | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 3 | `parameter_group` | Parameter Group | Link | Quality Inspection Parameter Group |  |  | ✓ |  |  |  |

- **Ported logic** (`services/stock/controllers/quality_inspection_parameter.js`): hooks [autoname, validate]

### Quality Inspection Parameter Group

*standalone · tracked — module Stock, service `stock`*
- **Naming:** `field:group_name`
- A grouping of inspection parameters.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `group_name` | Parameter Group Name | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/stock/controllers/quality_inspection_parameter_group.js`): hooks [validate]

### Quality Inspection Template

*standalone · tracked — module Stock, service `stock`*
- **Naming:** `field:quality_inspection_template_name`
- The parameters to check an item for.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `quality_inspection_template_name` | Quality Inspection Template Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `item_quality_inspection_parameter` | Item Quality Inspection Parameter | Table | Item Quality Inspection Parameter | ✓ |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/quality_inspection_template.js`): hooks [autoname, validate]

### Quick Stock Balance

*standalone · single · tracked — module Stock, service `stock`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 2 | `item` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `col_break` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `item_barcode` | Item Barcode | Data |  |  |  |  |  |  |  |
| 5 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 6 | `item_description` | Item Description | Small Text |  |  |    |  |  |  |  |
| 7 | `sec_break` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `qty` | Available Quantity | Float |  |  |  |  |  |  |  |
| 9 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `value` | Stock Value | Currency |  |  |  |  |  |  |  |
| 11 | `image` | Image View | Image | image |  |  |  |  |  |  |
| 12 | `date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |

- **Ported logic** (`services/stock/controllers/quick_stock_balance.js`): hooks [validate]

### Repost Item Valuation

*standalone · submittable · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`
- Recalculates stock values after a backdated change.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  |  |  |  |  |
| 2 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 3 | `posting_date` | Posting Date | Date |  | ✓ |  |  |  |  |  |
| 4 | `posting_time` | Posting Time | Time |  |  |  |  |  |  |  |
| 5 | `status` | Status | Select | Queued In Progress Completed Skipped Failed Cancelled |  | Queued | ✓ |  |  |  |
| 6 | `amended_from` | Amended From | Link | Repost Item Valuation |  |  |  |  |  |  |
| 7 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `error_section` | Error | Section Break |  |  |  |  |  |  |  |
| 9 | `error_log` | Error Log | Long Text |  |  |  |  |  |  |  |
| 10 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 11 | `voucher_type` | Voucher Type | Link | DocType |  |  | ✓ |  |  |  |
| 12 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  | ✓ |  |  |  |
| 13 | `based_on` | Based On | Select | Transaction Item and Warehouse | ✓ | Transaction |  |  |  |  |
| 14 | `allow_negative_stock` | Allow Negative Stock | Check |  |  | 1 |  |  |  |  |
| 15 | `via_landed_cost_voucher` | Via Landed Cost Voucher | Check |  |  | 0 |  |  |  |  |
| 16 | `allow_zero_rate` | Allow Zero Rate | Check |  |  | 0 |  |  |  |  |
| 17 | `items_to_be_repost` | Items to Be Repost | Code |  |  |  |  |  | ✓ |  |
| 18 | `current_index` | Current Index | Int |  |  |  |  |  | ✓ |  |
| 19 | `gl_reposting_index` | GL reposting index | Int |  |  | 0 |  |  | ✓ |  |
| 20 | `reposting_info_section` | Reposting Item and Warehouse | Section Break |  |  |  |  |  |  |  |
| 21 | `column_break_o1sj` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `total_reposting_count` | No of Items to Repost | Int |  |  |  |  |  |  |  |
| 23 | `recreate_stock_ledgers` | Recreate Stock Ledgers | Check |  |  | 0 |  |  |  |  |
| 24 | `reposting_reference` | Reposting Reference | Data |  |  |  |  |  |  |  |
| 25 | `repost_only_accounting_ledgers` | Repost Only Accounting Ledgers | Check |  |  | 0 |  |  |  | Stock Ledgers won’t be reposted. |
| 26 | `vouchers_based_on_item_and_warehouse_section` | Reposting Vouchers | Section Break |  |  |  |  |  | ✓ |  |
| 27 | `total_vouchers` | Total Ledgers | Int |  |  |  |  |  |  |  |
| 28 | `column_break_yqwo` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `vouchers_posted` | Ledgers Posted | Int |  |  |  |  |  |  |  |
| 30 | `reposting_data_file` | Reposting Data File | Attach |  |  |  |  |  |  |  |
| 31 | `recalculate_valuation_rate` | Recalculate Valuation Rate | Check |  |  | 0 |  |  | ✓ |  |
| 32 | `skip_unchanged_entries` | Skip Unchanged Entries | Check |  |  | 0 |  |  | ✓ | Stop reposting an item and warehouse at a later Stock Reconciliation, or when its balance is the same as the saved ledger. Reposts made by stock transactions set this. |
| 33 | `created_by_scheduler` | Created by Scheduler | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/repost_item_valuation.js`): hooks [validate, onSubmit]

### Serial and Batch Bundle

*standalone · submittable · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`
- The serial numbers and batches moved in a transaction.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_details_tab` | Serial and Batch | Tab Break |  |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 4 | `has_serial_no` | Has Serial No | Check |  |  | 0 |  |  |  |  |
| 5 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 7 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 8 | `has_batch_no` | Has Batch No | Check |  |  | 0 |  |  |  |  |
| 9 | `serial_no_and_batch_no_tab` | Serial / Batch No | Section Break |  |  |  |  |  |  |  |
| 10 | `voucher_type` | Voucher Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 11 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  |  |  |  |  |
| 12 | `is_cancelled` | Is Cancelled | Check |  |  | 0 |  |  |  |  |
| 13 | `amended_from` | Amended From | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 14 | `tab_break_12` | Reference | Tab Break |  |  |  |  |  |  |  |
| 15 | `quantity_and_rate_section` | Quantity and Rate | Tab Break |  |  |  |  |  |  |  |
| 16 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `avg_rate` | Avg Rate | Float |  |  |  |  |  |  |  |
| 18 | `total_amount` | Total Amount | Float |  |  |  |  |  |  |  |
| 19 | `total_qty` | Total Qty | Float |  |  |  |  |  |  |  |
| 20 | `column_break_aouy` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 22 | `type_of_transaction` | Type of Transaction | Select |  Inward Outward Maintenance Asset Repair | ✓ |  |  |  |  |  |
| 23 | `is_rejected` | Is Rejected | Check |  |  | 0 |  |  |  |  |
| 24 | `section_break_wzou` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `voucher_detail_no` | Voucher Detail No | Data |  |  |  |  |  |  |  |
| 26 | `entries` |  | Table | Serial and Batch Entry | ✓ |  |  |  |  |  |
| 27 | `returned_against` | Returned Against | Data |  |  |  |  |  |  |  |
| 28 | `naming_series` | Naming Series | Select |  SABB-.######## |  | SABB-.######## |  |  |  |  |
| 29 | `is_packed` | Is Packed | Check |  |  | 0 |  |  |  |  |
| 30 | `posting_datetime` | Posting Datetime | Datetime |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/serial_and_batch_bundle.js`): hooks [validate, onSubmit]

### Serial No

*standalone · tracked · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`
- A single unit of an item, tracked by its own number.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `details` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `serial_no` | Serial No | Data |  | ✓ |  | ✓ |  |  |  |
| 4 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 5 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 7 | `description` | Description | Text |  |  |  |  |  |  |  |
| 8 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 9 | `brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 10 | `asset_details` | Asset Details | Section Break |  |  |  |  |  |  |  |
| 11 | `asset` | Asset | Link | Asset |  |  |  |  |  |  |
| 12 | `asset_status` | Asset Status | Select |  Issue Receipt Transfer |  |  |  |  |  |  |
| 13 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `location` | Location | Link | Location |  |  |  |  |  |  |
| 15 | `employee` | Employee | Link | Employee |  |  |  |  |  |  |
| 16 | `warranty_amc_details` | Warranty / AMC Details | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break6` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `maintenance_status` | Maintenance Status | Select |  Under Warranty Out of Warranty Under AMC Out of AMC |  |  |  |  |  |  |
| 19 | `warranty_period` | Warranty Period (Days) | Int |  |  |  |  |  |  |  |
| 20 | `column_break7` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `warranty_expiry_date` | Warranty Expiry Date | Date |  |  |  |  |  |  |  |
| 22 | `amc_expiry_date` | AMC Expiry Date | Date |  |  |  |  |  |  |  |
| 23 | `more_info` | More Information | Section Break |  |  |  |  |  |  |  |
| 24 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 25 | `work_order` | Work Order | Link | Work Order |  |  |  |  |  |  |
| 26 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 27 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 28 | `purchase_rate` | Incoming Rate | Float |  |  |  |  |  |  |  |
| 29 | `status` | Status | Select |  Active Inactive Consumed Delivered Expired |  |  | ✓ |  |  |  |
| 30 | `column_break_2cmm` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 32 | `source_document_section` | Source Document | Section Break |  |  |  |  |  |  |  |
| 33 | `reference_doctype` | Source Document Type | Link | DocType |  |  |  |  |  |  |
| 34 | `column_break_ctcx` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `reference_name` | Source Document Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 36 | `posting_date` | Posting Date | Date |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/serial_no.js`): hooks [autoname, validate]

### Shipment

*standalone · submittable · tracked · naming:Expression — module Stock, service `stock`*
- **Naming:** `SHIPMENT-.#####`
- A parcel you send through a carrier.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `heading_pickup_from` | Pickup from | Heading |  |  |  |  |  |  |  |
| 2 | `pickup_from_type` | Pickup from | Select | Company Customer Supplier |  | Company |  |  |  |  |
| 3 | `pickup_company` | Company | Link | Company |  |  |  |  |  |  |
| 4 | `pickup_customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 5 | `pickup_supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 6 | `pickup` | Pickup From | Data |  |  |  | ✓ |  | ✓ |  |
| 7 | `pickup_address_name` | Address | Link | Address | ✓ |  |  |  |  |  |
| 8 | `pickup_address` |  | Text Editor |  |  |  |  |  |  |  |
| 9 | `pickup_contact_name` | Contact | Link | Contact |  |  |  |  |  |  |
| 10 | `pickup_contact_email` | Contact Email | Data |  |  |  |  |  | ✓ |  |
| 11 | `pickup_contact` |  | Text Editor |  |  |  |  |  |  |  |
| 12 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `heading_delivery_to` | Delivery to | Heading |  |  |  |  |  |  |  |
| 14 | `delivery_to_type` | Delivery to | Select | Company Customer Supplier |  | Customer |  |  |  |  |
| 15 | `delivery_company` | Company | Link | Company |  |  |  |  |  |  |
| 16 | `delivery_customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 17 | `delivery_supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 18 | `delivery_to` | Delivery To | Data |  |  |  | ✓ |  | ✓ |  |
| 19 | `delivery_address_name` | Address | Link | Address | ✓ |  |  |  |  |  |
| 20 | `delivery_address` |  | Text Editor |  |  |  |  |  |  |  |
| 21 | `delivery_contact_name` | Contact | Link | Contact |  |  |  |  |  |  |
| 22 | `delivery_contact_email` | Contact Email | Data |  |  |  |  |  | ✓ |  |
| 23 | `delivery_contact` |  | Text Editor |  |  |  |  |  |  |  |
| 24 | `parcels_section` | Parcels | Section Break |  |  |  |  |  |  |  |
| 25 | `shipment_parcel` | Shipment Parcel | Table | Shipment Parcel |  |  |  |  |  |  |
| 26 | `parcel_template` | Parcel Template | Link | Shipment Parcel Template |  |  |  |  |  |  |
| 27 | `add_template` | Add Template | Button |  |  |  |  |  |  |  |
| 28 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `shipment_details_section` | Shipment details | Section Break |  |  |  |  |  |  |  |
| 30 | `pallets` | Pallets | Select | No Yes |  | No |  |  |  |  |
| 31 | `value_of_goods` | Value of Goods | Currency |  | ✓ |  |  |  |  |  |
| 32 | `pickup_date` | Pickup Date | Date |  | ✓ |  | ✓ |  |  |  |
| 33 | `pickup_from` | Pickup from | Time |  | ✓ | 09:00 |  |  |  |  |
| 34 | `pickup_to` | Pickup to | Time |  | ✓ | 17:00 |  |  |  |  |
| 35 | `column_break_36` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `shipment_type` | Shipment Type | Select | Goods Documents |  | Goods |  |  |  |  |
| 37 | `pickup_type` | Pickup Type | Select | Pickup Self delivery |  | Pickup |  |  |  |  |
| 38 | `description_of_content` | Description of Content | Small Text |  | ✓ |  |  |  |  |  |
| 39 | `section_break_40` |  | Section Break |  |  |  |  |  |  |  |
| 40 | `shipment_information_section` | Shipment Information | Section Break |  |  |  |  |  |  |  |
| 41 | `service_provider` | Service Provider | Data |  |  |  |  |  |  |  |
| 42 | `shipment_id` | Shipment ID | Data |  |  |  |  |  |  |  |
| 43 | `shipment_amount` | Shipment Amount | Currency |  |  |  |  |  |  |  |
| 44 | `status` | Status | Select | Draft Submitted Booked Cancelled Completed |  |  |  |  |  |  |
| 45 | `tracking_url` | Tracking URL | Small Text |  |  |  |  |  | ✓ |  |
| 46 | `carrier` | Carrier | Data |  |  |  |  |  |  |  |
| 47 | `carrier_service` | Carrier Service | Data |  |  |  |  |  |  |  |
| 48 | `awb_number` | AWB Number | Data |  |  |  |  |  |  |  |
| 49 | `tracking_status` | Tracking Status | Select |  In Progress Delivered Returned Lost |  |  |  |  |  |  |
| 50 | `tracking_status_info` | Tracking Status Info | Data |  |  |  |  |  |  |  |
| 51 | `amended_from` | Amended From | Link | Shipment |  |  |  |  | ✓ |  |
| 52 | `column_break_55` |  | Column Break |  |  |  |  |  |  |  |
| 53 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 54 | `shipment_delivery_note` | Shipment Delivery Note | Table | Shipment Delivery Note |  |  |  |  |  |  |
| 55 | `pickup_contact_person` | Pickup Contact Person | Link | User |  |  |  |  |  |  |
| 56 | `total_weight` | Total Weight (kg) | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/shipment.js`): hooks [validate, onSubmit, onCancel]

### Shipment Parcel Template

*standalone · tracked — module Stock, service `stock`*
- **Naming:** `field:parcel_template_name`
- A parcel size you ship often.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `length` | Length (cm) | Float |  | ✓ |  | ✓ |  |  |  |
| 2 | `width` | Width (cm) | Float |  | ✓ |  | ✓ |  |  |  |
| 3 | `height` | Height (cm) | Float |  | ✓ |  | ✓ |  |  |  |
| 4 | `weight` | Weight (kg) | Float |  | ✓ |  | ✓ |  |  |  |
| 5 | `parcel_template_name` | Parcel Template Name | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/stock/controllers/shipment_parcel_template.js`): hooks [validate]

### Stock Closing Balance

*standalone — module Stock, service `stock`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 3 | `posting_date` | Posting Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `posting_time` | Posting Time | Time |  |  |  |  |  |  |  |
| 5 | `posting_datetime` | Posting Datetime | Datetime |  |  |  |  |  |  |  |
| 6 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `actual_qty` | Qty Change | Float |  |  |  | ✓ |  |  |  |
| 8 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 10 | `stock_value` | Balance Stock Value | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 11 | `section_break_21` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 14 | `column_break_rvdz` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `column_break_usgq` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `stock_value_difference` | Change in Stock Value | Currency |  |  |  |  |  |  |  |
| 17 | `section_break_fxjm` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 19 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 20 | `column_break_ljle` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `stock_closing_entry` | Stock Closing Entry | Link | Stock Closing Entry |  |  |  |  |  |  |
| 22 | `inventory_dimension_key` | Inventory Dimension key | Small Text |  |  |  |  |  |  |  |
| 23 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 24 | `stock_ageing_section` | Stock Ageing | Section Break |  |  |  |  |  |  |  |
| 25 | `fifo_queue` | FIFO Queue | Long Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_closing_balance.js`): hooks [validate]

### Stock Closing Entry

*standalone · submittable · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Closes stock balances for a period so reports run faster.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Naming Series | Select | CBAL-.##### |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 3 | `status` | Status | Select | Draft Queued In Progress Completed Outdated Failed Cancelled |  | Draft | ✓ |  |  |  |
| 4 | `column_break_p0s0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `from_date` | From Date | Date |  |  |  |  |  |  | Set automatically to the day after the previous Stock Closing Entry, or to the first stock transaction's date |
| 6 | `to_date` | To Date | Date |  | ✓ |  |  |  |  |  |
| 7 | `amended_from` | Amended From | Link | Stock Closing Entry |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_closing_entry.js`): hooks [validate, onSubmit]

### Stock Entry

*standalone · submittable · tracked · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Moves, receives, issues or manufactures stock.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MAT-STE-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `stock_entry_type` | Stock Entry Type | Link | Stock Entry Type | ✓ |  | ✓ |  |  |  |
| 3 | `weight_per_piece` | Weight Per Piece | Float |  |  |  |  |  | ✓ | Splits the produced quantity into one batch per this many units |
| 4 | `outgoing_stock_entry` | Stock Entry (Outward GIT) | Link | Stock Entry |  |  |  |  |  |  |
| 5 | `source_stock_entry` | Source Stock Entry (Manufacture) | Link | Stock Entry |  |  |  |  |  |  |
| 6 | `purpose` | Purpose | Select | Material Issue Material Receipt Material Transfer Material Transfer for Manufacture Material Consumption for Manufacture Manufacture Repack Send to Subcontractor Disassemble Receive from Customer Return Raw Material to Customer Subcontracting Delivery Subcontracting Return |  |  | ✓ |  | ✓ |  |
| 7 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 8 | `work_order` | Work Order | Link | Work Order |  |  |  |  |  |  |
| 9 | `is_fg_conversion` | Is Finished Good Conversion | Check |  |  | 0 |  |  | ✓ |  |
| 10 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 11 | `subcontracting_order` | Subcontracting Order | Link | Subcontracting Order |  |  |  |  |  |  |
| 12 | `delivery_note_no` | Delivery Note No | Link | Delivery Note |  |  |  |  |  |  |
| 13 | `sales_invoice_no` | Sales Invoice No | Link | Sales Invoice |  |  |  |  |  |  |
| 14 | `purchase_receipt_no` | Purchase Receipt No | Link | Purchase Receipt |  |  |  |  |  |  |
| 15 | `col2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `posting_date` | Posting Date | Date |  |  | Today |  |  |  |  |
| 17 | `posting_time` | Posting Time | Time |  |  | Now |  |  |  |  |
| 18 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 19 | `inspection_required` | Inspection Required | Check |  |  | 0 |  |  |  |  |
| 20 | `from_bom` | From BOM | Check |  |  | 0 |  |  |  |  |
| 21 | `bom_no` | BOM No | Link | BOM |  |  |  |  |  |  |
| 22 | `fg_completed_qty` | Finished Good Quantity  | Float |  |  |  |  |  |  | As per Stock UOM |
| 23 | `cb1` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `use_multi_level_bom` | Use Multi-Level BOM | Check |  |  | 1 |  |  |  | Including items for sub assemblies |
| 25 | `get_items` | Get Items | Button |  |  |  |  |  |  |  |
| 26 | `from_warehouse` | Default Source Warehouse | Link | Warehouse |  |  | ✓ |  |  | Sets 'Source Warehouse' in each row of the items table. |
| 27 | `source_warehouse_address` | Source Warehouse Address Link | Link | Address |  |  |  |  |  |  |
| 28 | `source_address_display` | Source Warehouse Address | Text Editor |  |  |  |  |  |  |  |
| 29 | `cb0` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `to_warehouse` | Default Target Warehouse | Link | Warehouse |  |  | ✓ |  |  | Sets 'Target Warehouse' in each row of the items table. |
| 31 | `target_warehouse_address` | Target Warehouse Address Link | Link | Address |  |  |  |  |  |  |
| 32 | `target_address_display` | Target Warehouse Address | Text Editor |  |  |  |  |  |  |  |
| 33 | `sb0` |  | Section Break | Simple |  |  |  |  |  |  |
| 34 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 35 | `items` | Items | Table | Stock Entry Detail | ✓ |  |  |  |  |  |
| 36 | `get_stock_and_rate` | Update Rate and Availability | Button | get_stock_and_rate |  |  |  |  |  |  |
| 37 | `section_break_19` |  | Section Break |  |  |  |  |  |  |  |
| 38 | `total_incoming_value` | Total Incoming Value (Receipt) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 39 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `total_outgoing_value` | Total Outgoing Value (Consumption) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 41 | `value_difference` | Total Value Difference (Incoming - Outgoing) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 42 | `additional_costs_section` | Additional Costs | Tab Break |  |  |  |  |  |  |  |
| 43 | `additional_costs` | Additional Costs | Table | Landed Cost Taxes and Charges |  |  |  |  |  |  |
| 44 | `total_additional_costs` | Total Additional Costs | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 45 | `contact_section` | Supplier Details | Section Break |  |  |  |  |  |  |  |
| 46 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 47 | `supplier_name` | Supplier Name | Data |  |  |  |  |  |  |  |
| 48 | `supplier_address` | Supplier Address | Link | Address |  |  |  |  |  |  |
| 49 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 50 | `printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 51 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 52 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 53 | `more_info` | More Information | Section Break |  |  |  |  |  |  |  |
| 54 | `is_opening` | Is Opening | Select | No Yes |  |  |  |  |  |  |
| 55 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 56 | `remarks` | Remarks | Text |  |  |  |  |  |  |  |
| 57 | `col5` |  | Column Break |  |  |  |  |  |  |  |
| 58 | `per_transferred` | Per Transferred | Percent |  |  |  | ✓ |  |  |  |
| 59 | `total_amount` | Total Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 60 | `job_card` | Job Card | Link | Job Card |  |  |  |  |  |  |
| 61 | `amended_from` | Amended From | Link | Stock Entry |  |  |  |  |  |  |
| 62 | `credit_note` | Credit Note | Link | Journal Entry |  |  |  |  | ✓ |  |
| 63 | `accounting_dimensions_section` | Accounting Dimensions | Tab Break |  |  |  |  |  |  |  |
| 64 | `pick_list` | Pick List | Link | Pick List |  |  |  |  |  |  |
| 65 | `print_settings_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `add_to_transit` | Add to Transit | Check |  |  | 0 |  |  |  |  |
| 67 | `apply_putaway_rule` | Apply Putaway Rule | Check |  |  | 0 |  |  |  |  |
| 68 | `is_return` | Is Return | Check |  |  | 0 | ✓ |  | ✓ |  |
| 69 | `bom_info_section` | Bill of Materials | Section Break |  |  |  |  |  |  |  |
| 70 | `section_break_jwgn` | Default Warehouse | Section Break |  |  |  |  |  |  |  |
| 71 | `other_info_tab` | Other Info | Tab Break |  |  |  |  |  |  |  |
| 72 | `supplier_info_tab` | Supplier Info | Tab Break |  |  |  |  |  |  |  |
| 73 | `stock_entry_details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 74 | `process_loss_qty` | Process Loss Qty | Float |  |  |  |  |  |  |  |
| 75 | `process_loss_percentage` | % Process Loss | Percent |  |  |  |  |  |  |  |
| 76 | `items_section` |  | Section Break |  |  |  |  |  |  |  |
| 77 | `asset_repair` | Asset Repair | Link | Asset Repair |  |  |  |  |  |  |
| 78 | `tab_connections` | Connections | Tab Break |  |  |  |  |  |  |  |
| 79 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 80 | `is_additional_transfer_entry` | Is Additional Transfer Entry | Check |  |  | 0 |  |  | ✓ |  |
| 81 | `subcontracting_inward_order` | Subcontracting Inward Order | Link | Subcontracting Inward Order |  |  |  |  |  |  |
| 82 | `reference_section` |  | Section Break |  |  |  |  |  |  |  |
| 83 | `column_break_jabv` |  | Column Break |  |  |  |  |  |  |  |
| 84 | `reference_details_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 85 | `column_break_qpvo` |  | Column Break |  |  |  |  |  |  |  |
| 86 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 88 | `column_break_menu` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_entry.js`): hooks [validate, onSubmit, onCancel]

### Stock Entry Type

*standalone · tracked · naming:Set by user — module Stock, service `stock`*
- **Naming:** `Prompt`
- A kind of stock entry, like material transfer or manufacture.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `purpose` | Purpose | Select | Material Issue Material Receipt Material Transfer Material Transfer for Manufacture Material Consumption for Manufacture Manufacture Repack Send to Subcontractor Disassemble Receive from Customer Return Raw Material to Customer Subcontracting Delivery Subcontracting Return | ✓ | Material Issue | ✓ |  |  |  |
| 2 | `add_to_transit` | Add to Transit | Check |  |  | 0 |  |  |  |  |
| 3 | `batch_split` | Batch Split | Check |  |  | 0 |  |  |  | On submission of the stock entry, the consumed batch is split into one child batch per finished piece |
| 4 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_entry_type.js`): hooks [autoname, validate]

### Stock Ledger Entry

*standalone · submittable · naming:Expression — module Stock, service `stock`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `serial_no` | Serial No | Long Text |  |  |  |  |  |  |  |
| 3 | `batch_no` | Batch No | Data |  |  |  |  |  |  |  |
| 4 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 5 | `posting_date` | Posting Date | Date |  |  |  | ✓ |  |  |  |
| 6 | `posting_time` | Posting Time | Time |  |  |  |  |  |  |  |
| 7 | `voucher_type` | Voucher Type | Link | DocType |  |  |  |  |  |  |
| 8 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  | ✓ |  |  |  |
| 9 | `voucher_detail_no` | Voucher Detail No | Data |  |  |  |  |  |  |  |
| 10 | `actual_qty` | Qty Change | Float |  |  |  | ✓ |  |  |  |
| 11 | `incoming_rate` | Incoming Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 12 | `outgoing_rate` | Outgoing Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 14 | `qty_after_transaction` | Qty After Transaction | Float |  |  |  |  |  |  |  |
| 15 | `valuation_rate` | Average Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 16 | `stock_value` | Balance Stock Value | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `stock_value_difference` | Change in Stock Value | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `stock_queue` | FIFO Stock Queue (qty, rate) | Long Text |  |  |  |  |  |  |  |
| 19 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 20 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 21 | `fiscal_year` | Fiscal Year | Data |  |  |  |  |  |  |  |
| 22 | `is_cancelled` | Is Cancelled | Check |  |  | 0 |  |  |  |  |
| 23 | `dependant_sle_voucher_detail_no` | Dependant SLE Voucher Detail No | Data |  |  |  |  |  |  |  |
| 24 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `section_break_21` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `recalculate_rate` | Recalculate Incoming/Outgoing Rate | Check |  |  | 0 |  |  |  |  |
| 30 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 31 | `has_batch_no` | Has Batch No | Check |  |  | 0 |  |  |  |  |
| 32 | `has_serial_no` | Has Serial No | Check |  |  | 0 |  |  |  |  |
| 33 | `is_adjustment_entry` | Is Adjustment Entry | Check |  |  | 0 |  |  |  |  |
| 34 | `auto_created_serial_and_batch_bundle` | Auto Created Serial and Batch Bundle | Check |  |  | 0 |  |  |  |  |
| 35 | `posting_datetime` | Posting Datetime | Datetime |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_ledger_entry.js`): hooks [validate, beforeInsert]

### Stock Reconciliation

*standalone · submittable · naming:By "Naming Series" field — module Stock, service `stock`*
- **Naming:** `naming_series:`
- Sets stock quantities and values to what is actually in your warehouses.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MAT-RECO-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 3 | `purpose` | Purpose | Select |  Opening Stock Stock Reconciliation Adjustment Entry | ✓ |  |  |  |  |  |
| 4 | `is_made_from_valuation_comparison` | Made from Stock Valuation Comparison | Check |  |  | 0 |  |  | ✓ |  |
| 5 | `col1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 7 | `posting_time` | Posting Time | Time |  | ✓ | Now | ✓ |  |  |  |
| 8 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 9 | `sb9` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `items` | Items | Table | Stock Reconciliation Item | ✓ |  |  |  |  |  |
| 11 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `expense_account` | Difference Account | Link | Account |  |  |  |  |  |  |
| 13 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 14 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `difference_amount` | Difference Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 16 | `amended_from` | Amended From | Link | Stock Reconciliation |  |  |  |  |  |  |
| 17 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 18 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 21 | `scan_mode` | Scan Mode | Check |  |  | 0 |  |  |  | Disables auto-fetching of existing quantity |
| 22 | `set_warehouse` | Default Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 23 | `section_break_22` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_reconciliation.js`): hooks [validate, onSubmit, onCancel]

### Stock Reposting Settings

*standalone · single · tracked — module Stock, service `stock`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `scheduling_section` | Scheduling | Section Break |  |  |  |  |  |  |  |
| 2 | `start_time` | Start Time | Time |  |  |  |  |  |  |  |
| 3 | `end_time` | End Time | Time |  |  |  |  |  |  |  |
| 4 | `limits_dont_apply_on` | Limits don't apply on | Select |  Monday Tuesday Wednesday Thursday Friday Saturday Sunday |  |  |  |  |  |  |
| 5 | `limit_reposting_timeslot` | Limit timeslot for Stock Reposting | Check |  |  | 0 |  |  |  |  |
| 6 | `item_based_reposting` | Use Item based reposting | Check |  |  | 1 |  |  |  |  |
| 7 | `notify_reposting_error_to_role` | Notify Reposting Error to Role | Link | Role |  |  |  |  |  |  |
| 8 | `errors_notification_section` | Errors Notification | Section Break |  |  |  |  |  |  |  |
| 9 | `enable_parallel_reposting` | Enable Parallel Reposting | Check |  |  | 0 |  |  |  |  |
| 10 | `no_of_parallel_reposting` | No of Parallel Reposting (Per Item) | Int |  |  | 4 |  |  |  |  |
| 11 | `section_break_dxuf` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `column_break_itvd` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `enable_separate_reposting_for_gl` | Enable Separate Reposting for GL | Check |  |  | 0 |  |  |  |  |
| 14 | `column_break_mavd` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `do_not_fetch_incoming_rate_from_serial_no` | Do not fetch incoming rate from Serial No | Check |  |  | 0 |  |  |  | For legacy serial nos, do not fetch incoming rate from serial no and calculate it based on the inward transaction |
| 16 | `auto_reposting_section` | Auto Reposting of Incorrect Valuation | Section Break |  |  |  |  |  |  |  |
| 17 | `repost_incorrect_valuation_entries` | Auto Repost Incorrect Valuation Entries (Weekly) | Check |  |  | 0 |  |  |  | If enabled, a weekly job checks the stock ledger entries of the current fiscal year. For each item and warehouse with an incorrect entry, it creates a Repost Item Valuation from that entry. |

- **Ported logic** (`services/stock/controllers/stock_reposting_settings.js`): hooks [validate]

### Stock Reservation Entry

*standalone · submittable · tracked · naming:Expression — module Stock, service `stock`*
- **Naming:** `MAT-SRE-.YYYY.-.#####`
- Stock set aside for a sales order or production.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 3 | `voucher_type` | Voucher Type | Select |  Sales Order Work Order Subcontracting Inward Order Production Plan Subcontracting Order |  |  |  |  |  |  |
| 4 | `voucher_no` | Voucher No | Dynamic Link | voucher_type |  |  |  |  |  |  |
| 5 | `voucher_detail_no` | Voucher Detail No | Data |  |  |  |  |  |  |  |
| 6 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 7 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 8 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 9 | `reserved_qty` | Reserved Qty | Float |  |  |  | ✓ |  |  |  |
| 10 | `status` | Status | Select | Draft Partially Reserved Reserved Partially Delivered Partially Used Delivered Cancelled Closed |  | Draft |  |  |  |  |
| 11 | `delivered_qty` | Delivered Qty | Float |  |  | 0 |  |  |  |  |
| 12 | `amended_from` | Amended From | Link | Stock Reservation Entry |  |  |  |  |  |  |
| 13 | `available_qty` | Available Qty to Reserve | Float |  |  | 0 |  |  |  |  |
| 14 | `voucher_qty` | Voucher Qty | Float |  |  | 0 |  |  |  |  |
| 15 | `column_break_elik` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `section_break_xt4m` | Transaction Information | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_o6ex` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `section_break_3vb3` | More Information | Tab Break |  |  |  |  |  |  |  |
| 19 | `column_break_jbyr` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `has_serial_no` | Has Serial No | Check |  |  | 0 |  |  |  |  |
| 21 | `has_batch_no` | Has Batch No | Check |  |  | 0 |  |  |  |  |
| 22 | `sb_entries` |  | Table | Serial and Batch Entry |  |  |  |  |  |  |
| 23 | `serial_and_batch_reservation_section` | Serial and Batch Reservation | Tab Break |  |  |  |  |  |  |  |
| 24 | `reservation_based_on` | Reservation Based On | Select | Qty Serial and Batch |  | Qty |  |  |  |  |
| 25 | `column_break_7dxj` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `column_break_grdt` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `from_voucher_type` | From Voucher Type | Select |  Pick List Purchase Receipt Purchase Invoice Stock Entry Work Order Production Plan Subcontracting Inward Order |  |  |  |  |  |  |
| 28 | `from_voucher_detail_no` | From Voucher Detail No | Data |  |  |  |  |  |  |  |
| 29 | `from_voucher_no` | From Voucher No | Dynamic Link | from_voucher_type |  |  |  |  |  |  |
| 30 | `production_section` |  | Section Break |  |  |  |  |  |  |  |
| 31 | `column_break_qdwj` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `consumed_qty` | Consumed Qty | Float |  |  |  |  |  |  |  |
| 33 | `item_information_section` | Item Information | Section Break |  |  |  |  |  |  |  |
| 34 | `transferred_qty` | Transferred Qty | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/stock_reservation_entry.js`): hooks [validate, onSubmit, onCancel]

### Stock Settings

*standalone · single · tracked — module Stock, service `stock`*
- How items, warehouses and stock transactions work.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_naming_by` | Item Naming By | Select | Item Code Naming Series |  | Item Code | ✓ |  |  |  |
| 2 | `item_group` | Default Item Group | Link | Item Group |  |  | ✓ |  |  |  |
| 3 | `stock_uom` | Default Stock UOM | Link | UOM |  |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `valuation_method` | Default Valuation Method | Select | FIFO Moving Average LIFO Standard Cost |  |  |  |  |  |  |
| 6 | `over_delivery_receipt_allowance` | Over Delivery/Receipt Allowance (%) | Float |  |  |  |  |  |  | The percentage you are allowed to receive or deliver more against the quantity ordered. For example, if you have ordered 100 units, and your Allowance is 10%, then you are allowed to receive 110 units. |
| 7 | `action_if_quality_inspection_is_not_submitted` | Action if Quality Inspection is not submitted | Select | Stop Warn |  | Stop |  |  |  |  |
| 8 | `show_barcode_field` | Show barcode field in stock transactions | Check |  |  | 1 |  |  |  |  |
| 9 | `clean_description_html` | Convert Item description to clean HTML in transactions | Check |  |  | 1 |  |  |  |  |
| 10 | `section_break_7` | Serial Item settings | Section Break |  |  |  |  |  |  |  |
| 11 | `auto_insert_price_list_rate_if_missing` | Auto insert Item Price if missing | Check |  |  | 0 |  |  |  |  |
| 12 | `allow_negative_stock` | Allow negative stock | Check |  |  | 0 |  |  |  | This can be enabled at specific Item level as well |
| 13 | `auto_material_request` | Auto Material Request | Section Break |  |  |  |  |  |  |  |
| 14 | `auto_indent` | Raise Material Request when stock reaches re-order level | Check |  |  | 0 |  |  |  | This option is useful if you want to ensure a constant supply of raw materials/products and avoid shortage. A Material Request will be raised automatically when stock reached the re-order level defined in the Item form. |
| 15 | `reorder_email_notify` | Notify by email on creation of automatic Material Request | Check |  |  | 0 |  |  |  | An email will be sent to notify the User with the role 'Purchase Manager' when an automatic Material Request is created. |
| 16 | `stock_frozen_upto` | Stock frozen up to | Date |  |  |  |  |  |  | No stock transactions can be created or modified before this date. |
| 17 | `stock_frozen_upto_days` | Freeze stocks older than (days) | Int |  |  |  |  |  |  | Stock transactions that are older than the mentioned days cannot be modified. |
| 18 | `stock_auth_role` | Role allowed to edit frozen stock | Link | Role |  |  |  |  |  | The users with this Role are allowed to create/modify a stock transaction, even though the transaction is frozen. |
| 19 | `use_naming_series` | Have default Naming Series for Batch ID? | Check |  |  | 0 |  |  |  | This will be applied if no naming series is configured in Item master |
| 20 | `naming_series_prefix` | Naming Series Prefix | Data |  |  | BATCH- |  |  |  |  |
| 21 | `role_allowed_to_create_edit_back_dated_transactions` | Role allowed to create/edit back-dated transactions | Link | Role |  |  |  |  |  | If mentioned, the system will allow only the users with this Role to create or modify any stock transaction earlier than the latest stock transaction for a specific item and warehouse. If set as blank, it allows all users to create/edit back-dated transactions. |
| 22 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `control_historical_stock_transactions_section` | Control Historical Stock Transactions | Section Break |  |  |  |  |  |  |  |
| 24 | `disable_serial_no_and_batch_selector` | Disable Serial No and Batch selector | Check |  |  | 0 |  |  |  | If enabled, users must enter Serial No. / Batch data manually instead of using the selector dialog. |
| 25 | `role_allowed_to_over_deliver_receive` | Role Allowed to Over Deliver/Receive | Link | Role |  |  |  |  |  | Users with this role are allowed to over deliver/receive against orders above the allowance percentage |
| 26 | `item_defaults_section` | Item Defaults | Section Break |  |  |  |  |  |  |  |
| 27 | `section_break_9` | Quantity Tolerance | Section Break |  |  |  |  |  |  |  |
| 28 | `quality_inspection_settings_section` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `action_if_quality_inspection_is_rejected` | Action if Quality Inspection is rejected | Select | Stop Warn |  | Stop |  |  |  |  |
| 30 | `mr_qty_allowance` | Over Transfer Allowance (%) | Float |  |  |  |  |  |  | The percentage you are allowed to transfer more against the quantity ordered. For example, if you have ordered 100 units, and your Allowance is 10%, then you are allowed transfer 110 units. |
| 31 | `update_existing_price_list_rate` | Update existing Price List Rate | Check |  |  | 0 |  |  |  |  |
| 32 | `defaults_tab` | Defaults | Tab Break |  |  |  |  |  |  |  |
| 33 | `stock_validations_tab` | Stock Validations | Tab Break |  |  |  |  |  |  |  |
| 34 | `stock_planning_tab` | Stock Planning | Tab Break |  |  |  |  |  |  |  |
| 35 | `stock_closing_tab` | Stock Closing | Tab Break |  |  |  |  |  |  |  |
| 36 | `serial_and_batch_item_settings_tab` | Serial & Batch Item | Tab Break |  |  |  |  |  |  |  |
| 37 | `price_list_defaults_section` | Price List Defaults | Section Break |  |  |  |  |  |  |  |
| 38 | `column_break_121` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `stock_reservation_tab` | Stock Reservation | Tab Break |  |  |  |  |  |  |  |
| 40 | `enable_stock_reservation` | Enable stock reservation | Check |  |  | 0 |  |  |  | Allows to keep aside a specific quantity of inventory for a particular order. |
| 41 | `column_break_rx3e` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `allow_partial_reservation` | Allow partial reservation | Check |  |  | 1 |  |  |  | Partial stock can be reserved. For example, If you have a Sales Order of 100 units and the Available Stock is 90 units then a Stock Reservation Entry will be created for 90 units.  |
| 43 | `pick_serial_and_batch_based_on` | Pick Serial / Batch Based On | Select | FIFO LIFO Expiry |  | FIFO |  |  |  |  |
| 44 | `auto_create_serial_and_batch_bundle_for_outward` | Auto create Serial and Batch Bundle for outward | Check |  |  | 1 |  |  |  |  |
| 45 | `auto_reserve_serial_and_batch` | Auto reserve Serial and Batch Nos | Check |  |  | 1 |  |  |  | Serial and Batch Nos will be auto-reserved based on <b>Pick Serial / Batch Based On</b> |
| 46 | `serial_and_batch_reservation_section` | Serial and Batch Reservation | Section Break |  |  |  |  |  |  |  |
| 47 | `conversion_factor_section` | UOM Defaults | Section Break |  |  |  |  |  |  |  |
| 48 | `allow_to_edit_stock_uom_qty_for_sales` | Allow to edit stock UOM qty for Sales documents | Check |  |  | 0 |  |  |  |  |
| 49 | `allow_to_edit_stock_uom_qty_for_purchase` | Allow to edit stock UOM qty for Purchase documents | Check |  |  | 0 |  |  |  |  |
| 50 | `allow_to_edit_stock_uom_qty_for_stock_entry` | Allow to edit stock UOM qty for Stock Entry | Check |  |  | 0 |  |  |  |  |
| 51 | `auto_reserve_stock_for_sales_order_on_purchase` | Auto reserve Stock for Sales Order on Purchase | Check |  |  | 0 |  |  |  | Stock will be reserved on submission of <b>Purchase Receipt</b> created against Material Request for Sales Order. |
| 52 | `use_serial_batch_fields` | Use Serial / Batch fields | Check |  |  | 1 |  |  |  | On submission of the stock transaction, system will auto create the Serial and Batch Bundle based on the Serial No / Batch fields. |
| 53 | `do_not_update_serial_batch_on_creation_of_auto_bundle` | Do not update Serial / Batch on creation of auto bundle | Check |  |  | 1 |  |  |  | If enabled, do not update serial / batch values in the stock transactions on creation of auto Serial   / Batch Bundle.  |
| 54 | `allow_internal_transfer_at_arms_length_price` | Allow internal transfers at user-defined rate | Check |  |  | 0 |  |  |  | If enabled, the item rate won't adjust to the valuation rate during internal transfers, but accounting will still use the valuation rate. This will allow the user to specify a different rate for printing or taxation purposes. |
| 55 | `do_not_use_batchwise_valuation` | Do not use Batch-wise Valuation | Check |  |  | 0 |  |  |  | If enabled, the system will use the moving average valuation method to calculate the valuation rate for the batched items and will not consider the individual batch-wise incoming rate. |
| 56 | `over_picking_allowance` | Over Picking Allowance (%) | Percent |  |  |  |  |  |  | The percentage you are allowed to pick more items in the pick list than the ordered quantity. |
| 57 | `allow_existing_serial_no` | Allow existing Serial No to be Manufactured/Received again | Check |  |  | 1 |  |  |  |  |
| 58 | `auto_reserve_stock` | Auto reserve stock | Check |  |  | 0 |  |  |  | Upon submission of the Sales Order, Work Order, or Production Plan, the system will automatically reserve the stock. |
| 59 | `set_serial_and_batch_bundle_naming_based_on_naming_series` | Set Serial and Batch Bundle Naming Based on Naming Series | Check |  |  | 0 |  |  |  |  |
| 60 | `section_break_gnhq` | Batch Item settings | Section Break |  |  |  |  |  |  |  |
| 61 | `allow_uom_with_conversion_rate_defined_in_item` | Allow UOM with conversion rate defined in Item | Check |  |  | 0 |  |  |  | If enabled, the system will allow selecting UOMs in sales and purchase transactions only if the conversion rate is set in the item master. |
| 62 | `quality_tab` | Quality | Tab Break |  |  |  |  |  |  |  |
| 63 | `allow_to_make_quality_inspection_after_purchase_or_delivery` | Allow to make Quality Inspection after Purchase / Delivery | Check |  |  | 0 |  |  |  |  |
| 64 | `update_price_list_based_on` | Update Price List based on | Select | Rate Price List Rate |  | Rate |  |  |  |  |
| 65 | `validate_material_transfer_warehouses` | Validate Material Transfer warehouses | Check |  |  | 0 |  |  |  | If enabled, the source and target warehouse in the Material Transfer Stock Entry must be different else an error will be thrown. If inventory dimensions are present, same source and target warehouse can be allowed but atleast any one of the inventory dimension fields must be different. |
| 66 | `allow_negative_stock_for_batch` | Allow negative stock for Batch | Check |  |  | 0 |  |  |  | If enabled, the system will allow negative stock entries for the batch. But, this may lead to incorrect valuation rates, so it is recommended to avoid using this option. The system will permit negative stock only when it is caused by backdated entries and will validate and block negative stock in all other cases. |
| 67 | `enable_serial_and_batch_no_for_item` | Activate Serial / Batch No for Item | Check |  |  | 0 |  |  |  |  |
| 68 | `internal_transfer_rules_section` | Internal Transfer Rules | Section Break |  |  |  |  |  |  |  |
| 69 | `display_data_formatting_section` | Display & Data Formatting | Section Break |  |  |  |  |  |  |  |
| 70 | `naming_series_details` | Naming Series options | Small Text |  |  |  |  |  | ✓ |  |
| 71 | `document_naming_tab` | Document Naming | Tab Break |  |  |  |  |  |  |  |
| 72 | `transaction_naming_html` |  | HTML |  |  |  |  |  |  |  |
| 73 | `configure` | Configure Series | Button |  |  |  |  |  | ✓ |  |
| 74 | `negative_stock_section` | Negative Stock | Section Break |  |  |  |  |  |  |  |
| 75 | `auto_bundle_section` | Serial and Batch Bundle | Section Break |  |  |  |  |  |  |  |
| 76 | `naming_series_preview` | Naming Series options | Small Text |  |  |  |  |  | ✓ |  |
| 77 | `configure_series` | Configure Series | Button |  |  |  |  |  | ✓ |  |
| 78 | `column_break_pjkx` |  | Column Break |  |  |  |  |  |  |  |
| 79 | `section_break_kcvr` |  | Section Break |  |  |  |  |  |  |  |
| 80 | `use_inline_serial_batch_editor` | Use Inline Serial / Batch Editor | Check |  |  | 1 |  |  |  | Show an inline editable table for serial numbers / batches on the item row instead of the dialog |
| 81 | `auto_map_raw_materials_to_finished_goods` | Auto Map Raw Materials to Finished Goods | Check |  |  | 0 |  |  |  | On submit of a Manufacture / Repack entry, map the raw material serial / batch nos that were not mapped in draft to the finished goods, in order |

- **Ported logic** (`services/stock/controllers/stock_settings.js`): hooks [validate]

### UOM Category

*standalone — module Stock, service `stock`*
- **Naming:** `field:category_name`
- A grouping of units, like weight or length.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `category_name` | Category Name | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/stock/controllers/uom_category.js`): hooks [autoname, validate]

### Warehouse

*standalone · tree · tracked — module Stock, service `stock`*
- A place where you keep stock.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Manufacturing User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `warehouse_detail` | Warehouse Detail | Section Break |  |  |  |  |  |  |  |
| 2 | `warehouse_name` | Warehouse Name | Data |  | ✓ |  |  |  |  |  |
| 3 | `is_group` | Is Group Warehouse | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 |  |  | ✓ |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `account` | Account | Link | Account |  |  | ✓ |  |  | If blank, parent Warehouse Account or company default will be considered in transactions |
| 8 | `address_and_contact` | Address and Contact | Section Break |  |  |  |  |  |  |  |
| 9 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 10 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 12 | `warehouse_contact_info` | Warehouse Contact Info | Section Break |  |  |  |  |  |  |  |
| 13 | `email_id` | Email Address | Data |  |  |  |  |  | ✓ |  |
| 14 | `phone_no` | Phone No | Data | Phone |  |  |  |  |  |  |
| 15 | `mobile_no` | Mobile No | Data | Phone |  |  |  |  |  |  |
| 16 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `address_line_1` | Address Line 1 | Data |  |  |  |  |  |  |  |
| 18 | `address_line_2` | Address Line 2 | Data |  |  |  |  |  |  |  |
| 19 | `city` | City | Data |  |  |  |  |  |  |  |
| 20 | `state` | State/Province | Data |  |  |  |  |  |  |  |
| 21 | `pin` | PIN | Data |  |  |  |  |  |  |  |
| 22 | `tree_details` | Tree Details | Section Break |  |  |  |  |  |  |  |
| 23 | `parent_warehouse` | Parent Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 24 | `lft` | lft | Int |  |  |  |  |  | ✓ |  |
| 25 | `rgt` | rgt | Int |  |  |  |  |  | ✓ |  |
| 26 | `old_parent` | Old Parent | Link | Warehouse |  |  |  |  | ✓ |  |
| 27 | `warehouse_type` | Warehouse Type | Link | Warehouse Type |  |  |  |  |  |  |
| 28 | `column_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `default_in_transit_warehouse` | Default In-Transit Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 30 | `transit_section` | Transit | Section Break |  |  |  |  |  |  |  |
| 31 | `column_break_qajx` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `is_rejected_warehouse` | Is Rejected Warehouse | Check |  |  | 0 |  |  |  | If yes, then this warehouse will be used to store rejected materials |
| 33 | `customer` | Customer | Link | Customer |  |  |  |  |  | Only to be used for Subcontracting Inward. |
| 34 | `section_break_ujhu` |  | Section Break |  |  |  |  |  |  |  |
| 35 | `column_break_qhdh` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/warehouse.js`): hooks [autoname, validate]

### Warehouse Type

*standalone · tracked — module Stock, service `stock`*
- **Naming:** `Prompt`
- A grouping of warehouses, like transit or store.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/stock/controllers/warehouse_type.js`): hooks [autoname, validate]

---

## Child Tables

### Company Restriction

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |

### Delivery Note Item

*child table · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  |  |  |  |  |  |  |
| 2 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `is_product_bundle` | Is Product Bundle | Check |  |  | 0 |  |  | ✓ |  |
| 4 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  |  |  |
| 5 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 6 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `customer_item_code` | Customer's Item Code | Data |  |  |  |  |  | ✓ |  |
| 8 | `section_break_6` | Description | Section Break |  |  |  |  |  |  |  |
| 9 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 10 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 11 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 12 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 13 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 14 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 15 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 17 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 18 | `stock_qty` | Qty in Stock UOM | Float |  |  |  |  |  |  |  |
| 19 | `section_break_17` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 21 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 22 | `discount_and_margin` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 23 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 24 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 25 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 26 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `discount_percentage` | Discount (%) on Price List Rate with Margin | Float |  |  |  |  |  |  |  |
| 28 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 29 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 30 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 31 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 32 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 33 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 35 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 37 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 38 | `section_break_25` |  | Section Break |  |  |  |  |  |  |  |
| 39 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 40 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 41 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 43 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 44 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 45 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 46 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 47 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 49 | `warehouse_and_reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 50 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 51 | `target_warehouse` | Target Warehouse | Link | Warehouse |  |  |  |  | ✓ |  |
| 52 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 53 | `section_break_40` | Serial and Batch No | Section Break |  |  |  |  |  |  |  |
| 54 | `actual_qty` | Qty (Warehouse) | Float |  |  |  |  |  |  |  |
| 55 | `actual_batch_qty` | Available Batch Qty at From Warehouse | Float |  |  |  |  |  |  |  |
| 56 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 57 | `brand` | Brand Name | Link | Brand |  |  |  |  | ✓ |  |
| 58 | `item_tax_rate` | Item Tax Rate | Small Text |  |  |  |  |  | ✓ |  |
| 59 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 60 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 61 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 62 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 63 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 64 | `against_sales_order` | Against Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 65 | `against_sales_invoice` | Against Sales Invoice | Link | Sales Invoice |  |  |  |  |  |  |
| 66 | `so_detail` | Against Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 67 | `si_detail` | Against Sales Invoice Item | Data |  |  |  |  |  | ✓ |  |
| 68 | `installed_qty` | Installed Qty | Float |  |  |  |  |  |  |  |
| 69 | `billed_amt` | Billed Amt | Currency | currency |  |  |  |  |  |  |
| 70 | `closed` | Closed | Check |  |  | 0 |  |  |  |  |
| 71 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 72 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 73 | `section_break_72` |  | Section Break |  |  |  |  |  |  |  |
| 74 | `image_section` | Image | Section Break |  |  |  |  |  |  |  |
| 75 | `column_break_71` |  | Column Break |  |  |  |  |  |  |  |
| 76 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 77 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 78 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 79 | `dn_detail` | Against Delivery Note Item | Data |  |  |  |  |  | ✓ |  |
| 80 | `stock_qty_sec_break` |  | Section Break |  |  |  |  |  |  |  |
| 81 | `stock_qty_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 82 | `returned_qty` | Returned Qty in Stock UOM | Float |  |  |  |  |  |  |  |
| 83 | `incoming_rate` | Incoming Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 84 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 85 | `grant_commission` | Grant Commission | Check |  |  | 0 |  |  |  |  |
| 86 | `pick_list_item` | Pick List Item | Data |  |  |  |  |  | ✓ |  |
| 87 | `internal_transfer_section` | Internal Transfer | Section Break |  |  |  |  |  |  |  |
| 88 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 89 | `column_break_82` |  | Column Break |  |  |  |  |  |  |  |
| 90 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  |  |  |
| 91 | `has_item_scanned` | Has Item Scanned | Check |  |  | 0 |  |  |  |  |
| 92 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 93 | `material_request_item` | Material Request Item | Data |  |  |  |  |  |  |  |
| 94 | `column_break_atna` |  | Column Break |  |  |  |  |  |  |  |
| 95 | `received_qty` | Received Qty | Float |  |  |  |  |  |  |  |
| 96 | `packed_qty` | Packed Qty | Float |  |  | 0 |  |  |  |  |
| 97 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 98 | `pick_serial_and_batch` | Pick Serial / Batch No | Button |  |  |  |  |  |  |  |
| 99 | `available_qty_section` | Available Qty | Section Break |  |  |  |  |  |  |  |
| 100 | `column_break_eaoe` |  | Column Break |  |  |  |  |  |  |  |
| 101 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 102 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 103 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 104 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 105 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 106 | `section_break_qyjv` |  | Section Break |  |  |  |  |  |  |  |
| 107 | `column_break_rxvc` |  | Column Break |  |  |  |  |  |  |  |
| 108 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 109 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 110 | `company_total_stock` | Qty (Company) | Float |  |  |  |  |  |  |  |
| 111 | `section_break_kejd` |  | Section Break |  |  |  |  |  |  |  |
| 112 | `column_break_fguf` |  | Column Break |  |  |  |  |  |  |  |
| 113 | `against_pick_list` | Against Pick List | Link | Pick List |  |  |  |  |  |  |

### Delivery Stop

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 2 | `address` | Address Name | Link | Address | ✓ |  | ✓ |  |  |  |
| 3 | `locked` | Locked | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `customer_address` | Customer Address | Text Editor |  |  |  |  |  |  |  |
| 6 | `visited` | Visited | Check |  |  | 0 |  |  |  |  |
| 7 | `order_information_section` | Order Information | Section Break |  |  |  |  |  |  |  |
| 8 | `delivery_note` | Delivery Note | Link | Delivery Note |  |  | ✓ |  |  |  |
| 9 | `cb_order` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `grand_total` | Grand Total | Currency |  |  |  |  |  |  |  |
| 11 | `section_break_7` | Contact Information | Section Break |  |  |  |  |  |  |  |
| 12 | `contact` | Contact Name | Link | Contact |  |  |  |  |  |  |
| 13 | `email_sent_to` | Email sent to | Data |  |  |  |  |  |  |  |
| 14 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `customer_contact` | Customer Contact | Text Editor |  |  |  |  |  |  |  |
| 16 | `section_break_9` | Dispatch Information | Section Break |  |  |  |  |  |  |  |
| 17 | `distance` | Distance | Float |  |  |  |  |  |  |  |
| 18 | `estimated_arrival` | Estimated Arrival | Datetime |  |  |  | ✓ |  |  |  |
| 19 | `lat` | Latitude | Float |  |  |  |  |  | ✓ |  |
| 20 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 22 | `lng` | Longitude | Float |  |  |  |  |  | ✓ |  |
| 23 | `more_information_section` | More Information | Section Break |  |  |  |  |  |  |  |
| 24 | `details` | Details | Text Editor |  |  |  |  |  |  |  |

### Item Attribute Value

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `attribute_value` | Attribute Value | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `abbr` | Abbreviation | Data |  | ✓ |  | ✓ |  |  | This will be appended to the Item Code of the variant. For example, if your abbreviation is "SM", and the item code is "T-SHIRT", the item code of the variant will be "T-SHIRT-SM" |

### Item Barcode

*child table · tracked · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `barcode_type` | Barcode Type | Select |  EAN UPC-A CODE-39 EAN-13 EAN-8 GS1 GTIN GTIN-14 ISBN ISBN-10 ISBN-13 ISSN JAN PZN UPC |  |  | ✓ |  |  |  |
| 3 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |

### Item Customer Detail

*child table — module Stock, service `stock`*
- **Naming:** `hash`
- For the convenience of customers, these codes can be used in print formats like Invoices and Delivery Notes

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_name` | Customer Name | Link | Customer |  |  | ✓ |  |  |  |
| 2 | `customer_group` | Customer Group | Link | Customer Group |  |  | ✓ |  |  |  |
| 3 | `ref_code` | Ref Code | Data |  | ✓ |  | ✓ |  |  | Enter the Item Code that this customer uses at their end. This will be shown in Sales Orders for the customer's reference. |

### Item Default

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company_section` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `default_warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 4 | `default_price_list` | Price List | Link | Price List |  |  | ✓ |  |  | Default price list for buying or selling this item |
| 5 | `default_discount_account` | Discount Account | Link | Account |  |  |  |  |  |  |
| 6 | `default_inventory_account` | Inventory Account | Link | Account |  |  |  |  |  | Stock account where inventory value for this item will be tracked |
| 7 | `inventory_account_currency` | Inventory Account Currency | Link | Currency |  |  |  |  |  |  |
| 8 | `column_break_general` | Inherited Default | Column Break |  |  |  |  |  |  |  |
| 9 | `vf_default_warehouse` | Warehouse | Read Only |  |  |  |  |  |  |  |
| 10 | `vf_default_price_list` | Price List | Read Only |  |  |  |  |  |  |  |
| 11 | `vf_default_discount_account` | Discount Account | Read Only |  |  |  |  |  |  |  |
| 12 | `vf_default_inventory_account` | Inventory Account | Read Only |  |  |  |  |  |  |  |
| 13 | `purchase_defaults` | Purchase Defaults | Section Break |  |  |  |  |  |  |  |
| 14 | `buying_cost_center` | Buying Cost Center | Link | Cost Center |  |  |  |  |  | Cost center used for tracking purchase expenses for this item |
| 15 | `default_supplier` | Supplier | Link | Supplier |  |  |  |  |  | This supplier will be auto-selected in new purchase transactions |
| 16 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  | Account where the cost of this item will be debited on purchase |
| 17 | `default_provisional_account` | Provisional Account (Service) | Link | Account |  |  |  |  |  | Provisional liability account used for service items before invoice is received |
| 18 | `purchase_expense_account` | Purchase Expense Account | Link | Account |  |  |  |  |  | Account to record additional purchase expenses like freight or customs |
| 19 | `purchase_expense_contra_account` | Purchase Expense Contra Account | Link | Account |  |  |  |  |  | Used to balance the books when recording extra purchase costs |
| 20 | `expenses_added_to_stock_account` | Expenses Added To Stock Account | Link | Account |  |  |  |  |  | Account to track value added to stock via Stock Entry, Stock Reconciliation or Landed Cost Voucher |
| 21 | `expenses_added_to_stock_contra_account` | Expenses Added To Stock Contra Account | Link | Account |  |  |  |  |  | Used to balance the books when recording expenses added to stock |
| 22 | `purchase_price_variance_account` | Purchase Price Variance Account | Link | Account |  |  |  |  |  | For Standard Cost items: the purchase price vs standard rate difference is booked here. Falls back to the Company's Default Purchase Price Variance Account. |
| 23 | `manufacturing_variance_account` | Manufacturing Variance Account | Link | Account |  |  |  |  |  | For Standard Cost items: the Manufacture/Repack consumed cost vs standard rate difference is booked here. Falls back to the Company's Default Manufacturing Variance Account. |
| 24 | `column_break_purchase` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `vf_buying_cost_center` | Buying Cost Center | Read Only |  |  |  |  |  |  |  |
| 26 | `vf_default_supplier` | Supplier | Read Only |  |  |  |  |  |  |  |
| 27 | `vf_expense_account` | Expense Account | Read Only |  |  |  |  |  |  |  |
| 28 | `vf_default_provisional_account` | Provisional Account (Service) | Read Only |  |  |  |  |  |  |  |
| 29 | `vf_purchase_expense_account` | Purchase Expense Account | Read Only |  |  |  |  |  |  |  |
| 30 | `vf_purchase_expense_contra_account` | Purchase Expense Contra Account | Read Only |  |  |  |  |  |  |  |
| 31 | `vf_expenses_added_to_stock_account` | Expenses Added To Stock Account | Read Only |  |  |  |  |  |  |  |
| 32 | `vf_expenses_added_to_stock_contra_account` | Expenses Added To Stock Contra Account | Read Only |  |  |  |  |  |  |  |
| 33 | `selling_defaults` | Sales Defaults | Section Break |  |  |  |  |  |  |  |
| 34 | `selling_cost_center` | Selling Cost Center | Link | Cost Center |  |  |  |  |  | Cost center used for tracking sales revenue for this item |
| 35 | `income_account` | Income Account | Link | Account |  |  |  |  |  | Account where revenue from selling this item will be credited |
| 36 | `column_break_sales` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `vf_selling_cost_center` | Selling Cost Center | Read Only |  |  |  |  |  |  |  |
| 38 | `vf_income_account` | Income Account | Read Only |  |  |  |  |  |  |  |
| 39 | `cost_of_good_sold_section` | Cost of Goods Sold | Section Break |  |  |  |  |  |  |  |
| 40 | `default_cogs_account` | COGS Account | Link | Account |  |  |  |  |  | Account where cost of goods sold will be posted when this item is sold |
| 41 | `column_break_cogs` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `vf_default_cogs_account` | COGS Account | Read Only |  |  |  |  |  |  |  |
| 43 | `deferred_accounting_defaults_section` | Deferred Accounting Defaults | Section Break |  |  |  |  |  |  |  |
| 44 | `deferred_expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 45 | `deferred_revenue_account` | Revenue Account | Link | Account |  |  |  |  |  |  |
| 46 | `column_break_deferred` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `vf_deferred_expense_account` | Deferred Expense Account | Read Only |  |  |  |  |  |  |  |
| 48 | `vf_deferred_revenue_account` | Deferred Revenue Account | Read Only |  |  |  |  |  |  |  |
| 49 | `column_break_njfg` | Item Override | Column Break |  |  |  |  |  |  |  |
| 50 | `column_break_ghzl` |  | Column Break |  |  |  |  |  |  |  |
| 51 | `column_break_ilsl` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `column_break_vnkl` |  | Column Break |  |  |  |  |  |  |  |
| 53 | `column_break_okiu` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `from_section` |  | Section Break |  |  |  |  |  |  |  |

### Item Lead Time Supplier

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier` | Supplier | Link | Supplier | ✓ |  | ✓ |  |  |  |
| 2 | `purchase_time` | Purchase Time (Days) | Int |  |  |  | ✓ |  |  |  |
| 3 | `buffer_time` | Buffer Time (Days) | Int |  |  |  | ✓ |  |  |  |
| 4 | `is_default` | Is Default | Check |  |  | 0 | ✓ |  |  |  |

### Item Quality Inspection Parameter

*child table — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `specification` | Parameter | Link | Quality Inspection Parameter | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Acceptance Criteria Value | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `acceptance_formula` | Acceptance Criteria Formula | Code | PythonExpression |  |  |  |  |  | Simple Python formula applied on Reading fields.<br> Numeric eg. 1: <b>reading_1 &gt; 0.2 and reading_1 &lt; 0.5</b><br> Numeric eg. 2: <b>mean &gt; 3.5</b> (mean of populated fields)<br> Value based eg.:  <b>reading_value in ("A", "B", "C")</b> |
| 5 | `formula_based_criteria` | Formula Based Criteria | Check |  |  | 0 |  |  |  |  |
| 6 | `min_value` | Minimum Value | Float |  |  |  | ✓ |  |  |  |
| 7 | `max_value` | Maximum Value | Float |  |  |  | ✓ |  |  |  |
| 8 | `numeric` | Numeric | Check |  |  | 1 | ✓ |  |  |  |
| 9 | `parameter_group` | Parameter Group | Link | Quality Inspection Parameter Group |  |  |  |  |  |  |

### Item Reorder

*child table · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `warehouse_group` | Check Availability in Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 2 | `warehouse` | Request for | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 3 | `warehouse_reorder_level` | Re-order Level | Float |  |  |  | ✓ |  |  |  |
| 4 | `warehouse_reorder_qty` | Re-order Qty | Float |  |  |  | ✓ |  |  |  |
| 5 | `material_request_type` | Material Request Type | Select | Purchase Transfer Material Issue Manufacture | ✓ |  | ✓ |  |  |  |

### Item Supplier

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier` | Supplier | Link | Supplier | ✓ |  | ✓ |  |  |  |
| 2 | `supplier_part_no` | Supplier Part Number | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_vcuv` |  | Column Break |  |  |  |  |  |  |  |

### Item Tax

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_tax_template` | Item Tax Template | Link | Item Tax Template | ✓ |  | ✓ |  |  |  |
| 2 | `tax_category` | Tax Category | Link | Tax Category |  |  | ✓ |  |  |  |
| 3 | `valid_from` | Valid From | Date |  |  |  | ✓ |  |  |  |
| 4 | `maximum_net_rate` | Maximum Net Rate | Float |  |  |  | ✓ |  |  |  |
| 5 | `minimum_net_rate` | Minimum Net Rate | Float |  |  |  | ✓ |  |  |  |

### Item Variant

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_attribute` | Item Attribute | Link | Item Attribute | ✓ |  | ✓ |  |  |  |
| 2 | `item_attribute_value` | Item Attribute Value | Data |  | ✓ |  | ✓ |  |  |  |

### Item Variant Attribute

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `variant_of` | Variant Of | Link | Item |  |  |  |  |  |  |
| 2 | `attribute` | Attribute | Link | Item Attribute | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `attribute_value` | Attribute Value | Data |  |  |  | ✓ |  |  |  |
| 5 | `numeric_values` | Numeric Values | Check |  |  | 0 |  |  |  |  |
| 6 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `from_range` | From Range | Float |  |  |  |  |  |  |  |
| 8 | `increment` | Increment | Float |  |  |  |  |  |  |  |
| 9 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `to_range` | To Range | Float |  |  |  |  |  |  |  |
| 11 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

### Item Website Specification

*child table — module Stock, service `stock`*
- Table for Item that will be shown in Web Site

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 2 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |

### Landed Cost Item

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |
| 3 | `receipt_document_type` | Receipt Document Type | Select | Purchase Invoice Purchase Receipt Stock Entry Subcontracting Receipt |  |  |  |  |  |  |
| 4 | `receipt_document` | Receipt Document | Dynamic Link | receipt_document_type |  |  |  |  |  |  |
| 5 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 7 | `rate` | Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 8 | `amount` | Amount | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 9 | `applicable_charges` | Applicable Charges | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 10 | `purchase_receipt_item` | Purchase Receipt Item | Data |  |  |  |  |  | ✓ |  |
| 11 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 12 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 13 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 |  |  | ✓ |  |
| 15 | `stock_entry_item` | Stock Entry Item | Data |  |  |  |  |  |  |  |

### Landed Cost Purchase Receipt

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `receipt_document_type` | Receipt Document Type | Select |  Purchase Invoice Purchase Receipt Stock Entry Subcontracting Receipt | ✓ |  | ✓ |  |  |  |
| 2 | `receipt_document` | Receipt Document | Dynamic Link | receipt_document_type | ✓ |  | ✓ |  |  |  |
| 3 | `supplier` | Supplier | Link | Supplier |  |  | ✓ |  |  |  |
| 4 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `posting_date` | Posting Date | Date |  |  |  |  |  |  |  |
| 6 | `grand_total` | Grand Total | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |

### Landed Cost Taxes and Charges

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  | ✓ |  | ✓ |  |  |  |
| 2 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `amount` | Amount | Currency | account_currency | ✓ |  | ✓ |  |  |  |
| 4 | `expense_account` | Expense Account | Link | Account |  |  | ✓ |  |  |  |
| 5 | `account_currency` | Account Currency | Link | Currency |  |  |  |  |  |  |
| 6 | `exchange_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 7 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 8 | `has_corrective_cost` | Has Corrective Cost | Check |  |  | 0 |  |  |  |  |
| 9 | `has_operating_cost` | Has Operating Cost | Check |  |  | 0 |  |  |  |  |
| 10 | `has_carried_cost` | Has Carried Cost | Check |  |  | 0 |  |  |  |  |
| 11 | `operation_id` | Operation ID | Data |  |  |  |  |  | ✓ |  |
| 12 | `qty` | Qty | Float |  |  |  |  |  | ✓ |  |
| 13 | `operating_component` | Operating Component | Data |  |  |  |  |  | ✓ |  |
| 14 | `item_row` | Item Row | Data |  |  |  |  |  | ✓ | The finished good row that takes all of this cost |
| 15 | `work_order` | Work Order | Link | Work Order |  |  |  |  | ✓ |  |
| 16 | `subcontracting_order_cost` | Subcontracting Order Cost | Data |  |  |  |  |  | ✓ | The Subcontracting Order additional cost row this cost is a share of |
| 17 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 18 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 19 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `project` | Project | Link | Project |  |  |  |  |  |  |

### Landed Cost Vendor Invoice

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `vendor_invoice` | Vendor Invoice | Link | Purchase Invoice |  |  | ✓ |  |  |  |
| 2 | `amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |

### Material Request Item

*child table · tracked · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 4 | `section_break_4` | Description | Section Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 6 | `image` | Image | Attach Image |  |  |  |  |  |  |  |
| 7 | `quantity_and_warehouse` | Quantity and Warehouse | Section Break |  |  |  |  |  |  |  |
| 8 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 9 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 10 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 11 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 12 | `warehouse` | Target Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 13 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `schedule_date` | Required By | Date |  | ✓ |  | ✓ |  |  |  |
| 15 | `rate` | Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 16 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 17 | `stock_qty` | Stock Qty | Float |  |  |  |  |  |  |  |
| 18 | `more_info` | More Information | Section Break |  |  |  |  |  |  |  |
| 19 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 20 | `brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 21 | `lead_time_date` | Lead Time Date | Date |  |  |  |  |  |  |  |
| 22 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 23 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 24 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 25 | `production_plan` | Production Plan | Link | Production Plan |  |  |  |  |  |  |
| 26 | `material_request_plan_item` | Material Request Plan Item | Data |  |  |  |  |  |  |  |
| 27 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `min_order_qty` | Min Order Qty | Float |  |  |  |  |  |  |  |
| 29 | `projected_qty` | Projected Qty | Float |  |  |  |  |  |  |  |
| 30 | `actual_qty` | Actual Qty | Float |  |  |  |  |  |  |  |
| 31 | `ordered_qty` | Completed Qty | Float |  |  |  |  |  |  |  |
| 32 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 33 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 34 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 35 | `received_qty` | Received Qty | Float |  |  |  |  |  |  |  |
| 36 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 37 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `manufacture_details` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 39 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 40 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 42 | `rate_and_amount_section_break` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `from_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 45 | `bom_no` | BOM No | Link | BOM |  |  |  |  |  |  |
| 46 | `section_break_46` |  | Section Break |  |  |  |  |  |  |  |
| 47 | `col_break_mfg` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `qty_info_sec_break` |  | Section Break |  |  |  |  |  |  |  |
| 49 | `qty_info_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 50 | `job_card_item` | Job Card Item | Data |  |  |  |  |  | ✓ |  |
| 51 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 52 | `column_break_glru` |  | Column Break |  |  |  |  |  |  |  |
| 53 | `wip_composite_asset` | WIP Composite Asset | Link | Asset |  |  |  |  |  |  |
| 54 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  | ✓ |  |
| 55 | `item_reorder_section` | Item Reorder | Section Break |  |  |  |  |  |  |  |
| 56 | `column_break_fdjh` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `reorder_level` | Reorder Level | Float |  |  |  |  |  |  |  |
| 58 | `reorder_qty` | Reorder Qty | Float |  |  |  |  |  |  |  |
| 59 | `projected_on_hand` | Projected On Hand | Float |  |  |  |  |  |  | If the reorder check is set at the Group warehouse level, the available quantity becomes the sum of the projected quantities of all its child warehouses. |
| 60 | `picked_qty` | Picked Qty | Float |  |  |  |  |  | ✓ |  |
| 61 | `packed_item` | Packed Item | Data |  |  |  |  |  | ✓ |  |

### Packed Item

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parent_item` | Parent Item | Link | Item |  |  | ✓ |  |  |  |
| 2 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 3 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  |  | Product Bundle version this row was packed from |
| 4 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |
| 7 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `warehouse` | From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 9 | `target_warehouse` | To Warehouse (Optional) | Link | Warehouse |  |  |  |  |  |  |
| 10 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 12 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 14 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 16 | `section_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `actual_qty` | Actual Qty | Float |  |  |  |  |  |  |  |
| 18 | `projected_qty` | Projected Qty | Float |  |  |  |  |  |  |  |
| 19 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 21 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 22 | `prevdoc_doctype` | Prevdoc DocType | Data |  |  |  |  |  | ✓ |  |
| 23 | `parent_detail_docname` | Parent Detail docname | Data |  |  |  |  |  | ✓ |  |
| 24 | `sales_order_packed_item` | Sales Order Packed Item | Data |  |  |  |  |  | ✓ |  |
| 25 | `return_against_packed_item` | Return Against Packed Item | Data |  |  |  |  |  | ✓ |  |
| 26 | `actual_batch_qty` | Actual Batch Quantity | Float |  |  |  |  |  |  |  |
| 27 | `incoming_rate` | Incoming Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 28 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  |  |
| 29 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 30 | `ordered_qty` | Ordered Qty | Float |  |  |  |  |  |  |  |
| 31 | `picked_qty` | Picked Qty | Float |  |  |  |  |  |  |  |
| 32 | `packed_qty` | Packed Qty | Float |  |  | 0 |  |  |  |  |
| 33 | `received_qty` | Received Qty | Float |  |  | 0 |  |  |  |  |
| 34 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 35 | `pick_serial_and_batch` | Pick Serial / Batch No | Button |  |  |  |  |  |  |  |
| 36 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 37 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 38 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 39 | `section_break_bgys` |  | Section Break |  |  |  |  |  |  |  |
| 40 | `column_break_qlha` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `delivered_by_supplier` | Supplier delivers to Customer | Check |  |  | 0 |  |  |  |  |
| 42 | `requested_qty` | Requested Qty | Float |  |  | 0 |  |  |  |  |
| 43 | `reserve_stock` | Reserve Stock | Check |  |  | 0 |  |  |  |  |

### Packing Slip Item

*child table · tracked · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 4 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 5 | `desc_section` | Description | Section Break |  |  |  |  |  |  |  |
| 6 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 7 | `quantity_section` | Quantity | Section Break |  |  |  |  |  |  |  |
| 8 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 9 | `net_weight` | Net Weight | Float |  |  |  | ✓ |  |  |  |
| 10 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `stock_uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 12 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 13 | `page_break` | Page Break | Check |  |  | 0 | ✓ |  |  |  |
| 14 | `dn_detail` | Delivery Note Item | Data |  |  |  | ✓ |  | ✓ |  |
| 15 | `pi_detail` | Delivery Note Packed Item | Data |  |  |  |  |  | ✓ |  |

### Pick List Item

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `qty` | Qty | Float |  | ✓ | 1 | ✓ |  |  |  |
| 2 | `picked_qty` | Picked Qty (in Stock UOM) | Float |  |  |  | ✓ |  |  |  |
| 3 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 4 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 5 | `description` | Description | Text |  |  |  |  |  |  |  |
| 6 | `serial_no` | Serial No | Small Text |  |  |  |  |  |  |  |
| 7 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 8 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 11 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 13 | `conversion_factor` | UOM Conversion Factor | Float |  |  |  |  |  |  |  |
| 14 | `stock_qty` | Qty (in Stock UOM) | Float |  |  |  | ✓ |  |  |  |
| 15 | `item_code` | Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 16 | `quantity_section` | Quantity | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_15` | Reference | Section Break |  |  |  |  |  |  |  |
| 18 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 19 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 20 | `serial_no_and_batch_section` | Serial No and Batch | Section Break |  |  |  |  |  |  |  |
| 21 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 23 | `material_request_item` | Material Request Item | Data |  |  |  |  |  |  |  |
| 24 | `item_group` | Item Group | Data |  |  |  |  |  |  |  |
| 25 | `product_bundle_item` | Product Bundle Item | Data |  |  |  |  |  | ✓ | product bundle item row's name in sales order. Also indicates that picked item is to be used for a product bundle |
| 26 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 27 | `pick_serial_and_batch` | Pick Serial / Batch No | Button |  |  |  |  |  |  |  |
| 28 | `stock_reserved_qty` | Stock Reserved Qty (in Stock UOM) | Float |  |  | 0 |  |  |  |  |
| 29 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 30 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 31 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 32 | `section_break_ecxc` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `column_break_belw` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `delivered_qty` | Delivered Qty (in Stock UOM) | Float |  |  | 0 |  |  |  |  |
| 35 | `transferred_qty` | Transferred Qty (in Stock UOM) | Float |  |  | 0 |  |  |  |  |
| 36 | `available_quantity_section` | Available Qty | Section Break |  |  |  |  |  |  |  |
| 37 | `actual_qty` | Qty (Warehouse) | Float |  |  |  |  |  |  |  |
| 38 | `column_break_kyek` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `company_total_stock` | Qty (Company) | Float |  |  |  |  |  |  |  |

### Price List Country

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `country` | Country | Link | Country | ✓ |  | ✓ |  |  |  |

### Purchase Receipt Item

*child table · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  |  |  |  |  |  |  |
| 2 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 4 | `supplier_part_no` | Supplier Part Number | Data |  |  |  |  |  | ✓ |  |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 7 | `section_break_4` | Description | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 9 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 10 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 11 | `received_and_accepted` | Received and Accepted | Section Break |  |  |  |  |  |  |  |
| 12 | `received_qty` | Received Quantity | Float |  | ✓ | 0 |  |  |  |  |
| 13 | `qty` | Accepted Quantity | Float |  |  |  | ✓ |  |  |  |
| 14 | `rejected_qty` | Rejected Quantity | Float |  |  |  | ✓ |  |  |  |
| 15 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 17 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 18 | `conversion_factor` | Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 19 | `retain_sample` | Retain Sample | Check |  |  | 0 |  |  |  |  |
| 20 | `sample_quantity` | Sample Quantity | Int |  |  |  |  |  |  |  |
| 21 | `rate_and_amount` | Rate and Amount | Section Break |  |  |  |  |  |  |  |
| 22 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 23 | `discount_percentage` | Discount on Price List Rate (%) | Percent |  |  |  |  |  |  |  |
| 24 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 25 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 27 | `sec_break1` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 29 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 30 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 32 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 33 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 34 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 35 | `section_break_29` |  | Section Break |  |  |  |  |  |  |  |
| 36 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 37 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 38 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 40 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 41 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 42 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 43 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 44 | `column_break_41` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 46 | `warehouse_and_reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 47 | `warehouse` | Accepted Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 48 | `rejected_warehouse` | Rejected Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 49 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 50 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 51 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 |  |  | ✓ |  |
| 52 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 53 | `schedule_date` | Required By | Date |  |  |  |  |  |  |  |
| 54 | `stock_qty` | Accepted Qty in Stock UOM | Float |  |  |  |  |  |  |  |
| 55 | `section_break_45` | Serial and Batch No | Section Break |  |  |  |  |  |  |  |
| 56 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 57 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 58 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 59 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  | ✓ |  |
| 60 | `col_break5` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 62 | `billed_amt` | Billed Amt | Currency | currency |  |  |  |  |  |  |
| 63 | `closed` | Closed | Check |  |  | 0 |  |  |  |  |
| 64 | `landed_cost_voucher_amount` | Landed Cost Voucher Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 65 | `brand` | Brand | Link | Brand |  |  |  |  | ✓ |  |
| 66 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 67 | `rm_supp_cost` | Raw Materials Supplied Cost | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 68 | `item_tax_amount` | Item Tax Amount Included in Value | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 69 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 70 | `item_tax_rate` | Item Tax Rate | Code |  |  |  |  |  | ✓ | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges |
| 71 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 72 | `section_break_80` |  | Section Break |  |  |  |  |  |  |  |
| 73 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 74 | `material_request_item` | Material Request Item | Data |  |  |  |  |  | ✓ |  |
| 75 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 76 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 77 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 78 | `manufacture_details` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 79 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 80 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 81 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 82 | `asset_location` | Asset Location | Link | Location |  |  |  |  |  |  |
| 83 | `asset_category` | Asset Category | Link | Asset Category |  |  |  |  |  |  |
| 84 | `from_warehouse` | From Warehouse | Link | Warehouse |  |  |  |  | ✓ |  |
| 85 | `purchase_receipt_item` | Purchase Receipt Item | Data |  |  |  |  |  | ✓ |  |
| 86 | `image_column` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `putaway_rule` | Putaway Rule | Link | Putaway Rule |  |  |  |  |  |  |
| 88 | `tracking_section` | Qty as Per Stock UOM | Section Break |  |  |  |  |  |  |  |
| 89 | `col_break_tracking_section` |  | Column Break |  |  |  |  |  |  |  |
| 90 | `returned_qty` | Returned Qty in Stock UOM | Float |  |  |  |  |  |  |  |
| 91 | `received_stock_qty` | Received Qty in Stock UOM | Float |  |  |  |  |  |  |  |
| 92 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 93 | `delivery_note_item` | Delivery Note Item | Data |  |  |  |  |  |  |  |
| 94 | `delivery_note_packed_item` | Delivery Note Packed Item | Data |  |  |  |  |  |  |  |
| 95 | `discount_and_margin_section` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 96 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 97 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 98 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 99 | `column_break_37` |  | Column Break |  |  |  |  |  |  |  |
| 100 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 101 | `purchase_invoice` | Purchase Invoice | Link | Purchase Invoice |  |  |  |  |  |  |
| 102 | `purchase_invoice_item` | Purchase Invoice Item | Data |  |  |  |  |  | ✓ |  |
| 103 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  | ✓ | Product Bundle version this row was packed from |
| 104 | `provisional_expense_account` | Provisional Expense Account | Link | Account |  |  |  |  |  |  |
| 105 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 106 | `column_break_102` |  | Column Break |  |  |  |  |  |  |  |
| 107 | `has_item_scanned` | Has Item Scanned | Check |  |  | 0 |  |  |  |  |
| 108 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 109 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 110 | `rejected_serial_no` | Rejected Serial No | Text |  |  |  |  |  |  |  |
| 111 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 112 | `rejected_serial_and_batch_bundle` | Rejected Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 113 | `add_serial_batch_for_rejected_qty` | Add Serial / Batch No (Rejected Qty) | Button |  |  |  |  |  |  |  |
| 114 | `section_break_3vxt` |  | Section Break |  |  |  |  |  |  |  |
| 115 | `column_break_tolu` |  | Column Break |  |  |  |  |  |  |  |
| 116 | `add_serial_batch_bundle` | Add Serial / Batch No | Button |  |  |  |  |  |  |  |
| 117 | `wip_composite_asset` | WIP Composite Asset | Link | Asset |  |  |  |  |  |  |
| 118 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 119 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 120 | `subcontracting_receipt_item` | Subcontracting Receipt Item | Data |  |  |  |  |  | ✓ |  |
| 121 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 122 | `return_qty_from_rejected_warehouse` | Return Qty from Rejected Warehouse | Check |  |  | 0 |  |  |  |  |
| 123 | `sales_incoming_rate` | Sales Incoming Rate | Currency | Company:company:default_currency |  |  |  |  | ✓ | Valuation rate for the item as per Sales Invoice (Only for Internal Transfers) |
| 124 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 125 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 126 | `amount_difference_with_purchase_invoice` | Amount Difference with Purchase Invoice | Currency |  |  |  |  |  |  |  |
| 127 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 128 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 129 | `rejected_serial_batch_entries_section` | Rejected Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 130 | `rejected_serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |

### Quality Inspection Reading

*child table · tracked — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `specification` | Parameter | Link | Quality Inspection Parameter | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Acceptance Criteria Value | Data |  |  |  |  |  |  |  |
| 3 | `reading_1` | Reading 1 | Data |  |  |  | ✓ |  |  |  |
| 4 | `reading_2` | Reading 2 | Data |  |  |  |  |  |  |  |
| 5 | `reading_3` | Reading 3 | Data |  |  |  |  |  |  |  |
| 6 | `reading_4` | Reading 4 | Data |  |  |  |  |  |  |  |
| 7 | `reading_5` | Reading 5 | Data |  |  |  |  |  |  |  |
| 8 | `reading_6` | Reading 6 | Data |  |  |  |  |  |  |  |
| 9 | `reading_7` | Reading 7 | Data |  |  |  |  |  |  |  |
| 10 | `reading_8` | Reading 8 | Data |  |  |  |  |  |  |  |
| 11 | `reading_9` | Reading 9 | Data |  |  |  |  |  |  |  |
| 12 | `reading_10` | Reading 10 | Data |  |  |  |  |  |  |  |
| 13 | `status` | Status | Select |  Accepted Rejected |  | Accepted | ✓ |  |  |  |
| 14 | `section_break_3` | Value Based Inspection | Section Break |  |  |  |  |  |  |  |
| 15 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `acceptance_formula` | Acceptance Criteria Formula | Code |  |  |  |  |  |  | Simple Python formula applied on Reading fields.<br> Numeric eg. 1: <b>reading_1 &gt; 0.2 and reading_1 &lt; 0.5</b><br> Numeric eg. 2: <b>mean &gt; 3.5</b> (mean of populated fields)<br> Value based eg.:  <b>reading_value in ("A", "B", "C")</b> |
| 17 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `formula_based_criteria` | Formula Based Criteria | Check |  |  | 0 |  |  |  |  |
| 20 | `min_value` | Minimum Value | Float |  |  |  |  |  |  | Applied on each reading. |
| 21 | `max_value` | Maximum Value | Float |  |  |  |  |  |  | Applied on each reading. |
| 22 | `reading_value` | Reading Value | Data |  |  |  | ✓ |  |  |  |
| 23 | `section_break_14` | Numeric Inspection | Section Break |  |  |  |  |  |  |  |
| 24 | `manual_inspection` | Manual Inspection | Check |  |  | 0 |  |  |  | Set the status manually. |
| 25 | `numeric` | Numeric | Check |  |  | 1 | ✓ |  |  |  |
| 26 | `parameter_group` | Parameter Group | Link | Quality Inspection Parameter Group |  |  |  |  |  |  |

### Serial and Batch Entry

*child table — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `serial_no` | Serial No | Link | Serial No |  |  | ✓ |  |  |  |
| 2 | `batch_no` | Batch No | Link | Batch |  |  | ✓ |  |  |  |
| 3 | `qty` | Qty | Float |  |  | 1 | ✓ |  |  |  |
| 4 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `section_break_6` | Rate Section | Section Break |  |  |  |  |  |  |  |
| 7 | `incoming_rate` | Valuation Rate | Float |  |  |  |  |  |  |  |
| 8 | `outgoing_rate` | Outgoing Rate | Float |  |  |  |  |  | ✓ |  |
| 9 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `stock_value_difference` | Change in Stock Value | Float |  |  |  |  |  |  |  |
| 11 | `is_outward` | Is Outward | Check |  |  | 0 |  |  | ✓ |  |
| 12 | `stock_queue` | FIFO Stock Queue (qty, rate) | Small Text |  |  |  |  |  |  |  |
| 13 | `delivered_qty` | Delivered Qty | Float |  |  | 0 |  |  |  |  |
| 14 | `section_break_gmim` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `reference_for_reservation` | Reference for Reservation | Data |  |  |  |  |  | ✓ |  |
| 16 | `posting_datetime` | Posting Datetime | Datetime |  |  |  |  |  |  |  |
| 17 | `voucher_type` | Voucher Type | Data |  |  |  |  |  |  |  |
| 18 | `voucher_no` | Voucher No | Data |  |  |  |  |  |  |  |
| 19 | `voucher_detail_no` | Voucher Detail No | Data |  |  |  |  |  |  |  |
| 20 | `type_of_transaction` | Type of Transaction | Data |  |  |  |  |  |  |  |
| 21 | `column_break_eykr` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `is_cancelled` | Is Cancelled | Check |  |  | 0 |  |  |  |  |
| 23 | `item_code` | Item Code | Link | Item |  |  |  |  |  |  |
| 24 | `fg_serial_no` | Finished Good Serial No | Link | Serial No |  |  |  |  |  | Finished good serial no this raw material was consumed into (Manufacture / Repack) |
| 25 | `fg_batch_no` | Finished Good Batch No | Link | Batch |  |  |  |  |  | Finished good batch this raw material was consumed into (Manufacture / Repack) |
| 26 | `finished_good_section` | Finished Good | Section Break |  |  |  |  |  |  |  |
| 27 | `column_break_fg` |  | Column Break |  |  |  |  |  |  |  |

### Shipment Delivery Note

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `delivery_note` | Delivery Note | Link | Delivery Note | ✓ |  | ✓ |  |  |  |
| 2 | `grand_total` | Value | Currency |  |  |  | ✓ |  |  |  |

### Shipment Parcel

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `length` | Length (cm) | Float |  |  |  | ✓ |  |  |  |
| 2 | `width` | Width (cm) | Float |  |  |  | ✓ |  |  |  |
| 3 | `height` | Height (cm) | Float |  |  |  | ✓ |  |  |  |
| 4 | `weight` | Weight (kg) | Float |  | ✓ |  | ✓ |  |  |  |
| 5 | `count` | Count | Int |  | ✓ | 1 | ✓ |  |  |  |

### Stock Entry Detail

*child table · naming:Random — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  |  |  |  |  |  |  |
| 2 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `s_warehouse` | Source Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 4 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `t_warehouse` | Target Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 6 | `sec_break1` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 8 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 10 | `section_break_8` | Description | Section Break |  |  |  |  |  |  |  |
| 11 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 14 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 15 | `qty` | Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 16 | `basic_rate` | Basic Rate (as per Stock UOM) | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 17 | `basic_amount` | Basic Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `additional_cost` | Additional Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 19 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 20 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 21 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |
| 23 | `conversion_factor` | Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 24 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 25 | `transfer_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 26 | `retain_sample` | Retain Sample | Check |  |  | 0 |  |  |  |  |
| 27 | `sample_quantity` | Sample Quantity | Int |  |  |  |  |  |  |  |
| 28 | `serial_no_batch` | Serial No / Batch | Section Break |  |  |  |  |  |  |  |
| 29 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 30 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 32 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 33 | `accounting` | Accounting | Section Break |  |  |  |  |  |  |  |
| 34 | `expense_account` | Difference Account | Link | Account |  |  |  |  |  |  |
| 35 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 36 | `more_info` | More Information | Section Break |  |  |  |  |  |  |  |
| 37 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 38 | `actual_qty` | Actual Qty (at source/target) | Float |  |  |  |  |  |  |  |
| 39 | `bom_no` | BOM No | Link | BOM |  |  |  |  | ✓ | BOM No. for a Finished Good Item |
| 40 | `allow_alternative_item` | Allow Alternative Item | Check |  |  | 0 |  |  |  |  |
| 41 | `col_break6` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `material_request` | Material Request | Link | Material Request |  |  |  |  | ✓ | Material Request used to make this Stock Entry |
| 43 | `material_request_item` | Material Request Item | Link | Material Request Item |  |  |  |  | ✓ |  |
| 44 | `pick_list_item` | Pick List Item | Link | Pick List Item |  |  |  |  | ✓ |  |
| 45 | `original_item` | Original Item | Link | Item |  |  |  |  | ✓ |  |
| 46 | `subcontracted_item` | Subcontracted Item | Link | Item |  |  |  |  |  |  |
| 47 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 48 | `against_stock_entry` | Against Stock Entry | Link | Stock Entry |  |  |  |  |  |  |
| 49 | `ste_detail` | Stock Entry Child | Data |  |  |  |  |  |  |  |
| 50 | `column_break_51` |  | Column Break |  |  |  |  |  |  |  |
| 51 | `transferred_qty` | Transferred Qty | Float |  |  |  |  |  |  |  |
| 52 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 53 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `item_group` | Item Group | Data |  |  |  |  |  |  |  |
| 55 | `reference_purchase_receipt` | Reference Purchase Receipt | Link | Purchase Receipt |  |  |  |  |  |  |
| 56 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 57 | `po_detail` | PO Supplied Item | Data |  |  |  |  |  | ✓ |  |
| 58 | `sco_rm_detail` | SCO Supplied Item | Data |  |  |  |  |  | ✓ |  |
| 59 | `set_basic_rate_manually` | Set Basic Rate Manually | Check |  |  | 0 |  |  |  |  |
| 60 | `putaway_rule` | Putaway Rule | Link | Putaway Rule |  |  |  |  |  |  |
| 61 | `quantity_section` | Quantity | Section Break |  |  |  |  |  |  |  |
| 62 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 63 | `rates_section` | Rates | Section Break |  |  |  |  |  |  |  |
| 64 | `is_finished_item` | Is Finished Item | Check |  |  | 0 |  |  |  |  |
| 65 | `job_card_item` | Job Card Item | Data |  |  |  |  |  | ✓ |  |
| 66 | `has_item_scanned` | Has Item Scanned | Check |  |  | 0 |  |  |  |  |
| 67 | `add_serial_batch_bundle` | Add Serial / Batch No | Button |  |  |  |  |  |  |  |
| 68 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 69 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 70 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 71 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 72 | `section_break_rdtg` |  | Section Break |  |  |  |  |  |  |  |
| 73 | `column_break_prps` |  | Column Break |  |  |  |  |  |  |  |
| 74 | `landed_cost_voucher_amount` | Landed Cost Voucher Amount | Currency |  |  |  |  |  |  |  |
| 75 | `customer_provided_item_cost` | Customer Provided Item Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 76 | `scio_detail` | SCIO Detail | Data |  |  |  |  |  | ✓ |  |
| 77 | `against_fg` | Against Finished Good | Link | Subcontracting Inward Order Item |  |  |  |  |  |  |
| 78 | `secondary_item_type` | Type | Select |  Co-Product By-Product Scrap Additional Finished Good |  |  |  |  |  |  |
| 79 | `bom_secondary_item` | BOM Secondary Item | Data |  |  |  |  |  | ✓ |  |
| 80 | `valuation_type` | Valuation Type | Select |  Valuation Rate % of Component Cost Manual |  |  |  |  |  |  |

### Stock Reconciliation Item

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `barcode` | Barcode | Data |  |  |  |  |  |  |  |
| 2 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 4 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 5 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `qty` | Quantity | Float |  |  |  | ✓ |  |  |  |
| 7 | `stock_uom` | Stock UOM | Link | UOM |  |  | ✓ |  |  |  |
| 8 | `valuation_rate` | Valuation Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 9 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 10 | `serial_no_and_batch_section` | Serial No and Batch | Section Break |  |  |  |  |  |  |  |
| 11 | `serial_no` | Serial No | Long Text |  |  |  |  |  |  |  |
| 12 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `section_break_3` | Before reconciliation | Section Break |  |  |  |  |  |  |  |
| 14 | `current_qty` | Current Qty | Float |  |  | 0 |  |  |  |  |
| 15 | `current_serial_no` | Current Serial No | Long Text |  |  |  |  |  |  |  |
| 16 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `current_valuation_rate` | Current Valuation Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 18 | `current_amount` | Current Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 19 | `section_break_14` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `quantity_difference` | Quantity Difference | Read Only |  |  |  |  |  |  |  |
| 21 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `amount_difference` | Amount Difference | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 23 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 24 | `allow_zero_valuation_rate` | Allow Zero Valuation Rate | Check |  |  | 0 |  |  |  |  |
| 25 | `has_item_scanned` | Has Item Scanned | Data |  |  |  |  |  |  |  |
| 26 | `serial_and_batch_bundle` | Serial / Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 27 | `current_serial_and_batch_bundle` | Current Serial / Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 28 | `add_serial_batch_bundle` | Add Serial / Batch No | Button |  |  |  |  |  |  |  |
| 29 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 30 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 31 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 32 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 33 | `section_break_lypk` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `column_break_eefq` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `reconcile_all_serial_batch` | Reconcile All Serial Nos / Batches | Check |  |  | 0 |  |  |  |  |

### UOM Conversion Detail

*child table — module Stock, service `stock`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 2 | `conversion_factor` | Conversion Factor | Float |  |  |  | ✓ |  |  |  |
| 3 | `column_break_nmeg` |  | Column Break |  |  |  |  |  |  |  |

### Variant Field

*child table · tracked — module Stock, service `stock`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `field_name` | Field Name | Autocomplete |  | ✓ |  | ✓ |  |  |  |
