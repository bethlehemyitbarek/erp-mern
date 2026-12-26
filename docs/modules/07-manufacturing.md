# Module 7: Manufacturing

**53 DocTypes** — 19 standalone, 34 child tables.

## Functional Requirements

Production: BOMs (exploded items, operations, scrap, cost rollups), Work Orders (material transfer + manufacturing, job cards, required items, status), Production Plans (MR items from orders/forecast, sub-assembly), Routings + Operations + Workstations (+types + components + plant floors), downtime entries, BOM creator/update tools + logs, manufacturing settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Blanket Order | submittable | `naming_series:` | manufacturing | ✓ |
| Blanket Order Item | child | `auto` | manufacturing | — |
| BOM | submittable | `auto` | manufacturing | ✓ |
| BOM Creator | submittable | `naming_series:` | manufacturing | ✓ |
| BOM Creator Item | child | `auto` | manufacturing | — |
| BOM Creator Material | child | `auto` | manufacturing | — |
| BOM Creator Operation | child | `auto` | manufacturing | — |
| BOM Creator Secondary Item | child | `auto` | manufacturing | — |
| BOM Explosion Item | child | `hash` | manufacturing | — |
| BOM Item | child | `auto` | manufacturing | — |
| BOM Operation | child | `auto` | manufacturing | — |
| BOM Secondary Item | child | `auto` | manufacturing | — |
| BOM Update Batch | child | `hash` | manufacturing | — |
| BOM Update Log | submittable | `BOM-UPDT-LOG-.#####` | manufacturing | ✓ |
| BOM Update Tool | single | `auto` | manufacturing | ✓ |
| BOM Website Item | child | `auto` | manufacturing | — |
| BOM Website Operation | child | `auto` | manufacturing | — |
| Downtime Entry | doc | `naming_series:` | manufacturing | ✓ |
| Job Card | submittable | `naming_series:` | manufacturing | ✓ |
| Job Card Item | child | `auto` | manufacturing | — |
| Job Card Operation | child | `auto` | manufacturing | — |
| Job Card Scheduled Time | child | `auto` | manufacturing | — |
| Job Card Secondary Item | child | `auto` | manufacturing | — |
| Job Card Time Log | child | `auto` | manufacturing | — |
| Manufacturing Settings | single | `auto` | manufacturing | ✓ |
| Master Production Schedule | doc | `naming_series:` | manufacturing | ✓ |
| Master Production Schedule Item | child | `auto` | manufacturing | — |
| Material Request Plan Item | child | `auto` | manufacturing | — |
| Operation | doc | `Prompt` | manufacturing | ✓ |
| Plant Floor | doc | `field:floor_name` | manufacturing | ✓ |
| Production Plan | submittable | `naming_series:` | manufacturing | ✓ |
| Production Plan Item | child | `hash` | manufacturing | — |
| Production Plan Item Reference | child | `auto` | manufacturing | — |
| Production Plan Material Request | child | `hash` | manufacturing | — |
| Production Plan Material Request Warehouse | child | `auto` | manufacturing | — |
| Production Plan Sales Order | child | `hash` | manufacturing | — |
| Production Plan Schedule | doc | `hash` | manufacturing | ✓ |
| Production Plan Sub Assembly Item | child | `auto` | manufacturing | — |
| Routing | doc | `field:routing_name` | manufacturing | ✓ |
| Sales Forecast | submittable | `naming_series:` | manufacturing | ✓ |
| Sales Forecast Item | child | `auto` | manufacturing | — |
| Sub Operation | child | `auto` | manufacturing | — |
| Work Order | submittable | `naming_series:` | manufacturing | ✓ |
| Work Order Additional Item | child | `auto` | manufacturing | — |
| Work Order Item | child | `auto` | manufacturing | — |
| Work Order Operation | child | `auto` | manufacturing | — |
| Workstation | doc | `field:workstation_name` | manufacturing | ✓ |
| Workstation Cost | child | `auto` | manufacturing | — |
| Workstation Operating Component | doc | `field:component_name` | manufacturing | ✓ |
| Workstation Operating Component Account | child | `auto` | manufacturing | — |
| Workstation Type | doc | `field:workstation_type` | manufacturing | ✓ |
| Workstation Type Shape | child | `auto` | manufacturing | — |
| Workstation Working Hour | child | `auto` | manufacturing | — |

---

### Blanket Order

*standalone · submittable · tracked · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- An agreement to buy or sell an item at a fixed price over a period.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | MFG-BLR-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `blanket_order_type` | Order Type | Select |  Selling Purchasing | ✓ |  | ✓ |  |  |  |
| 3 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 4 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 5 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 6 | `supplier_name` | Supplier Name | Data |  |  |  |  |  |  |  |
| 7 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `from_date` | From Date | Date |  | ✓ |  |  |  |  |  |
| 9 | `to_date` | To Date | Date |  | ✓ |  |  |  |  |  |
| 10 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 11 | `status` | Status | Select | Draft Submitted Closed Cancelled |  | Draft |  |  |  |  |
| 12 | `currency_and_price_list` | Currency and Price List | Section Break |  |  |  |  |  |  |  |
| 13 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 14 | `column_break_price_list` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  | Rate at which document currency is converted to company currency |
| 16 | `selling_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 17 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 18 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 19 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  | Rate at which Price List Currency is converted to Company Currency |
| 20 | `section_break_12` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `items` | Item | Table | Blanket Order Item | ✓ |  |  |  |  |  |
| 22 | `amended_from` | Amended From | Link | Blanket Order |  |  |  |  |  |  |
| 23 | `terms_and_conditions_section` | Terms and Conditions | Section Break |  |  |  |  |  |  |  |
| 24 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 25 | `terms` | Terms and Conditions Details | Text Editor |  |  |  |  |  |  |  |
| 26 | `order_no` | Order No | Data |  |  |  |  |  |  |  |
| 27 | `order_date` | Order Date | Date |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/blanket_order.js`): hooks [validate]

### BOM

