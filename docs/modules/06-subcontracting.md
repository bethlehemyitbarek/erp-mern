# Module 6: Subcontracting

**13 DocTypes** — 4 standalone, 9 child tables.

## Functional Requirements

Outsource manufacturing: subcontracting BOMs (finished good + service item + raw materials), subcontracting orders (RM supply to supplier warehouse, consumption), receipts, inward orders.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Subcontracting BOM | doc | `format:SB-{####}` | buying | ✓ |
| Subcontracting Inward Order | submittable | `naming_series:` | buying | ✓ |
| Subcontracting Inward Order Item | child | `hash` | buying | — |
| Subcontracting Inward Order Received Item | child | `auto` | buying | — |
| Subcontracting Inward Order Secondary Item | child | `auto` | buying | — |
| Subcontracting Inward Order Service Item | child | `hash` | buying | — |
| Subcontracting Order | submittable | `naming_series:` | buying | ✓ |
| Subcontracting Order Item | child | `hash` | buying | — |
| Subcontracting Order Service Item | child | `hash` | buying | — |
| Subcontracting Order Supplied Item | child | `auto` | buying | — |
| Subcontracting Receipt | submittable | `naming_series:` | buying | ✓ |
| Subcontracting Receipt Item | child | `hash` | buying | — |
| Subcontracting Receipt Supplied Item | child | `auto` | buying | — |

---

### Subcontracting BOM

