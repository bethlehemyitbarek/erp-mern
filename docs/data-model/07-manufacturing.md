# SECTION 7: MANUFACTURING — Data Model

> ERPNext-MERN · 53 tables (19 standalone + 34 child)

7.1 blanket_order

Description: Blanket Order — An agreement to buy or sell an item at a fixed price over a period.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\blanket_order\blanket_order.py` (+ test file)
- class members (29): before_validate [pending], set_missing_rates [method (not ported)], validate [ported], before_update_after_submit [pending], on_submit [pending], on_cancel [pending], update_status [method (not ported)], is_item_closable [method (not ported)], validate_can_be_ordered [method (not ported)], validate_qty_can_be_ordered [method (not ported)], validate_party [method (not ported)], validate_order_matches [method (not ported)], validate_order_items [method (not ported)], set_order_rates [method (not ported)], validate_is_open [method (not ported)], validate_items_are_open [method (not ported)], set_currency [method (not ported)], set_conversion_rate [method (not ported)], validate_dates [method (not ported)], validate_not_expired [method (not ported)], set_party_item_code [method (not ported)], get_customer_items_ref [method (not ported)], get_supplier_items_ref [method (not ported)], validate_duplicate_items [method (not ported)], update_ordered_qty [method (not ported)], validate_item_qty [method (not ported)], set_base_rates [method (not ported)], update_doc [method (not ported)], update_item [method (not ported)]
- whitelisted server methods (3): apply_price_list, update_status, make_order
- module functions (4): clear_unticked_blanket_orders, validate_against_blanket_order, validate_reopen_against_blanket_order, refresh_blanket_orders_of_fulfilled_rows

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=An agreement to buy or sell an item at a fixed price over a period. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/blanket-order · `editable_grid`=1 · `icon`=file-text · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=blanket_order_type, to_date · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Green","title":"Closed"}] · `track_changes`=1

Permissions (7 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MFG-BLR-.YYYY.- |
| blanket_order_type | VARCHAR(140) NOT NULL | one of: , Selling, Purchasing |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.blanket_order_type == "Selling"} |
| customer_name | VARCHAR(140) | Customer Name {depends_on=eval:doc.blanket_order_type == "Selling"; fetch_from=customer.customer_name; read_only=1} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.blanket_order_type == "Purchasing"} |
| supplier_name | VARCHAR(140) | Supplier Name {depends_on=eval:doc.blanket_order_type == "Purchasing"; fetch_from=supplier.supplier_name; read_only=1} |
| from_date | DATE NOT NULL | From Date |
| to_date | DATE NOT NULL | To Date {allow_on_submit=1} |
| company | VARCHAR(140) NOT NULL | FK → company {search_index=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Closed, Cancelled; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {print_hide=1} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which document currency is converted to company currency {precision=9; print_hide=1} |
| selling_price_list | VARCHAR(140) | FK → price_list {depends_on=eval:doc.blanket_order_type == "Selling"; print_hide=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {depends_on=eval:doc.blanket_order_type == "Purchasing"; print_hide=1} |
| price_list_currency | VARCHAR(140) | FK → currency {print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) | Rate at which Price List Currency is converted to Company Currency {precision=9; print_hide=1} |
| items | Table | Child rows → `blanket_order_item` |
| amended_from | VARCHAR(140) | FK → blanket_order {no_copy=1; print_hide=1; read_only=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions |
| terms | TEXT | Terms and Conditions Details |
| order_no | VARCHAR(140) | Order No |
| order_date | DATE | Order Date {depends_on=eval:doc.order_no} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_8 | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break_price_list | Column Break |  |
| section_break_12 | Section Break |  |
| terms_and_conditions_section | Section Break | Terms and Conditions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_blanket_order_name (name)
- INDEX ix_blanket_order_customer (name, customer)
- INDEX ix_blanket_order_supplier (name, supplier)
- INDEX ix_blanket_order_company (name, company)
- INDEX ix_blanket_order_company_search (company)
- INDEX ix_blanket_order_currency (name, currency)
- INDEX ix_blanket_order_selling_price_list (name, selling_price_list)
- INDEX ix_blanket_order_buying_price_list (name, buying_price_list)
- INDEX ix_blanket_order_price_list_currency (name, price_list_currency)
- INDEX ix_blanket_order_amended_from (name, amended_from)
- INDEX ix_blanket_order_tc_name (name, tc_name)

---

7.2 bom

Description: BOM — The materials and operations it takes to make an item.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom\bom.py` (+ test file)
- class members (110): __init__ [method (not ported)], __create_tree [method (not ported)], level_order_traversal [method (not ported)], __str__ [method (not ported)], __repr__ [method (not ported)], autoname [pending], _build_bom_name [method (not ported)], get_index_for_bom [method (not ported)], onload [pending], set_onload_for_multi_level_bom [method (not ported)], get_next_version_index [method (not ported)], before_validate [pending], validate [ported], _validate_setup [method (not ported)], _validate_materials_and_cost [method (not ported)], _validate_uoms_and_goods [method (not ported)], set_operation_finished_goods [method (not ported)], clear_skipped_semi_finished_goods [method (not ported)], set_default_last_step [method (not ported)], validate_semi_finished_goods [method (not ported)], get_step_label [method (not ported)], get_output_item_problems [method (not ported)], get_last_step_problems [method (not ported)], get_skipped_step_problems [method (not ported)], get_raw_material_problems [method (not ported)], validate_batch_split_operations [method (not ported)], validate_secondary_items [method (not ported)], set_default_uom [method (not ported)], get_context [method (not ported)], on_update [pending], on_submit [pending], on_cancel [pending], update_bom_creator_status [method (not ported)], set_fg_cost_allocation [method (not ported)], validate_secondary_items_cost [method (not ported)], validate_total_cost_allocation [method (not ported)], on_update_after_submit [pending], get_item_det [method (not ported)], get_routing [method (not ported)], set_operations_from_routing [method (not ported)], _get_routing_fields [method (not ported)], set_bom_material_details [method (not ported)], set_secondary_items_details [method (not ported)], get_bom_material_detail [method (not ported)], _normalize_material_args [method (not ported)], _build_rm_detail [method (not ported)], manage_default_bom [method (not ported)], _set_as_default_bom [method (not ported)], _unset_default_bom [method (not ported)], validate_operations_enabled_in_manufacturing_settings [method (not ported)], clear_operations [method (not ported)], clear_inspection [method (not ported)], validate_main_item [method (not ported)], set_qty_from_percentage [method (not ported)], _validate_total_percentage [method (not ported)], _set_balance_item_percentage [method (not ported)], _uom_factor_from_batch_uom [method (not ported)], validate_currency [method (not ported)], update_stock_qty [method (not ported)], has_stale_conversion_factor [method (not ported)], validate_uom_is_interger [method (not ported)], set_conversion_rate [method (not ported)], has_stale_conversion_rate [method (not ported)], set_plc_conversion_rate [method (not ported)], validate_materials [method (not ported)], check_recursion [method (not ported)], _check_item_recursion [method (not ported)], _throw_recursion_error [method (not ported)], set_materials_based_on_operation_bom [method (not ported)], operation_bom_changed [method (not ported)], remove_operation_materials [method (not ported)], add_raw_materials [method (not ported)], _add_raw_material_row [method (not ported)], is_sub_assembly_item [method (not ported)], get_item_data [method (not ported)], add_materials_from_bom [method (not ported)], _append_bom_material_row [method (not ported)], traverse_tree [method (not ported)], company_currency [method (not ported)], validate_child_boms_on_reactivation [method (not ported)], validate_bom_links [method (not ported)], validate_transfer_against [method (not ported)], set_routing_operations [method (not ported)], is_routing_changed_alone [method (not ported)], get_operation_values [method (not ported)], get_typed_value [method (not ported)], validate_routing [method (not ported)], validate_operations [method (not ported)], _validate_operation_row [method (not ported)], get_tree_representation [method (not ported)], set_process_loss_qty [method (not ported)], validate_uoms [method (not ported)], validate_uom [method (not ported)], has_scrap_items [method (not ported)], validate_bom_currency [method (not ported)], get_rm_rate [method (not ported)], update_cost [method (not ported)], update_parent_cost [method (not ported)], get_bom_unitcost [method (not ported)], calculate_cost [method (not ported)], calculate_op_cost [method (not ported)], update_rate_and_time [method (not ported)], calculate_rm_cost [method (not ported)], calculate_secondary_items_costs [method (not ported)], calculate_exploded_cost [method (not ported)], update_exploded_items [method (not ported)], get_exploded_items [method (not ported)], add_to_cur_exploded_items [method (not ported)], get_child_exploded_items [method (not ported)], add_exploded_items [method (not ported)]
- whitelisted server methods (2): get_secondary_item_valuation_rate, get_bom_items
- module functions (28): _get_bom_children, get_bom_item_rate, _get_price_list_item_rate, get_valuation_rate, _get_avg_valuation_rate_from_bins, _get_last_valuation_rate_from_sle, get_step_material_names, get_bom_items_as_dict, _query_bom_items, _line_columns_for, _apply_representative_lines, _representative_lines, _get_bom_item_tables, _build_base_bom_items_query, _add_bom_item_columns, _add_exploded_item_columns, _add_secondary_item_columns, _add_normal_item_columns, _add_bom_item_to_dict, _merge_phantom_bom_items, _set_default_accounts_for_items, _get_company_fallback, validate_bom_no, validate_production_bom, get_usable_bom, _bom_contains_item, _bom_produces_item, get_backflush_based_on

Doc meta: `actions`=[] · `allow_import`=1 · `description`=The materials and operations it takes to make an item. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/bill-of-materials · `icon`=list-tree · `image_field`=image · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `search_fields`=item, item_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (9 rows):