*standalone · submittable · tracked — module Manufacturing, service `manufacturing`*
- The materials and operations it takes to make an item.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item` | Item to manufacture | Link | Item | ✓ |  | ✓ |  |  | The final item that will be produced using this BOM. |
| 2 | `item_name` | Item name | Data |  |  |  |  |  |  |  |
| 3 | `image` | Image | Attach Image | image |  |  |  |  | ✓ |  |
| 4 | `uom` | Unit of Measure | Link | UOM |  |  |  |  |  |  |
| 5 | `set_qty_based_on_percentage` | Set component quantities based on percentage | Check |  |  | 0 |  |  |  | Component quantities are derived from their percentage of the Output Qty. One component row can be marked as Balance Item to absorb the remaining percentage. |
| 6 | `quantity` | Quantity (Output Qty) | Float |  | ✓ | 1 |  |  |  | How many units of the final product this BOM makes. |
| 7 | `is_active` | Is active | Check |  |  | 1 | ✓ |  |  |  |
| 8 | `is_default` | Set as default | Check |  |  | 1 | ✓ |  |  | This BOM will be selected by default in Work Orders etc. when the Item is selected. |
| 9 | `with_operations` | With Operations | Check |  |  | 0 |  |  |  | Manage cost of operations |
| 10 | `inspection_required` | Quality Inspection required | Check |  |  | 0 |  |  |  |  |
| 11 | `allow_alternative_item` | Allow alternative raw material | Check |  |  | 0 |  |  |  | Enable this to select an alternative material when the required item is unavailable.  |
| 12 | `quality_inspection_template` | Quality Inspection Template | Link | Quality Inspection Template |  |  |  |  |  |  |
| 13 | `currency_detail` | Cost Configuration | Section Break |  |  |  |  |  |  |  |
| 14 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 15 | `transfer_material_against` | Transfer material against | Select |  Work Order Job Card |  | Work Order |  |  |  |  |
| 16 | `conversion_rate` | Conversion rate | Float |  | ✓ | 1 |  |  |  |  |
| 17 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 18 | `rm_cost_as_per` | Rate of Materials based on | Select | Valuation Rate Last Purchase Rate Price List |  | Valuation Rate |  |  |  |  |
| 19 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 20 | `operations_section` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `routing` | Routing | Link | Routing |  |  |  |  |  |  |
| 22 | `operations` | Operations | Table | BOM Operation |  |  |  |  |  |  |
| 23 | `steps_section` | Steps | Section Break |  |  |  |  |  |  |  |
| 24 | `stage_summary` | Steps | HTML |  |  |  |  |  |  |  |
| 25 | `materials_section` | Components | Section Break |  |  |  |  |  |  |  |
| 26 | `items` |  | Table | BOM Item | ✓ |  |  |  |  |  |
| 27 | `costing` | Costing | Tab Break |  |  |  |  |  |  |  |
| 28 | `operating_cost` | Operating Cost | Currency | currency |  |  |  |  |  |  |
| 29 | `raw_material_cost` | Raw Material Cost | Currency | currency |  |  |  |  |  |  |
| 30 | `cb1` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `base_operating_cost` | Operating Cost (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 32 | `base_raw_material_cost` | Raw Material Cost (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 33 | `total_cost` | Total Cost | Currency | currency |  |  | ✓ |  |  |  |
| 34 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `base_total_cost` | Total Cost (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 37 | `amended_from` | Amended From | Link | BOM |  |  |  |  |  |  |
| 38 | `description` | Item Description | Text Editor |  |  |  |  |  |  |  |
| 39 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `section_break0` | Exploded Items | Tab Break |  |  |  |  |  |  |  |
| 41 | `exploded_items` | Exploded Items | Table | BOM Explosion Item |  |  |  |  |  |  |
| 42 | `website_section` | Website | Tab Break |  |  |  |  |  | ✓ |  |
| 43 | `show_in_website` | Show in Website | Check |  |  | 0 |  |  |  |  |
| 44 | `route` | Route | Small Text |  |  |  |  |  |  |  |
| 45 | `website_image` | Website Image | Attach Image |  |  |  |  |  |  | Item Image (if not slideshow) |
| 46 | `thumbnail` | Thumbnail | Data |  |  |  |  |  |  |  |
| 47 | `sb_web_spec` | Website Specifications | Section Break |  |  |  |  |  |  |  |
| 48 | `web_long_description` | Website Description | Text Editor |  |  |  |  |  |  |  |
| 49 | `show_items` | Show Items | Check |  |  | 0 |  |  |  |  |
| 50 | `show_operations` | Show Operations | Check |  |  | 0 |  |  |  |  |
| 51 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `column_break_52` |  | Column Break |  |  |  |  |  |  |  |
| 53 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  |  |
| 54 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 55 | `has_variants` | Has variants | Check |  |  | 0 | ✓ |  | ✓ |  |
| 56 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 57 | `operations_section_section` | Operations | Section Break |  |  |  |  |  |  |  |
| 58 | `process_loss_percentage` | % Process loss | Percent |  |  |  |  |  |  |  |
| 59 | `process_loss_qty` | Process loss qty | Float |  |  |  |  |  |  |  |
| 60 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 61 | `quality_inspection_section_break` | Quality Inspection | Section Break |  |  |  |  |  |  |  |
| 62 | `production_item_tab` | Production Item | Tab Break |  |  |  |  |  |  |  |
| 63 | `column_break_ivyw` |  | Column Break |  |  |  |  |  |  |  |
| 64 | `fg_based_operating_cost` | Finished goods based operating cost | Check |  |  | 0 |  |  |  |  |
| 65 | `fg_based_section_section` | Finished Goods Based Operating Cost | Section Break |  |  |  |  |  |  |  |
| 66 | `operating_cost_per_bom_quantity` | Operating cost per BOM quantity | Currency |  |  |  |  |  |  |  |
| 67 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 68 | `bom_creator` | BOM Creator | Link | BOM Creator |  |  |  |  |  |  |
| 69 | `bom_creator_item` | BOM Creator Item | Data |  |  |  |  |  |  |  |
| 70 | `column_break_oxbz` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `track_semi_finished_goods` | Produce Item per Operation | Check |  |  | 0 |  |  |  | Each operation produces its own output item and puts it in stock, for example Cut Sheet, then Painted Sheet, then the final Box. |
| 72 | `skip_semi_finished_goods` | Skip Semi-Finished Goods | Check |  |  | 0 |  |  |  | Only the last step makes an item. The other steps consume their raw materials, and their cost goes into the item of the last step. |
| 73 | `default_source_warehouse` | Default Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 74 | `default_target_warehouse` | Default Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 75 | `is_phantom_bom` | Set as Phantom BOM | Check |  |  | 0 |  |  |  | Enable this to define the BOM as a logical grouping of raw materials without producing an item. The Production Item must be non-stock and will be automatically exploded when used as a raw material in another BOM. |
| 76 | `default_warehouse_section` | Default Warehouse | Section Break |  |  |  |  |  |  |  |
| 77 | `column_break_omye` |  | Column Break |  |  |  |  |  |  |  |
| 78 | `production_item_info_section` | Production Item Info | Section Break |  |  |  |  |  |  |  |
| 79 | `section_break_ouuf` |  | Section Break |  |  |  |  |  |  |  |
| 80 | `secondary_items` | Secondary Items | Table | BOM Secondary Item |  |  |  |  |  |  |
| 81 | `secondary_items_cost` | Secondary Items Cost | Currency | currency |  |  |  |  |  |  |
| 82 | `base_secondary_items_cost` | Secondary Items Cost (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 83 | `cost_allocation` | Cost allocation for Finished Good | Currency | currency |  |  |  |  |  |  |
| 84 | `cost_allocation_per` | % Cost allocation for Finished Good | Percent |  |  | 100 |  |  |  |  |
| 85 | `bom_configuration_section` |  | Section Break |  |  |  |  |  |  |  |
| 86 | `column_break_zbzp` |  | Column Break |  |  |  |  |  |  |  |
| 87 | `column_break_ztxc` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `cost_allocation__process_loss_section` | Process Loss | Section Break |  |  |  |  |  |  |  |
| 89 | `section_break_hygk` | Secondary Items | Section Break |  |  |  |  |  |  | This section can be used to record the co-products, by-products, scrap, or additional finished goods that come out of the same production run alongside the main item, and to set how much of the total cost is allocated to each of them. |
| 90 | `final_product_section` |  | Section Break |  |  |  |  |  |  |  |
| 91 | `bom_conf_tab` | BOM Configuration | Tab Break |  |  |  |  |  |  |  |
| 92 | `consume_components_section` | Consume Components | Section Break |  |  |  |  |  |  |  |
| 93 | `backflush_based_on` | Based on | Select |  BOM Material Transferred for Manufacture |  |  |  |  |  | Controls how raw materials are consumed during the ‘Manufacture’ stock entry. |
| 94 | `column_break_obmy` |  | Column Break |  |  |  |  |  |  |  |
| 95 | `column_break_wahk` |  | Column Break |  |  |  |  |  |  |  |
| 96 | `formula_tolerance` | Formula Tolerance | Percent |  |  |  |  |  |  | How far, in percent, the quantity used of each raw material can be from this BOM when a stage runs in the Plant Builder. |

- **Ported logic** (`services/manufacturing/controllers/bom.js`): hooks [validate, onSubmit]

### BOM Creator

*standalone · submittable · tracked · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- Build a multi-level BOM by hand or from a CAD design, plan its operations, and create the BOMs.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `design_tab` | Design | Tab Break |  |  |  |  |  |  |  |
| 2 | `design_name` | Design Name | Data |  |  |  |  |  |  |  |
| 3 | `item_code` | Finished Good | Link | Item | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_design_name` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 6 | `design_file` | Design File | Attach |  |  |  |  |  |  | STEP file (.step or .stp) or CSV file. A CSV file needs a Level or Item Number column, a Part Number or Part Name column, and a Quantity column. |
| 7 | `manufacturing_type` | Type of Manufacturing | Select | Discrete Process | ✓ | Discrete |  |  |  | Discrete: build the finished good from parts, by hand or from a design file. Process: make it in operations from a formula. Each operation is one machine that makes a semi-finished good from its own raw materials and the output of the operations before it, and the last operation packs the finished good. |
| 8 | `with_operations` | Add Operations | Check |  |  | 0 |  |  |  | Plan the operations of each BOM and choose the raw materials each operation uses. An operation can make a semi-finished good, or be done by a subcontractor. Process manufacturing always has operations. |
| 9 | `skip_semi_finished_goods` | Skip Semi-Finished Goods | Check |  |  | 0 |  |  |  | Only the last operation makes an item. The other operations consume their raw materials, and their cost goes into the item of the last operation. |
| 10 | `qty` | Finished Good Quantity | Float |  | ✓ | 1 |  |  |  | The batch size. The BOM of the finished good is made for this quantity. |
| 11 | `design_view_section` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `materials_section` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `design_view` | Design View | HTML |  |  |  |  |  |  |  |
| 14 | `items` | Items | Table | BOM Creator Item |  |  |  |  | ✓ |  |
| 15 | `operations` | Operations | Table | BOM Creator Operation |  |  |  |  |  |  |
| 16 | `materials` | Materials | Table | BOM Creator Material |  |  |  |  | ✓ |  |
| 17 | `secondary_items_tab` | Secondary Items | Tab Break |  |  |  |  |  |  |  |
| 18 | `secondary_items` | Secondary Items | Table | BOM Creator Secondary Item |  |  |  |  |  |  |
| 19 | `costing_tab` | Costing | Tab Break |  |  |  |  |  |  |  |
| 20 | `rm_cost_as_per` | Rate Of Materials Based On | Select | Valuation Rate Last Purchase Rate Price List | ✓ | Valuation Rate |  |  |  |  |
| 21 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 22 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 23 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  |  |
| 24 | `set_rate_based_on_warehouse` | Set Valuation Rate Based on Source Warehouse | Check |  |  | 0 |  |  |  |  |
| 25 | `default_warehouse` | Default Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 26 | `column_break_costing` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 28 | `conversion_rate` | Conversion Rate | Float |  |  | 1 |  |  |  |  |
| 29 | `raw_material_cost` | Total Cost | Currency | currency |  |  | ✓ |  |  |  |
| 30 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 31 | `naming_series` | Series | Select | BOM-CRE-.YYYY.- | ✓ | BOM-CRE-.YYYY.- |  |  | ✓ |  |
| 32 | `item_group` | Item Group for New Items | Link | Item Group |  |  |  |  |  | Item group of the items created from design parts. |
| 33 | `part_number` | Part Number | Data |  |  |  |  |  |  | Part number of the top assembly in the design file. |
| 34 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 35 | `is_phantom` | Is Phantom BOM | Check |  |  | 0 |  |  |  |  |
| 36 | `column_break_details` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `revision` | Revision | Int |  |  | 1 | ✓ |  |  |  |
| 38 | `previous_revision` | Previous Revision | Link | BOM Creator |  |  |  |  |  |  |
| 39 | `item_name` | Item Name | Data |  |  |  |  |  | ✓ |  |
| 40 | `uom` | UOM | Link | UOM |  |  |  |  | ✓ |  |
| 41 | `more_info_section` | More Information | Section Break |  |  |  |  |  |  |  |
| 42 | `status` | Status | Select | Draft Submitted In Progress Completed Failed Superseded Cancelled |  | Draft | ✓ |  |  |  |
| 43 | `remarks` | Remarks | Text Editor |  |  |  |  |  |  |  |
| 44 | `column_break_irab` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `error_log` | Error Log | Text |  |  |  |  |  |  |  |
| 46 | `amended_from` | Amended From | Link | BOM Creator |  |  |  |  |  |  |
| 47 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 48 | `remarks_section` |  | Section Break |  |  |  |  |  |  |  |
| 49 | `raw_material_warehouse` | Raw Material Warehouse | Link | Warehouse |  |  |  |  |  | Raw materials of the formula are taken from this warehouse. |
| 50 | `formula_tolerance` | Formula Tolerance | Percent |  |  | 2 |  |  |  | How far, in percent, the quantity used of each raw material can be from the formula when an operation runs. |
| 51 | `process_loss_percentage` | Process Loss % | Percent |  |  | 0 |  |  |  | Share of the finished good quantity that is lost in production. It is set on the BOM of the finished good. Set the process loss of an assembly from its row in the design. |

- **Ported logic** (`services/manufacturing/controllers/bom_creator.js`): hooks [validate]

### BOM Update Log

*standalone · submittable · tracked · naming:Expression — module Manufacturing, service `manufacturing`*
- **Naming:** `BOM-UPDT-LOG-.#####`
- The progress of a BOM replacement or cost update.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `current_bom` | Current BOM | Link | BOM |  |  | ✓ |  |  |  |
| 2 | `new_bom` | New BOM | Link | BOM |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `update_type` | Update Type | Select | Replace BOM Update Cost |  |  | ✓ |  |  |  |
| 5 | `status` | Status | Select | Queued In Progress Completed Failed Cancelled |  |  |  |  |  |  |
| 6 | `amended_from` | Amended From | Link | BOM Update Log |  |  |  |  |  |  |
| 7 | `error_log` | Error Log | Link | Error Log |  |  |  |  |  |  |
| 8 | `progress_section` | Progress | Section Break |  |  |  |  |  |  |  |
| 9 | `processed_boms` | Processed BOMs | Long Text |  |  |  |  |  | ✓ |  |
| 10 | `bom_batches` |  | Table | BOM Update Batch |  |  |  |  |  |  |
| 11 | `current_level` | Current Level | Int |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/bom_update_log.js`): hooks [validate, onUpdate]

### BOM Update Tool

*standalone · single — module Manufacturing, service `manufacturing`*
- Replace a BOM everywhere it is used, or update the cost of all BOMs.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `replace_bom_section` | Replace BOM | Section Break |  |  |  |  |  |  |  |
| 2 | `current_bom` | Current BOM | Link | BOM | ✓ |  | ✓ |  |  | The BOM which will be replaced |
| 3 | `new_bom` | New BOM | Link | BOM | ✓ |  | ✓ |  |  | The new BOM after replacement |
| 4 | `replace` | Replace | Button |  |  |  |  |  |  |  |
| 5 | `update_cost_section` | Update Cost | Section Break |  |  |  |  |  |  |  |
| 6 | `update_latest_price_in_all_boms` | Update latest price in all BOMs | Button |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/bom_update_tool.js`): hooks [validate]

### Downtime Entry

*standalone · tracked — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- Time a workstation stood idle, and why.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workstation` | Workstation / Machine | Link | Workstation | ✓ |  |  |  |  |  |
| 2 | `from_time` | From Time | Datetime |  | ✓ |  | ✓ |  |  |  |
| 3 | `to_time` | To Time | Datetime |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `operator` | Operator | Link | Employee | ✓ |  | ✓ |  |  |  |
| 6 | `downtime_reason_section` | Downtime Reason | Section Break |  |  |  |  |  |  |  |
| 7 | `downtime` | Downtime | Float |  |  |  |  |  |  | In Mins |
| 8 | `stop_reason` | Stop Reason | Select |  Excessive machine set up time Unplanned machine maintenance On-machine press checks Machine operator errors Machine malfunction Electricity down Other | ✓ |  |  |  |  |  |
| 9 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `remarks` | Remarks | Text |  |  |  |  |  |  |  |
| 11 | `naming_series` | Naming Series | Select | DT- | ✓ |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/downtime_entry.js`): hooks [validate]

### Job Card