*standalone · tracked · naming:Expression — module Subcontracting, service `buying`*
- **Naming:** `format:SB-{####}`
- The materials a subcontractor uses to make an item for you.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Manufacturing User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `is_active` | Is Active | Check |  |  | 1 | ✓ |  |  |  |
| 2 | `section_break_dsjm` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `finished_good` | Finished Good | Link | Item | ✓ |  | ✓ |  |  |  |
| 4 | `finished_good_qty` | Finished Good Qty | Float |  | ✓ | 1 |  |  |  |  |
| 5 | `finished_good_bom` | Finished Good BOM | Link | BOM | ✓ |  | ✓ |  |  |  |
| 6 | `section_break_qdw9` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `service_item` | Service Item | Link | Item | ✓ |  | ✓ |  |  |  |
| 8 | `service_item_qty` | Service Item Qty | Float |  | ✓ | 1 |  |  |  |  |
| 9 | `service_item_uom` | Service Item UOM | Link | UOM | ✓ |  |  |  |  |  |
| 10 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  | Service Item Qty / Finished Good Qty |
| 11 | `column_break_quoy` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `finished_good_uom` | Finished Good UOM | Link | UOM |  |  |  |  |  |  |
| 13 | `column_break_uzmw` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/subcontracting_bom.js`): hooks [validate]

### Subcontracting Inward Order

*standalone · submittable · tracked · naming:By "Naming Series" field — module Subcontracting, service `buying`*
- **Naming:** `naming_series:`
- An order to make items for a customer from materials they send.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | SCI-ORD-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `sales_order` | Subcontracting Sales Order | Link | Sales Order | ✓ |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 5 | `customer_name` | Customer Name | Data |  | ✓ |  |  |  |  |  |
| 6 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 8 | `transaction_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 9 | `amended_from` | Amended From | Link | Subcontracting Inward Order |  |  |  |  |  |  |
| 10 | `items` | Items | Table | Subcontracting Inward Order Item | ✓ |  |  |  |  |  |
| 11 | `service_items_section` | Service Items | Section Break |  |  |  |  |  |  |  |
| 12 | `service_items` | Service Items | Table | Subcontracting Inward Order Service Item | ✓ |  |  |  |  |  |
| 13 | `raw_materials_received_section` | Raw Materials Required | Section Break |  |  |  |  |  |  |  |
| 14 | `received_items` | Required Items | Table | Subcontracting Inward Order Received Item |  |  |  |  |  |  |
| 15 | `order_status_section` | Order Status | Section Break |  |  |  |  |  |  |  |
| 16 | `status` | Status | Select | Draft Open Ongoing Produced Delivered Returned Cancelled Closed | ✓ | Draft |  |  |  |  |
| 17 | `column_break_39` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `per_delivered` | % Delivered | Percent |  |  |  | ✓ |  |  |  |
| 19 | `tab_other_info` | Other Info | Tab Break |  |  |  |  |  |  |  |
| 20 | `tab_connections` | Connections | Tab Break |  |  |  |  |  |  |  |
| 21 | `per_produced` | % Produced | Percent |  |  |  | ✓ |  |  |  |
| 22 | `items_section` | Items | Section Break |  |  |  |  |  |  |  |
| 23 | `per_process_loss` | % Process Loss | Percent |  |  |  | ✓ |  |  |  |
| 24 | `set_delivery_warehouse` | Set Delivery Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 25 | `customer_warehouse` | Customer Warehouse | Link | Warehouse | ✓ |  |  |  |  |  |
| 26 | `scrap_items_generated_section` | Secondary Items Generated | Section Break |  |  |  |  |  |  |  |
| 27 | `per_returned` | % Returned | Percent |  |  |  | ✓ |  |  |  |
| 28 | `per_raw_material_returned` | % Raw Material Returned | Percent |  |  |  | ✓ |  |  |  |
| 29 | `per_raw_material_received` | % Raw Material Received | Percent |  |  |  | ✓ |  |  |  |
| 30 | `currency` | Customer Currency | Link | Currency |  |  |  |  | ✓ |  |
| 31 | `secondary_items` | Secondary Items | Table | Subcontracting Inward Order Secondary Item |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/subcontracting_inward_order.js`): hooks [validate, onSubmit, onCancel]

### Subcontracting Order

*standalone · submittable · tracked · naming:By "Naming Series" field — module Subcontracting, service `buying`*
- **Naming:** `naming_series:`
- An order for a subcontractor to make items from your materials.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | SC-ORD-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `purchase_order` | Subcontracting Purchase Order | Link | Purchase Order | ✓ |  |  |  |  |  |
| 4 | `supplier` | Job Worker | Link | Supplier | ✓ |  |  |  |  |  |
| 5 | `supplier_name` | Job Worker Name | Data |  | ✓ |  |  |  |  |  |
| 6 | `supplier_warehouse` | Job Worker Warehouse | Link | Warehouse | ✓ |  |  |  |  |  |
| 7 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 9 | `transaction_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 10 | `schedule_date` | Required By | Date |  |  |  |  |  |  |  |
| 11 | `amended_from` | Amended From | Link | Subcontracting Order |  |  |  |  |  |  |
| 12 | `tab_address_and_contact` | Address and Contact | Tab Break |  |  |  |  |  |  |  |
| 13 | `supplier_address` | Job Worker Address | Link | Address |  |  |  |  |  |  |
| 14 | `address_display` | Job Worker Address Details | Text Editor |  |  |  |  |  |  |  |
| 15 | `contact_person` | Job Worker Contact | Link | Contact |  |  |  |  |  |  |
| 16 | `contact_display` | Contact Name | Small Text |  |  |  |  |  |  |  |
| 17 | `contact_mobile` | Contact Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 18 | `contact_email` | Contact Email | Small Text | Email |  |  |  |  |  |  |
| 19 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `shipping_address` | Company Shipping Address | Link | Address |  |  |  |  |  |  |
| 21 | `shipping_address_display` | Shipping Address Details | Text Editor |  |  |  |  |  |  |  |
| 22 | `billing_address` | Company Billing Address | Link | Address |  |  |  |  |  |  |
| 23 | `billing_address_display` | Billing Address Details | Text Editor |  |  |  |  |  |  |  |
| 24 | `section_break_24` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `set_warehouse` | Set Target Warehouse | Link | Warehouse |  |  |  |  |  | Sets 'Warehouse' in each row of the Items table. |
| 27 | `items` | Items | Table | Subcontracting Order Item | ✓ |  |  |  |  |  |
| 28 | `section_break_32` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 30 | `column_break_29` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `total` | Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 32 | `service_items_section` | Service Items | Section Break |  |  |  |  |  |  |  |
| 33 | `service_items` | Service Items | Table | Subcontracting Order Service Item | ✓ |  |  |  |  |  |
| 34 | `raw_materials_supplied_section` | Raw Materials Supplied | Section Break |  |  |  |  |  |  |  |
| 35 | `set_reserve_warehouse` | Set Reserve Warehouse | Link | Warehouse |  |  |  |  |  | Sets 'Reserve Warehouse' in each row of the Supplied Items table. |
| 36 | `supplied_items` | Supplied Items | Table | Subcontracting Order Supplied Item |  |  |  |  |  |  |
| 37 | `tab_additional_costs` | Additional Costs | Tab Break |  |  |  |  |  |  |  |
| 38 | `additional_costs` | Additional Costs | Table | Landed Cost Taxes and Charges |  |  |  |  |  |  |
| 39 | `total_additional_costs` | Total Additional Costs | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 40 | `order_status_section` | Order Status | Section Break |  |  |  |  |  |  |  |
| 41 | `status` | Status | Select | Draft Open Partially Received Completed Material Transferred Partial Material Transferred Cancelled Closed | ✓ | Draft |  |  |  |  |
| 42 | `column_break_39` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `per_received` | % Received | Percent |  |  |  | ✓ |  |  |  |
| 44 | `printing_settings_section` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 45 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 46 | `column_break_43` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 48 | `distribute_additional_costs_based_on` | Distribute Additional Costs Based On  | Select | Qty Amount |  | Qty |  |  |  |  |
| 49 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 50 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 51 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 53 | `tab_other_info` | Other Info | Tab Break |  |  |  |  |  |  |  |
| 54 | `tab_connections` | Connections | Tab Break |  |  |  |  |  |  |  |
| 55 | `supplier_currency` | Job Worker Currency | Link | Currency |  |  |  |  | ✓ |  |
| 56 | `conversion_rate` | Exchange Rate | Float |  |  | 1 |  |  | ✓ |  |
| 57 | `reserve_stock` | Reserve Stock | Check |  |  | 0 |  |  |  |  |
| 58 | `production_plan` | Production Plan | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/buying/controllers/subcontracting_order.js`): hooks [validate, onSubmit, onCancel]

### Subcontracting Receipt

*standalone · submittable · tracked · naming:By "Naming Series" field — module Subcontracting, service `buying`*
- **Naming:** `naming_series:`
- Items received from a subcontractor.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | MAT-SCR-.YYYY.- MAT-SCR-RET-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `supplier` | Job Worker | Link | Supplier | ✓ |  |  |  |  |  |
| 4 | `supplier_name` | Job Worker Name | Data |  |  |  |  |  |  |  |
| 5 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `posting_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 7 | `posting_time` | Posting Time | Time |  | ✓ | Now |  |  |  | Time at which materials were received |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 9 | `tab_addresses` | Address and Contact | Tab Break |  |  |  |  |  |  |  |
| 10 | `supplier_address` | Select Job Worker Address | Link | Address |  |  |  |  |  |  |
| 11 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 12 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 13 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 14 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 15 | `contact_email` | Contact Email | Small Text | Email |  |  |  |  |  |  |
| 16 | `col_break_address` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `shipping_address` | Select Shipping Address | Link | Address |  |  |  |  |  |  |
| 18 | `shipping_address_display` | Shipping Address | Text Editor |  |  |  |  |  |  |  |
| 19 | `sec_warehouse` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `set_warehouse` | Accepted Warehouse | Link | Warehouse |  |  |  |  |  | Sets 'Accepted Warehouse' in each row of the Items table. |
| 21 | `rejected_warehouse` | Rejected Warehouse | Link | Warehouse |  |  |  |  |  | Sets 'Rejected Warehouse' in each row of the Items table. |
| 22 | `col_break_warehouse` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `supplier_warehouse` | Job Worker Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 24 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 25 | `items` | Items | Table | Subcontracting Receipt Item | ✓ |  |  |  |  |  |
| 26 | `get_current_stock` | Get Current Stock | Button | get_current_stock |  |  |  |  |  |  |
| 27 | `raw_material_details` | Raw Materials Consumed | Section Break | fa fa-table |  |  |  |  |  |  |
| 28 | `supplied_items` | Consumed Items | Table | Subcontracting Receipt Supplied Item |  |  |  |  |  |  |
| 29 | `section_break0` |  | Section Break |  |  |  |  |  |  |  |
| 30 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 31 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `total` | Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 33 | `section_break_46` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 35 | `bill_no` | Bill No | Data |  |  |  |  |  | ✓ |  |
| 36 | `bill_date` | Bill Date | Date |  |  |  |  |  | ✓ |  |
| 37 | `more_info` | More Information | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 38 | `status` | Status | Select |  Draft Completed Return Return Issued Cancelled Closed | ✓ | Draft |  |  |  |  |
| 39 | `amended_from` | Amended From | Link | Subcontracting Receipt |  |  |  |  | ✓ |  |
| 40 | `range` | Range | Data |  |  |  |  |  | ✓ |  |
| 41 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `subscription_detail` | Auto Repeat Detail | Section Break |  |  |  |  |  |  |  |
| 43 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 44 | `printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 45 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 46 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 47 | `language` | Print Language | Data |  |  |  |  |  |  |  |
| 48 | `column_break_97` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `other_details` | Other Details | HTML | <div class="columnHeading">Other Details</div> |  |  |  |  | ✓ |  |
| 50 | `instructions` | Instructions | Small Text |  |  |  |  |  |  |  |
| 51 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 52 | `transporter_info` | Transporter Details | Section Break | fa fa-truck |  |  |  |  |  |  |
| 53 | `transporter_name` | Transporter Name | Data |  |  |  |  |  |  |  |
| 54 | `column_break5` |  | Column Break |  |  |  |  |  |  |  |
| 55 | `lr_no` | Vehicle Number | Data |  |  |  |  |  |  |  |
| 56 | `lr_date` | Vehicle Date | Date |  |  |  |  |  |  |  |
| 57 | `billing_address` | Select Billing Address | Link | Address |  |  |  |  |  |  |
| 58 | `billing_address_display` | Billing Address | Text Editor |  |  |  |  |  |  |  |
| 59 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  |  |
| 60 | `is_return` | Is Return | Check |  |  | 0 |  |  |  |  |
| 61 | `return_against` | Return Against Subcontracting Receipt | Link | Subcontracting Receipt |  |  |  |  |  |  |
| 62 | `column_break_39` |  | Column Break |  |  |  |  |  |  |  |
| 63 | `per_returned` | % Returned | Percent |  |  |  | ✓ |  |  |  |
| 64 | `accounting_dimensions_section` | Accounting Dimensions  | Section Break |  |  |  |  |  |  |  |
| 65 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 66 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 68 | `tab_additional_costs` | Additional Costs | Tab Break |  |  |  |  |  |  |  |
| 69 | `distribute_additional_costs_based_on` | Distribute Additional Costs Based On  | Select | Qty Amount |  | Qty |  |  |  |  |
| 70 | `additional_costs` | Additional Costs | Table | Landed Cost Taxes and Charges |  |  |  |  |  |  |
| 71 | `total_additional_costs` | Total Additional Costs | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 72 | `set_posting_time` | Edit Posting Date and Time | Check |  |  | 0 |  |  |  |  |
| 73 | `supplier_delivery_note` | Job Worker Delivery Note | Data |  |  |  |  |  |  |  |
| 74 | `raw_materials_consumed_section` | Raw Materials Actions | Section Break |  |  |  |  |  |  |  |
| 75 | `reset_raw_materials_table` | Reset Raw Materials Table | Button |  |  |  |  |  |  | Click this button if you encounter a negative stock error for a serial or batch item. The system will fetch the available serials or batches automatically. |
| 76 | `column_break_uinr` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `tab_other_info` | Other Info | Tab Break |  |  |  |  |  |  |  |
| 78 | `order_status_section` | Order Status | Section Break |  |  |  |  |  |  |  |
| 79 | `tab_connections` | Connections | Tab Break |  |  |  |  |  |  |  |
| 80 | `get_secondary_items` | Get Secondary Items | Button | get_secondary_items |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/subcontracting_receipt.js`): hooks [validate, onSubmit, onCancel]

