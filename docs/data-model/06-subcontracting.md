# SECTION 6: SUBCONTRACTING — Data Model

> ERPNext-MERN · 13 tables (4 standalone + 9 child)

6.1 subcontracting_bom

Description: Subcontracting BOM — The materials a subcontractor uses to make an item for you.. Served by the `buying` microservice. Naming: format:SB-{####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_bom\subcontracting_bom.py` (+ test file)
- class members (8): validate [ported], before_save [pending], validate_finished_good [method (not ported)], validate_finished_good_bom [method (not ported)], validate_service_item [method (not ported)], validate_quantities [method (not ported)], validate_is_active [method (not ported)], set_conversion_factor [method (not ported)]
- whitelisted server methods (2): get_subcontracting_boms_for_finished_goods, get_subcontracting_boms_for_service_item
- module functions (7): get_finished_good_bom, get_applicable_bom_items, finished_good_bom_query, check_order_read_permission, sync_service_and_finished_good_qty, sync_row_qty, has_qty_changed

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=format:SB-{####} · `default_view`=List · `description`=The materials a subcontractor uses to make an item for you. · `editable_grid`=1 · `icon`=list-tree · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (7 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase User |  |  |  |  |  | 1 | 1 |  |  |
| Stock Manager |  |  |  |  |  | 1 | 1 |  |  |
| Stock User |  |  |  |  |  | 1 | 1 |  |  |
| Manufacturing User |  |  |  |  |  | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_preview=1; in_standard_filter=1; print_hide=1} |
| finished_good | VARCHAR(140) NOT NULL | FK → item {in_preview=1; in_standard_filter=1; search_index=1; set_only_once=1} |
| finished_good_qty | DECIMAL(18,6) NOT NULL | default 1 {non_negative=1} |
| finished_good_bom | VARCHAR(140) NOT NULL | FK → bom {fetch_from=finished_good.default_bom; fetch_if_empty=1; in_preview=1; in_standard_filter=1; search_index=1} |
| service_item | VARCHAR(140) NOT NULL | FK → item {in_preview=1; in_standard_filter=1; search_index=1} |
| service_item_qty | DECIMAL(18,6) NOT NULL | default 1 {non_negative=1} |
| service_item_uom | VARCHAR(140) NOT NULL | FK → uom {fetch_from=service_item.stock_uom; fetch_if_empty=1} |
| conversion_factor | DECIMAL(18,6) | Service Item Qty / Finished Good Qty {precision=9; read_only=1} |
| finished_good_uom | VARCHAR(140) | FK → uom {fetch_from=finished_good.stock_uom; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_dsjm | Section Break |  |
| section_break_qdw9 | Section Break |  |
| column_break_quoy | Column Break |  |
| column_break_uzmw | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_bom_name (name)
- INDEX ix_subcontracting_bom_finished_good (name, finished_good)
- INDEX ix_subcontracting_bom_finished_good_search (finished_good)
- INDEX ix_subcontracting_bom_finished_good_bom (name, finished_good_bom)
- INDEX ix_subcontracting_bom_finished_good_bom_search (finished_good_bom)
- INDEX ix_subcontracting_bom_service_item (name, service_item)
- INDEX ix_subcontracting_bom_service_item_search (service_item)
- INDEX ix_subcontracting_bom_service_item_uom (name, service_item_uom)
- INDEX ix_subcontracting_bom_finished_good_uom (name, finished_good_uom)

---

6.2 subcontracting_inward_order

Description: Subcontracting Inward Order — An order to make items for a customer from materials they send.. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_inward_order\subcontracting_inward_order.py` (+ test file)
- class members (25): onload [pending], before_validate [pending], validate [ported], on_submit [pending], on_cancel [pending], update_status [method (not ported)], update_subcontracted_quantity_in_so [method (not ported)], set_subcontracting_conversion_factor [method (not ported)], validate_customer_warehouse [method (not ported)], validate_with_previous_doc [method (not ported)], validate_service_items [method (not ported)], populate_items_table [method (not ported)], get_sales_order_items [method (not ported)], validate_customer_provided_items [method (not ported)], set_is_customer_provided_item [method (not ported)], make_work_order [method (not ported)], get_production_items [method (not ported)], get_pending_work_order_qty [method (not ported)], create_work_order [method (not ported)], show_list_created_message [method (not ported)], make_rm_stock_entry_inward [method (not ported)], make_rm_return [method (not ported)], make_subcontracting_delivery [method (not ported)], make_subcontracting_return [method (not ported)], get_delivery_accounts [method (not ported)]
- whitelisted server methods (1): update_subcontracting_inward_order_status
- module functions (1): set_subcontracting_inward_order_status

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=An order to make items for a customer from materials they send. · `document_type`=Document · `grid_page_length`=50 · `icon`=package-plus · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, transaction_date, customer · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name · `track_changes`=1

Permissions (4 rows):

| Role | email | export | print | read | report | share | cancel | create | delete | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: SCI-ORD-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| sales_order | VARCHAR(140) NOT NULL | FK → sales_order |
| customer | VARCHAR(140) NOT NULL | FK → customer {bold=1; in_global_search=1; in_standard_filter=1; print_hide=1; read_only=1; search_index=1} |
| customer_name | VARCHAR(140) NOT NULL | Customer Name {bold=1; fetch_from=customer.customer_name; in_global_search=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; print_hide=1; remember_last_selected_value=1} |
| transaction_date | DATE NOT NULL | default Today {fetch_from=sales_order.transaction_date; fetch_if_empty=1; search_index=1} |
| amended_from | VARCHAR(140) | FK → subcontracting_inward_order {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| items | Table | Child rows → `subcontracting_inward_order_item` {allow_bulk_edit=1; depends_on=sales_order} |
| service_items | Table | Child rows → `subcontracting_inward_order_service_item` {read_only=1} |
| received_items | Table | Child rows → `subcontracting_inward_order_received_item` {no_copy=1; print_hide=1; read_only=1} |
| status | VARCHAR(140) NOT NULL | one of: Draft, Open, Ongoing, Produced, Delivered, Returned, Cancelled, Closed; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| per_delivered | DECIMAL(18,6) | % Delivered {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| per_produced | DECIMAL(18,6) | % Produced {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| per_process_loss | DECIMAL(18,6) | % Process Loss {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| set_delivery_warehouse | VARCHAR(140) | FK → warehouse {no_copy=1} |
| customer_warehouse | VARCHAR(140) NOT NULL | FK → warehouse |
| per_returned | DECIMAL(18,6) | % Returned {no_copy=1; print_hide=1; read_only=1} |
| per_raw_material_returned | DECIMAL(18,6) | % Raw Material Returned {no_copy=1; print_hide=1; read_only=1} |
| per_raw_material_received | DECIMAL(18,6) | % Raw Material Received {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| currency | VARCHAR(140) | FK → currency {fetch_from=customer.default_currency; read_only=1} |
| secondary_items | Table | Child rows → `subcontracting_inward_order_secondary_item` {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_7 | Column Break |  |
| service_items_section | Section Break | Service Items |
| raw_materials_received_section | Section Break | Raw Materials Required |
| order_status_section | Section Break | Order Status |
| column_break_39 | Column Break |  |
| tab_other_info | Tab Break | Other Info |
| tab_connections | Tab Break | Connections |
| items_section | Section Break | Items |
| scrap_items_generated_section | Section Break | Secondary Items Generated |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_inward_order_name (name)
- INDEX ix_subcontracting_inward_order_sales_order (name, sales_order)
- INDEX ix_subcontracting_inward_order_customer (name, customer)
- INDEX ix_subcontracting_inward_order_customer_search (customer)
- INDEX ix_subcontracting_inward_order_company (name, company)
- INDEX ix_subcontracting_inward_order_transaction_date_search (transaction_date)
- INDEX ix_subcontracting_inward_order_amended_from (name, amended_from)
- INDEX ix_subcontracting_inward_order_status_search (status)
- INDEX ix_subcontracting_inward_order_set_delivery_warehouse (name, set_delivery_warehouse)
- INDEX ix_subcontracting_inward_order_customer_warehouse (name, customer_warehouse)
- INDEX ix_subcontracting_inward_order_currency (name, currency)

---

6.3 subcontracting_order

Description: Subcontracting Order — An order for a subcontractor to make items from your materials.. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_order\subcontracting_order.py` (+ test file)
- class members (36): onload [pending], before_validate [pending], validate [ported], on_submit [pending], on_cancel [pending], validate_with_previous_doc [method (not ported)], get_purchase_order_items [method (not ported)], set_subcontracting_conversion_factor [method (not ported)], validate_purchase_order_for_subcontracting [method (not ported)], validate_service_items [method (not ported)], validate_header_with_purchase_order [method (not ported)], validate_rows_with_purchase_order [method (not ported)], validate_purchase_order_rows_are_open [method (not ported)], validate_supplied_items [method (not ported)], set_missing_values [method (not ported)], set_service_item_base_amounts [method (not ported)], calculate_service_costs [method (not ported)], calculate_supplied_items_qty_and_amount [method (not ported)], calculate_items_qty_and_amount [method (not ported)], update_ordered_qty_for_subcontracting [method (not ported)], update_reserved_qty_for_subcontracting [method (not ported)], update_subcontracted_qty_in_work_orders [method (not ported)], get_service_purchase_order_items [method (not ported)], populate_items_table [method (not ported)], update_status [method (not ported)], get_transfer_status [method (not ported)], update_subcontracted_quantity_in_po [method (not ported)], get_raw_material_qty_at_supplier [method (not ported)], reserve_raw_materials [method (not ported)], make_raw_material_reservations [method (not ported)], get_unreserved_qty [method (not ported)], release_stock_reservations [method (not ported)], release_unused_reserved_qty [method (not ported)], cancel_stock_reservation_entries [method (not ported)], whole_loss_on [method (not ported)], update_item [method (not ported)]
- whitelisted server methods (2): make_subcontracting_receipt, update_subcontracting_order_status
- module functions (6): update_subcontracted_qty, get_rm_cost_per_bom_qty, get_finished_good_bom_for_row, get_mapped_process_loss_qty, get_mapped_subcontracting_receipt, set_subcontracting_order_status

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=An order for a subcontractor to make items from your materials. · `document_type`=Document · `icon`=shopping-bag · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, transaction_date, supplier · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=supplier · `title_field`=supplier_name · `track_changes`=1

Permissions (4 rows):

| Role | read | report | amend | cancel | create | delete | email | print | share | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 |  |  |  |  |  |  |  |  |  |  |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager | 1 |  |  |  |  |  |  |  |  |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: SC-ORD-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| purchase_order | VARCHAR(140) NOT NULL | FK → purchase_order |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {bold=1; in_global_search=1; in_standard_filter=1; print_hide=1; search_index=1} |
| supplier_name | VARCHAR(140) NOT NULL | Job Worker Name {bold=1; fetch_from=supplier.supplier_name; in_global_search=1; read_only=1} |
| supplier_warehouse | VARCHAR(140) NOT NULL | FK → warehouse {depends_on=supplier} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; print_hide=1; remember_last_selected_value=1} |
| transaction_date | DATE NOT NULL | default Today {fetch_from=purchase_order.transaction_date; fetch_if_empty=1; search_index=1} |
| schedule_date | DATE | Required By {allow_on_submit=1; fetch_from=purchase_order.schedule_date; fetch_if_empty=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → subcontracting_order {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| supplier_address | VARCHAR(140) | FK → address {fetch_from=supplier.supplier_primary_address; fetch_if_empty=1; print_hide=1} |
| address_display | TEXT | Job Worker Address Details {read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {fetch_from=supplier.supplier_primary_contact; fetch_if_empty=1; print_hide=1} |
| contact_display | TEXT | Contact Name {in_global_search=1; read_only=1} |
| contact_mobile | TEXT | Contact Mobile No {read_only=1} |
| contact_email | TEXT | Contact Email {print_hide=1; read_only=1} |
| shipping_address | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address_display | TEXT | Shipping Address Details {print_hide=1; read_only=1} |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address Details {read_only=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse; Sets 'Warehouse' in each row of the Items table. {depends_on=purchase_order; print_hide=1} |
| items | Table | Child rows → `subcontracting_order_item` {allow_bulk_edit=1; depends_on=purchase_order} |
| total_qty | DECIMAL(18,6) | Total Quantity {depends_on=purchase_order; read_only=1} |
| total | DECIMAL(18,6) | Total {depends_on=purchase_order; read_only=1} |
| service_items | Table | Child rows → `subcontracting_order_service_item` {read_only=1} |
| set_reserve_warehouse | VARCHAR(140) | FK → warehouse; Sets 'Reserve Warehouse' in each row of the Supplied Items table. {depends_on=supplied_items} |
| supplied_items | Table | Child rows → `subcontracting_order_supplied_item` {no_copy=1; print_hide=1; read_only=1} |
| additional_costs | Table | Child rows → `landed_cost_taxes_and_charges` |
| total_additional_costs | DECIMAL(18,6) | Total Additional Costs {print_hide_if_no_value=1; read_only=1} |
| status | VARCHAR(140) NOT NULL | one of: Draft, Open, Partially Received, Completed, Material Transferred, Partial Material Transferred, Cancelled, Closed; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| per_received | DECIMAL(18,6) | % Received {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; print_hide=1; report_hide=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; print_hide=1} |
| distribute_additional_costs_based_on | VARCHAR(140) | one of: Qty, Amount; default Qty |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| supplier_currency | VARCHAR(140) | FK → currency {fetch_from=purchase_order.currency; no_copy=1; read_only=1} |
| conversion_rate | DECIMAL(18,6) | default 1 {fetch_from=purchase_order.conversion_rate; no_copy=1; precision=9; read_only=1} |
| reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; show_on_timeline=1} |
| production_plan | VARCHAR(140) | Production Plan {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (18) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_7 | Column Break |  |
| tab_address_and_contact | Tab Break | Address and Contact |
| column_break_19 | Column Break |  |
| section_break_24 | Section Break |  |
| column_break_25 | Column Break |  |
| section_break_32 | Section Break |  |
| column_break_29 | Column Break |  |
| service_items_section | Section Break | Service Items |
| raw_materials_supplied_section | Section Break | Raw Materials Supplied |
| tab_additional_costs | Tab Break | Additional Costs |
| order_status_section | Section Break | Order Status |
| column_break_39 | Column Break |  |
| printing_settings_section | Section Break | Printing Settings |
| column_break_43 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| tab_other_info | Tab Break | Other Info |
| tab_connections | Tab Break | Connections |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_order_name (name)
- INDEX ix_subcontracting_order_purchase_order (name, purchase_order)
- INDEX ix_subcontracting_order_supplier (name, supplier)
- INDEX ix_subcontracting_order_supplier_search (supplier)
- INDEX ix_subcontracting_order_supplier_warehouse (name, supplier_warehouse)
- INDEX ix_subcontracting_order_company (name, company)
- INDEX ix_subcontracting_order_transaction_date_search (transaction_date)
- INDEX ix_subcontracting_order_amended_from (name, amended_from)
- INDEX ix_subcontracting_order_supplier_address (name, supplier_address)
- INDEX ix_subcontracting_order_contact_person (name, contact_person)
- INDEX ix_subcontracting_order_shipping_address (name, shipping_address)
- INDEX ix_subcontracting_order_billing_address (name, billing_address)
- INDEX ix_subcontracting_order_set_warehouse (name, set_warehouse)
- INDEX ix_subcontracting_order_set_reserve_warehouse (name, set_reserve_warehouse)
- INDEX ix_subcontracting_order_status_search (status)
- INDEX ix_subcontracting_order_select_print_heading (name, select_print_heading)
- INDEX ix_subcontracting_order_letter_head (name, letter_head)
- INDEX ix_subcontracting_order_cost_center (name, cost_center)
- INDEX ix_subcontracting_order_project (name, project)
- INDEX ix_subcontracting_order_supplier_currency (name, supplier_currency)

---

6.4 subcontracting_receipt

Description: Subcontracting Receipt — Items received from a subcontractor.. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_receipt\subcontracting_receipt.py` (+ test file)
- class members (78): __init__ [method (not ported)], onload [pending], has_rejected_qty_to_return [method (not ported)], before_validate [pending], set_items_accounting_defaults [method (not ported)], validate [ported], validate_purchase_orders_share_terms [method (not ported)], validate_return_supplier_warehouse [method (not ported)], validate_with_previous_doc [method (not ported)], on_submit [pending], validate_consumed_batches [method (not ported)], on_update [pending], on_cancel [pending], reset_raw_materials [method (not ported)], validate_closed_subcontracting_order [method (not ported)], update_production_plan_received_qty [method (not ported)], update_job_card [method (not ported)], set_service_expense_account [method (not ported)], set_expense_account_for_subcontracted_items [method (not ported)], get_manufactured_qty [method (not ported)], validate_items_qty [method (not ported)], set_items_bom [method (not ported)], set_items_received_qty [method (not ported)], set_items_cost_center [method (not ported)], set_supplied_items_cost_center [method (not ported)], set_supplied_items_inventory_dimensions [method (not ported)], set_supplied_items_expense_account [method (not ported)], save_inventory_dimensions [method (not ported)], reset_supplied_items [method (not ported)], get_secondary_items [method (not ported)], get_returned_receipt_rows [method (not ported)], link_returned_secondary_items [method (not ported)], pair_legacy_secondary_rows [method (not ported)], set_remaining_secondary_qty [method (not ported)], remove_returned_secondary_rows_without_qty [method (not ported)], returns_last_finished_goods [method (not ported)], calculate_percentage_secondary_rows [method (not ported)], get_returned_allocated_per [method (not ported)], get_cost_allocation_map [method (not ported)], get_secondary_item_valuation_rate [method (not ported)], get_valuation_rate_at_posting [method (not ported)], add_secondary_items_of_fg_row [method (not ported)], append_secondary_item [method (not ported)], get_secondary_qty [method (not ported)], get_secondary_item_rate [method (not ported)], get_percentage_secondary_rate [method (not ported)], remove_secondary_items [method (not ported)], set_missing_values [method (not ported)], set_additional_costs_and_amounts [method (not ported)], set_additional_costs [method (not ported)], set_work_order_costs [method (not ported)], get_final_operation_work_orders [method (not ported)], get_final_operation_qty [method (not ported)], validate_order_costs_are_not_repeated [method (not ported)], set_order_additional_costs [method (not ported)], get_order_costs_left [method (not ported)], get_order_costs_taken_by_unlinked_receipts [method (not ported)], get_order_additional_cost_shares [method (not ported)], set_additional_costs_for_return [method (not ported)], get_order_costs_kept_by_return [method (not ported)], get_amount_for_costing [method (not ported)], set_additional_costs_base_amount [method (not ported)], set_available_qty_for_consumption [method (not ported)], get_order_supplied_items [method (not ported)], calculate_items_qty_and_amount [method (not ported)], get_invoice_differences [method (not ported)], get_returned_costs [method (not ported)], get_received_qty_ratios_for_return [method (not ported)], validate_secondary_items [method (not ported)], validate_accepted_warehouse [method (not ported)], validate_bom_required_qty [method (not ported)], get_rm_wise_required_qty [method (not ported)], get_rm_wise_consumed_qty [method (not ported)], update_status_updater_args [method (not ported)], update_status [method (not ported)], get_gl_entries [method (not ported)], auto_create_purchase_receipt [method (not ported)], has_reserved_stock [method (not ported)]

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Items received from a subcontractor. · `document_type`=Document · `editable_grid`=1 · `icon`=package-check · `in_create`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, posting_date, supplier · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=supplier · `title_field`=supplier_name · `track_changes`=1

Permissions (5 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  |  |  |  |  | 1 | 1 |  |  |  |  |
| Stock Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-SCR-.YYYY.-, MAT-SCR-RET-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {bold=1; in_global_search=1; print_hide=1; print_width=150px; search_index=1; width=150px} |
| supplier_name | VARCHAR(140) | Job Worker Name {bold=1; depends_on=supplier; fetch_from=supplier.supplier_name; in_global_search=1; read_only=1} |
| posting_date | DATE NOT NULL | default Today {no_copy=1; print_width=100px; read_only_depends_on=eval: !doc.set_posting_time; search_index=1; width=100px} |
| posting_time | TIME NOT NULL | Time at which materials were received; default Now {no_copy=1; print_hide=1; print_width=100px; read_only_depends_on=eval: !doc.set_posting_time; width=100px} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; print_hide=1; print_width=150px; remember_last_selected_value=1; width=150px} |
| supplier_address | VARCHAR(140) | FK → address {print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_display | TEXT | Contact {in_global_search=1; read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| contact_email | TEXT | Contact Email {print_hide=1; read_only=1} |
| shipping_address | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address_display | TEXT | Shipping Address {print_hide=1; read_only=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse; Sets 'Accepted Warehouse' in each row of the Items table. {print_hide=1} |
| rejected_warehouse | VARCHAR(140) | FK → warehouse; Sets 'Rejected Warehouse' in each row of the Items table. {depends_on=eval: !doc.is_return; ignore_user_permissions=1; no_copy=1; print_hide=1} |
| supplier_warehouse | VARCHAR(140) | FK → warehouse {no_copy=1; print_hide=1; print_width=50px; read_only_depends_on=eval:doc.is_return; width=50px} |
| items | Table | Child rows → `subcontracting_receipt_item` {allow_bulk_edit=1} |
| supplied_items | Table | Child rows → `subcontracting_receipt_supplied_item` {no_copy=1; print_hide=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| in_words | VARCHAR(140) | In Words {length=240; print_hide=1; read_only=1} |
| bill_no | VARCHAR(140) | Bill No {print_hide=1} |
| bill_date | DATE | Bill Date {print_hide=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Completed, Return, Return Issued, Cancelled, Closed; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| amended_from | VARCHAR(140) | FK → subcontracting_receipt {ignore_user_permissions=1; no_copy=1; print_hide=1; print_width=150px; read_only=1; width=150px} |
| range | VARCHAR(140) | Range {print_hide=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; print_hide=1; report_hide=1} |
| language | VARCHAR(140) | Print Language {read_only=1} |
| instructions | TEXT | Instructions |
| remarks | TEXT | Remarks {print_hide=1} |
| transporter_name | VARCHAR(140) | Transporter Name |
| lr_no | VARCHAR(140) | Vehicle Number {no_copy=1; print_width=100px; width=100px} |
| lr_date | DATE | Vehicle Date {no_copy=1; print_width=100px; width=100px} |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address {read_only=1} |
| represents_company | VARCHAR(140) | FK → company {fetch_from=supplier.represents_company; ignore_user_permissions=1; read_only=1} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| return_against | VARCHAR(140) | FK → subcontracting_receipt {depends_on=is_return; no_copy=1; print_hide=1; read_only=1} |
| per_returned | DECIMAL(18,6) | % Returned {depends_on=eval:(!doc.__islocal && doc.is_return==0); no_copy=1; print_hide=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| distribute_additional_costs_based_on | VARCHAR(140) | one of: Qty, Amount; default Qty |
| additional_costs | Table | Child rows → `landed_cost_taxes_and_charges` |
| total_additional_costs | DECIMAL(18,6) | Total Additional Costs {print_hide_if_no_value=1; read_only=1} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; print_hide=1} |
| supplier_delivery_note | VARCHAR(140) | Job Worker Delivery Note |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (30) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break1 | Column Break |  |
| tab_addresses | Tab Break | Address and Contact |
| col_break_address | Column Break |  |
| sec_warehouse | Section Break |  |
| col_break_warehouse | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| get_current_stock | Button | Get Current Stock |
| raw_material_details | Section Break | Raw Materials Consumed |
| section_break0 | Section Break |  |
| column_break_27 | Column Break |  |
| section_break_46 | Section Break |  |
| more_info | Section Break | More Information |
| column_break4 | Column Break |  |
| subscription_detail | Section Break | Auto Repeat Detail |
| printing_settings | Section Break | Printing Settings |
| column_break_97 | Column Break |  |
| other_details | HTML | Other Details |
| transporter_info | Section Break | Transporter Details |
| column_break5 | Column Break |  |
| column_break_39 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions  |
| dimension_col_break | Column Break |  |
| tab_additional_costs | Tab Break | Additional Costs |
| raw_materials_consumed_section | Section Break | Raw Materials Actions |
| reset_raw_materials_table | Button | Reset Raw Materials Table |
| column_break_uinr | Column Break |  |
| tab_other_info | Tab Break | Other Info |
| order_status_section | Section Break | Order Status |
| tab_connections | Tab Break | Connections |
| get_secondary_items | Button | Get Secondary Items |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_receipt_name (name)
- INDEX ix_subcontracting_receipt_supplier (name, supplier)
- INDEX ix_subcontracting_receipt_supplier_search (supplier)
- INDEX ix_subcontracting_receipt_posting_date_search (posting_date)
- INDEX ix_subcontracting_receipt_company (name, company)
- INDEX ix_subcontracting_receipt_supplier_address (name, supplier_address)
- INDEX ix_subcontracting_receipt_contact_person (name, contact_person)
- INDEX ix_subcontracting_receipt_shipping_address (name, shipping_address)
- INDEX ix_subcontracting_receipt_set_warehouse (name, set_warehouse)
- INDEX ix_subcontracting_receipt_rejected_warehouse (name, rejected_warehouse)
- INDEX ix_subcontracting_receipt_supplier_warehouse (name, supplier_warehouse)
- INDEX ix_subcontracting_receipt_status_search (status)
- INDEX ix_subcontracting_receipt_amended_from (name, amended_from)
- INDEX ix_subcontracting_receipt_auto_repeat (name, auto_repeat)
- INDEX ix_subcontracting_receipt_letter_head (name, letter_head)
- INDEX ix_subcontracting_receipt_select_print_heading (name, select_print_heading)
- INDEX ix_subcontracting_receipt_billing_address (name, billing_address)
- INDEX ix_subcontracting_receipt_represents_company (name, represents_company)
- INDEX ix_subcontracting_receipt_return_against (name, return_against)
- INDEX ix_subcontracting_receipt_cost_center (name, cost_center)
- INDEX ix_subcontracting_receipt_project (name, project)

---

## Child Tables

6.5 subcontracting_inward_order_item

Description: Subcontracting Inward Order Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_inward_order_item\subcontracting_inward_order_item.py`
- class members (1): update_manufacturing_qty_fields [method (not ported)]

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_name · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=item_code · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; read_only=1; search_index=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {fetch_from=item_code.item_name; fetch_if_empty=1; in_global_search=1; print_hide=1; read_only=1} |
| qty | DECIMAL(18,6) NOT NULL | default 1 {bold=1; columns=1; non_negative=1; print_width=60px; width=60px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {print_width=100px; read_only=1; width=100px} |
| conversion_factor | DECIMAL(18,6) | default 1 {precision=9; read_only=1} |
| bom | VARCHAR(140) NOT NULL | FK → bom {depends_on=item_code; fetch_from=item_code.default_bom; fetch_if_empty=1; print_hide=1} |
| include_exploded_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| delivered_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| subcontracting_conversion_factor | DECIMAL(18,6) | Subcontracting Conversion Factor {read_only=1} |
| produced_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| process_loss_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| delivery_warehouse | VARCHAR(140) NOT NULL | FK → warehouse {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| column_break_13 | Column Break |  |
| quantity_section | Section Break | Quantity |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_inward_order_item_name (name)
- INDEX ix_subcontracting_inward_order_item_item_code (name, item_code)
- INDEX ix_subcontracting_inward_order_item_item_code_search (item_code)
- INDEX ix_subcontracting_inward_order_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_inward_order_item_bom (name, bom)
- INDEX ix_subcontracting_inward_order_item_sales_order_item_search (sales_order_item)
- INDEX ix_subcontracting_inward_order_item_delivery_warehouse (name, delivery_warehouse)

---

6.6 subcontracting_inward_order_received_item

Description: Subcontracting Inward Order Received Item — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_inward_order_received_item\subcontracting_inward_order_received_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `hide_toolbar`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| main_item_code | VARCHAR(140) NOT NULL | FK → item {columns=2; read_only=1} |
| rm_item_code | VARCHAR(140) NOT NULL | FK → item {columns=2; read_only=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {read_only=1} |
| bom_detail_no | VARCHAR(140) | BOM Detail No {read_only=1} |
| reference_name | VARCHAR(140) NOT NULL | Reference Name {read_only=1} |
| required_qty | DECIMAL(18,6) | default 0 {columns=2; depends_on=eval:doc.required_qty; no_copy=1; non_negative=1; read_only=1} |
| received_qty | DECIMAL(18,6) | default 0 {depends_on=eval:doc.is_customer_provided_item; no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| consumed_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | default 0 {depends_on=eval:doc.is_customer_provided_item; no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| work_order_qty | DECIMAL(18,6) | default 0 {depends_on=eval:!(!doc.is_customer_provided_item && doc.is_additional_item); no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| is_customer_provided_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {no_copy=1; read_only=1} |
| billed_qty | DECIMAL(18,6) | default 0 {depends_on=eval:!doc.is_customer_provided_item; no_copy=1; non_negative=1; read_only=1} |
| is_additional_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| rate | DECIMAL(18,6) | default 0 {mandatory_depends_on=eval:doc.is_customer_provided_item; no_copy=1; non_negative=1; read_only=1; read_only_depends_on=eval:doc.is_customer_provided_item} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| column_break_6 | Column Break |  |
| section_break_13 | Section Break |  |
| column_break_16 | Column Break |  |
| section_break_yhve | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_inward_order_received_item_name (name)
- INDEX ix_subcontracting_inward_order_received_item_main_item_code (name, main_item_code)
- INDEX ix_subcontracting_inward_order_received_item_rm_item_code (name, rm_item_code)
- INDEX ix_subcontracting_inward_order_received_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_inward_order_received_item_warehouse (name, warehouse)

---

6.7 subcontracting_inward_order_secondary_item

Description: Subcontracting Inward Order Secondary Item — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_inward_order_secondary_item\subcontracting_inward_order_secondary_item.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {read_only=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {read_only=1} |
| reference_name | VARCHAR(140) NOT NULL | Reference Name {read_only=1} |
| produced_qty | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1} |
| delivered_qty | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1} |
| fg_item_code | VARCHAR(140) NOT NULL | FK → item {read_only=1} |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {read_only=1} |
| secondary_item_type | VARCHAR(140) NOT NULL | one of: Co-Product, By-Product, Scrap, Additional Finished Good {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_hoxe | Column Break |  |
| column_break_rptg | Column Break |  |
| section_break_gqk9 | Section Break |  |
| column_break_n4xc | Column Break |  |
| column_break_jkzt | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_inward_order_secondary_item_name (name)
- INDEX ix_subcontracting_inward_order_secondary_item_item_code (name, item_code)
- INDEX ix_subcontracting_inward_order_secondary_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_inward_order_secondary_item_fg_item_code (name, fg_item_code)
- INDEX ix_subcontracting_inward_order_secondary_item_warehouse (name, warehouse)

---

6.8 subcontracting_inward_order_service_item

Description: Subcontracting Inward Order Service Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_inward_order_service_item\subcontracting_inward_order_service_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_name · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; search_index=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {fetch_from=item_code.item_name; in_global_search=1; print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {bold=1; columns=1; print_width=60px; width=60px} |
| rate | DECIMAL(18,6) NOT NULL | Rate {bold=1; columns=2; fetch_from=item_code.standard_rate; fetch_if_empty=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {columns=2; read_only=1} |
| fg_item | VARCHAR(140) NOT NULL | FK → item |
| fg_item_qty | DECIMAL(18,6) NOT NULL | default 1 |
| sales_order_item | VARCHAR(140) | Sales Order Item {read_only=1; search_index=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_6 | Column Break |  |
| section_break_10 | Section Break |  |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_inward_order_service_item_name (name)
- INDEX ix_subcontracting_inward_order_service_item_item_code (name, item_code)
- INDEX ix_subcontracting_inward_order_service_item_item_code_search (item_code)
- INDEX ix_subcontracting_inward_order_service_item_fg_item (name, fg_item)
- INDEX ix_subcontracting_inward_order_service_item_sales_order_item_search (sales_order_item)
- INDEX ix_subcontracting_inward_order_service_item_uom (name, uom)

---

6.9 subcontracting_order_item

Description: Subcontracting Order Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_order_item\subcontracting_order_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; read_only=1; search_index=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {fetch_from=item_code.item_name; fetch_if_empty=1; in_global_search=1; print_hide=1} |
| schedule_date | DATE | Required By {bold=1; columns=2; print_hide=1; read_only=1} |
| expected_delivery_date | DATE | Expected Delivery Date {allow_on_submit=1; bold=1; search_index=1} |
| description | TEXT | Description {fetch_from=item_code.description; fetch_if_empty=1; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | default 1 {bold=1; columns=1; non_negative=1; print_width=60px; width=60px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {print_width=100px; read_only=1; width=100px} |
| conversion_factor | DECIMAL(18,6) | default 1 {precision=9; read_only=1} |
| rate | DECIMAL(18,6) NOT NULL | Rate {bold=1; columns=2; fetch_from=item_code.standard_rate; fetch_if_empty=1; read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {columns=2; read_only=1} |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {print_hide=1} |
| expense_account | VARCHAR(140) | FK → account {print_hide=1} |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number |
| bom | VARCHAR(140) NOT NULL | FK → bom {depends_on=item_code; fetch_from=item_code.default_bom; fetch_if_empty=1; print_hide=1} |
| include_exploded_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| service_cost_per_qty | DECIMAL(18,6) NOT NULL | Service Cost Per Qty {read_only=1} |
| additional_cost_per_qty | DECIMAL(18,6) | default 0 {read_only=1} |
| rm_cost_per_qty | DECIMAL(18,6) | Raw Material Cost Per Qty {no_copy=1; read_only=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; print_hide=1} |
| received_qty | DECIMAL(18,6) | Received Qty {depends_on=received_qty; no_copy=1; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty {depends_on=returned_qty; no_copy=1; print_hide=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| material_request | VARCHAR(140) | FK → material_request {no_copy=1; read_only=1; search_index=1} |
| material_request_item | VARCHAR(140) | Material Request Item {no_copy=1; read_only=1; search_index=1} |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {no_copy=1; read_only=1; search_index=1} |
| job_card | VARCHAR(140) | FK → job_card {read_only=1} |
| subcontracting_conversion_factor | DECIMAL(18,6) | Subcontracting Conversion Factor {read_only=1} |
| production_plan_sub_assembly_item | VARCHAR(140) | Production Plan Sub Assembly Item {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (18) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| description_section | Section Break | Description |
| column_break_8 | Column Break |  |
| quantity_and_rate_section | Section Break | Quantity and Rate |
| column_break_13 | Column Break |  |
| section_break_16 | Section Break |  |
| column_break_19 | Column Break |  |
| warehouse_section | Section Break | Warehouse Details |
| accounting_details_section | Section Break | Accounting Details |
| manufacture_section | Section Break | Manufacture |
| section_break_34 | Section Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| column_break_impp | Column Break |  |
| reference_section | Section Break | Reference |
| column_break_fpyl | Column Break |  |
| references_section | Section Break | References |
| column_break_nfod | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_order_item_name (name)
- INDEX ix_subcontracting_order_item_item_code (name, item_code)
- INDEX ix_subcontracting_order_item_item_code_search (item_code)
- INDEX ix_subcontracting_order_item_expected_delivery_date_search (expected_delivery_date)
- INDEX ix_subcontracting_order_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_order_item_warehouse (name, warehouse)
- INDEX ix_subcontracting_order_item_expense_account (name, expense_account)
- INDEX ix_subcontracting_order_item_manufacturer (name, manufacturer)
- INDEX ix_subcontracting_order_item_bom (name, bom)
- INDEX ix_subcontracting_order_item_cost_center (name, cost_center)
- INDEX ix_subcontracting_order_item_project (name, project)
- INDEX ix_subcontracting_order_item_material_request (name, material_request)
- INDEX ix_subcontracting_order_item_material_request_search (material_request)
- INDEX ix_subcontracting_order_item_material_request_item_search (material_request_item)
- INDEX ix_subcontracting_order_item_purchase_order_item_search (purchase_order_item)
- INDEX ix_subcontracting_order_item_job_card (name, job_card)

---

6.10 subcontracting_order_service_item

Description: Subcontracting Order Service Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_order_service_item\subcontracting_order_service_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_name · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; search_index=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {fetch_from=item_code.item_name; in_global_search=1; print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {bold=1; columns=1; print_width=60px; width=60px} |
| rate | DECIMAL(18,6) NOT NULL | Rate {bold=1; columns=2; fetch_from=item_code.standard_rate; fetch_if_empty=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {columns=2; read_only=1} |
| base_rate | DECIMAL(18,6) | Rate (Company Currency) {print_hide=1; read_only=1} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {print_hide=1; read_only=1} |
| fg_item | VARCHAR(140) NOT NULL | FK → item |
| fg_item_qty | DECIMAL(18,6) NOT NULL | default 1 |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {no_copy=1; read_only=1; search_index=1} |
| material_request | VARCHAR(140) | FK → material_request {no_copy=1; read_only=1} |
| material_request_item | VARCHAR(140) | Material Request Item {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_6 | Column Break |  |
| column_break_8 | Column Break |  |
| section_break_10 | Section Break |  |
| column_break_12 | Column Break |  |
| section_break_kphn | Section Break | Reference |
| column_break_piqi | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_order_service_item_name (name)
- INDEX ix_subcontracting_order_service_item_item_code (name, item_code)
- INDEX ix_subcontracting_order_service_item_item_code_search (item_code)
- INDEX ix_subcontracting_order_service_item_fg_item (name, fg_item)
- INDEX ix_subcontracting_order_service_item_purchase_order_item_search (purchase_order_item)
- INDEX ix_subcontracting_order_service_item_material_request (name, material_request)

---

6.11 subcontracting_order_supplied_item

Description: Subcontracting Order Supplied Item — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_order_supplied_item\subcontracting_order_supplied_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `hide_toolbar`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| main_item_code | VARCHAR(140) | FK → item {columns=2; read_only=1} |
| rm_item_code | VARCHAR(140) | FK → item {columns=2; read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| conversion_factor | DECIMAL(18,6) | default 1 {precision=9; read_only=1} |
| reserve_warehouse | VARCHAR(140) | FK → warehouse {columns=2} |
| bom_detail_no | VARCHAR(140) | BOM Detail No {read_only=1} |
| reference_name | VARCHAR(140) | Reference Name {read_only=1} |
| rate | DECIMAL(18,6) | Rate {columns=2} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| required_qty | DECIMAL(18,6) | Required Qty {columns=2; read_only=1} |
| supplied_qty | DECIMAL(18,6) | Supplied Qty {no_copy=1; print_hide=1; read_only=1} |
| consumed_qty | DECIMAL(18,6) | Consumed Qty {no_copy=1; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty {no_copy=1; print_hide=1; read_only=1} |
| total_supplied_qty | DECIMAL(18,6) | Total Supplied Qty {no_copy=1; print_hide=1; read_only=1} |
| stock_reserved_qty | DECIMAL(18,6) | default 0 {depends_on=eval:parent.reserve_stock; no_copy=1; non_negative=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| column_break_6 | Column Break |  |
| section_break_9 | Section Break |  |
| column_break_11 | Column Break |  |
| section_break_13 | Section Break |  |
| column_break_16 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_order_supplied_item_name (name)
- INDEX ix_subcontracting_order_supplied_item_main_item_code (name, main_item_code)
- INDEX ix_subcontracting_order_supplied_item_rm_item_code (name, rm_item_code)
- INDEX ix_subcontracting_order_supplied_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_order_supplied_item_reserve_warehouse (name, reserve_warehouse)

---

6.12 subcontracting_receipt_item

Description: Subcontracting Receipt Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_receipt_item\subcontracting_receipt_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=3; in_global_search=1; print_width=100px; search_index=1; width=100px} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; fetch_if_empty=1; in_global_search=1; print_hide=1} |
| description | TEXT | Description {fetch_from=item_code.description; fetch_if_empty=1; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| received_qty | DECIMAL(18,6) NOT NULL | default 0 {bold=1; no_copy=1; print_hide=1; print_width=100px; read_only=1; width=100px} |
| qty | DECIMAL(18,6) | Accepted Qty {columns=2; no_copy=1; print_width=100px; read_only_depends_on=eval:doc.secondary_item_type \|\| doc.valuation_type; width=100px} |
| rejected_qty | DECIMAL(18,6) | Rejected Qty {columns=1; depends_on=eval:!parent.is_return && !doc.secondary_item_type && !doc.valuation_type; no_copy=1; print_hide=1; print_width=100px; read_only_depends_on=eval:doc.secondary_item_type \|\| doc.valuation_type; width=100px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {fetch_from=item_code.stock_uom; print_hide=1; print_width=100px; read_only=1; width=100px} |
| conversion_factor | DECIMAL(18,6) | default 1 {precision=9; read_only=1} |
| rate | DECIMAL(18,6) | Rate {bold=1; columns=2; non_negative=1; print_width=100px; read_only_depends_on=eval:doc.valuation_type != 'Manual'; width=100px} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| rm_cost_per_qty | DECIMAL(18,6) | default 0 {depends_on=eval:!doc.secondary_item_type && !doc.valuation_type; no_copy=1; read_only=1} |
| service_cost_per_qty | DECIMAL(18,6) NOT NULL | default 0 {depends_on=eval:!doc.secondary_item_type && !doc.valuation_type; read_only=1} |
| additional_cost_per_qty | DECIMAL(18,6) | default 0 {depends_on=eval:!doc.secondary_item_type && !doc.valuation_type; read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {bold=1; print_hide=1; print_width=100px; width=100px} |
| rejected_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: !parent.is_return && !doc.secondary_item_type && !doc.valuation_type; ignore_user_permissions=1; no_copy=1; print_hide=1; print_width=100px; width=100px} |
| return_qty_from_rejected_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal && !doc.secondary_item_type && !doc.valuation_type; no_copy=1; print_hide=1} |
| subcontracting_order | VARCHAR(140) | FK → subcontracting_order {no_copy=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| schedule_date | DATE | Required By {print_hide=1; read_only=1} |
| serial_no | TEXT | Serial No {depends_on=eval:!doc.is_fixed_asset && doc.use_serial_batch_fields === 1; no_copy=1} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:!doc.is_fixed_asset && doc.use_serial_batch_fields === 1; no_copy=1; print_hide=1} |
| rejected_serial_no | TEXT | Rejected Serial No {depends_on=eval: !parent.is_return; no_copy=1; print_hide=1} |
| subcontracting_order_item | VARCHAR(140) | Subcontracting Order Item {no_copy=1; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| bom | VARCHAR(140) | FK → bom {no_copy=1; print_hide=1; read_only_depends_on=eval:doc.secondary_item_type \|\| doc.valuation_type} |
| brand | VARCHAR(140) | FK → brand {fetch_from=item_code.brand; print_hide=1; read_only=1} |
| rm_supp_cost | DECIMAL(18,6) | Raw Materials Supplied Cost {no_copy=1; print_hide=1; print_width=150px; read_only=1; width=150px} |
| expense_account | VARCHAR(140) | FK → account |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number |
| subcontracting_receipt_item | VARCHAR(140) | Subcontracting Receipt Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| project | VARCHAR(140) | FK → project {print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company)); print_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| returned_qty | DECIMAL(18,6) | default 0 {depends_on=returned_qty; no_copy=1; print_hide=1; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1} |
| rejected_serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:(doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1) && !doc.secondary_item_type && !doc.valuation_type; no_copy=1; print_hide=1} |
| reference_name | VARCHAR(140) | Reference Name {no_copy=1; read_only=1} |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {no_copy=1; read_only=1; search_index=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {no_copy=1; read_only=1; search_index=1} |
| include_exploded_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.bom; print_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| job_card | VARCHAR(140) | FK → job_card {read_only=1; search_index=1} |
| landed_cost_voucher_amount | DECIMAL(18,6) | Landed Cost Voucher Amount {depends_on=eval:!doc.secondary_item_type && !doc.valuation_type; no_copy=1; read_only=1} |
| service_expense_account | VARCHAR(140) | FK → account |
| secondary_item_type | VARCHAR(140) | one of: , Co-Product, By-Product, Scrap, Additional Finished Good {no_copy=1; print_hide=1; read_only=1} |
| secondary_items_cost_per_qty | DECIMAL(18,6) | default 0 {depends_on=eval:!doc.secondary_item_type && !doc.valuation_type; no_copy=1; non_negative=1; read_only=1} |
| valuation_type | VARCHAR(140) | one of: , Valuation Rate, % of Component Cost, Manual {depends_on=valuation_type; read_only=1} |
| bom_secondary_item | VARCHAR(140) | BOM Secondary Item {read_only=1} |
| process_loss_qty | DECIMAL(18,6) | default 0 {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (26) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break | Description |
| received_and_accepted | Section Break | Received and Accepted |
| col_break2 | Column Break |  |
| rate_and_amount | Section Break | Rate and Amount |
| column_break_19 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse and Reference |
| column_break_40 | Column Break |  |
| section_break_45 | Section Break | Serial and Batch Details |
| col_break5 | Column Break |  |
| manufacture_details | Section Break | Manufacture |
| column_break_16 | Column Break |  |
| image_column | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_80 | Section Break |  |
| accounting_details_section | Section Break | Accounting Details |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| rejected_serial_batch_entries_section | Section Break | Rejected Serial / Batch Entries |
| rejected_serial_batch_entries_html | HTML |  |
| section_break_jshh | Section Break |  |
| column_break_henr | Column Break |  |
| add_serial_batch_bundle | Button | Add Serial / Batch Bundle |
| add_serial_batch_for_rejected_qty | Button | Add Serial / Batch No (Rejected Qty) |
| column_break_exht | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_receipt_item_name (name)
- INDEX ix_subcontracting_receipt_item_item_code (name, item_code)
- INDEX ix_subcontracting_receipt_item_item_code_search (item_code)
- INDEX ix_subcontracting_receipt_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_receipt_item_warehouse (name, warehouse)
- INDEX ix_subcontracting_receipt_item_rejected_warehouse (name, rejected_warehouse)
- INDEX ix_subcontracting_receipt_item_quality_inspection (name, quality_inspection)
- INDEX ix_subcontracting_receipt_item_subcontracting_order (name, subcontracting_order)
- INDEX ix_subcontracting_receipt_item_subcontracting_order_search (subcontracting_order)
- INDEX ix_subcontracting_receipt_item_batch_no (name, batch_no)
- INDEX ix_subcontracting_receipt_item_subcontracting_order_item_search (subcontracting_order_item)
- INDEX ix_subcontracting_receipt_item_bom (name, bom)
- INDEX ix_subcontracting_receipt_item_brand (name, brand)
- INDEX ix_subcontracting_receipt_item_expense_account (name, expense_account)
- INDEX ix_subcontracting_receipt_item_manufacturer (name, manufacturer)
- INDEX ix_subcontracting_receipt_item_subcontracting_receipt_item_search (subcontracting_receipt_item)
- INDEX ix_subcontracting_receipt_item_project (name, project)
- INDEX ix_subcontracting_receipt_item_cost_center (name, cost_center)
- INDEX ix_subcontracting_receipt_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_subcontracting_receipt_item_rejected_serial_and_batch_bundle (name, rejected_serial_and_batch_bundle)
- INDEX ix_subcontracting_receipt_item_purchase_order_item_search (purchase_order_item)
- INDEX ix_subcontracting_receipt_item_purchase_order (name, purchase_order)
- INDEX ix_subcontracting_receipt_item_purchase_order_search (purchase_order)
- INDEX ix_subcontracting_receipt_item_job_card (name, job_card)
- INDEX ix_subcontracting_receipt_item_job_card_search (job_card)
- INDEX ix_subcontracting_receipt_item_service_expense_account (name, service_expense_account)

---

6.13 subcontracting_receipt_supplied_item

Description: Subcontracting Receipt Supplied Item — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\subcontracting\doctype\subcontracting_receipt_supplied_item\subcontracting_receipt_supplied_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Autoincrement · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| main_item_code | VARCHAR(140) | FK → item {columns=2; read_only=1} |
| rm_item_code | VARCHAR(140) | FK → item {columns=2; read_only=1} |
| description | TEXT | Description {in_global_search=1; print_width=300px; read_only=1; width=300px} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; no_copy=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1; no_copy=1} |
| required_qty | DECIMAL(18,6) | Required Qty {columns=1; print_hide=1; read_only=1} |
| consumed_qty | DECIMAL(18,6) NOT NULL | Consumed Qty {columns=1; read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| rate | DECIMAL(18,6) | Rate {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| conversion_factor | DECIMAL(18,6) | default 1 {precision=9; read_only=1} |
| current_stock | DECIMAL(18,6) | Current Stock {read_only=1} |
| reference_name | VARCHAR(140) | Reference Name {read_only=1} |
| bom_detail_no | VARCHAR(140) | BOM Detail No {read_only=1} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| subcontracting_order | VARCHAR(140) | FK → subcontracting_order {no_copy=1; print_hide=1; read_only=1} |
| available_qty_for_consumption | DECIMAL(18,6) | default 0 {print_hide=1; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {columns=2; depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| expense_account | VARCHAR(140) | FK → account |
| cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company)); print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| secbreak_1 | Section Break |  |
| col_break2 | Column Break |  |
| secbreak_2 | Section Break |  |
| col_break3 | Column Break |  |
| secbreak_3 | Section Break |  |
| col_break4 | Column Break |  |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_zwnh | Section Break |  |
| column_break_qibi | Column Break |  |
| add_serial_batch_bundle | Button | Add Serial / Batch Bundle |
| accounting_details_section | Section Break | Accounting Details |
| accounting_dimensions_section | Section Break | Accounting Dimensions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_subcontracting_receipt_supplied_item_name (name)
- INDEX ix_subcontracting_receipt_supplied_item_main_item_code (name, main_item_code)
- INDEX ix_subcontracting_receipt_supplied_item_rm_item_code (name, rm_item_code)
- INDEX ix_subcontracting_receipt_supplied_item_batch_no (name, batch_no)
- INDEX ix_subcontracting_receipt_supplied_item_stock_uom (name, stock_uom)
- INDEX ix_subcontracting_receipt_supplied_item_subcontracting_order (name, subcontracting_order)
- INDEX ix_subcontracting_receipt_supplied_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_subcontracting_receipt_supplied_item_expense_account (name, expense_account)
- INDEX ix_subcontracting_receipt_supplied_item_cost_center (name, cost_center)

---