*standalone · submittable · tracked · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- The work done for one operation of a work order.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `work_order` | Work Order | Link | Work Order | ✓ |  | ✓ |  |  |  |
| 2 | `bom_no` | Final BOM | Link | BOM |  |  |  |  |  |  |
| 3 | `workstation` | Workstation | Link | Workstation | ✓ |  | ✓ |  |  |  |
| 4 | `operation` | Operation | Link | Operation | ✓ |  | ✓ |  |  |  |
| 5 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `posting_date` | Posting Date | Date |  |  | Today |  |  |  |  |
| 7 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 8 | `for_quantity` | Qty to Manufacture | Float |  |  |  | ✓ |  |  |  |
| 9 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 10 | `wip_warehouse` | WIP Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 11 | `time_logs` | Time Logs | Table | Job Card Time Log |  |  |  |  |  |  |
| 12 | `section_break_13` | Actual Time | Section Break |  |  |  |  |  |  |  |
| 13 | `total_completed_qty` | Total Completed qty | Float |  |  | 0 |  |  |  |  |
| 14 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `total_time_in_mins` | Total Time in Mins | Float |  |  |  |  |  |  |  |
| 16 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `items` | Items | Table | Job Card Item |  |  |  |  |  |  |
| 18 | `more_information` | More Info | Tab Break |  |  |  |  |  |  |  |
| 19 | `operation_id` | Operation ID | Data |  |  |  |  |  | ✓ |  |
| 20 | `transferred_qty` | Transferred Raw Materials | Float |  |  | 0 |  |  |  |  |
| 21 | `requested_qty` | Requested Qty | Float |  |  | 0 |  |  |  |  |
| 22 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 23 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 24 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `status` | Status | Select | Open Work In Progress Partially Transferred Material Transferred On Hold Submitted To Manufacture Cancelled Completed |  | Open |  |  |  |  |
| 26 | `amended_from` | Amended From | Link | Job Card |  |  |  |  |  |  |
| 27 | `naming_series` | Naming Series | Select | PO-JOB.##### | ✓ | PO-JOB.##### |  |  |  |  |
| 28 | `production_section` | Warehouse | Section Break |  |  |  |  |  |  |  |
| 29 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `production_item` | Final Product | Link | Item |  |  |  |  |  |  |
| 31 | `barcode` | Barcode | Barcode |  |  |  |  |  |  |  |
| 32 | `item_name` | Item Name | Read Only |  |  |  |  |  |  |  |
| 33 | `sequence_id` | Sequence Id | Int |  |  |  |  |  |  |  |
| 34 | `quality_inspection` | Quality Inspection | Link | Quality Inspection |  |  |  |  |  |  |
| 35 | `sub_operations` | Sub Operations | Table | Job Card Operation |  |  |  |  |  |  |
| 36 | `section_break_21` | Sub Operations | Tab Break |  |  |  |  |  |  |  |
| 37 | `hour_rate` | Hour Rate | Currency |  |  |  |  |  |  |  |
| 38 | `corrective_operation_section` | Corrective Operation | Tab Break |  |  |  |  |  |  |  |
| 39 | `is_corrective_job_card` | Is Corrective Job Card | Check |  |  | 0 |  |  |  |  |
| 40 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `for_job_card` | For Job Card | Link | Job Card |  |  |  |  |  |  |
| 42 | `for_operation` | For Operation | Link | Operation |  |  |  |  |  |  |
| 43 | `employee` | Employee | Table MultiSelect | Job Card Time Log |  |  |  |  |  |  |
| 44 | `serial_no` | Serial No | Small Text |  |  |  |  |  | ✓ |  |
| 45 | `batch_no` | Batch No | Link | Batch |  |  |  |  | ✓ |  |
| 46 | `quality_inspection_template` | Quality Inspection Template | Link | Quality Inspection Template |  |  |  |  |  |  |
| 47 | `workstation_type` | Workstation Type | Link | Workstation Type |  |  |  |  |  |  |
| 48 | `expected_start_date` | Expected Start Date | Datetime |  |  |  |  |  |  |  |
| 49 | `expected_end_date` | Expected End Date | Datetime |  |  |  |  |  |  |  |
| 50 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |
| 51 | `process_loss_qty` | Process Loss qty | Float |  |  |  |  |  |  |  |
| 52 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 53 | `scheduled_time_section` | Scheduled Time | Section Break |  |  |  |  |  |  |  |
| 54 | `column_break_jkir` |  | Column Break |  |  |  |  |  |  |  |
| 55 | `time_required` | Expected Time Required (In Mins) | Float |  |  |  |  |  |  |  |
| 56 | `scheduled_time_logs` | Scheduled Time Logs | Table | Job Card Scheduled Time |  |  |  |  |  |  |
| 57 | `actual_start_date` | Actual Start Date | Datetime |  |  |  |  |  |  |  |
| 58 | `actual_end_date` | Actual End Date | Datetime |  |  |  |  |  |  |  |
| 59 | `quality_inspection_section` | Quality Inspection | Section Break |  |  |  |  |  |  |  |
| 60 | `column_break_fcmp` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `finished_good` | Item to Manufacture | Link | Item |  |  |  |  |  |  |
| 62 | `target_warehouse` | Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 63 | `operation_row_id` | Operation Row ID | Int |  |  |  |  |  |  |  |
| 64 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 65 | `semi_finished_good__finished_good_section` | Semi Finished Good / Finished Good | Section Break |  |  |  |  |  |  |  |
| 66 | `semi_fg_bom` | Manufacturing BOM | Link | BOM |  |  |  |  |  |  |
| 67 | `batch_split` | Batch Split | Check |  |  | 0 |  |  | ✓ |  |
| 68 | `weight_per_piece` | Weight Per Piece | Float |  |  |  |  |  |  |  |
| 69 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 70 | `column_break_mcnb` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `section_break_rzeo` |  | Section Break |  |  |  |  |  |  |  |
| 72 | `section_break_jbas` |  | Section Break |  |  |  |  |  |  |  |
| 73 | `scheduled_time_tab` | Time logs | Tab Break |  |  |  |  |  |  |  |
| 74 | `manufactured_qty` | Manufactured Qty | Float |  |  |  |  |  |  |  |
| 75 | `skip_material_transfer` | Skip Material Transfer to WIP | Check |  |  | 0 |  |  |  |  |
| 76 | `backflush_from_wip_warehouse` | Backflush Materials from WIP Warehouse | Check |  |  | 0 |  |  |  |  |
| 77 | `is_paused` | Is Paused | Check |  |  | 0 |  |  | ✓ |  |
| 78 | `track_semi_finished_goods` | Produce Item per Operation | Check |  |  | 0 |  |  | ✓ | Each operation produces its own output item and puts it in stock, for example Cut Sheet, then Painted Sheet, then the final Box. |
| 79 | `skip_semi_finished_goods` | Skip Semi-Finished Goods | Check |  |  | 0 |  |  | ✓ | Only the last step makes an item. The other steps consume their raw materials, and their cost goes into the item of the last step. |
| 80 | `section_break_jcmx` | Serial / Batch | Section Break |  |  |  |  |  |  |  |
| 81 | `column_break_swqr` |  | Column Break |  |  |  |  |  |  |  |
| 82 | `section_break_dfoc` | Status and Reference | Section Break |  |  |  |  |  |  |  |
| 83 | `column_break_xhzg` |  | Column Break |  |  |  |  |  |  |  |
| 84 | `secondary_items` | Secondary Items | Table | Job Card Secondary Item |  |  |  |  |  |  |
| 85 | `secondary_items_section` | Secondary Items | Tab Break |  |  |  |  |  |  |  |
| 86 | `section_break_folk` | Progress | Section Break |  |  |  |  |  |  |  |
| 87 | `pending_qty` | Pending qty | Float |  |  |  |  |  |  |  |
| 88 | `section_break_wpjf` |  | Section Break |  |  |  |  |  |  |  |
| 89 | `job_card_dashboard` |  | HTML |  |  |  |  |  |  |  |
| 90 | `section_break_oisd` |  | Section Break |  |  |  |  |  |  |  |
| 91 | `column_break_uqjq` |  | Column Break |  |  |  |  |  |  |  |
| 92 | `section_break_smqo` |  | Section Break |  |  |  |  |  |  |  |
| 93 | `section_break_fsba` |  | Section Break |  |  |  |  |  |  |  |
| 94 | `raw_material_tab` | Raw Materials | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/job_card.js`): hooks [validate, onSubmit, onCancel]

### Manufacturing Settings

*standalone · single · tracked — module Manufacturing, service `manufacturing`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `capacity_planning` | Capacity Planning | Section Break |  |  |  |  |  |  |  |
| 2 | `allow_overtime` | Allow Overtime | Check |  |  | 0 |  |  |  | Plan time logs outside Workstation working hours |
| 3 | `allow_production_on_holidays` | Allow Production on Holidays | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `capacity_planning_for_days` | Capacity Planning For (Days) | Int |  |  | 30 |  |  |  | Plan operations X days in advance |
| 6 | `mins_between_operations` | Time Between Operations (Mins) | Int |  |  | 10 |  |  |  | Default: 10 mins |
| 7 | `overproduction_percentage_for_sales_order` | Overproduction Percentage For Sales Order | Percent |  |  |  |  |  |  |  |
| 8 | `overproduction_percentage_for_work_order` | Overproduction Percentage For Work Order | Percent |  |  |  |  |  |  |  |
| 9 | `complete_work_order_based_on` | Complete Work Order Based On | Select | Manufactured Qty + Process Loss Qty Manufactured Qty |  | Manufactured Qty + Process Loss Qty |  |  |  |  |
| 10 | `backflush_raw_materials_based_on` | Backflush Raw Materials Based On | Select | BOM Material Transferred for Manufacture |  | BOM |  |  |  |  |
| 11 | `material_consumption` | Allow Continuous Material Consumption | Check |  |  | 0 |  |  |  | Allow material consumptions without immediately manufacturing finished goods against a Work Order |
| 12 | `update_bom_costs_automatically` | Update BOM Cost Automatically | Check |  |  | 0 |  |  |  | Update BOM cost automatically via scheduler, based on the latest Valuation Rate/Price List Rate/Last Purchase Rate of raw materials |
| 13 | `disable_capacity_planning` | Disable Capacity Planning | Check |  |  | 0 |  |  |  |  |
| 14 | `over_production_for_sales_and_work_order_section` | Overproduction for Sales and Work Order | Section Break |  |  |  |  |  |  |  |
| 15 | `raw_materials_consumption_section` | Raw Materials Consumption | Section Break |  |  |  |  |  |  |  |
| 16 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `other_settings_section` | Other Settings | Section Break |  |  |  |  |  |  |  |
| 18 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `make_serial_no_batch_from_work_order` | Make Serial No / Batch from Work Order | Check |  |  | 0 |  |  |  | System will automatically create the serial numbers / batch for the Finished Good on submission of work order |
| 21 | `add_corrective_operation_cost_in_finished_good_valuation` | Add Corrective Operation Cost in Finished Good Valuation | Check |  |  | 0 |  |  |  |  |
| 22 | `job_card_section` | Job Card and Capacity Planning | Tab Break |  |  |  |  |  |  |  |
| 23 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `job_card_excess_transfer` | Allow Excess Material Transfer | Check |  |  | 0 |  |  |  | Allow transferring raw materials even after the Required Quantity is fulfilled |
| 25 | `get_rm_cost_from_consumption_entry` | Get Raw Materials Cost from Consumption Entry | Check |  |  | 0 |  |  |  |  |
| 26 | `bom_and_work_order_tab` | BOM and Production | Tab Break |  |  |  |  |  |  |  |
| 27 | `bom_section` | BOM | Section Break |  |  |  |  |  |  |  |
| 28 | `column_break_lhyt` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `validate_components_quantities_per_bom` | Validate Components and Quantities Per BOM | Check |  |  | 0 |  |  |  |  |
| 30 | `enforce_time_logs` | Enforce Time Logs | Check |  |  | 0 |  |  |  | Enabling this checkbox will force each Job Card Time Log to have From Time and To Time |
| 31 | `section_break_xhtl` | Extra Material Transfer | Section Break |  |  |  |  |  |  |  |
| 32 | `column_break_kemp` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `transfer_extra_materials_percentage` | Transfer Extra Raw Materials to WIP (%) | Percent |  |  |  |  |  |  | The user will be able to transfer additional materials from the store to the Work in Progress (WIP) warehouse. |
| 34 | `allow_editing_of_items_and_quantities_in_work_order` | Allow Editing of Items and Quantities in Work Order | Check |  |  | 0 |  |  |  | If enabled, the system will allow users to edit the raw materials and their quantities in the Work Order. The system will not reset the quantities as per the BOM, if the user has changed them. |
| 35 | `allow_alternative_finished_goods` | Allow Alternative Finished Goods | Check |  |  | 0 |  |  |  | If enabled, the produced item of a Work Order can be converted into one of its alternative items (defined via Item Alternative) using the 'Change Finished Item' action. The conversion creates a Repack entry linked to the Work Order. |
| 36 | `set_op_cost_and_secondary_items_from_sub_assemblies` | Set Operating Cost / Secondary Items From Sub-assemblies | Check |  |  | 0 |  |  |  | To include sub-assembly costs and secondary items in Finished Goods on a work order without using a job card, when the 'Use Multi-Level BOM' option is enabled. |
| 37 | `enable_operations_and_job_cards` | Enable Operations & Job Cards | Check |  |  | 0 |  |  |  | Allows operations in a BOM. Work Orders make Job Cards for these operations. |
| 38 | `job_card_settings_section` | Job Card | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/manufacturing_settings.js`): hooks [validate]

### Master Production Schedule

*standalone · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- How much of each item to make, and when.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_xdcy` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `section_break_rrrx` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `column_break_klws` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `column_break_mtqw` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `items` | Items | Table | Master Production Schedule Item |  |  |  |  |  |  |
| 7 | `posting_date` | Posting Date | Date |  | ✓ | Today |  |  |  |  |
| 8 | `section_break_cmgo` | Actual Demand | Section Break |  |  |  |  |  |  |  |
| 9 | `naming_series` | Naming Series | Select | MPS.YY.-.###### | ✓ | MPS.YY.-.###### |  |  |  |  |
| 10 | `parent_warehouse` | Parent Warehouse | Link | Warehouse |  |  |  |  |  | For projected and forecast quantities, the system will consider all child warehouses under the selected parent warehouse. |
| 11 | `from_date` | From Date | Date |  | ✓ |  |  |  |  |  |
| 12 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 13 | `sales_orders_and_material_requests_tab` | Demand | Tab Break |  |  |  |  |  |  |  |
| 14 | `sales_orders` | Sales Orders | Table | Production Plan Sales Order |  |  |  |  |  |  |
| 15 | `mps_tab` | Planning | Tab Break |  |  |  |  |  |  |  |
| 16 | `material_requests` | Material Requests | Table | Production Plan Material Request |  |  |  |  |  |  |
| 17 | `open_orders_section` | Open Orders | Section Break |  |  |  |  |  |  |  |
| 18 | `section_break_xtby` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `column_break_vvys` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `amended_from` | Amended From | Link | Master Production Schedule |  |  |  |  |  |  |
| 21 | `sales_forecast` | Sales Forecast | Link | Sales Forecast |  |  |  |  |  |  |
| 22 | `get_sales_orders` | Get Sales Orders | Button |  |  |  |  |  |  |  |
| 23 | `get_material_requests` | Get Material Requests | Button |  |  |  |  |  |  |  |
| 24 | `select_items` | Select Items | Table MultiSelect | Master Production Schedule Item |  |  |  |  |  |  |
| 25 | `column_break_yhkr` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `get_actual_demand` | Get Actual Demand | Button |  |  |  |  |  |  |  |
| 27 | `forecast_demand_section` | Forecast Demand | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/master_production_schedule.js`): hooks [validate]