---

## Child Tables

### Subcontracting Inward Order Item

*child table · tracked · naming:Random — module Subcontracting, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `qty` | Quantity | Float |  | ✓ | 1 | ✓ |  |  |  |
| 5 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 7 | `conversion_factor` | Conversion Factor | Float |  |  | 1 |  |  | ✓ |  |
| 8 | `bom` | BOM | Link | BOM | ✓ |  | ✓ |  |  |  |
| 9 | `include_exploded_items` | Include Exploded Items | Check |  |  | 0 |  |  |  |  |
| 10 | `delivered_qty` | Delivered Qty | Float |  |  | 0 | ✓ |  |  |  |
| 11 | `returned_qty` | Returned Qty | Float |  |  | 0 |  |  |  |  |
| 12 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 13 | `subcontracting_conversion_factor` | Subcontracting Conversion Factor | Float |  |  |  |  |  | ✓ |  |
| 14 | `produced_qty` | Produced Qty | Float |  |  | 0 |  |  |  |  |
| 15 | `process_loss_qty` | Process Loss Qty | Float |  |  | 0 |  |  |  |  |
| 16 | `quantity_section` | Quantity | Section Break |  |  |  |  |  |  |  |
| 17 | `delivery_warehouse` | Delivery Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |

### Subcontracting Inward Order Received Item