| Role | cancel | create | delete | email | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Maintenance User |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  | 1 |  |  |  |  |  |
| Purchase User |  |  |  |  |  | 1 |  |  |  |  |  |
| Sales Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  | 1 |  |  |  |  |  |
| Stock User |  |  |  |  |  | 1 |  |  |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item | VARCHAR(140) NOT NULL | FK → item; The final item that will be produced using this BOM. {in_global_search=1; in_standard_filter=1; oldfieldname=item; oldfieldtype=Link; search_index=1; show_description_on_click=1} |
| item_name | VARCHAR(140) | Item name {fetch_from=item.item_name; in_global_search=1; read_only=1} |
| image | VARCHAR(500) | Image {fetch_from=item.image; print_hide=1; read_only=1} |
| uom | VARCHAR(140) | FK → uom {depends_on=item; fetch_from=item.stock_uom; read_only=1} |
| set_qty_based_on_percentage | TINYINT(1) NOT NULL DEFAULT 0 | Component quantities are derived from their percentage of the Output Qty. One component row can be marked as Balance Item to absorb the remaining percentage.; default 0 {depends_on=item; show_description_on_click=1} |
| quantity | DECIMAL(18,6) NOT NULL | How many units of the final product this BOM makes.; default 1 {depends_on=item; non_negative=1; oldfieldname=quantity; oldfieldtype=Currency; show_description_on_click=1} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {allow_on_submit=1; in_import_template=1; no_copy=1; oldfieldname=is_active; oldfieldtype=Select} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | This BOM will be selected by default in Work Orders etc. when the Item is selected.; default 1 {allow_on_submit=1; in_import_template=1; no_copy=1; oldfieldname=is_default; oldfieldtype=Check} |
| with_operations | TINYINT(1) NOT NULL DEFAULT 0 | Manage cost of operations; default 0 {ignore_user_permissions=1} |
| inspection_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | Enable this to select an alternative material when the required item is unavailable. ; default 0 |
| quality_inspection_template | VARCHAR(140) | FK → quality_inspection_template {depends_on=inspection_required} |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| transfer_material_against | VARCHAR(140) | one of: , Work Order, Job Card; default Work Order {depends_on=eval: doc.with_operations === 1 && doc.track_semi_finished_goods === 0} |
| conversion_rate | DECIMAL(18,6) NOT NULL | default 1 {precision=9} |
| currency | VARCHAR(140) NOT NULL | FK → currency |
| rm_cost_as_per | VARCHAR(140) | one of: Valuation Rate, Last Purchase Rate, Price List; default Valuation Rate {allow_on_submit=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per==="Price List"} |
| routing | VARCHAR(140) | FK → routing {depends_on=with_operations} |
| operations | Table | Child rows → `bom_operation` {depends_on=with_operations; oldfieldname=bom_operations; oldfieldtype=Table} |
| items | Table | Child rows → `bom_item` {allow_bulk_edit=1; oldfieldname=bom_materials; oldfieldtype=Table} |
| operating_cost | DECIMAL(18,6) | Operating Cost {depends_on=eval:!doc.is_phantom_bom; read_only=1} |
| raw_material_cost | DECIMAL(18,6) | Raw Material Cost {read_only=1} |
| base_operating_cost | DECIMAL(18,6) | Operating Cost (Company Currency) {depends_on=eval:!doc.is_phantom_bom; print_hide=1; read_only=1} |
| base_raw_material_cost | DECIMAL(18,6) | Raw Material Cost (Company Currency) {print_hide=1; read_only=1} |
| total_cost | DECIMAL(18,6) | Total Cost {read_only=1} |
| base_total_cost | DECIMAL(18,6) | Total Cost (Company Currency) {print_hide=1; read_only=1} |
| project | VARCHAR(140) | FK → project {depends_on=eval:!doc.is_phantom_bom; oldfieldname=project; oldfieldtype=Link} |
| amended_from | VARCHAR(140) | FK → bom {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| description | TEXT | Item Description {fetch_from=item.description; read_only=1} |
| exploded_items | Table | Child rows → `bom_explosion_item` {no_copy=1; oldfieldname=flat_bom_details; oldfieldtype=Table; print_hide=1; read_only=1} |
| show_in_website | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| route | TEXT | Route {allow_on_submit=1; read_only=1} |
| website_image | VARCHAR(500) | Item Image (if not slideshow) {allow_on_submit=1; depends_on=show_in_website} |
| thumbnail | VARCHAR(140) | Thumbnail {allow_on_submit=1; read_only=1} |
| web_long_description | TEXT | Website Description {allow_on_submit=1; depends_on=show_in_website} |
| show_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; depends_on=show_in_website} |
| show_operations | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; depends_on=eval:(doc.show_in_website && doc.with_operations)} |
| plc_conversion_rate | DECIMAL(18,6) | Price List Exchange Rate {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per=='Price List'} |
| price_list_currency | VARCHAR(140) | FK → currency {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per=='Price List'; print_hide=1; read_only=1} |
| has_variants | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item.has_variants; no_copy=1; print_hide=1; read_only=1} |
| process_loss_percentage | DECIMAL(18,6) | % Process loss {non_negative=1} |
| process_loss_qty | DECIMAL(18,6) | Process loss qty {non_negative=1; read_only=1} |
| fg_based_operating_cost | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| operating_cost_per_bom_quantity | DECIMAL(18,6) | Operating cost per BOM quantity {depends_on=fg_based_operating_cost} |
| bom_creator | VARCHAR(140) | FK → bom_creator {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| bom_creator_item | VARCHAR(140) | BOM Creator Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| track_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Each operation produces its own output item and puts it in stock, for example Cut Sheet, then Painted Sheet, then the final Box.; default 0 {depends_on=with_operations} |
| skip_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Only the last step makes an item. The other steps consume their raw materials, and their cost goes into the item of the last step.; default 0 {depends_on=track_semi_finished_goods; show_description_on_click=1} |
| default_source_warehouse | VARCHAR(140) | FK → warehouse |
| default_target_warehouse | VARCHAR(140) | FK → warehouse |
| is_phantom_bom | TINYINT(1) NOT NULL DEFAULT 0 | Enable this to define the BOM as a logical grouping of raw materials without producing an item. The Production Item must be non-stock and will be automatically exploded when used as a raw material in another BOM.; default 0 {show_description_on_click=1} |
| secondary_items | Table | Child rows → `bom_secondary_item` |
| secondary_items_cost | DECIMAL(18,6) | Secondary Items Cost {depends_on=eval:!doc.is_phantom_bom; print_hide=1; read_only=1} |
| base_secondary_items_cost | DECIMAL(18,6) | Secondary Items Cost (Company Currency) {depends_on=eval:!doc.is_phantom_bom; no_copy=1; read_only=1} |
| cost_allocation | DECIMAL(18,6) | Cost allocation for Finished Good {non_negative=1; read_only=1} |
| cost_allocation_per | DECIMAL(18,6) | default 100 {non_negative=1; read_only=1} |
| backflush_based_on | VARCHAR(140) | one of: , BOM, Material Transferred for Manufacture; Controls how raw materials are consumed during the ‘Manufacture’ stock entry. {show_description_on_click=1} |
| formula_tolerance | DECIMAL(18,6) | How far, in percent, the quantity used of each raw material can be from this BOM when a stage runs in the Plant Builder. {depends_on=track_semi_finished_goods; non_negative=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (37) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| currency_detail | Section Break | Cost Configuration |
| operations_section | Section Break |  |
| steps_section | Section Break | Steps |
| stage_summary | HTML | Steps |
| materials_section | Section Break | Components |
| costing | Tab Break | Costing |
| cb1 | Column Break |  |
| column_break_26 | Column Break |  |
| column_break_27 | Column Break |  |
| section_break0 | Tab Break | Exploded Items |
| website_section | Tab Break | Website |
| sb_web_spec | Section Break | Website Specifications |
| column_break_23 | Column Break |  |
| column_break_52 | Column Break |  |
| connections_tab | Tab Break | Connections |
| operations_section_section | Section Break | Operations |
| more_info_tab | Tab Break | More Info |
| quality_inspection_section_break | Section Break | Quality Inspection |
| production_item_tab | Tab Break | Production Item |
| column_break_ivyw | Column Break |  |
| fg_based_section_section | Section Break | Finished Goods Based Operating Cost |
| reference_section | Section Break | Reference |
| column_break_oxbz | Column Break |  |
| default_warehouse_section | Section Break | Default Warehouse |
| column_break_omye | Column Break |  |
| production_item_info_section | Section Break | Production Item Info |
| section_break_ouuf | Section Break |  |
| bom_configuration_section | Section Break |  |
| column_break_zbzp | Column Break |  |
| column_break_ztxc | Column Break |  |
| cost_allocation__process_loss_section | Section Break | Process Loss |
| section_break_hygk | Section Break | Secondary Items |
| final_product_section | Section Break |  |
| bom_conf_tab | Tab Break | BOM Configuration |
| consume_components_section | Section Break | Consume Components |
| column_break_obmy | Column Break |  |
| column_break_wahk | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_name (name)
- INDEX ix_bom_item (name, item)
- INDEX ix_bom_item_search (item)
- INDEX ix_bom_uom (name, uom)
- INDEX ix_bom_quality_inspection_template (name, quality_inspection_template)
- INDEX ix_bom_company (name, company)
- INDEX ix_bom_currency (name, currency)
- INDEX ix_bom_buying_price_list (name, buying_price_list)
- INDEX ix_bom_routing (name, routing)
- INDEX ix_bom_project (name, project)
- INDEX ix_bom_amended_from (name, amended_from)
- INDEX ix_bom_price_list_currency (name, price_list_currency)
- INDEX ix_bom_bom_creator (name, bom_creator)
- INDEX ix_bom_bom_creator_search (bom_creator)
- INDEX ix_bom_bom_creator_item_search (bom_creator_item)
- INDEX ix_bom_default_source_warehouse (name, default_source_warehouse)
- INDEX ix_bom_default_target_warehouse (name, default_target_warehouse)

---

7.3 bom_creator

Description: BOM Creator — Build a multi-level BOM by hand or from a CAD design, plan its operations, and create the BOMs.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_creator\bom_creator.py` (+ test file)
- class members (44): validate [ported], on_update [pending], show_bom_problems [method (not ported)], before_submit [method (not ported)], on_submit [pending], before_update_after_submit [pending], on_update_after_submit [pending], before_cancel [method (not ported)], on_cancel [pending], get_status [method (not ported)], set_status [method (not ported)], update_previous_revision_status [method (not ported)], set_design_name [method (not ported)], is_process_manufacturing [method (not ported)], validate_finished_good [method (not ported)], set_operation_settings [method (not ported)], validate_part_operations [method (not ported)], set_assemblies [method (not ported)], set_assembly_outputs [method (not ported)], set_assembly_sequences [method (not ported)], validate_operations_enabled_in_manufacturing_settings [method (not ported)], get_operations_field_label [method (not ported)], import_design_file [method (not ported)], append_cad_parts [method (not ported)], append_manual_parts [method (not ported)], set_part_structure [method (not ported)], set_part_number [method (not ported)], validate_part_models [method (not ported)], reset_parts_with_changed_item [method (not ported)], validate_existing_boms [method (not ported)], validate_design_can_change [method (not ported)], validate_cad_parts_unchanged [method (not ported)], set_revision_changes [method (not ported)], get_previous_parts [method (not ported)], get_revision_changes [method (not ported)], make_new_revision [method (not ported)], get_bom_plan [method (not ported)], get_used_parts [method (not ported)], get_suggested_items [method (not ported)], create_items [method (not ported)], create_boms_job_id [method (not ported)], enqueue_create_boms [method (not ported)], validate_can_create_boms [method (not ported)], create_boms [method (not ported)]
- whitelisted server methods (1): get_bom_tree
- module functions (13): get_bom_items_tree, get_bom_rows, read_design_file, get_part_paths, get_path_names, get_path_name, get_part_quantities, get_change, get_design_quantity, get_quantity, get_mapping, get_items_by_code, make_item

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `default_view`=List · `description`=Build a multi-level BOM by hand or from a CAD design, plan its operations, and create the BOMs. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bom-creator · `icon`=list-plus · `is_submittable`=1 · `links`=[{"link_doctype":"BOM","link_fieldname":"bom_creator","group":"Bill of Materials"},{"link_doctype":"BOM Creator","link_fieldname":"previous_revision","group":"Revisions"}] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `title_field`=design_name · `show_title_field_in_link`=1 · `search_fields`=design_name,item_code

Permissions (2 rows):

| Role | cancel | create | delete | email | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| design_name | VARCHAR(140) | Design Name {in_global_search=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_standard_filter=1; allow_on_submit=1} |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| design_file | VARCHAR(500) | STEP file (.step or .stp) or CSV file. A CSV file needs a Level or Item Number column, a Part Number or Part Name column, and a Quantity column. {show_description_on_click=1; depends_on=eval:doc.manufacturing_type !== "Process" && !doc.with_operations} |
| manufacturing_type | VARCHAR(140) NOT NULL | one of: Discrete, Process; Discrete: build the finished good from parts, by hand or from a design file. Process: make it in operations from a formula. Each operation is one machine that makes a semi-finished good from its own raw materials and the output of the operations before it, and the last operation packs the finished good.; default Discrete {allow_on_submit=1; depends_on=eval:!doc.is_phantom; show_description_on_click=1} |
| with_operations | TINYINT(1) NOT NULL DEFAULT 0 | Plan the operations of each BOM and choose the raw materials each operation uses. An operation can make a semi-finished good, or be done by a subcontractor. Process manufacturing always has operations.; default 0 {allow_on_submit=1; depends_on=eval:!doc.is_phantom && doc.manufacturing_type !== "Process"; show_description_on_click=1} |
| skip_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Only the last operation makes an item. The other operations consume their raw materials, and their cost goes into the item of the last operation.; default 0 {allow_on_submit=1; depends_on=with_operations; show_description_on_click=1} |
| qty | DECIMAL(18,6) NOT NULL | The batch size. The BOM of the finished good is made for this quantity.; default 1 {non_negative=1; allow_on_submit=1; show_description_on_click=1} |
| items | Table | Child rows → `bom_creator_item` {allow_on_submit=1} |
| operations | Table | Child rows → `bom_creator_operation` {allow_on_submit=1; depends_on=with_operations} |
| materials | Table | Child rows → `bom_creator_material` {allow_on_submit=1} |
| secondary_items | Table | Child rows → `bom_creator_secondary_item` {allow_on_submit=1} |
| rm_cost_as_per | VARCHAR(140) NOT NULL | one of: Valuation Rate, Last Purchase Rate, Price List; default Valuation Rate {allow_on_submit=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per==="Price List"} |
| price_list_currency | VARCHAR(140) | FK → currency {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per=='Price List'; print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) | Price List Exchange Rate {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per=='Price List'} |
| set_rate_based_on_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.rm_cost_as_per === "Valuation Rate"; allow_on_submit=1} |
| default_warehouse | VARCHAR(140) | FK → warehouse {allow_on_submit=1; depends_on=eval:doc.rm_cost_as_per === "Valuation Rate"} |
| currency | VARCHAR(140) NOT NULL | FK → currency |
| conversion_rate | DECIMAL(18,6) | default 1 {precision=9; allow_on_submit=1} |
| raw_material_cost | DECIMAL(18,6) | Total Cost {no_copy=1; read_only=1; allow_on_submit=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: BOM-CRE-.YYYY.-; default BOM-CRE-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| item_group | VARCHAR(140) | FK → item_group; Item group of the items created from design parts. {allow_on_submit=1; show_description_on_click=1} |
| part_number | VARCHAR(140) | Part number of the top assembly in the design file. {show_description_on_click=1; depends_on=design_file} |
| project | VARCHAR(140) | FK → project |
| is_phantom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.manufacturing_type !== "Process"} |
| revision | INT | default 1 {no_copy=1; read_only=1} |
| previous_revision | VARCHAR(140) | FK → bom_creator {no_copy=1; read_only=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1; allow_on_submit=1} |
| uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; read_only=1; allow_on_submit=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, In Progress, Completed, Failed, Superseded, Cancelled; default Draft {no_copy=1; read_only=1; in_standard_filter=1} |
| remarks | TEXT | Remarks |
| error_log | TEXT | Error Log {no_copy=1; read_only=1; depends_on=error_log} |
| amended_from | VARCHAR(140) | FK → bom_creator {no_copy=1; print_hide=1; read_only=1} |
| raw_material_warehouse | VARCHAR(140) | FK → warehouse; Raw materials of the formula are taken from this warehouse. {allow_on_submit=1; depends_on=eval:doc.manufacturing_type === "Process"; show_description_on_click=1} |
| formula_tolerance | DECIMAL(18,6) | How far, in percent, the quantity used of each raw material can be from the formula when an operation runs.; default 2 {allow_on_submit=1; depends_on=eval:doc.manufacturing_type === "Process"; non_negative=1; show_description_on_click=1} |
| process_loss_percentage | DECIMAL(18,6) | Share of the finished good quantity that is lost in production. It is set on the BOM of the finished good. Set the process loss of an assembly from its row in the design.; default 0 {allow_on_submit=1; depends_on=eval:doc.manufacturing_type !== "Process"; non_negative=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| design_tab | Tab Break | Design |
| column_break_design_name | Column Break |  |
| design_view_section | Section Break |  |
| materials_section | Section Break |  |
| design_view | HTML | Design View |
| secondary_items_tab | Tab Break | Secondary Items |
| costing_tab | Tab Break | Costing |
| column_break_costing | Column Break |  |
| details_tab | Tab Break | Details |
| column_break_details | Column Break |  |
| more_info_section | Section Break | More Information |
| column_break_irab | Column Break |  |
| connections_tab | Tab Break | Connections |
| remarks_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_creator_name (name)
- INDEX ix_bom_creator_item_code (name, item_code)
- INDEX ix_bom_creator_company (name, company)
- INDEX ix_bom_creator_buying_price_list (name, buying_price_list)
- INDEX ix_bom_creator_price_list_currency (name, price_list_currency)
- INDEX ix_bom_creator_default_warehouse (name, default_warehouse)
- INDEX ix_bom_creator_currency (name, currency)
- INDEX ix_bom_creator_item_group (name, item_group)
- INDEX ix_bom_creator_project (name, project)
- INDEX ix_bom_creator_previous_revision (name, previous_revision)
- INDEX ix_bom_creator_uom (name, uom)
- INDEX ix_bom_creator_amended_from (name, amended_from)
- INDEX ix_bom_creator_raw_material_warehouse (name, raw_material_warehouse)

---

7.4 bom_update_log

Description: BOM Update Log — The progress of a BOM replacement or cost update.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: BOM-UPDT-LOG-.#####. Ported controller: validate, onUpdate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_update_log\bom_update_log.py` (+ test file)
- class members (9): clear_old_logs [method (not ported)], validate [ported], on_discard [method (not ported)], validate_boms_are_specified [method (not ported)], validate_same_bom [method (not ported)], validate_bom_items [method (not ported)], validate_not_a_semi_finished_goods_operation_bom [method (not ported)], validate_bom_cost_update_in_progress [method (not ported)], on_submit [pending]
- module functions (5): run_replace_bom_job, process_boms_cost_level_wise, queue_bom_cost_jobs, resume_bom_cost_update_jobs, get_processed_current_boms

Doc meta: `actions`=[] · `autoname`=BOM-UPDT-LOG-.##### · `description`=The progress of a BOM replacement or cost update. · `editable_grid`=1 · `icon`=file-clock · `in_create`=1 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| current_bom | VARCHAR(140) | FK → bom {in_standard_filter=1} |
| new_bom | VARCHAR(140) | FK → bom {in_standard_filter=1} |
| update_type | VARCHAR(140) | one of: Replace BOM, Update Cost |
| status | VARCHAR(140) | one of: Queued, In Progress, Completed, Failed, Cancelled |
| amended_from | VARCHAR(140) | FK → bom_update_log {no_copy=1; print_hide=1; read_only=1} |
| error_log | VARCHAR(140) | FK → error_log |
| processed_boms | TEXT | Processed BOMs |
| bom_batches | Table | Child rows → `bom_update_batch` |
| current_level | INT | Current Level {depends_on=eval:doc.status !== "Completed"} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| progress_section | Section Break | Progress |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_update_log_name (name)
- INDEX ix_bom_update_log_current_bom (name, current_bom)
- INDEX ix_bom_update_log_new_bom (name, new_bom)
- INDEX ix_bom_update_log_amended_from (name, amended_from)
- INDEX ix_bom_update_log_error_log (name, error_log)

---

7.5 bom_update_tool

Description: BOM Update Tool — Replace a BOM everywhere it is used, or update the cost of all BOMs.. Served by the `manufacturing` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_update_tool\bom_update_tool.py` (+ test file)
- whitelisted server methods (2): enqueue_replace_bom, enqueue_update_cost
- module functions (3): auto_update_latest_price_in_all_boms, is_older_log, create_bom_update_log

Doc meta: `actions`=[] · `allow_copy`=1 · `description`=Replace a BOM everywhere it is used, or update the cost of all BOMs. · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/bom-update-tool · `hide_toolbar`=1 · `icon`=refresh-cw · `in_create`=1 · `issingle`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| current_bom | VARCHAR(140) NOT NULL | FK → bom; The BOM which will be replaced |
| new_bom | VARCHAR(140) NOT NULL | FK → bom; The new BOM after replacement |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| replace_bom_section | Section Break | Replace BOM |
| replace | Button | Replace |
| update_cost_section | Section Break | Update Cost |
| update_latest_price_in_all_boms | Button | Update latest price in all BOMs |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_update_tool_name (name)
- INDEX ix_bom_update_tool_current_bom (name, current_bom)
- INDEX ix_bom_update_tool_new_bom (name, new_bom)

---

7.6 downtime_entry

Description: Downtime Entry — Time a workstation stood idle, and why.. Served by the `manufacturing` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\downtime_entry\downtime_entry.py` (+ test file)
- class members (2): validate [ported], validate_overlap [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=Time a workstation stood idle, and why. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/downtime-entry · `editable_grid`=1 · `icon`=clock-alert · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=workstation · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workstation | VARCHAR(140) NOT NULL | FK → workstation {search_index=1} |
| from_time | DATETIME(6) NOT NULL | From Time |
| to_time | DATETIME(6) NOT NULL | To Time |
| operator | VARCHAR(140) NOT NULL | FK → employee |
| downtime | DECIMAL(18,6) | In Mins {read_only=1} |
| stop_reason | VARCHAR(140) NOT NULL | one of: , Excessive machine set up time, Unplanned machine maintenance, On-machine press checks, Machine operator errors, Machine malfunction, Electricity down, Other |
| remarks | TEXT | Remarks |
| naming_series | VARCHAR(140) NOT NULL | one of: DT- |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| downtime_reason_section | Section Break | Downtime Reason |
| column_break_9 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_downtime_entry_name (name)
- INDEX ix_downtime_entry_workstation (name, workstation)
- INDEX ix_downtime_entry_workstation_search (workstation)
- INDEX ix_downtime_entry_operator (name, operator)

---

7.7 job_card

Description: Job Card — The work done for one operation of a work order.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\job_card\job_card.py` (+ test file)
- class members (169): onload [pending], on_discard [method (not ported)], on_trash [pending], has_stock_entry [method (not ported)], before_validate [pending], validate [ported], validate_pending_qty [method (not ported)], set_hour_rate [method (not ported)], set_corrective_hour_rate [method (not ported)], validate_semi_finished_goods [method (not ported)], throw_materials_not_moved [method (not ported)], get_rows_to_move [method (not ported)], get_material_shortages [method (not ported)], on_update [pending], validate_on_hold [method (not ported)], has_qty_left_to_make [method (not ported)], set_manufactured_qty [method (not ported)], produced_item [method (not ported)], is_cost_carried_forward [method (not ported)], get_manufactured_qty [method (not ported)], get_consumed_for_qty [method (not ported)], validate_job_card_qty [method (not ported)], get_allowed_wo_qty [method (not ported)], get_work_order_qty_details [method (not ported)], convert_to_current_operation_qty [method (not ported)], get_total_job_card_qty [method (not ported)], throw_extra_qty_error [method (not ported)], set_sub_operations [method (not ported)], set_secondary_items [method (not ported)], link_secondary_items_to_bom [method (not ported)], get_secondary_items_without_bom_row [method (not ported)], append_secondary_item [method (not ported)], validate_time_logs [method (not ported)], validate_time_log_row [method (not ported)], validate_overlap_in_time_log [method (not ported)], validate_employee_time_overlap [method (not ported)], get_employee_clash_in_card [method (not ported)], get_employee_clash_in_other_cards [method (not ported)], save_time_log_totals [method (not ported)], set_total_completed_qty_from_sub_operations [method (not ported)], get_overlap_for [method (not ported)], get_overlapping_time_logs [method (not ported)], get_production_capacity [method (not ported)], validate_employee_overlap [method (not ported)], has_overlap [method (not ported)], get_alloted_capacity [method (not ported)], get_time_logs [method (not ported)], get_base_overlap_query [method (not ported)], apply_workstation_filters [method (not ported)], apply_employee_filters [method (not ported)], apply_docstatus_filters [method (not ported)], get_open_job_cards [method (not ported)], get_free_workstation [method (not ported)], get_alternative_workstations [method (not ported)], get_workstations_free_at [method (not ported)], schedule_time_logs [method (not ported)], place_row_start [method (not ported)], align_start_to_working_time [method (not ported)], move_start_into_working_slot [method (not ported)], validate_overlap_for_workstation [method (not ported)], schedule_without_working_hours [method (not ported)], adjust_start_date_for_holiday [method (not ported)], consume_working_hour_slot [method (not ported)], add_time_log [method (not ported)], complete_open_time_logs [method (not ported)], add_start_time_logs [method (not ported)], update_sub_operation_status [method (not ported)], get_operation_wise_completed_time [method (not ported)], set_sub_operation_from_details [method (not ported)], update_time_logs [method (not ported)], reset_required_items [method (not ported)], get_required_items [method (not ported)], set_required_items [method (not ported)], get_other_job_cards_qty [method (not ported)], set_required_item [method (not ported)], get_required_qty [method (not ported)], before_save [pending], on_submit [pending], on_cancel [pending], validate_inspection [method (not ported)], handle_unsubmitted_inspection [method (not ported)], handle_rejected_inspection [method (not ported)], validate_transfer_qty [method (not ported)], validate_job_card [method (not ported)], validate_not_on_hold [method (not ported)], validate_time_logs_present [method (not ported)], validate_completed_qty_matches_for_quantity [method (not ported)], set_expected_and_actual_time [method (not ported)], set_time_for_child_table [method (not ported)], set_process_loss [method (not ported)], update_work_order [method (not ported)], get_operation_totals [method (not ported)], update_semi_finished_good_details [method (not ported)], update_corrective_in_work_order [method (not ported)], validate_produced_quantity [method (not ported)], update_work_order_data [method (not ported)], get_operation_time_data [method (not ported)], update_wo_operation_row [method (not ported)], get_submitted_operation_job_cards [method (not ported)], get_current_operation_data [method (not ported)], set_consumed_qty_in_job_card_item [method (not ported)], set_transferred_qty_in_job_card_item [method (not ported)], get_job_card_items_transferred_qty [method (not ported)], validate_over_transfer [method (not ported)], set_transferred_qty [method (not ported)], throw_components_already_returned [method (not ported)], get_transferred_qty_from_stock_entry [method (not ported)], has_short_transferred_material [method (not ported)], get_items_short_of_share [method (not ported)], is_own_material [method (not ported)], get_requested_qty_by_item [method (not ported)], validate_incoming_material_demand [method (not ported)], set_requested_qty [method (not ported)], set_transferred_qty_in_work_order [method (not ported)], get_min_completed_operation_qty [method (not ported)], set_status [method (not ported)], get_qty_to_produce [method (not ported)], get_qty_with_uom [method (not ported)], set_finished_good_status [method (not ported)], set_non_semi_fg_status [method (not ported)], set_wip_warehouse [method (not ported)], set_stock_uom [method (not ported)], set_operation_id [method (not ported)], set_operation_row_id [method (not ported)], pause_job [method (not ported)], resume_job [method (not ported)], validate_sequence_id [method (not ported)], validate_later_operations [method (not ported)], get_previous_operations [method (not ported)], get_manufactured_qty_per_operation [method (not ported)], get_current_operation_completed_qty [method (not ported)], get_max_completable_qty [method (not ported)], get_operation_input_qty [method (not ported)], validate_previous_operation [method (not ported)], validate_input_from_previous_operations [method (not ported)], validate_previous_operation_manufactured_qty [method (not ported)], validate_work_order [method (not ported)], set_employees [method (not ported)], is_work_order_closed [method (not ported)], update_status_in_workstation [method (not ported)], add_time_logs [method (not ported)], add_time_logs_for_employess [method (not ported)], add_new_time_log_for_employee [method (not ported)], update_latest_time_log_qty [method (not ported)], close_time_log_for_employee [method (not ported)], update_workstation_status [method (not ported)], get_workstation_status [method (not ported)], clear_breakdown [method (not ported)], start_timer [method (not ported)], validate_not_already_started [method (not ported)], complete_job_card [method (not ported)], set_for_quantity [method (not ported)], get_sub_operation_processed_qty [method (not ported)], get_pending_qty_after_cycle [method (not ported)], get_cycle_sub_operation [method (not ported)], validate_docstatus [method (not ported)], validate_complete_job_card_qty [method (not ported)], validate_completion_qty_split [method (not ported)], validate_sub_operation_has_open_time_log [method (not ported)], add_completion_time_logs [method (not ported)], get_completion_qty [method (not ported)], has_open_time_log [method (not ported)], auto_submit_job_card [method (not ported)], make_stock_entry_for_semi_fg_item [method (not ported)], get_consumed_process_loss [method (not ported)], qty_left_to_manufacture [method (not ported)], unbooked_process_loss_qty [method (not ported)], build_manufacture_stock_entry [method (not ported)], populate_manufacture_stock_entry [method (not ported)]
- whitelisted server methods (4): make_time_log, get_operation_details, get_operations, get_job_details
- module functions (11): get_actual_qty_map, merge_time_logs_per_job_card, get_workstation_minutes, get_semi_fg_completed_qty, validate_job_card_submitted_for_manufacture, get_sorted_working_hours, time_diff_in_minutes, normalize_calendar_filters, normalize_dict_filters, get_job_cards_for_calendar, get_calendar_event

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=naming_series: · `description`=The work done for one operation of a work order. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/job-card · `editable_grid`=1 · `grid_page_length`=50 · `icon`=clipboard-list · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_preview_popup`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=operation · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| work_order | VARCHAR(140) NOT NULL | FK → work_order {in_standard_filter=1; search_index=1} |
| bom_no | VARCHAR(140) | FK → bom {depends_on=eval:!doc.finished_good; fetch_from=work_order.bom_no; read_only=1} |
| workstation | VARCHAR(140) NOT NULL | FK → workstation |
| operation | VARCHAR(140) NOT NULL | FK → operation {in_preview=1} |
| posting_date | DATE | default Today |
| company | VARCHAR(140) NOT NULL | FK → company |
| for_quantity | DECIMAL(18,6) | Qty to Manufacture {in_preview=1} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| wip_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]; mandatory_depends_on=eval:!doc.finished_good \|\| doc.skip_material_transfer === 0 \|\| (doc.skip_material_transfer && doc.backflush_from_wip_warehouse)} |
| time_logs | Table | Child rows → `job_card_time_log` {allow_bulk_edit=1} |
| total_completed_qty | DECIMAL(18,6) | default 0 {allow_on_submit=1; depends_on=eval:doc.is_subcontracted===0; in_preview=1; non_negative=1; read_only=1} |
| total_time_in_mins | DECIMAL(18,6) | Total Time in Mins {read_only=1} |
| items | Table | Child rows → `job_card_item` |
| operation_id | VARCHAR(140) | Operation ID {read_only=1} |
| transferred_qty | DECIMAL(18,6) | default 0 {depends_on=items; read_only=1} |
| requested_qty | DECIMAL(18,6) | default 0 {depends_on=eval:!doc.is_corrective_job_card; read_only=1} |
| project | VARCHAR(140) | FK → project |
| remarks | TEXT | Remarks |
| status | VARCHAR(140) | one of: Open, Work In Progress, Partially Transferred, Material Transferred, On Hold, Submitted, To Manufacture, Cancelled, Completed; default Open {allow_on_submit=1; no_copy=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → job_card {no_copy=1; print_hide=1; read_only=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: PO-JOB.#####; default PO-JOB.##### {no_copy=1} |
| production_item | VARCHAR(140) | FK → item {depends_on=eval:!doc.finished_good; fetch_from=work_order.production_item; read_only=1} |
| barcode | VARCHAR(140) | Barcode {read_only=1} |
| sequence_id | INT | Sequence Id {print_hide=1; read_only=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal;; no_copy=1} |
| sub_operations | Table | Child rows → `job_card_operation` {allow_bulk_edit=1; read_only=1} |
| hour_rate | DECIMAL(18,6) | Hour Rate {depends_on=is_corrective_job_card} |
| is_corrective_job_card | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| for_job_card | VARCHAR(140) | FK → job_card {read_only=1} |
| for_operation | VARCHAR(140) | FK → operation {fetch_from=for_job_card.operation; fetch_if_empty=1} |
| employee | Table MultiSelect | Child rows → `job_card_time_log` {allow_on_submit=1; read_only=1} |
| serial_no | TEXT | Serial No {read_only=1} |
| batch_no | VARCHAR(140) | FK → batch {read_only=1} |
| quality_inspection_template | VARCHAR(140) | FK → quality_inspection_template {fetch_from=operation.quality_inspection_template} |
| workstation_type | VARCHAR(140) | FK → workstation_type |
| expected_start_date | DATETIME(6) | Expected Start Date {read_only_depends_on=eval:doc.scheduled_time_logs && doc.scheduled_time_logs.length} |
| expected_end_date | DATETIME(6) | Expected End Date {read_only_depends_on=eval:doc.scheduled_time_logs && doc.scheduled_time_logs.length} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {no_copy=1; print_hide=1; read_only=1} |
| process_loss_qty | DECIMAL(18,6) | Process Loss qty {depends_on=process_loss_qty; read_only=1} |
| time_required | DECIMAL(18,6) | Expected Time Required (In Mins) |
| scheduled_time_logs | Table | Child rows → `job_card_scheduled_time` {read_only=1} |
| actual_start_date | DATETIME(6) | Actual Start Date {read_only=1} |
| actual_end_date | DATETIME(6) | Actual End Date {read_only=1} |
| finished_good | VARCHAR(140) | FK → item {in_preview=1; read_only=1} |
| target_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.track_semi_finished_goods; link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]; mandatory_depends_on=eval:doc.track_semi_finished_goods} |
| operation_row_id | INT | Operation Row ID |
| source_warehouse | VARCHAR(140) | FK → warehouse {link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]} |
| semi_fg_bom | VARCHAR(140) | FK → bom {read_only=1} |
| batch_split | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| weight_per_piece | DECIMAL(18,6) | Weight Per Piece {depends_on=eval:doc.batch_split; read_only=1} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.is_corrective_job_card; read_only=1} |
| manufactured_qty | DECIMAL(18,6) | Manufactured Qty {depends_on=finished_good; read_only=1} |
| skip_material_transfer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.finished_good} |
| backflush_from_wip_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.finished_good && doc.skip_material_transfer === 1} |
| is_paused | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| track_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Each operation produces its own output item and puts it in stock, for example Cut Sheet, then Painted Sheet, then the final Box.; default 0 {depends_on=eval:!doc.is_corrective_job_card; fetch_from=work_order.track_semi_finished_goods; read_only=1} |
| skip_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Only the last step makes an item. The other steps consume their raw materials, and their cost goes into the item of the last step.; default 0 {fetch_from=work_order.skip_semi_finished_goods; read_only=1} |
| secondary_items | Table | Child rows → `job_card_secondary_item` {no_copy=1; print_hide=1} |
| pending_qty | DECIMAL(18,6) | Pending qty {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (35) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_13 | Section Break | Actual Time |
| column_break_15 | Column Break |  |
| section_break_8 | Section Break |  |
| more_information | Tab Break | More Info |
| column_break_20 | Column Break |  |
| production_section | Section Break | Warehouse |
| column_break_12 | Column Break |  |
| item_name | Read Only | Item Name |
| section_break_21 | Tab Break | Sub Operations |
| corrective_operation_section | Tab Break | Corrective Operation |
| column_break_33 | Column Break |  |
| connections_tab | Tab Break | Connections |
| scheduled_time_section | Section Break | Scheduled Time |
| column_break_jkir | Column Break |  |
| quality_inspection_section | Section Break | Quality Inspection |
| column_break_fcmp | Column Break |  |
| semi_finished_good__finished_good_section | Section Break | Semi Finished Good / Finished Good |
| column_break_mcnb | Column Break |  |
| section_break_rzeo | Section Break |  |
| section_break_jbas | Section Break |  |
| scheduled_time_tab | Tab Break | Time logs |
| section_break_jcmx | Section Break | Serial / Batch |
| column_break_swqr | Column Break |  |
| section_break_dfoc | Section Break | Status and Reference |
| column_break_xhzg | Column Break |  |
| secondary_items_section | Tab Break | Secondary Items |
| section_break_folk | Section Break | Progress |
| section_break_wpjf | Section Break |  |
| job_card_dashboard | HTML |  |
| section_break_oisd | Section Break |  |
| column_break_uqjq | Column Break |  |
| section_break_smqo | Section Break |  |
| section_break_fsba | Section Break |  |
| raw_material_tab | Tab Break | Raw Materials |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_job_card_name (name)
- INDEX ix_job_card_work_order (name, work_order)
- INDEX ix_job_card_work_order_search (work_order)
- INDEX ix_job_card_bom_no (name, bom_no)
- INDEX ix_job_card_workstation (name, workstation)
- INDEX ix_job_card_operation (name, operation)
- INDEX ix_job_card_company (name, company)
- INDEX ix_job_card_stock_uom (name, stock_uom)
- INDEX ix_job_card_wip_warehouse (name, wip_warehouse)
- INDEX ix_job_card_project (name, project)
- INDEX ix_job_card_amended_from (name, amended_from)
- INDEX ix_job_card_production_item (name, production_item)
- INDEX ix_job_card_quality_inspection (name, quality_inspection)
- INDEX ix_job_card_for_job_card (name, for_job_card)
- INDEX ix_job_card_for_operation (name, for_operation)
- INDEX ix_job_card_batch_no (name, batch_no)
- INDEX ix_job_card_quality_inspection_template (name, quality_inspection_template)
- INDEX ix_job_card_workstation_type (name, workstation_type)
- INDEX ix_job_card_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_job_card_finished_good (name, finished_good)
- INDEX ix_job_card_target_warehouse (name, target_warehouse)
- INDEX ix_job_card_source_warehouse (name, source_warehouse)
- INDEX ix_job_card_semi_fg_bom (name, semi_fg_bom)

---

7.8 manufacturing_settings

Description: Manufacturing Settings — Manufacturing module document. Served by the `manufacturing` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\manufacturing_settings\manufacturing_settings.py` (+ test file)
- class members (6): validate [ported], on_update [pending], validate_operations_and_job_cards [method (not ported)], clear_boot_cache [method (not ported)], before_save [pending], reset_values [method (not ported)]
- whitelisted server methods (1): is_material_consumption_enabled
- module functions (2): get_mins_between_operations, get_capacity_planning_days

Doc meta: `actions`=[] · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/manufacturing-settings · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| allow_overtime | TINYINT(1) NOT NULL DEFAULT 0 | Plan time logs outside Workstation working hours; default 0 {depends_on=eval:!doc.disable_capacity_planning} |
| allow_production_on_holidays | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.disable_capacity_planning} |
| capacity_planning_for_days | INT | Plan operations X days in advance; default 30 {depends_on=eval:!doc.disable_capacity_planning} |
| mins_between_operations | INT | Default: 10 mins; default 10 {depends_on=eval:!doc.disable_capacity_planning} |
| overproduction_percentage_for_sales_order | DECIMAL(18,6) | Overproduction Percentage For Sales Order |
| overproduction_percentage_for_work_order | DECIMAL(18,6) | Overproduction Percentage For Work Order |
| complete_work_order_based_on | VARCHAR(140) | one of: Manufactured Qty + Process Loss Qty, Manufactured Qty; default Manufactured Qty + Process Loss Qty {documentation_url=https://docs.frappe.io/erpnext/manufacturing-settings#3-complete-work-order-based-on} |
| backflush_raw_materials_based_on | VARCHAR(140) | one of: BOM, Material Transferred for Manufacture; default BOM |
| material_consumption | TINYINT(1) NOT NULL DEFAULT 0 | Allow material consumptions without immediately manufacturing finished goods against a Work Order; default 0 |
| update_bom_costs_automatically | TINYINT(1) NOT NULL DEFAULT 0 | Update BOM cost automatically via scheduler, based on the latest Valuation Rate/Price List Rate/Last Purchase Rate of raw materials; default 0 |
| disable_capacity_planning | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| make_serial_no_batch_from_work_order | TINYINT(1) NOT NULL DEFAULT 0 | System will automatically create the serial numbers / batch for the Finished Good on submission of work order; default 0 |
| add_corrective_operation_cost_in_finished_good_valuation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| job_card_excess_transfer | TINYINT(1) NOT NULL DEFAULT 0 | Allow transferring raw materials even after the Required Quantity is fulfilled; default 0 |
| get_rm_cost_from_consumption_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.material_consumption} |
| validate_components_quantities_per_bom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.backflush_raw_materials_based_on == "BOM"} |
| enforce_time_logs | TINYINT(1) NOT NULL DEFAULT 0 | Enabling this checkbox will force each Job Card Time Log to have From Time and To Time; default 0 |
| transfer_extra_materials_percentage | DECIMAL(18,6) | The user will be able to transfer additional materials from the store to the Work in Progress (WIP) warehouse. |
| allow_editing_of_items_and_quantities_in_work_order | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will allow users to edit the raw materials and their quantities in the Work Order. The system will not reset the quantities as per the BOM, if the user has changed them.; default 0 |
| allow_alternative_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the produced item of a Work Order can be converted into one of its alternative items (defined via Item Alternative) using the 'Change Finished Item' action. The conversion creates a Repack entry linked to the Work Order.; default 0 |
| set_op_cost_and_secondary_items_from_sub_assemblies | TINYINT(1) NOT NULL DEFAULT 0 | To include sub-assembly costs and secondary items in Finished Goods on a work order without using a job card, when the 'Use Multi-Level BOM' option is enabled.; default 0 |
| enable_operations_and_job_cards | TINYINT(1) NOT NULL DEFAULT 0 | Allows operations in a BOM. Work Orders make Job Cards for these operations.; default 0 {show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (16) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| capacity_planning | Section Break | Capacity Planning |
| column_break_3 | Column Break |  |
| over_production_for_sales_and_work_order_section | Section Break | Overproduction for Sales and Work Order |
| raw_materials_consumption_section | Section Break | Raw Materials Consumption |
| column_break_16 | Column Break |  |
| other_settings_section | Section Break | Other Settings |
| column_break_5 | Column Break |  |
| column_break_23 | Column Break |  |
| job_card_section | Tab Break | Job Card and Capacity Planning |
| column_break_24 | Column Break |  |
| bom_and_work_order_tab | Tab Break | BOM and Production |
| bom_section | Section Break | BOM |
| column_break_lhyt | Column Break |  |
| section_break_xhtl | Section Break | Extra Material Transfer |
| column_break_kemp | Column Break |  |
| job_card_settings_section | Section Break | Job Card |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_manufacturing_settings_name (name)

---

7.9 master_production_schedule

Description: Master Production Schedule — How much of each item to make, and when.. Served by the `manufacturing` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\master_production_schedule\master_production_schedule.py` (+ test file)
- class members (29): get_actual_demand [method (not ported)], validate [ported], validate_items [method (not ported)], validate_sales_forecast_not_used [method (not ported)], validate_company [method (not ported)], set_to_date [method (not ported)], get_sales_forecast_data [method (not ported)], update_item_details [method (not ported)], get_item_details [method (not ported)], load_lead_times [method (not ported)], get_bom_materials [method (not ported)], get_cumulative_lead_time [method (not ported)], get_demand_data [method (not ported)], get_material_requests_data [method (not ported)], filter_selected_items [method (not ported)], get_sales_orders_data [method (not ported)], get_items_from_sales_orders [method (not ported)], get_sales_order_schedules [method (not ported)], is_in_date_range [method (not ported)], get_item_wise_mps_data [method (not ported)], add_mps_data [method (not ported)], get_distinct_items [method (not ported)], fetch_materials_requests [method (not ported)], get_material_requests [method (not ported)], fetch_sales_orders [method (not ported)], get_sales_orders [method (not ported)], get_items_for_mps [method (not ported)], on_update [pending], after_delete [method (not ported)]
- whitelisted server methods (1): get_mps_details
- module functions (2): get_own_lead_time, deduct_delivered_qty

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=naming_series: · `description`=How much of each item to make, and when. · `grid_page_length`=50 · `icon`=calendar-range · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (5 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| items | Table | Child rows → `master_production_schedule_item` |
| posting_date | DATE NOT NULL | default Today |
| naming_series | VARCHAR(140) NOT NULL | one of: MPS.YY.-.######; default MPS.YY.-.###### |
| parent_warehouse | VARCHAR(140) | FK → warehouse; For projected and forecast quantities, the system will consider all child warehouses under the selected parent warehouse. |
| from_date | DATE NOT NULL | From Date |
| to_date | DATE | To Date |
| sales_orders | Table | Child rows → `production_plan_sales_order` |
| material_requests | Table | Child rows → `production_plan_material_request` |
| amended_from | VARCHAR(140) | FK → master_production_schedule {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| sales_forecast | VARCHAR(140) | FK → sales_forecast |
| select_items | Table MultiSelect | Child rows → `master_production_schedule_item` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (15) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_xdcy | Column Break |  |
| section_break_rrrx | Section Break |  |
| column_break_klws | Column Break |  |
| column_break_mtqw | Column Break |  |
| section_break_cmgo | Section Break | Actual Demand |
| sales_orders_and_material_requests_tab | Tab Break | Demand |
| mps_tab | Tab Break | Planning |
| open_orders_section | Section Break | Open Orders |
| section_break_xtby | Section Break |  |
| column_break_vvys | Column Break |  |
| get_sales_orders | Button | Get Sales Orders |
| get_material_requests | Button | Get Material Requests |
| column_break_yhkr | Column Break |  |
| get_actual_demand | Button | Get Actual Demand |
| forecast_demand_section | Section Break | Forecast Demand |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_master_production_schedule_name (name)
- INDEX ix_master_production_schedule_company (name, company)
- INDEX ix_master_production_schedule_parent_warehouse (name, parent_warehouse)
- INDEX ix_master_production_schedule_amended_from (name, amended_from)
- INDEX ix_master_production_schedule_amended_from_search (amended_from)
- INDEX ix_master_production_schedule_sales_forecast (name, sales_forecast)

---

7.10 operation

Description: Operation — A step in making an item, like cutting or assembly.. Served by the `manufacturing` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\operation\operation.py` (+ test file)
- class members (3): validate [ported], duplicate_sub_operation [method (not ported)], set_total_time [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `description`=A step in making an item, like cutting or assembly. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/operation · `icon`=cog · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `row_format`=Dynamic · `show_preview_popup`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | export | import | read | share | write | report |
|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workstation | VARCHAR(140) | FK → workstation {in_import_template=1; in_standard_filter=1} |
| description | TEXT | Description {in_import_template=1; in_preview=1} |
| work_instruction | TEXT | Supports rich text and embedded images for step-by-step guidance. |
| sub_operations | Table | Child rows → `sub_operation` |
| total_operation_time | DECIMAL(18,6) | Time in mins. {read_only=1} |
| batch_size | INT | default 1 {depends_on=create_job_card_based_on_batch_size; mandatory_depends_on=create_job_card_based_on_batch_size; non_negative=1} |
| create_job_card_based_on_batch_size | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_corrective_operation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| quality_inspection_template | VARCHAR(140) | FK → quality_inspection_template |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_4 | Section Break | Operation Description |
| sub_operations_section | Section Break | Sub Operations |
| data_2 | Column Break |  |
| job_card_section | Section Break | Job Card |
| column_break_6 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_operation_name (name)
- INDEX ix_operation_workstation (name, workstation)
- INDEX ix_operation_quality_inspection_template (name, quality_inspection_template)

---

7.11 plant_floor

Description: Plant Floor — A view of your workstations and what each is doing.. Served by the `manufacturing` microservice. Naming: field:floor_name. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\plant_floor\plant_floor.py` (+ test file)
- class members (4): validate [pending], validate_warehouse [method (not ported)], make_stock_entry [method (not ported)], get_item_details [method (not ported)]
- whitelisted server methods (1): get_stock_summary
- module functions (1): get_stock_details

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:floor_name · `default_view`=List · `description`=A view of your workstations and what each is doing. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/plant-floor · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=layout-grid · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| floor_name | VARCHAR(140) | unique |
| warehouse | VARCHAR(140) | FK → warehouse {set_only_once=1} |
| company | VARCHAR(140) | FK → company {set_only_once=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| workstations_tab | Tab Break | Workstations |
| plant_dashboard | HTML | Plant Dashboard |
| details_tab | Tab Break | Floor |
| column_break_mvbx | Column Break |  |
| stock_summary_tab | Tab Break | Stock Summary |
| stock_summary | HTML | Stock Summary |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_plant_floor_name (name)
- UNIQUE INDEX uq_plant_floor_floor_name (floor_name)
- INDEX ix_plant_floor_warehouse (name, warehouse)
- INDEX ix_plant_floor_company (name, company)

---

7.12 production_plan

Description: Production Plan — Plans the work orders and materials needed for your demand.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan\production_plan.py` (+ test file)
- class members (69): onload [pending], on_discard [method (not ported)], validate [ported], on_update [pending], clear_stale_schedule [method (not ported)], validate_warehouse_belongs_to_company [method (not ported)], validate_raw_material_group_warehouse [method (not ported)], enable_auto_reserve_stock [method (not ported)], validate_material_request_type [method (not ported)], validate_sales_orders [method (not ported)], set_pending_qty_in_row_without_reference [method (not ported)], set_process_loss_percentage [method (not ported)], calculate_total_planned_qty [method (not ported)], validate_data [method (not ported)], validate_boms [method (not ported)], _rename_temporary_references [method (not ported)], calculate_total_produced_qty [method (not ported)], update_produced_pending_qty [method (not ported)], update_status_and_bin_qty [method (not ported)], before_submit [method (not ported)], validate_closed_sales_order_items [method (not ported)], get_allocated_references [method (not ported)], validate_sales_order_planned_qty [method (not ported)], validate_bundle_component_planned_qty [method (not ported)], get_so_items_to_validate [method (not ported)], get_so_item_planned_qty [method (not ported)], get_consolidated_planned_qty [method (not ported)], on_submit [pending], on_cancel [pending], on_trash [pending], delete_production_plan_schedule [method (not ported)], delete_sub_assembly_and_material_rows [method (not ported)], update_stock_reservation [method (not ported)], add_reference_to_raw_materials [method (not ported)], update_sales_order [method (not ported)], get_so_wise_planned_qty [method (not ported)], update_bin_qty [method (not ported)], delete_draft_work_order [method (not ported)], set_status [method (not ported)], update_ordered_status [method (not ported)], update_requested_status [method (not ported)], get_production_items [method (not ported)], make_work_order [method (not ported)], validate_plan_is_open [method (not ported)], make_work_order_for_finished_goods [method (not ported)], make_work_order_for_subassembly_items [method (not ported)], prepare_data_for_sub_assembly_items [method (not ported)], make_subcontracted_purchase_order [method (not ported)], show_list_created_message [method (not ported)], create_work_order [method (not ported)], get_open_sales_orders [method (not ported)], add_so_in_table [method (not ported)], get_pending_material_requests [method (not ported)], add_mr_in_table [method (not ported)], combine_so_items [method (not ported)], get_items [method (not ported)], get_so_mr_list [method (not ported)], get_bom_item_condition [method (not ported)], get_so_items [method (not ported)], get_mr_items [method (not ported)], add_items [method (not ported)], add_pp_ref [method (not ported)], validate_mr_subcontracted [method (not ported)], make_material_request [method (not ported)], get_sub_assembly_items [method (not ported)], set_sub_assembly_items_based_on_level [method (not ported)], set_default_supplier_for_subcontracting_order [method (not ported)], combine_subassembly_items [method (not ported)], all_items_completed [method (not ported)]
- module functions (6): get_schedule_signature, throw_sales_order_qty_exceeded, get_planned_qty_of_references, allocate_reference_qty, get_plans_with_references, get_planned_qty_by_order_row

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Plans the work orders and materials needed for your demand. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/production-plan · `grid_page_length`=50 · `icon`=calendar-check · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (1 rows):

| Role | amend | cancel | create | delete | email | print | read | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MFG-PP-.YYYY.- |
| company | VARCHAR(140) NOT NULL | FK → company |
| get_items_from | VARCHAR(140) | one of: , Sales Order, Material Request |
| posting_date | DATE NOT NULL | default Today |
| item_code | VARCHAR(140) | FK → item |
| customer | VARCHAR(140) | FK → customer {depends_on=eval: doc.get_items_from == "Sales Order"} |
| warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: doc.get_items_from == "Material Request"} |
| project | VARCHAR(140) | FK → project {depends_on=eval: doc.get_items_from == "Sales Order"} |
| from_date | DATE | From Date |
| to_date | DATE | To Date |
| sales_orders | Table | Child rows → `production_plan_sales_order` {no_copy=1} |
| material_requests | Table | Child rows → `production_plan_material_request` {no_copy=1} |
| po_items | Table | Child rows → `production_plan_item` {no_copy=1} |
| include_non_stock_items | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| include_subcontracted_items | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| ignore_existing_ordered_qty | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, formula for <b>Required Qty</b>: <br> Required Qty (BOM) - <a href="https://docs.frappe.io/erpnext/user/manual/en/projected-quantity" rel="noopener noreferrer">Projected Qty</a>. <br> This helps avoid over-ordering.; default 1 |
| mr_items | Table | Child rows → `material_request_plan_item` {no_copy=1} |
| total_planned_qty | DECIMAL(18,6) | default 0 {no_copy=1; print_hide=1; read_only=1} |
| total_produced_qty | DECIMAL(18,6) | default 0 {no_copy=1; print_hide=1; read_only=1} |
| status | VARCHAR(140) | one of: , Draft, Submitted, Not Started, In Process, Completed, Closed, Cancelled, Material Requested; default Draft {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| amended_from | VARCHAR(140) | FK → production_plan {no_copy=1; print_hide=1; read_only=1} |
| for_warehouse | VARCHAR(140) | FK → warehouse |
| raw_material_group_warehouse | VARCHAR(140) | FK → warehouse; Optional group warehouse. Raw material availability is checked across its child warehouses; material is still received into For Warehouse. |
| warehouses | Table MultiSelect | Child rows → `production_plan_material_request_warehouse` {read_only=1} |
| sales_order_status | VARCHAR(140) | one of: , To Deliver and Bill, To Bill, To Deliver {depends_on=eval: doc.get_items_from == "Sales Order"} |
| include_safety_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| combine_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.get_items_from == 'Sales Order'} |
| prod_plan_references | Table | Child rows → `production_plan_item_reference` |
| sub_assembly_items | Table | Child rows → `production_plan_sub_assembly_item` {no_copy=1} |
| from_delivery_date | DATE | From Delivery Date {depends_on=eval:doc.get_items_from == 'Sales Order'} |
| to_delivery_date | DATE | To Delivery Date {depends_on=eval:doc.get_items_from == 'Sales Order'} |
| combine_sub_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| skip_available_sub_assembly_item | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, formula for <b>Qty to Order</b>: <br> Required Qty (BOM) - <a href="https://docs.frappe.io/erpnext/user/manual/en/projected-quantity" rel="noopener noreferrer">Projected Qty</a>. <br> This helps avoid over-ordering.; default 1 |
| sub_assembly_warehouse | VARCHAR(140) | FK → warehouse; When a parent warehouse is chosen, the system conducts Project Qty checks against the associated child warehouses |
| consider_minimum_order_qty | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| consider_process_loss | TINYINT(1) NOT NULL DEFAULT 0 | Work Orders are made larger to cover their BOM's % Process Loss; default 0 |
| no_of_shifts | INT | Used by scheduling when an item has no BOM operations: scales the Item Lead Time daily capacity to this many shifts. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (27) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break1 | Column Break |  |
| filters | Section Break | Filters |
| column_break2 | Column Break |  |
| sales_orders_detail | Section Break | Sales Orders |
| get_sales_orders | Button | Get Sales Orders |
| material_request_detail | Section Break | Material Request Detail |
| get_material_request | Button | Get Material Request |
| select_items_to_manufacture_section | Section Break | Select Items to Manufacture |
| get_items | Button | Get Finished Goods |
| material_request_planning | Section Break | For Raw Materials |
| column_break_25 | Column Break |  |
| download_materials_required | Button | Download Required Materials |
| get_items_for_mr | Button | Get Items for Purchase Only |
| section_break_27 | Section Break |  |
| other_details | Section Break | Other Details |
| column_break_32 | Column Break |  |
| section_break_25 | Section Break |  |
| section_break_24 | Section Break | Sub Assembly Items |
| get_sub_assembly_items | Button | Get Sub Assembly Items |
| transfer_materials | Button | Get Items for Purchase / Transfer |
| download_materials_request_plan_section_section | Section Break | Preview Required Materials |
| section_break_g4ip | Section Break |  |
| column_break_igxl | Column Break |  |
| demand_tab | Tab Break | Demand |
| finished_items_tab | Tab Break | Finished Items |
| sub_assemblies_tab | Tab Break | Sub Assemblies |
| raw_material_tab | Tab Break | Raw Material |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_name (name)
- INDEX ix_production_plan_company (name, company)
- INDEX ix_production_plan_item_code (name, item_code)
- INDEX ix_production_plan_customer (name, customer)
- INDEX ix_production_plan_warehouse (name, warehouse)
- INDEX ix_production_plan_project (name, project)
- INDEX ix_production_plan_status_search (status)
- INDEX ix_production_plan_amended_from (name, amended_from)
- INDEX ix_production_plan_for_warehouse (name, for_warehouse)
- INDEX ix_production_plan_raw_material_group_warehouse (name, raw_material_group_warehouse)
- INDEX ix_production_plan_sub_assembly_warehouse (name, sub_assembly_warehouse)

---

7.13 production_plan_schedule

Description: Production Plan Schedule — Manufacturing module document. Served by the `manufacturing` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_schedule\production_plan_schedule.py`
- class members (3): before_insert [pending], validate [ported], validate_workstation_overlap [method (not ported)]
- module functions (5): get_overlapping_bookings, get_schedule_bookings, get_job_card_bookings, get_capacity_conflict, on_doctype_update

Doc meta: `actions`=[] · `autoname`=hash · `documentation`=https://docs.frappe.io/erpnext/production-plan-schedule · `icon`=calendar · `links`=[] · `sort_field`=from_time · `sort_order`=ASC · `states`=[] · `title_field`=subject

Permissions (2 rows):

| Role | delete | email | export | print | read | report | share |
|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| subject | VARCHAR(140) | Subject {read_only=1} |
| production_plan | VARCHAR(140) NOT NULL | FK → production_plan {in_standard_filter=1; read_only=1} |
| company | VARCHAR(140) | FK → company {fetch_from=production_plan.company; read_only=1} |
| row_type | VARCHAR(140) | one of: Finished Good, Sub Assembly, Raw Material {read_only=1} |
| plan_row | VARCHAR(140) | Plan Row {read_only=1} |
| task_key | VARCHAR(140) | Task Key {read_only=1} |
| item_code | VARCHAR(140) | FK → item {in_standard_filter=1; read_only=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| operation | VARCHAR(140) | FK → operation {read_only=1} |
| workstation | VARCHAR(140) | FK → workstation {in_standard_filter=1; read_only=1} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.row_type == 'Raw Material' \|\| doc.supplier; read_only=1} |
| from_time | DATETIME(6) NOT NULL | From Time {read_only=1} |
| to_time | DATETIME(6) NOT NULL | To Time {read_only=1} |
| duration_mins | DECIMAL(18,6) | Duration (Mins) {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_main | Column Break |  |
| item_section | Section Break | Item & Operation |
| column_break_item | Column Break |  |
| schedule_section | Section Break | Schedule |
| column_break_time | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_schedule_name (name)
- INDEX ix_production_plan_schedule_production_plan (name, production_plan)
- INDEX ix_production_plan_schedule_company (name, company)
- INDEX ix_production_plan_schedule_item_code (name, item_code)
- INDEX ix_production_plan_schedule_operation (name, operation)
- INDEX ix_production_plan_schedule_workstation (name, workstation)
- INDEX ix_production_plan_schedule_supplier (name, supplier)

---

7.14 routing

Description: Routing — The order of operations to make an item.. Served by the `manufacturing` microservice. Naming: field:routing_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\routing\routing.py` (+ test file)
- class members (6): validate [ported], on_update [pending], calculate_operating_cost [method (not ported)], set_workstation_hour_rates [method (not ported)], get_rows_without_workstation_rate [method (not ported)], set_routing_id [method (not ported)]
- module functions (1): get_operations

Doc meta: `actions`=[] · `autoname`=field:routing_name · `description`=The order of operations to make an item. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/routing · `editable_grid`=1 · `icon`=route · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| routing_name | VARCHAR(140) | unique |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.__islocal} |
| operations | Table | Child rows → `bom_operation` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_routing_name (name)
- UNIQUE INDEX uq_routing_routing_name (routing_name)

---

7.15 sales_forecast

Description: Sales Forecast — How much you expect to sell, to plan production.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\sales_forecast\sales_forecast.py` (+ test file)
- class members (10): validate [ported], validate_parent_warehouse [method (not ported)], validate_periods_and_dates [method (not ported)], validate_stock_items [method (not ported)], validate_demand_qty [method (not ported)], on_discard [method (not ported)], on_cancel [pending], generate_manual_demand [method (not ported)], generate_demand [method (not ported)], postprocess [method (not ported)]
- whitelisted server methods (1): create_mps
- module functions (2): get_forecast_period, update_sales_forecast_status

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=naming_series: · `description`=How much you expect to sell, to plan production. · `grid_page_length`=50 · `icon`=trending-up · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (6 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: SF.YY.-.######; default SF.YY.-.###### |
| company | VARCHAR(140) NOT NULL | FK → company |
| posting_date | DATE | default Today |
| selected_items | Table MultiSelect | Child rows → `sales_forecast_item` |
| parent_warehouse | VARCHAR(140) NOT NULL | FK → warehouse; For projected and forecast quantities, the system will consider all child warehouses under the selected parent warehouse. |
| items | Table | Child rows → `sales_forecast_item` |
| from_date | DATE NOT NULL | default Today |
| amended_from | VARCHAR(140) | FK → sales_forecast {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| demand_number | INT NOT NULL | default 6 |
| status | VARCHAR(140) | one of: Planned, MPS Generated, Cancelled {read_only=1} |
| frequency | VARCHAR(140) NOT NULL | one of: Weekly, Monthly; default Monthly |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_xdcy | Column Break |  |
| section_break_rrrx | Section Break | Item and Warehouse |
| column_break_klws | Column Break |  |
| column_break_mtqw | Column Break |  |
| section_break_cmgo | Section Break |  |
| generate_demand | Button | Generate Demand |
| connections_tab | Tab Break | Connections |
| section_break_kuzf | Section Break |  |
| column_break_laqr | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_forecast_name (name)
- INDEX ix_sales_forecast_company (name, company)
- INDEX ix_sales_forecast_parent_warehouse (name, parent_warehouse)
- INDEX ix_sales_forecast_amended_from (name, amended_from)
- INDEX ix_sales_forecast_amended_from_search (amended_from)

---

7.16 work_order

Description: Work Order — An order to make a quantity of an item.. Served by the `manufacturing` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\work_order\work_order.py` (+ test file)
- class members (91): is_process_manufacturing [method (not ported)], onload [pending], has_alternative_finished_goods [method (not ported)], target_qty [method (not ported)], uses_wip_warehouse [method (not ported)], get_required_qty_for_target [method (not ported)], secondary_items [method (not ported)], non_stock_items [method (not ported)], show_create_job_card_button [method (not ported)], on_discard [method (not ported)], validate [ported], validate_dates [method (not ported)], before_save [pending], set_skip_transfer_for_operations [method (not ported)], validate_operations_sequence [method (not ported)], validate_subcontracting_inward_order [method (not ported)], set_warehouses [method (not ported)], reset_use_multi_level_bom [method (not ported)], validate_workstation_type [method (not ported)], validate_sales_order [method (not ported)], set_default_warehouse [method (not ported)], set_default_source_warehouse [method (not ported)], has_bom_changed_without_source_warehouse [method (not ported)], get_default_fg_warehouse [method (not ported)], get_bom_warehouse [method (not ported)], get_production_item_warehouse [method (not ported)], check_wip_warehouse_skip [method (not ported)], validate_warehouse_belongs_to_company [method (not ported)], validate_additional_transferred_qty [method (not ported)], validate_warehouse [method (not ported)], before_submit [method (not ported)], on_submit [pending], on_cancel [pending], on_close_or_cancel [method (not ported)], discard_draft_job_cards [method (not ported)], set_qty_change [method (not ported)], update_subcontracting_inward_order_received_items [method (not ported)], create_serial_no_batch_no [method (not ported)], reuse_batches_of_amended_order [method (not ported)], reuse_serial_nos_of_amended_order [method (not ported)], get_batch_capacity [method (not ported)], create_batch_for_finished_good [method (not ported)], make_serial_nos [method (not ported)], throw_missing_item_setting [method (not ported)], validate_cancel [method (not ported)], validate_production_item [method (not ported)], validate_qty [method (not ported)], validate_transfer_against [method (not ported)], validate_operations [method (not ported)], set_complete_work_order_based_on [method (not ported)], make_bom [method (not ported)], get_consumed_items_for_bom [method (not ported)], get_bom_operation_rows [method (not ported)], get_source_bom_operation [method (not ported)], get_source_bom_operations [method (not ported)], get_bom_operation_row [method (not ported)], calculate_operating_cost [method (not ported)], set_work_order_operations [method (not ported)], set_operation_warehouses [method (not ported)], update_operation_status [method (not ported)], set_actual_dates [method (not ported)], create_job_card_from_wo [method (not ported)], update_required_items [method (not ported)], update_reserved_qty_for_production [method (not ported)], get_items_and_operations_from_bom [method (not ported)], set_available_qty [method (not ported)], set_required_items [method (not ported)], set_details_for_edited_items [method (not ported)], set_required_item_amounts [method (not ported)], update_transferred_qty_for_required_items [method (not ported)], refresh_material_transferred_for_manufacturing [method (not ported)], update_returned_qty [method (not ported)], update_consumed_qty_for_required_items [method (not ported)], remove_additional_items [method (not ported)], add_additional_items [method (not ported)], validate_work_order_against_so [method (not ported)], update_status [method (not ported)], refresh_status [method (not ported)], get_status [method (not ported)], update_work_order_qty [method (not ported)], update_disassembled_qty [method (not ported)], get_transferred_or_manufactured_qty [method (not ported)], set_process_loss_qty [method (not ported)], update_production_plan_status [method (not ported)], update_planned_qty [method (not ported)], set_produced_qty_for_sub_assembly_item [method (not ported)], update_ordered_qty [method (not ported)], update_work_order_qty_in_sales_orders [method (not ported)], update_work_order_qty_in_so [method (not ported)], update_work_order_qty_in_combined_so [method (not ported)], update_completed_qty_in_material_request [method (not ported)]
- whitelisted server methods (5): set_work_order_ops, get_disassembly_available_qty, get_default_warehouse, stop_unstop, close_work_order
- module functions (5): get_work_order_allocated_qty, get_bom_operations, validate_status_change, query_sales_order, get_process_manufacturing_boms

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=An order to make a quantity of an item. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/work-order · `grid_page_length`=50 · `icon`=factory · `image_field`=image · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `nsm_parent_field`=parent_work_order · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=production_item · `track_changes`=1 · `track_seen`=1

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User |  |  |  |  |  |  |  |  | 1 | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MFG-WO-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Submitted, Not Started, In Process, Stock Reserved, Stock Partially Reserved, Completed, Stopped, Closed, Cancelled; default Draft {depends_on=eval:!doc.__islocal; no_copy=1; oldfieldname=status; oldfieldtype=Select; read_only=1; search_index=1} |
| production_item | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; in_standard_filter=1; oldfieldname=production_item; oldfieldtype=Link} |
| item_name | VARCHAR(140) | Item Name {depends_on=eval:doc.production_item; fetch_from=production_item.item_name; fetch_if_empty=1; in_global_search=1; read_only=1} |
| image | VARCHAR(500) | Image {fetch_from=production_item.image; print_hide=1; read_only=1} |
| bom_no | VARCHAR(140) NOT NULL | FK → bom {oldfieldname=bom_no; oldfieldtype=Link} |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.subcontracting_inward_order} |
| use_multi_level_bom | TINYINT(1) NOT NULL DEFAULT 0 | Plan material for sub-assemblies; default 1 {print_hide=1; read_only_depends_on=eval:doc.subcontracting_inward_order} |
| skip_transfer | TINYINT(1) NOT NULL DEFAULT 0 | Check if material transfer entry is not required; default 0 |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; remember_last_selected_value=1} |
| qty | DECIMAL(18,6) NOT NULL | default 1.0 {oldfieldname=qty; oldfieldtype=Currency} |
| material_transferred_for_manufacturing | DECIMAL(18,6) | default 0 {depends_on=eval:doc.docstatus==1 && doc.skip_transfer==0 && doc.track_semi_finished_goods === 0; no_copy=1; read_only=1} |
| produced_qty | DECIMAL(18,6) | default 0 {depends_on=eval:doc.docstatus==1; no_copy=1; oldfieldname=produced_qty; oldfieldtype=Currency; read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {depends_on=eval:!doc.subcontracting_inward_order; in_global_search=1} |
| project | VARCHAR(140) | FK → project {oldfieldname=project; oldfieldtype=Link} |
| from_wip_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.skip_transfer && !doc.subcontracting_inward_order} |
| wip_warehouse | VARCHAR(140) | FK → warehouse; This is a location where operations are executed. {depends_on=eval:!(doc.skip_transfer && doc.subcontracting_inward_order); link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]; mandatory_depends_on=eval:!doc.skip_transfer \|\| doc.from_wip_warehouse} |
| fg_warehouse | VARCHAR(140) | FK → warehouse; This is a location where final product stored. {link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]; read_only_depends_on=subcontracting_inward_order} |
| scrap_warehouse | VARCHAR(140) | FK → warehouse; This is a location where scraped materials are stored. {link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]} |
| required_items | Table | Child rows → `work_order_item` {no_copy=1; print_hide=1} |
| planned_start_date | DATETIME(6) NOT NULL | default now {allow_on_submit=1} |
| actual_start_date | DATETIME(6) | Actual Start Date {allow_on_submit=1; read_only_depends_on=eval:doc.operations && doc.operations.length > 0} |
| planned_end_date | DATETIME(6) | Planned End Date {allow_on_submit=1; no_copy=1; read_only_depends_on=eval:doc.operations && doc.operations.length > 0} |
| actual_end_date | DATETIME(6) | Actual End Date {allow_on_submit=1; read_only_depends_on=eval:doc.operations && doc.operations.length > 0} |
| expected_delivery_date | DATE | Expected Delivery Date {allow_on_submit=1} |
| transfer_material_against | VARCHAR(140) | one of: , Work Order, Job Card {depends_on=eval: doc.operations?.length && doc.track_semi_finished_goods === 0; fetch_from=bom_no.transfer_material_against; fetch_if_empty=1} |
| operations | Table | Child rows → `work_order_operation` |
| planned_operating_cost | DECIMAL(18,6) | Planned Operating Cost {read_only=1} |
| actual_operating_cost | DECIMAL(18,6) | Actual Operating Cost {no_copy=1; read_only=1} |
| additional_operating_cost | DECIMAL(18,6) | Additional Operating Cost {no_copy=1} |
| total_operating_cost | DECIMAL(18,6) | Total Operating Cost {no_copy=1; read_only=1} |
| description | TEXT | Item Description {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=production_item.stock_uom; fetch_if_empty=1; oldfieldname=stock_uom; oldfieldtype=Data; read_only=1} |
| material_request | VARCHAR(140) | FK → material_request; Manufacture against Material Request {depends_on=eval:!doc.subcontracting_inward_order; read_only=1} |
| material_request_item | VARCHAR(140) | Material Request Item {read_only=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {read_only=1} |
| production_plan | VARCHAR(140) | FK → production_plan {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| production_plan_item | VARCHAR(140) | Production Plan Item {no_copy=1; print_hide=1; read_only=1} |
| product_bundle_item | VARCHAR(140) | FK → item {no_copy=1; print_hide=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → work_order {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; read_only=1} |
| source_warehouse | VARCHAR(140) | FK → warehouse; This is a location where raw materials are available. {link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]; read_only_depends_on=eval:doc.subcontracting_inward_order} |
| lead_time | DECIMAL(18,6) | In Mins {read_only=1} |
| has_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=production_item.has_serial_no; read_only=1} |
| has_batch_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=production_item.has_batch_no; read_only=1} |
| batch_size | DECIMAL(18,6) | default 0 {depends_on=has_batch_no} |
| corrective_operation_cost | DECIMAL(18,6) | From Corrective Job Card {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| production_plan_sub_assembly_item | VARCHAR(140) | Production Plan Sub Assembly Item {no_copy=1; print_hide=1; read_only=1} |
| process_loss_qty | DECIMAL(18,6) | Process Loss Qty {depends_on=eval: doc.process_loss_qty; no_copy=1; non_negative=1; read_only=1} |
| track_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Each operation produces its own output item and puts it in stock, for example Cut Sheet, then Painted Sheet, then the final Box.; default 0 {fetch_from=bom_no.track_semi_finished_goods; read_only=1} |
| skip_semi_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | Only the last step makes an item. The other steps consume their raw materials, and their cost goes into the item of the last step.; default 0 {fetch_from=bom_no.skip_semi_finished_goods; read_only=1} |
| complete_work_order_based_on | VARCHAR(140) | one of: Manufactured Qty + Process Loss Qty, Manufactured Qty {depends_on=complete_work_order_based_on; no_copy=1; read_only=1} |
| reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only_depends_on=subcontracting_inward_order} |
| disassembled_qty | DECIMAL(18,6) | Disassembled Qty {depends_on=eval:doc.docstatus==1; no_copy=1; read_only=1} |
| mps | VARCHAR(140) | FK → master_production_schedule {read_only=1} |
| additional_transferred_qty | DECIMAL(18,6) | default 0 {depends_on=eval:doc.docstatus==1 && doc.skip_transfer==0; no_copy=1; read_only=1} |
| subcontracting_inward_order | VARCHAR(140) | FK → subcontracting_inward_order {depends_on=subcontracting_inward_order; read_only=1} |
| subcontracting_inward_order_item | VARCHAR(140) | Subcontracting Inward Order Item {no_copy=1; print_hide=1; read_only=1} |
| max_producible_qty | DECIMAL(18,6) | Max Producible Qty {no_copy=1; non_negative=1; read_only=1} |
| non_stock_items | Table | Child rows → `work_order_additional_item` {is_virtual=1; read_only=1} |
| secondary_items | Table | Child rows → `work_order_additional_item` {is_virtual=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (31) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| item | Tab Break | Production Item |
| column_break1 | Column Break |  |
| warehouses | Section Break | Warehouse |
| time | Section Break | Time |
| column_break_13 | Column Break |  |
| operations_section | Section Break | Operations |
| section_break_22 | Section Break | Operation Cost |
| column_break_24 | Column Break |  |
| more_info | Tab Break | More Info |
| column_break2 | Column Break |  |
| column_break_18 | Column Break |  |
| serial_no_and_batch_for_finished_good_section | Section Break | Finished Good Serial / Batch |
| connections_tab | Tab Break | Connections |
| work_order_configuration | Tab Break | Scheduling & Costing |
| section_break_ndpq | Section Break | Required Items |
| section_break_vrpa | Section Break |  |
| column_break_ezmq | Column Break |  |
| section_break_ynih | Section Break |  |
| reference_section | Section Break | Reference |
| column_break_cvuw | Column Break |  |
| column_break_xbhk | Column Break |  |
| production_item_info_section | Section Break | Production Item Info |
| additional_costs_section | Section Break |  |
| secondary_items_section | Section Break |  |
| column_break_dqlq | Column Break |  |
| job_card_tab | Tab Break | Job Cards |
| job_card_list_html | HTML | Job Cards |
| material_request_tab | Tab Break | Material Requests |
| material_request_list_html | HTML | Material Requests |
| stock_entry_tab | Tab Break | Stock Entries |
| stock_entry_list_html | HTML | Stock Entries |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_work_order_name (name)
- INDEX ix_work_order_status_search (status)
- INDEX ix_work_order_production_item (name, production_item)
- INDEX ix_work_order_bom_no (name, bom_no)
- INDEX ix_work_order_company (name, company)
- INDEX ix_work_order_sales_order (name, sales_order)
- INDEX ix_work_order_project (name, project)
- INDEX ix_work_order_wip_warehouse (name, wip_warehouse)
- INDEX ix_work_order_fg_warehouse (name, fg_warehouse)
- INDEX ix_work_order_scrap_warehouse (name, scrap_warehouse)
- INDEX ix_work_order_stock_uom (name, stock_uom)
- INDEX ix_work_order_material_request (name, material_request)
- INDEX ix_work_order_production_plan (name, production_plan)
- INDEX ix_work_order_production_plan_search (production_plan)
- INDEX ix_work_order_product_bundle_item (name, product_bundle_item)
- INDEX ix_work_order_amended_from (name, amended_from)
- INDEX ix_work_order_source_warehouse (name, source_warehouse)
- INDEX ix_work_order_mps (name, mps)
- INDEX ix_work_order_subcontracting_inward_order (name, subcontracting_inward_order)

---

7.17 workstation

Description: Workstation — A machine or place where operations are done.. Served by the `manufacturing` microservice. Naming: field:workstation_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation\workstation.py` (+ test file)
- class members (17): before_insert [pending], validate [ported], validate_duplicate_operating_component [method (not ported)], before_save [pending], disabled_workstation [method (not ported)], set_total_working_hours [method (not ported)], validate_working_hours [method (not ported)], set_hour_rate [method (not ported)], set_data_based_on_workstation_type [method (not ported)], _set_data_based_on_workstation_type [method (not ported)], on_update [pending], validate_overlap_for_operation_timings [method (not ported)], update_bom_operation [method (not ported)], validate_workstation_holiday [method (not ported)], start_job [method (not ported)], complete_job [method (not ported)], get_open_job_card [method (not ported)]
- whitelisted server methods (5): get_raw_materials, get_default_holiday_list, get_workstations, update_job_card, validate_job_card
- module functions (5): get_bin_qty, check_if_within_operating_hours, is_within_operating_hours, check_workstation_for_holiday, get_color_map

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:workstation_name · `description`=A machine or place where operations are done. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/workstation · `hide_toolbar`=1 · `icon`=robot-arm · `image_field`=on_status_image · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workstation_name | VARCHAR(140) NOT NULL | unique {oldfieldname=workstation_name; oldfieldtype=Data} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; width=300px} |
| hour_rate | DECIMAL(18,6) | per hour {oldfieldname=hour_rate; oldfieldtype=Currency; read_only=1} |
| working_hours | Table | Child rows → `workstation_working_hour` |
| holiday_list | VARCHAR(140) | FK → holiday_list {in_import_template=1} |
| production_capacity | INT NOT NULL | Run parallel job cards in a workstation; default 1 {non_negative=1} |
| workstation_type | VARCHAR(140) | FK → workstation_type {allow_in_quick_entry=1; bold=1; in_import_template=1} |
| plant_floor | VARCHAR(140) | FK → plant_floor |
| status | VARCHAR(140) | one of: Production, Off, Idle, Problem, Maintenance, Setup |
| on_status_image | VARCHAR(500) | Active Status |
| off_status_image | VARCHAR(500) | Inactive Status |
| warehouse | VARCHAR(140) | FK → warehouse {in_import_template=1} |
| total_working_hours | DECIMAL(18,6) | Total Working Hours |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| workstation_costs | Table | Child rows → `workstation_cost` |
| batch_capacity | DECIMAL(18,6) | Largest batch the machine holds, in the weight unit of the finished good it makes. {non_negative=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| over_heads | Tab Break | Operating Costs |
| working_hours_section | Tab Break | Working Hours |
| column_break_3 | Column Break |  |
| workstaion_description | Tab Break | Description |
| section_break_11 | Section Break |  |
| workstation_status_tab | Tab Break | Workstation Status |
| illustration_section | Section Break | Status Illustration |
| column_break_etmc | Column Break |  |
| column_break_glcv | Column Break |  |
| details_tab | Tab Break | Details |
| connections_tab | Tab Break | Connections |
| section_break_auzm | Section Break | Operating Costs (Per Hour) |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_name (name)
- UNIQUE INDEX uq_workstation_workstation_name (workstation_name)
- INDEX ix_workstation_holiday_list (name, holiday_list)
- INDEX ix_workstation_workstation_type (name, workstation_type)
- INDEX ix_workstation_plant_floor (name, plant_floor)
- INDEX ix_workstation_warehouse (name, warehouse)

---

7.18 workstation_operating_component

Description: Workstation Operating Component — Manufacturing module document. Served by the `manufacturing` microservice. Naming: field:component_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation_operating_component\workstation_operating_component.py` (+ test file)
- class members (3): validate [ported], validate_duplicate_company [method (not ported)], validate_accounts [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:component_name · `grid_page_length`=50 · `icon`=cog · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| component_name | VARCHAR(140) NOT NULL | unique |
| accounts | Table | Child rows → `workstation_operating_component_account` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_ewdg | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_operating_component_name (name)
- UNIQUE INDEX uq_workstation_operating_component_component_name (component_name)

---

7.19 workstation_type

Description: Workstation Type — A kind of workstation, with its costs.. Served by the `manufacturing` microservice. Naming: field:workstation_type. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation_type\workstation_type.py` (+ test file)
- class members (10): validate [pending], machine_shapes [method (not ported)], copy_preset_shapes [method (not ported)], validate_shapes [method (not ported)], validate_duplicate_operating_component [method (not ported)], before_save [pending], set_hour_rate [method (not ported)], on_update [pending], update_workstation_costs [method (not ported)], get_workstations_with_costs [method (not ported)]
- module functions (5): get_preset_shapes, get_cost_map, get_workstations, get_workstation_details, create_default_workstation_types

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:workstation_type · `default_view`=List · `description`=A kind of workstation, with its costs. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/workstation_type · `icon`=tag · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| workstation_type | VARCHAR(140) NOT NULL | unique {oldfieldname=workstation_name; oldfieldtype=Data} |
| hour_rate | DECIMAL(18,6) | per hour {oldfieldname=hour_rate; oldfieldtype=Currency; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; width=300px} |
| workstation_costs | Table | Child rows → `workstation_cost` |
| machine_model | VARCHAR(140) | one of: , Mixer, Steam Kettle, Reactor, Fermenter, Mill, Dryer, Cooler, Filling Line, Bagging Line; The machine the Plant Builder draws for workstations of this type. Filling Line and Bagging Line are packing machines. {show_description_on_click=1} |
| shapes | Table | Child rows → `workstation_type_shape` {show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| description_tab | Tab Break | Description |
| section_break_8 | Section Break |  |
| section_break_auzm | Section Break | Operating Costs (Per Hour) |
| model_section | Section Break | 3D Model |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_type_name (name)
- UNIQUE INDEX uq_workstation_type_workstation_type (workstation_type)

---

## Child Tables

7.20 blanket_order_item

Description: Blanket Order Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\blanket_order_item\blanket_order_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {search_index=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name} |
| qty | DECIMAL(18,6) | Quantity |
| stock_uom | VARCHAR(140) | FK → uom {columns=1; fetch_from=item_code.stock_uom; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {print_hide=1; read_only=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {print_hide=1; read_only=1} |
| ordered_qty | DECIMAL(18,6) | Ordered Quantity {no_copy=1; read_only=1} |
| closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| terms_and_conditions | TEXT | Terms and Conditions |
| party_item_code | VARCHAR(140) | Party Item Code {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_7 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_blanket_order_item_name (name)
- INDEX ix_blanket_order_item_item_code (name, item_code)
- INDEX ix_blanket_order_item_item_code_search (item_code)
- INDEX ix_blanket_order_item_stock_uom (name, stock_uom)

---

7.21 bom_creator_item

Description: BOM Creator Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_creator_item\bom_creator_item.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| part_number | VARCHAR(140) | Part Number {columns=2} |
| part_name | VARCHAR(140) | Part Name {columns=2; allow_on_submit=1} |
| qty | DECIMAL(18,6) | default 1 {columns=1; non_negative=1; allow_on_submit=1} |
| design_quantity | DECIMAL(18,6) | Quantity from the design file. {read_only=1; show_description_on_click=1} |
| node_id | INT | Node {read_only=1} |
| parent_node_id | INT | Node of the assembly this part goes into. 0 means the finished good. {show_description_on_click=1} |
| is_expandable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1; allow_on_submit=1} |
| source | VARCHAR(140) | one of: CAD File, Manual; default Manual {read_only=1} |
| change_type | VARCHAR(140) | one of: , Added, Quantity Changed {columns=1; no_copy=1; read_only=1; allow_on_submit=1} |
| exclude_from_bom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| description | TEXT | description {fetch_from=item_code.description; fetch_if_empty=1} |
| item_code | VARCHAR(140) | FK → item {columns=2; allow_on_submit=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1; allow_on_submit=1} |
| item_group | VARCHAR(140) | FK → item_group {fetch_from=item_code.item_group; read_only=1; allow_on_submit=1} |
| is_phantom_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_expandable; allow_on_submit=1} |
| sourced_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| bom_created | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| uom | VARCHAR(140) | FK → uom {columns=1; allow_on_submit=1} |
| stock_qty | DECIMAL(18,6) | Stock Qty {read_only=1; allow_on_submit=1} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {precision=9; allow_on_submit=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; no_copy=1; read_only=1; allow_on_submit=1} |
| rate | DECIMAL(18,6) | Rate {read_only=1; allow_on_submit=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1; allow_on_submit=1} |
| base_rate | DECIMAL(18,6) | Base Rate {allow_on_submit=1} |
| base_amount | DECIMAL(18,6) | Base Amount {allow_on_submit=1} |
| do_not_explode | TINYINT(1) NOT NULL DEFAULT 0 | Use the item as a raw material without its own BOM.; default 1 {allow_on_submit=1; show_description_on_click=1} |
| bom_no | VARCHAR(140) | FK → bom {depends_on=eval:!doc.do_not_explode; allow_on_submit=1} |
| operation_id | INT | The operation of its assembly's BOM that uses this part. {depends_on=eval:!doc.is_phantom_item; allow_on_submit=1; show_description_on_click=1} |
| instruction | TEXT | Instruction {allow_on_submit=1} |
| model_file | VARCHAR(500) | STEP, STL or GLB file of a material added in ERPNext, used to place it in the 3D model. {allow_on_submit=1; show_description_on_click=1} |
| placements | JSON | Placements in Model {allow_on_submit=1} |
| process_loss_percentage | DECIMAL(18,6) | Share of the assembly quantity that is lost in production. It is set on the BOM of the assembly.; default 0 {allow_on_submit=1; non_negative=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_structure | Column Break |  |
| description_section | Section Break | Description |
| item_section | Section Break | Item |
| column_break_item | Column Break |  |
| amount_section | Section Break | Rate and Amount |
| column_break_yuca | Column Break |  |
| section_break_wtld | Section Break | BOM |
| column_break_sulm | Column Break |  |
| model_section | Section Break | 3D Model |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_creator_item_name (name)
- INDEX ix_bom_creator_item_item_code (name, item_code)
- INDEX ix_bom_creator_item_item_group (name, item_group)
- INDEX ix_bom_creator_item_uom (name, uom)
- INDEX ix_bom_creator_item_stock_uom (name, stock_uom)
- INDEX ix_bom_creator_item_bom_no (name, bom_no)

---

7.22 bom_creator_material

Description: BOM Creator Material — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_creator_material\bom_creator_material.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bom_node_id | INT | Node of the design part. 0 means the finished good.; default 0 {allow_on_submit=1; show_description_on_click=1} |
| operation_id | INT | Operation ID {allow_on_submit=1} |
| from_operation_id | INT | Output of Operation ID {allow_on_submit=1} |
| part_node_id | INT | Part Node {columns=1; allow_on_submit=1} |
| item_code | VARCHAR(140) | FK → item {columns=3; allow_on_submit=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {columns=1; non_negative=1; allow_on_submit=1} |
| uom | VARCHAR(140) | FK → uom {columns=1; allow_on_submit=1} |
| is_balance_item | TINYINT(1) NOT NULL DEFAULT 0 | Its quantity tops the batch up to the weight the formula needs.; default 0 {allow_on_submit=1; show_description_on_click=1} |
| storage | VARCHAR(140) | one of: Tank, Silo, Sacks; How the raw material is drawn in the plant view.; default Tank {allow_on_submit=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_item | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_creator_material_name (name)
- INDEX ix_bom_creator_material_item_code (name, item_code)
- INDEX ix_bom_creator_material_uom (name, uom)

---

7.23 bom_creator_operation

Description: BOM Creator Operation — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_creator_operation\bom_creator_operation.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operation_id | INT | Operation ID {read_only=1; allow_on_submit=1} |
| bom_node_id | INT | Node of the design part. 0 means the finished good.; default 0 {allow_on_submit=1; show_description_on_click=1} |
| assembly | VARCHAR(140) | The assembly whose BOM has this row. Expand an assembly in the design to add rows to it. {allow_on_submit=1; columns=3; read_only=1; show_description_on_click=1} |
| sequence_id | INT | Operations with the same Sequence ID run at the same time. {allow_on_submit=1; non_negative=1; show_description_on_click=1; read_only=1} |
| operation | VARCHAR(140) NOT NULL | FK → operation {columns=4; allow_on_submit=1} |
| workstation_type | VARCHAR(140) | FK → workstation_type {allow_on_submit=1; fetch_from=workstation.workstation_type} |
| output_node_id | INT | Output Node {allow_on_submit=1} |
| output_item | VARCHAR(140) | FK → item; The item this operation makes. The last operation makes the finished good. With Skip Semi-Finished Goods, the other operations make no item. {columns=5; allow_on_submit=1; read_only_depends_on=eval:parent.skip_semi_finished_goods} |
| output_quantity | DECIMAL(18,6) | default 1 {non_negative=1; allow_on_submit=1; read_only=1} |
| batch_output_quantity | DECIMAL(18,6) | What this operation makes for the Finished Good Quantity. {allow_on_submit=1; columns=3; non_negative=1; read_only=1} |
| workstation | VARCHAR(140) | FK → workstation {allow_on_submit=1; columns=4} |
| yield_percentage | DECIMAL(18,6) | Share of the weight that comes out of this operation.; default 100 {allow_on_submit=1; non_negative=1; show_description_on_click=1; columns=1} |
| time_in_mins | DECIMAL(18,6) | Minutes {columns=2; non_negative=1; allow_on_submit=1} |
| is_parallel | TINYINT(1) NOT NULL DEFAULT 0 | Runs at the same time as the operation above it. The next operation starts when both finish. The first operation of an assembly cannot be parallel.; default 0 {allow_on_submit=1; columns=2; read_only_depends_on=eval:doc.idx === 1 \|\| cint(parent.operations.find((row) => row.idx === doc.idx - 1)?.bom_node_id) !== cint(doc.bom_node_id)} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | A subcontractor does this operation. Its output item is bought with a Subcontracting Purchase Order made from the Job Card.; default 0 {allow_on_submit=1; show_description_on_click=1; columns=2} |
| service_item | VARCHAR(140) | FK → item; The non-stock item the subcontractor bills for this operation. {allow_on_submit=1; depends_on=is_subcontracted; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_output | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_creator_operation_name (name)
- INDEX ix_bom_creator_operation_operation (name, operation)
- INDEX ix_bom_creator_operation_workstation_type (name, workstation_type)
- INDEX ix_bom_creator_operation_output_item (name, output_item)
- INDEX ix_bom_creator_operation_workstation (name, workstation)
- INDEX ix_bom_creator_operation_service_item (name, service_item)

---

7.24 bom_creator_secondary_item

Description: BOM Creator Secondary Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_creator_secondary_item\bom_creator_secondary_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| bom_node_id | INT | Node of the assembly whose BOM makes this item. 0 means the finished good.; default 0 {show_description_on_click=1; allow_on_submit=1} |
| assembly | VARCHAR(140) | The assembly whose BOM has this row. Expand an assembly in the design to add rows to it. {allow_on_submit=1; columns=3; read_only=1; show_description_on_click=1} |
| secondary_item_type | VARCHAR(140) NOT NULL | one of: Co-Product, By-Product, Scrap, Additional Finished Good; default By-Product {columns=2; allow_on_submit=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=3; allow_on_submit=1} |
| qty | DECIMAL(18,6) NOT NULL | For one unit of the assembly in a discrete design. For the Finished Good Quantity in a process design.; default 1 {non_negative=1; columns=1; show_description_on_click=1; allow_on_submit=1} |
| uom | VARCHAR(140) | FK → uom {columns=1; allow_on_submit=1; fetch_from=item_code.stock_uom} |
| valuation_type | VARCHAR(140) NOT NULL | one of: Valuation Rate, % of Component Cost, Manual; Valuation Rate and Manual value this item on its own and deduct that cost from the raw material cost. % of Component Cost gives this item a share of the remaining raw material cost.; default Valuation Rate {show_description_on_click=1; allow_on_submit=1; columns=2} |
| cost_allocation_per | DECIMAL(18,6) | default 0 {non_negative=1; depends_on=eval:doc.valuation_type == '% of Component Cost'; allow_on_submit=1; columns=1} |
| cost | DECIMAL(18,6) | default 0 {non_negative=1; depends_on=eval:doc.valuation_type == 'Manual'; allow_on_submit=1} |
| process_loss_per | DECIMAL(18,6) | default 0 {non_negative=1; allow_on_submit=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_cost | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_creator_secondary_item_name (name)
- INDEX ix_bom_creator_secondary_item_item_code (name, item_code)
- INDEX ix_bom_creator_secondary_item_uom (name, uom)

---

7.25 bom_explosion_item

Description: BOM Explosion Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_explosion_item\bom_explosion_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {oldfieldname=item_code; oldfieldtype=Link; read_only=1; search_index=1} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| source_warehouse | VARCHAR(140) | FK → warehouse {read_only=1} |
| operation | VARCHAR(140) | FK → operation {read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; read_only=1; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image; print_hide=1} |
| image_view | VARCHAR(500) | Image View |
| stock_qty | DECIMAL(18,6) | Stock Qty {oldfieldname=qty; oldfieldtype=Currency; read_only=1} |
| rate | DECIMAL(18,6) | Rate {oldfieldname=standard_rate; oldfieldtype=Currency; read_only=1} |
| qty_consumed_per_unit | DECIMAL(18,6) | Qty Consumed Per Unit {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {oldfieldname=stock_uom; oldfieldtype=Link; read_only=1} |
| amount | DECIMAL(18,6) | Amount {oldfieldname=amount_as_per_sr; oldfieldtype=Currency; read_only=1} |
| include_item_in_manufacturing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| sourced_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| is_sub_assembly_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb | Column Break |  |
| section_break_3 | Section Break |  |
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_8 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_explosion_item_name (name)
- INDEX ix_bom_explosion_item_item_code (name, item_code)
- INDEX ix_bom_explosion_item_item_code_search (item_code)
- INDEX ix_bom_explosion_item_source_warehouse (name, source_warehouse)
- INDEX ix_bom_explosion_item_operation (name, operation)
- INDEX ix_bom_explosion_item_stock_uom (name, stock_uom)

---

7.26 bom_item

Description: BOM Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_item\bom_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=3; in_filter=1; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| item_name | VARCHAR(140) | Item name {columns=3} |
| operation | VARCHAR(140) | FK → operation {depends_on=eval:parent.with_operations == 1} |
| bom_no | VARCHAR(140) | FK → bom {depends_on=eval:!doc.do_not_explode; in_filter=1; mandatory_depends_on=eval:doc.is_phantom_item; oldfieldname=bom_no; oldfieldtype=Link; print_width=150px; search_index=1; width=150px} |
| set_rate_of_sub_assembly_item_based_on_bom | TINYINT(1) NOT NULL DEFAULT 0 | Cost this sub-assembly by rolling up its BOM cost instead of the item's own valuation or price-list rate. Applies only to this component.; default 1 {allow_on_submit=1; depends_on=eval:doc.bom_no && !doc.is_phantom_item; print_hide=1; show_description_on_click=1} |
| source_warehouse | VARCHAR(140) | FK → warehouse |
| description | TEXT | Item Description {oldfieldname=description; oldfieldtype=Text; print_width=250px; width=250px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image; print_hide=1} |
| image_view | VARCHAR(500) | Image View |
| percentage | DECIMAL(18,6) | Percentage (%) {columns=2; depends_on=eval:parent.set_qty_based_on_percentage; read_only_depends_on=eval:doc.is_balance_item} |
| qty | DECIMAL(18,6) NOT NULL | Qty {columns=2; oldfieldname=qty; oldfieldtype=Currency; read_only_depends_on=eval:parent.set_qty_based_on_percentage} |
| uom | VARCHAR(140) NOT NULL | FK → uom {columns=1} |
| stock_qty | DECIMAL(18,6) | Stock Qty {oldfieldname=stock_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {oldfieldname=stock_uom; oldfieldtype=Data; read_only=1} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {precision=9; print_hide=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate {read_only_depends_on=eval:doc.is_stock_item == 1} |
| base_rate | DECIMAL(18,6) | Basic Rate (Company Currency) {print_hide=1; read_only=1} |
| amount | DECIMAL(18,6) | Amount {oldfieldname=amount_as_per_mar; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {print_hide=1; read_only=1} |
| qty_consumed_per_unit | DECIMAL(18,6) | Qty Consumed Per Unit {oldfieldname=qty_consumed_per_unit; oldfieldtype=Float; print_hide=1; read_only=1} |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | Allow this component to be swapped for a defined alternative during production. Copied from the item's setting, works only when the BOM's "Allow alternative raw materials" is on.; default 0 {print_hide=1; show_description_on_click=1} |
| include_item_in_manufacturing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.include_item_in_manufacturing; print_hide=1} |
| original_item | VARCHAR(140) | FK → item {print_hide=1; read_only=1} |
| has_variants | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.has_variants; no_copy=1; print_hide=1; read_only=1} |
| sourced_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.is_phantom_item; print_hide=1} |
| do_not_explode | TINYINT(1) NOT NULL DEFAULT 0 | A sub-assembly is a component with its own BOM. By default it's broken down into its own raw materials; enable this to keep it as a single finished part.; default 0 {print_hide=1; read_only_depends_on=eval:doc.is_phantom_item; show_description_on_click=1} |
| is_stock_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.is_stock_item; print_hide=1; read_only=1} |
| operation_row_id | INT | Operation ID {depends_on=eval:parent.track_semi_finished_goods ==1; print_hide=1} |
| is_sub_assembly_item | TINYINT(1) NOT NULL DEFAULT 0 | Set automatically when this component is a semi-finished good produced by an operation in this BOM. It's made in-house during the process, so it's excluded from raw-material requirement and explosion calculations to avoid double-counting.; default 0 {depends_on=eval:!doc.is_phantom_item; no_copy=1; print_hide=1; read_only=1; show_description_on_click=1} |
| is_phantom_item | TINYINT(1) NOT NULL DEFAULT 0 | When this is enabled it defines the BOM as a logical grouping of raw materials without producing an item. The Production Item must be non-stock and will be automatically exploded when used as a raw material in another BOM.; default 0 {print_hide=1; read_only=1; show_description_on_click=1} |
| is_balance_item | TINYINT(1) NOT NULL DEFAULT 0 | This component absorbs the percentage remaining after all other percentage rows, or tops a Plant Builder batch up to its weight; default 0 {depends_on=eval:parent.set_qty_based_on_percentage \|\| parent.track_semi_finished_goods; print_hide=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break | Sub assembly |
| section_break_5 | Section Break | Description |
| col_break1 | Column Break |  |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| rate_amount_section | Section Break | Rate & Amount |
| column_break_21 | Column Break |  |
| section_break_18 | Section Break |  |
| section_break_27 | Section Break |  |
| section_break_zpik | Section Break | Source details |
| column_break_aetd | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_item_name (name)
- INDEX ix_bom_item_item_code (name, item_code)
- INDEX ix_bom_item_item_code_search (item_code)
- INDEX ix_bom_item_operation (name, operation)
- INDEX ix_bom_item_bom_no (name, bom_no)
- INDEX ix_bom_item_bom_no_search (bom_no)
- INDEX ix_bom_item_source_warehouse (name, source_warehouse)
- INDEX ix_bom_item_uom (name, uom)
- INDEX ix_bom_item_stock_uom (name, stock_uom)
- INDEX ix_bom_item_original_item (name, original_item)

---

7.27 bom_operation

Description: BOM Operation — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_operation\bom_operation.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operation | VARCHAR(140) NOT NULL | FK → operation {columns=2; oldfieldname=operation_no; oldfieldtype=Data} |
| workstation | VARCHAR(140) | FK → workstation {columns=2; oldfieldname=workstation; oldfieldtype=Link} |
| description | TEXT | Description {oldfieldname=opn_description; oldfieldtype=Text} |
| hour_rate | DECIMAL(18,6) | Hour rate {non_negative=1; oldfieldname=hour_rate; oldfieldtype=Currency; precision=2} |
| time_in_mins | DECIMAL(18,6) NOT NULL | In minutes {columns=3; fetch_from=operation.total_operation_time; fetch_if_empty=1; non_negative=1; oldfieldname=time_in_mins; oldfieldtype=Currency} |
| fixed_time | TINYINT(1) NOT NULL DEFAULT 0 | Operation time does not depend on quantity to produce; default 0 |
| operating_cost | DECIMAL(18,6) | Operating cost {oldfieldname=operating_cost; oldfieldtype=Currency; read_only=1} |
| base_hour_rate | DECIMAL(18,6) | Base hour rate(Company Currency) {depends_on=eval:parent.doctype == 'BOM'; print_hide=1; read_only=1} |
| base_operating_cost | DECIMAL(18,6) | Operating cost(Company Currency) {depends_on=eval:parent.doctype == 'BOM'; print_hide=1; read_only=1} |
| image | VARCHAR(500) | Image |
| batch_size | DECIMAL(18,6) | default 1 {fetch_from=operation.batch_size; fetch_if_empty=1; non_negative=1} |
| sequence_id | INT | If you want to run operations in parallel, keep the same sequence ID for them. {depends_on=eval:doc.parenttype == "Routing" \|\| !parent.routing} |
| cost_per_unit | DECIMAL(18,6) | Cost per Unit {depends_on=eval:doc.batch_size > 0 && doc.set_cost_based_on_bom_qty; no_copy=1; print_hide=1; read_only=1} |
| base_cost_per_unit | DECIMAL(18,6) | Base Cost per Unit {no_copy=1; print_hide=1; read_only=1} |
| set_cost_based_on_bom_qty | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| workstation_type | VARCHAR(140) | FK → workstation_type {columns=3} |
| finished_good | VARCHAR(140) | FK → item {columns=3; depends_on=eval:parent.track_semi_finished_goods === 1 && (!parent.skip_semi_finished_goods \|\| doc.is_final_finished_good); mandatory_depends_on=eval:parent.track_semi_finished_goods === 1 && (!parent.skip_semi_finished_goods \|\| doc.is_final_finished_good)} |
| bom_no | VARCHAR(140) | FK → bom; Pick a BOM to copy its raw materials into this step. Leave it empty to add the raw materials yourself with Add Raw Materials. {columns=2; depends_on=eval:parent.track_semi_finished_goods === 1 && (!parent.skip_semi_finished_goods \|\| doc.is_final_finished_good)} |
| finished_good_qty | DECIMAL(18,6) | default 1 {columns=2; depends_on=eval:parent.track_semi_finished_goods === 1 && (!parent.skip_semi_finished_goods \|\| doc.is_final_finished_good)} |
| is_final_finished_good | TINYINT(1) NOT NULL DEFAULT 0 | Tick this on the step that makes this BOM's own item. The other steps make in-between items.; default 0 {show_description_on_click=1} |
| wip_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:!doc.skip_material_transfer \|\| doc.backflush_from_wip_warehouse} |
| fg_warehouse | VARCHAR(140) | FK → warehouse {columns=1} |
| source_warehouse | VARCHAR(140) | FK → warehouse {columns=1; depends_on=eval:doc.skip_material_transfer && !doc.backflush_from_wip_warehouse} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| skip_material_transfer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| backflush_from_wip_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.skip_material_transfer} |
| quality_inspection_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.inspection_required} |
| batch_split | TINYINT(1) NOT NULL DEFAULT 0 | On completion of the Job Card, split the consumed batch into one child batch per finished piece; default 0 {depends_on=eval:parent.track_semi_finished_goods === 1; show_description_on_click=1} |
| weight_per_piece | DECIMAL(18,6) | Produced quantity is split into one batch per this many units of the finished good {depends_on=eval:doc.batch_split; mandatory_depends_on=eval:doc.batch_split; non_negative=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| costing_section | Section Break | Costing |
| column_break_11 | Column Break |  |
| more_information_section | Section Break | More Information |
| column_break_18 | Column Break |  |
| warehouse_section | Section Break | Warehouse |
| column_break_lbhy | Column Break |  |
| add_raw_materials | Button | Add Raw Materials |
| semi_finished_goods_section | Section Break | Output of This Step |
| column_break_fnun | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_operation_name (name)
- INDEX ix_bom_operation_operation (name, operation)
- INDEX ix_bom_operation_workstation (name, workstation)
- INDEX ix_bom_operation_workstation_type (name, workstation_type)
- INDEX ix_bom_operation_finished_good (name, finished_good)
- INDEX ix_bom_operation_bom_no (name, bom_no)
- INDEX ix_bom_operation_wip_warehouse (name, wip_warehouse)
- INDEX ix_bom_operation_fg_warehouse (name, fg_warehouse)
- INDEX ix_bom_operation_source_warehouse (name, source_warehouse)

---

7.28 bom_secondary_item

Description: BOM Secondary Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_secondary_item\bom_secondary_item.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| secondary_item_type | VARCHAR(140) NOT NULL | one of: , Co-Product, By-Product, Scrap, Additional Finished Good |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| cost | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1; read_only_depends_on=eval:doc.valuation_type != 'Manual'} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; read_only=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| conversion_factor | DECIMAL(18,6) NOT NULL | default 1 {non_negative=1; precision=9} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image; read_only=1} |
| stock_qty | DECIMAL(18,6) | Stock Qty {non_negative=1; read_only=1} |
| qty | DECIMAL(18,6) | Qty {non_negative=1} |
| cost_allocation_per | DECIMAL(18,6) NOT NULL | default 0 {depends_on=eval:doc.valuation_type == '% of Component Cost'; non_negative=1} |
| process_loss_per | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1} |
| description | TEXT | Description |
| image_nygv | VARCHAR(500) | image_nygv {depends_on=image; read_only=1} |
| base_cost | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1; read_only=1} |
| valuation_type | VARCHAR(140) NOT NULL | one of: Valuation Rate, % of Component Cost, Manual; Valuation Rate and Manual value this item on its own and deduct that cost from the raw material cost, like the pre-v16 scrap items. % of Component Cost allocates a percentage of the remaining raw material cost.; default Valuation Rate {show_description_on_click=1} |
| process_loss_qty | DECIMAL(18,6) NOT NULL | default 0 {no_copy=1; non_negative=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_sbnk | Section Break |  |
| column_break_atlf | Column Break |  |
| section_break_ielf | Section Break |  |
| column_break_gtbl | Column Break |  |
| section_break_yith | Section Break |  |
| column_break_wsra | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_secondary_item_name (name)
- INDEX ix_bom_secondary_item_item_code (name, item_code)
- INDEX ix_bom_secondary_item_stock_uom (name, stock_uom)
- INDEX ix_bom_secondary_item_uom (name, uom)

---

7.29 bom_update_batch

Description: BOM Update Batch — child table rows embedded in parent documents. Served by the `manufacturing` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_update_batch\bom_update_batch.py`

Doc meta: `actions`=[] · `autoname`=hash · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| level | INT | Level |
| batch_no | INT | Batch No. |
| boms_updated | TEXT | BOMs Updated |
| status | VARCHAR(140) | one of: Pending, Completed {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_update_batch_name (name)

---

7.30 bom_website_item

Description: BOM Website Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_website_item\bom_website_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {search_index=1} |
| item_name | VARCHAR(140) | Item Name {columns=3} |
| description | TEXT | Item Description |
| qty | DECIMAL(18,6) | Qty {columns=2} |
| website_image | VARCHAR(500) | Image |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_website_item_name (name)
- INDEX ix_bom_website_item_item_code (name, item_code)
- INDEX ix_bom_website_item_item_code_search (item_code)

---

7.31 bom_website_operation

Description: BOM Website Operation — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\bom_website_operation\bom_website_operation.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operation | VARCHAR(140) NOT NULL | FK → operation |
| workstation | VARCHAR(140) | FK → workstation |
| time_in_mins | DECIMAL(18,6) NOT NULL | Operation Time |
| website_image | VARCHAR(500) | Image |
| thumbnail | VARCHAR(140) | Thumbnail |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bom_website_operation_name (name)
- INDEX ix_bom_website_operation_operation (name, operation)
- INDEX ix_bom_website_operation_workstation (name, workstation)

---

7.32 job_card_item

Description: Job Card Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\job_card_item\job_card_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| source_warehouse | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1; link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]} |
| uom | VARCHAR(140) | FK → uom |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| description | TEXT | Description {read_only=1} |
| required_qty | DECIMAL(18,6) | Required Qty |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| item_group | VARCHAR(140) | FK → item_group {fetch_from=item_code.item_group; read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom} |
| transferred_qty | DECIMAL(18,6) | Transferred Qty {no_copy=1; print_hide=1; read_only=1} |
| consumed_qty | DECIMAL(18,6) | Consumed Qty {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| qty_section | Section Break | Qty |
| column_break_9 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_job_card_item_name (name)
- INDEX ix_job_card_item_item_code (name, item_code)
- INDEX ix_job_card_item_source_warehouse (name, source_warehouse)
- INDEX ix_job_card_item_uom (name, uom)
- INDEX ix_job_card_item_item_group (name, item_group)
- INDEX ix_job_card_item_stock_uom (name, stock_uom)

---

7.33 job_card_operation

Description: Job Card Operation — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\job_card_operation\job_card_operation.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| status | VARCHAR(140) | one of: Complete, Pause, Pending, Work In Progress; default Pending {read_only=1} |
| completed_time | VARCHAR(140) | In mins {read_only=1} |
| sub_operation | VARCHAR(140) | FK → operation {read_only=1} |
| completed_qty | DECIMAL(18,6) | Completed Qty {read_only=1} |
| process_loss_qty | DECIMAL(18,6) | Process Loss Qty {non_negative=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_job_card_operation_name (name)
- INDEX ix_job_card_operation_sub_operation (name, sub_operation)

---

7.34 job_card_scheduled_time

Description: Job Card Scheduled Time — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\job_card_scheduled_time\job_card_scheduled_time.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| from_time | DATETIME(6) | From Time |
| to_time | DATETIME(6) | To Time {search_index=1} |
| time_in_mins | DECIMAL(18,6) | Time (In Mins) |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_job_card_scheduled_time_name (name)
- INDEX ix_job_card_scheduled_time_to_time_search (to_time)

---

7.35 job_card_secondary_item

Description: Job Card Secondary Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\job_card_secondary_item\job_card_secondary_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| item_name | VARCHAR(140) | Secondary Item Name {fetch_from=item_code.item_name} |
| description | TEXT | Description {fetch_from=item_code.description; read_only=1} |
| stock_qty | DECIMAL(18,6) NOT NULL | Qty {non_negative=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; read_only=1} |
| secondary_item_type | VARCHAR(140) NOT NULL | one of: Co-Product, By-Product, Scrap, Additional Finished Good |
| bom_secondary_item | VARCHAR(140) | BOM Secondary Item Reference {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| quantity_and_rate | Section Break | Quantity and Rate |
| column_break_6 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_job_card_secondary_item_name (name)
- INDEX ix_job_card_secondary_item_item_code (name, item_code)
- INDEX ix_job_card_secondary_item_stock_uom (name, stock_uom)

---

7.36 job_card_time_log

Description: Job Card Time Log — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\job_card_time_log\job_card_time_log.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| from_time | DATETIME(6) | From Time {columns=3} |
| to_time | DATETIME(6) | To Time {search_index=1} |
| time_in_mins | DECIMAL(18,6) | Time In Mins |
| completed_qty | DECIMAL(18,6) | default 0 {non_negative=1} |
| process_loss_qty | DECIMAL(18,6) | default 0 {non_negative=1; read_only=1} |
| employee | VARCHAR(140) | FK → employee {link_filters=[["Employee","status","=","Active"]]; search_index=1} |
| operation | VARCHAR(140) | FK → operation {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_job_card_time_log_name (name)
- INDEX ix_job_card_time_log_to_time_search (to_time)
- INDEX ix_job_card_time_log_employee (name, employee)
- INDEX ix_job_card_time_log_employee_search (employee)
- INDEX ix_job_card_time_log_operation (name, operation)

---

7.37 master_production_schedule_item

Description: Master Production Schedule Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\master_production_schedule_item\master_production_schedule_item.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {columns=2; read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {columns=2; read_only=1} |
| delivery_date | DATE | Delivery Date {columns=2; read_only=1} |
| planned_qty | DECIMAL(18,6) | Planned Qty {columns=2} |
| order_release_date | DATE | Start Date {columns=2} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| bom_no | VARCHAR(140) | FK → bom |
| uom | VARCHAR(140) | FK → uom |
| cumulative_lead_time | INT | Lead Time {columns=2; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_master_production_schedule_item_name (name)
- INDEX ix_master_production_schedule_item_item_code (name, item_code)
- INDEX ix_master_production_schedule_item_warehouse (name, warehouse)
- INDEX ix_master_production_schedule_item_bom_no (name, bom_no)
- INDEX ix_master_production_schedule_item_uom (name, uom)

---

7.38 material_request_plan_item

Description: Material Request Plan Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\material_request_plan_item\material_request_plan_item.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=2; search_index=1} |
| item_name | VARCHAR(140) | Item Name |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {columns=3; in_standard_filter=1; search_index=1} |
| material_request_type | VARCHAR(140) | one of: , Purchase, Material Transfer, Material Issue, Manufacture, Subcontracting, Customer Provided {columns=2} |
| supplier | VARCHAR(140) | FK → supplier {columns=2; depends_on=eval:['Purchase', 'Subcontracting'].includes(doc.material_request_type)} |
| quantity | DECIMAL(18,6) NOT NULL | Required Qty {columns=3; no_copy=1} |
| projected_qty | DECIMAL(18,6) | Projected Qty {columns=2; read_only=1} |
| actual_qty | DECIMAL(18,6) | default 0 {columns=1; no_copy=1; read_only=1} |
| min_order_qty | DECIMAL(18,6) | Minimum Order Quantity {read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {read_only=1} |
| requested_qty | DECIMAL(18,6) | default 0 {allow_on_submit=1; no_copy=1; read_only=1} |
| description | TEXT | Description |
| uom | VARCHAR(140) | FK → uom {read_only=1} |
| from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.material_request_type == 'Material Transfer'; search_index=1} |
| safety_stock | DECIMAL(18,6) | Safety Stock {fetch_from=item_code.safety_stock; no_copy=1; read_only=1} |
| ordered_qty | DECIMAL(18,6) | Ordered Qty {no_copy=1; read_only=1} |
| reserved_qty_for_production | DECIMAL(18,6) | Reserved Qty for Production {no_copy=1; read_only=1} |
| required_bom_qty | DECIMAL(18,6) | Reqd Qty (BOM) {columns=3; no_copy=1; read_only=1} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {precision=9; read_only=1} |
| schedule_date | DATE | Required By {columns=2} |
| stock_reserved_qty | DECIMAL(18,6) | Stock Reserved Qty {no_copy=1; read_only=1} |
| from_bom | VARCHAR(140) | FK → bom {depends_on=from_bom; mandatory_depends_on=eval:parent.reserve_stock; no_copy=1; read_only=1} |
| sub_assembly_item_reference | VARCHAR(140) | Sub Assembly Item Reference {no_copy=1; read_only=1} |
| main_item_code | VARCHAR(140) | FK → item {depends_on=main_item_code; mandatory_depends_on=eval:parent.reserve_stock; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_8 | Section Break | Reference |
| item_details | Section Break | Item Description |
| bin_qty_section | Section Break | BIN Qty |
| column_break_yhelv | Column Break |  |
| section_break_azee | Section Break |  |
| column_break_wack | Column Break |  |
| section_break_qnpt | Section Break |  |
| column_break_scnz | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_material_request_plan_item_name (name)
- INDEX ix_material_request_plan_item_item_code (name, item_code)
- INDEX ix_material_request_plan_item_item_code_search (item_code)
- INDEX ix_material_request_plan_item_warehouse (name, warehouse)
- INDEX ix_material_request_plan_item_warehouse_search (warehouse)
- INDEX ix_material_request_plan_item_supplier (name, supplier)
- INDEX ix_material_request_plan_item_sales_order (name, sales_order)
- INDEX ix_material_request_plan_item_uom (name, uom)
- INDEX ix_material_request_plan_item_from_warehouse (name, from_warehouse)
- INDEX ix_material_request_plan_item_from_warehouse_search (from_warehouse)
- INDEX ix_material_request_plan_item_from_bom (name, from_bom)
- INDEX ix_material_request_plan_item_main_item_code (name, main_item_code)

---

7.39 production_plan_item

Description: Production Plan Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_item\production_plan_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| include_exploded_items | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {columns=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=2; oldfieldname=item_code; oldfieldtype=Link; print_width=150px; width=150px} |
| bom_no | VARCHAR(140) NOT NULL | FK → bom {columns=2; oldfieldname=bom_no; oldfieldtype=Link; print_width=100px; width=100px} |
| planned_qty | DECIMAL(18,6) NOT NULL | Planned Qty {columns=1; non_negative=1; oldfieldname=planned_qty; oldfieldtype=Currency; print_width=100px; width=100px} |
| process_loss_percentage | DECIMAL(18,6) | Work Orders include this loss {read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {columns=2} |
| planned_start_date | DATETIME(6) NOT NULL | default Today {allow_on_submit=1} |
| pending_qty | DECIMAL(18,6) | default 0 {oldfieldname=prevdoc_reqd_qty; oldfieldtype=Currency; print_width=100px; read_only=1; width=100px} |
| ordered_qty | DECIMAL(18,6) | default 0 {print_hide=1; read_only=1} |
| produced_qty | DECIMAL(18,6) | default 0 {no_copy=1; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=200px; read_only=1; width=200px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {columns=1; oldfieldname=stock_uom; oldfieldtype=Data; print_width=80px; read_only=1; width=80px} |
| sales_order | VARCHAR(140) | FK → sales_order {oldfieldname=source_docname; oldfieldtype=Data; read_only=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1} |
| sales_order_packed_item | VARCHAR(140) | Sales Order Packed Item {no_copy=1; print_hide=1} |
| material_request | VARCHAR(140) | FK → material_request {read_only=1} |
| material_request_item | VARCHAR(140) | material_request_item {search_index=1} |
| product_bundle_item | VARCHAR(140) | FK → item {no_copy=1; print_hide=1; read_only=1} |
| item_reference | VARCHAR(140) | Item Reference |
| temporary_name | VARCHAR(140) | temporary name |
| planned_end_date | DATETIME(6) | Planned End Date {allow_on_submit=1; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| section_break_9 | Section Break | Quantity and Description |
| column_break_17 | Column Break |  |
| reference_section | Section Break | Reference |
| column_break_19 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_item_name (name)
- INDEX ix_production_plan_item_item_code (name, item_code)
- INDEX ix_production_plan_item_bom_no (name, bom_no)
- INDEX ix_production_plan_item_warehouse (name, warehouse)
- INDEX ix_production_plan_item_stock_uom (name, stock_uom)
- INDEX ix_production_plan_item_sales_order (name, sales_order)
- INDEX ix_production_plan_item_material_request (name, material_request)
- INDEX ix_production_plan_item_material_request_item_search (material_request_item)
- INDEX ix_production_plan_item_product_bundle_item (name, product_bundle_item)

---

7.40 production_plan_item_reference

Description: Production Plan Item Reference — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_item_reference\production_plan_item_reference.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_order | VARCHAR(140) | FK → sales_order |
| sales_order_item | VARCHAR(140) | Sales Order Item |
| qty | DECIMAL(18,6) | Qty |
| item_reference | VARCHAR(140) | Item Reference |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_item_reference_name (name)
- INDEX ix_production_plan_item_reference_sales_order (name, sales_order)

---

7.41 production_plan_material_request

Description: Production Plan Material Request — child table rows embedded in parent documents. Served by the `manufacturing` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_material_request\production_plan_material_request.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| material_request | VARCHAR(140) NOT NULL | FK → material_request {oldfieldname=prevdoc_docname; oldfieldtype=Data; print_width=150px; width=150px} |
| material_request_date | DATE | Material Request Date {fetch_from=material_request.transaction_date; oldfieldname=document_date; oldfieldtype=Date; print_width=120px; read_only=1; width=120px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_material_request_name (name)
- INDEX ix_production_plan_material_request_material_request (name, material_request)

---

7.42 production_plan_material_request_warehouse

Description: Production Plan Material Request Warehouse — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_material_request_warehouse\production_plan_material_request_warehouse.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| warehouse | VARCHAR(140) | FK → warehouse |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_material_request_warehouse_name (name)
- INDEX ix_production_plan_material_request_warehouse_warehouse (name, warehouse)

---

7.43 production_plan_sales_order

Description: Production Plan Sales Order — child table rows embedded in parent documents. Served by the `manufacturing` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_sales_order\production_plan_sales_order.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| sales_order | VARCHAR(140) NOT NULL | FK → sales_order {oldfieldname=prevdoc_docname; oldfieldtype=Data; print_width=150px; width=150px} |
| sales_order_date | DATE | Sales Order Date {oldfieldname=document_date; oldfieldtype=Date; print_width=120px; read_only=1; width=120px} |
| customer | VARCHAR(140) | FK → customer {print_width=150px; read_only=1; width=150px} |
| grand_total | DECIMAL(18,6) | Grand Total {print_width=120px; read_only=1; width=120px} |
| status | VARCHAR(140) | Status |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_sales_order_name (name)
- INDEX ix_production_plan_sales_order_sales_order (name, sales_order)
- INDEX ix_production_plan_sales_order_customer (name, customer)

---

7.44 production_plan_sub_assembly_item

Description: Production Plan Sub Assembly Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\production_plan_sub_assembly_item\production_plan_sub_assembly_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_name | VARCHAR(140) | Item Name {fetch_from=production_item.item_name; fetch_if_empty=1; read_only=1} |
| qty | DECIMAL(18,6) | Qty to Order {columns=2; read_only=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {read_only=1} |
| received_qty | DECIMAL(18,6) | Received Qty {allow_on_submit=1; no_copy=1; read_only=1} |
| bom_no | VARCHAR(140) | FK → bom |
| production_plan_item | VARCHAR(140) | Production Plan Item {read_only=1} |
| parent_item_code | VARCHAR(140) | FK → item {read_only=1} |
| bom_level | INT | Level (BOM) {columns=1; read_only=1} |
| uom | VARCHAR(140) | FK → uom {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| description | TEXT | description {read_only=1} |
| production_item | VARCHAR(140) | FK → item {read_only=1} |
| indent | INT | Indent |
| fg_warehouse | VARCHAR(140) | FK → warehouse {columns=2} |
| type_of_manufacturing | VARCHAR(140) | one of: In House, Subcontract, Material Request; default In House |
| supplier | VARCHAR(140) | FK → supplier {mandatory_depends_on=eval:doc.type_of_manufacturing == 'Subcontract' && doc.qty > 0} |
| schedule_date | DATETIME(6) | Schedule Date {allow_on_submit=1; columns=2} |
| actual_qty | DECIMAL(18,6) | Actual Qty {columns=2; no_copy=1; read_only=1} |
| projected_qty | DECIMAL(18,6) | Projected Qty {columns=2; no_copy=1; read_only=1} |
| wo_produced_qty | DECIMAL(18,6) | Produced Qty {read_only=1} |
| required_qty | DECIMAL(18,6) | Required Qty {columns=2} |
| process_loss_percentage | DECIMAL(18,6) | Work Orders include this loss {read_only=1} |
| stock_reserved_qty | DECIMAL(18,6) | Stock Reserved Qty {no_copy=1; print_hide=1; read_only=1} |
| ordered_qty | DECIMAL(18,6) | Ordered Qty {no_copy=1; read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {read_only=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1} |
| schedule_end_date | DATETIME(6) | Schedule End Date {allow_on_submit=1; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| work_order_details_section | Section Break | Manufacturing |
| column_break_7 | Column Break |  |
| section_break_19 | Section Break | Item Details |
| column_break_22 | Column Break |  |
| section_break_4rxf | Section Break | Quantity |
| column_break_xfhm | Column Break |  |
| subcontracting_section | Section Break | Subcontracting |
| column_break_oqry | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_production_plan_sub_assembly_item_name (name)
- INDEX ix_production_plan_sub_assembly_item_purchase_order (name, purchase_order)
- INDEX ix_production_plan_sub_assembly_item_bom_no (name, bom_no)
- INDEX ix_production_plan_sub_assembly_item_parent_item_code (name, parent_item_code)
- INDEX ix_production_plan_sub_assembly_item_uom (name, uom)
- INDEX ix_production_plan_sub_assembly_item_stock_uom (name, stock_uom)
- INDEX ix_production_plan_sub_assembly_item_production_item (name, production_item)
- INDEX ix_production_plan_sub_assembly_item_fg_warehouse (name, fg_warehouse)
- INDEX ix_production_plan_sub_assembly_item_supplier (name, supplier)
- INDEX ix_production_plan_sub_assembly_item_sales_order (name, sales_order)

---

7.45 sales_forecast_item

Description: Sales Forecast Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\sales_forecast_item\sales_forecast_item.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=2; read_only=1} |
| item_name | VARCHAR(140) | Item Name {columns=2; fetch_from=item_code.item_name; fetch_if_empty=1; read_only=1} |
| uom | VARCHAR(140) | FK → uom {columns=2; fetch_from=item_code.sales_uom; fetch_if_empty=1; read_only=1} |
| delivery_date | DATE | Delivery Date {columns=2; read_only=1} |
| demand_qty | DECIMAL(18,6) | Demand Qty {columns=3; non_negative=1} |
| warehouse | VARCHAR(140) | FK → warehouse {columns=2; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sales_forecast_item_name (name)
- INDEX ix_sales_forecast_item_item_code (name, item_code)
- INDEX ix_sales_forecast_item_uom (name, uom)
- INDEX ix_sales_forecast_item_warehouse (name, warehouse)

---

7.46 sub_operation

Description: Sub Operation — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\sub_operation\sub_operation.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operation | VARCHAR(140) NOT NULL | FK → operation |
| time_in_mins | DECIMAL(18,6) | Time in mins; default 0 {non_negative=1} |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_sub_operation_name (name)
- INDEX ix_sub_operation_operation (name, operation)

---

7.47 work_order_additional_item

Description: Work Order Additional Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\work_order_additional_item\work_order_additional_item.py`
- class members (7): get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], db_insert [method (not ported)], load_from_db [method (not ported)], db_update [method (not ported)], delete [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `is_virtual`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item |
| secondary_item_type | VARCHAR(140) | Type |
| qty | DECIMAL(18,6) | Qty |
| uom | VARCHAR(140) | FK → uom |
| amount | DECIMAL(18,6) | Amount |
| rate | DECIMAL(18,6) | Rate |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_lrsc | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_work_order_additional_item_name (name)
- INDEX ix_work_order_additional_item_item_code (name, item_code)
- INDEX ix_work_order_additional_item_uom (name, uom)

---

7.48 work_order_item

Description: Work Order Item — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\work_order_item\work_order_item.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operation | VARCHAR(140) | FK → operation |
| item_code | VARCHAR(140) | FK → item {search_index=1} |
| source_warehouse | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1; link_filters=[["Warehouse","disabled","=",0],["Warehouse","is_group","=",0]]; read_only_depends_on=eval:parent.subcontracting_inward_order && doc.is_customer_provided_item} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| description | TEXT | Description {read_only=1} |
| required_qty | DECIMAL(18,6) | Required Qty |
| transferred_qty | DECIMAL(18,6) | Transferred Qty {depends_on=eval:!parent.skip_transfer; read_only=1} |
| requested_qty | DECIMAL(18,6) | Requested Qty {depends_on=eval:!parent.skip_transfer; no_copy=1; read_only=1} |
| picked_qty | DECIMAL(18,6) | Picked Qty {depends_on=eval:!parent.skip_transfer; no_copy=1; read_only=1} |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!parent.subcontracting_inward_order} |
| include_item_in_manufacturing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| consumed_qty | DECIMAL(18,6) | Consumed Qty {columns=1; depends_on=eval:!parent.skip_transfer; read_only=1} |
| available_qty_at_source_warehouse | DECIMAL(18,6) | Available Qty at Source Warehouse {read_only=1} |
| available_qty_at_wip_warehouse | DECIMAL(18,6) | Available Qty at WIP Warehouse {read_only=1} |
| rate | DECIMAL(18,6) | Rate {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty  {columns=1; read_only=1} |
| subcontracted_qty | DECIMAL(18,6) | Subcontracted Qty {no_copy=1; non_negative=1; read_only=1} |
| operation_row_id | INT | Operation Row Id {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; read_only=1} |
| stock_reserved_qty | DECIMAL(18,6) | Stock Reserved Qty {no_copy=1; print_hide=1; read_only=1} |
| is_additional_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| voucher_detail_reference | VARCHAR(140) | Voucher Detail Reference {depends_on=is_additional_item; no_copy=1; read_only=1} |
| is_customer_provided_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.is_customer_provided_item; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| qty_section | Section Break | Qty |
| column_break_11 | Column Break |  |
| section_break_idhr | Section Break |  |
| column_break_jash | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_work_order_item_name (name)
- INDEX ix_work_order_item_operation (name, operation)
- INDEX ix_work_order_item_item_code (name, item_code)
- INDEX ix_work_order_item_item_code_search (item_code)
- INDEX ix_work_order_item_source_warehouse (name, source_warehouse)
- INDEX ix_work_order_item_stock_uom (name, stock_uom)

---

7.49 work_order_operation

Description: Work Order Operation — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\work_order_operation\work_order_operation.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operation | VARCHAR(140) NOT NULL | FK → operation {columns=2; oldfieldname=operation_no; oldfieldtype=Data} |
| bom | VARCHAR(140) | FK → bom {columns=2; no_copy=1; print_hide=1} |
| bom_operation | VARCHAR(140) | BOM Operation {print_hide=1; read_only=1} |
| description | TEXT | Operation Description {oldfieldname=opn_description; oldfieldtype=Text} |
| completed_qty | DECIMAL(18,6) | Operation completed for how many finished goods? {columns=1; no_copy=1} |
| status | VARCHAR(140) | one of: Pending, Work in Progress, Completed; default Pending {columns=1; no_copy=1} |
| workstation | VARCHAR(140) | FK → workstation {columns=1; oldfieldname=workstation; oldfieldtype=Link} |
| planned_start_time | DATETIME(6) | Planned Start Time {no_copy=1; read_only=1} |
| planned_end_time | DATETIME(6) | Planned End Time {no_copy=1; read_only=1} |
| time_in_mins | DECIMAL(18,6) NOT NULL | In Minutes {columns=1; oldfieldname=time_in_mins; oldfieldtype=Currency} |
| hour_rate | DECIMAL(18,6) | Hour Rate {oldfieldname=hour_rate; oldfieldtype=Currency; read_only=1} |
| planned_operating_cost | DECIMAL(18,6) | Planned Operating Cost {read_only=1} |
| actual_start_time | DATETIME(6) | Updated via 'Time Log' (In Minutes) {no_copy=1; read_only=1} |
| actual_end_time | DATETIME(6) | Updated via 'Time Log' (In Minutes) {no_copy=1; read_only=1} |
| actual_operation_time | DECIMAL(18,6) | Updated via 'Time Log' (In Minutes) {no_copy=1; read_only=1} |
| actual_operating_cost | DECIMAL(18,6) | (Hour Rate / 60) * Actual Operation Time {no_copy=1; read_only=1} |
| batch_size | DECIMAL(18,6) | default 1 {non_negative=1} |
| sequence_id | INT | Sequence ID {non_negative=1; print_hide=1} |
| workstation_type | VARCHAR(140) | FK → workstation_type |
| process_loss_qty | DECIMAL(18,6) | Process Loss Qty {columns=2; no_copy=1; read_only=1} |
| bom_no | VARCHAR(140) | FK → bom {read_only=1} |
| finished_good | VARCHAR(140) | FK → item {read_only=1} |
| output_qty | DECIMAL(18,6) | Quantity of the output item this operation makes for the whole Work Order {non_negative=1; read_only=1} |
| wip_warehouse | VARCHAR(140) | FK → warehouse {columns=1} |
| fg_warehouse | VARCHAR(140) | FK → warehouse {columns=2} |
| source_warehouse | VARCHAR(140) | FK → warehouse {columns=2} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| skip_material_transfer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| backflush_from_wip_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| batch_split | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| weight_per_piece | DECIMAL(18,6) | Weight Per Piece {depends_on=eval:doc.batch_split; read_only=1} |
| quality_inspection_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| pending_qty | DECIMAL(18,6) | Pending Qty {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| details | Section Break |  |
| estimated_time_and_cost | Section Break | Estimated Time and Cost |
| column_break_10 | Column Break |  |
| section_break_9 | Section Break | Actual Time and Cost |
| column_break_11 | Column Break |  |
| column_break_4 | Column Break |  |
| section_break_10 | Section Break |  |
| section_break_insy | Section Break |  |
| column_break_vjih | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_work_order_operation_name (name)
- INDEX ix_work_order_operation_operation (name, operation)
- INDEX ix_work_order_operation_bom (name, bom)
- INDEX ix_work_order_operation_workstation (name, workstation)
- INDEX ix_work_order_operation_workstation_type (name, workstation_type)
- INDEX ix_work_order_operation_bom_no (name, bom_no)
- INDEX ix_work_order_operation_finished_good (name, finished_good)
- INDEX ix_work_order_operation_wip_warehouse (name, wip_warehouse)
- INDEX ix_work_order_operation_fg_warehouse (name, fg_warehouse)
- INDEX ix_work_order_operation_source_warehouse (name, source_warehouse)

---

7.50 workstation_cost

Description: Workstation Cost — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation_cost\workstation_cost.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| operating_cost | DECIMAL(18,6) NOT NULL | Operating Cost |
| operating_component | VARCHAR(140) NOT NULL | FK → workstation_operating_component |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_cost_name (name)
- INDEX ix_workstation_cost_operating_component (name, operating_component)

---

7.51 workstation_operating_component_account

Description: Workstation Operating Component Account — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation_operating_component_account\workstation_operating_component_account.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| expense_account | VARCHAR(140) | FK → account |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_operating_component_account_name (name)
- INDEX ix_workstation_operating_component_account_company (name, company)
- INDEX ix_workstation_operating_component_account_expense_account (name, expense_account)

---

7.52 workstation_type_shape

Description: Workstation Type Shape — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation_type_shape\workstation_type_shape.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| shape | VARCHAR(140) NOT NULL | one of: Box, Tank, Open Tank, Band, Agitator, Steam, Bubbles, Fizz, Flow Strip; default Box {columns=2} |
| finish | VARCHAR(140) | one of: , Steel, Dark, Plate, Product, Heat, Red, Amber, Cream, Blue, Green, Violet, Gray; Product takes the colour of the batch. Heat flashes red and amber while the machine works. {columns=2; depends_on=eval:!["Agitator", "Bubbles", "Fizz"].includes(doc.shape); show_description_on_click=1} |
| x | DECIMAL(18,6) | Distance from the machine centre, from left to right. {columns=1; show_description_on_click=1} |
| y | DECIMAL(18,6) | Distance from the machine centre, from back to front. {columns=1; show_description_on_click=1} |
| z | DECIMAL(18,6) | Height of the bottom of the shape above the floor. {columns=1; show_description_on_click=1} |
| width | DECIMAL(18,6) | Width {depends_on=eval:["Box", "Flow Strip"].includes(doc.shape); non_negative=1} |
| depth | DECIMAL(18,6) | Depth {depends_on=eval:["Box", "Flow Strip"].includes(doc.shape); non_negative=1} |
| radius | DECIMAL(18,6) | Radius {depends_on=eval:["Tank", "Open Tank", "Band", "Agitator", "Fizz"].includes(doc.shape); non_negative=1} |
| height | DECIMAL(18,6) | Height {depends_on=eval:["Box", "Tank", "Open Tank", "Band", "Bubbles", "Fizz"].includes(doc.shape); non_negative=1} |
| shows_level | TINYINT(1) NOT NULL DEFAULT 0 | Fill the tank up to the batch level.; default 1 {depends_on=eval:["Tank", "Open Tank"].includes(doc.shape); show_description_on_click=1} |
| is_small | TINYINT(1) NOT NULL DEFAULT 0 | Draw a small steam plume.; default 0 {depends_on=eval:doc.shape === "Steam"; show_description_on_click=1} |
| shakes | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_size | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_type_shape_name (name)

---

7.53 workstation_working_hour

Description: Workstation Working Hour — child table rows embedded in parent documents. Served by the `manufacturing` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\manufacturing\doctype\workstation_working_hour\workstation_working_hour.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| start_time | TIME NOT NULL | Start Time |
| end_time | TIME NOT NULL | End Time |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| hours | DECIMAL(18,6) | Hours {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_workstation_working_hour_name (name)

---