### Operation

*standalone · tracked · naming:Set by user — module Manufacturing, service `manufacturing`*
- **Naming:** `Prompt`
- A step in making an item, like cutting or assembly.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workstation` | Default Workstation | Link | Workstation |  |  | ✓ |  |  |  |
| 2 | `section_break_4` | Operation Description | Section Break |  |  |  |  |  |  |  |
| 3 | `description` | Description | Text |  |  |  |  |  |  |  |
| 4 | `work_instruction` | Work Instructions | Text Editor |  |  |  |  |  |  | Supports rich text and embedded images for step-by-step guidance. |
| 5 | `sub_operations_section` | Sub Operations | Section Break |  |  |  |  |  |  |  |
| 6 | `sub_operations` |  | Table | Sub Operation |  |  |  |  |  |  |
| 7 | `total_operation_time` | Total Operation Time | Float |  |  |  |  |  |  | Time in mins. |
| 8 | `data_2` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `batch_size` | Batch Size | Int |  |  | 1 |  |  |  |  |
| 10 | `create_job_card_based_on_batch_size` | Create Job Card based on Batch Size | Check |  |  | 0 |  |  |  |  |
| 11 | `job_card_section` | Job Card | Section Break |  |  |  |  |  |  |  |
| 12 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `is_corrective_operation` | Is Corrective Operation | Check |  |  | 0 |  |  |  |  |
| 14 | `quality_inspection_template` | Quality Inspection Template | Link | Quality Inspection Template |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/operation.js`): hooks [autoname, validate]

### Plant Floor

*standalone · naming:By fieldname — module Manufacturing, service `manufacturing`*
- **Naming:** `field:floor_name`
- A view of your workstations and what each is doing.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `floor_name` | Floor Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `workstations_tab` | Workstations | Tab Break |  |  |  |  |  |  |  |
| 3 | `plant_dashboard` | Plant Dashboard | HTML |  |  |  |  |  |  |  |
| 4 | `details_tab` | Floor | Tab Break |  |  |  |  |  |  |  |
| 5 | `column_break_mvbx` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 7 | `stock_summary_tab` | Stock Summary | Tab Break |  |  |  |  |  |  |  |
| 8 | `stock_summary` | Stock Summary | HTML |  |  |  |  |  |  |  |
| 9 | `company` | Company | Link | Company |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/plant_floor.js`): hooks [autoname]

### Production Plan

*standalone · submittable · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- Plans the work orders and materials needed for your demand.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Naming Series | Select | MFG-PP-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `get_items_from` | Get Items From | Select |  Sales Order Material Request |  |  | ✓ |  |  |  |
| 4 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 6 | `filters` | Filters | Section Break |  |  |  |  |  |  |  |
| 7 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 8 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 9 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 10 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 11 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 13 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 14 | `sales_orders_detail` | Sales Orders | Section Break |  |  |  |  |  |  |  |
| 15 | `get_sales_orders` | Get Sales Orders | Button |  |  |  |  |  |  |  |
| 16 | `sales_orders` | Sales Orders | Table | Production Plan Sales Order |  |  |  |  |  |  |
| 17 | `material_request_detail` | Material Request Detail | Section Break |  |  |  |  |  |  |  |
| 18 | `get_material_request` | Get Material Request | Button |  |  |  |  |  |  |  |
| 19 | `material_requests` | Material Requests | Table | Production Plan Material Request |  |  |  |  |  |  |
| 20 | `select_items_to_manufacture_section` | Select Items to Manufacture | Section Break |  |  |  |  |  |  |  |
| 21 | `get_items` | Get Finished Goods | Button |  |  |  |  |  |  | Get Finished Goods for Manufacture |
| 22 | `po_items` | Assembly Items | Table | Production Plan Item | ✓ |  |  |  |  |  |
| 23 | `material_request_planning` | For Raw Materials | Section Break |  |  |  |  |  |  |  |
| 24 | `include_non_stock_items` | Include Non Stock Items | Check |  |  | 1 |  |  |  |  |
| 25 | `include_subcontracted_items` | Include Subcontracted Items | Check |  |  | 1 |  |  |  |  |
| 26 | `ignore_existing_ordered_qty` | Consider Projected Qty in Calculation (RM) | Check |  |  | 1 |  |  |  | If enabled, formula for <b>Required Qty</b>: <br> Required Qty (BOM) - <a href="https://docs.frappe.io/erpnext/user/manual/en/projected-quantity" rel="noopener noreferrer">Projected Qty</a>. <br> This helps avoid over-ordering. |
| 27 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `download_materials_required` | Download Required Materials | Button |  |  |  |  |  |  |  |
| 29 | `get_items_for_mr` | Get Items for Purchase Only | Button |  |  |  |  |  |  |  |
| 30 | `section_break_27` |  | Section Break |  |  |  |  |  |  |  |
| 31 | `mr_items` | Raw Materials | Table | Material Request Plan Item |  |  |  |  |  |  |
| 32 | `other_details` | Other Details | Section Break |  |  |  |  |  |  |  |
| 33 | `total_planned_qty` | Total Planned Qty | Float |  |  | 0 |  |  |  |  |
| 34 | `total_produced_qty` | Total Produced Qty | Float |  |  | 0 |  |  |  |  |
| 35 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `status` | Status | Select |  Draft Submitted Not Started In Process Completed Closed Cancelled Material Requested |  | Draft |  |  |  |  |
| 37 | `amended_from` | Amended From | Link | Production Plan |  |  |  |  |  |  |
| 38 | `for_warehouse` | For Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 39 | `raw_material_group_warehouse` | Raw Material Group Warehouse | Link | Warehouse |  |  |  |  |  | Optional group warehouse. Raw material availability is checked across its child warehouses; material is still received into For Warehouse. |
| 40 | `warehouses` | Warehouses | Table MultiSelect | Production Plan Material Request Warehouse |  |  |  |  | ✓ |  |
| 41 | `sales_order_status` | Sales Order Status | Select |  To Deliver and Bill To Bill To Deliver |  |  |  |  |  |  |
| 42 | `include_safety_stock` | Include Safety Stock in Required Qty Calculation | Check |  |  | 0 |  |  |  |  |
| 43 | `combine_items` | Consolidate Sales Order Items | Check |  |  | 0 |  |  |  |  |
| 44 | `section_break_25` |  | Section Break |  |  |  |  |  |  |  |
| 45 | `prod_plan_references` | Sales Order Reference | Table | Production Plan Item Reference |  |  |  |  | ✓ |  |
| 46 | `section_break_24` | Sub Assembly Items | Section Break |  |  |  |  |  |  |  |
| 47 | `sub_assembly_items` |  | Table | Production Plan Sub Assembly Item |  |  |  |  |  |  |
| 48 | `get_sub_assembly_items` | Get Sub Assembly Items | Button |  |  |  |  |  |  |  |
| 49 | `from_delivery_date` | From Delivery Date | Date |  |  |  |  |  |  |  |
| 50 | `to_delivery_date` | To Delivery Date | Date |  |  |  |  |  |  |  |
| 51 | `combine_sub_items` | Consolidate Sub Assembly Items | Check |  |  | 0 |  |  |  |  |
| 52 | `transfer_materials` | Get Items for Purchase / Transfer | Button |  |  |  |  |  |  | If items in stock, proceed with Material Transfer or Purchase. |
| 53 | `download_materials_request_plan_section_section` | Preview Required Materials | Section Break |  |  |  |  |  |  |  |
| 54 | `skip_available_sub_assembly_item` | Consider Projected Qty in Calculation | Check |  |  | 1 |  |  |  | If enabled, formula for <b>Qty to Order</b>: <br> Required Qty (BOM) - <a href="https://docs.frappe.io/erpnext/user/manual/en/projected-quantity" rel="noopener noreferrer">Projected Qty</a>. <br> This helps avoid over-ordering. |
| 55 | `section_break_g4ip` |  | Section Break |  |  |  |  |  |  |  |
| 56 | `column_break_igxl` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `sub_assembly_warehouse` | Sub Assembly Warehouse | Link | Warehouse |  |  |  |  |  | When a parent warehouse is chosen, the system conducts Project Qty checks against the associated child warehouses |
| 58 | `consider_minimum_order_qty` | Consider Minimum Order Qty | Check |  |  | 0 |  |  |  |  |
| 59 | `reserve_stock` | Reserve Stock | Check |  |  | 0 |  |  |  |  |
| 60 | `consider_process_loss` | Consider Process Loss | Check |  |  | 0 |  |  |  | Work Orders are made larger to cover their BOM's % Process Loss |
| 61 | `no_of_shifts` | No of Shifts | Int |  |  |  |  |  |  | Used by scheduling when an item has no BOM operations: scales the Item Lead Time daily capacity to this many shifts. |
| 62 | `demand_tab` | Demand | Tab Break |  |  |  |  |  |  |  |
| 63 | `finished_items_tab` | Finished Items | Tab Break |  |  |  |  |  |  |  |
| 64 | `sub_assemblies_tab` | Sub Assemblies | Tab Break |  |  |  |  |  |  |  |
| 65 | `raw_material_tab` | Raw Material | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/production_plan.js`): hooks [validate, onSubmit, onCancel]

### Production Plan Schedule

*standalone — module Manufacturing, service `manufacturing`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject` | Subject | Data |  |  |  | ✓ |  |  |  |
| 2 | `production_plan` | Production Plan | Link | Production Plan | ✓ |  | ✓ |  |  |  |
| 3 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 4 | `column_break_main` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `row_type` | Row Type | Select | Finished Good Sub Assembly Raw Material |  |  |  |  |  |  |
| 6 | `plan_row` | Plan Row | Data |  |  |  |  |  | ✓ |  |
| 7 | `task_key` | Task Key | Data |  |  |  |  |  | ✓ |  |
| 8 | `item_section` | Item & Operation | Section Break |  |  |  |  |  |  |  |
| 9 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 10 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 11 | `column_break_item` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `operation` | Operation | Link | Operation |  |  |  |  |  |  |
| 13 | `workstation` | Workstation | Link | Workstation |  |  | ✓ |  |  |  |
| 14 | `supplier` | Supplier | Link | Supplier |  |  |  |  |  |  |
| 15 | `schedule_section` | Schedule | Section Break |  |  |  |  |  |  |  |
| 16 | `from_time` | From Time | Datetime |  | ✓ |  | ✓ |  |  |  |
| 17 | `column_break_time` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `to_time` | To Time | Datetime |  | ✓ |  |  |  |  |  |
| 19 | `duration_mins` | Duration (Mins) | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/production_plan_schedule.js`): hooks [validate]

### Routing