*child table — module Subcontracting, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `main_item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `rm_item_code` | Raw Material Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 5 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `bom_detail_no` | BOM Detail No | Data |  |  |  |  |  |  |  |
| 7 | `reference_name` | Reference Name | Data |  | ✓ |  |  |  |  |  |
| 8 | `section_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `required_qty` | Required Qty | Float |  |  | 0 | ✓ |  |  |  |
| 10 | `received_qty` | Received Qty | Float |  |  | 0 | ✓ |  |  |  |
| 11 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `consumed_qty` | Consumed Qty | Float |  |  | 0 |  |  |  |  |
| 13 | `returned_qty` | Returned Qty | Float |  |  | 0 |  |  |  |  |
| 14 | `work_order_qty` | Work Order Qty | Float |  |  | 0 |  |  |  |  |
| 15 | `is_customer_provided_item` | Is Customer Provided Item | Check |  | ✓ | 0 |  |  |  |  |
| 16 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 17 | `billed_qty` | Billed Qty | Float |  |  | 0 |  |  |  |  |
| 18 | `is_additional_item` | Is Additional Item | Check |  |  | 0 |  |  |  |  |
| 19 | `section_break_yhve` |  | Section Break |  |  |  |  |  |  |  |
| 20 | `rate` | Rate | Currency | Company:company:default_currency |  | 0 |  |  |  |  |