*standalone · tracked — module Manufacturing, service `manufacturing`*
- **Naming:** `field:routing_name`
- The order of operations to make an item.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `routing_name` | Routing Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 3 | `operations` | BOM Operation | Table | BOM Operation |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/routing.js`): hooks [validate]

### Sales Forecast

*standalone · submittable · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- How much you expect to sell, to plan production.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Stock Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Naming Series | Select | SF.YY.-.###### | ✓ | SF.YY.-.###### |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_xdcy` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `posting_date` | Posting Date | Date |  |  | Today | ✓ |  |  |  |
| 5 | `section_break_rrrx` | Item and Warehouse | Section Break |  |  |  |  |  |  |  |
| 6 | `column_break_klws` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `selected_items` | Select Items | Table MultiSelect | Sales Forecast Item | ✓ |  |  |  |  |  |
| 8 | `column_break_mtqw` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `parent_warehouse` | Parent Warehouse | Link | Warehouse | ✓ |  |  |  |  | For projected and forecast quantities, the system will consider all child warehouses under the selected parent warehouse. |
| 10 | `section_break_cmgo` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `items` | Items | Table | Sales Forecast Item |  |  |  |  |  |  |
| 12 | `from_date` | From Date | Date |  | ✓ | Today |  |  |  |  |
| 13 | `generate_demand` | Generate Demand | Button |  |  |  |  |  |  |  |
| 14 | `amended_from` | Amended From | Link | Sales Forecast |  |  |  |  |  |  |
| 15 | `demand_number` | Number of Weeks / Months | Int |  | ✓ | 6 |  |  |  |  |
| 16 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 17 | `section_break_kuzf` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `column_break_laqr` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `status` | Status | Select | Planned MPS Generated Cancelled |  |  | ✓ |  |  |  |
| 20 | `frequency` | Frequency | Select | Weekly Monthly | ✓ | Monthly |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/sales_forecast.js`): hooks [validate]

### Work Order

*standalone · submittable · tracked · naming:By "Naming Series" field — module Manufacturing, service `manufacturing`*
- **Naming:** `naming_series:`
- An order to make a quantity of an item.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item` | Production Item | Tab Break | fa fa-gift |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | MFG-WO-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `status` | Status | Select |  Draft Submitted Not Started In Process Stock Reserved Stock Partially Reserved Completed Stopped Closed Cancelled | ✓ | Draft |  |  |  |  |
| 4 | `production_item` | Item To Manufacture | Link | Item | ✓ |  | ✓ |  |  |  |
| 5 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 6 | `image` | Image | Attach Image | image |  |  |  |  | ✓ |  |
| 7 | `bom_no` | BOM No | Link | BOM | ✓ |  | ✓ |  |  |  |
| 8 | `allow_alternative_item` | Allow Alternative Item | Check |  |  | 0 |  |  |  |  |
| 9 | `use_multi_level_bom` | Use Multi-Level BOM | Check |  |  | 1 |  |  |  | Plan material for sub-assemblies |
| 10 | `skip_transfer` | Skip Material Transfer to WIP Warehouse | Check |  |  | 0 |  |  |  | Check if material transfer entry is not required |
| 11 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 13 | `qty` | Qty To Manufacture | Float |  | ✓ | 1.0 | ✓ |  |  |  |
| 14 | `material_transferred_for_manufacturing` | Material Transferred for Manufacturing | Float |  |  | 0 |  |  |  |  |
| 15 | `produced_qty` | Manufactured Qty | Float |  |  | 0 |  |  |  |  |
| 16 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 17 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 18 | `from_wip_warehouse` | Backflush Raw Materials From Work-in-Progress Warehouse | Check |  |  | 0 |  |  |  |  |
| 19 | `warehouses` | Warehouse | Section Break | fa fa-building |  |  |  |  |  |  |
| 20 | `wip_warehouse` | Work-in-Progress Warehouse | Link | Warehouse |  |  |  |  |  | This is a location where operations are executed. |
| 21 | `fg_warehouse` | Target Warehouse | Link | Warehouse |  |  |  |  |  | This is a location where final product stored. |
| 22 | `scrap_warehouse` | Scrap Warehouse | Link | Warehouse |  |  |  |  |  | This is a location where scraped materials are stored. |
| 23 | `required_items` |  | Table | Work Order Item |  |  |  |  |  |  |
| 24 | `time` | Time | Section Break | fa fa-time |  |  |  |  |  |  |
| 25 | `planned_start_date` | Planned Start Date | Datetime |  | ✓ | now |  |  |  |  |
| 26 | `actual_start_date` | Actual Start Date | Datetime |  |  |  |  |  |  |  |
| 27 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `planned_end_date` | Planned End Date | Datetime |  |  |  |  |  |  |  |
| 29 | `actual_end_date` | Actual End Date | Datetime |  |  |  |  |  |  |  |
| 30 | `expected_delivery_date` | Expected Delivery Date | Date |  |  |  |  |  |  |  |
| 31 | `operations_section` | Operations | Section Break | fa fa-wrench |  |  |  |  |  |  |
| 32 | `transfer_material_against` | Transfer Material Against | Select |  Work Order Job Card |  |  |  |  |  |  |
| 33 | `operations` | Operations | Table | Work Order Operation |  |  |  |  |  |  |
| 34 | `section_break_22` | Operation Cost | Section Break |  |  |  |  |  |  |  |
| 35 | `planned_operating_cost` | Planned Operating Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `actual_operating_cost` | Actual Operating Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 37 | `additional_operating_cost` | Additional Operating Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 38 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `total_operating_cost` | Total Operating Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 40 | `more_info` | More Info | Tab Break | fa fa-file-text |  |  |  |  |  |  |
| 41 | `description` | Item Description | Text Editor |  |  |  |  |  |  |  |
| 42 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 43 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  | Manufacture against Material Request |
| 45 | `material_request_item` | Material Request Item | Data |  |  |  |  |  | ✓ |  |
| 46 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 47 | `production_plan` | Production Plan | Link | Production Plan |  |  |  |  |  |  |
| 48 | `production_plan_item` | Production Plan Item | Data |  |  |  |  |  |  |  |
| 49 | `product_bundle_item` | Product Bundle Item | Link | Item |  |  |  |  |  |  |
| 50 | `amended_from` | Amended From | Link | Work Order |  |  |  |  |  |  |
| 51 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `source_warehouse` | Default source Warehouse | Link | Warehouse |  |  |  |  |  | This is a location where raw materials are available. |
| 53 | `lead_time` | Lead Time | Float |  |  |  |  |  |  | In Mins |
| 54 | `serial_no_and_batch_for_finished_good_section` | Finished Good Serial / Batch | Section Break |  |  |  |  |  |  |  |
| 55 | `has_serial_no` | Has Serial No | Check |  |  | 0 |  |  |  |  |
| 56 | `has_batch_no` | Has Batch No | Check |  |  | 0 |  |  |  |  |
| 57 | `batch_size` | Batch Size | Float |  |  | 0 |  |  |  |  |
| 58 | `corrective_operation_cost` | Corrective Operation Cost | Currency | Company:company:default_currency |  |  |  |  |  | From Corrective Job Card |
| 59 | `production_plan_sub_assembly_item` | Production Plan Sub Assembly Item | Data |  |  |  |  |  | ✓ |  |
| 60 | `process_loss_qty` | Process Loss Qty | Float |  |  |  |  |  |  |  |
| 61 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 62 | `work_order_configuration` | Scheduling & Costing | Tab Break |  |  |  |  |  |  |  |
| 63 | `section_break_ndpq` | Required Items | Section Break |  |  |  |  |  |  |  |
| 64 | `track_semi_finished_goods` | Produce Item per Operation | Check |  |  | 0 |  |  | ✓ | Each operation produces its own output item and puts it in stock, for example Cut Sheet, then Painted Sheet, then the final Box. |
| 65 | `skip_semi_finished_goods` | Skip Semi-Finished Goods | Check |  |  | 0 |  |  | ✓ | Only the last step makes an item. The other steps consume their raw materials, and their cost goes into the item of the last step. |
| 66 | `complete_work_order_based_on` | Complete Work Order Based On | Select | Manufactured Qty + Process Loss Qty Manufactured Qty |  |  |  |  |  |  |
| 67 | `reserve_stock` | Reserve Stock | Check |  |  | 0 |  |  |  |  |
| 68 | `disassembled_qty` | Disassembled Qty | Float |  |  |  |  |  |  |  |
| 69 | `mps` | MPS | Link | Master Production Schedule |  |  |  |  |  |  |
| 70 | `additional_transferred_qty` | Additional Transferred Qty | Float |  |  | 0 |  |  |  |  |
| 71 | `subcontracting_inward_order` | Subcontracting Inward Order | Link | Subcontracting Inward Order |  |  |  |  |  |  |
| 72 | `subcontracting_inward_order_item` | Subcontracting Inward Order Item | Data |  |  |  |  |  | ✓ |  |
| 73 | `max_producible_qty` | Max Producible Qty | Float |  |  |  |  |  | ✓ |  |
| 74 | `section_break_vrpa` |  | Section Break |  |  |  |  |  |  |  |
| 75 | `column_break_ezmq` |  | Column Break |  |  |  |  |  |  |  |
| 76 | `section_break_ynih` |  | Section Break |  |  |  |  |  |  |  |
| 77 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 78 | `column_break_cvuw` |  | Column Break |  |  |  |  |  |  |  |
| 79 | `column_break_xbhk` |  | Column Break |  |  |  |  |  |  |  |
| 80 | `production_item_info_section` | Production Item Info | Section Break |  |  |  |  |  |  |  |
| 81 | `additional_costs_section` |  | Section Break |  |  |  |  |  |  |  |
| 82 | `non_stock_items` | Additional Costs (as per BOM) | Table | Work Order Additional Item |  |  |  |  |  |  |
| 83 | `secondary_items_section` |  | Section Break |  |  |  |  |  |  |  |
| 84 | `secondary_items` | Secondary Items (as per BOM) | Table | Work Order Additional Item |  |  |  |  |  |  |
| 85 | `column_break_dqlq` |  | Column Break |  |  |  |  |  |  |  |
| 86 | `job_card_tab` | Job Cards | Tab Break |  |  |  |  |  |  |  |
| 87 | `job_card_list_html` | Job Cards | HTML |  |  |  |  |  |  |  |
| 88 | `material_request_tab` | Material Requests | Tab Break |  |  |  |  |  |  |  |
| 89 | `material_request_list_html` | Material Requests | HTML |  |  |  |  |  |  |  |
| 90 | `stock_entry_tab` | Stock Entries | Tab Break |  |  |  |  |  |  |  |
| 91 | `stock_entry_list_html` | Stock Entries | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/work_order.js`): hooks [validate, onSubmit, onCancel]

### Workstation

*standalone · tracked · naming:By fieldname — module Manufacturing, service `manufacturing`*
- **Naming:** `field:workstation_name`
- A machine or place where operations are done.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workstation_name` | Workstation Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Text |  |  |  | ✓ |  |  |  |
| 3 | `over_heads` | Operating Costs | Tab Break |  |  |  |  |  |  |  |
| 4 | `hour_rate` | Net Hour Rate | Currency |  |  |  |  |  |  | per hour |
| 5 | `working_hours_section` | Working Hours | Tab Break |  |  |  |  |  |  |  |
| 6 | `working_hours` | Working Hours | Table | Workstation Working Hour |  |  |  |  |  |  |
| 7 | `holiday_list` | Holiday List | Link | Holiday List |  |  |  |  |  |  |
| 8 | `production_capacity` | Job Capacity | Int |  | ✓ | 1 |  |  |  | Run parallel job cards in a workstation |
| 9 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `workstaion_description` | Description | Tab Break |  |  |  |  |  |  |  |
| 11 | `workstation_type` | Workstation Type | Link | Workstation Type |  |  |  |  |  |  |
| 12 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `plant_floor` | Plant Floor | Link | Plant Floor |  |  |  |  |  |  |
| 14 | `workstation_status_tab` | Workstation Status | Tab Break |  |  |  |  |  |  |  |
| 15 | `illustration_section` | Status Illustration | Section Break |  |  |  |  |  |  |  |
| 16 | `column_break_etmc` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `status` | Status | Select | Production Off Idle Problem Maintenance Setup |  |  | ✓ |  |  |  |
| 18 | `column_break_glcv` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `on_status_image` | Active Status | Attach Image |  |  |  |  |  |  |  |
| 20 | `off_status_image` | Inactive Status | Attach Image |  |  |  |  |  |  |  |
| 21 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 22 | `total_working_hours` | Total Working Hours | Float |  |  |  |  |  |  |  |
| 23 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 24 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 25 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 26 | `section_break_auzm` | Operating Costs (Per Hour) | Section Break |  |  |  |  |  |  |  |
| 27 | `workstation_costs` | Operating Components Cost | Table | Workstation Cost |  |  |  |  |  |  |
| 28 | `batch_capacity` | Batch Capacity | Float |  |  |  |  |  |  | Largest batch the machine holds, in the weight unit of the finished good it makes. |

- **Ported logic** (`services/manufacturing/controllers/workstation.js`): hooks [autoname, validate]

### Workstation Operating Component

*standalone · naming:By fieldname — module Manufacturing, service `manufacturing`*
- **Naming:** `field:component_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `component_name` | Component Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `section_break_ewdg` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `accounts` | Component Expense Account | Table | Workstation Operating Component Account |  |  |  |  |  |  |

- **Ported logic** (`services/manufacturing/controllers/workstation_operating_component.js`): hooks [validate]

### Workstation Type

*standalone · tracked · naming:By fieldname — module Manufacturing, service `manufacturing`*
- **Naming:** `field:workstation_type`
- A kind of workstation, with its costs.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workstation_type` | Workstation Type | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `hour_rate` | Net Hour Rate | Currency |  |  |  |  |  |  | per hour |
| 3 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 4 | `description_tab` | Description | Tab Break |  |  |  |  |  |  |  |
| 5 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `section_break_auzm` | Operating Costs (Per Hour) | Section Break |  |  |  |  |  |  |  |
| 7 | `workstation_costs` | Operating Components Cost | Table | Workstation Cost |  |  |  |  |  |  |
| 8 | `machine_model` | Machine Model | Select |  Mixer Steam Kettle Reactor Fermenter Mill Dryer Cooler Filling Line Bagging Line |  |  |  |  |  | The machine the Plant Builder draws for workstations of this type. Filling Line and Bagging Line are packing machines. |
| 9 | `model_section` | 3D Model | Section Break |  |  |  |  |  |  |  |
| 10 | `shapes` | Shapes | Table | Workstation Type Shape |  |  |  |  |  | Shapes that draw this machine in the Plant Builder, placed from the machine centre. Leave empty to draw the Machine Model preset. |

- **Ported logic** (`services/manufacturing/controllers/workstation_type.js`): hooks [autoname]

---

## Child Tables

### Blanket Order Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `qty` | Quantity | Float |  |  |  | ✓ |  |  |  |
| 5 | `stock_uom` | Stock UOM | Link | UOM |  |  | ✓ |  |  |  |
| 6 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 7 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 8 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 9 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 10 | `ordered_qty` | Ordered Quantity | Float |  |  |  | ✓ |  |  |  |
| 11 | `closed` | Closed | Check |  |  | 0 |  |  |  |  |
| 12 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `terms_and_conditions` | Terms and Conditions | Text |  |  |  |  |  |  |  |
| 14 | `party_item_code` | Party Item Code | Data |  |  |  |  |  |  |  |

### BOM Creator Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `part_number` | Part Number | Data |  |  |  | ✓ |  |  |  |
| 2 | `part_name` | Part Name | Data |  |  |  |  |  |  |  |
| 3 | `qty` | Quantity | Float |  |  | 1 | ✓ |  |  |  |
| 4 | `design_quantity` | Design Quantity | Float |  |  |  |  |  |  | Quantity from the design file. |
| 5 | `column_break_structure` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `node_id` | Node | Int |  |  |  |  |  |  |  |
| 7 | `parent_node_id` | Parent Node | Int |  |  |  |  |  |  | Node of the assembly this part goes into. 0 means the finished good. |
| 8 | `is_expandable` | Is Assembly | Check |  |  | 0 |  |  |  |  |
| 9 | `source` | Source | Select | CAD File Manual |  | Manual |  |  |  |  |
| 10 | `change_type` | Change | Select |  Added Quantity Changed |  |  | ✓ |  |  |  |
| 11 | `exclude_from_bom` | Exclude from BOM | Check |  |  | 0 |  |  |  |  |
| 12 | `description_section` | Description | Section Break |  |  |  |  |  |  |  |
| 13 | `description` |  | Small Text |  |  |  |  |  |  |  |
| 14 | `item_section` | Item | Section Break |  |  |  |  |  |  |  |
| 15 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 16 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 17 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 18 | `is_phantom_item` | Is Phantom Item | Check |  |  | 0 |  |  |  |  |
| 19 | `sourced_by_supplier` | Sourced by Supplier | Check |  |  | 0 |  |  |  |  |
| 20 | `bom_created` | BOM Created | Check |  |  | 0 |  |  | ✓ |  |
| 21 | `column_break_item` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 23 | `stock_qty` | Stock Qty | Float |  |  |  |  |  |  |  |
| 24 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  |  |
| 25 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 26 | `amount_section` | Rate and Amount | Section Break |  |  |  |  |  |  |  |
| 27 | `rate` | Rate | Currency | currency |  |  |  |  |  |  |
| 28 | `amount` | Amount | Currency | currency |  |  |  |  |  |  |
| 29 | `column_break_yuca` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `base_rate` | Base Rate | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 31 | `base_amount` | Base Amount | Currency | Company:company:default_currency |  |  |  |  | ✓ |  |
| 32 | `section_break_wtld` | BOM | Section Break |  |  |  |  |  |  |  |
| 33 | `do_not_explode` | Do Not Explode | Check |  |  | 1 |  |  |  | Use the item as a raw material without its own BOM. |
| 34 | `bom_no` | BOM No | Link | BOM |  |  |  |  |  |  |
| 35 | `operation_id` | Operation ID | Int |  |  |  |  |  |  | The operation of its assembly's BOM that uses this part. |
| 36 | `column_break_sulm` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `instruction` | Instruction | Small Text |  |  |  |  |  |  |  |
| 38 | `model_section` | 3D Model | Section Break |  |  |  |  |  |  |  |
| 39 | `model_file` | 3D Model | Attach |  |  |  |  |  |  | STEP, STL or GLB file of a material added in ERPNext, used to place it in the 3D model. |
| 40 | `placements` | Placements in Model | JSON |  |  |  |  |  | ✓ |  |
| 41 | `process_loss_percentage` | Process Loss % | Percent |  |  | 0 |  |  |  | Share of the assembly quantity that is lost in production. It is set on the BOM of the assembly. |

### BOM Creator Material

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bom_node_id` | BOM Node | Int |  |  | 0 |  |  |  | Node of the design part. 0 means the finished good. |
| 2 | `operation_id` | Operation ID | Int |  |  |  |  |  |  |  |
| 3 | `from_operation_id` | Output of Operation ID | Int |  |  |  |  |  |  |  |
| 4 | `part_node_id` | Part Node | Int |  |  |  | ✓ |  |  |  |
| 5 | `column_break_item` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 7 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 8 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 9 | `is_balance_item` | Balance Item | Check |  |  | 0 |  |  |  | Its quantity tops the batch up to the weight the formula needs. |
| 10 | `storage` | Storage | Select | Tank Silo Sacks |  | Tank |  |  |  | How the raw material is drawn in the plant view. |

### BOM Creator Operation

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `operation_id` | Operation ID | Int |  |  |  |  |  |  |  |
| 2 | `bom_node_id` | BOM Node | Int |  |  | 0 |  |  | ✓ | Node of the design part. 0 means the finished good. |
| 3 | `assembly` | Assembly | Data |  |  |  | ✓ |  |  | The assembly whose BOM has this row. Expand an assembly in the design to add rows to it. |
| 4 | `sequence_id` | Sequence ID | Int |  |  |  |  |  | ✓ | Operations with the same Sequence ID run at the same time. |
| 5 | `operation` | Operation | Link | Operation | ✓ |  | ✓ |  |  |  |
| 6 | `workstation_type` | Workstation Type | Link | Workstation Type |  |  |  |  |  |  |
| 7 | `column_break_output` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `output_node_id` | Output Node | Int |  |  |  |  |  | ✓ |  |
| 9 | `output_item` | Output Item | Link | Item |  |  | ✓ |  |  | The item this operation makes. The last operation makes the finished good. With Skip Semi-Finished Goods, the other operations make no item. |
| 10 | `output_quantity` | Output Quantity per Unit | Float |  |  | 1 |  |  | ✓ |  |
| 11 | `batch_output_quantity` | Output Quantity | Float |  |  |  | ✓ |  |  | What this operation makes for the Finished Good Quantity. |
| 12 | `workstation` | Workstation | Link | Workstation |  |  | ✓ |  |  |  |
| 13 | `yield_percentage` | Yield | Percent |  |  | 100 | ✓ |  |  | Share of the weight that comes out of this operation. |
| 14 | `time_in_mins` | Minutes | Float |  |  |  | ✓ |  |  |  |
| 15 | `is_parallel` | Parallel Operation | Check |  |  | 0 | ✓ |  |  | Runs at the same time as the operation above it. The next operation starts when both finish. The first operation of an assembly cannot be parallel. |
| 16 | `is_subcontracted` | Subcontracted | Check |  |  | 0 | ✓ |  |  | A subcontractor does this operation. Its output item is bought with a Subcontracting Purchase Order made from the Job Card. |
| 17 | `service_item` | Service Item | Link | Item |  |  |  |  |  | The non-stock item the subcontractor bills for this operation. |

### BOM Creator Secondary Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `bom_node_id` | BOM Node | Int |  |  | 0 |  |  | ✓ | Node of the assembly whose BOM makes this item. 0 means the finished good. |
| 2 | `assembly` | Assembly | Data |  |  |  | ✓ |  |  | The assembly whose BOM has this row. Expand an assembly in the design to add rows to it. |
| 3 | `secondary_item_type` | Type | Select | Co-Product By-Product Scrap Additional Finished Good | ✓ | By-Product | ✓ |  |  |  |
| 4 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 5 | `qty` | Quantity | Float |  | ✓ | 1 | ✓ |  |  | For one unit of the assembly in a discrete design. For the Finished Good Quantity in a process design. |
| 6 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 7 | `column_break_cost` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `valuation_type` | Valuation Type | Select | Valuation Rate % of Component Cost Manual | ✓ | Valuation Rate | ✓ |  |  | Valuation Rate and Manual value this item on its own and deduct that cost from the raw material cost. % of Component Cost gives this item a share of the remaining raw material cost. |
| 9 | `cost_allocation_per` | Cost Allocation % | Percent |  |  | 0 | ✓ |  |  |  |
| 10 | `cost` | Cost | Currency | currency |  | 0 |  |  |  |  |
| 11 | `process_loss_per` | Process Loss % | Percent |  |  | 0 |  |  |  |  |

### BOM Explosion Item

*child table · tracked · naming:Random — module Manufacturing, service `manufacturing`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `cb` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 5 | `operation` | Operation | Link | Operation |  |  |  |  |  |  |
| 6 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |
| 8 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 10 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 11 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `stock_qty` | Stock Qty | Float |  |  |  | ✓ |  |  |  |
| 13 | `rate` | Rate | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 14 | `qty_consumed_per_unit` | Qty Consumed Per Unit | Float |  |  |  | ✓ |  |  |  |
| 15 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 17 | `amount` | Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 18 | `include_item_in_manufacturing` | Include Item In Manufacturing | Check |  |  | 0 |  |  |  |  |
| 19 | `sourced_by_supplier` | Sourced by Supplier | Check |  |  | 0 |  |  |  |  |
| 20 | `is_sub_assembly_item` | Is Sub Assembly Item | Check |  |  | 0 |  |  |  |  |

### BOM Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item name | Data |  |  |  |  |  |  |  |
| 3 | `operation` | Item operation | Link | Operation |  |  |  |  |  |  |
| 4 | `column_break_3` | Sub assembly | Column Break |  |  |  |  |  |  |  |
| 5 | `bom_no` | BOM No | Link | BOM |  |  |  |  |  |  |
| 6 | `set_rate_of_sub_assembly_item_based_on_bom` | Set rate based on sub-assembly BOM | Check |  |  | 1 |  |  |  | Cost this sub-assembly by rolling up its BOM cost instead of the item's own valuation or price-list rate. Applies only to this component. |
| 7 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 8 | `section_break_5` | Description | Section Break |  |  |  |  |  |  |  |
| 9 | `description` | Item Description | Text Editor |  |  |  |  |  |  |  |
| 10 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 12 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 13 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 14 | `percentage` | Percentage (%) | Percent |  |  |  | ✓ |  |  |  |
| 15 | `qty` | Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 16 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 17 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `stock_qty` | Stock Qty | Float |  |  |  |  |  |  |  |
| 19 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 20 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  |  |
| 21 | `rate_amount_section` | Rate & Amount | Section Break |  |  |  |  |  |  |  |
| 22 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 23 | `base_rate` | Basic Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 24 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 26 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 27 | `section_break_18` |  | Section Break |  |  |  |  |  |  |  |
| 28 | `qty_consumed_per_unit` | Qty Consumed Per Unit | Float |  |  |  |  |  | ✓ |  |
| 29 | `section_break_27` |  | Section Break |  |  |  |  |  |  |  |
| 30 | `allow_alternative_item` | Allow Alternative Item | Check |  |  | 0 |  |  |  | Allow this component to be swapped for a defined alternative during production. Copied from the item's setting, works only when the BOM's "Allow alternative raw materials" is on. |
| 31 | `include_item_in_manufacturing` | Include Item in manufacturing | Check |  |  | 0 |  |  |  |  |
| 32 | `original_item` | Original Item | Link | Item |  |  |  |  | ✓ |  |
| 33 | `has_variants` | Has variants | Check |  |  | 0 |  |  | ✓ |  |
| 34 | `sourced_by_supplier` | Sourced by Supplier | Check |  |  | 0 |  |  |  |  |
| 35 | `do_not_explode` | Do not explode | Check |  |  | 0 |  |  |  | A sub-assembly is a component with its own BOM. By default it's broken down into its own raw materials; enable this to keep it as a single finished part. |
| 36 | `is_stock_item` | Is stock Item | Check |  |  | 0 |  |  |  |  |
| 37 | `operation_row_id` | Operation ID | Int |  |  |  |  |  |  |  |
| 38 | `is_sub_assembly_item` | Is sub assembly Item | Check |  |  | 0 |  |  | ✓ | Set automatically when this component is a semi-finished good produced by an operation in this BOM. It's made in-house during the process, so it's excluded from raw-material requirement and explosion calculations to avoid double-counting. |
| 39 | `is_phantom_item` | Is Phantom Item | Check |  |  | 0 |  |  | ✓ | When this is enabled it defines the BOM as a logical grouping of raw materials without producing an item. The Production Item must be non-stock and will be automatically exploded when used as a raw material in another BOM. |
| 40 | `is_balance_item` | Is Balance Item | Check |  |  | 0 |  |  |  | This component absorbs the percentage remaining after all other percentage rows, or tops a Plant Builder batch up to its weight |
| 41 | `section_break_zpik` | Source details | Section Break |  |  |  |  |  |  |  |
| 42 | `column_break_aetd` |  | Column Break |  |  |  |  |  |  |  |

### BOM Operation

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `operation` | Operation | Link | Operation | ✓ |  | ✓ |  |  |  |
| 2 | `workstation` | Workstation | Link | Workstation |  |  |  |  |  |  |
| 3 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 4 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `hour_rate` | Hour rate | Currency | currency |  |  |  |  |  |  |
| 6 | `time_in_mins` | Operation time | Float |  | ✓ |  | ✓ |  |  | In minutes |
| 7 | `fixed_time` | Fixed time | Check |  |  | 0 |  |  |  | Operation time does not depend on quantity to produce |
| 8 | `operating_cost` | Operating cost | Currency | currency |  |  |  |  |  |  |
| 9 | `base_hour_rate` | Base hour rate(Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 10 | `base_operating_cost` | Operating cost(Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 11 | `image` | Image | Attach |  |  |  |  |  |  |  |
| 12 | `batch_size` | Batch size | Float |  |  | 1 |  |  |  |  |
| 13 | `sequence_id` | Sequence ID | Int |  |  |  | ✓ |  |  | If you want to run operations in parallel, keep the same sequence ID for them. |
| 14 | `cost_per_unit` | Cost per Unit | Float |  |  |  |  |  |  |  |
| 15 | `base_cost_per_unit` | Base Cost per Unit | Float |  |  |  |  |  | ✓ |  |
| 16 | `costing_section` | Costing | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `more_information_section` | More Information | Section Break |  |  |  |  |  |  |  |
| 19 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `set_cost_based_on_bom_qty` | Set operating cost based on BOM Quantity | Check |  |  | 0 |  |  |  |  |
| 21 | `workstation_type` | Workstation Type | Link | Workstation Type |  |  | ✓ |  |  |  |
| 22 | `finished_good` | Output Item | Link | Item |  |  | ✓ |  |  |  |
| 23 | `bom_no` | Output Item BOM | Link | BOM |  |  | ✓ |  |  | Pick a BOM to copy its raw materials into this step. Leave it empty to add the raw materials yourself with Add Raw Materials. |
| 24 | `finished_good_qty` | Output Qty | Float |  |  | 1 | ✓ |  |  |  |
| 25 | `is_final_finished_good` | Last Step | Check |  |  | 0 |  |  |  | Tick this on the step that makes this BOM's own item. The other steps make in-between items. |
| 26 | `warehouse_section` | Warehouse | Section Break |  |  |  |  |  |  |  |
| 27 | `wip_warehouse` | WIP Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 28 | `column_break_lbhy` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `fg_warehouse` | Finished Goods Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 30 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 31 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 32 | `add_raw_materials` | Add Raw Materials | Button |  |  |  |  |  |  |  |
| 33 | `skip_material_transfer` |  Skip Material Transfer | Check |  |  | 0 |  |  |  |  |
| 34 | `backflush_from_wip_warehouse` | Backflush materials from WIP Warehouse | Check |  |  | 0 |  |  |  |  |
| 35 | `quality_inspection_required` | Quality Inspection required | Check |  |  | 0 |  |  |  |  |
| 36 | `batch_split` | Batch split | Check |  |  | 0 |  |  |  | On completion of the Job Card, split the consumed batch into one child batch per finished piece |
| 37 | `weight_per_piece` | Weight per piece | Float |  |  |  |  |  |  | Produced quantity is split into one batch per this many units of the finished good |
| 38 | `semi_finished_goods_section` | Output of This Step | Section Break |  |  |  |  |  |  |  |
| 39 | `column_break_fnun` |  | Column Break |  |  |  |  |  |  |  |

### BOM Secondary Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `secondary_item_type` | Type | Select |  Co-Product By-Product Scrap Additional Finished Good | ✓ |  | ✓ |  |  |  |
| 2 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 4 | `cost` | Cost | Currency | currency | ✓ | 0 |  |  |  |  |
| 5 | `section_break_sbnk` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 7 | `column_break_atlf` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 9 | `conversion_factor` | Conversion Factor | Float |  | ✓ | 1 |  |  |  |  |
| 10 | `section_break_ielf` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_gtbl` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `section_break_yith` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 14 | `column_break_wsra` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `stock_qty` | Stock Qty | Float |  |  |  |  |  |  |  |
| 16 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 17 | `cost_allocation_per` | Cost Allocation % | Percent |  | ✓ | 0 |  |  |  |  |
| 18 | `process_loss_per` | Process Loss % | Percent |  | ✓ | 0 |  |  |  |  |
| 19 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 20 | `image_nygv` |  | Image | image |  |  |  |  |  |  |
| 21 | `base_cost` | Base Cost (Company Currency) | Currency | Company:company:default_currency | ✓ | 0 |  |  | ✓ |  |
| 22 | `valuation_type` | Valuation Type | Select | Valuation Rate % of Component Cost Manual | ✓ | Valuation Rate |  |  |  | Valuation Rate and Manual value this item on its own and deduct that cost from the raw material cost, like the pre-v16 scrap items. % of Component Cost allocates a percentage of the remaining raw material cost. |
| 23 | `process_loss_qty` | Process Loss Qty | Float |  | ✓ | 0 |  |  |  |  |