### Subcontracting Inward Order Secondary Item

*child table — module Subcontracting, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_hoxe` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 4 | `column_break_rptg` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `reference_name` | Reference Name | Data |  | ✓ |  |  |  |  |  |
| 6 | `section_break_gqk9` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `produced_qty` | Produced Qty | Float |  | ✓ | 0 | ✓ |  |  |  |
| 8 | `delivered_qty` | Delivered Qty | Float |  | ✓ | 0 | ✓ |  |  |  |
| 9 | `fg_item_code` | Finished Good Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 10 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  |  |  |  |  |
| 11 | `column_break_n4xc` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `secondary_item_type` | Type | Select | Co-Product By-Product Scrap Additional Finished Good | ✓ |  |  |  |  |  |
| 13 | `column_break_jkzt` |  | Column Break |  |  |  |  |  |  |  |

### Subcontracting Inward Order Service Item

*child table · naming:Random — module Subcontracting, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 4 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 5 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 6 | `fg_item` | Finished Good Item | Link | Item | ✓ |  |  |  |  |  |
| 7 | `fg_item_qty` | Finished Good Item Quantity | Float |  | ✓ | 1 |  |  |  |  |
| 8 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 14 | `uom` | UOM | Link | UOM | ✓ |  |  |  |  |  |

### Subcontracting Order Item

*child table · tracked · naming:Random — module Subcontracting, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `schedule_date` | Required By | Date |  |  |  |  |  |  |  |
| 5 | `expected_delivery_date` | Expected Delivery Date | Date |  |  |  |  |  |  |  |
| 6 | `description_section` | Description | Section Break |  |  |  |  |  |  |  |
| 7 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 8 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 10 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 11 | `quantity_and_rate_section` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 12 | `qty` | Quantity | Float |  | ✓ | 1 | ✓ |  |  |  |
| 13 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 15 | `conversion_factor` | Conversion Factor | Float |  |  | 1 |  |  | ✓ |  |
| 16 | `section_break_16` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `rate` | Rate | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 18 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `amount` | Amount | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 20 | `warehouse_section` | Warehouse Details | Section Break |  |  |  |  |  |  |  |
| 21 | `warehouse` | Warehouse | Link | Warehouse | ✓ |  |  |  |  |  |
| 22 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 23 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 24 | `manufacture_section` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 25 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 26 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 27 | `bom` | BOM | Link | BOM | ✓ |  | ✓ |  |  |  |
| 28 | `include_exploded_items` | Include Exploded Items | Check |  |  | 0 |  |  |  |  |
| 29 | `service_cost_per_qty` | Service Cost Per Qty | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 30 | `additional_cost_per_qty` | Additional Cost Per Qty | Currency | Company:company:default_currency |  | 0 |  |  |  |  |
| 31 | `rm_cost_per_qty` | Raw Material Cost Per Qty | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 32 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 33 | `section_break_34` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `received_qty` | Received Qty | Float |  |  |  |  |  |  |  |
| 35 | `returned_qty` | Returned Qty | Float |  |  |  |  |  |  |  |
| 36 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 37 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 38 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 40 | `column_break_impp` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 42 | `material_request_item` | Material Request Item | Data |  |  |  |  |  |  |  |
| 43 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 44 | `column_break_fpyl` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  | ✓ |  |
| 46 | `references_section` | References | Section Break |  |  |  |  |  |  |  |
| 47 | `job_card` | Job Card | Link | Job Card |  |  |  |  |  |  |
| 48 | `column_break_nfod` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `subcontracting_conversion_factor` | Subcontracting Conversion Factor | Float |  |  |  |  |  | ✓ |  |
| 50 | `production_plan_sub_assembly_item` | Production Plan Sub Assembly Item | Data |  |  |  |  |  | ✓ |  |

### Subcontracting Order Service Item

*child table · naming:Random — module Subcontracting, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 4 | `rate` | Rate | Currency | supplier_currency | ✓ |  | ✓ |  |  |  |
| 5 | `amount` | Amount | Currency | supplier_currency | ✓ |  | ✓ |  |  |  |
| 6 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 7 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 8 | `fg_item` | Finished Good Item | Link | Item | ✓ |  |  |  |  |  |
| 9 | `fg_item_qty` | Finished Good Item Quantity | Float |  | ✓ | 1 |  |  |  |  |
| 10 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  | ✓ |  |
| 17 | `section_break_kphn` | Reference | Section Break |  |  |  |  |  |  |  |
| 18 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 19 | `column_break_piqi` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `material_request_item` | Material Request Item | Data |  |  |  |  |  |  |  |

### Subcontracting Order Supplied Item

*child table — module Subcontracting, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `main_item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `rm_item_code` | Raw Material Item Code | Link | Item |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 5 | `conversion_factor` | Conversion Factor | Float |  |  | 1 |  |  | ✓ |  |
| 6 | `reserve_warehouse` | Reserve Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 7 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `bom_detail_no` | BOM Detail No | Data |  |  |  |  |  |  |  |
| 9 | `reference_name` | Reference Name | Data |  |  |  |  |  |  |  |
| 10 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `rate` | Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 12 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 14 | `section_break_13` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `required_qty` | Required Qty | Float |  |  |  | ✓ |  |  |  |
| 16 | `supplied_qty` | Supplied Qty | Float |  |  |  | ✓ |  |  |  |
| 17 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `consumed_qty` | Consumed Qty | Float |  |  |  |  |  |  |  |
| 19 | `returned_qty` | Returned Qty | Float |  |  |  |  |  |  |  |
| 20 | `total_supplied_qty` | Total Supplied Qty | Float |  |  |  |  |  | ✓ |  |
| 21 | `stock_reserved_qty` | Reserved Qty | Float |  |  | 0 |  |  |  |  |