### BOM Update Batch

*child table — module Manufacturing, service `manufacturing`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `level` | Level | Int |  |  |  | ✓ |  |  |  |
| 2 | `batch_no` | Batch No. | Int |  |  |  | ✓ |  |  |  |
| 3 | `boms_updated` | BOMs Updated | Long Text |  |  |  | ✓ |  | ✓ |  |
| 4 | `status` | Status | Select | Pending Completed |  |  | ✓ |  |  |  |

### BOM Website Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data | Workstation |  |  |  |  |  |  |
| 3 | `description` | Item Description | Text Editor |  |  |  |  |  |  |  |
| 4 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 5 | `website_image` | Image | Attach |  |  |  |  |  |  |  |

### BOM Website Operation

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `operation` | Operation | Link | Operation | ✓ |  | ✓ |  |  |  |
| 2 | `workstation` | Workstation | Link | Workstation |  |  |  |  |  |  |
| 3 | `time_in_mins` | Operation Time | Float |  | ✓ |  | ✓ |  |  |  |
| 4 | `website_image` | Image | Attach |  |  |  |  |  |  |  |
| 5 | `thumbnail` | Thumbnail | Data |  |  |  |  |  |  |  |

### Job Card Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 3 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 6 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 7 | `qty_section` | Qty | Section Break |  |  |  |  |  |  |  |
| 8 | `required_qty` | Required Qty | Float |  |  |  | ✓ |  |  |  |
| 9 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `allow_alternative_item` | Allow Alternative Item | Check |  |  | 0 |  |  |  |  |
| 11 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 12 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 13 | `transferred_qty` | Transferred Qty | Float |  |  |  |  |  |  |  |
| 14 | `consumed_qty` | Consumed Qty | Float |  |  |  |  |  |  |  |

### Job Card Operation

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select | Complete Pause Pending Work In Progress |  | Pending | ✓ |  |  |  |
| 2 | `completed_time` | Completed Time | Data |  |  |  | ✓ |  |  | In mins |
| 3 | `sub_operation` | Operation | Link | Operation |  |  | ✓ |  |  |  |
| 4 | `completed_qty` | Completed Qty | Float |  |  |  | ✓ |  |  |  |
| 5 | `process_loss_qty` | Process Loss Qty | Float |  |  |  |  |  |  |  |

### Job Card Scheduled Time

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `from_time` | From Time | Datetime |  |  |  | ✓ |  |  |  |
| 2 | `to_time` | To Time | Datetime |  |  |  | ✓ |  |  |  |
| 3 | `time_in_mins` | Time (In Mins) | Float |  |  |  | ✓ |  |  |  |

### Job Card Secondary Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Secondary Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Secondary Item Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 5 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 6 | `stock_qty` | Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 7 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 9 | `secondary_item_type` | Type | Select | Co-Product By-Product Scrap Additional Finished Good | ✓ |  | ✓ |  |  |  |
| 10 | `bom_secondary_item` | BOM Secondary Item Reference | Data |  |  |  |  |  | ✓ |  |

### Job Card Time Log

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `from_time` | From Time | Datetime |  |  |  | ✓ |  |  |  |
| 2 | `to_time` | To Time | Datetime |  |  |  | ✓ |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `time_in_mins` | Time In Mins | Float |  |  |  | ✓ |  |  |  |
| 5 | `completed_qty` | Completed Qty | Float |  |  | 0 | ✓ |  |  |  |
| 6 | `process_loss_qty` | Process Loss Qty | Float |  |  | 0 |  |  |  |  |
| 7 | `employee` | Employee | Link | Employee |  |  | ✓ |  |  |  |
| 8 | `operation` | Sub Operation | Link | Operation |  |  | ✓ |  |  |  |

### Master Production Schedule Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `warehouse` | Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 3 | `delivery_date` | Delivery Date | Date |  |  |  | ✓ |  |  |  |
| 4 | `planned_qty` | Planned Qty | Float |  |  |  | ✓ |  |  |  |
| 5 | `order_release_date` | Start Date | Date |  |  |  | ✓ |  |  |  |
| 6 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 7 | `bom_no` | BOM No | Link | BOM |  |  | ✓ |  |  |  |
| 8 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 9 | `cumulative_lead_time` | Lead Time | Int |  |  |  | ✓ |  |  |  |

### Material Request Plan Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 3 | `warehouse` | For Warehouse | Link | Warehouse | ✓ |  | ✓ |  |  |  |
| 4 | `material_request_type` | Type | Select |  Purchase Material Transfer Material Issue Manufacture Subcontracting Customer Provided |  |  | ✓ |  |  |  |
| 5 | `supplier` | Supplier | Link | Supplier |  |  | ✓ |  |  |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `quantity` | Required Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 8 | `projected_qty` | Projected Qty | Float |  |  |  | ✓ |  |  |  |
| 9 | `actual_qty` | Qty In Stock | Float |  |  | 0 |  |  |  |  |
| 10 | `min_order_qty` | Minimum Order Quantity | Float |  |  |  | ✓ |  |  |  |
| 11 | `section_break_8` | Reference | Section Break |  |  |  |  |  |  |  |
| 12 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 13 | `requested_qty` | Requested Qty | Float |  |  | 0 |  |  |  |  |
| 14 | `item_details` | Item Description | Section Break |  |  |  |  |  |  |  |
| 15 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 16 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 17 | `from_warehouse` | From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 18 | `safety_stock` | Safety Stock | Float |  |  |  |  |  |  |  |
| 19 | `ordered_qty` | Ordered Qty | Float |  |  |  |  |  |  |  |
| 20 | `reserved_qty_for_production` | Reserved Qty for Production | Float |  |  |  |  |  |  |  |
| 21 | `required_bom_qty` | Reqd Qty (BOM) | Float |  |  |  | ✓ |  |  |  |
| 22 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  |  |  |
| 23 | `schedule_date` | Required By | Date |  |  |  | ✓ |  |  |  |
| 24 | `bin_qty_section` | BIN Qty | Section Break |  |  |  |  |  |  |  |
| 25 | `column_break_yhelv` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `section_break_azee` |  | Section Break |  |  |  |  |  |  |  |
| 27 | `column_break_wack` |  | Column Break |  |  |  |  |  |  |  |
| 28 | `stock_reserved_qty` | Stock Reserved Qty | Float |  |  |  |  |  |  |  |
| 29 | `from_bom` | From BOM | Link | BOM |  |  |  |  |  |  |
| 30 | `sub_assembly_item_reference` | Sub Assembly Item Reference | Data |  |  |  |  |  | ✓ |  |
| 31 | `section_break_qnpt` |  | Section Break |  |  |  |  |  |  |  |
| 32 | `main_item_code` | Main Item Code | Link | Item |  |  |  |  |  |  |
| 33 | `column_break_scnz` |  | Column Break |  |  |  |  |  |  |  |

### Production Plan Item

*child table · naming:Random — module Manufacturing, service `manufacturing`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `include_exploded_items` | Include Exploded Items | Check |  |  | 1 |  |  |  |  |
| 2 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `bom_no` | BOM No | Link | BOM | ✓ |  | ✓ |  |  |  |
| 4 | `planned_qty` | Planned Qty | Float |  | ✓ |  | ✓ |  |  |  |
| 5 | `process_loss_percentage` | % Process Loss | Percent |  |  |  |  |  |  | Work Orders include this loss |
| 6 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `warehouse` | Finished Goods Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 8 | `planned_start_date` | Planned Start Date | Datetime |  | ✓ | Today | ✓ |  |  |  |
| 9 | `section_break_9` | Quantity and Description | Section Break |  |  |  |  |  |  |  |
| 10 | `pending_qty` | Pending Qty | Float |  |  | 0 |  |  |  |  |
| 11 | `ordered_qty` | Ordered Qty | Float |  |  | 0 |  |  |  |  |
| 12 | `produced_qty` | Produced Qty | Float |  |  | 0 |  |  |  |  |
| 13 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 15 | `stock_uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 16 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 17 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 18 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 19 | `sales_order_packed_item` | Sales Order Packed Item | Data |  |  |  |  |  | ✓ |  |
| 20 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 22 | `material_request_item` | material_request_item | Data |  |  |  |  |  | ✓ |  |
| 23 | `product_bundle_item` | Product Bundle Item | Link | Item |  |  |  |  |  |  |
| 24 | `item_reference` | Item Reference | Data |  |  |  |  |  | ✓ |  |
| 25 | `temporary_name` | temporary name | Data |  |  |  |  |  | ✓ |  |
| 26 | `planned_end_date` | Planned End Date | Datetime |  |  |  |  |  |  |  |

### Production Plan Item Reference

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_order` | Sales Order Reference | Link | Sales Order |  |  | ✓ |  |  |  |
| 2 | `sales_order_item` | Sales Order Item | Data |  |  |  | ✓ |  |  |  |
| 3 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 4 | `item_reference` | Item Reference | Data |  |  |  | ✓ |  |  |  |

### Production Plan Material Request

*child table · naming:Random — module Manufacturing, service `manufacturing`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `material_request` | Material Request | Link | Material Request | ✓ |  | ✓ |  |  |  |
| 2 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `material_request_date` | Material Request Date | Date |  |  |  | ✓ |  |  |  |

### Production Plan Material Request Warehouse

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |

### Production Plan Sales Order

*child table · naming:Random — module Manufacturing, service `manufacturing`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sales_order` | Sales Order | Link | Sales Order | ✓ |  | ✓ |  |  |  |
| 2 | `sales_order_date` | Sales Order Date | Date |  |  |  | ✓ |  |  |  |
| 3 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer |  |  | ✓ |  |  |  |
| 5 | `grand_total` | Grand Total | Currency |  |  |  | ✓ |  |  |  |
| 6 | `status` | Status | Data |  |  |  | ✓ |  |  |  |

### Production Plan Sub Assembly Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 2 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `work_order_details_section` | Manufacturing | Section Break |  |  |  |  |  |  |  |
| 4 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `qty` | Qty to Order | Float |  |  |  | ✓ |  |  |  |
| 6 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  |  |  |
| 7 | `received_qty` | Received Qty | Float |  |  |  |  |  |  |  |
| 8 | `bom_no` | BOM No | Link | BOM |  |  | ✓ |  |  |  |
| 9 | `production_plan_item` | Production Plan Item | Data |  |  |  |  |  | ✓ |  |
| 10 | `parent_item_code` | Finished Good | Link | Item |  |  |  |  |  |  |
| 11 | `bom_level` | Level (BOM) | Int |  |  |  |  |  |  |  |
| 12 | `section_break_19` | Item Details | Section Break |  |  |  |  |  |  |  |
| 13 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 14 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 15 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `description` | description | Text Editor |  |  |  |  |  |  |  |
| 17 | `production_item` | Sub Assembly Item Code | Link | Item |  |  | ✓ |  |  |  |
| 18 | `indent` | Indent | Int |  |  |  |  |  |  |  |
| 19 | `fg_warehouse` | Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 20 | `type_of_manufacturing` | Manufacturing Type | Select | In House Subcontract Material Request |  | In House | ✓ |  |  |  |
| 21 | `supplier` | Supplier | Link | Supplier |  |  | ✓ |  |  |  |
| 22 | `schedule_date` | Schedule Date | Datetime |  |  |  |  |  |  |  |
| 23 | `section_break_4rxf` | Quantity | Section Break |  |  |  |  |  |  |  |
| 24 | `actual_qty` | Actual Qty | Float |  |  |  |  |  |  |  |
| 25 | `column_break_xfhm` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `projected_qty` | Projected Qty | Float |  |  |  | ✓ |  |  |  |
| 27 | `wo_produced_qty` | Produced Qty | Float |  |  |  |  |  |  |  |
| 28 | `required_qty` | Required Qty | Float |  |  |  | ✓ |  |  |  |
| 29 | `process_loss_percentage` | % Process Loss | Percent |  |  |  |  |  |  | Work Orders include this loss |
| 30 | `subcontracting_section` | Subcontracting | Section Break |  |  |  |  |  |  |  |
| 31 | `stock_reserved_qty` | Stock Reserved Qty | Float |  |  |  |  |  |  |  |
| 32 | `ordered_qty` | Ordered Qty | Float |  |  |  |  |  |  |  |
| 33 | `column_break_oqry` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 35 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 36 | `schedule_end_date` | Schedule End Date | Datetime |  |  |  |  |  |  |  |

### Sales Forecast Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 4 | `delivery_date` | Delivery Date | Date |  |  |  | ✓ |  |  |  |
| 5 | `demand_qty` | Demand Qty | Float |  |  |  | ✓ |  |  |  |
| 6 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |

### Sub Operation

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `operation` | Operation | Link | Operation | ✓ |  | ✓ |  |  |  |
| 2 | `time_in_mins` | Operation Time | Float |  |  | 0 | ✓ |  |  | Time in mins |
| 3 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `description` | Description | Small Text |  |  |  |  |  |  |  |

### Work Order Additional Item

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `secondary_item_type` | Type | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_lrsc` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `qty` | Qty | Float |  |  |  | ✓ |  |  |  |
| 5 | `uom` | UOM | Link | UOM |  |  | ✓ |  |  |  |
| 6 | `amount` | Amount | Currency |  |  |  | ✓ |  |  |  |
| 7 | `rate` | Rate | Currency |  |  |  | ✓ |  |  |  |

### Work Order Item

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `operation` | Operation | Link | Operation |  |  |  |  |  |  |
| 2 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 3 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 6 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 7 | `qty_section` | Qty | Section Break |  |  |  |  |  |  |  |
| 8 | `required_qty` | Required Qty | Float |  |  |  | ✓ |  |  |  |
| 9 | `transferred_qty` | Transferred Qty | Float |  |  |  | ✓ |  |  |  |
| 10 | `requested_qty` | Requested Qty | Float |  |  |  |  |  |  |  |
| 11 | `picked_qty` | Picked Qty | Float |  |  |  |  |  |  |  |
| 12 | `allow_alternative_item` | Allow Alternative Item | Check |  |  | 0 |  |  |  |  |
| 13 | `include_item_in_manufacturing` | Include Item In Manufacturing | Check |  |  | 0 |  |  |  |  |
| 14 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `consumed_qty` | Consumed Qty | Float |  |  |  | ✓ |  |  |  |
| 16 | `available_qty_at_source_warehouse` | Available Qty at Source Warehouse | Float |  |  |  |  |  |  |  |
| 17 | `available_qty_at_wip_warehouse` | Available Qty at WIP Warehouse | Float |  |  |  |  |  |  |  |
| 18 | `rate` | Rate | Currency |  |  |  |  |  |  |  |
| 19 | `amount` | Amount | Currency |  |  |  |  |  |  |  |
| 20 | `returned_qty` | Returned Qty  | Float |  |  |  | ✓ |  |  |  |
| 21 | `subcontracted_qty` | Subcontracted Qty | Float |  |  |  |  |  |  |  |
| 22 | `operation_row_id` | Operation Row Id | Int |  |  |  |  |  |  |  |
| 23 | `stock_uom` | Stock UOM | Link | UOM |  |  |  |  |  |  |
| 24 | `section_break_idhr` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `column_break_jash` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `stock_reserved_qty` | Stock Reserved Qty | Float |  |  |  |  |  |  |  |
| 27 | `is_additional_item` | Is Additional Item | Check |  |  | 0 |  |  |  |  |
| 28 | `voucher_detail_reference` | Voucher Detail Reference | Data |  |  |  |  |  |  |  |
| 29 | `is_customer_provided_item` | Is Customer Provided Item | Check |  |  | 0 |  |  |  |  |

### Work Order Operation

*child table · tracked — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `details` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `operation` | Operation | Link | Operation | ✓ |  | ✓ |  |  |  |
| 3 | `bom` | BOM | Link | BOM |  |  |  |  |  |  |
| 4 | `bom_operation` | BOM Operation | Data |  |  |  |  |  | ✓ |  |
| 5 | `description` | Operation Description | Text Editor |  |  |  |  |  |  |  |
| 6 | `completed_qty` | Completed Qty | Float |  |  |  |  |  |  | Operation completed for how many finished goods? |
| 7 | `status` | Status | Select | Pending Work in Progress Completed |  | Pending |  |  |  |  |
| 8 | `workstation` | Workstation | Link | Workstation |  |  | ✓ |  |  |  |
| 9 | `estimated_time_and_cost` | Estimated Time and Cost | Section Break |  |  |  |  |  |  |  |
| 10 | `planned_start_time` | Planned Start Time | Datetime |  |  |  |  |  |  |  |
| 11 | `planned_end_time` | Planned End Time | Datetime |  |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `time_in_mins` | Time | Float |  | ✓ |  | ✓ |  |  | In Minutes |
| 14 | `hour_rate` | Hour Rate | Float |  |  |  |  |  |  |  |
| 15 | `planned_operating_cost` | Planned Operating Cost | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 16 | `section_break_9` | Actual Time and Cost | Section Break |  |  |  |  |  |  |  |
| 17 | `actual_start_time` | Actual Start Time | Datetime |  |  |  |  |  |  | Updated via 'Time Log' (In Minutes) |
| 18 | `actual_end_time` | Actual End Time | Datetime |  |  |  |  |  |  | Updated via 'Time Log' (In Minutes) |
| 19 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `actual_operation_time` | Actual Operation Time | Float |  |  |  |  |  |  | Updated via 'Time Log' (In Minutes) |
| 21 | `actual_operating_cost` | Actual Operating Cost | Currency | Company:company:default_currency |  |  |  |  |  | (Hour Rate / 60) * Actual Operation Time |
| 22 | `batch_size` | Batch Size | Float |  |  | 1 |  |  |  |  |
| 23 | `sequence_id` | Sequence ID | Int |  |  |  |  |  |  |  |
| 24 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `workstation_type` | Workstation Type | Link | Workstation Type |  |  |  |  |  |  |
| 27 | `process_loss_qty` | Process Loss Qty | Float |  |  |  |  |  |  |  |
| 28 | `section_break_insy` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `bom_no` | Output Item BOM | Link | BOM |  |  |  |  |  |  |
| 30 | `column_break_vjih` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `finished_good` | Output Item | Link | Item |  |  | ✓ |  |  |  |
| 32 | `output_qty` | Output Qty | Float |  |  |  |  |  |  | Quantity of the output item this operation makes for the whole Work Order |
| 33 | `wip_warehouse` | WIP WH | Link | Warehouse |  |  |  |  |  |  |
| 34 | `fg_warehouse` | Finished Goods Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 35 | `source_warehouse` | Source Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 36 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 37 | `skip_material_transfer` | Skip Material Transfer | Check |  |  | 0 |  |  |  |  |
| 38 | `backflush_from_wip_warehouse` | Backflush Materials From WIP Warehouse | Check |  |  | 0 |  |  |  |  |
| 39 | `batch_split` | Batch Split | Check |  |  | 0 |  |  |  |  |
| 40 | `weight_per_piece` | Weight Per Piece | Float |  |  |  |  |  |  |  |
| 41 | `quality_inspection_required` | Quality Inspection Required | Check |  |  | 0 |  |  |  |  |
| 42 | `pending_qty` | Pending Qty | Float |  |  |  |  |  |  |  |

### Workstation Cost

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `operating_cost` | Operating Cost | Currency |  | ✓ |  | ✓ |  |  |  |
| 2 | `operating_component` | Operating Component | Link | Workstation Operating Component | ✓ |  | ✓ |  |  |  |

### Workstation Operating Component Account

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `expense_account` | Expense Account | Link | Account |  |  | ✓ |  |  |  |

### Workstation Type Shape

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `shape` | Shape | Select | Box Tank Open Tank Band Agitator Steam Bubbles Fizz Flow Strip | ✓ | Box | ✓ |  |  |  |
| 2 | `finish` | Finish | Select |  Steel Dark Plate Product Heat Red Amber Cream Blue Green Violet Gray |  |  | ✓ |  |  | Product takes the colour of the batch. Heat flashes red and amber while the machine works. |
| 3 | `x` | X | Float |  |  |  | ✓ |  |  | Distance from the machine centre, from left to right. |
| 4 | `y` | Y | Float |  |  |  | ✓ |  |  | Distance from the machine centre, from back to front. |
| 5 | `z` | Z | Float |  |  |  | ✓ |  |  | Height of the bottom of the shape above the floor. |
| 6 | `column_break_size` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `width` | Width | Float |  |  |  |  |  |  |  |
| 8 | `depth` | Depth | Float |  |  |  |  |  |  |  |
| 9 | `radius` | Radius | Float |  |  |  |  |  |  |  |
| 10 | `height` | Height | Float |  |  |  |  |  |  |  |
| 11 | `shows_level` | Show Batch Level | Check |  |  | 1 |  |  |  | Fill the tank up to the batch level. |
| 12 | `is_small` | Small | Check |  |  | 0 |  |  |  | Draw a small steam plume. |
| 13 | `shakes` | Shake While Working | Check |  |  | 0 |  |  |  |  |

### Workstation Working Hour

*child table — module Manufacturing, service `manufacturing`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `start_time` | Start Time | Time |  | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `end_time` | End Time | Time |  | ✓ |  | ✓ |  |  |  |
| 4 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 5 | `hours` | Hours | Float |  |  |  |  |  |  |  |