### Subcontracting Receipt Item

*child table · naming:Random — module Subcontracting, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 4 | `section_break_4` | Description | Section Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 6 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 7 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 8 | `received_and_accepted` | Received and Accepted | Section Break |  |  |  |  |  |  |  |
| 9 | `received_qty` | Qty (As per BOM) | Float |  | ✓ | 0 |  |  |  |  |
| 10 | `qty` | Accepted Qty | Float |  |  |  | ✓ |  |  |  |
| 11 | `rejected_qty` | Rejected Qty | Float |  |  |  | ✓ |  |  |  |
| 12 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 14 | `conversion_factor` | Conversion Factor | Float |  |  | 1 |  |  | ✓ |  |
| 15 | `rate_and_amount` | Rate and Amount | Section Break |  |  |  |  |  |  |  |
| 16 | `rate` | Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 17 | `amount` | Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 18 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `rm_cost_per_qty` | Raw Material Cost Per Qty | Currency | Company:company:default_currency |  | 0 |  |  |  |  |
| 20 | `service_cost_per_qty` | Service Cost Per Qty | Currency | Company:company:default_currency | ✓ | 0 |  |  |  |  |
| 21 | `additional_cost_per_qty` | Additional Cost Per Qty | Currency | Company:company:default_currency |  | 0 |  |  |  |  |
| 22 | `warehouse_and_reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 23 | `warehouse` | Accepted Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 24 | `rejected_warehouse` | Rejected Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 25 | `return_qty_from_rejected_warehouse` | Return Qty from Rejected Warehouse | Check |  |  | 0 |  |  |  |  |
| 26 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 27 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `subcontracting_order` | Subcontracting Order | Link | Subcontracting Order |  |  |  |  |  |  |
| 29 | `schedule_date` | Required By | Date |  |  |  |  |  |  |  |
| 30 | `section_break_45` | Serial and Batch Details | Section Break |  |  |  |  |  |  |  |
| 31 | `serial_no` | Serial No | Small Text |  |  |  |  |  |  |  |
| 32 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 33 | `rejected_serial_no` | Rejected Serial No | Small Text |  |  |  |  |  |  |  |
| 34 | `subcontracting_order_item` | Subcontracting Order Item | Data |  |  |  |  |  | ✓ |  |
| 35 | `col_break5` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `bom` | BOM | Link | BOM |  |  |  |  |  |  |
| 37 | `brand` | Brand | Link | Brand |  |  |  |  | ✓ |  |
| 38 | `rm_supp_cost` | Raw Materials Supplied Cost | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 39 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 40 | `manufacture_details` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 41 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 42 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 44 | `subcontracting_receipt_item` | Subcontracting Receipt Item | Data |  |  |  |  |  | ✓ |  |
| 45 | `image_column` |  | Column Break |  |  |  |  |  |  |  |
| 46 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 47 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 48 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `cost_center` | Cost Center | Link | Cost Center |  | :Company |  |  |  |  |
| 50 | `section_break_80` |  | Section Break |  |  |  |  |  |  |  |
| 51 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 52 | `returned_qty` | Returned Qty | Float |  |  | 0 |  |  |  |  |
| 53 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 54 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 55 | `rejected_serial_and_batch_bundle` | Rejected Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 56 | `reference_name` | Reference Name | Data |  |  |  |  |  | ✓ |  |
| 57 | `purchase_order_item` | Purchase Order Item | Data |  |  |  |  |  | ✓ |  |
| 58 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  | ✓ |  |
| 59 | `include_exploded_items` | Include Exploded Items | Check |  |  | 0 |  |  |  |  |
| 60 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 61 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 62 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 63 | `rejected_serial_batch_entries_section` | Rejected Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 64 | `rejected_serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 65 | `section_break_jshh` |  | Section Break |  |  |  |  |  |  |  |
| 66 | `column_break_henr` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `add_serial_batch_bundle` | Add Serial / Batch Bundle | Button |  |  |  |  |  |  |  |
| 68 | `add_serial_batch_for_rejected_qty` | Add Serial / Batch No (Rejected Qty) | Button |  |  |  |  |  |  |  |
| 69 | `job_card` | Job Card | Link | Job Card |  |  |  |  |  |  |
| 70 | `landed_cost_voucher_amount` | Landed Cost Voucher Amount | Currency |  |  |  |  |  |  |  |
| 71 | `column_break_exht` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `service_expense_account` | Service Expense Account | Link | Account |  |  |  |  |  |  |
| 73 | `secondary_item_type` | Type | Select |  Co-Product By-Product Scrap Additional Finished Good |  |  |  |  |  |  |
| 74 | `secondary_items_cost_per_qty` | Secondary Items Cost Per Qty | Currency | Company:company:default_currency |  | 0 |  |  |  |  |
| 75 | `valuation_type` | Valuation Type | Select |  Valuation Rate % of Component Cost Manual |  |  |  |  |  |  |
| 76 | `bom_secondary_item` | BOM Secondary Item | Data |  |  |  |  |  | ✓ |  |
| 77 | `process_loss_qty` | Process Loss Qty | Float |  |  | 0 |  |  |  |  |

### Subcontracting Receipt Supplied Item

*child table · tracked · naming:Autoincrement — module Subcontracting, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `main_item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `rm_item_code` | Raw Material Item Code | Link | Item |  |  | ✓ |  |  |  |
| 3 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 4 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 5 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 6 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `required_qty` | Required Qty | Float |  |  |  | ✓ |  |  |  |
| 8 | `consumed_qty` | Consumed Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 9 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 10 | `rate` | Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 11 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 12 | `conversion_factor` | Conversion Factor | Float |  |  | 1 |  |  | ✓ |  |
| 13 | `current_stock` | Current Stock | Float |  |  |  |  |  |  |  |
| 14 | `reference_name` | Reference Name | Data |  |  |  | ✓ |  | ✓ |  |
| 15 | `bom_detail_no` | BOM Detail No | Data |  |  |  | ✓ |  | ✓ |  |
| 16 | `secbreak_1` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `secbreak_2` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `secbreak_3` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 23 | `subcontracting_order` | Subcontracting Order | Link | Subcontracting Order |  |  |  |  | ✓ |  |
| 24 | `available_qty_for_consumption` | Available Qty For Consumption | Float |  |  | 0 |  |  |  |  |
| 25 | `serial_and_batch_bundle` | Serial / Batch Bundle | Link | Serial and Batch Bundle |  |  | ✓ |  |  |  |
| 26 | `use_serial_batch_fields` | Use Serial No / Batch Fields | Check |  |  | 0 |  |  |  |  |
| 27 | `serial_batch_entries_section` | Serial / Batch Entries | Section Break |  |  |  |  |  |  |  |
| 28 | `serial_batch_entries_html` |  | HTML |  |  |  |  |  |  |  |
| 29 | `section_break_zwnh` |  | Section Break |  |  |  |  |  |  |  |
| 30 | `column_break_qibi` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `add_serial_batch_bundle` | Add Serial / Batch Bundle | Button |  |  |  |  |  |  |  |
| 32 | `accounting_details_section` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 33 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 34 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 35 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
