# SECTION 3: STOCK — Data Model

> ERPNext-MERN · 78 tables (45 standalone + 33 child)

3.1 batch

Description: Batch — A group of units of an item made or received together.. Served by the `stock` microservice. Naming: hash. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\batch\batch.py` (+ test file)
- class members (13): show_unique_validation_message [method (not ported)], before_naming [pending], onload [pending], after_delete [method (not ported)], validate [ported], item_has_batch_enabled [method (not ported)], recalculate_batch_qty [method (not ported)], get_company [method (not ported)], set_batchwise_valuation [method (not ported)], before_save [pending], set_manufacturing_date [method (not ported)], set_expiry_date [method (not ported)], get_name_from_naming_series [method (not ported)]
- whitelisted server methods (4): get_batch_qty, get_batches_by_oldest, split_batch, get_pos_reserved_batch_qty
- module functions (14): get_name_from_hash, batch_id_exists, batch_uses_naming_series, _get_batch_prefix, _make_naming_series_key, get_batch_naming_series, on_doctype_update, make_split_batch, make_batch_bundle, make_split_serial_bundle, validate_serial_no_with_batch, make_batch, get_available_batches, get_batch_no

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `description`=A group of units of an item made or received together. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/batch · `icon`=layers · `image_field`=image · `links`=[] · `max_attachments`=5 · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=batch_id · `track_changes`=1 · `show_title_field_in_link`=1 · `search_fields`=item

Permissions (15 rows):

| Role | create | delete | email | export | import | print | read | report | select | share | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Accounts User |  |  |  |  |  |  |  |  | 1 |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Delivery User |  |  |  |  |  |  |  |  | 1 |  |  |
| Maintenance Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Maintenance User |  |  |  |  |  |  |  |  | 1 |  |  |
| Manufacturing Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Manufacturing User |  |  |  |  |  |  |  |  | 1 |  |  |
| Purchase Master Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Quality Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Sales Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Sales Master Manager |  |  |  |  |  |  |  |  | 1 |  |  |
| Sales User |  |  |  |  |  |  |  |  | 1 |  |  |
| Stock User | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.__islocal; report_hide=1} |
| batch_id | VARCHAR(140) NOT NULL | Batch No {in_global_search=1; no_copy=1; oldfieldname=batch_id; oldfieldtype=Data; search_index=1; set_only_once=1} |
| item | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; in_standard_filter=1; link_filters=[     ["Item", "has_batch_no", "=", 1],     ["Item", "is_stock_item", "=", 1] ]; oldfieldname=item; oldfieldtype=Link; read_only_depends_on=eval:!doc.__islocal; set_only_once=1} |
| image | VARCHAR(500) | Image |
| parent_batch | VARCHAR(140) | FK → batch {depends_on=eval:doc.parent_batch; read_only=1} |
| manufacturing_date | DATE | Manufacturing Date {in_import_template=1} |
| expiry_date | DATE | Expiry Date {in_import_template=1; oldfieldname=expiry_date; oldfieldtype=Date} |
| supplier | VARCHAR(140) | FK → supplier {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype {read_only=1} |
| description | TEXT | Batch Description {oldfieldname=description; oldfieldtype=Small Text; width=300px} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item.item_name; read_only=1} |
| batch_qty | DECIMAL(18,6) | Batch Quantity {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item.stock_uom; read_only=1} |
| qty_to_produce | DECIMAL(18,6) | Qty To Produce {read_only=1} |
| produced_qty | DECIMAL(18,6) | Produced Qty {read_only=1} |
| use_batchwise_valuation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1; set_only_once=1} |
| allow_negative_stock_for_batch | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will allow negative stock entries for this batch, overriding the 'Allow negative stock for Batch' setting in Stock Settings. This may lead to incorrect valuation rates, so it is recommended to avoid using this option.; default 0 {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| source | Section Break | Source |
| column_break_9 | Column Break |  |
| section_break_7 | Section Break |  |
| sb_batch | Section Break | Batch Details |
| manufacturing_section | Section Break | Manufacturing |
| column_break_23 | Column Break |  |
| column_break_xrll | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_batch_name (name)
- INDEX ix_batch_batch_id_search (batch_id)
- INDEX ix_batch_item (name, item)
- INDEX ix_batch_parent_batch (name, parent_batch)
- INDEX ix_batch_supplier (name, supplier)
- INDEX ix_batch_reference_doctype (name, reference_doctype)
- INDEX ix_batch_stock_uom (name, stock_uom)

---

3.2 bin

Description: Bin — Stock module document. Served by the `stock` microservice. Naming: hash. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\bin\bin.py` (+ test file)
- class members (11): recalculate_values [method (not ported)], set_stock_values_from_ledger [method (not ported)], set_pending_and_reserved_qty [method (not ported)], before_save [pending], set_projected_qty [method (not ported)], update_reserved_qty_for_production_plan [method (not ported)], update_reserved_qty_for_for_sub_assembly [method (not ported)], update_reserved_qty_for_production [method (not ported)], update_reserved_qty_for_sub_contracting [method (not ported)], update_reserved_stock [method (not ported)], qty [method (not ported)]
- module functions (7): on_doctype_update, get_bin_details, update_bin_columns, get_projected_qty_term, update_qty_from_sle, get_actual_qty, get_last_sle_values

Doc meta: `actions`=[] · `autoname`=hash · `hide_toolbar`=1 · `icon`=archive · `in_create`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_code,warehouse · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=item_code

Permissions (6 rows):

| Role | email | print | read | report |
|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 |
| Stock Manager |  |  | 1 | 1 |
| Purchase Manager |  |  | 1 | 1 |
| Sales Manager |  |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {in_filter=1; in_standard_filter=1; oldfieldname=warehouse; oldfieldtype=Link; read_only=1; search_index=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_filter=1; in_standard_filter=1; oldfieldname=item_code; oldfieldtype=Link; read_only=1} |
| reserved_qty | DECIMAL(18,6) | default 0.00 {oldfieldname=reserved_qty; oldfieldtype=Currency; read_only=1} |
| actual_qty | DECIMAL(18,6) | default 0.00 {in_filter=1; oldfieldname=actual_qty; oldfieldtype=Currency; read_only=1} |
| ordered_qty | DECIMAL(18,6) | default 0.00 {oldfieldname=ordered_qty; oldfieldtype=Currency; read_only=1} |
| indented_qty | DECIMAL(18,6) | default 0.00 {oldfieldname=indented_qty; oldfieldtype=Currency; read_only=1} |
| planned_qty | DECIMAL(18,6) | Planned Qty {oldfieldname=planned_qty; oldfieldtype=Currency; read_only=1} |
| projected_qty | DECIMAL(18,6) | Projected Qty {oldfieldname=projected_qty; oldfieldtype=Currency; read_only=1} |
| reserved_qty_for_production | DECIMAL(18,6) | Reserved Qty for Production {read_only=1} |
| reserved_qty_for_sub_contract | DECIMAL(18,6) | Reserved Qty for Subcontract {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {in_filter=1; oldfieldname=stock_uom; oldfieldtype=Data; read_only=1} |
| company | VARCHAR(140) | FK → company {fetch_from=warehouse.company; read_only=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {oldfieldname=valuation_rate; oldfieldtype=Currency; read_only=1} |
| stock_value | DECIMAL(18,6) | Stock Value {oldfieldname=stock_value; oldfieldtype=Currency; read_only=1} |
| reserved_qty_for_production_plan | DECIMAL(18,6) | Reserved Qty for Production Plan {read_only=1} |
| reserved_stock | DECIMAL(18,6) | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_stag | Section Break |  |
| column_break_yreo | Column Break |  |
| column_break_xn5j | Column Break |  |
| section_break_pmrs | Section Break |  |
| column_break_0slj | Column Break |  |
| item_and_warehouse_section | Section Break | Item and Warehouse |
| available__future_inventory_section | Section Break | Available / Future Inventory |
| column_break_sbzf | Column Break |  |
| reserved_inventory_section | Section Break | Reserved Inventory |
| column_break_qwho | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bin_name (name)
- INDEX ix_bin_warehouse (name, warehouse)
- INDEX ix_bin_warehouse_search (warehouse)
- INDEX ix_bin_item_code (name, item_code)
- INDEX ix_bin_stock_uom (name, stock_uom)
- INDEX ix_bin_company (name, company)

---

3.3 customs_tariff_number

Description: Customs Tariff Number — The tariff code an item is declared under at customs.. Served by the `stock` microservice. Naming: field:tariff_number. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\customs_tariff_number\customs_tariff_number.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:tariff_number · `description`=The tariff code an item is declared under at customs. · `editable_grid`=1 · `icon`=hash · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tariff_number | VARCHAR(140) NOT NULL | unique |
| description | VARCHAR(140) | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customs_tariff_number_name (name)
- UNIQUE INDEX uq_customs_tariff_number_tariff_number (tariff_number)

---

3.4 delivery_note

Description: Delivery Note — Items shipped to a customer.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\delivery_note\delivery_note.py` (+ test file)
- class members (28): __init__ [method (not ported)], update_status_updater_args [method (not ported)], onload [pending], before_print [pending], so_required [method (not ported)], before_insert [pending], validate [ported], get_unbilled_original_rows [method (not ported)], set_internal_return_target_warehouse [method (not ported)], validate_with_previous_doc [method (not ported)], validate_references [method (not ported)], validate_sales_order_references [method (not ported)], validate_sales_invoice_references [method (not ported)], _validate_dependent_item_fields [method (not ported)], validate_proj_cust [method (not ported)], validate_warehouse [method (not ported)], update_current_stock [method (not ported)], get_gl_entries [method (not ported)], validate_expense_account [method (not ported)], on_submit [pending], on_cancel [pending], check_credit_limit [method (not ported)], validate_packed_qty [method (not ported)], check_next_docstatus [method (not ported)], update_status [method (not ported)], on_item_close_status_change [method (not ported)], update_billing_status [method (not ported)], has_unpacked_items [method (not ported)]
- whitelisted server methods (1): update_delivery_note_status
- module functions (1): get_list_context

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=Items shipped to a customer. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/delivery-note · `icon`=truck · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status,customer,customer_name, territory,base_grand_total · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=customer · `title_field`=customer_name · `track_changes`=1 · `track_seen`=1

Permissions (7 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel | export |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts User |  |  |  |  |  |  | 1 | 1 |  |  |  |  |  |
| Stock Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |  |
| Delivery User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-DN-.YYYY.-, MAT-DN-RET-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| customer | VARCHAR(140) NOT NULL | FK → customer {in_standard_filter=1; oldfieldname=customer; oldfieldtype=Link; print_hide=1; search_index=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; depends_on=customer; fetch_from=customer.customer_name; in_global_search=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → delivery_note {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; print_width=150px; remember_last_selected_value=1; width=150px} |
| posting_date | DATE NOT NULL | default Today {no_copy=1; oldfieldname=posting_date; oldfieldtype=Date; print_width=100px; search_index=1; width=100px} |
| posting_time | TIME NOT NULL | default Now {oldfieldname=posting_time; oldfieldtype=Time; print_hide=1; print_width=100px; width=100px} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; in_import_template=1; print_hide=1} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| issue_credit_note | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_return} |
| return_against | VARCHAR(140) | FK → delivery_note {depends_on=is_return; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| po_no | TEXT | Customer's Purchase Order No {allow_on_submit=1; in_global_search=1; no_copy=1; oldfieldname=po_no; oldfieldtype=Data; print_hide=1; print_width=100px; width=100px} |
| po_date | DATE | Customer's Purchase Order Date {oldfieldname=po_date; oldfieldtype=Data; print_hide=1; print_width=100px; width=100px} |
| shipping_address_name | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address | TEXT | Shipping Address {read_only=1} |
| shipping_contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| shipping_contact_display | TEXT | Shipping Contact {fetch_from=shipping_contact_person.full_name; read_only=1} |
| shipping_contact_mobile | TEXT | Shipping Contact Mobile No {fetch_from=shipping_contact_person.mobile_no; read_only=1} |
| shipping_contact_email | VARCHAR(140) | Shipping Contact Email {fetch_from=shipping_contact_person.email_id; print_hide=1; read_only=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {print_hide=1; read_only=1} |
| customer_address | VARCHAR(140) | FK → address {depends_on=customer; print_hide=1} |
| tax_id | VARCHAR(140) | Tax Id {read_only=1} |
| address_display | TEXT | Billing Address {read_only=1} |
| company_address | VARCHAR(140) | FK → address |
| company_address_display | TEXT | Company Address {read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1; read_only_depends_on=eval:doc.inter_company_reference} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which customer's currency is converted to company's base currency {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| selling_price_list | VARCHAR(140) NOT NULL | FK → price_list {oldfieldname=price_list_name; oldfieldtype=Select; print_hide=1} |
| price_list_currency | VARCHAR(140) NOT NULL | FK → currency {print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which Price list currency is converted to company's base currency {precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {in_import_template=1; print_hide=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| items | Table | Child rows → `delivery_note_item` {allow_bulk_edit=1; oldfieldname=delivery_note_details; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| packed_items | Table | Child rows → `packed_item` {depends_on=packed_items; oldfieldname=packing_details; oldfieldtype=Table; print_hide=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) | Net Total (Company Currency) {oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category {print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {oldfieldtype=Button; print_hide=1} |
| taxes_and_charges | VARCHAR(140) | FK → sales_taxes_and_charges_template {oldfieldname=charge; oldfieldtype=Link; print_hide=1} |
| taxes | Table | Child rows → `sales_taxes_and_charges` {oldfieldname=other_charges; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {oldfieldname=other_charges_total; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {depends_on=eval:!doc.disable_rounded_total; oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| base_in_words | VARCHAR(140) | In Words will be visible once you save the Delivery Note. {length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; print_width=200px; read_only=1; width=200px} |
| grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total_export; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {bold=1; depends_on=eval:!doc.disable_rounded_total; oldfieldname=rounded_total_export; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| in_words | VARCHAR(140) | In Words (Export) will be visible once you save the Delivery Note. {length=240; oldfieldname=in_words_export; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions Details {oldfieldname=terms; oldfieldtype=Text Editor} |
| transporter | VARCHAR(140) | FK → supplier {print_hide=1; print_width=150px; width=150px} |
| driver | VARCHAR(140) | FK → driver {no_copy=1; print_hide=1} |
| lr_no | VARCHAR(140) | Transport Receipt No {in_global_search=1; no_copy=1; oldfieldname=lr_no; oldfieldtype=Data; print_hide=1; print_width=100px; width=100px} |
| vehicle_no | VARCHAR(140) | Vehicle No {no_copy=1; print_hide=1} |
| transporter_name | VARCHAR(140) | Transporter Name {fetch_from=transporter.supplier_name; print_hide=1; read_only=1} |
| driver_name | VARCHAR(140) | Driver Name {fetch_from=driver.full_name; no_copy=1; print_hide=1} |
| lr_date | DATE | default Today {no_copy=1; oldfieldname=lr_date; oldfieldtype=Date; print_hide=1; print_width=100px; width=100px} |
| project | VARCHAR(140) | FK → project {oldfieldname=project; oldfieldtype=Link} |
| per_billed | DECIMAL(18,6) | % Amount Billed {no_copy=1; print_hide=1; read_only=1} |
| customer_group | VARCHAR(140) | FK → customer_group {print_hide=1} |
| territory | VARCHAR(140) | FK → territory {print_hide=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Link; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| language | VARCHAR(140) | FK → language {fetch_from=customer.language; fetch_if_empty=1; print_hide=1; read_only=1} |
| print_without_amount | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; oldfieldname=print_without_amount; oldfieldtype=Check; print_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, To Bill, Partially Billed, Completed, Return, Return Issued, Cancelled, Closed; default Draft {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| per_installed | DECIMAL(18,6) | % Installed {depends_on=eval:!doc.__islocal; no_copy=1; oldfieldname=per_installed; oldfieldtype=Currency; print_hide=1; read_only=1} |
| installation_status | VARCHAR(140) | Installation Status {print_hide=1} |
| excise_page | VARCHAR(140) | Excise Page Number {oldfieldname=excise_page; oldfieldtype=Data; print_hide=1} |
| instructions | TEXT | Instructions {oldfieldname=instructions; oldfieldtype=Text} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| sales_partner | VARCHAR(140) | FK → sales_partner {oldfieldname=sales_partner; oldfieldtype=Link; print_hide=1; print_width=150px; width=150px} |
| commission_rate | DECIMAL(18,6) | Commission Rate (%) {depends_on=eval:doc.sales_partner; no_copy=1; oldfieldname=commission_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; width=100px} |
| total_commission | DECIMAL(18,6) | Total Commission {depends_on=eval:doc.sales_partner; no_copy=1; oldfieldname=total_commission; oldfieldtype=Currency; print_hide=1} |
| sales_team | Table | Child rows → `sales_team` {allow_on_submit=1; oldfieldname=sales_team; oldfieldtype=Table; print_hide=1} |
| is_internal_customer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=customer.is_internal_customer; read_only=1} |
| inter_company_reference | VARCHAR(140) | FK → purchase_receipt {search_index=1} |
| per_returned | DECIMAL(18,6) | % Returned {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| set_target_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: doc.is_internal_customer; ignore_user_permissions=1; in_standard_filter=1; no_copy=1; oldfieldname=to_warehouse; oldfieldtype=Link; print_hide=1} |
| represents_company | VARCHAR(140) | FK → company; Company which internal customer represents. {fetch_from=customer.represents_company; ignore_user_permissions=1; read_only=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=grand_total} |
| dispatch_address_name | VARCHAR(140) | FK → address {print_hide=1} |
| dispatch_address | TEXT | Dispatch Address {depends_on=dispatch_address_name; print_hide=1; read_only=1} |
| amount_eligible_for_commission | DECIMAL(18,6) | Amount Eligible for Commission {depends_on=eval:doc.sales_partner; no_copy=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| delivery_trip | VARCHAR(140) | FK → delivery_trip {no_copy=1; print_hide=1} |
| utm_medium | VARCHAR(140) | FK → utm_medium {print_hide=1} |
| utm_content | VARCHAR(140) | Content {print_hide=1} |
| utm_source | VARCHAR(140) | FK → utm_source {oldfieldname=source; oldfieldtype=Select; print_hide=1} |
| utm_campaign | VARCHAR(140) | FK → utm_campaign {oldfieldname=campaign; oldfieldtype=Link; print_hide=1} |
| company_contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1; print_hide=1} |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (56) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break1 | Column Break |  |
| customer_po_details | Section Break | Customer PO Details |
| column_break_17 | Column Break |  |
| contact_info | Section Break | Billing Address |
| col_break21 | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| col_break23 | Column Break |  |
| col_break_warehouse | Column Break |  |
| items_section | Section Break | Items |
| pricing_rule_details | Section Break | Pricing Rules |
| packing_list | Section Break | Packing List |
| product_bundle_help | HTML | Product Bundle Help |
| section_break_31 | Section Break |  |
| column_break_33 | Column Break |  |
| taxes_section | Section Break | Taxes and Charges |
| column_break_39 | Column Break |  |
| section_break_41 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| section_break_44 | Section Break |  |
| column_break_47 | Column Break |  |
| section_break_49 | Section Break | Additional Discount |
| column_break_51 | Column Break |  |
| column_break3 | Column Break |  |
| transporter_info | Section Break | Transporter Info |
| col_break34 | Column Break |  |
| more_info | Section Break | Additional Info |
| column_break5 | Column Break |  |
| printing_details | Section Break | Print Settings |
| column_break_88 | Column Break |  |
| section_break_83 | Section Break | Status |
| column_break_89 | Column Break |  |
| sales_team_section_break | Section Break | Commission |
| column_break7 | Column Break |  |
| section_break1 | Section Break | Sales Team |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| address_and_contact_tab | Tab Break | Address & Contact |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| column_break_10 | Column Break |  |
| section_break_30 | Section Break |  |
| column_break_35 | Column Break |  |
| column_break_43 | Column Break |  |
| shipping_address_section | Section Break | Shipping Address |
| column_break_95 | Column Break |  |
| company_address_section | Section Break | Company Address |
| column_break_101 | Column Break |  |
| column_break_112 | Column Break |  |
| column_break_18 | Column Break |  |
| utm_analytics_section | Section Break | UTM Analytics |
| column_break_neoj | Column Break |  |
| totals_section | Section Break | Totals |
| base_totals_section | Section Break | Totals (Company Currency) |
| column_break_ydwe | Column Break |  |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_delivery_note_name (name)
- INDEX ix_delivery_note_customer (name, customer)
- INDEX ix_delivery_note_customer_search (customer)
- INDEX ix_delivery_note_amended_from (name, amended_from)
- INDEX ix_delivery_note_company (name, company)
- INDEX ix_delivery_note_posting_date_search (posting_date)
- INDEX ix_delivery_note_return_against (name, return_against)
- INDEX ix_delivery_note_return_against_search (return_against)
- INDEX ix_delivery_note_shipping_address_name (name, shipping_address_name)
- INDEX ix_delivery_note_shipping_contact_person (name, shipping_contact_person)
- INDEX ix_delivery_note_contact_person (name, contact_person)
- INDEX ix_delivery_note_customer_address (name, customer_address)
- INDEX ix_delivery_note_company_address (name, company_address)
- INDEX ix_delivery_note_currency (name, currency)
- INDEX ix_delivery_note_selling_price_list (name, selling_price_list)
- INDEX ix_delivery_note_price_list_currency (name, price_list_currency)
- INDEX ix_delivery_note_set_warehouse (name, set_warehouse)
- INDEX ix_delivery_note_tax_category (name, tax_category)
- INDEX ix_delivery_note_shipping_rule (name, shipping_rule)
- INDEX ix_delivery_note_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_delivery_note_tc_name (name, tc_name)
- INDEX ix_delivery_note_transporter (name, transporter)
- INDEX ix_delivery_note_driver (name, driver)
- INDEX ix_delivery_note_project (name, project)
- INDEX ix_delivery_note_customer_group (name, customer_group)
- INDEX ix_delivery_note_territory (name, territory)
- INDEX ix_delivery_note_letter_head (name, letter_head)
- INDEX ix_delivery_note_select_print_heading (name, select_print_heading)
- INDEX ix_delivery_note_language (name, language)
- INDEX ix_delivery_note_status_search (status)
- INDEX ix_delivery_note_auto_repeat (name, auto_repeat)
- INDEX ix_delivery_note_sales_partner (name, sales_partner)
- INDEX ix_delivery_note_inter_company_reference (name, inter_company_reference)
- INDEX ix_delivery_note_inter_company_reference_search (inter_company_reference)
- INDEX ix_delivery_note_set_target_warehouse (name, set_target_warehouse)
- INDEX ix_delivery_note_represents_company (name, represents_company)
- INDEX ix_delivery_note_dispatch_address_name (name, dispatch_address_name)
- INDEX ix_delivery_note_cost_center (name, cost_center)
- INDEX ix_delivery_note_incoterm (name, incoterm)
- INDEX ix_delivery_note_delivery_trip (name, delivery_trip)
- INDEX ix_delivery_note_utm_medium (name, utm_medium)
- INDEX ix_delivery_note_utm_source (name, utm_source)
- INDEX ix_delivery_note_utm_campaign (name, utm_campaign)
- INDEX ix_delivery_note_company_contact_person (name, company_contact_person)

---

3.5 delivery_settings

Description: Delivery Settings — Stock module document. Served by the `stock` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\delivery_settings\delivery_settings.py` (+ test file)
- class members (2): validate [ported], validate_dispatch_attachment [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| dispatch_template | VARCHAR(140) | FK → email_template |
| dispatch_attachment | VARCHAR(140) | FK → print_format; Leave blank to use the standard Delivery Note format {depends_on=send_with_attachment} |
| send_with_attachment | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| stop_delay | INT | In minutes {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_dispatch | Section Break | Dispatch Settings |
| cb_delivery | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_delivery_settings_name (name)
- INDEX ix_delivery_settings_dispatch_template (name, dispatch_template)
- INDEX ix_delivery_settings_dispatch_attachment (name, dispatch_attachment)

---

3.6 delivery_trip

Description: Delivery Trip — A vehicle's route to deliver to several customers.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\delivery_trip\delivery_trip.py` (+ test file)
- class members (22): __init__ [method (not ported)], on_discard [method (not ported)], after_mapping [method (not ported)], validate [ported], on_update [pending], on_trash [pending], on_submit [pending], on_update_after_submit [pending], on_cancel [pending], validate_stop_addresses [method (not ported)], validate_stop_contacts [method (not ported)], validate_driver [method (not ported)], validate_delivery_note_not_draft [method (not ported)], validate_delivery_notes_not_on_other_trips [method (not ported)], update_status [method (not ported)], release_removed_delivery_notes [method (not ported)], update_delivery_notes [method (not ported)], get_delivery_note_values [method (not ported)], process_route [method (not ported)], form_route_list [method (not ported)], rearrange_stops [method (not ported)], get_directions [method (not ported)]
- whitelisted server methods (4): get_contact_and_address, get_contact_display, notify_customers, get_driver_email
- module functions (8): is_trip_value, link_delivery_note, release_delivery_note, get_default_contact, get_default_address, check_contact_customer_permission, sanitize_address, get_attachments

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=A vehicle's route to deliver to several customers. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/delivery-trip · `editable_grid`=1 · `icon`=route · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=driver_name

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fulfillment User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Delivery User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: MAT-DT-.YYYY.- |
| company | VARCHAR(140) NOT NULL | FK → company |
| email_notification_sent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; read_only=1} |
| driver | VARCHAR(140) | FK → driver |
| driver_name | VARCHAR(140) | Driver Name {fetch_from=driver.full_name; read_only=1} |
| total_distance | DECIMAL(18,6) | Total Estimated Distance {precision=2; read_only=1} |
| uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.total_distance; read_only=1} |
| vehicle | VARCHAR(140) NOT NULL | FK → vehicle |
| departure_time | DATETIME(6) NOT NULL | Departure Time |
| delivery_stops | Table | Child rows → `delivery_stop` |
| status | VARCHAR(140) | one of: Draft, Scheduled, In Transit, Completed, Cancelled {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → delivery_trip {no_copy=1; print_hide=1; read_only=1} |
| driver_address | VARCHAR(140) | FK → address {fetch_from=driver.address; fetch_if_empty=1} |
| driver_email | VARCHAR(140) | Driver Email {read_only=1} |
| employee | VARCHAR(140) | FK → employee {fetch_from=driver.employee; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_3 | Section Break | Delivery Details |
| column_break_4 | Column Break |  |
| delivery_service_stops | Section Break | Delivery Stops |
| calculate_arrival_time | Button | Calculate Estimated Arrival Times |
| optimize_route | Button | Optimize Route |
| section_break_15 | Section Break |  |
| cb_more_info | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_delivery_trip_name (name)
- INDEX ix_delivery_trip_company (name, company)
- INDEX ix_delivery_trip_driver (name, driver)
- INDEX ix_delivery_trip_uom (name, uom)
- INDEX ix_delivery_trip_vehicle (name, vehicle)
- INDEX ix_delivery_trip_amended_from (name, amended_from)
- INDEX ix_delivery_trip_driver_address (name, driver_address)
- INDEX ix_delivery_trip_employee (name, employee)

---

3.7 inventory_dimension

Description: Inventory Dimension — An extra way to tag stock, like a rack or bin.. Served by the `stock` microservice. Naming: field:dimension_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\inventory_dimension\inventory_dimension.py` (+ test file)
- class members (18): onload [pending], has_stock_ledger [method (not ported)], validate [ported], validate_fetch_from_parent [method (not ported)], before_save [pending], set_type_of_transaction [method (not ported)], do_not_update_document [method (not ported)], on_trash [pending], delete_custom_fields [method (not ported)], get_dimension_doctypes [method (not ported)], reset_value [method (not ported)], validate_reference_document [method (not ported)], set_source_and_target_fieldname [method (not ported)], on_update [pending], get_insert_after_fieldname [method (not ported)], get_dimension_fields [method (not ported)], add_custom_fields [method (not ported)], add_transfer_field [method (not ported)]
- whitelisted server methods (3): get_inventory_documents, delete_dimension, get_parent_fields
- module functions (13): field_exists, get_evaluated_inventory_dimension, get_condition_values, get_field_values, get_document_wise_inventory_dimensions, get_mandatory_inventory_dimensions, get_mandatory_dimension_fields, join_conditions, get_inventory_dimensions, create_dimension_custom_fields, save_dimension_custom_field, delete_dimension_custom_field, remove_field_from_doctype_layouts

Doc meta: `actions`=[] · `autoname`=field:dimension_name · `description`=An extra way to tag stock, like a rack or bin. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/inventory_dimension · `editable_grid`=1 · `icon`=layers · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reference_document | VARCHAR(140) NOT NULL | FK → doctype |
| dimension_name | VARCHAR(140) NOT NULL | unique |
| document_type | VARCHAR(140) | FK → doctype {depends_on=eval:!doc.apply_to_all_doctypes; mandatory_depends_on=eval:!doc.apply_to_all_doctypes} |
| istable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.apply_to_all_doctypes && doc.document_type; fetch_from=document_type.istable; read_only=1} |
| condition | TEXT | Conditional Rule {depends_on=eval:!doc.apply_to_all_doctypes} |
| apply_to_all_doctypes | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| target_fieldname | VARCHAR(140) | Target Fieldname (Stock Ledger Entry) {no_copy=1; read_only=1} |
| source_fieldname | VARCHAR(140) | Source Fieldname {no_copy=1; read_only=1} |
| type_of_transaction | VARCHAR(140) | one of: , Inward, Outward, Both {depends_on=eval:!doc.apply_to_all_doctypes} |
| fetch_from_parent | VARCHAR(140) | Set fieldname from which you want to fetch the data from the parent form. |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| mandatory_depends_on_backend | TEXT | Python expression evaluated on the server. Use doc.fieldname for the row and parent.fieldname for the parent document. When it evaluates to true the dimension becomes mandatory. Example: doc.t_warehouse and doc.qty > 0 {depends_on=eval:!doc.reqd} |
| validate_negative_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| dimension_details_tab | Tab Break | Dimension Details |
| applicable_for_documents_tab | Tab Break | Applicable For |
| column_break_9 | Column Break |  |
| field_mapping_section | Section Break | Field Mapping |
| html_19 | HTML | <table class="table table-bordered table-condensed"> <thead>   <tr>          <th class="table-sr" style="width: 50%;">Child Document</th>          <th class="table-sr" style="width: 50%;">Non Child Document</th>    </tr> </thead> <tbody> <tr>          <td>                   <p> To access parent document field use parent.fieldname and to access child table document field use doc.fieldname </p>           </td>          <td>                     <p>To access document field use doc.fieldname </p>          </td> </tr> <tr>         <td>                    <p><b>Example: </b> parent.doctype == "Stock Entry" and doc.item_code == "Test" </p>          </td>          <td>                    <p><b>Example: </b> doc.doctype == "Stock Entry" and doc.purpose == "Manufacture"</p>               </td> </tr>  </tbody> </table>        |
| applicable_condition_example_section | Column Break |  |
| column_break_4 | Column Break |  |
| column_break_13 | Section Break |  |
| conditional_rule_examples_section | Section Break | Conditional Rule Examples |
| conditional_mandatory_section | Section Break | Mandatory Section |
| column_break_niy2u | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_inventory_dimension_name (name)
- INDEX ix_inventory_dimension_reference_document (name, reference_document)
- UNIQUE INDEX uq_inventory_dimension_dimension_name (dimension_name)
- INDEX ix_inventory_dimension_document_type (name, document_type)

---

3.8 item

Description: Item — A product or service you buy, sell or keep in stock.. Served by the `stock` microservice. Naming: field:item_code. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item\item.py` (+ test file)
- class members (65): onload [pending], autoname [pending], after_insert [pending], validate [ported], on_update [pending], validate_description [method (not ported)], validate_customer_provided_part [method (not ported)], get_selling_price_list [method (not ported)], add_price [method (not ported)], validate_opening_stock [method (not ported)], set_opening_stock [method (not ported)], validate_fixed_asset [method (not ported)], validate_retain_sample [method (not ported)], validate_shelf_life [method (not ported)], clear_retain_sample [method (not ported)], add_default_uom_in_conversion_factor_table [method (not ported)], validate_item_tax_net_rate_range [method (not ported)], validate_conversion_factor [method (not ported)], validate_removed_uoms_not_in_item_price [method (not ported)], validate_item_type [method (not ported)], validate_naming_series [method (not ported)], check_for_active_boms [method (not ported)], fill_customer_code [method (not ported)], check_item_tax [method (not ported)], validate_barcode [method (not ported)], validate_warehouse_for_reorder [method (not ported)], stock_ledger_created [method (not ported)], has_submitted_assets [method (not ported)], update_item_price [method (not ported)], on_trash [pending], before_rename [pending], after_rename [pending], rename_lead_time [method (not ported)], delete_old_bins [method (not ported)], validate_duplicate_item_in_stock_reconciliation [method (not ported)], validate_properties_before_merge [method (not ported)], validate_shared_serial_batch_numbers_before_merge [method (not ported)], validate_duplicate_product_bundles_before_merge [method (not ported)], validate_duplicate_lead_times_before_merge [method (not ported)], set_last_purchase_rate [method (not ported)], recalculate_bin_qty [method (not ported)], update_bom_item_desc [method (not ported)], validate_item_defaults [method (not ported)], update_defaults_from_item_group [method (not ported)], update_variants [method (not ported)], validate_variant [method (not ported)], validate_has_variants [method (not ported)], validate_attributes_in_variants [method (not ported)], validate_stock_exists_for_template_item [method (not ported)], validate_variant_based_on_change [method (not ported)], validate_uom [method (not ported)], validate_uom_conversion_factor [method (not ported)], validate_default_uoms [method (not ported)], validate_attributes [method (not ported)], validate_variant_attributes [method (not ported)], has_attribute_changes [method (not ported)], validate_standard_cost_change [method (not ported)], is_standard_cost_valuation_change [method (not ported)], cant_change [method (not ported)], validate_serial_no_wise_valuation [method (not ported)], set_valuation_method_for_serial_no_wise_valuation [method (not ported)], validate_serialized_change_with_bundle [method (not ported)], _get_linked_submitted_documents [method (not ported)], validate_auto_reorder_enabled_in_stock_settings [method (not ported)], validate_serial_and_batch_no_enabled_in_stock_settings [method (not ported)]
- whitelisted server methods (6): get_item_details, get_uom_conv_factor, get_item_attribute, get_asset_naming_series, get_item_prices, make_opening_stock_entry
- module functions (28): convert_erpnext_to_barcodenumber, make_item_price, get_timeline_data, validate_end_of_life, validate_is_stock_item, validate_cancelled_item, get_last_purchase_details, get_purchase_voucher_details, rebuild_bin_reservations, check_stock_uom_with_bin, get_item_defaults, set_item_default, _get_item_details, _get_conv_factor_via_intermediate_uom, _get_conv_factor_via_shared_uom, get_allowed_uoms, get_uom_conversions, validate_item_uoms, update_variants, validate_item_defaults, validate_item_default_company_links, validate_expense_pair_account_currency, validate_default_inventory_account, get_child_warehouses, create_opening_stock_reconciliation, set_opening_stock_serial_batch_bundle, get_default_warehouse_for_opening_stock, on_doctype_update

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:item_code · `description`=A product or service you buy, sell or keep in stock. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/item · `editable_grid`=1 · `icon`=package · `image_field`=image · `links`=[] · `make_attachments_public`=1 · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_name,description,item_group,customer_code · `show_name_in_global_search`=1 · `show_preview_popup`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=item_name · `track_changes`=1

Permissions (10 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock Manager |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |  |
| Stock User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |  |
| Sales User |  |  |  |  |  |  | 1 |  |  |  |  |  |
| Purchase User |  |  |  |  |  |  | 1 |  |  |  |  |  |
| Maintenance User |  |  |  |  |  |  | 1 |  |  |  |  |  |
| Accounts User |  |  |  |  |  |  | 1 |  |  |  |  |  |
| Manufacturing User |  |  |  |  |  |  | 1 |  |  |  |  |  |
| Desk User |  |  | 1 | 1 |  | 1 |  | 1 | 1 |  | 1 |  |
| Item Manager |  |  |  |  |  |  | 1 |  |  | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: STO-ITEM-.YYYY.- {set_only_once=1} |
| item_code | VARCHAR(140) NOT NULL | unique {bold=1; in_global_search=1; oldfieldname=item_code; oldfieldtype=Data} |
| variant_of | VARCHAR(140) | FK → item; If item is a variant of another item then description, image, pricing, taxes etc will be set from the template unless explicitly specified {depends_on=variant_of; ignore_user_permissions=1; in_standard_filter=1; link_filters=[["Item","has_variants","=",1]]; read_only=1; search_index=1; set_only_once=1} |
| item_name | VARCHAR(140) | Item Name {allow_in_quick_entry=1; bold=1; in_global_search=1; in_import_template=1; oldfieldname=item_name; oldfieldtype=Data; search_index=1} |
| item_group | VARCHAR(140) NOT NULL | FK → item_group {in_preview=1; in_standard_filter=1; oldfieldname=item_group; oldfieldtype=Link; search_index=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {ignore_user_permissions=1; oldfieldname=stock_uom; oldfieldtype=Link} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | Disabled items cannot be selected in any transaction.; default 0 {search_index=1; show_description_on_click=1} |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | Allow substituting this item with an alternative from the Item Alternative list when stock is unavailable.; default 0 {show_description_on_click=1} |
| is_stock_item | TINYINT(1) NOT NULL DEFAULT 0 | ERPNext will make a stock ledger entry for each transaction of this item. Keep unchecked for non-stock or service items.; default 1 {allow_in_quick_entry=1; bold=1; in_import_template=1; oldfieldname=is_stock_item; oldfieldtype=Select; read_only_depends_on=eval:doc.is_fixed_asset} |
| include_item_in_manufacturing | TINYINT(1) NOT NULL DEFAULT 0 | Enable for raw material items used in BOM. Uncheck for additional services like 'washing' used in manufacturing.; default 1 {depends_on=eval:!doc.is_fixed_asset; in_import_template=1} |
| opening_stock | DECIMAL(18,6) | Opening Stock {bold=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {depends_on=is_stock_item; in_import_template=1; non_negative=1} |
| standard_rate | DECIMAL(18,6) | Creates an Item Price automatically when the item is saved {bold=1; depends_on=eval:doc.__islocal && doc.is_sales_item; in_import_template=1} |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | Enable if this item is a company asset like machinery or furniture.; default 0 {allow_in_quick_entry=1; in_import_template=1; read_only_depends_on=eval:doc.is_stock_item} |
| asset_category | VARCHAR(140) | FK → asset_category {allow_in_quick_entry=1; depends_on=is_fixed_asset; in_import_template=1; mandatory_depends_on=is_fixed_asset} |
| asset_naming_series | VARCHAR(140) | Asset Naming Series {depends_on=is_fixed_asset} |
| image | VARCHAR(500) | Image {in_preview=1; print_hide=1} |
| brand | VARCHAR(140) | FK → brand {in_import_template=1; oldfieldname=brand; oldfieldtype=Link; print_hide=1} |
| description | TEXT | Description {in_import_template=1; in_preview=1; oldfieldname=description; oldfieldtype=Text} |
| barcodes | Table | Child rows → `item_barcode` |
| shelf_life_in_days | INT | Shelf Life In Days {depends_on=has_expiry_date; mandatory_depends_on=eval:doc.has_batch_no && doc.has_expiry_date; non_negative=1} |
| end_of_life | DATE | Defines the date after which the item can no longer be used in transactions or manufacturing; default 2099-12-31 {depends_on=is_stock_item; oldfieldname=end_of_life; oldfieldtype=Date; show_description_on_click=1} |
| default_material_request_type | VARCHAR(140) | one of: Purchase, Material Transfer, Material Issue, Manufacture, Customer Provided; default Purchase |
| valuation_method | VARCHAR(140) | one of: , FIFO, Moving Average, LIFO, Standard Cost; Serialized items are valued at Moving Average once stock transactions exist and Serial No Wise Valuation is disabled. {depends_on=is_stock_item; documentation_url=https://docs.frappe.io/erpnext/change-valuation-method} |
| warranty_period | VARCHAR(140) | Warranty Period (in days) {depends_on=eval:doc.is_stock_item; oldfieldname=warranty_period; oldfieldtype=Data} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {depends_on=is_stock_item; non_negative=1} |
| weight_uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.is_stock_item; ignore_user_permissions=1} |
| reorder_levels | Table | Child rows → `item_reorder` |
| uoms | Table | Child rows → `uom_conversion_detail` {oldfieldname=uom_conversion_details; oldfieldtype=Table} |
| has_batch_no | TINYINT(1) NOT NULL DEFAULT 0 | Track this item in batches. Cannot be changed after a stock transaction exists.; default 0 {depends_on=eval:doc.is_stock_item; in_import_template=1; oldfieldname=has_batch_no; oldfieldtype=Select; show_description_on_click=1} |
| create_new_batch | TINYINT(1) NOT NULL DEFAULT 0 | Batch number will be auto-created in format AAAA.00001 if not specified in transactions. Leave blank to always enter batch numbers manually.; default 0 {depends_on=has_batch_no} |
| batch_number_series | VARCHAR(140) | Example: ABCD.#####. If series is set and Batch No is not mentioned in transactions, then automatic batch number will be created based on this series. If you always want to explicitly mention Batch No for this item, leave this blank. Note: this setting will take priority over the Naming Series Prefix in Stock Settings. {depends_on=eval:doc.has_batch_no==1 && doc.create_new_batch==1; show_description_on_click=1; translatable=1} |
| has_expiry_date | TINYINT(1) NOT NULL DEFAULT 0 | Batch number will be created based on expiry date. Expiry dates can be set in the Batch master.; default 0 {depends_on=has_batch_no} |
| retain_sample | TINYINT(1) NOT NULL DEFAULT 0 | Enable to reserve a small sample from each batch for any analysis arising ahead; default 0 {depends_on=has_batch_no; documentation_url=https://docs.frappe.io/erpnext/retain-sample-stock; show_description_on_click=1} |
| sample_quantity | INT | Maximum sample quantity that can be retained {depends_on=eval: (doc.retain_sample && doc.has_batch_no)} |
| has_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | Track each unit with a unique serial number for warranty and return tracking. Cannot be changed after a stock transaction exists.; default 0 {depends_on=eval:doc.is_stock_item; in_import_template=1; oldfieldname=has_serial_no; oldfieldtype=Select; show_description_on_click=1} |
| serial_no_series | VARCHAR(140) | Example: ABCD.##### If series is set and Serial No is not mentioned in transactions, then automatic serial number will be created based on this series. If you always want to explicitly mention Serial Nos for this item. leave this blank. {depends_on=has_serial_no; show_description_on_click=1} |
| use_serial_no_wise_valuation | TINYINT(1) NOT NULL DEFAULT 0 | Value every outward movement at each Serial No's own incoming rate. If unchecked, the item is valued at Moving Average once stock transactions exist. Cannot be enabled once Serial Nos exist for this item.; default 1 {depends_on=eval:doc.is_stock_item && doc.has_serial_no; show_description_on_click=1} |
| has_variants | TINYINT(1) NOT NULL DEFAULT 0 | If this item has variants, then it cannot be selected in sales orders etc.; default 0 {depends_on=eval:!doc.variant_of; in_standard_filter=1; show_description_on_click=1} |
| variant_based_on | VARCHAR(140) | one of: Item Attribute, Manufacturer; default Item Attribute {depends_on=has_variants} |
| attributes | Table | Child rows → `item_variant_attribute` {depends_on=eval:(doc.has_variants || doc.variant_of) && doc.variant_based_on==='Item Attribute'; mandatory_depends_on=eval:(doc.has_variants || doc.variant_of) && doc.variant_based_on==='Item Attribute'} |
| item_defaults | Table | Child rows → `item_default` |
| is_purchase_item | TINYINT(1) NOT NULL DEFAULT 0 | Allow this item to be used in purchase transactions.; default 1 {in_import_template=1; read_only_depends_on=eval: doc.is_customer_provided_item; show_description_on_click=1} |
| purchase_uom | VARCHAR(140) | FK → uom {depends_on=eval: doc.is_purchase_item} |
| min_order_qty | DECIMAL(18,6) | Minimum quantity should be as per Stock UOM  ; default 0.00 {depends_on=is_stock_item; non_negative=1; oldfieldname=min_order_qty; oldfieldtype=Currency} |
| safety_stock | DECIMAL(18,6) | Minimum stock level to maintain as a buffer. Used to calculate recommended reorder level: Reorder Level = Safety Stock + (Average Daily Consumption × Lead Time). {non_negative=1} |
| lead_time_days | INT | Average time taken by the supplier to deliver {non_negative=1; oldfieldname=lead_time_days; oldfieldtype=Int} |
| last_purchase_rate | DECIMAL(18,6) | The rate at which this item was last purchased via a Purchase Invoice. Auto-updated by the system. {no_copy=1; non_negative=1; oldfieldname=last_purchase_rate; oldfieldtype=Currency; read_only=1} |
| is_customer_provided_item | TINYINT(1) NOT NULL DEFAULT 0 | Enable if this item is provided by a customer and received via Stock Entry.; default 0 {read_only_depends_on=eval: doc.is_purchase_item; show_description_on_click=1} |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | If checked, this item is treated as drop-shipped by default in Sales Orders, Sales Invoices and Purchase Orders. The flag can be overridden on each transaction line.; default 0 {print_hide=1} |
| supplier_items | Table | Child rows → `item_supplier` |
| country_of_origin | VARCHAR(140) | FK → country |
| customs_tariff_number | VARCHAR(140) | FK → customs_tariff_number |
| sales_uom | VARCHAR(140) | FK → uom {depends_on=eval: doc.is_sales_item} |
| is_sales_item | TINYINT(1) NOT NULL DEFAULT 0 | Allow this item to be used in sales transactions.; default 1 {in_import_template=1; show_description_on_click=1} |
| max_discount | DECIMAL(18,6) | Maximum discount % allowed when selling this item. Eg: if set to 20%, a discount greater than 20% cannot be applied in sales transactions. {oldfieldname=max_discount; oldfieldtype=Currency} |
| enable_deferred_revenue | TINYINT(1) NOT NULL DEFAULT 0 | Income from this item will be recognized over a period of months instead of all at once. Eg: annual subscription paid upfront.; default 0 |
| no_of_months | INT | No of Months (Revenue) {depends_on=enable_deferred_revenue; non_negative=1} |
| enable_deferred_expense | TINYINT(1) NOT NULL DEFAULT 0 | Expense for this item will be recognized over a period of months. Eg: prepaid insurance or annual software license; default 0 |
| no_of_months_exp | INT | No of Months (Expense) {depends_on=enable_deferred_expense; non_negative=1} |
| customer_items | Table | Child rows → `item_customer_detail` |
| taxes | Table | Child rows → `item_tax` {oldfieldname=item_tax; oldfieldtype=Table} |
| inspection_required_before_purchase | TINYINT(1) NOT NULL DEFAULT 0 | A quality inspection must be completed before generating a Purchase Receipt for this item.; default 0 {oldfieldname=inspection_required; oldfieldtype=Select; show_description_on_click=1} |
| inspection_required_before_delivery | TINYINT(1) NOT NULL DEFAULT 0 | A quality inspection must be completed before generating a Delivery Note for this item.; default 0 {show_description_on_click=1} |
| quality_inspection_template | VARCHAR(140) | FK → quality_inspection_template {print_hide=1} |
| default_bom | VARCHAR(140) | FK → bom {ignore_user_permissions=1; no_copy=1; oldfieldname=default_bom; oldfieldtype=Link; read_only=1} |
| is_sub_contracted_item | TINYINT(1) NOT NULL DEFAULT 0 | Enable if a vendor manufactures this item for you. You can choose to provide them raw materials using the default BOM.; default 0 {oldfieldname=is_sub_contracted_item; oldfieldtype=Select} |
| customer_code | TEXT | Customer Code {no_copy=1; print_hide=1} |
| total_projected_qty | DECIMAL(18,6) | Total Projected Qty {print_hide=1; read_only=1} |
| over_delivery_receipt_allowance | DECIMAL(18,6) | Percentage by which over-delivery or over-receipt is allowed against a Sales/Purchase Order for this item. If not set, value from Stock Settings will be used. {depends_on=eval:!doc.__islocal && !doc.is_fixed_asset; non_negative=1; oldfieldname=tolerance; oldfieldtype=Currency} |
| over_billing_allowance | DECIMAL(18,6) | Percentage by which over-billing is allowed against a Sales/Purchase Order for this item. If not set, value from Accounts Settings will be used. {depends_on=eval:!doc.__islocal && !doc.is_fixed_asset; non_negative=1} |
| auto_create_assets | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_fixed_asset} |
| default_item_manufacturer | VARCHAR(140) | FK → manufacturer {read_only=1} |
| default_manufacturer_part_no | VARCHAR(140) | Default Manufacturer Part No {read_only=1} |
| grant_commission | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, sales from this item will be included in Sales Person and Sales Partner commission calculations; default 1 {show_description_on_click=1} |
| is_grouped_asset | TINYINT(1) NOT NULL DEFAULT 0 | Creates a single grouped asset instead of individual assets when purchased in bulk.; default 0 {depends_on=eval: doc.is_fixed_asset && doc.auto_create_assets; show_description_on_click=1} |
| allow_negative_stock | TINYINT(1) NOT NULL DEFAULT 0 | Allow stock to go below zero for this item, even if negative stock is disabled in Stock Settings.; default 0 |
| purchase_tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {depends_on=is_purchase_item} |
| sales_tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category {depends_on=is_sales_item} |
| restrict_to_companies | TINYINT(1) NOT NULL DEFAULT 0 | If checked, this Item is only available for transactions in the companies listed below.; default 0 {permlevel=1} |
| allowed_companies | Table MultiSelect | Child rows → `company_restriction` {depends_on=eval:doc.restrict_to_companies; mandatory_depends_on=eval:doc.restrict_to_companies; permlevel=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (54) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break0 | Column Break |  |
| section_break_11 | Section Break | Description |
| sb_barcodes | Section Break | Barcodes |
| inventory_section | Tab Break | Inventory |
| column_break1 | Column Break |  |
| reorder_section | Section Break | Auto re-order |
| unit_of_measure_conversion | Section Break |  |
| serial_nos_and_batches | Section Break | Serial Nos / Batches |
| column_break_37 | Column Break |  |
| variants_section | Tab Break | Variants |
| purchase_details_cb | Column Break |  |
| supplier_details | Section Break | Supplier Details |
| foreign_trade_details | Section Break | Foreign Trade Details |
| column_break_59 | Column Break |  |
| sales_details | Tab Break | Sales |
| column_break3 | Column Break |  |
| customer_details | Section Break | Customer Details |
| item_tax_section_break | Tab Break | Tax |
| manufacturing | Tab Break | Manufacturing |
| column_break_74 | Column Break |  |
| inventory_settings_section | Section Break | Inventory Settings |
| purchasing_tab | Tab Break | Purchasing |
| quality_tab | Tab Break | Quality |
| details | Tab Break | Details |
| dashboard_tab | Tab Break | Connections |
| accounting | Tab Break | Accounting |
| column_break_9s9o | Column Break |  |
| deferred_accounting_section | Section Break | Deferred Accounting |
| section_break_znra | Section Break |  |
| column_break_wugd | Column Break |  |
| section_break_oilf | Section Break |  |
| column_break_aytr | Column Break |  |
| section_break_fxqz | Section Break |  |
| column_break_ltlb | Column Break |  |
| column_break_cqdk | Column Break |  |
| inventory_valuation_section | Section Break | Inventory Valuation |
| section_break_gjns | Section Break |  |
| column_break_ixrh | Column Break |  |
| column_break_pxjh | Column Break |  |
| section_break_xili | Section Break |  |
| column_break_vipt | Column Break |  |
| stock_levels_html | HTML | Stock Levels HTML |
| section_break_wfkx | Section Break |  |
| section_break_ylma | Section Break |  |
| uom_tab | Tab Break | UOM |
| stock_levels_section | Section Break | Stock Levels |
| uom_conversion_details_column | Column Break | UOM Conversion Details |
| uom_help_html | HTML | <div style="margin-bottom:10px; color: var(--gray-500) !important;">Define alternate units for this item. Eg: 1 Box = 12 Nos, set conversion factor as 12. (Will also apply for variants) <a href="https://docs.frappe.io/erpnext/uom" target="_blank">Learn more &#8594;</a></div> |
| section_break_zlmj | Section Break | Item Attributes |
| column_break_kpmi | Column Break |  |
| prices_html | HTML | Prices HTML |
| pricing_tab | Tab Break | Pricing |
| item_prices_column | Column Break | Item Prices |
| company_restrictions_section | Section Break | Company Restrictions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_name (name)
- UNIQUE INDEX uq_item_item_code (item_code)
- INDEX ix_item_variant_of (name, variant_of)
- INDEX ix_item_variant_of_search (variant_of)
- INDEX ix_item_item_name_search (item_name)
- INDEX ix_item_item_group (name, item_group)
- INDEX ix_item_item_group_search (item_group)
- INDEX ix_item_stock_uom (name, stock_uom)
- INDEX ix_item_disabled_search (disabled)
- INDEX ix_item_asset_category (name, asset_category)
- INDEX ix_item_brand (name, brand)
- INDEX ix_item_weight_uom (name, weight_uom)
- INDEX ix_item_purchase_uom (name, purchase_uom)
- INDEX ix_item_country_of_origin (name, country_of_origin)
- INDEX ix_item_customs_tariff_number (name, customs_tariff_number)
- INDEX ix_item_sales_uom (name, sales_uom)
- INDEX ix_item_quality_inspection_template (name, quality_inspection_template)
- INDEX ix_item_default_bom (name, default_bom)
- INDEX ix_item_default_item_manufacturer (name, default_item_manufacturer)
- INDEX ix_item_purchase_tax_withholding_category (name, purchase_tax_withholding_category)
- INDEX ix_item_sales_tax_withholding_category (name, sales_tax_withholding_category)

---

3.9 item_alternative

Description: Item Alternative — An item you can use in place of another.. Served by the `stock` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_alternative\item_alternative.py` (+ test file)
- class members (4): validate [ported], has_alternative_item [method (not ported)], validate_alternative_item [method (not ported)], validate_duplicate [method (not ported)]
- module functions (2): get_alternative_item_pairs, get_alternative_items

Doc meta: `actions`=[] · `description`=An item you can use in place of another. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/item-alternative · `editable_grid`=1 · `icon`=replace · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=item_code · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| alternative_item_code | VARCHAR(140) NOT NULL | FK → item |
| two_way | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| item_name | Read Only | Item Name |
| alternative_item_name | Read Only | Alternative Item Name |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_alternative_name (name)
- INDEX ix_item_alternative_item_code (name, item_code)
- INDEX ix_item_alternative_alternative_item_code (name, alternative_item_code)

---

3.10 item_attribute

Description: Item Attribute — A property item variants differ by, like size or colour.. Served by the `stock` microservice. Naming: field:attribute_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_attribute\item_attribute.py` (+ test file)
- class members (9): validate [ported], on_update [pending], set_enabled_disabled_in_items [method (not ported)], get_variants_using_attribute [method (not ported)], validate_exising_items [method (not ported)], get_removed_attribute_values [method (not ported)], validate_numeric_change [method (not ported)], validate_numeric [method (not ported)], validate_duplication [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:attribute_name · `description`=A property item variants differ by, like size or colour. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/item-attribute · `icon`=tags · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | read | report | share | write |
|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| attribute_name | VARCHAR(140) NOT NULL | unique |
| numeric_values | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| from_range | DECIMAL(18,6) | default 0 |
| increment | DECIMAL(18,6) | default 0 |
| to_range | DECIMAL(18,6) | default 0 |
| item_attribute_values | Table | Child rows → `item_attribute_value` |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_4 | Section Break |  |
| column_break_8 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_vbik | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_attribute_name (name)
- UNIQUE INDEX uq_item_attribute_attribute_name (attribute_name)

---

3.11 item_lead_time

Description: Item Lead Time — How long it takes to get or make an item.. Served by the `stock` microservice. Naming: field:item_code. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_lead_time\item_lead_time.py` (+ test file)
- class members (4): validate [ported], set_capacity_per_day [method (not ported)], has_manufacturing_inputs_changed [method (not ported)], validate_supplier_lead_times [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:item_code · `description`=How long it takes to get or make an item. · `grid_page_length`=50 · `icon`=clock · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (5 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item; unique |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| buffer_time | INT | In Days {non_negative=1} |
| no_of_shift | INT | default 1 {non_negative=1} |
| manufacturing_time_in_mins | INT | Per Unit Time in Mins {non_negative=1} |
| total_workstation_time | INT | Per Day Shift Time (In Hours) * No of Workstations * No of Shift |
| daily_yield | DECIMAL(18,6) | (Good Units Produced / Total Units Produced) × 100; default 90 {non_negative=1} |
| capacity_per_day | INT | (Daily Yield * No of Units Produced) / 100 |
| no_of_units_produced | INT | (Total Workstation Time / Manufacturing Time) * 60 |
| purchase_time | INT | In Days {non_negative=1} |
| shift_time_in_hours | INT | Per Day {non_negative=1} |
| no_of_workstations | INT | Similar types of workstations where the same operations run in parallel. {non_negative=1} |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; read_only=1} |
| supplier_lead_times | Table | Child rows → `item_lead_time_supplier` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_qwyo | Column Break |  |
| section_break_fwyn | Section Break | Purchase |
| purchase_and_other_column | Column Break |  |
| column_break_lsfp | Column Break |  |
| manufacturing_section | Section Break | Workstation |
| column_break_bbsv | Column Break |  |
| column_break_yilv | Column Break |  |
| section_break_wuqi | Section Break | Manufacturing |
| column_break_cdqv | Column Break |  |
| item_details_tab | Tab Break | Item Details |
| purchase_lead_time_tab | Tab Break | Purchase Time |
| supplier_lead_time_section | Section Break | Supplier Wise Purchase Time |
| manufacturing_time_tab | Tab Break | Manufacturing Time |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_lead_time_name (name)
- INDEX ix_item_lead_time_item_code (name, item_code)
- UNIQUE INDEX uq_item_lead_time_item_code (item_code)
- INDEX ix_item_lead_time_stock_uom (name, stock_uom)

---

3.12 item_manufacturer

Description: Item Manufacturer — Stock module document. Served by the `stock` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_manufacturer\item_manufacturer.py` (+ test file)
- class members (7): validate [ported], on_trash [pending], validate_duplicate_entry [method (not ported)], manage_default_item_manufacturer [method (not ported)], has_default_changed [method (not ported)], clear_item_default [method (not ported)], set_item_default [method (not ported)]
- whitelisted server methods (1): get_item_manufacturer_part_no
- module functions (1): _get_item_manufacturer_part_no

Doc meta: `actions`=[] · `allow_import`=1 · `editable_grid`=1 · `icon`=factory · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=item_code · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| manufacturer | VARCHAR(140) NOT NULL | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) NOT NULL | Manufacturer Part Number |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| description | TEXT | Description {fetch_from=item_code.description; read_only=1} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_manufacturer_name (name)
- INDEX ix_item_manufacturer_manufacturer (name, manufacturer)
- INDEX ix_item_manufacturer_item_code (name, item_code)

---

3.13 item_price

Description: Item Price — The price of an item in a price list.. Served by the `stock` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_price\item_price.py` (+ test file)
- class members (11): validate [ported], validate_item [method (not ported)], update_price_list_details [method (not ported)], update_item_details [method (not ported)], validate_item_template [method (not ported)], check_duplicates [method (not ported)], get_duplicate_price_query [method (not ported)], get_match_condition [method (not ported)], clear_party_not_applicable [method (not ported)], validate_batch [method (not ported)], before_save [pending]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `description`=The price of an item in a price list. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/item-price · `grid_page_length`=50 · `icon`=tag · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=item_name · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | import | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_filter=1; in_global_search=1; in_standard_filter=1; oldfieldname=price_list_name; oldfieldtype=Select; search_index=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom {fetch_from=item_code.stock_uom; fetch_if_empty=1} |
| packing_unit | INT | Quantity  that must be bought or sold per UOM; default 0 |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| brand | VARCHAR(140) | FK → brand {fetch_from=item_code.brand; read_only=1} |
| item_description | TEXT | Item Description {read_only=1} |
| price_list | VARCHAR(140) NOT NULL | FK → price_list {in_global_search=1; in_standard_filter=1; search_index=1} |
| customer | VARCHAR(140) | FK → customer {bold=1; depends_on=eval:doc.selling == 1} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.buying == 1} |
| buying | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| selling | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| currency | VARCHAR(140) | FK → currency {bold=1; fetch_from=price_list.currency; read_only=1} |
| price_list_rate | DECIMAL(18,6) NOT NULL | Rate {in_filter=1; in_global_search=1; oldfieldname=ref_rate; oldfieldtype=Currency} |
| valid_from | DATE | default Today |
| lead_time_days | INT | default 0 |
| valid_upto | DATE | Valid Up To |
| note | TEXT | Note |
| reference | VARCHAR(140) | Reference {in_standard_filter=1} |
| batch_no | VARCHAR(140) | FK → batch |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_17 | Column Break |  |
| price_list_details | Section Break | Price List |
| column_break_3 | Column Break |  |
| item_details | Section Break | fa fa-tag |
| col_br_1 | Column Break |  |
| section_break_15 | Section Break |  |
| column_break_18 | Column Break |  |
| section_break_24 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_price_name (name)
- INDEX ix_item_price_item_code (name, item_code)
- INDEX ix_item_price_item_code_search (item_code)
- INDEX ix_item_price_uom (name, uom)
- INDEX ix_item_price_brand (name, brand)
- INDEX ix_item_price_price_list (name, price_list)
- INDEX ix_item_price_price_list_search (price_list)
- INDEX ix_item_price_customer (name, customer)
- INDEX ix_item_price_supplier (name, supplier)
- INDEX ix_item_price_currency (name, currency)
- INDEX ix_item_price_batch_no (name, batch_no)

---

3.14 item_standard_cost

Description: Item Standard Cost — The planned cost of an item, to compare with what it actually cost.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_standard_cost\item_standard_cost.py` (+ test file)
- class members (20): validate [ported], before_submit [method (not ported)], validate_no_negative_stock [method (not ported)], get_source_reconciliation_qty [method (not ported)], warn_backdated_transactions_will_be_blocked [method (not ported)], validate_item [method (not ported)], validate_effective_date [method (not ported)], validate_rate [method (not ported)], on_submit [pending], before_cancel [method (not ported)], validate_revaluation_entry_is_own [method (not ported)], has_stock_activity_on_or_after_effective_date [method (not ported)], validate_no_stock_activity_on_or_after_effective_date [method (not ported)], on_cancel [pending], create_revaluation_entry [method (not ported)], get_revaluation_posting_time [method (not ported)], get_warehouse_wise_balance [method (not ported)], get_last_standard_cost [method (not ported)], get_last_sle_date [method (not ported)], has_any_sle [method (not ported)]
- module functions (8): submit_as_system_entry, get_item_standard_rate, has_item_standard_cost, clear_item_standard_rate_cache, get_purchase_price_variance_account, get_manufacturing_variance_account, get_variance_account, get_standard_cost_items

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=The planned cost of an item, to compare with what it actually cost. · `editable_grid`=1 · `icon`=coins · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: ISC-.YYYY.-; default ISC-.YYYY.- {set_only_once=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_standard_filter=1; search_index=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; search_index=1} |
| standard_rate | DECIMAL(18,6) NOT NULL | Standard Valuation Rate |
| effective_date | DATE NOT NULL | default Today |
| revaluation_entry | VARCHAR(140) | FK → stock_reconciliation; Stock Reconciliation that revalues on-hand stock to this standard rate: auto-created when the rate is changed here, or the reconciliation that captured this rate (opening entry or rate change). {no_copy=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → item_standard_cost {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_main | Column Break |  |
| revaluation_section | Section Break | Revaluation |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_standard_cost_name (name)
- INDEX ix_item_standard_cost_item_code (name, item_code)
- INDEX ix_item_standard_cost_item_code_search (item_code)
- INDEX ix_item_standard_cost_company (name, company)
- INDEX ix_item_standard_cost_company_search (company)
- INDEX ix_item_standard_cost_revaluation_entry (name, revaluation_entry)
- INDEX ix_item_standard_cost_amended_from (name, amended_from)
- INDEX ix_item_standard_cost_amended_from_search (amended_from)

---

3.15 item_variant_settings

Description: Item Variant Settings — Stock module document. Served by the `stock` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_variant_settings\item_variant_settings.py` (+ test file)
- class members (3): set_default_fields [method (not ported)], remove_invalid_fields_for_copy_fields_in_variants [method (not ported)], validate [ported]

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| do_not_update_variants | TINYINT(1) NOT NULL DEFAULT 0 | Fields will be copied over only at time of creation.; default 0 |
| allow_rename_attribute_value | TINYINT(1) NOT NULL DEFAULT 0 | Rename Attribute Value in Item Attribute.; default 0 |
| fields | Table | Child rows → `variant_field` |
| allow_different_uom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break |  |
| copy_fields_to_variant | Section Break | Copy Fields to Variant |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_variant_settings_name (name)

---

3.16 landed_cost_voucher

Description: Landed Cost Voucher — Adds freight, duty and other charges to the cost of received items.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\landed_cost_voucher\landed_cost_voucher.py` (+ test file)
- class members (28): get_items_from_purchase_receipts [method (not ported)], validate [ported], set_vendor_invoice_amounts [method (not ported)], set_total_vendor_invoices_cost [method (not ported)], validate_line_items [method (not ported)], check_mandatory [method (not ported)], validate_receipt_documents [method (not ported)], validate_expense_accounts [method (not ported)], validate_charge_account_types [method (not ported)], validate_mandatory_dimensions [method (not ported)], get_receipt_dimension [method (not ported)], set_total_taxes_and_charges [method (not ported)], set_applicable_charges_on_item [method (not ported)], distribute_charges [method (not ported)], validate_applicable_charges_for_item [method (not ported)], get_charge_sign_basis [method (not ported)], get_rows_following_the_basis_total [method (not ported)], validate_charges_follow_total_sign [method (not ported)], get_receipt_document_details [method (not ported)], on_submit [pending], on_cancel [pending], update_project_purchase_cost [method (not ported)], update_claimed_landed_cost [method (not ported)], validate_vendor_invoice_claims [method (not ported)], update_landed_cost [method (not ported)], validate_asset_qty_and_status [method (not ported)], update_rate_in_serial_no_for_non_asset_items [method (not ported)], get_vendor_invoice_amount [method (not ported)]
- module functions (15): get_existing_receipt_rows, check_receipt_document_access, get_pr_items, get_vendor_invoices, absorb_rounding_difference, get_claimed_landed_cost, get_unclaimed_amount, get_vendor_invoice_query, set_landed_cost_voucher_amount, get_landed_cost_by_receipt_row, has_landed_cost_amount, get_lcv_dimension_fields, get_row_dimensions, get_custom_dimension_overrides, get_item_account_wise_lcv_entries

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Adds freight, duty and other charges to the cost of received items. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/landed-cost-voucher · `grid_page_length`=50 · `icon`=ship · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | amend | cancel | create | delete | export | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-LCV-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| purchase_receipts | Table | Child rows → `landed_cost_purchase_receipt` |
| items | Table | Child rows → `landed_cost_item` {no_copy=1} |
| taxes | Table | Child rows → `landed_cost_taxes_and_charges` |
| total_taxes_and_charges | DECIMAL(18,6) NOT NULL | Total Landed Cost (Company Currency) {read_only=1} |
| distribute_charges_based_on | VARCHAR(140) NOT NULL | one of: Qty, Amount, Distribute Manually |
| amended_from | VARCHAR(140) | FK → landed_cost_voucher {no_copy=1; print_hide=1; read_only=1} |
| posting_date | DATE NOT NULL | default Today |
| vendor_invoices | Table | Child rows → `landed_cost_vendor_invoice` |
| total_vendor_invoices_cost | DECIMAL(18,6) | Total Vendor Invoices Cost (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| purchase_receipt_items | Section Break | Items |
| get_items_from_purchase_receipts | Button | Get Items |
| sec_break1 | Section Break | Applicable Charges |
| section_break_9 | Section Break |  |
| col_break1 | Column Break |  |
| sec_break2 | Section Break |  |
| landed_cost_help | HTML | Landed Cost Help |
| column_break_2 | Column Break |  |
| section_break_5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_landed_cost_voucher_name (name)
- INDEX ix_landed_cost_voucher_company (name, company)
- INDEX ix_landed_cost_voucher_amended_from (name, amended_from)

---

3.17 manufacturer

Description: Manufacturer — A company that makes the items you buy or sell.. Served by the `stock` microservice. Naming: field:short_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\manufacturer\manufacturer.py` (+ test file)
- class members (1): onload [pending]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:short_name · `description`=A company that makes the items you buy or sell. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/manufacturer · `icon`=factory · `links`=[] · `row_format`=Dynamic · `search_fields`=short_name, full_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=short_name

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| short_name | VARCHAR(140) NOT NULL | Limited to 12 characters; unique |
| full_name | VARCHAR(140) | Full Name |
| website | VARCHAR(140) | Website |
| country | VARCHAR(140) | FK → country |
| logo | VARCHAR(500) | Logo |
| notes | TEXT | Notes |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| address_contacts | Section Break | Address and Contacts |
| address_html | HTML | Address HTML |
| column_break_8 | Column Break |  |
| contact_html | HTML | Contact HTML |
| section_break_10 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_manufacturer_name (name)
- UNIQUE INDEX uq_manufacturer_short_name (short_name)
- INDEX ix_manufacturer_country (name, country)

---

3.18 material_request

Description: Material Request — A request to buy, transfer or make items.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\material_request\material_request.py` (+ test file)
- class members (35): __init__ [method (not ported)], check_if_already_pulled [method (not ported)], validate_with_previous_doc [method (not ported)], validate_qty_against_so [method (not ported)], set_item_amounts [method (not ported)], validate [ported], set_buying_price_list [method (not ported)], on_update [pending], update_item_rates [method (not ported)], validate_pp_qty [method (not ported)], get_plan_items [method (not ported)], before_update_after_submit [pending], clear_source_warehouse [method (not ported)], validate_material_request_type [method (not ported)], validate_customer_provided_items [method (not ported)], validate_subcontracted_items [method (not ported)], set_title [method (not ported)], on_submit [pending], before_save [pending], before_submit [method (not ported)], validate_pending_qty_in_job_card [method (not ported)], validate_pending_qty_in_work_order [method (not ported)], before_cancel [method (not ported)], check_modified_date [method (not ported)], update_status [method (not ported)], status_can_change [method (not ported)], on_cancel [pending], get_mr_items_ordered_qty [method (not ported)], update_completed_qty [method (not ported)], update_per_ordered [method (not ported)], update_requested_qty_in_job_card [method (not ported)], validate_work_order_qty [method (not ported)], update_requested_qty_in_work_order [method (not ported)], update_requested_qty [method (not ported)], update_requested_qty_in_production_plan [method (not ported)]
- whitelisted server methods (2): update_status, raise_work_orders
- module functions (8): get_qty_by_so_and_item, update_production_plan_status, update_plan_item_requested_qty, get_qty_in_plan_uom, is_valid_buying_price_list, get_list_context, get_material_requests_based_on_supplier, get_draft_work_order_qty

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=A request to buy, transfer or make items. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/material-request · `icon`=clipboard-list · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=status,transaction_date · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title

Permissions (8 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User | 1 | 1 | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing Manager |  |  |  |  |  |  |  |  | 1 | 1 |  |  |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-MR-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| material_request_type | VARCHAR(140) NOT NULL | one of: Purchase, Material Transfer, Material Issue, Manufacture, Subcontracting, Customer Provided {in_standard_filter=1} |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.material_request_type=="Customer Provided"; print_hide=1} |
| schedule_date | DATE | Required By {allow_on_submit=1; in_import_template=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; print_width=150px; remember_last_selected_value=1; search_index=1; width=150px} |
| amended_from | VARCHAR(140) | FK → material_request {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| items | Table | Child rows → `material_request_item` {allow_bulk_edit=1; oldfieldname=indent_details; oldfieldtype=Table} |
| transaction_date | DATE NOT NULL | default Today {no_copy=1; oldfieldname=transaction_date; oldfieldtype=Date; print_width=100px; search_index=1; width=100px} |
| status | VARCHAR(140) | one of: , Draft, Submitted, Stopped, Cancelled, Pending, Partially Ordered, Partially Received, Ordered, Issued, Transferred, Received {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; print_width=100px; read_only=1; search_index=1; width=100px} |
| per_ordered | DECIMAL(18,6) | % Ordered {depends_on=eval:doc.per_ordered > 0; no_copy=1; oldfieldname=per_ordered; oldfieldtype=Currency; print_hide=1; read_only=1} |
| per_received | DECIMAL(18,6) | % Received {depends_on=eval:doc.per_received > 0; no_copy=1; print_hide=1; read_only=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1; report_hide=1} |
| terms | TEXT | Terms and Conditions Content {oldfieldname=terms; oldfieldtype=Text Editor} |
| job_card | VARCHAR(140) | FK → job_card {print_hide=1; read_only=1; search_index=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {in_import_template=1} |
| set_from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.material_request_type == 'Material Transfer'; ignore_user_permissions=1} |
| transfer_status | VARCHAR(140) | one of: , Not Started, In Transit, Completed {allow_on_submit=1; depends_on=eval:doc.add_to_transit == 1; no_copy=1; read_only=1} |
| work_order | VARCHAR(140) | FK → work_order {read_only=1; search_index=1} |
| buying_price_list | VARCHAR(140) | FK → price_list |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| auto_created_via_reorder | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=auto_created_via_reorder; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (15) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| type_section | Section Break | fa fa-pushpin |
| column_break_2 | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| column_break2 | Column Break |  |
| printing_details | Section Break | Printing Details |
| terms_section_break | Section Break | fa fa-legal |
| reference | Section Break | Reference |
| warehouse_section | Section Break | Items |
| column_break5 | Column Break |  |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| status_section | Section Break | Status |
| column_break_31 | Column Break |  |
| column_break_35 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_material_request_name (name)
- INDEX ix_material_request_customer (name, customer)
- INDEX ix_material_request_company (name, company)
- INDEX ix_material_request_company_search (company)
- INDEX ix_material_request_amended_from (name, amended_from)
- INDEX ix_material_request_transaction_date_search (transaction_date)
- INDEX ix_material_request_status_search (status)
- INDEX ix_material_request_letter_head (name, letter_head)
- INDEX ix_material_request_select_print_heading (name, select_print_heading)
- INDEX ix_material_request_tc_name (name, tc_name)
- INDEX ix_material_request_job_card (name, job_card)
- INDEX ix_material_request_job_card_search (job_card)
- INDEX ix_material_request_set_warehouse (name, set_warehouse)
- INDEX ix_material_request_set_from_warehouse (name, set_from_warehouse)
- INDEX ix_material_request_work_order (name, work_order)
- INDEX ix_material_request_work_order_search (work_order)
- INDEX ix_material_request_buying_price_list (name, buying_price_list)

---

3.19 packing_slip

Description: Packing Slip — The contents and weight of each package in a delivery.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: MAT-PAC-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\packing_slip\packing_slip.py` (+ test file)
- class members (17): __init__ [method (not ported)], validate [ported], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], validate_delivery_note [method (not ported)], validate_case_nos [method (not ported)], validate_items [method (not ported)], validate_total_qty_per_reference [method (not ported)], get_reference_rows [method (not ported)], validate_reference_row [method (not ported)], validate_remaining_qty [method (not ported)], set_missing_values [method (not ported)], get_item_weights [method (not ported)], get_conversion_factors [method (not ported)], get_recommended_case_no [method (not ported)], calculate_net_total_pkg [method (not ported)]
- module functions (2): get_reference_doctype, item_details

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=MAT-PAC-.YYYY.-.##### · `description`=The contents and weight of each package in a delivery. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/packing-slip · `icon`=package · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=delivery_note · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (5 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| delivery_note | VARCHAR(140) NOT NULL | FK → delivery_note; Indicates that the package is a part of this delivery (Only Draft) {in_global_search=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-PAC-.YYYY.- {print_hide=1; set_only_once=1} |
| from_case_no | INT NOT NULL | Identification of the package for the delivery (for print) {no_copy=1; width=50px} |
| to_case_no | INT | If more than one package of the same type (for print) {no_copy=1; width=50px} |
| items | Table | Child rows → `packing_slip_item` |
| net_weight_pkg | DECIMAL(18,6) | The net weight of this package. (calculated automatically as sum of net weight of items) {no_copy=1; read_only=1} |
| net_weight_uom | VARCHAR(140) | FK → uom {no_copy=1; read_only=1} |
| gross_weight_pkg | DECIMAL(18,6) | The gross weight of the package. Usually net weight + packaging material weight. (for print) {no_copy=1} |
| gross_weight_uom | VARCHAR(140) | FK → uom {no_copy=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; print_hide=1} |
| amended_from | VARCHAR(140) | FK → packing_slip {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| packing_slip_details | Section Break |  |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| section_break0 | Section Break |  |
| column_break2 | Column Break |  |
| column_break3 | Column Break |  |
| package_item_details | Section Break |  |
| package_weight_details | Section Break | Package Weight Details |
| column_break4 | Column Break |  |
| letter_head_details | Section Break | Letter Head |
| misc_details | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_packing_slip_name (name)
- INDEX ix_packing_slip_delivery_note (name, delivery_note)
- INDEX ix_packing_slip_net_weight_uom (name, net_weight_uom)
- INDEX ix_packing_slip_gross_weight_uom (name, gross_weight_uom)
- INDEX ix_packing_slip_letter_head (name, letter_head)
- INDEX ix_packing_slip_amended_from (name, amended_from)

---

3.20 pick_list

Description: Pick List — The items and quantities to pick from the warehouse.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\pick_list\pick_list.py` (+ test file)
- class members (67): __init__ [method (not ported)], onload [pending], validate [ported], set_stock_qty [method (not ported)], get_ordered_conversion_factors [method (not ported)], before_save [pending], lock_items [method (not ported)], validate_stock_qty [method (not ported)], get_picked_qty_by_location [method (not ported)], get_qty_to_pick [method (not ported)], validate_batch_stock_qty [method (not ported)], get_qty_held_by_other_picks [method (not ported)], get_own_vouchers [method (not ported)], validate_free_stock_qty [method (not ported)], validate_warehouses [method (not ported)], check_serial_no_status [method (not ported)], validate_with_previous_doc [method (not ported)], validate_sales_order_percentage [method (not ported)], before_submit [method (not ported)], validate_pending_qty_in_work_order [method (not ported)], validate_sales_order [method (not ported)], validate_picked_items [method (not ported)], validate_picked_serial_and_batch [method (not ported)], get_bundle_qty [method (not ported)], on_submit [pending], validate_expired_batches [method (not ported)], make_bundle_using_old_serial_batch_fields [method (not ported)], on_update_after_submit [pending], on_cancel [pending], cancel_open_stock_reservation_entries [method (not ported)], delink_serial_and_batch_bundle [method (not ported)], on_update [pending], linked_serial_and_batch_bundle [method (not ported)], on_trash [pending], remove_serial_and_batch_bundle [method (not ported)], validate_serial_and_batch_bundle [method (not ported)], update_status [method (not ported)], stock_entry_exists [method (not ported)], get_transfer_status [method (not ported)], is_fully_transferred [method (not ported)], is_partially_transferred [method (not ported)], update_reference_qty [method (not ported)], update_packed_items_qty [method (not ported)], update_sales_order_item_qty [method (not ported)], update_sales_order_picking_status [method (not ported)], update_picked_qty_in_work_order [method (not ported)], create_stock_reservation_entries [method (not ported)], cancel_stock_reservation_entries [method (not ported)], validate_picked_qty [method (not ported)], set_item_locations [method (not ported)], get_excluded_warehouses [method (not ported)], aggregate_item_qty [method (not ported)], validate_for_qty [method (not ported)], before_print [pending], group_similar_items [method (not ported)], update_bundle_picked_qty [method (not ported)], get_picked_items_details [method (not ported)], update_picked_item_from_current_pick_list [method (not ported)], _get_pick_list_items [method (not ported)], _get_product_bundles [method (not ported)], _get_product_bundle_qty_map [method (not ported)], _compute_picked_qty_for_bundle [method (not ported)], update_bundle_delivered_qty [method (not ported)], _get_bundle_location_delivered_qty [method (not ported)], _set_delivery_status_from_items [method (not ported)], has_unreserved_stock [method (not ported)], has_reserved_stock [method (not ported)]
- whitelisted server methods (4): get_stock_availability, get_pending_work_orders, get_item_details, get_pick_list_query
- module functions (41): validate_no_reserved_stock, update_pick_list_status, get_material_request_pending_qty, is_live_material_request, get_picked_items_qty, get_uom_conversion_factors, get_open_pick_list_items_query, get_settled_sales_order_item_query, get_settled_material_request_item_query, get_holding_qty_case, get_pick_list_holders, cap_holds_to_pending_order_qty, get_rows_picked_at_one_location, get_qty_to_hold, get_order_stock_qty, get_remaining_pick_list_reservations, get_reservation_holders, get_work_order_pick_list_holds, get_bin_qty_map, get_availability_row, get_whole_bundle_count, get_packed_bundle_qty, get_items_with_location_and_quantity, get_available_item_locations, prioritize_locations, get_locations_based_on_required_qty, validate_picked_materials, get_blocking_pick_lists_html, filter_locations_by_picked_materials, get_available_item_locations_for_serial_and_batched_item, get_serial_nos_by_batch_and_warehouse, get_available_item_locations_for_serialized_item, get_available_item_locations_for_batched_item, get_available_item_locations_for_other_item, remove_stock_reserved_for_others, remove_serial_nos_reserved_for_others, check_pick_list_company, get_stock_details, get_rejected_warehouses, get_delivered_bundle_component_qty, get_delivered_packed_items

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=The items and quantities to pick from the warehouse. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/pick-list · `editable_grid`=1 · `icon`=list-checks · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| parent_warehouse | VARCHAR(140) | FK → warehouse; Items under this warehouse will be suggested |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.purpose==='Delivery'} |
| work_order | VARCHAR(140) | FK → work_order {depends_on=eval:doc.purpose==='Material Transfer for Manufacture'; search_index=1} |
| locations | Table | Child rows → `pick_list_item` |
| for_qty | DECIMAL(18,6) | Qty of raw materials will be decided based on the qty of the Finished Goods Item {depends_on=eval:doc.purpose==='Material Transfer for Manufacture'; read_only=1} |
| amended_from | VARCHAR(140) | FK → pick_list {no_copy=1; print_hide=1; read_only=1} |
| purpose | VARCHAR(140) | one of: Material Transfer for Manufacture, Material Transfer, Delivery; default Material Transfer for Manufacture |
| material_request | VARCHAR(140) | FK → material_request {depends_on=eval:['Material Transfer', 'Material Issue'].includes(doc.purpose)} |
| naming_series | VARCHAR(140) NOT NULL | one of: STO-PICK-.YYYY.- {set_only_once=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| scan_mode | TINYINT(1) NOT NULL DEFAULT 0 | If checked, picked qty won't automatically be fulfilled on submit of pick list.; default 0 |
| prompt_qty | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| customer_name | VARCHAR(140) | Customer Name {depends_on=eval:doc.purpose==='Delivery' && doc.customer; fetch_from=customer.customer_name; read_only=1} |
| status | VARCHAR(140) NOT NULL | one of: Draft, Open, Partly Delivered, Partially Transferred, Completed, Cancelled; default Draft {in_standard_filter=1; no_copy=1; print_hide=1; read_only=1; report_hide=1; search_index=1} |
| consider_rejected_warehouses | TINYINT(1) NOT NULL DEFAULT 0 | Enable it if users want to consider rejected materials to dispatch.; default 0 |
| pick_manually | TINYINT(1) NOT NULL DEFAULT 0 | If enabled then system won't override the picked qty / batches / serial numbers / warehouse.; default 0 |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | If enabled then system won't apply the pricing rule on the delivery note which will be create from the pick list; default 0 |
| delivery_status | VARCHAR(140) | one of: Not Delivered, Fully Delivered, Partly Delivered {in_standard_filter=1; no_copy=1; print_hide=1} |
| per_delivered | DECIMAL(18,6) | % of materials delivered against this Pick List {depends_on=eval:!doc.__islocal && doc.purpose === "Delivery"; no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_6 | Section Break |  |
| get_item_locations | Button | Get Item Locations |
| print_settings_section | Section Break | Print Settings |
| section_break_15 | Section Break |  |
| column_break_13 | Column Break |  |
| status_section | Section Break | Status |
| section_break_cfiw | Section Break |  |
| column_break_nwpf | Column Break |  |
| other_info_tab | Tab Break | More Info |
| column_break_refl | Column Break |  |
| reference_section | Section Break | Reference |
| column_break_feoy | Column Break |  |
| connections_tab | Tab Break | Connections |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pick_list_name (name)
- INDEX ix_pick_list_company (name, company)
- INDEX ix_pick_list_parent_warehouse (name, parent_warehouse)
- INDEX ix_pick_list_customer (name, customer)
- INDEX ix_pick_list_work_order (name, work_order)
- INDEX ix_pick_list_work_order_search (work_order)
- INDEX ix_pick_list_amended_from (name, amended_from)
- INDEX ix_pick_list_material_request (name, material_request)
- INDEX ix_pick_list_status_search (status)

---

3.21 price_list

Description: Price List — A set of item prices for buying, selling or both.. Served by the `stock` microservice. Naming: field:price_list_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\price_list\price_list.py` (+ test file)
- class members (9): validate [ported], validate_side_not_used_as_default [method (not ported)], get_doctype_using_as_default [method (not ported)], validate_currency_change [method (not ported)], on_update [pending], set_default_if_missing [method (not ported)], update_item_price [method (not ported)], on_trash [pending], delete_price_list_details_key [method (not ported)]
- module functions (5): get_price_list_details, is_price_list_enabled, validate_default_price_list_side, get_price_list_side_label, validate_price_list_country

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:price_list_name · `description`=A set of item prices for buying, selling or both. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/price-lists · `icon`=tags · `links`=[] · `max_attachments`=1 · `naming_rule`=By fieldname · `row_format`=Dynamic · `search_fields`=currency · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `translated_doctype`=1

Permissions (13 rows):

| Role | read | report | create | delete | export | import | share | write | select |
|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 |  |  |  |  |  |  |  |
| Sales Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 | 1 |  |  |  |  |  |  |  |
| Purchase Master Manager | 1 | 1 | 1 | 1 |  |  | 1 | 1 |  |
| Manufacturing User | 1 |  |  |  |  |  |  |  |  |
| Accounts Manager |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| price_list_name | VARCHAR(140) NOT NULL | unique {no_copy=1; oldfieldname=price_list_name; oldfieldtype=Data} |
| currency | VARCHAR(140) NOT NULL | FK → currency {in_standard_filter=1} |
| buying | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1} |
| selling | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1} |
| price_not_uom_dependent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| countries | Table | Child rows → `price_list_country` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_1 | Section Break |  |
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_price_list_name (name)
- UNIQUE INDEX uq_price_list_price_list_name (price_list_name)
- INDEX ix_price_list_currency (name, currency)

---

3.22 purchase_receipt

Description: Purchase Receipt — Items received from a supplier.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\purchase_receipt\purchase_receipt.py` (+ test file)
- class members (26): __init__ [method (not ported)], update_prevdoc_status [method (not ported)], get_return_status_updaters [method (not ported)], before_validate [pending], validate [ported], validate_uom_is_integer [method (not ported)], validate_cwip_accounts [method (not ported)], validate_with_previous_doc [method (not ported)], po_required [method (not ported)], validate_items_quality_inspection [method (not ported)], get_already_received_qty [method (not ported)], get_po_qty_and_warehouse [method (not ported)], on_submit [pending], on_cancel [pending], revalue_subcontracting_receipt_on_cancel [method (not ported)], before_cancel [method (not ported)], cancel_stock_reservations_made_by_receipt [method (not ported)], remove_amount_difference_with_purchase_invoice [method (not ported)], get_gl_entries [method (not ported)], add_provisional_gl_entry [method (not ported)], is_landed_cost_booked_for_any_item [method (not ported)], update_assets [method (not ported)], update_status [method (not ported)], on_item_close_status_change [method (not ported)], update_billing_status [method (not ported)], enable_recalculate_rate_in_sles [method (not ported)]
- whitelisted server methods (2): update_purchase_receipt_status, make_lcv
- module functions (2): get_stock_value_differences, update_regional_gl_entries

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=Items received from a supplier. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/purchase-receipt · `editable_grid`=1 · `enable_upload_first_workflow`=1 · `grid_page_length`=50 · `icon`=package-check · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, posting_date, supplier · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=supplier · `title_field`=supplier_name · `track_changes`=1

Permissions (8 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Accounts User |  |  |  |  |  |  | 1 | 1 |  |  |  |  |  |
| Stock Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-PRE-.YYYY.-, MAT-PR-RET-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {bold=1; oldfieldname=supplier; oldfieldtype=Link; print_hide=1; print_width=150px; search_index=1; width=150px} |
| supplier_name | VARCHAR(140) | Supplier Name {bold=1; depends_on=supplier; fetch_from=supplier.supplier_name; in_global_search=1; read_only=1} |
| supplier_delivery_note | VARCHAR(140) | Supplier Delivery Note {in_global_search=1} |
| posting_date | DATE NOT NULL | default Today {no_copy=1; oldfieldname=posting_date; oldfieldtype=Date; print_width=100px; search_index=1; width=100px} |
| posting_time | TIME NOT NULL | default Now {no_copy=1; oldfieldname=posting_time; oldfieldtype=Time; print_hide=1; print_width=100px; width=100px} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; in_import_template=1; print_hide=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; print_width=150px; remember_last_selected_value=1; width=150px} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| return_against | VARCHAR(140) | FK → purchase_receipt {depends_on=is_return; no_copy=1; print_hide=1; read_only=1; search_index=1} |
| supplier_address | VARCHAR(140) | FK → address {print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| contact_email | TEXT | Contact Email {print_hide=1; read_only=1} |
| shipping_address | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address_display | TEXT | Shipping Address {print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1; read_only_depends_on=eval:doc.inter_company_reference} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Rate at which supplier's currency is converted to company's base currency {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| use_transaction_date_exchange_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {print_hide=1} |
| price_list_currency | VARCHAR(140) | FK → currency {depends_on=buying_price_list; print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) | Price List Exchange Rate {depends_on=buying_price_list; precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {in_import_template=1; print_hide=1} |
| rejected_warehouse | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1; no_copy=1; oldfieldname=rejected_warehouse; oldfieldtype=Link; print_hide=1} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {oldfieldname=is_subcontracted; oldfieldtype=Select; print_hide=1; read_only=1} |
| supplier_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.is_subcontracted; ignore_user_permissions=1; no_copy=1; oldfieldname=supplier_warehouse; oldfieldtype=Link; print_hide=1; print_width=50px; width=50px} |
| items | Table | Child rows → `purchase_receipt_item` {allow_bulk_edit=1; oldfieldname=purchase_receipt_details; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| supplied_items | Table | Child rows → `purchase_receipt_item_supplied` {no_copy=1; oldfieldname=pr_raw_material_details; oldfieldtype=Table; print_hide=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) NOT NULL | Net Total (Company Currency) {oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {oldfieldname=net_total_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category {print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule |
| taxes_and_charges | VARCHAR(140) | FK → purchase_taxes_and_charges_template {oldfieldname=purchase_other_charges; oldfieldtype=Link; print_hide=1} |
| taxes | Table | Child rows → `purchase_taxes_and_charges` {oldfieldname=purchase_tax_details; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added (Company Currency) {oldfieldname=other_charges_added; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted (Company Currency) {oldfieldname=other_charges_deducted; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {oldfieldname=total_tax; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added {oldfieldname=other_charges_added_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted {oldfieldname=other_charges_deducted_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total_import; oldfieldtype=Currency; read_only=1} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words_import; oldfieldtype=Data; print_hide=1; read_only=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions {oldfieldname=terms; oldfieldtype=Text Editor} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Partly Billed, To Bill, Completed, Return, Return Issued, Cancelled, Closed; default Draft {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| amended_from | VARCHAR(140) | FK → purchase_receipt {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; width=150px} |
| range | VARCHAR(140) | Range {oldfieldname=range; oldfieldtype=Data; print_hide=1} |
| project | VARCHAR(140) | FK → project |
| per_billed | DECIMAL(18,6) | % Amount Billed {no_copy=1; print_hide=1; read_only=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| language | VARCHAR(140) | Print Language {read_only=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| instructions | TEXT | Instructions {oldfieldname=instructions; oldfieldtype=Text} |
| remarks | TEXT | Remarks {print_hide=1} |
| transporter_name | VARCHAR(140) | Transporter Name {oldfieldname=transporter_name; oldfieldtype=Data} |
| lr_no | VARCHAR(140) | Vehicle Number {no_copy=1; oldfieldname=lr_no; oldfieldtype=Data; print_width=100px; width=100px} |
| lr_date | DATE | Vehicle Date {no_copy=1; oldfieldname=lr_date; oldfieldtype=Date; print_width=100px; width=100px} |
| is_internal_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=supplier.is_internal_supplier; read_only=1} |
| inter_company_reference | VARCHAR(140) | FK → delivery_note {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address {read_only=1} |
| apply_putaway_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| per_returned | DECIMAL(18,6) | % Returned {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| set_from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: doc.is_internal_supplier; ignore_user_permissions=1} |
| represents_company | VARCHAR(140) | FK → company {fetch_from=supplier.represents_company; ignore_user_permissions=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| subcontracting_receipt | VARCHAR(140) | FK → subcontracting_receipt {depends_on=subcontracting_receipt; read_only=1; search_index=1} |
| dispatch_address | VARCHAR(140) | FK → address {print_hide=1} |
| dispatch_address_display | TEXT | Dispatch Address {print_hide=1; read_only=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (51) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| supplier_section | Section Break | fa fa-user |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| section_addresses | Section Break | Supplier Address |
| col_break_address | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| column_break2 | Column Break |  |
| sec_warehouse | Section Break | Items |
| col_break_warehouse | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| pricing_rule_details | Section Break | Pricing Rules |
| get_current_stock | Button | Get Current Stock |
| raw_material_details | Section Break | Raw Materials Consumed |
| section_break0 | Section Break |  |
| column_break_27 | Column Break |  |
| taxes_charges_section | Section Break | Taxes and Charges |
| shipping_col | Column Break |  |
| taxes_section | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| totals | Section Break | fa fa-money |
| column_break3 | Column Break |  |
| section_break_42 | Section Break | Additional Discount |
| column_break_44 | Column Break |  |
| column_break_50 | Column Break |  |
| column_break4 | Column Break |  |
| subscription_detail | Section Break | Auto Repeat |
| printing_settings | Section Break | Printing Settings |
| column_break_97 | Column Break |  |
| other_details | HTML | Other Details |
| transporter_info | Section Break | Transporter |
| column_break5 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| address_and_contact_tab | Tab Break | Address & Contact |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| column_break_12 | Column Break |  |
| column_break_31 | Column Break |  |
| column_break_43 | Column Break |  |
| column_break_53 | Column Break |  |
| section_break_98 | Section Break | Shipping Address |
| billing_address_section | Section Break | Company Billing Address |
| status_section | Section Break | Status |
| additional_info_section | Section Break | Additional Info |
| column_break_131 | Column Break |  |
| column_break_100 | Column Break |  |
| column_break_104 | Column Break |  |
| totals_section | Section Break | Totals |
| base_totals_section | Section Break | Totals (Company Currency) |
| column_break_ugyv | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_receipt_name (name)
- INDEX ix_purchase_receipt_supplier (name, supplier)
- INDEX ix_purchase_receipt_supplier_search (supplier)
- INDEX ix_purchase_receipt_posting_date_search (posting_date)
- INDEX ix_purchase_receipt_company (name, company)
- INDEX ix_purchase_receipt_return_against (name, return_against)
- INDEX ix_purchase_receipt_return_against_search (return_against)
- INDEX ix_purchase_receipt_supplier_address (name, supplier_address)
- INDEX ix_purchase_receipt_contact_person (name, contact_person)
- INDEX ix_purchase_receipt_shipping_address (name, shipping_address)
- INDEX ix_purchase_receipt_currency (name, currency)
- INDEX ix_purchase_receipt_buying_price_list (name, buying_price_list)
- INDEX ix_purchase_receipt_price_list_currency (name, price_list_currency)
- INDEX ix_purchase_receipt_set_warehouse (name, set_warehouse)
- INDEX ix_purchase_receipt_rejected_warehouse (name, rejected_warehouse)
- INDEX ix_purchase_receipt_supplier_warehouse (name, supplier_warehouse)
- INDEX ix_purchase_receipt_tax_category (name, tax_category)
- INDEX ix_purchase_receipt_shipping_rule (name, shipping_rule)
- INDEX ix_purchase_receipt_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_purchase_receipt_tc_name (name, tc_name)
- INDEX ix_purchase_receipt_status_search (status)
- INDEX ix_purchase_receipt_amended_from (name, amended_from)
- INDEX ix_purchase_receipt_project (name, project)
- INDEX ix_purchase_receipt_auto_repeat (name, auto_repeat)
- INDEX ix_purchase_receipt_letter_head (name, letter_head)
- INDEX ix_purchase_receipt_select_print_heading (name, select_print_heading)
- INDEX ix_purchase_receipt_inter_company_reference (name, inter_company_reference)
- INDEX ix_purchase_receipt_inter_company_reference_search (inter_company_reference)
- INDEX ix_purchase_receipt_billing_address (name, billing_address)
- INDEX ix_purchase_receipt_set_from_warehouse (name, set_from_warehouse)
- INDEX ix_purchase_receipt_represents_company (name, represents_company)
- INDEX ix_purchase_receipt_cost_center (name, cost_center)
- INDEX ix_purchase_receipt_incoterm (name, incoterm)
- INDEX ix_purchase_receipt_subcontracting_receipt (name, subcontracting_receipt)
- INDEX ix_purchase_receipt_subcontracting_receipt_search (subcontracting_receipt)
- INDEX ix_purchase_receipt_dispatch_address (name, dispatch_address)

---

3.23 putaway_rule

Description: Putaway Rule — Which warehouse received items go to.. Served by the `stock` microservice. Naming: PUT-.####. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\putaway_rule\putaway_rule.py` (+ test file)
- class members (6): validate [ported], validate_duplicate_rule [method (not ported)], validate_priority [method (not ported)], validate_warehouse_and_company [method (not ported)], validate_capacity [method (not ported)], set_stock_capacity [method (not ported)]
- whitelisted server methods (2): get_available_putaway_capacity, apply_putaway_rule
- module functions (16): _get_available_putaway_capacity, get_row_conversion_factor, _apply_putaway_rule, _items_changed, get_ordered_putaway_rules, get_item_putaway_rules, get_putaway_rules, select_vacant_rules, add_row, _split_bundles, _slice_entries, show_unassigned_items_message, get_serial_nos_to_allocate, get_putaway_rules_by_item_and_warehouse, validate_putaway_capacity, _prepare_over_receipt_message

Doc meta: `actions`=[] · `autoname`=PUT-.#### · `description`=Which warehouse received items go to. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/putaway-rule · `editable_grid`=1 · `icon`=archive · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression (old style) · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=item_code · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  |  |  | 1 | 1 | 1 |  |  |  |
| Stock Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_standard_filter=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {in_standard_filter=1} |
| capacity | DECIMAL(18,6) NOT NULL | default 0 |
| stock_uom | VARCHAR(140) | FK → uom {fetch_from=item_code.stock_uom; read_only=1} |
| priority | INT | default 1 |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1} |
| disable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.__islocal} |
| uom | VARCHAR(140) | FK → uom {no_copy=1} |
| stock_capacity | DECIMAL(18,6) | Capacity in Stock UOM {no_copy=1; read_only=1} |
| conversion_factor | DECIMAL(18,6) | default 1 {no_copy=1; precision=9; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break_capacity | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_putaway_rule_name (name)
- INDEX ix_putaway_rule_item_code (name, item_code)
- INDEX ix_putaway_rule_warehouse (name, warehouse)
- INDEX ix_putaway_rule_stock_uom (name, stock_uom)
- INDEX ix_putaway_rule_company (name, company)
- INDEX ix_putaway_rule_uom (name, uom)

---

3.24 quality_inspection

Description: Quality Inspection — Checks an item against its quality parameters.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\quality_inspection\quality_inspection.py` (+ test file)
- class members (32): on_discard [method (not ported)], validate [ported], validate_reference_permission [method (not ported)], set_acceptance_criteria_from_template [method (not ported)], validate_status [method (not ported)], set_company [method (not ported)], set_child_row_reference [method (not ported)], get_row_batch_conditions [method (not ported)], has_inspected_rows [method (not ported)], validate_inspection_required [method (not ported)], before_submit [method (not ported)], validate_sample_size [method (not ported)], get_item_specification_details [method (not ported)], get_quality_inspection_template [method (not ported)], on_update [pending], on_submit [pending], before_cancel [method (not ported)], validate_not_used_by_submitted_document [method (not ported)], is_linked_on_reference [method (not ported)], on_cancel [pending], on_trash [pending], validate_readings_status_mandatory [method (not ported)], get_job_card_produced_item [method (not ported)], update_qc_reference [method (not ported)], inspect_and_set_status [method (not ported)], validate_reading_number_format [method (not ported)], set_status_based_on_acceptance_values [method (not ported)], min_max_criteria_passed [method (not ported)], set_status_based_on_acceptance_formula [method (not ported)], get_formula_evaluation_data [method (not ported)], calculate_mean [method (not ported)], postprocess [method (not ported)]
- whitelisted server methods (1): make_quality_inspection
- module functions (6): item_query, quality_inspection_query, get_reading_number_format, get_reading_separators, parse_reading, parse_float

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Checks an item against its quality parameters. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quality-inspection · `editable_grid`=1 · `icon`=clipboard-check · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=item_code, report_date, reference_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[]

Permissions (11 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-QA-.YYYY.- {no_copy=1; set_only_once=1} |
| report_date | DATE NOT NULL | default Today {oldfieldname=report_date; oldfieldtype=Date; search_index=1} |
| inspection_type | VARCHAR(140) NOT NULL | one of: , Incoming, Outgoing, In Process {in_standard_filter=1; oldfieldname=inspection_type; oldfieldtype=Select} |
| reference_type | VARCHAR(140) NOT NULL | one of: , Purchase Receipt, Purchase Invoice, Subcontracting Receipt, Delivery Note, Sales Invoice, Stock Entry, Job Card |
| reference_name | VARCHAR(140) NOT NULL | FK via reference_type {in_global_search=1; in_standard_filter=1; oldfieldname=purchase_receipt_no; oldfieldtype=Link} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; in_standard_filter=1; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| item_serial_no | VARCHAR(140) | FK → serial_no {oldfieldname=item_serial_no; oldfieldtype=Link} |
| batch_no | VARCHAR(140) | FK → batch {oldfieldname=batch_no; oldfieldtype=Link} |
| sample_size | DECIMAL(18,6) NOT NULL | default 1 {oldfieldname=sample_size; oldfieldtype=Currency} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; in_global_search=1; read_only=1} |
| description | TEXT | Description {fetch_from=item_code.description; oldfieldname=description; oldfieldtype=Small Text; width=300px} |
| inspected_by | VARCHAR(140) NOT NULL | FK → user; default user {oldfieldname=inspected_by; oldfieldtype=Data} |
| verified_by | VARCHAR(140) | Verified By {oldfieldname=verified_by; oldfieldtype=Data} |
| bom_no | VARCHAR(140) | FK → bom {read_only=1} |
| remarks | TEXT | Remarks {no_copy=1; oldfieldname=remarks; oldfieldtype=Text} |
| amended_from | VARCHAR(140) | FK → quality_inspection {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1} |
| quality_inspection_template | VARCHAR(140) | FK → quality_inspection_template |
| readings | Table | Child rows → `quality_inspection_reading` {oldfieldname=qa_specification_details; oldfieldtype=Table} |
| status | VARCHAR(140) NOT NULL | one of: , Accepted, Rejected, Cancelled; default Accepted |
| manual_inspection | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| child_row_reference | VARCHAR(140) | Child Row Reference {no_copy=1; print_hide=1; read_only=1} |
| company | VARCHAR(140) | FK → company |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; fetch_from=company.default_letter_head; fetch_if_empty=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_7 | Section Break |  |
| column_break1 | Column Break |  |
| section_break_14 | Section Break |  |
| column_break_17 | Column Break |  |
| specification_details | Section Break | Simple |
| print_settings_section | Section Break | Print Settings |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_inspection_name (name)
- INDEX ix_quality_inspection_report_date_search (report_date)
- INDEX ix_quality_inspection_item_code (name, item_code)
- INDEX ix_quality_inspection_item_code_search (item_code)
- INDEX ix_quality_inspection_item_serial_no (name, item_serial_no)
- INDEX ix_quality_inspection_batch_no (name, batch_no)
- INDEX ix_quality_inspection_inspected_by (name, inspected_by)
- INDEX ix_quality_inspection_bom_no (name, bom_no)
- INDEX ix_quality_inspection_amended_from (name, amended_from)
- INDEX ix_quality_inspection_quality_inspection_template (name, quality_inspection_template)
- INDEX ix_quality_inspection_company (name, company)
- INDEX ix_quality_inspection_letter_head (name, letter_head)

---

3.25 quality_inspection_parameter

Description: Quality Inspection Parameter — Something an item is checked for, like weight or colour.. Served by the `stock` microservice. Naming: field:parameter. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\quality_inspection_parameter\quality_inspection_parameter.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:parameter · `description`=Something an item is checked for, like weight or colour. · `editable_grid`=1 · `icon`=clipboard-list · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parameter | VARCHAR(140) NOT NULL | unique |
| description | TEXT | Description |
| parameter_group | VARCHAR(140) | FK → quality_inspection_parameter_group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_inspection_parameter_name (name)
- UNIQUE INDEX uq_quality_inspection_parameter_parameter (parameter)
- INDEX ix_quality_inspection_parameter_parameter_group (name, parameter_group)

---

3.26 quality_inspection_parameter_group

Description: Quality Inspection Parameter Group — A grouping of inspection parameters.. Served by the `stock` microservice. Naming: field:group_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\quality_inspection_parameter_group\quality_inspection_parameter_group.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=field:group_name · `description`=A grouping of inspection parameters. · `editable_grid`=1 · `icon`=clipboard-list · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| group_name | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_inspection_parameter_group_name (name)
- UNIQUE INDEX uq_quality_inspection_parameter_group_group_name (group_name)

---

3.27 quality_inspection_template

Description: Quality Inspection Template — The parameters to check an item for.. Served by the `stock` microservice. Naming: field:quality_inspection_template_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\quality_inspection_template\quality_inspection_template.py` (+ test file)
- class members (4): validate [ported], validate_duplicate_parameters [method (not ported)], validate_acceptance_values [method (not ported)], validate_acceptance_formula [method (not ported)]
- module functions (1): get_template_details

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:quality_inspection_template_name · `description`=The parameters to check an item for. · `editable_grid`=1 · `icon`=clipboard-list · `links`=[{"group":"Quality Inspection","link_doctype":"Quality Inspection","link_fieldname":"quality_inspection_template"}] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| quality_inspection_template_name | VARCHAR(140) NOT NULL | unique |
| item_quality_inspection_parameter | Table | Child rows → `item_quality_inspection_parameter` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_inspection_template_name (name)
- UNIQUE INDEX uq_quality_inspection_template_quality_inspection_template_name (quality_inspection_template_name)

---

3.28 quick_stock_balance

Description: Quick Stock Balance — Stock module document. Served by the `stock` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\quick_stock_balance\quick_stock_balance.py` (+ test file)
- whitelisted server methods (1): get_stock_item_details
- module functions (2): get_balance_qty, get_leaf_warehouses

Doc meta: `actions`=[] · `allow_copy`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/quick-stock-balance · `editable_grid`=1 · `hide_toolbar`=1 · `icon`=scale · `issingle`=1 · `links`=[] · `quick_entry`=1 · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | read | share | write |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse |
| item | VARCHAR(140) NOT NULL | FK → item |
| item_barcode | VARCHAR(140) | Item Barcode |
| item_name | VARCHAR(140) | Item Name {fetch_from=item.item_name; read_only=1} |
| item_description | TEXT | default    {fetch_from=item.description; read_only=1} |
| qty | DECIMAL(18,6) | Available Quantity {read_only=1} |
| value | DECIMAL(18,6) | Stock Value {read_only=1} |
| image | VARCHAR(500) | Image View {print_hide=1} |
| date | DATE NOT NULL | default Today |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break | Column Break |  |
| sec_break | Section Break |  |
| col_break2 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quick_stock_balance_name (name)
- INDEX ix_quick_stock_balance_warehouse (name, warehouse)
- INDEX ix_quick_stock_balance_item (name, item)

---

3.29 repost_item_valuation

Description: Repost Item Valuation — Recalculates stock values after a backdated change.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: hash. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\repost_item_valuation\repost_item_valuation.py` (+ test file)
- class members (41): clear_old_logs [method (not ported)], on_discard [method (not ported)], repost_now [method (not ported)], validate [ported], set_default_posting_time [method (not ported)], reset_repost_only_accounting_ledgers [method (not ported)], validate_repost_only_accounting_ledgers [method (not ported)], validate_update_stock [method (not ported)], validate_recalculate_valuation_rate [method (not ported)], can_recalculate_valuation_rate [method (not ported)], validate_recreate_stock_ledgers [method (not ported)], validate_period_closing_voucher [method (not ported)], validate_later_vouchers_in_closed_period [method (not ported)], get_item_warehouses_to_repost [method (not ported)], get_later_voucher_in_closed_period [method (not ported)], reset_recreate_stock_ledgers [method (not ported)], get_closing_stock_balance [method (not ported)], get_max_period_closing_date [method (not ported)], validate_accounts_freeze [method (not ported)], reset_field_values [method (not ported)], on_cancel [pending], on_trash [pending], set_company [method (not ported)], set_status [method (not ported)], clear_attachment [method (not ported)], on_submit [pending], before_cancel [method (not ported)], check_pending_repost_against_cancelled_transaction [method (not ported)], restart_reposting [method (not ported)], skipped_similar_reposts [method (not ported)], deduplicate_similar_repost [method (not ported)], get_item_wh_reposted_till [method (not ported)], get_repost_started_at [method (not ported)], get_saved_repost_started_at [method (not ported)], merge_queued_item_reposts [method (not ported)], can_merge_queued_item_reposts [method (not ported)], get_item_reposts [method (not ported)], skip_merged_reposts [method (not ported)], skip_reposts_covered_by_dependents [method (not ported)], _recalculate_valuation_rate [method (not ported)], recreate_stock_ledger_entries [method (not ported)]
- whitelisted server methods (2): bulk_restart_reposting, execute_repost_item_valuation
- module functions (36): repost_coverage_cache_key, has_failed_merged_repost, get_mergeable_item_reposts, get_repost_item, get_queued_item_reposts, mark_covered_item_reposts, mark_reposts_skipped, get_queued_transaction_reposts, accumulate_repost_coverage, get_repost_items_by_voucher, is_transaction_repost_covered, mark_covered_transaction_reposts, on_doctype_update, repost, remove_attached_file, get_reposting_data_file_names, repost_sl_entries, repost_gl_entries, get_reposted_vouchers, _get_directly_dependent_vouchers, get_reposted_till, _update_post_delivery_billed_vouchers, notify_error_to_stock_managers, get_recipients, run_parallel_reposting, enqueue_reposting_entry, enqueue_parallel_reposting, get_entries_with_active_jobs, get_items_with_active_reposting, repost_entries, execute_reposting_entry, _execute_reposting_entry, get_repost_item_valuation_entries, in_configured_timeslot, make_reposting_for_accounting_ledgers, get_existing_reposting_only_gl_entries

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=hash · `description`=Recalculates stock values after a backdated change. · `documentation`=https://docs.frappe.io/erpnext/repost-item-valuation · `editable_grid`=1 · `grid_page_length`=50 · `icon`=refresh-cw · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {depends_on=eval:doc.based_on=='Item and Warehouse'; mandatory_depends_on=eval:doc.based_on=='Item and Warehouse'} |
| warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.based_on=='Item and Warehouse'; mandatory_depends_on=eval:doc.based_on=='Item and Warehouse'} |
| posting_date | DATE NOT NULL | Posting Date {fetch_from=voucher_no.posting_date; read_only_depends_on=eval: doc.based_on == "Transaction"} |
| posting_time | TIME | Posting Time {fetch_from=voucher_no.posting_time; read_only_depends_on=eval: doc.based_on == "Transaction"} |
| status | VARCHAR(140) | one of: Queued, In Progress, Completed, Skipped, Failed, Cancelled; default Queued {in_standard_filter=1; no_copy=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → repost_item_valuation {no_copy=1; print_hide=1; read_only=1} |
| error_log | TEXT | Error Log {no_copy=1; read_only=1} |
| company | VARCHAR(140) | FK → company {fetch_from=warehouse.company} |
| voucher_type | VARCHAR(140) | FK → doctype {depends_on=eval:doc.based_on=='Transaction'; in_standard_filter=1; mandatory_depends_on=eval:doc.based_on=='Transaction'} |
| voucher_no | VARCHAR(140) | FK via voucher_type {depends_on=eval:doc.based_on=='Transaction'; in_standard_filter=1; mandatory_depends_on=eval:doc.based_on=='Transaction'} |
| based_on | VARCHAR(140) NOT NULL | one of: Transaction, Item and Warehouse; default Transaction |
| allow_negative_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| via_landed_cost_voucher | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_zero_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| items_to_be_repost | TEXT | Items to Be Repost {no_copy=1; print_hide=1; read_only=1} |
| current_index | INT | Current Index {no_copy=1; print_hide=1; read_only=1} |
| gl_reposting_index | INT | default 0 {no_copy=1; read_only=1} |
| total_reposting_count | INT | No of Items to Repost {no_copy=1; read_only=1} |
| recreate_stock_ledgers | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.based_on == "Transaction"} |
| reposting_reference | VARCHAR(140) | Reposting Reference {depends_on=repost_only_accounting_ledgers; read_only=1; search_index=1} |
| repost_only_accounting_ledgers | TINYINT(1) NOT NULL DEFAULT 0 | Stock Ledgers won’t be reposted.; default 0 {depends_on=eval:doc.based_on === "Transaction"} |
| total_vouchers | INT | Total Ledgers {no_copy=1; read_only=1} |
| vouchers_posted | INT | Ledgers Posted {no_copy=1; read_only=1} |
| reposting_data_file | VARCHAR(500) | Reposting Data File {no_copy=1; read_only=1} |
| recalculate_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| skip_unchanged_entries | TINYINT(1) NOT NULL DEFAULT 0 | Stop reposting an item and warehouse at a later Stock Reconciliation, or when its balance is the same as the saved ledger. Reposts made by stock transactions set this.; default 0 |
| created_by_scheduler | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=created_by_scheduler; in_standard_filter=1; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| error_section | Section Break | Error |
| reposting_info_section | Section Break | Reposting Item and Warehouse |
| column_break_o1sj | Column Break |  |
| vouchers_based_on_item_and_warehouse_section | Section Break | Reposting Vouchers |
| column_break_yqwo | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_repost_item_valuation_name (name)
- INDEX ix_repost_item_valuation_item_code (name, item_code)
- INDEX ix_repost_item_valuation_warehouse (name, warehouse)
- INDEX ix_repost_item_valuation_amended_from (name, amended_from)
- INDEX ix_repost_item_valuation_company (name, company)
- INDEX ix_repost_item_valuation_voucher_type (name, voucher_type)
- INDEX ix_repost_item_valuation_reposting_reference_search (reposting_reference)

---

3.30 serial_and_batch_bundle

Description: Serial and Batch Bundle — The serial numbers and batches moved in a transaction.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: hash. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\serial_and_batch_bundle\serial_and_batch_bundle.py` (+ test file)
- class members (28): autoname [pending], validate [ported], before_submit [method (not ported)], on_submit [pending], update_child_table [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], on_trash [pending], set_incoming_rate [method (not ported)], set_serial_and_batch_values [method (not ported)], delink_serial_and_batch_bundle [method (not ported)], check_future_entries_exists [method (not ported)], validate_serial_no_status [method (not ported)], validate_returned_batch_qty [method (not ported)], validate_serial_and_batch_inventory [method (not ported)], validate_future_batch_quantity [method (not ported)], reset_serial_batch_bundle [method (not ported)], set_batch_no [method (not ported)], throw_error_message [method (not ported)], calculate_total_qty [method (not ported)], get_serial_nos [method (not ported)], update_valuation_rate [method (not ported)], set_is_outward [method (not ported)], set_warehouse [method (not ported)], calculate_qty_and_amount [method (not ported)], child_table [method (not ported)], set_child_details [method (not ported)], add_serial_batch [method (not ported)]
- module functions (2): on_doctype_update, combine_datetime

Doc meta: `actions`=[] · `autoname`=hash · `description`=The serial numbers and batches moved in a transaction. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/serial-and-batch-bundle · `editable_grid`=1 · `grid_page_length`=50 · `icon`=layers · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=item_code

Permissions (15 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Delivery User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Delivery Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales User |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| item_group | VARCHAR(140) | FK → item_group {fetch_from=item_code.item_group} |
| has_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.has_serial_no; read_only=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_standard_filter=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| has_batch_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.has_batch_no; read_only=1} |
| voucher_type | VARCHAR(140) NOT NULL | FK → doctype |
| voucher_no | VARCHAR(140) | FK via voucher_type {in_standard_filter=1; no_copy=1} |
| is_cancelled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → serial_and_batch_bundle {no_copy=1; print_hide=1; read_only=1} |
| avg_rate | DECIMAL(18,6) | Avg Rate {no_copy=1; read_only=1} |
| total_amount | DECIMAL(18,6) | Total Amount {no_copy=1; read_only=1} |
| total_qty | DECIMAL(18,6) | Total Qty {no_copy=1; read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {depends_on=company; in_standard_filter=1; mandatory_depends_on=eval:doc.type_of_transaction != "Maintenance"} |
| type_of_transaction | VARCHAR(140) NOT NULL | one of: , Inward, Outward, Maintenance, Asset Repair |
| is_rejected | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.voucher_type == "Purchase Receipt"; no_copy=1; read_only=1} |
| voucher_detail_no | VARCHAR(140) | Voucher Detail No {no_copy=1; read_only=1; search_index=1} |
| entries | Table | Child rows → `serial_and_batch_entry` {allow_bulk_edit=1} |
| returned_against | VARCHAR(140) | Returned Against {read_only=1} |
| naming_series | VARCHAR(140) | one of: , SABB-.########; default SABB-.######## {set_only_once=1} |
| is_packed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| posting_datetime | DATETIME(6) | Posting Datetime |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| item_details_tab | Tab Break | Serial and Batch |
| column_break_4 | Column Break |  |
| serial_no_and_batch_no_tab | Section Break | Serial / Batch No |
| tab_break_12 | Tab Break | Reference |
| quantity_and_rate_section | Tab Break | Quantity and Rate |
| column_break_13 | Column Break |  |
| column_break_aouy | Column Break |  |
| section_break_wzou | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_serial_and_batch_bundle_name (name)
- INDEX ix_serial_and_batch_bundle_company (name, company)
- INDEX ix_serial_and_batch_bundle_item_group (name, item_group)
- INDEX ix_serial_and_batch_bundle_item_code (name, item_code)
- INDEX ix_serial_and_batch_bundle_voucher_type (name, voucher_type)
- INDEX ix_serial_and_batch_bundle_amended_from (name, amended_from)
- INDEX ix_serial_and_batch_bundle_warehouse (name, warehouse)
- INDEX ix_serial_and_batch_bundle_voucher_detail_no_search (voucher_detail_no)

---

3.31 serial_no

Description: Serial No — A single unit of an item, tracked by its own number.. Served by the `stock` microservice. Naming: hash. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\serial_no\serial_no.py` (+ test file)
- class members (7): __init__ [method (not ported)], show_unique_validation_message [method (not ported)], before_naming [pending], validate [ported], validate_warehouse [method (not ported)], set_maintenance_status [method (not ported)], on_trash [pending]
- whitelisted server methods (2): auto_fetch_serial_number, get_pos_reserved_serial_nos
- module functions (11): get_available_serial_nos, get_new_serial_number, get_items_html, get_serial_nos, get_serial_nos_from_sle_list, clean_serial_no_string, update_maintenance_status, get_maintenance_status, fetch_serial_numbers, get_serial_nos_for_outward, on_doctype_update

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=hash · `description`=A single unit of an item, tracked by its own number. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/serial-no · `icon`=hash · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `search_fields`=item_code · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `title_field`=serial_no · `show_title_field_in_link`=1

Permissions (9 rows):

| Role | create | delete | email | print | read | report | select | share | write | export | import |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 |
| Stock User | 1 |  | 1 | 1 | 1 | 1 | 1 |  | 1 |  |  |
| Delivery Manager |  |  |  |  |  |  | 1 |  |  |  |  |
| Delivery User |  |  |  |  |  |  | 1 |  |  |  |  |
| Maintenance User |  |  |  |  |  |  | 1 |  |  |  |  |
| Quality Manager |  |  |  |  |  |  | 1 |  |  |  |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| serial_no | VARCHAR(140) NOT NULL | Serial No {in_global_search=1; no_copy=1; oldfieldname=serial_no; oldfieldtype=Data; search_index=1; set_only_once=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; in_standard_filter=1; oldfieldname=item_code; oldfieldtype=Link; set_only_once=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; fetch_if_empty=1; read_only=1} |
| description | TEXT | Description {fetch_from=item_code.description; oldfieldname=description; oldfieldtype=Text; read_only=1; width=300px} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; read_only=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; read_only=1} |
| asset | VARCHAR(140) | FK → asset {no_copy=1; print_hide=1; read_only=1} |
| asset_status | VARCHAR(140) | one of: , Issue, Receipt, Transfer {depends_on=asset; read_only=1} |
| location | VARCHAR(140) | FK → location {read_only=1} |
| employee | VARCHAR(140) | FK → employee {ignore_user_permissions=1; read_only=1} |
| maintenance_status | VARCHAR(140) | one of: , Under Warranty, Out of Warranty, Under AMC, Out of AMC {oldfieldname=maintenance_status; oldfieldtype=Select; read_only=1; search_index=1; width=150px} |
| warranty_period | INT | Warranty Period (Days) {fetch_from=item_code.warranty_period; oldfieldname=warranty_period; oldfieldtype=Int; read_only=1; width=150px} |
| warranty_expiry_date | DATE | Warranty Expiry Date {in_import_template=1; oldfieldname=warranty_expiry_date; oldfieldtype=Date; width=150px} |
| amc_expiry_date | DATE | AMC Expiry Date {oldfieldname=amc_expiry_date; oldfieldtype=Date; width=150px} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1; search_index=1; set_only_once=1} |
| work_order | VARCHAR(140) | FK → work_order |
| warehouse | VARCHAR(140) | FK → warehouse {read_only=1} |
| batch_no | VARCHAR(140) | FK → batch {read_only=1} |
| purchase_rate | DECIMAL(18,6) | Incoming Rate {read_only=1} |
| status | VARCHAR(140) | one of: , Active, Inactive, Consumed, Delivered, Expired {in_standard_filter=1; read_only=1} |
| customer | VARCHAR(140) | FK → customer {no_copy=1; print_hide=1; read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {ignore_user_permissions=1; no_copy=1; read_only=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype {no_copy=1; read_only=1; search_index=1} |
| posting_date | DATE | Posting Date {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| details | Section Break |  |
| column_break0 | Column Break |  |
| column_break1 | Column Break |  |
| asset_details | Section Break | Asset Details |
| column_break_24 | Column Break |  |
| warranty_amc_details | Section Break | Warranty / AMC Details |
| column_break6 | Column Break |  |
| column_break7 | Column Break |  |
| more_info | Section Break | More Information |
| column_break_2cmm | Column Break |  |
| source_document_section | Section Break | Source Document |
| column_break_ctcx | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_serial_no_name (name)
- INDEX ix_serial_no_serial_no_search (serial_no)
- INDEX ix_serial_no_item_code (name, item_code)
- INDEX ix_serial_no_item_group (name, item_group)
- INDEX ix_serial_no_brand (name, brand)
- INDEX ix_serial_no_asset (name, asset)
- INDEX ix_serial_no_location (name, location)
- INDEX ix_serial_no_employee (name, employee)
- INDEX ix_serial_no_maintenance_status_search (maintenance_status)
- INDEX ix_serial_no_company (name, company)
- INDEX ix_serial_no_company_search (company)
- INDEX ix_serial_no_work_order (name, work_order)
- INDEX ix_serial_no_warehouse (name, warehouse)
- INDEX ix_serial_no_batch_no (name, batch_no)
- INDEX ix_serial_no_customer (name, customer)
- INDEX ix_serial_no_reference_doctype (name, reference_doctype)
- INDEX ix_serial_no_reference_name_search (reference_name)

---

3.32 shipment

Description: Shipment — A parcel you send through a carrier.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: SHIPMENT-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\shipment\shipment.py` (+ test file)
- class members (16): on_discard [method (not ported)], validate [ported], before_update_after_submit [pending], on_submit [pending], on_cancel [pending], validate_weight [method (not ported)], set_total_weight [method (not ported)], get_total_weight [method (not ported)], validate_pickup_time [method (not ported)], validate_parties [method (not ported)], has_party_details_changed [method (not ported)], validate_party_links [method (not ported)], validate_delivery_notes [method (not ported)], validate_delivery_note_row [method (not ported)], set_value_of_goods [method (not ported)], is_value_of_goods_calculated [method (not ported)]
- whitelisted server methods (3): get_address_name, get_contact_name, get_company_contact
- module functions (2): get_delivery_notes_value, is_linked_to_party

Doc meta: `actions`=[] · `autoname`=SHIPMENT-.##### · `description`=A parcel you send through a carrier. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/shipment · `editable_grid`=1 · `icon`=truck · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| pickup_from_type | VARCHAR(140) | one of: Company, Customer, Supplier; default Company |
| pickup_company | VARCHAR(140) | FK → company {depends_on=eval:doc.pickup_from_type == 'Company'} |
| pickup_customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.pickup_from_type == 'Customer'} |
| pickup_supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.pickup_from_type == 'Supplier'} |
| pickup | VARCHAR(140) | Pickup From {read_only=1} |
| pickup_address_name | VARCHAR(140) NOT NULL | FK → address {depends_on=eval: doc.pickup_customer \|\| doc.pickup_supplier \|\| doc.pickup_from_type == "Company"} |
| pickup_address | TEXT | pickup_address {read_only=1} |
| pickup_contact_name | VARCHAR(140) | FK → contact {depends_on=eval: doc.pickup_customer \|\| doc.pickup_supplier \|\| doc.pickup_from_type !== "Company"; mandatory_depends_on=eval: doc.pickup_from_type !== 'Company'} |
| pickup_contact_email | VARCHAR(140) | Contact Email {read_only=1} |
| pickup_contact | TEXT | pickup_contact {read_only=1} |
| delivery_to_type | VARCHAR(140) | one of: Company, Customer, Supplier; default Customer |
| delivery_company | VARCHAR(140) | FK → company {depends_on=eval:doc.delivery_to_type == 'Company'} |
| delivery_customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.delivery_to_type == 'Customer'} |
| delivery_supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.delivery_to_type == 'Supplier'} |
| delivery_to | VARCHAR(140) | Delivery To {read_only=1} |
| delivery_address_name | VARCHAR(140) NOT NULL | FK → address {depends_on=eval: doc.delivery_customer \|\| doc.delivery_supplier \|\| doc.delivery_to_type == "Company"} |
| delivery_address | TEXT | delivery_address {read_only=1} |
| delivery_contact_name | VARCHAR(140) | FK → contact {depends_on=eval: doc.delivery_customer \|\| doc.delivery_supplier \|\| doc.delivery_to_type == "Company"; mandatory_depends_on=eval: doc.delivery_to_type !== 'Company'} |
| delivery_contact_email | VARCHAR(140) | Contact Email {read_only=1} |
| delivery_contact | TEXT | delivery_contact {depends_on=eval:doc.delivery_contact_name; read_only=1} |
| shipment_parcel | Table | Child rows → `shipment_parcel` |
| parcel_template | VARCHAR(140) | FK → shipment_parcel_template |
| pallets | VARCHAR(140) | one of: No, Yes; default No |
| value_of_goods | DECIMAL(18,6) NOT NULL | Value of Goods {precision=2} |
| pickup_date | DATE NOT NULL | Pickup Date {allow_on_submit=1} |
| pickup_from | TIME NOT NULL | default 09:00 {allow_on_submit=1} |
| pickup_to | TIME NOT NULL | default 17:00 {allow_on_submit=1} |
| shipment_type | VARCHAR(140) | one of: Goods, Documents; default Goods |
| pickup_type | VARCHAR(140) | one of: Pickup, Self delivery; default Pickup |
| description_of_content | TEXT NOT NULL | Description of Content |
| service_provider | VARCHAR(140) | Service Provider {no_copy=1; print_hide=1} |
| shipment_id | VARCHAR(140) | Shipment ID {no_copy=1; print_hide=1} |
| shipment_amount | DECIMAL(18,6) | Shipment Amount {no_copy=1; precision=2; print_hide=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Booked, Cancelled, Completed {no_copy=1; print_hide=1; read_only=1} |
| tracking_url | TEXT | Tracking URL {no_copy=1; print_hide=1; read_only=1} |
| carrier | VARCHAR(140) | Carrier {no_copy=1; print_hide=1} |
| carrier_service | VARCHAR(140) | Carrier Service {no_copy=1; print_hide=1} |
| awb_number | VARCHAR(140) | AWB Number {no_copy=1; print_hide=1} |
| tracking_status | VARCHAR(140) | one of: , In Progress, Delivered, Returned, Lost {allow_on_submit=1; no_copy=1; print_hide=1} |
| tracking_status_info | VARCHAR(140) | Tracking Status Info {no_copy=1; print_hide=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → shipment {no_copy=1; print_hide=1; read_only=1} |
| incoterm | VARCHAR(140) | FK → incoterm |
| shipment_delivery_note | Table | Child rows → `shipment_delivery_note` |
| pickup_contact_person | VARCHAR(140) | FK → user {depends_on=eval:doc.pickup_from_type === 'Company'; mandatory_depends_on=eval:doc.pickup_from_type === 'Company'} |
| total_weight | DECIMAL(18,6) | Total Weight (kg) {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| heading_pickup_from | Heading | Pickup from |
| column_break_2 | Column Break |  |
| heading_delivery_to | Heading | Delivery to |
| parcels_section | Section Break | Parcels |
| add_template | Button | Add Template |
| column_break_28 | Column Break |  |
| shipment_details_section | Section Break | Shipment details |
| column_break_36 | Column Break |  |
| section_break_40 | Section Break |  |
| shipment_information_section | Section Break | Shipment Information |
| column_break_55 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipment_name (name)
- INDEX ix_shipment_pickup_company (name, pickup_company)
- INDEX ix_shipment_pickup_customer (name, pickup_customer)
- INDEX ix_shipment_pickup_supplier (name, pickup_supplier)
- INDEX ix_shipment_pickup_address_name (name, pickup_address_name)
- INDEX ix_shipment_pickup_contact_name (name, pickup_contact_name)
- INDEX ix_shipment_delivery_company (name, delivery_company)
- INDEX ix_shipment_delivery_customer (name, delivery_customer)
- INDEX ix_shipment_delivery_supplier (name, delivery_supplier)
- INDEX ix_shipment_delivery_address_name (name, delivery_address_name)
- INDEX ix_shipment_delivery_contact_name (name, delivery_contact_name)
- INDEX ix_shipment_parcel_template (name, parcel_template)
- INDEX ix_shipment_amended_from (name, amended_from)
- INDEX ix_shipment_incoterm (name, incoterm)
- INDEX ix_shipment_pickup_contact_person (name, pickup_contact_person)

---

3.33 shipment_parcel_template

Description: Shipment Parcel Template — A parcel size you ship often.. Served by the `stock` microservice. Naming: field:parcel_template_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\shipment_parcel_template\shipment_parcel_template.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `autoname`=field:parcel_template_name · `description`=A parcel size you ship often. · `editable_grid`=1 · `icon`=package · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| length | DECIMAL(18,6) NOT NULL | Length (cm) |
| width | DECIMAL(18,6) NOT NULL | Width (cm) |
| height | DECIMAL(18,6) NOT NULL | Height (cm) |
| weight | DECIMAL(18,6) NOT NULL | Weight (kg) {precision=1} |
| parcel_template_name | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipment_parcel_template_name (name)
- UNIQUE INDEX uq_shipment_parcel_template_parcel_template_name (parcel_template_name)

---

3.34 stock_closing_balance

Description: Stock Closing Balance — Stock module document. Served by the `stock` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_closing_balance\stock_closing_balance.py` (+ test file)

Doc meta: `actions`=[] · `allow_copy`=1 · `default_view`=List · `document_type`=Other · `hide_toolbar`=1 · `icon`=lock · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | export | print | read | report |
|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {in_filter=1; in_standard_filter=1; oldfieldname=item_code; oldfieldtype=Link; print_width=100px; read_only=1; search_index=1; width=100px} |
| warehouse | VARCHAR(140) | FK → warehouse {in_filter=1; in_standard_filter=1; oldfieldname=warehouse; oldfieldtype=Link; print_width=100px; read_only=1; search_index=1; width=100px} |
| posting_date | DATE | Posting Date {in_filter=1; oldfieldname=posting_date; oldfieldtype=Date; print_width=100px; read_only=1; search_index=1; width=100px} |
| posting_time | TIME | Posting Time {oldfieldname=posting_time; oldfieldtype=Time; print_width=100px; read_only=1; width=100px} |
| posting_datetime | DATETIME(6) | Posting Datetime {read_only=1; search_index=1} |
| actual_qty | DECIMAL(18,6) | Qty Change {in_filter=1; oldfieldname=actual_qty; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {oldfieldname=valuation_rate; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| stock_value | DECIMAL(18,6) | Balance Stock Value {oldfieldname=stock_value; oldfieldtype=Currency; read_only=1} |
| company | VARCHAR(140) | FK → company {in_filter=1; oldfieldname=company; oldfieldtype=Data; print_width=150px; read_only=1; search_index=1; width=150px} |
| stock_uom | VARCHAR(140) | FK → uom {oldfieldname=stock_uom; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| stock_value_difference | DECIMAL(18,6) | Change in Stock Value {read_only=1} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {read_only=1} |
| stock_closing_entry | VARCHAR(140) | FK → stock_closing_entry {read_only=1; search_index=1} |
| inventory_dimension_key | TEXT | Inventory Dimension key {read_only=1} |
| batch_no | VARCHAR(140) | FK → batch {read_only=1; search_index=1} |
| fifo_queue | TEXT | FIFO Queue {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_11 | Section Break |  |
| column_break_17 | Column Break |  |
| section_break_21 | Section Break |  |
| column_break_rvdz | Column Break |  |
| column_break_usgq | Column Break |  |
| section_break_fxjm | Section Break |  |
| column_break_ljle | Column Break |  |
| stock_ageing_section | Section Break | Stock Ageing |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_closing_balance_name (name)
- INDEX ix_stock_closing_balance_item_code (name, item_code)
- INDEX ix_stock_closing_balance_item_code_search (item_code)
- INDEX ix_stock_closing_balance_warehouse (name, warehouse)
- INDEX ix_stock_closing_balance_warehouse_search (warehouse)
- INDEX ix_stock_closing_balance_posting_date_search (posting_date)
- INDEX ix_stock_closing_balance_posting_datetime_search (posting_datetime)
- INDEX ix_stock_closing_balance_company (name, company)
- INDEX ix_stock_closing_balance_company_search (company)
- INDEX ix_stock_closing_balance_stock_uom (name, stock_uom)
- INDEX ix_stock_closing_balance_item_group (name, item_group)
- INDEX ix_stock_closing_balance_stock_closing_entry (name, stock_closing_entry)
- INDEX ix_stock_closing_balance_stock_closing_entry_search (stock_closing_entry)
- INDEX ix_stock_closing_balance_batch_no (name, batch_no)
- INDEX ix_stock_closing_balance_batch_no_search (batch_no)

---

3.35 stock_closing_entry

Description: Stock Closing Entry — Closes stock balances for a period so reports run faster.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_closing_entry\stock_closing_entry.py` (+ test file)
- class members (34): on_discard [method (not ported)], before_save [pending], set_status [method (not ported)], validate [ported], validate_to_date [method (not ported)], set_from_date [method (not ported)], validate_duplicate [method (not ported)], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], validate_later_closing_entry [method (not ported)], validate_later_closing_entry_for_regenerate [method (not ported)], get_later_closing_entry [method (not ported)], validate_closed_period_lock [method (not ported)], validate_submitted [method (not ported)], validate_no_pending_reposts [method (not ported)], has_pending_reposts [method (not ported)], has_ledger_changes_since [method (not ported)], has_pending_reposts_now [method (not ported)], get_pending_reposts_message [method (not ported)], remove_stock_closing [method (not ported)], enqueue_job [method (not ported)], regenerate_closing_balance [method (not ported)], create_stock_closing_balance_entries [method (not ported)], get_prepared_data [method (not ported)], __init__ [method (not ported)], get_stock_closing_entries [method (not ported)], get_value_difference [method (not ported)], get_initialized_entry [method (not ported)], get_sle_entries [method (not ported)], get_entries [method (not ported)], get_last_stock_closing_entry [method (not ported)], get_keys [method (not ported)], get_stock_closing_balance [method (not ported)]
- module functions (10): apply_unscoped_filters, get_closing_entry_for_closed_period, mark_closing_entries_outdated, has_closing_entry_to_coordinate, lock_company_for_closing, _get_completed_closing_entry, get_completed_closing_entry, set_stock_value_and_valuation_rate, prepare_closing_stock_balance, is_submitted_closing_entry

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=naming_series: · `default_view`=List · `description`=Closes stock balances for a period so reports run faster. · `documentation`=https://docs.frappe.io/erpnext/stock-closing-entry · `editable_grid`=1 · `icon`=lock · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: CBAL-.##### |
| company | VARCHAR(140) NOT NULL | FK → company {search_index=1} |
| status | VARCHAR(140) | one of: Draft, Queued, In Progress, Completed, Outdated, Failed, Cancelled; default Draft {in_preview=1; read_only=1} |
| from_date | DATE | Set automatically to the day after the previous Stock Closing Entry, or to the first stock transaction's date {no_copy=1; read_only=1} |
| to_date | DATE NOT NULL | To Date |
| amended_from | VARCHAR(140) | FK → stock_closing_entry {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_p0s0 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_closing_entry_name (name)
- INDEX ix_stock_closing_entry_company (name, company)
- INDEX ix_stock_closing_entry_company_search (company)
- INDEX ix_stock_closing_entry_amended_from (name, amended_from)
- INDEX ix_stock_closing_entry_amended_from_search (amended_from)

---

3.36 stock_entry

Description: Stock Entry — Moves, receives, issues or manufactures stock.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_entry\stock_entry.py` (+ test file)
- class members (140): __setattr__ [method (not ported)], __init__ [method (not ported)], _configure_purpose_class [method (not ported)], transfer_for_material_request [method (not ported)], onload [pending], before_print [pending], update_items_from_bin_details [method (not ported)], before_insert [pending], before_validate [pending], set_bom_from_work_order [method (not ported)], set_default_cost_center [method (not ported)], clear_links_hidden_for_purpose [method (not ported)], set_allow_alternative_item [method (not ported)], validate [ported], remove_fg_completed_qty [method (not ported)], validate_reference_companies [method (not ported)], validate_row_reference_parents [method (not ported)], get_referenced_documents [method (not ported)], get_item_warehouses [method (not ported)], before_submit [method (not ported)], on_submit [pending], before_cancel [method (not ported)], on_cancel [pending], on_update [pending], validate_job_card_fg_item [method (not ported)], validate_job_card_item [method (not ported)], validate_work_order_status [method (not ported)], delete_linked_stock_entry [method (not ported)], validate_asset_repair_is_cancelled [method (not ported)], delink_asset_repair_sabb [method (not ported)], set_transfer_qty [method (not ported)], validate_item [method (not ported)], validate_difference_account [method (not ported)], validate_source_stock_entry [method (not ported)], validate_warehouses_company [method (not ported)], set_actual_qty [method (not ported)], get_stock_and_rate [method (not ported)], calculate_rate_and_amount [method (not ported)], set_basic_rate [method (not ported)], get_finished_good_cost_allocation_per [method (not ported)], get_secondary_items_cost_basis [method (not ported)], has_consumption_basis [method (not ported)], has_running_total_share [method (not ported)], cap_costed_out_items [method (not ported)], is_rm_cost_from_consumption_entries [method (not ported)], get_consumption_entries [method (not ported)], _set_incoming_item_rate [method (not ported)], get_row_valuation_rate [method (not ported)], _notify_zero_valuation_rate [method (not ported)], set_rate_for_outgoing_items [method (not ported)], get_args_for_incoming_rate [method (not ported)], get_finished_items_qty [method (not ported)], has_manually_rated_finished_items [method (not ported)], get_manually_rated_finished_items [method (not ported)], get_basic_rate_for_repacked_items [method (not ported)], set_bomless_secondary_valuation_types [method (not ported)], get_costed_out_items_cost [method (not ported)], is_costed_out [method (not ported)], is_sub_assembly_secondary_item [method (not ported)], get_sub_assembly_component_cost [method (not ported)], get_consumed_rates [method (not ported)], get_secondary_items_cost_within [method (not ported)], count_secondary_items_under [method (not ported)], get_basic_rate_for_manufactured_item [method (not ported)], _get_rm_cost_for_manufacture [method (not ported)], _validate_no_raw_materials_in_manufacture_entry [method (not ported)], _validate_single_manufacture_entry [method (not ported)], _fetch_consumption_entry_cost [method (not ported)], distribute_additional_costs [method (not ported)], get_additional_cost_split [method (not ported)], get_additional_costs_by_account [method (not ported)], get_additional_cost_allocation [method (not ported)], update_valuation_rate [method (not ported)], set_total_incoming_outgoing_value [method (not ported)], set_total_amount [method (not ported)], set_stock_entry_type [method (not ported)], set_purpose_for_stock_entry [method (not ported)], validate_bom [method (not ported)], validate_closed_subcontracting_order [method (not ported)], mark_finished_and_secondary_items [method (not ported)], validate_outputs_of_manufacture [method (not ported)], get_finished_item [method (not ported)], validate_finished_goods [method (not ported)], update_stock_ledger [method (not ported)], recalculate_for_bundles_picked_while_posting [method (not ported)], get_finished_item_row [method (not ported)], get_source_bundle_types [method (not ported)], validate_serial_batch_bundle_type [method (not ported)], get_sle_for_source_warehouse [method (not ported)], make_serial_and_batch_bundle_for_transfer [method (not ported)], get_serial_batch_received_from_transit [method (not ported)], get_sle_for_target_warehouse [method (not ported)], get_gl_entries [method (not ported)], pro_doc [method (not ported)], make_stock_reserve_for_wip_and_fg [method (not ported)], skips_finished_good_reservation [method (not ported)], is_reserved_components_return [method (not ported)], reserve_stock_for_subcontracting [method (not ported)], get_subcontracting_reservation_items [method (not ported)], get_returned_components_to_reserve [method (not ported)], validate_reserved_stock_not_moved_on [method (not ported)], cancel_stock_reservation_entries_for_subcontracting [method (not ported)], cancel_stock_reserve_for_wip_and_fg [method (not ported)], is_stock_reserve_for_work_order [method (not ported)], before_sl_preview [method (not ported)], before_gl_preview [method (not ported)], release_work_order_reservation_for_preview [method (not ported)], update_wo_reservation_for_subcontracting [method (not ported)], get_reserved_work_orders_for_subcontracting [method (not ported)], get_item_details [method (not ported)], _fetch_item_data [method (not ported)], _build_item_ret [method (not ported)], _apply_account_defaults [method (not ported)], _resolve_subcontract_item [method (not ported)], set_items_for_stock_in [method (not ported)], get_items [method (not ported)], check_source_documents_permission [method (not ported)], set_serial_batch_from_reserved_entry [method (not ported)], set_process_loss_qty [method (not ported)], set_process_loss_from_finished_goods [method (not ported)], get_bom_item_finished_qty [method (not ported)], validate_finished_good_stock_uom [method (not ported)], get_variants_of [method (not ported)], set_process_loss_percentage [method (not ported)], reset_process_loss_to_pending_qty [method (not ported)], validate_job_card_pending_production [method (not ported)], get_pending_process_loss_qty [method (not ported)], set_work_order_details [method (not ported)], get_bom_raw_materials [method (not ported)], validate_against_pick_list [method (not ported)], validate_batch [method (not ported)], update_quality_inspection [method (not ported)], update_subcontracting_order_status [method (not ported)], update_pick_list_status [method (not ported)], update_material_request_qty [method (not ported)], set_missing_values [method (not ported)], get_remaining_transfer_qty [method (not ported)], update_item [method (not ported)], map_target_dimensions_to_source [method (not ported)], get_remaining_qty_in_row_uom [method (not ported)]
- whitelisted server methods (4): make_stock_in_entry, get_work_order_details, get_uom_details, get_warehouse_details
- module functions (10): is_costed_out_of_finished_item, get_sub_assembly_secondary_qty, split_by_weights, get_pending_work_orders, get_pending_fg_qty, get_consumed_operating_cost, uses_sub_assembly_operating_cost, get_remaining_operating_cost, get_used_alternative_items, check_stock_entry_warehouse_permission

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=Moves, receives, issues or manufactures stock. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/stock-entry · `grid_page_length`=50 · `icon`=arrow-left-right · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=posting_date, from_warehouse, to_warehouse, purpose, remarks · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=stock_entry_type · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | export | import |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-STE-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| stock_entry_type | VARCHAR(140) NOT NULL | FK → stock_entry_type {in_standard_filter=1; search_index=1} |
| weight_per_piece | DECIMAL(18,6) | Splits the produced quantity into one batch per this many units {depends_on=eval:doc.purpose == 'Repack'; no_copy=1; non_negative=1} |
| outgoing_stock_entry | VARCHAR(140) | FK → stock_entry {depends_on=eval:doc.purpose == 'Material Transfer'; read_only=1} |
| source_stock_entry | VARCHAR(140) | FK → stock_entry {depends_on=eval:doc.purpose == 'Disassemble'; no_copy=1; print_hide=1} |
| purpose | VARCHAR(140) | one of: Material Issue, Material Receipt, Material Transfer, Material Transfer for Manufacture, Material Consumption for Manufacture, Manufacture, Repack, Send to Subcontractor, Disassemble, Receive from Customer, Return Raw Material to Customer, Subcontracting Delivery, Subcontracting Return {bold=1; fetch_from=stock_entry_type.purpose; oldfieldname=purpose; oldfieldtype=Select; read_only=1; search_index=1} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1} |
| work_order | VARCHAR(140) | FK → work_order {depends_on=eval:in_list(["Material Transfer for Manufacture", "Manufacture", "Material Consumption for Manufacture", "Disassemble"], doc.purpose) \|\| doc.is_fg_conversion; oldfieldname=production_order; oldfieldtype=Link; print_hide=1; search_index=1} |
| is_fg_conversion | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {depends_on=eval: erpnext.stock.is_subcontracting_or_return_transfer(doc); read_only=1} |
| subcontracting_order | VARCHAR(140) | FK → subcontracting_order {depends_on=eval: erpnext.stock.is_subcontracting_or_return_transfer(doc); read_only=1} |
| delivery_note_no | VARCHAR(140) | FK → delivery_note {depends_on=eval:doc.purpose=="Sales Return"; no_copy=1; oldfieldname=delivery_note_no; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| sales_invoice_no | VARCHAR(140) | FK → sales_invoice {depends_on=eval:doc.purpose=="Sales Return"; no_copy=1; print_hide=1; read_only=1} |
| purchase_receipt_no | VARCHAR(140) | FK → purchase_receipt {depends_on=eval:doc.purpose=="Purchase Return"; no_copy=1; oldfieldname=purchase_receipt_no; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| posting_date | DATE | default Today {in_import_template=1; no_copy=1; oldfieldname=posting_date; oldfieldtype=Date; search_index=1} |
| posting_time | TIME | default Now {no_copy=1; oldfieldname=posting_time; oldfieldtype=Time; print_hide=1} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0; in_import_template=1; print_hide=1} |
| inspection_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| from_bom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(["Material Issue", "Manufacture", "Repack", "Send to Subcontractor", "Material Transfer for Manufacture", "Material Consumption for Manufacture", "Disassemble"], doc.purpose); print_hide=1} |
| bom_no | VARCHAR(140) | FK → bom {depends_on=from_bom} |
| fg_completed_qty | DECIMAL(18,6) | As per Stock UOM {depends_on=from_bom; oldfieldname=fg_completed_qty; oldfieldtype=Currency; print_hide=1} |
| use_multi_level_bom | TINYINT(1) NOT NULL DEFAULT 0 | Including items for sub assemblies; default 1 {depends_on=from_bom; print_hide=1} |
| from_warehouse | VARCHAR(140) | FK → warehouse; Sets 'Source Warehouse' in each row of the items table. {in_import_template=1; in_standard_filter=1; no_copy=1; oldfieldname=from_warehouse; oldfieldtype=Link; print_hide=1} |
| source_warehouse_address | VARCHAR(140) | FK → address {depends_on=from_warehouse} |
| source_address_display | TEXT | Source Warehouse Address {read_only=1} |
| to_warehouse | VARCHAR(140) | FK → warehouse; Sets 'Target Warehouse' in each row of the items table. {in_import_template=1; in_standard_filter=1; no_copy=1; oldfieldname=to_warehouse; oldfieldtype=Link; print_hide=1} |
| target_warehouse_address | VARCHAR(140) | FK → address {depends_on=to_warehouse} |
| target_address_display | TEXT | Target Warehouse Address {read_only=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| items | Table | Child rows → `stock_entry_detail` {allow_bulk_edit=1; oldfieldname=mtn_details; oldfieldtype=Table} |
| total_incoming_value | DECIMAL(18,6) | Total Incoming Value (Receipt) {print_hide=1; read_only=1} |
| total_outgoing_value | DECIMAL(18,6) | Total Outgoing Value (Consumption) {print_hide=1; read_only=1} |
| value_difference | DECIMAL(18,6) | Total Value Difference (Incoming - Outgoing) {print_hide_if_no_value=1; read_only=1} |
| additional_costs | Table | Child rows → `landed_cost_taxes_and_charges` |
| total_additional_costs | DECIMAL(18,6) | Total Additional Costs {print_hide_if_no_value=1; read_only=1} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval: erpnext.stock.is_subcontracting_or_return_transfer(doc); no_copy=1; oldfieldname=supplier; oldfieldtype=Link; print_hide=1} |
| supplier_name | VARCHAR(140) | Supplier Name {bold=1; depends_on=eval: erpnext.stock.is_subcontracting_or_return_transfer(doc); no_copy=1; oldfieldname=supplier_name; oldfieldtype=Data; read_only=1} |
| supplier_address | VARCHAR(140) | FK → address {depends_on=eval: erpnext.stock.is_subcontracting_or_return_transfer(doc); no_copy=1; oldfieldname=supplier_address; oldfieldtype=Small Text} |
| address_display | TEXT | Address |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; oldfieldname=select_print_heading; oldfieldtype=Link} |
| letter_head | VARCHAR(140) | FK → letter_head |
| is_opening | VARCHAR(140) | one of: No, Yes |
| project | VARCHAR(140) | FK → project {oldfieldtype=Link} |
| remarks | TEXT | Remarks {no_copy=1; oldfieldname=remarks; oldfieldtype=Text; print_hide=1} |
| per_transferred | DECIMAL(18,6) | Per Transferred {no_copy=1; print_hide=1; read_only=1} |
| total_amount | DECIMAL(18,6) | Total Amount {depends_on=total_amount; print_hide_if_no_value=1; read_only=1} |
| job_card | VARCHAR(140) | FK → job_card {print_hide=1; read_only=1; search_index=1} |
| amended_from | VARCHAR(140) | FK → stock_entry {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Link; print_hide=1; read_only=1} |
| credit_note | VARCHAR(140) | FK → journal_entry {search_index=1} |
| pick_list | VARCHAR(140) | FK → pick_list {read_only=1; search_index=1} |
| add_to_transit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.purpose=='Material Transfer' && !doc.outgoing_stock_entry; fetch_from=stock_entry_type.add_to_transit; fetch_if_empty=1; no_copy=1} |
| apply_putaway_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:in_list(["Material Transfer", "Material Receipt"], doc.purpose)} |
| is_return | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| process_loss_qty | DECIMAL(18,6) | Process Loss Qty {depends_on=eval: doc.fg_completed_qty > 0 && in_list(["Manufacture", "Repack"], doc.purpose); read_only=1} |
| process_loss_percentage | DECIMAL(18,6) | % Process Loss {depends_on=eval:doc.from_bom && doc.fg_completed_qty > 0 && in_list(["Manufacture", "Repack"], doc.purpose); read_only=1} |
| asset_repair | VARCHAR(140) | FK → asset_repair {depends_on=eval:doc.asset_repair; read_only=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| is_additional_transfer_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| subcontracting_inward_order | VARCHAR(140) | FK → subcontracting_inward_order {depends_on=subcontracting_inward_order; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (28) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col2 | Column Break |  |
| cb1 | Column Break |  |
| get_items | Button | Get Items |
| cb0 | Column Break |  |
| sb0 | Section Break | Simple |
| get_stock_and_rate | Button | Update Rate and Availability |
| section_break_19 | Section Break |  |
| column_break_22 | Column Break |  |
| additional_costs_section | Tab Break | Additional Costs |
| contact_section | Section Break | Supplier Details |
| printing_settings | Section Break | Printing Settings |
| more_info | Section Break | More Information |
| col5 | Column Break |  |
| accounting_dimensions_section | Tab Break | Accounting Dimensions |
| print_settings_col_break | Column Break |  |
| bom_info_section | Section Break | Bill of Materials |
| section_break_jwgn | Section Break | Default Warehouse |
| other_info_tab | Tab Break | Other Info |
| supplier_info_tab | Tab Break | Supplier Info |
| stock_entry_details_tab | Tab Break | Details |
| items_section | Section Break |  |
| tab_connections | Tab Break | Connections |
| reference_section | Section Break |  |
| column_break_jabv | Column Break |  |
| reference_details_section | Section Break | Reference |
| column_break_qpvo | Column Break |  |
| dimension_col_break | Column Break |  |
| column_break_menu | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_entry_name (name)
- INDEX ix_stock_entry_stock_entry_type (name, stock_entry_type)
- INDEX ix_stock_entry_stock_entry_type_search (stock_entry_type)
- INDEX ix_stock_entry_outgoing_stock_entry (name, outgoing_stock_entry)
- INDEX ix_stock_entry_source_stock_entry (name, source_stock_entry)
- INDEX ix_stock_entry_purpose_search (purpose)
- INDEX ix_stock_entry_company (name, company)
- INDEX ix_stock_entry_work_order (name, work_order)
- INDEX ix_stock_entry_work_order_search (work_order)
- INDEX ix_stock_entry_purchase_order (name, purchase_order)
- INDEX ix_stock_entry_subcontracting_order (name, subcontracting_order)
- INDEX ix_stock_entry_delivery_note_no (name, delivery_note_no)
- INDEX ix_stock_entry_delivery_note_no_search (delivery_note_no)
- INDEX ix_stock_entry_sales_invoice_no (name, sales_invoice_no)
- INDEX ix_stock_entry_purchase_receipt_no (name, purchase_receipt_no)
- INDEX ix_stock_entry_purchase_receipt_no_search (purchase_receipt_no)
- INDEX ix_stock_entry_posting_date_search (posting_date)
- INDEX ix_stock_entry_bom_no (name, bom_no)
- INDEX ix_stock_entry_from_warehouse (name, from_warehouse)
- INDEX ix_stock_entry_source_warehouse_address (name, source_warehouse_address)
- INDEX ix_stock_entry_to_warehouse (name, to_warehouse)
- INDEX ix_stock_entry_target_warehouse_address (name, target_warehouse_address)
- INDEX ix_stock_entry_supplier (name, supplier)
- INDEX ix_stock_entry_supplier_address (name, supplier_address)
- INDEX ix_stock_entry_select_print_heading (name, select_print_heading)
- INDEX ix_stock_entry_letter_head (name, letter_head)
- INDEX ix_stock_entry_project (name, project)
- INDEX ix_stock_entry_job_card (name, job_card)
- INDEX ix_stock_entry_job_card_search (job_card)
- INDEX ix_stock_entry_amended_from (name, amended_from)
- INDEX ix_stock_entry_credit_note (name, credit_note)
- INDEX ix_stock_entry_credit_note_search (credit_note)
- INDEX ix_stock_entry_pick_list (name, pick_list)
- INDEX ix_stock_entry_pick_list_search (pick_list)
- INDEX ix_stock_entry_asset_repair (name, asset_repair)
- INDEX ix_stock_entry_subcontracting_inward_order (name, subcontracting_inward_order)
- INDEX ix_stock_entry_cost_center (name, cost_center)

---

3.37 stock_entry_type

Description: Stock Entry Type — A kind of stock entry, like material transfer or manufacture.. Served by the `stock` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_entry_type\stock_entry_type.py` (+ test file)
- class members (16): validate [ported], on_trash [pending], validate_add_to_transit [method (not ported)], validate_standard_type [method (not ported)], __init__ [method (not ported)], make_stock_entry [method (not ported)], prepare_source_warehouse [method (not ported)], add_raw_materials [method (not ported)], get_backflush_based_on [method (not ported)], get_production_share [method (not ported)], parse_available_serial_batches [method (not ported)], update_available_serial_batches [method (not ported)], get_stock_entry_data [method (not ported)], get_transferred_serial_batches [method (not ported)], get_items_from_job_card [method (not ported)], add_finished_good [method (not ported)]
- module functions (1): get_entries_by_bundle

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=A kind of stock entry, like material transfer or manufacture. · `editable_grid`=1 · `grid_page_length`=50 · `icon`=tag · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| purpose | VARCHAR(140) NOT NULL | one of: Material Issue, Material Receipt, Material Transfer, Material Transfer for Manufacture, Material Consumption for Manufacture, Manufacture, Repack, Send to Subcontractor, Disassemble, Receive from Customer, Return Raw Material to Customer, Subcontracting Delivery, Subcontracting Return; default Material Issue {set_only_once=1} |
| add_to_transit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.purpose == 'Material Transfer'} |
| batch_split | TINYINT(1) NOT NULL DEFAULT 0 | On submission of the stock entry, the consumed batch is split into one child batch per finished piece; default 0 {depends_on=eval: doc.purpose == 'Repack'; read_only=1} |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_entry_type_name (name)

---

3.38 stock_ledger_entry

Description: Stock Ledger Entry — Stock module document. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: hash. Ported controller: validate, beforeInsert.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_ledger_entry\stock_ledger_entry.py` (+ test file)
- class members (23): autoname [pending], validate [ported], set_posting_datetime [method (not ported)], validate_inventory_dimension_negative_stock [method (not ported)], validate_future_dimension_balance_after_voucher [method (not ported)], validate_future_inventory_dimension_balance [method (not ported)], get_available_qty_after_prev_transaction [method (not ported)], get_future_dimension_qty [method (not ported)], get_dimension_sle_query [method (not ported)], throw_validation_error [method (not ported)], _get_inventory_dimensions [method (not ported)], validate_serial_no_inventory_dimension [method (not ported)], get_last_inward_dimensions [method (not ported)], on_submit [pending], validate_mandatory [method (not ported)], validate_serial_batch_no_bundle [method (not ported)], check_stock_frozen_date [method (not ported)], scrub_posting_time [method (not ported)], validate_batch [method (not ported)], validate_and_set_fiscal_year [method (not ported)], block_transactions_against_group_warehouse [method (not ported)], validate_with_last_transaction_posting_time [method (not ported)], on_cancel [pending]
- module functions (2): on_doctype_update, check_stock_frozen_date

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_copy`=1 · `autoname`=hash · `document_type`=Other · `grid_page_length`=50 · `hide_toolbar`=1 · `icon`=book-open · `in_create`=1 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | export | print | read | report |
|---|---|---|---|---|
| Stock User | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {in_filter=1; in_standard_filter=1; oldfieldname=item_code; oldfieldtype=Link; print_width=100px; read_only=1; width=100px} |
| serial_no | TEXT | Serial No {print_width=100px; read_only=1; width=100px} |
| batch_no | VARCHAR(140) | Batch No {oldfieldname=batch_no; oldfieldtype=Data; read_only=1; search_index=1} |
| warehouse | VARCHAR(140) | FK → warehouse {in_filter=1; in_standard_filter=1; oldfieldname=warehouse; oldfieldtype=Link; print_width=100px; read_only=1; width=100px} |
| posting_date | DATE | Posting Date {in_filter=1; oldfieldname=posting_date; oldfieldtype=Date; print_width=100px; read_only=1; width=100px} |
| posting_time | TIME | Posting Time {oldfieldname=posting_time; oldfieldtype=Time; print_width=100px; read_only=1; width=100px} |
| voucher_type | VARCHAR(140) | FK → doctype {in_filter=1; oldfieldname=voucher_type; oldfieldtype=Data; print_width=150px; read_only=1; search_index=1; width=150px} |
| voucher_no | VARCHAR(140) | FK via voucher_type {in_filter=1; in_standard_filter=1; oldfieldname=voucher_no; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| voucher_detail_no | VARCHAR(140) | Voucher Detail No {oldfieldname=voucher_detail_no; oldfieldtype=Data; print_width=150px; read_only=1; search_index=1; width=150px} |
| actual_qty | DECIMAL(18,6) | Qty Change {in_filter=1; oldfieldname=actual_qty; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| incoming_rate | DECIMAL(18,6) | Incoming Rate {oldfieldname=incoming_rate; oldfieldtype=Currency; read_only=1} |
| outgoing_rate | DECIMAL(18,6) | Outgoing Rate {read_only=1} |
| stock_uom | VARCHAR(140) | FK → uom {oldfieldname=stock_uom; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| qty_after_transaction | DECIMAL(18,6) | Qty After Transaction {in_filter=1; oldfieldname=bin_aqat; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| valuation_rate | DECIMAL(18,6) | Average Rate {oldfieldname=valuation_rate; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| stock_value | DECIMAL(18,6) | Balance Stock Value {oldfieldname=stock_value; oldfieldtype=Currency; read_only=1} |
| stock_value_difference | DECIMAL(18,6) | Change in Stock Value {read_only=1} |
| stock_queue | TEXT | FIFO Stock Queue (qty, rate) {oldfieldname=fcfs_stack; oldfieldtype=Text; print_hide=1; read_only=1} |
| project | VARCHAR(140) | FK → project {search_index=1} |
| company | VARCHAR(140) | FK → company {in_filter=1; oldfieldname=company; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| fiscal_year | VARCHAR(140) | Fiscal Year {in_filter=1; oldfieldname=fiscal_year; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| is_cancelled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {report_hide=1} |
| dependant_sle_voucher_detail_no | VARCHAR(140) | Dependant SLE Voucher Detail No |
| recalculate_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {search_index=1} |
| has_batch_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.has_batch_no} |
| has_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.has_serial_no} |
| is_adjustment_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| auto_created_serial_and_batch_bundle | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=serial_and_batch_bundle} |
| posting_datetime | DATETIME(6) | Posting Datetime |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| section_break_11 | Section Break |  |
| column_break_17 | Column Break |  |
| section_break_21 | Section Break |  |
| column_break_26 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_ledger_entry_name (name)
- INDEX ix_stock_ledger_entry_item_code (name, item_code)
- INDEX ix_stock_ledger_entry_batch_no_search (batch_no)
- INDEX ix_stock_ledger_entry_warehouse (name, warehouse)
- INDEX ix_stock_ledger_entry_voucher_type (name, voucher_type)
- INDEX ix_stock_ledger_entry_voucher_type_search (voucher_type)
- INDEX ix_stock_ledger_entry_voucher_detail_no_search (voucher_detail_no)
- INDEX ix_stock_ledger_entry_stock_uom (name, stock_uom)
- INDEX ix_stock_ledger_entry_project (name, project)
- INDEX ix_stock_ledger_entry_project_search (project)
- INDEX ix_stock_ledger_entry_company (name, company)
- INDEX ix_stock_ledger_entry_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_stock_ledger_entry_serial_and_batch_bundle_search (serial_and_batch_bundle)

---

3.39 stock_reconciliation

Description: Stock Reconciliation — Sets stock quantities and values to what is actually in your warehouses.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_reconciliation\stock_reconciliation.py` (+ test file)
- class members (52): __init__ [method (not ported)], validate [ported], validate_adjustment_entry [method (not ported)], on_update [pending], validate_inventory_dimension [method (not ported)], on_submit [pending], validate_future_batch_quantity [method (not ported)], set_standard_cost_from_reconciliation [method (not ported)], cancel_created_item_standard_cost [method (not ported)], on_cancel [pending], make_bundle_for_current_qty [method (not ported)], validate_standard_cost_items [method (not ported)], validate_rate_change_covers_stocked_warehouses [method (not ported)], set_current_serial_and_batch_bundle [method (not ported)], validate_serial_and_batch_bundle [method (not ported)], throw_missing_serial_and_batch_bundle [method (not ported)], get_bundle_for_specific_serial_batch [method (not ported)], get_serial_nos_in_stock [method (not ported)], has_change_in_serial_batch [method (not ported)], round_row_qty [method (not ported)], set_new_bundle_from_current [method (not ported)], set_new_serial_and_batch_bundle [method (not ported)], update_existing_serial_and_batch_bundle [method (not ported)], remove_items_with_no_change [method (not ported)], calculate_difference_amount [method (not ported)], validate_data [method (not ported)], change_row_indexes [method (not ported)], validate_item [method (not ported)], validate_reserved_stock [method (not ported)], get_item_warehouses_changing_qty [method (not ported)], update_stock_ledger [method (not ported)], get_balance_before_reconciliation [method (not ported)], get_stranded_stock_value [method (not ported)], make_adjustment_entry [method (not ported)], get_sle_for_serialized_items [method (not ported)], get_sle_for_items [method (not ported)], make_sle_on_cancel [method (not ported)], merge_similar_item_serial_nos [method (not ported)], get_gl_entries [method (not ported)], validate_expense_account [method (not ported)], validate_opening_stock [method (not ported)], get_existing_ledger_entries [method (not ported)], set_zero_value_for_customer_provided_items [method (not ported)], set_total_qty_and_amount [method (not ported)], recalculate_difference_amount_from_ledger [method (not ported)], set_row_values_from_ledger [method (not ported)], is_adjustment_row [method (not ported)], set_adjustment_row_values [method (not ported)], get_current_qty_from_ledger [method (not ported)], get_previous_ledger_entry [method (not ported)], submit [method (not ported)], cancel [method (not ported)]
- whitelisted server methods (3): get_items, get_stock_balance_for, get_difference_account
- module functions (11): get_stocked_warehouses, is_standard_cost_item, get_item_and_warehouses, get_items_for_stock_reco, get_item_data, get_itemwise_batch, get_row_stock_value_difference, _get_stock_balance_for, _reconciliation_allowed_docs, _require_reconciliation_permission, on_doctype_update

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Sets stock quantities and values to what is actually in your warehouses. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/stock-reconciliation · `icon`=scale · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=posting_date · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | amend | cancel | create | delete | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: MAT-RECO-.YYYY.- {no_copy=1; print_hide=1; set_only_once=1} |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| purpose | VARCHAR(140) NOT NULL | one of: , Opening Stock, Stock Reconciliation, Adjustment Entry |
| is_made_from_valuation_comparison | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| posting_date | DATE NOT NULL | default Today {oldfieldname=reconciliation_date; oldfieldtype=Date} |
| posting_time | TIME NOT NULL | default Now {oldfieldname=reconciliation_time; oldfieldtype=Time} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| items | Table | Child rows → `stock_reconciliation_item` {allow_bulk_edit=1} |
| expense_account | VARCHAR(140) | FK → account {in_standard_filter=1} |
| cost_center | VARCHAR(140) | FK → cost_center {in_standard_filter=1} |
| difference_amount | DECIMAL(18,6) | Difference Amount {read_only=1} |
| amended_from | VARCHAR(140) | FK → stock_reconciliation {ignore_user_permissions=1; no_copy=1; print_hide=1; read_only=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| scan_mode | TINYINT(1) NOT NULL DEFAULT 0 | Disables auto-fetching of existing quantity; default 0 |
| set_warehouse | VARCHAR(140) | FK → warehouse |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col1 | Column Break |  |
| sb9 | Section Break |  |
| section_break_9 | Section Break |  |
| column_break_13 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_8 | Section Break |  |
| section_break_22 | Section Break |  |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_reconciliation_name (name)
- INDEX ix_stock_reconciliation_company (name, company)
- INDEX ix_stock_reconciliation_expense_account (name, expense_account)
- INDEX ix_stock_reconciliation_cost_center (name, cost_center)
- INDEX ix_stock_reconciliation_amended_from (name, amended_from)
- INDEX ix_stock_reconciliation_set_warehouse (name, set_warehouse)

---

3.40 stock_reposting_settings

Description: Stock Reposting Settings — Stock module document. Served by the `stock` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_reposting_settings\stock_reposting_settings.py` (+ test file)
- class members (5): validate [ported], before_save [pending], reset_parallel_reposting_settings [method (not ported)], set_minimum_reposting_time_slot [method (not ported)], convert_to_item_wh_reposting [method (not ported)]
- module functions (3): get_reposting_entries, get_stock_ledgers, create_repost_item_valuation

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `beta`=1 · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/stock-reposting-settings · `editable_grid`=1 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| start_time | TIME | Start Time {depends_on=limit_reposting_timeslot; mandatory_depends_on=limit_reposting_timeslot} |
| end_time | TIME | End Time {depends_on=limit_reposting_timeslot; mandatory_depends_on=limit_reposting_timeslot} |
| limits_dont_apply_on | VARCHAR(140) | one of: , Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday {depends_on=limit_reposting_timeslot} |
| limit_reposting_timeslot | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| item_based_reposting | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| notify_reposting_error_to_role | VARCHAR(140) | FK → role |
| enable_parallel_reposting | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.item_based_reposting} |
| no_of_parallel_reposting | INT | default 4 {depends_on=eval: doc.item_based_reposting === 1 && doc.enable_parallel_reposting === 1} |
| enable_separate_reposting_for_gl | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=item_based_reposting} |
| do_not_fetch_incoming_rate_from_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | For legacy serial nos, do not fetch incoming rate from serial no and calculate it based on the inward transaction; default 0 |
| repost_incorrect_valuation_entries | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, a weekly job checks the stock ledger entries of the current fiscal year. For each item and warehouse with an incorrect entry, it creates a Repost Item Valuation from that entry.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| scheduling_section | Section Break | Scheduling |
| errors_notification_section | Section Break | Errors Notification |
| section_break_dxuf | Section Break |  |
| column_break_itvd | Column Break |  |
| column_break_mavd | Column Break |  |
| auto_reposting_section | Section Break | Auto Reposting of Incorrect Valuation |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_reposting_settings_name (name)
- INDEX ix_stock_reposting_settings_notify_reposting_error_to_role (name, notify_reposting_error_to_role)

---

3.41 stock_reservation_entry

Description: Stock Reservation Entry — Stock set aside for a sales order or production.. Served by the `stock` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: MAT-SRE-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_reservation_entry\stock_reservation_entry.py` (+ test file)
- class members (54): validate [ported], before_insert [pending], validate_voucher [method (not ported)], is_row_of_voucher [method (not ported)], before_submit [method (not ported)], on_submit [pending], on_update_after_submit [pending], on_cancel [pending], before_cancel [method (not ported)], validate_order_usage [method (not ported)], validate_reserved_entries [method (not ported)], update_unreserved_qty_in_sre [method (not ported)], give_back_to_from_voucher [method (not ported)], update_delivered_qty_in_from_voucher_reservations [method (not ported)], spread_used_qty [method (not ported)], release_reversed_usage [method (not ported)], give_back_serial_batch [method (not ported)], get_delivered_serial_batch_entries [method (not ported)], get_serial_batch_entries [method (not ported)], get_from_voucher_reservation_entries [method (not ported)], validate_amended_doc [method (not ported)], validate_mandatory [method (not ported)], validate_group_warehouse [method (not ported)], validate_uom_is_integer [method (not ported)], set_reservation_based_on [method (not ported)], validate_reservation_based_on_qty [method (not ported)], auto_reserve_serial_and_batch [method (not ported)], validate_reservation_based_on_serial_and_batch [method (not ported)], update_reserved_qty_in_voucher [method (not ported)], update_reserved_qty_in_pick_list [method (not ported)], update_reserved_stock_in_bin [method (not ported)], update_status [method (not ported)], can_be_updated [method (not ported)], validate_with_allowed_qty [method (not ported)], get_sales_order_row_pending_qty [method (not ported)], get_work_order_row_used_qty [method (not ported)], get_qty_reserved_in_wip [method (not ported)], get_total_reserved_qty [method (not ported)], get_row_reserved_qty [method (not ported)], consume_serial_batch_for_material_transfer [method (not ported)], matched_serial_batch_qty [method (not ported)], __init__ [method (not ported)], initialize_fields [method (not ported)], cancel_stock_reservation_entries [method (not ported)], make_stock_reservation_entries [method (not ported)], get_voucher_qty [method (not ported)], set_serial_batch [method (not ported)], throw_stock_not_exists_error [method (not ported)], get_available_qty_to_reserve [method (not ported)], transfer_reservation_entries_to [method (not ported)], update_delivered_qty [method (not ported)], make_stock_reservation_entry [method (not ported)], get_reserved_entries [method (not ported)], get_items_to_reserve [method (not ported)]
- whitelisted server methods (1): get_stock_reservation_entries_for_voucher
- module functions (35): clear_reserve_stock_if_disabled, validate_stock_reservation_settings, get_available_qty_to_reserve, get_available_serial_nos_to_reserve, get_sre_reserved_qty_for_item_and_warehouse, get_sre_reserved_qty_for_items_and_warehouses, get_sre_reserved_qty_details_for_voucher, get_undelivered_picked_qty_details, get_sre_reserved_warehouses_for_voucher, get_sre_reserved_qty_for_voucher_detail_no, get_sre_held_qty_for_voucher_detail_nos, get_sre_reserved_serial_nos_details, get_sre_reserved_batch_nos_details, get_sre_details_for_voucher, get_serial_batch_entries_for_voucher, get_ssb_bundle_for_voucher, round_to_ledger_qty, get_qty_up_to_rounding, get_whole_sales_unit_qty, has_reserved_stock, create_stock_reservation_entries_for_so_items, set_reserved_serial_batch_entries, add_available_serial_batch_entries, add_available_serial_entries, add_available_batch_entries, cancel_stock_reservation_entries, _get_stock_reservation_entries_for_voucher, get_serial_batch_open_qty, set_delivered_qty, get_status, move_serial_batch_delivered_qty, get_open_serial_batch_entries, allocate_serial_batch_qty, add_serial_batch_delivered_qty, get_reserved_materials

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_copy`=1 · `autoname`=MAT-SRE-.YYYY.-.##### · `default_view`=List · `description`=Stock set aside for a sales order or production. · `editable_grid`=1 · `grid_page_length`=50 · `hide_toolbar`=1 · `icon`=bookmark · `in_create`=1 · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=voucher_no · `track_changes`=1

Permissions (9 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {in_filter=1; in_standard_filter=1; no_copy=1; oldfieldname=item_code; oldfieldtype=Link; print_width=100px; read_only=1; search_index=1; width=100px} |
| warehouse | VARCHAR(140) | FK → warehouse {in_filter=1; in_standard_filter=1; no_copy=1; oldfieldname=warehouse; oldfieldtype=Link; print_width=100px; read_only=1; search_index=1; width=100px} |
| voucher_type | VARCHAR(140) | one of: , Sales Order, Work Order, Subcontracting Inward Order, Production Plan, Subcontracting Order {in_filter=1; no_copy=1; oldfieldname=voucher_type; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| voucher_no | VARCHAR(140) | FK via voucher_type {in_filter=1; in_standard_filter=1; no_copy=1; oldfieldname=voucher_no; oldfieldtype=Data; print_width=150px; read_only=1; search_index=1; width=150px} |
| voucher_detail_no | VARCHAR(140) | Voucher Detail No {no_copy=1; oldfieldname=voucher_detail_no; oldfieldtype=Data; print_width=150px; read_only=1; search_index=1; width=150px} |
| stock_uom | VARCHAR(140) | FK → uom {no_copy=1; oldfieldname=stock_uom; oldfieldtype=Data; print_width=150px; read_only=1; width=150px} |
| project | VARCHAR(140) | FK → project {no_copy=1; read_only=1; search_index=1} |
| company | VARCHAR(140) | FK → company {in_filter=1; no_copy=1; oldfieldname=company; oldfieldtype=Data; print_width=150px; read_only=1; search_index=1; width=150px} |
| reserved_qty | DECIMAL(18,6) | Reserved Qty {in_filter=1; no_copy=1; non_negative=1; oldfieldname=actual_qty; oldfieldtype=Currency; print_width=150px; read_only=1; width=150px} |
| status | VARCHAR(140) | one of: Draft, Partially Reserved, Reserved, Partially Delivered, Partially Used, Delivered, Cancelled, Closed; default Draft {no_copy=1; read_only=1} |
| delivered_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → stock_reservation_entry {no_copy=1; print_hide=1; read_only=1} |
| available_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; read_only=1} |
| voucher_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; read_only=1} |
| has_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.has_serial_no; no_copy=1; read_only=1} |
| has_batch_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.has_batch_no; no_copy=1; read_only=1} |
| sb_entries | Table | Child rows → `serial_and_batch_entry` {allow_on_submit=1; depends_on=eval: (doc.has_serial_no || doc.has_batch_no) && doc.reservation_based_on == "Serial and Batch"; read_only_depends_on=eval: (doc.delivered_qty > 0)} |
| reservation_based_on | VARCHAR(140) | one of: Qty, Serial and Batch; default Qty {depends_on=eval: parent.has_serial_no \|\| parent.has_batch_no; no_copy=1; read_only=1} |
| from_voucher_type | VARCHAR(140) | one of: , Pick List, Purchase Receipt, Purchase Invoice, Stock Entry, Work Order, Production Plan, Subcontracting Inward Order {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| from_voucher_detail_no | VARCHAR(140) | From Voucher Detail No {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| from_voucher_no | VARCHAR(140) | FK via from_voucher_type {no_copy=1; print_hide=1; read_only=1; report_hide=1; search_index=1} |
| consumed_qty | DECIMAL(18,6) | Consumed Qty |
| transferred_qty | DECIMAL(18,6) | Transferred Qty |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_elik | Column Break |  |
| section_break_xt4m | Section Break | Transaction Information |
| column_break_o6ex | Column Break |  |
| section_break_3vb3 | Tab Break | More Information |
| column_break_jbyr | Column Break |  |
| serial_and_batch_reservation_section | Tab Break | Serial and Batch Reservation |
| column_break_7dxj | Column Break |  |
| column_break_grdt | Column Break |  |
| production_section | Section Break |  |
| column_break_qdwj | Column Break |  |
| item_information_section | Section Break | Item Information |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_reservation_entry_name (name)
- INDEX ix_stock_reservation_entry_item_code (name, item_code)
- INDEX ix_stock_reservation_entry_item_code_search (item_code)
- INDEX ix_stock_reservation_entry_warehouse (name, warehouse)
- INDEX ix_stock_reservation_entry_warehouse_search (warehouse)
- INDEX ix_stock_reservation_entry_voucher_no_search (voucher_no)
- INDEX ix_stock_reservation_entry_voucher_detail_no_search (voucher_detail_no)
- INDEX ix_stock_reservation_entry_stock_uom (name, stock_uom)
- INDEX ix_stock_reservation_entry_project (name, project)
- INDEX ix_stock_reservation_entry_project_search (project)
- INDEX ix_stock_reservation_entry_company (name, company)
- INDEX ix_stock_reservation_entry_company_search (company)
- INDEX ix_stock_reservation_entry_amended_from (name, amended_from)
- INDEX ix_stock_reservation_entry_from_voucher_no_search (from_voucher_no)

---

3.42 stock_settings

Description: Stock Settings — How items, warehouses and stock transactions work.. Served by the `stock` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_settings\stock_settings.py` (+ test file)
- class members (16): validate [ported], on_update [pending], clear_boot_cache [method (not ported)], update_item_naming_settings [method (not ported)], update_barcode_field_visibility [method (not ported)], validate_do_not_use_batchwise_valuation [method (not ported)], validate_serial_and_batch_no_settings [method (not ported)], cant_change_valuation_method [method (not ported)], validate_clean_description_html [method (not ported)], validate_pending_reposts [method (not ported)], validate_stock_reservation [method (not ported)], validate_auto_insert_price_list_rate_if_missing [method (not ported)], change_precision_for_for_sales [method (not ported)], change_precision_for_purchase [method (not ported)], change_precision_for_stock_entry [method (not ported)], make_property_setter_for_precision [method (not ported)]
- whitelisted server methods (1): get_enable_stock_uom_editing
- module functions (3): clean_all_descriptions, get_transaction_barcode_fields, has_open_stock_reservation

Doc meta: `actions`=[] · `description`=How items, warehouses and stock transactions work. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/stock-settings · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  |  |  | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_naming_by | VARCHAR(140) | one of: Item Code, Naming Series; default Item Code |
| item_group | VARCHAR(140) | FK → item_group {documentation_url=https://docs.frappe.io/erpnext/stock-settings#21-default-item-group} |
| stock_uom | VARCHAR(140) | FK → uom |
| valuation_method | VARCHAR(140) | one of: FIFO, Moving Average, LIFO, Standard Cost {documentation_url=https://docs.erpnext.com/docs/v14/user/manual/en/stock/articles/calculation-of-valuation-rate-in-fifo-and-moving-average} |
| over_delivery_receipt_allowance | DECIMAL(18,6) | The percentage you are allowed to receive or deliver more against the quantity ordered. For example, if you have ordered 100 units, and your Allowance is 10%, then you are allowed to receive 110 units. {non_negative=1} |
| action_if_quality_inspection_is_not_submitted | VARCHAR(140) | one of: Stop, Warn; default Stop |
| show_barcode_field | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| clean_description_html | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| auto_insert_price_list_rate_if_missing | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/erpnext/stock-settings#71-auto-insert-price-list-rate-if-missing} |
| allow_negative_stock | TINYINT(1) NOT NULL DEFAULT 0 | This can be enabled at specific Item level as well; default 0 {documentation_url=https://docs.frappe.io/erpnext/stock-settings#allow-negative-stock} |
| auto_indent | TINYINT(1) NOT NULL DEFAULT 0 | This option is useful if you want to ensure a constant supply of raw materials/products and avoid shortage. A Material Request will be raised automatically when stock reached the re-order level defined in the Item form.; default 0 |
| reorder_email_notify | TINYINT(1) NOT NULL DEFAULT 0 | An email will be sent to notify the User with the role 'Purchase Manager' when an automatic Material Request is created.; default 0 |
| stock_frozen_upto | DATE | No stock transactions can be created or modified before this date. |
| stock_frozen_upto_days | INT | Stock transactions that are older than the mentioned days cannot be modified. |
| stock_auth_role | VARCHAR(140) | FK → role; The users with this Role are allowed to create/modify a stock transaction, even though the transaction is frozen. {depends_on=eval:(doc.stock_frozen_upto \|\| doc.stock_frozen_upto_days)} |
| use_naming_series | TINYINT(1) NOT NULL DEFAULT 0 | This will be applied if no naming series is configured in Item master; default 0 |
| naming_series_prefix | VARCHAR(140) | default BATCH- {depends_on=eval:doc.use_naming_series==1} |
| role_allowed_to_create_edit_back_dated_transactions | VARCHAR(140) | FK → role; If mentioned, the system will allow only the users with this Role to create or modify any stock transaction earlier than the latest stock transaction for a specific item and warehouse. If set as blank, it allows all users to create/edit back-dated transactions. |
| disable_serial_no_and_batch_selector | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, users must enter Serial No. / Batch data manually instead of using the selector dialog.; default 0 |
| role_allowed_to_over_deliver_receive | VARCHAR(140) | FK → role; Users with this role are allowed to over deliver/receive against orders above the allowance percentage |
| action_if_quality_inspection_is_rejected | VARCHAR(140) | one of: Stop, Warn; default Stop |
| mr_qty_allowance | DECIMAL(18,6) | The percentage you are allowed to transfer more against the quantity ordered. For example, if you have ordered 100 units, and your Allowance is 10%, then you are allowed transfer 110 units. {non_negative=1} |
| update_existing_price_list_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=auto_insert_price_list_rate_if_missing} |
| enable_stock_reservation | TINYINT(1) NOT NULL DEFAULT 0 | Allows to keep aside a specific quantity of inventory for a particular order.; default 0 |
| allow_partial_reservation | TINYINT(1) NOT NULL DEFAULT 0 | Partial stock can be reserved. For example, If you have a Sales Order of 100 units and the Available Stock is 90 units then a Stock Reservation Entry will be created for 90 units. ; default 1 {depends_on=eval: doc.enable_stock_reservation} |
| pick_serial_and_batch_based_on | VARCHAR(140) | one of: FIFO, LIFO, Expiry; default FIFO {depends_on=eval: doc.enable_serial_and_batch_no_for_item && doc.auto_create_serial_and_batch_bundle_for_outward; mandatory_depends_on=eval: doc.enable_serial_and_batch_no_for_item && doc.auto_create_serial_and_batch_bundle_for_outward} |
| auto_create_serial_and_batch_bundle_for_outward | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=enable_serial_and_batch_no_for_item} |
| auto_reserve_serial_and_batch | TINYINT(1) NOT NULL DEFAULT 0 | Serial and Batch Nos will be auto-reserved based on <b>Pick Serial / Batch Based On</b>; default 1 {depends_on=eval: doc.enable_stock_reservation} |
| allow_to_edit_stock_uom_qty_for_sales | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/erpnext/stock-settings#why-to-edit-stock-qty-qty-as-per-stock-uom} |
| allow_to_edit_stock_uom_qty_for_purchase | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/erpnext/stock-settings#why-to-edit-stock-qty-qty-as-per-stock-uom} |
| allow_to_edit_stock_uom_qty_for_stock_entry | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {documentation_url=https://docs.frappe.io/erpnext/stock-settings#why-to-edit-stock-qty-qty-as-per-stock-uom} |
| auto_reserve_stock_for_sales_order_on_purchase | TINYINT(1) NOT NULL DEFAULT 0 | Stock will be reserved on submission of <b>Purchase Receipt</b> created against Material Request for Sales Order.; default 0 {depends_on=eval: doc.enable_stock_reservation} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | On submission of the stock transaction, system will auto create the Serial and Batch Bundle based on the Serial No / Batch fields.; default 1 |
| do_not_update_serial_batch_on_creation_of_auto_bundle | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, do not update serial / batch values in the stock transactions on creation of auto Serial   / Batch Bundle. ; default 1 {depends_on=enable_serial_and_batch_no_for_item} |
| allow_internal_transfer_at_arms_length_price | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the item rate won't adjust to the valuation rate during internal transfers, but accounting will still use the valuation rate. This will allow the user to specify a different rate for printing or taxation purposes.; default 0 |
| do_not_use_batchwise_valuation | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will use the moving average valuation method to calculate the valuation rate for the batched items and will not consider the individual batch-wise incoming rate.; default 0 |
| over_picking_allowance | DECIMAL(18,6) | The percentage you are allowed to pick more items in the pick list than the ordered quantity. {non_negative=1} |
| allow_existing_serial_no | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| auto_reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | Upon submission of the Sales Order, Work Order, or Production Plan, the system will automatically reserve the stock.; default 0 |
| set_serial_and_batch_bundle_naming_based_on_naming_series | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=enable_serial_and_batch_no_for_item} |
| allow_uom_with_conversion_rate_defined_in_item | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will allow selecting UOMs in sales and purchase transactions only if the conversion rate is set in the item master.; default 0 |
| allow_to_make_quality_inspection_after_purchase_or_delivery | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| update_price_list_based_on | VARCHAR(140) | one of: Rate, Price List Rate; default Rate {depends_on=eval: doc.auto_insert_price_list_rate_if_missing; mandatory_depends_on=eval: doc.auto_insert_price_list_rate_if_missing} |
| validate_material_transfer_warehouses | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the source and target warehouse in the Material Transfer Stock Entry must be different else an error will be thrown. If inventory dimensions are present, same source and target warehouse can be allowed but atleast any one of the inventory dimension fields must be different.; default 0 |
| allow_negative_stock_for_batch | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will allow negative stock entries for the batch. But, this may lead to incorrect valuation rates, so it is recommended to avoid using this option. The system will permit negative stock only when it is caused by backdated entries and will validate and block negative stock in all other cases.; default 0 |
| enable_serial_and_batch_no_for_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| naming_series_details | TEXT | Naming Series options {is_virtual=1; read_only=1} |
| naming_series_preview | TEXT | Naming Series options {is_virtual=1; read_only=1} |
| use_inline_serial_batch_editor | TINYINT(1) NOT NULL DEFAULT 0 | Show an inline editable table for serial numbers / batches on the item row instead of the dialog; default 1 {depends_on=eval:!doc.use_serial_batch_fields} |
| auto_map_raw_materials_to_finished_goods | TINYINT(1) NOT NULL DEFAULT 0 | On submit of a Manufacture / Repack entry, map the raw material serial / batch nos that were not mapped in draft to the finished goods, in order; default 0 {depends_on=enable_serial_and_batch_no_for_item; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (31) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_7 | Section Break | Serial Item settings |
| auto_material_request | Section Break | Auto Material Request |
| column_break_26 | Column Break |  |
| control_historical_stock_transactions_section | Section Break | Control Historical Stock Transactions |
| item_defaults_section | Section Break | Item Defaults |
| section_break_9 | Section Break | Quantity Tolerance |
| quality_inspection_settings_section | Section Break |  |
| defaults_tab | Tab Break | Defaults |
| stock_validations_tab | Tab Break | Stock Validations |
| stock_planning_tab | Tab Break | Stock Planning |
| stock_closing_tab | Tab Break | Stock Closing |
| serial_and_batch_item_settings_tab | Tab Break | Serial & Batch Item |
| price_list_defaults_section | Section Break | Price List Defaults |
| column_break_121 | Column Break |  |
| stock_reservation_tab | Tab Break | Stock Reservation |
| column_break_rx3e | Column Break |  |
| serial_and_batch_reservation_section | Section Break | Serial and Batch Reservation |
| conversion_factor_section | Section Break | UOM Defaults |
| section_break_gnhq | Section Break | Batch Item settings |
| quality_tab | Tab Break | Quality |
| internal_transfer_rules_section | Section Break | Internal Transfer Rules |
| display_data_formatting_section | Section Break | Display & Data Formatting |
| document_naming_tab | Tab Break | Document Naming |
| transaction_naming_html | HTML |  |
| configure | Button | Configure Series |
| negative_stock_section | Section Break | Negative Stock |
| auto_bundle_section | Section Break | Serial and Batch Bundle |
| configure_series | Button | Configure Series |
| column_break_pjkx | Column Break |  |
| section_break_kcvr | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_settings_name (name)
- INDEX ix_stock_settings_item_group (name, item_group)
- INDEX ix_stock_settings_stock_uom (name, stock_uom)
- INDEX ix_stock_settings_stock_auth_role (name, stock_auth_role)
- INDEX ix_stock_settings_role_allowed_to_create_edit_back_dated_transactions (name, role_allowed_to_create_edit_back_dated_transactions)
- INDEX ix_stock_settings_role_allowed_to_over_deliver_receive (name, role_allowed_to_over_deliver_receive)

---

3.43 uom_category

Description: UOM Category — A grouping of units, like weight or length.. Served by the `stock` microservice. Naming: field:category_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\uom_category\uom_category.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:category_name · `description`=A grouping of units, like weight or length. · `editable_grid`=1 · `icon`=ruler · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `translated_doctype`=1

Permissions (5 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| category_name | VARCHAR(140) NOT NULL | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_uom_category_name (name)
- UNIQUE INDEX uq_uom_category_category_name (category_name)

---

3.44 warehouse

Description: Warehouse — A place where you keep stock.. Served by the `stock` microservice. Nested-set tree (lft/rgt). Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\warehouse\warehouse.py` (+ test file)
- class members (22): autoname [ported], onload [pending], validate [ported], validate_default_in_transit_warehouse [method (not ported)], validate_disable_with_stock [method (not ported)], validate_parent_warehouse [method (not ported)], validate_company_change [method (not ported)], validate_customer_change [method (not ported)], validate_group_conversion [method (not ported)], validate_warehouse_account [method (not ported)], validate_inventory_account [method (not ported)], on_update [pending], update_nsm_model [method (not ported)], on_trash [pending], get_bin_with_quantity [method (not ported)], warn_about_multiple_warehouse_account [method (not ported)], check_if_sle_exists [method (not ported)], check_if_child_exists [method (not ported)], convert_to_group_or_ledger [method (not ported)], convert_to_ledger [method (not ported)], convert_to_group [method (not ported)], unlink_from_items [method (not ported)]
- whitelisted server methods (3): get_children, add_node, convert_to_group_or_ledger
- module functions (4): get_child_warehouses, get_warehouses_based_on_account, apply_warehouse_filter, get_warehouses_for_reorder

Doc meta: `actions`=[] · `allow_import`=1 · `default_view`=Tree · `description`=A place where you keep stock. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/warehouse · `grid_page_length`=50 · `icon`=warehouse · `is_tree`=1 · `links`=[] · `nsm_parent_field`=parent_warehouse · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (14 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Stock Manager |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Sales User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Purchase User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Accounts User |  |  | 1 |  |  | 1 | 1 | 1 |  |  |  |
| Manufacturing User |  |  |  |  |  |  | 1 |  |  |  |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  | 1 |
| HR Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| warehouse_name | VARCHAR(140) NOT NULL | Warehouse Name {oldfieldname=warehouse_name; oldfieldtype=Data} |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1; in_import_template=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; read_only_depends_on=eval: !doc.__islocal; remember_last_selected_value=1; search_index=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| account | VARCHAR(140) | FK → account; If blank, parent Warehouse Account or company default will be considered in transactions |
| email_id | VARCHAR(140) | Email Address {oldfieldname=email_id; oldfieldtype=Data} |
| phone_no | VARCHAR(140) | Phone No {oldfieldname=phone_no; oldfieldtype=Int} |
| mobile_no | VARCHAR(140) | Mobile No {oldfieldname=mobile_no; oldfieldtype=Int} |
| address_line_1 | VARCHAR(140) | Address Line 1 {oldfieldname=address_line_1; oldfieldtype=Data} |
| address_line_2 | VARCHAR(140) | Address Line 2 {oldfieldname=address_line_2; oldfieldtype=Data} |
| city | VARCHAR(140) | City {oldfieldname=city; oldfieldtype=Data} |
| state | VARCHAR(140) | State/Province {oldfieldname=state; oldfieldtype=Select} |
| pin | VARCHAR(140) | PIN {oldfieldname=pin; oldfieldtype=Int} |
| parent_warehouse | VARCHAR(140) | FK → warehouse {bold=1; ignore_user_permissions=1; in_import_template=1; search_index=1} |
| lft | INT | lft {read_only=1} |
| rgt | INT | rgt {read_only=1} |
| old_parent | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1; read_only=1} |
| warehouse_type | VARCHAR(140) | FK → warehouse_type {depends_on=eval:(!doc.is_group);; in_import_template=1} |
| default_in_transit_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval: doc.warehouse_type !== 'Transit';; ignore_user_permissions=1} |
| is_rejected_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | If yes, then this warehouse will be used to store rejected materials; default 0 |
| customer | VARCHAR(140) | FK → customer; Only to be used for Subcontracting Inward. {allow_in_quick_entry=1; depends_on=eval:!doc.disabled} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| warehouse_detail | Section Break | Warehouse Detail |
| column_break_4 | Column Break |  |
| address_and_contact | Section Break | Address and Contact |
| address_html | HTML | Address HTML |
| column_break_10 | Column Break |  |
| contact_html | HTML | Contact HTML |
| warehouse_contact_info | Section Break | Warehouse Contact Info |
| column_break0 | Column Break |  |
| tree_details | Section Break | Tree Details |
| column_break_3 | Section Break |  |
| transit_section | Section Break | Transit |
| column_break_qajx | Column Break |  |
| section_break_ujhu | Section Break |  |
| column_break_qhdh | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_warehouse_name (name)
- INDEX ix_warehouse_company (name, company)
- INDEX ix_warehouse_company_search (company)
- INDEX ix_warehouse_account (name, account)
- INDEX ix_warehouse_parent_warehouse (name, parent_warehouse)
- INDEX ix_warehouse_parent_warehouse_search (parent_warehouse)
- INDEX ix_warehouse_old_parent (name, old_parent)
- INDEX ix_warehouse_warehouse_type (name, warehouse_type)
- INDEX ix_warehouse_default_in_transit_warehouse (name, default_in_transit_warehouse)
- INDEX ix_warehouse_customer (name, customer)

---

3.45 warehouse_type

Description: Warehouse Type — A grouping of warehouses, like transit or store.. Served by the `stock` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\warehouse_type\warehouse_type.py` (+ test file)
- class members (1): on_trash [pending]

Doc meta: `actions`=[] · `autoname`=Prompt · `description`=A grouping of warehouses, like transit or store. · `icon`=tag · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (8 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Item Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing User |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_warehouse_type_name (name)

---

## Child Tables

3.46 company_restriction

Description: Company Restriction — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\company_restriction\company_restriction.py` (+ test file)
- module functions (21): get_allowed_companies, get_allowed_companies_condition, get_allowed_warehouses_condition, get_permission_query_conditions, get_allowed_masters_condition, remove_restricted_masters, get_restriction_criterion, has_permission, get_inherited_permission_query_conditions, get_restricted_master_doctypes, get_linked_master_criterion, has_inherited_permission, get_inherited_master_links, get_master_links, validate_allowed_companies, validate_transaction_company, validate_masters_for_company, get_master_references, collect_master_references, get_blocked_masters, company_query

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {allow_on_submit=1; ignore_user_permissions=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_company_restriction_name (name)
- INDEX ix_company_restriction_company (name, company)

---

3.47 delivery_note_item

Description: Delivery Note Item — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\delivery_note_item\delivery_note_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) | Barcode {print_hide=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {oldfieldname=item_code; oldfieldtype=Link; print_width=150px; search_index=1; width=150px} |
| is_product_bundle | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle {depends_on=eval:doc.is_product_bundle; read_only_depends_on=eval:doc.so_detail} |
| item_name | VARCHAR(140) NOT NULL | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1; print_width=150px; width=150px} |
| customer_item_code | VARCHAR(140) | Customer's Item Code {print_hide=1; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {oldfieldname=qty; oldfieldtype=Currency; print_width=100px; width=100px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=stock_uom; oldfieldtype=Data; print_hide=1; print_width=50px; read_only=1; width=50px} |
| uom | VARCHAR(140) NOT NULL | FK → uom |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; precision=9; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty in Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {oldfieldname=ref_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {oldfieldname=base_ref_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| discount_percentage | DECIMAL(18,6) | Discount (%) on Price List Rate with Margin {depends_on=price_list_rate; oldfieldname=adj_rate; oldfieldtype=Float; print_hide=1; print_width=100px; width=100px} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) | Rate {in_import_template=1; oldfieldname=export_rate; oldfieldtype=Currency; print_width=150px; width=150px} |
| amount | DECIMAL(18,6) | Amount {oldfieldname=export_amount; oldfieldtype=Currency; print_width=100px; read_only=1; width=100px} |
| base_rate | DECIMAL(18,6) | Rate (Company Currency) {oldfieldname=basic_rate; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit |
| total_weight | DECIMAL(18,6) | Total Weight {read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom |
| warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=warehouse; oldfieldtype=Link; print_hide=1; print_width=100px; width=100px} |
| target_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:parent.is_internal_customer \|\| doc.target_warehouse; ignore_user_permissions=1; no_copy=1; print_hide=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1} |
| actual_qty | DECIMAL(18,6) | Qty (Warehouse) {allow_on_submit=1; no_copy=1; oldfieldname=actual_qty; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| actual_batch_qty | DECIMAL(18,6) | Available Batch Qty at From Warehouse {allow_on_submit=1; depends_on=batch_no; no_copy=1; print_hide=1; print_width=150px; read_only=1; width=150px} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; print_width=150px; read_only=1; width=150px} |
| item_tax_rate | TEXT | Item Tax Rate {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1} |
| expense_account | VARCHAR(140) | FK → account {no_copy=1; print_hide=1; width=120px} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {no_copy=1; print_hide=1; width=120px} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| against_sales_order | VARCHAR(140) | FK → sales_order {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| against_sales_invoice | VARCHAR(140) | FK → sales_invoice {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| so_detail | VARCHAR(140) | Against Sales Order Item {no_copy=1; oldfieldname=prevdoc_detail_docname; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| si_detail | VARCHAR(140) | Against Sales Invoice Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| installed_qty | DECIMAL(18,6) | Installed Qty {no_copy=1; oldfieldname=installed_qty; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| billed_amt | DECIMAL(18,6) | Billed Amt {no_copy=1; print_hide=1; read_only=1} |
| closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1} |
| project | VARCHAR(140) | FK → project |
| dn_detail | VARCHAR(140) | Against Delivery Note Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty in Stock UOM {depends_on=returned_qty; no_copy=1; read_only=1} |
| incoming_rate | DECIMAL(18,6) | Incoming Rate {no_copy=1; non_negative=1; print_hide=1; read_only_depends_on=eval:!parent.is_return \|\| parent.return_against} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; read_only=1} |
| grant_commission | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.grant_commission; read_only=1} |
| pick_list_item | VARCHAR(140) | Pick List Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {print_hide=1; read_only=1; search_index=1} |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {print_hide=1; read_only=1} |
| has_item_scanned | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=barcode; read_only=1} |
| material_request | VARCHAR(140) | FK → material_request |
| material_request_item | VARCHAR(140) | Material Request Item |
| received_qty | DECIMAL(18,6) | Received Qty {depends_on=eval: parent.is_internal_customer; no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| packed_qty | DECIMAL(18,6) | default 0 {depends_on=eval: doc.packed_qty; no_copy=1; non_negative=1; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; search_index=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| company_total_stock | DECIMAL(18,6) | Qty (Company) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| against_pick_list | VARCHAR(140) | FK → pick_list {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (36) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| section_break_6 | Section Break | Description |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| section_break_17 | Section Break |  |
| discount_and_margin | Section Break | Discount and Margin |
| column_break_19 | Column Break |  |
| section_break_1 | Section Break |  |
| col_break3 | Column Break |  |
| section_break_25 | Section Break |  |
| column_break_28 | Column Break |  |
| item_weight_details | Section Break | Item Weight Details |
| column_break_21 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse and Reference |
| section_break_40 | Section Break | Serial and Batch No |
| col_break4 | Column Break |  |
| accounting_details_section | Section Break | Accounting Details |
| section_break_72 | Section Break |  |
| image_section | Section Break | Image |
| column_break_71 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| stock_qty_sec_break | Section Break |  |
| stock_qty_col_break | Column Break |  |
| internal_transfer_section | Section Break | Internal Transfer |
| column_break_82 | Column Break |  |
| column_break_atna | Column Break |  |
| pick_serial_and_batch | Button | Pick Serial / Batch No |
| available_qty_section | Section Break | Available Qty |
| column_break_eaoe | Column Break |  |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_qyjv | Section Break |  |
| column_break_rxvc | Column Break |  |
| section_break_kejd | Section Break |  |
| column_break_fguf | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_delivery_note_item_name (name)
- INDEX ix_delivery_note_item_item_code (name, item_code)
- INDEX ix_delivery_note_item_item_code_search (item_code)
- INDEX ix_delivery_note_item_product_bundle (name, product_bundle)
- INDEX ix_delivery_note_item_stock_uom (name, stock_uom)
- INDEX ix_delivery_note_item_uom (name, uom)
- INDEX ix_delivery_note_item_weight_uom (name, weight_uom)
- INDEX ix_delivery_note_item_warehouse (name, warehouse)
- INDEX ix_delivery_note_item_target_warehouse (name, target_warehouse)
- INDEX ix_delivery_note_item_quality_inspection (name, quality_inspection)
- INDEX ix_delivery_note_item_item_group (name, item_group)
- INDEX ix_delivery_note_item_brand (name, brand)
- INDEX ix_delivery_note_item_expense_account (name, expense_account)
- INDEX ix_delivery_note_item_item_tax_template (name, item_tax_template)
- INDEX ix_delivery_note_item_cost_center (name, cost_center)
- INDEX ix_delivery_note_item_against_sales_order (name, against_sales_order)
- INDEX ix_delivery_note_item_against_sales_order_search (against_sales_order)
- INDEX ix_delivery_note_item_against_sales_invoice (name, against_sales_invoice)
- INDEX ix_delivery_note_item_against_sales_invoice_search (against_sales_invoice)
- INDEX ix_delivery_note_item_so_detail_search (so_detail)
- INDEX ix_delivery_note_item_si_detail_search (si_detail)
- INDEX ix_delivery_note_item_project (name, project)
- INDEX ix_delivery_note_item_dn_detail_search (dn_detail)
- INDEX ix_delivery_note_item_pick_list_item_search (pick_list_item)
- INDEX ix_delivery_note_item_purchase_order (name, purchase_order)
- INDEX ix_delivery_note_item_purchase_order_search (purchase_order)
- INDEX ix_delivery_note_item_material_request (name, material_request)
- INDEX ix_delivery_note_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_delivery_note_item_serial_and_batch_bundle_search (serial_and_batch_bundle)
- INDEX ix_delivery_note_item_batch_no (name, batch_no)
- INDEX ix_delivery_note_item_batch_no_search (batch_no)
- INDEX ix_delivery_note_item_against_pick_list (name, against_pick_list)
- INDEX ix_delivery_note_item_against_pick_list_search (against_pick_list)

---

3.48 delivery_stop

Description: Delivery Stop — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\delivery_stop\delivery_stop.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer | VARCHAR(140) | FK → customer {columns=2} |
| address | VARCHAR(140) NOT NULL | FK → address {print_hide=1} |
| locked | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| customer_address | TEXT | Customer Address {read_only=1} |
| visited | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; depends_on=eval:doc.docstatus==1; no_copy=1; print_hide=1} |
| delivery_note | VARCHAR(140) | FK → delivery_note {no_copy=1; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {read_only=1} |
| contact | VARCHAR(140) | FK → contact {print_hide=1} |
| email_sent_to | VARCHAR(140) | Email sent to {read_only=1} |
| customer_contact | TEXT | Customer Contact {read_only=1} |
| distance | DECIMAL(18,6) | Distance {precision=2; read_only=1} |
| estimated_arrival | DATETIME(6) | Estimated Arrival |
| lat | DECIMAL(18,6) | Latitude |
| uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.distance; read_only=1} |
| lng | DECIMAL(18,6) | Longitude |
| details | TEXT | Details |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| order_information_section | Section Break | Order Information |
| cb_order | Column Break |  |
| section_break_7 | Section Break | Contact Information |
| column_break_7 | Column Break |  |
| section_break_9 | Section Break | Dispatch Information |
| column_break_19 | Column Break |  |
| more_information_section | Section Break | More Information |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_delivery_stop_name (name)
- INDEX ix_delivery_stop_customer (name, customer)
- INDEX ix_delivery_stop_address (name, address)
- INDEX ix_delivery_stop_delivery_note (name, delivery_note)
- INDEX ix_delivery_stop_contact (name, contact)
- INDEX ix_delivery_stop_uom (name, uom)

---

3.49 item_attribute_value

Description: Item Attribute Value — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_attribute_value\item_attribute_value.py`

Doc meta: `actions`=[] · `document_type`=Setup · `editable_grid`=1 · `icon`=fa fa-edit · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| attribute_value | VARCHAR(140) NOT NULL | Attribute Value |
| abbr | VARCHAR(140) NOT NULL | This will be appended to the Item Code of the variant. For example, if your abbreviation is "SM", and the item code is "T-SHIRT", the item code of the variant will be "T-SHIRT-SM" {search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_attribute_value_name (name)
- INDEX ix_item_attribute_value_abbr_search (abbr)

---

3.50 item_barcode

Description: Item Barcode — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_barcode\item_barcode.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `autoname`=hash · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) NOT NULL | unique {in_global_search=1; no_copy=1} |
| barcode_type | VARCHAR(140) | one of: , EAN, UPC-A, CODE-39, EAN-13, EAN-8, GS1, GTIN, GTIN-14, ISBN, ISBN-10, ISBN-13, ISSN, JAN, PZN, UPC |
| uom | VARCHAR(140) | FK → uom |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_barcode_name (name)
- UNIQUE INDEX uq_item_barcode_barcode (barcode)
- INDEX ix_item_barcode_uom (name, uom)

---

3.51 item_customer_detail

Description: Item Customer Detail — For the convenience of customers, these codes can be used in print formats like Invoices and Delivery Notes. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_customer_detail\item_customer_detail.py`

Doc meta: `actions`=[] · `autoname`=hash · `description`=For the convenience of customers, these codes can be used in print formats like Invoices and Delivery Notes · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| customer_name | VARCHAR(140) | FK → customer {bold=1; in_filter=1; oldfieldname=price_list_name; oldfieldtype=Select; print_width=180px; search_index=1; width=180px} |
| customer_group | VARCHAR(140) | FK → customer_group {bold=1; in_filter=1} |
| ref_code | VARCHAR(140) NOT NULL | Enter the Item Code that this customer uses at their end. This will be shown in Sales Orders for the customer's reference. {in_filter=1; in_global_search=1; oldfieldname=ref_rate; oldfieldtype=Currency; print_width=120px; search_index=1; width=120px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_customer_detail_name (name)
- INDEX ix_item_customer_detail_customer_name (name, customer_name)
- INDEX ix_item_customer_detail_customer_name_search (customer_name)
- INDEX ix_item_customer_detail_customer_group (name, customer_group)
- INDEX ix_item_customer_detail_ref_code_search (ref_code)

---

3.52 item_default

Description: Item Default — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_default\item_default.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {ignore_user_permissions=1} |
| default_warehouse | VARCHAR(140) | FK → warehouse {ignore_user_permissions=1; search_index=1} |
| default_price_list | VARCHAR(140) | FK → price_list; Default price list for buying or selling this item {show_description_on_click=1} |
| default_discount_account | VARCHAR(140) | FK → account {ignore_user_permissions=1} |
| default_inventory_account | VARCHAR(140) | FK → account; Stock account where inventory value for this item will be tracked {ignore_user_permissions=1; show_description_on_click=1} |
| inventory_account_currency | VARCHAR(140) | FK → currency {fetch_from=default_inventory_account.account_currency; read_only=1} |
| buying_cost_center | VARCHAR(140) | FK → cost_center; Cost center used for tracking purchase expenses for this item {ignore_user_permissions=1; show_description_on_click=1} |
| default_supplier | VARCHAR(140) | FK → supplier; This supplier will be auto-selected in new purchase transactions {show_description_on_click=1} |
| expense_account | VARCHAR(140) | FK → account; Account where the cost of this item will be debited on purchase {ignore_user_permissions=1; show_description_on_click=1} |
| default_provisional_account | VARCHAR(140) | FK → account; Provisional liability account used for service items before invoice is received {ignore_user_permissions=1; show_description_on_click=1} |
| purchase_expense_account | VARCHAR(140) | FK → account; Account to record additional purchase expenses like freight or customs {ignore_user_permissions=1; show_description_on_click=1} |
| purchase_expense_contra_account | VARCHAR(140) | FK → account; Used to balance the books when recording extra purchase costs {ignore_user_permissions=1; show_description_on_click=1} |
| expenses_added_to_stock_account | VARCHAR(140) | FK → account; Account to track value added to stock via Stock Entry, Stock Reconciliation or Landed Cost Voucher {ignore_user_permissions=1; show_description_on_click=1} |
| expenses_added_to_stock_contra_account | VARCHAR(140) | FK → account; Used to balance the books when recording expenses added to stock {ignore_user_permissions=1; show_description_on_click=1} |
| purchase_price_variance_account | VARCHAR(140) | FK → account; For Standard Cost items: the purchase price vs standard rate difference is booked here. Falls back to the Company's Default Purchase Price Variance Account. {ignore_user_permissions=1; show_description_on_click=1} |
| manufacturing_variance_account | VARCHAR(140) | FK → account; For Standard Cost items: the Manufacture/Repack consumed cost vs standard rate difference is booked here. Falls back to the Company's Default Manufacturing Variance Account. {ignore_user_permissions=1; show_description_on_click=1} |
| selling_cost_center | VARCHAR(140) | FK → cost_center; Cost center used for tracking sales revenue for this item {ignore_user_permissions=1; show_description_on_click=1} |
| income_account | VARCHAR(140) | FK → account; Account where revenue from selling this item will be credited {ignore_user_permissions=1; show_description_on_click=1} |
| default_cogs_account | VARCHAR(140) | FK → account; Account where cost of goods sold will be posted when this item is sold {ignore_user_permissions=1; show_description_on_click=1} |
| deferred_expense_account | VARCHAR(140) | FK → account {depends_on=eval: parent.enable_deferred_expense; ignore_user_permissions=1; show_description_on_click=1} |
| deferred_revenue_account | VARCHAR(140) | FK → account {depends_on=eval: parent.enable_deferred_revenue; ignore_user_permissions=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (33) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| company_section | Section Break |  |
| column_break_general | Column Break | Inherited Default |
| vf_default_warehouse | Read Only | Warehouse |
| vf_default_price_list | Read Only | Price List |
| vf_default_discount_account | Read Only | Discount Account |
| vf_default_inventory_account | Read Only | Inventory Account |
| purchase_defaults | Section Break | Purchase Defaults |
| column_break_purchase | Column Break |  |
| vf_buying_cost_center | Read Only | Buying Cost Center |
| vf_default_supplier | Read Only | Supplier |
| vf_expense_account | Read Only | Expense Account |
| vf_default_provisional_account | Read Only | Provisional Account (Service) |
| vf_purchase_expense_account | Read Only | Purchase Expense Account |
| vf_purchase_expense_contra_account | Read Only | Purchase Expense Contra Account |
| vf_expenses_added_to_stock_account | Read Only | Expenses Added To Stock Account |
| vf_expenses_added_to_stock_contra_account | Read Only | Expenses Added To Stock Contra Account |
| selling_defaults | Section Break | Sales Defaults |
| column_break_sales | Column Break |  |
| vf_selling_cost_center | Read Only | Selling Cost Center |
| vf_income_account | Read Only | Income Account |
| cost_of_good_sold_section | Section Break | Cost of Goods Sold |
| column_break_cogs | Column Break |  |
| vf_default_cogs_account | Read Only | COGS Account |
| deferred_accounting_defaults_section | Section Break | Deferred Accounting Defaults |
| column_break_deferred | Column Break |  |
| vf_deferred_expense_account | Read Only | Deferred Expense Account |
| vf_deferred_revenue_account | Read Only | Deferred Revenue Account |
| column_break_njfg | Column Break | Item Override |
| column_break_ghzl | Column Break |  |
| column_break_ilsl | Column Break |  |
| column_break_vnkl | Column Break |  |
| column_break_okiu | Column Break |  |
| from_section | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_default_name (name)
- INDEX ix_item_default_company (name, company)
- INDEX ix_item_default_default_warehouse (name, default_warehouse)
- INDEX ix_item_default_default_warehouse_search (default_warehouse)
- INDEX ix_item_default_default_price_list (name, default_price_list)
- INDEX ix_item_default_default_discount_account (name, default_discount_account)
- INDEX ix_item_default_default_inventory_account (name, default_inventory_account)
- INDEX ix_item_default_inventory_account_currency (name, inventory_account_currency)
- INDEX ix_item_default_buying_cost_center (name, buying_cost_center)
- INDEX ix_item_default_default_supplier (name, default_supplier)
- INDEX ix_item_default_expense_account (name, expense_account)
- INDEX ix_item_default_default_provisional_account (name, default_provisional_account)
- INDEX ix_item_default_purchase_expense_account (name, purchase_expense_account)
- INDEX ix_item_default_purchase_expense_contra_account (name, purchase_expense_contra_account)
- INDEX ix_item_default_expenses_added_to_stock_account (name, expenses_added_to_stock_account)
- INDEX ix_item_default_expenses_added_to_stock_contra_account (name, expenses_added_to_stock_contra_account)
- INDEX ix_item_default_purchase_price_variance_account (name, purchase_price_variance_account)
- INDEX ix_item_default_manufacturing_variance_account (name, manufacturing_variance_account)
- INDEX ix_item_default_selling_cost_center (name, selling_cost_center)
- INDEX ix_item_default_income_account (name, income_account)
- INDEX ix_item_default_default_cogs_account (name, default_cogs_account)
- INDEX ix_item_default_deferred_expense_account (name, deferred_expense_account)
- INDEX ix_item_default_deferred_revenue_account (name, deferred_revenue_account)

---

3.53 item_lead_time_supplier

Description: Item Lead Time Supplier — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_lead_time_supplier\item_lead_time_supplier.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {columns=4} |
| purchase_time | INT | Purchase Time (Days) {columns=2} |
| buffer_time | INT | Buffer Time (Days) {columns=2} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_lead_time_supplier_name (name)
- INDEX ix_item_lead_time_supplier_supplier (name, supplier)

---

3.54 item_quality_inspection_parameter

Description: Item Quality Inspection Parameter — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_quality_inspection_parameter\item_quality_inspection_parameter.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| specification | VARCHAR(140) NOT NULL | FK → quality_inspection_parameter {oldfieldname=specification; oldfieldtype=Data; print_width=200px; width=100px} |
| value | VARCHAR(140) | Acceptance Criteria Value {depends_on=eval:(!doc.formula_based_criteria && !doc.numeric); oldfieldname=value; oldfieldtype=Data} |
| acceptance_formula | TEXT | Simple Python formula applied on Reading fields.<br> Numeric eg. 1: <b>reading_1 &gt; 0.2 and reading_1 &lt; 0.5</b><br> Numeric eg. 2: <b>mean &gt; 3.5</b> (mean of populated fields)<br> Value based eg.:  <b>reading_value in ("A", "B", "C")</b> {depends_on=formula_based_criteria} |
| formula_based_criteria | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| min_value | DECIMAL(18,6) | Minimum Value {depends_on=eval:(!doc.formula_based_criteria && doc.numeric)} |
| max_value | DECIMAL(18,6) | Maximum Value {depends_on=eval:(!doc.formula_based_criteria && doc.numeric)} |
| numeric | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {width=80px} |
| parameter_group | VARCHAR(140) | FK → quality_inspection_parameter_group {fetch_from=specification.parameter_group; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_quality_inspection_parameter_name (name)
- INDEX ix_item_quality_inspection_parameter_specification (name, specification)
- INDEX ix_item_quality_inspection_parameter_parameter_group (name, parameter_group)

---

3.55 item_reorder

Description: Item Reorder — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_reorder\item_reorder.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `in_create`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| warehouse_group | VARCHAR(140) | FK → warehouse {columns=3; ignore_user_permissions=1} |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {columns=2; ignore_user_permissions=1} |
| warehouse_reorder_level | DECIMAL(18,6) | Re-order Level {columns=2; non_negative=1} |
| warehouse_reorder_qty | DECIMAL(18,6) | Re-order Qty {columns=2; non_negative=1} |
| material_request_type | VARCHAR(140) NOT NULL | one of: Purchase, Transfer, Material Issue, Manufacture {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_reorder_name (name)
- INDEX ix_item_reorder_warehouse_group (name, warehouse_group)
- INDEX ix_item_reorder_warehouse (name, warehouse)

---

3.56 item_supplier

Description: Item Supplier — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_supplier\item_supplier.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier | VARCHAR(140) NOT NULL | FK → supplier |
| supplier_part_no | VARCHAR(140) | Supplier Part Number {in_global_search=1; print_width=200px; width=200px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_vcuv | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_supplier_name (name)
- INDEX ix_item_supplier_supplier (name, supplier)

---

3.57 item_tax

Description: Item Tax — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_tax\item_tax.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_tax_template | VARCHAR(140) NOT NULL | FK → item_tax_template {oldfieldname=tax_type; oldfieldtype=Link} |
| tax_category | VARCHAR(140) | FK → tax_category {oldfieldname=tax_rate; oldfieldtype=Currency} |
| valid_from | DATE | Valid From |
| maximum_net_rate | DECIMAL(18,6) | Maximum Net Rate |
| minimum_net_rate | DECIMAL(18,6) | Minimum Net Rate |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_tax_name (name)
- INDEX ix_item_tax_item_tax_template (name, item_tax_template)
- INDEX ix_item_tax_tax_category (name, tax_category)

---

3.58 item_variant

Description: Item Variant — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_variant\item_variant.py`

Doc meta: `actions`=[] · `document_type`=Other · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_attribute | VARCHAR(140) NOT NULL | FK → item_attribute |
| item_attribute_value | VARCHAR(140) NOT NULL | Item Attribute Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_variant_name (name)
- INDEX ix_item_variant_item_attribute (name, item_attribute)

---

3.59 item_variant_attribute

Description: Item Variant Attribute — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_variant_attribute\item_variant_attribute.py`

Doc meta: `actions`=[] · `document_type`=Other · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| variant_of | VARCHAR(140) | FK → item {search_index=1} |
| attribute | VARCHAR(140) NOT NULL | FK → item_attribute {search_index=1} |
| attribute_value | VARCHAR(140) | Attribute Value |
| numeric_values | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=has_variants} |
| from_range | DECIMAL(18,6) | From Range |
| increment | DECIMAL(18,6) | Increment |
| to_range | DECIMAL(18,6) | To Range |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=attribute.disabled} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_8 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_variant_attribute_name (name)
- INDEX ix_item_variant_attribute_variant_of (name, variant_of)
- INDEX ix_item_variant_attribute_variant_of_search (variant_of)
- INDEX ix_item_variant_attribute_attribute (name, attribute)
- INDEX ix_item_variant_attribute_attribute_search (attribute)

---

3.60 item_website_specification

Description: Item Website Specification — Table for Item that will be shown in Web Site. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\item_website_specification\item_website_specification.py`

Doc meta: `actions`=[] · `description`=Table for Item that will be shown in Web Site · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) | Label {print_width=150px; width=150px} |
| description | TEXT | Description {print_width=300px; width=300px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_item_website_specification_name (name)

---

3.61 landed_cost_item

Description: Landed Cost Item — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\landed_cost_item\landed_cost_item.py`

Doc meta: `actions`=[] · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {read_only=1; width=100px} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Data; print_width=300px; read_only=1; width=120px} |
| receipt_document_type | VARCHAR(140) | one of: Purchase Invoice, Purchase Receipt, Stock Entry, Subcontracting Receipt {no_copy=1; print_hide=1; read_only=1} |
| receipt_document | VARCHAR(140) | FK via receipt_document_type {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| qty | DECIMAL(18,6) | Qty {read_only=1} |
| rate | DECIMAL(18,6) | Rate {read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {oldfieldname=amount; oldfieldtype=Currency; read_only=1} |
| applicable_charges | DECIMAL(18,6) | Applicable Charges {read_only_depends_on=eval:parent.distribute_charges_based_on != 'Distribute Manually'} |
| purchase_receipt_item | VARCHAR(140) | Purchase Receipt Item {no_copy=1; print_hide=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.is_fixed_asset; read_only=1} |
| stock_entry_item | VARCHAR(140) | Stock Entry Item {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break2 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_landed_cost_item_name (name)
- INDEX ix_landed_cost_item_item_code (name, item_code)
- INDEX ix_landed_cost_item_receipt_document_search (receipt_document)
- INDEX ix_landed_cost_item_cost_center (name, cost_center)

---

3.62 landed_cost_purchase_receipt

Description: Landed Cost Purchase Receipt — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\landed_cost_purchase_receipt\landed_cost_purchase_receipt.py`

Doc meta: `actions`=[] · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| receipt_document_type | VARCHAR(140) NOT NULL | one of: , Purchase Invoice, Purchase Receipt, Stock Entry, Subcontracting Receipt |
| receipt_document | VARCHAR(140) NOT NULL | FK via receipt_document_type {oldfieldname=purchase_receipt_no; oldfieldtype=Link; print_width=220px; width=220px} |
| supplier | VARCHAR(140) | FK → supplier {read_only=1} |
| posting_date | DATE | Posting Date {read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {read_only=1} |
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
- UNIQUE INDEX uk_landed_cost_purchase_receipt_name (name)
- INDEX ix_landed_cost_purchase_receipt_supplier (name, supplier)

---

3.63 landed_cost_taxes_and_charges

Description: Landed Cost Taxes and Charges — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\landed_cost_taxes_and_charges\landed_cost_taxes_and_charges.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT NOT NULL | Description |
| amount | DECIMAL(18,6) NOT NULL | Amount {read_only_depends_on=eval:doc.subcontracting_order_cost} |
| expense_account | VARCHAR(140) | FK → account {depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company)); mandatory_depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company))} |
| account_currency | VARCHAR(140) | FK → currency {read_only=1} |
| exchange_rate | DECIMAL(18,6) | Exchange Rate {precision=9} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {read_only=1} |
| has_corrective_cost | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| has_operating_cost | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| has_carried_cost | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| operation_id | VARCHAR(140) | Operation ID {no_copy=1; read_only=1} |
| qty | DECIMAL(18,6) | Qty {no_copy=1; non_negative=1; read_only=1} |
| operating_component | VARCHAR(140) | Operating Component {no_copy=1; read_only=1} |
| item_row | VARCHAR(140) | The finished good row that takes all of this cost {no_copy=1; read_only=1} |
| work_order | VARCHAR(140) | FK → work_order {read_only=1; search_index=1} |
| subcontracting_order_cost | VARCHAR(140) | The Subcontracting Order additional cost row this cost is a share of {read_only=1; search_index=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break3 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_landed_cost_taxes_and_charges_name (name)
- INDEX ix_landed_cost_taxes_and_charges_expense_account (name, expense_account)
- INDEX ix_landed_cost_taxes_and_charges_account_currency (name, account_currency)
- INDEX ix_landed_cost_taxes_and_charges_work_order (name, work_order)
- INDEX ix_landed_cost_taxes_and_charges_work_order_search (work_order)
- INDEX ix_landed_cost_taxes_and_charges_subcontracting_order_cost_search (subcontracting_order_cost)
- INDEX ix_landed_cost_taxes_and_charges_cost_center (name, cost_center)
- INDEX ix_landed_cost_taxes_and_charges_project (name, project)

---

3.64 landed_cost_vendor_invoice

Description: Landed Cost Vendor Invoice — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\landed_cost_vendor_invoice\landed_cost_vendor_invoice.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| vendor_invoice | VARCHAR(140) | FK → purchase_invoice {search_index=1} |
| amount | DECIMAL(18,6) | Amount (Company Currency) {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_landed_cost_vendor_invoice_name (name)
- INDEX ix_landed_cost_vendor_invoice_vendor_invoice (name, vendor_invoice)
- INDEX ix_landed_cost_vendor_invoice_vendor_invoice_search (vendor_invoice)

---

3.65 material_request_item

Description: Material Request Item — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\material_request_item\material_request_item.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Setup · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=3; oldfieldname=item_code; oldfieldtype=Link; print_width=100px; search_index=1; width=100px} |
| item_name | VARCHAR(140) | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1; print_width=100px; search_index=1; width=100px} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=250px; width=250px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image; print_hide=1; read_only=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {columns=1; oldfieldname=qty; oldfieldtype=Currency; print_width=80px; width=80px} |
| uom | VARCHAR(140) NOT NULL | FK → uom {columns=1; oldfieldname=uom; oldfieldtype=Link; print_width=70px; width=70px} |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {precision=9; print_hide=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {print_hide=1; read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {columns=3; oldfieldname=warehouse; oldfieldtype=Link; print_width=100px; width=100px} |
| schedule_date | DATE NOT NULL | Required By {allow_on_submit=1; bold=1; columns=2; oldfieldname=schedule_date; oldfieldtype=Date; print_width=100px; width=100px} |
| rate | DECIMAL(18,6) | Rate {print_hide=1} |
| amount | DECIMAL(18,6) | Amount {print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Stock Qty {no_copy=1; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1; search_index=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; print_width=100px; read_only=1; width=100px} |
| lead_time_date | DATE | Lead Time Date {no_copy=1; oldfieldname=lead_time_date; oldfieldtype=Date; print_hide=1; read_only=1} |
| sales_order | VARCHAR(140) | FK → sales_order {print_hide=1; read_only=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| project | VARCHAR(140) | FK → project |
| production_plan | VARCHAR(140) | FK → production_plan {no_copy=1; print_hide=1; read_only=1} |
| material_request_plan_item | VARCHAR(140) | Material Request Plan Item {no_copy=1; print_hide=1; read_only=1} |
| min_order_qty | DECIMAL(18,6) | Min Order Qty {no_copy=1; oldfieldname=min_order_qty; oldfieldtype=Currency; print_hide=1; print_width=70px; read_only=1; width=70px} |
| projected_qty | DECIMAL(18,6) | Projected Qty {allow_on_submit=1; no_copy=1; oldfieldname=projected_qty; oldfieldtype=Currency; print_hide=1; print_width=70px; read_only=1; width=70px} |
| actual_qty | DECIMAL(18,6) | Actual Qty {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| ordered_qty | DECIMAL(18,6) | Completed Qty {depends_on=eval:doc.docstatus==1; no_copy=1; oldfieldname=ordered_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| expense_account | VARCHAR(140) | FK → account {depends_on=eval:parent.material_request_type == "Purchase"; print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center {print_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1} |
| received_qty | DECIMAL(18,6) | Received Qty {depends_on=eval:doc.docstatus==1; no_copy=1; print_hide=1; read_only=1} |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number {read_only=1} |
| from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:parent.material_request_type == "Material Transfer"; ignore_user_permissions=1} |
| bom_no | VARCHAR(140) | FK → bom {allow_on_submit=1; no_copy=1; print_hide=1} |
| job_card_item | VARCHAR(140) | Job Card Item {print_hide=1} |
| wip_composite_asset | VARCHAR(140) | FK → asset |
| price_list_rate | DECIMAL(18,6) | Price List Rate {print_hide=1; read_only=1} |
| reorder_level | DECIMAL(18,6) | Reorder Level {read_only=1} |
| reorder_qty | DECIMAL(18,6) | Reorder Qty {read_only=1} |
| projected_on_hand | DECIMAL(18,6) | If the reorder check is set at the Group warehouse level, the available quantity becomes the sum of the projected quantities of all its child warehouses. {read_only=1} |
| picked_qty | DECIMAL(18,6) | Picked Qty {no_copy=1; non_negative=1; read_only=1} |
| packed_item | VARCHAR(140) | Packed Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (20) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| section_break_4 | Section Break | Description |
| quantity_and_warehouse | Section Break | Quantity and Warehouse |
| col_break2 | Column Break |  |
| more_info | Section Break | More Information |
| col_break3 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| manufacture_details | Section Break | Manufacture |
| column_break_12 | Column Break |  |
| rate_and_amount_section_break | Section Break |  |
| col_break4 | Column Break |  |
| section_break_46 | Section Break |  |
| col_break_mfg | Column Break |  |
| qty_info_sec_break | Section Break |  |
| qty_info_col_break | Column Break |  |
| accounting_details_section | Section Break | Accounting Details |
| column_break_glru | Column Break |  |
| item_reorder_section | Section Break | Item Reorder |
| column_break_fdjh | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_material_request_item_name (name)
- INDEX ix_material_request_item_item_code (name, item_code)
- INDEX ix_material_request_item_item_code_search (item_code)
- INDEX ix_material_request_item_item_name_search (item_name)
- INDEX ix_material_request_item_uom (name, uom)
- INDEX ix_material_request_item_stock_uom (name, stock_uom)
- INDEX ix_material_request_item_warehouse (name, warehouse)
- INDEX ix_material_request_item_item_group (name, item_group)
- INDEX ix_material_request_item_item_group_search (item_group)
- INDEX ix_material_request_item_brand (name, brand)
- INDEX ix_material_request_item_sales_order (name, sales_order)
- INDEX ix_material_request_item_sales_order_item_search (sales_order_item)
- INDEX ix_material_request_item_project (name, project)
- INDEX ix_material_request_item_production_plan (name, production_plan)
- INDEX ix_material_request_item_expense_account (name, expense_account)
- INDEX ix_material_request_item_cost_center (name, cost_center)
- INDEX ix_material_request_item_manufacturer (name, manufacturer)
- INDEX ix_material_request_item_from_warehouse (name, from_warehouse)
- INDEX ix_material_request_item_bom_no (name, bom_no)
- INDEX ix_material_request_item_wip_composite_asset (name, wip_composite_asset)
- INDEX ix_material_request_item_packed_item_search (packed_item)

---

3.66 packed_item

Description: Packed Item — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\packed_item\packed_item.py` (+ test file)
- whitelisted server methods (1): get_items_from_product_bundle
- module functions (49): make_packing_list, get_bundle_components, get_kept_packed_items, get_kept_component_rows, is_product_bundle, get_indexed_packed_items_table, get_cancelled_row_idx, reset_packing_list, get_product_bundle_items_by_name, get_bundle_version_for_row, get_bundle_versions_of_rows, add_packed_item_row, get_stale_packed_rows, get_packed_item_key, get_stale_row_idx, set_incoming_rate_from_bundle, get_location_filters, is_packed_from, remove_unused_pick_list_rows, get_packed_item_details, update_packed_item_basic_data, get_packed_qty, get_component_stock_qty_per_unit, get_ordered_qty_per_unit, get_component_conversion_factor, update_packed_item_stock_data, is_on_old_row_warehouse, get_order_packed_items, get_linked_packed_item, get_packed_item_link_field, get_order_row, get_packed_items_of_order_rows, pop_order_packed_item, get_component_order_rows, get_order_packed_item_pairs, get_pick_list_locations, allocate_picked_qty, allocate_qty, get_returned_packed_qty, get_return_qty, update_packed_item_with_pick_list_info, get_packed_serial_nos, get_delivered_component_serial_nos, update_packed_item_price_data, get_packed_item_bin_qty, update_product_bundle_rate, set_product_bundle_rate_amount, on_doctype_update, get_delivered_qty_of_packed_items

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| parent_item | VARCHAR(140) | FK → item {oldfieldname=parent_item; oldfieldtype=Link; read_only=1} |
| item_code | VARCHAR(140) | FK → item {oldfieldname=item_code; oldfieldtype=Link; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle; Product Bundle version this row was packed from {depends_on=eval:doc.product_bundle; no_copy=1; read_only=1} |
| item_name | VARCHAR(140) | Item Name {oldfieldname=item_name; oldfieldtype=Data; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| warehouse | VARCHAR(140) | FK → warehouse {mandatory_depends_on=eval:doc.reserve_stock; oldfieldname=warehouse; oldfieldtype=Link} |
| target_warehouse | VARCHAR(140) | FK → warehouse {print_hide=1} |
| qty | DECIMAL(18,6) | Qty {oldfieldname=qty; oldfieldtype=Currency; read_only=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1} |
| batch_no | VARCHAR(140) | FK → batch |
| actual_qty | DECIMAL(18,6) | Actual Qty {allow_on_submit=1; no_copy=1; oldfieldname=actual_qty; oldfieldtype=Currency; read_only=1} |
| projected_qty | DECIMAL(18,6) | Projected Qty {allow_on_submit=1; no_copy=1; oldfieldname=projected_qty; oldfieldtype=Currency; read_only=1} |
| uom | VARCHAR(140) | FK → uom {oldfieldname=uom; oldfieldtype=Link; read_only=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; oldfieldname=page_break; oldfieldtype=Check; read_only=1} |
| prevdoc_doctype | VARCHAR(140) | Prevdoc DocType {oldfieldname=prevdoc_doctype; oldfieldtype=Data; print_hide=1; read_only=1} |
| parent_detail_docname | VARCHAR(140) | Parent Detail docname {no_copy=1; oldfieldname=parent_detail_docname; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| sales_order_packed_item | VARCHAR(140) | Sales Order Packed Item {no_copy=1; print_hide=1; read_only=1} |
| return_against_packed_item | VARCHAR(140) | Return Against Packed Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| actual_batch_qty | DECIMAL(18,6) | Actual Batch Quantity {depends_on=batch_no; no_copy=1; print_hide=1; read_only=1} |
| incoming_rate | DECIMAL(18,6) | Incoming Rate {no_copy=1; non_negative=1; print_hide=1; read_only_depends_on=eval:!parent.is_return \|\| parent.return_against \|\| parent.doctype == "POS Invoice"} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {precision=9} |
| rate | DECIMAL(18,6) | Rate {print_hide=1; read_only=1} |
| ordered_qty | DECIMAL(18,6) | Ordered Qty {allow_on_submit=1; no_copy=1; read_only=1} |
| picked_qty | DECIMAL(18,6) | Picked Qty {no_copy=1; read_only=1} |
| packed_qty | DECIMAL(18,6) | default 0 {depends_on=eval: doc.packed_qty; no_copy=1; non_negative=1; read_only=1} |
| received_qty | DECIMAL(18,6) | default 0 {depends_on=eval: doc.received_qty; no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| requested_qty | DECIMAL(18,6) | default 0 {non_negative=1; print_hide=1; read_only=1} |
| reserve_stock | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.reserve_stock; no_copy=1; print_hide=1; report_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (12) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_9 | Column Break |  |
| section_break_9 | Section Break |  |
| column_break_11 | Column Break |  |
| section_break_13 | Section Break |  |
| column_break_16 | Column Break |  |
| pick_serial_and_batch | Button | Pick Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_bgys | Section Break |  |
| column_break_qlha | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_packed_item_name (name)
- INDEX ix_packed_item_parent_item (name, parent_item)
- INDEX ix_packed_item_item_code (name, item_code)
- INDEX ix_packed_item_product_bundle (name, product_bundle)
- INDEX ix_packed_item_warehouse (name, warehouse)
- INDEX ix_packed_item_target_warehouse (name, target_warehouse)
- INDEX ix_packed_item_batch_no (name, batch_no)
- INDEX ix_packed_item_uom (name, uom)
- INDEX ix_packed_item_parent_detail_docname_search (parent_detail_docname)
- INDEX ix_packed_item_return_against_packed_item_search (return_against_packed_item)
- INDEX ix_packed_item_serial_and_batch_bundle (name, serial_and_batch_bundle)

---

3.67 packing_slip_item

Description: Packing Slip Item — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\packing_slip_item\packing_slip_item.py`

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; print_width=100px; width=100px} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; fetch_if_empty=1; print_width=200px; read_only=1; width=200px} |
| batch_no | VARCHAR(140) | FK → batch |
| description | TEXT | Description |
| qty | DECIMAL(18,6) NOT NULL | Quantity {print_width=100px; width=100px} |
| net_weight | DECIMAL(18,6) | Net Weight {print_width=100px; width=100px} |
| stock_uom | VARCHAR(140) | FK → uom {print_width=100px; read_only=1; width=100px} |
| weight_uom | VARCHAR(140) | FK → uom {print_width=100px; width=100px} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| dn_detail | VARCHAR(140) | Delivery Note Item {no_copy=1; read_only=1} |
| pi_detail | VARCHAR(140) | Delivery Note Packed Item {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| desc_section | Section Break | Description |
| quantity_section | Section Break | Quantity |
| column_break_10 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_packing_slip_item_name (name)
- INDEX ix_packing_slip_item_item_code (name, item_code)
- INDEX ix_packing_slip_item_batch_no (name, batch_no)
- INDEX ix_packing_slip_item_stock_uom (name, stock_uom)
- INDEX ix_packing_slip_item_weight_uom (name, weight_uom)

---

3.68 pick_list_item

Description: Pick List Item — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\pick_list_item\pick_list_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| qty | DECIMAL(18,6) NOT NULL | default 1 |
| picked_qty | DECIMAL(18,6) | Picked Qty (in Stock UOM) |
| warehouse | VARCHAR(140) | FK → warehouse {mandatory_depends_on=eval: parent.pick_manually; read_only=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| description | TEXT | Description {fetch_from=item_code.description; read_only=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; search_index=1} |
| stock_uom | VARCHAR(140) | FK → uom {read_only=1} |
| uom | VARCHAR(140) | FK → uom |
| conversion_factor | DECIMAL(18,6) | UOM Conversion Factor {precision=9; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty (in Stock UOM) {read_only=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {search_index=1} |
| sales_order | VARCHAR(140) | FK → sales_order {read_only=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {read_only=1} |
| material_request | VARCHAR(140) | FK → material_request {read_only=1; search_index=1} |
| material_request_item | VARCHAR(140) | Material Request Item {read_only=1} |
| item_group | VARCHAR(140) | Item Group {fetch_from=item_code.item_group; read_only=1} |
| product_bundle_item | VARCHAR(140) | product bundle item row's name in sales order. Also indicates that picked item is to be used for a product bundle {read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| stock_reserved_qty | DECIMAL(18,6) | default 0 {no_copy=1; non_negative=1; print_hide=1; read_only=1; report_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| delivered_qty | DECIMAL(18,6) | default 0 {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| transferred_qty | DECIMAL(18,6) | default 0 {no_copy=1; print_hide=1; read_only=1; report_hide=1} |
| actual_qty | DECIMAL(18,6) | Qty (Warehouse) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| company_total_stock | DECIMAL(18,6) | Qty (Company) {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (14) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_5 | Section Break |  |
| column_break_11 | Column Break |  |
| quantity_section | Section Break | Quantity |
| column_break_15 | Section Break | Reference |
| serial_no_and_batch_section | Section Break | Serial No and Batch |
| column_break_20 | Column Break |  |
| pick_serial_and_batch | Button | Pick Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_ecxc | Section Break |  |
| column_break_belw | Column Break |  |
| available_quantity_section | Section Break | Available Qty |
| column_break_kyek | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_pick_list_item_name (name)
- INDEX ix_pick_list_item_warehouse (name, warehouse)
- INDEX ix_pick_list_item_batch_no (name, batch_no)
- INDEX ix_pick_list_item_batch_no_search (batch_no)
- INDEX ix_pick_list_item_stock_uom (name, stock_uom)
- INDEX ix_pick_list_item_uom (name, uom)
- INDEX ix_pick_list_item_item_code (name, item_code)
- INDEX ix_pick_list_item_item_code_search (item_code)
- INDEX ix_pick_list_item_sales_order (name, sales_order)
- INDEX ix_pick_list_item_material_request (name, material_request)
- INDEX ix_pick_list_item_material_request_search (material_request)
- INDEX ix_pick_list_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_pick_list_item_serial_and_batch_bundle_search (serial_and_batch_bundle)

---

3.69 price_list_country

Description: Price List Country — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\price_list_country\price_list_country.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| country | VARCHAR(140) NOT NULL | FK → country |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_price_list_country_name (name)
- INDEX ix_price_list_country_country (name, country)

---

3.70 purchase_receipt_item

Description: Purchase Receipt Item — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\purchase_receipt_item\purchase_receipt_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) | Barcode |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; oldfieldname=item_code; oldfieldtype=Link; print_width=100px; search_index=1; width=100px} |
| supplier_part_no | VARCHAR(140) | Supplier Part Number {read_only=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| received_qty | DECIMAL(18,6) NOT NULL | default 0 {bold=1; no_copy=1; oldfieldname=received_qty; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| qty | DECIMAL(18,6) | Accepted Quantity {columns=2; in_import_template=1; oldfieldname=qty; oldfieldtype=Currency; print_width=100px; width=100px} |
| rejected_qty | DECIMAL(18,6) | Rejected Quantity {columns=1; oldfieldname=rejected_qty; oldfieldtype=Currency; print_hide=1; print_width=100px; width=100px} |
| uom | VARCHAR(140) NOT NULL | FK → uom {oldfieldname=uom; oldfieldtype=Link; print_width=100px; width=100px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=stock_uom; oldfieldtype=Data; print_hide=1; print_width=100px; read_only=1; width=100px} |
| conversion_factor | DECIMAL(18,6) NOT NULL | Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=conversion_factor; oldfieldtype=Currency; precision=9; print_hide=1; print_width=100px; width=100px} |
| retain_sample | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.retain_sample; read_only=1} |
| sample_quantity | INT | Sample Quantity {depends_on=retain_sample; fetch_from=item_code.sample_quantity} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {print_hide=1} |
| discount_percentage | DECIMAL(18,6) | Discount on Price List Rate (%) {depends_on=price_list_rate; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate; print_hide=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) | Rate {bold=1; columns=2; in_import_template=1; oldfieldname=import_rate; oldfieldtype=Currency; print_width=100px; width=100px} |
| amount | DECIMAL(18,6) | Amount {oldfieldname=import_amount; oldfieldtype=Currency; read_only=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=purchase_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_amount | DECIMAL(18,6) | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {columns=2; print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom |
| warehouse | VARCHAR(140) | FK → warehouse {bold=1; oldfieldname=warehouse; oldfieldtype=Link; print_hide=1; print_width=100px; width=100px} |
| rejected_warehouse | VARCHAR(140) | FK → warehouse {no_copy=1; oldfieldname=rejected_warehouse; oldfieldtype=Link; print_hide=1; print_width=100px; width=100px} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:!doc.__islocal; no_copy=1; oldfieldname=qa_no; oldfieldtype=Link; print_hide=1} |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {no_copy=1; oldfieldname=prevdoc_docname; oldfieldtype=Link; print_width=150px; read_only=1; search_index=1; width=150px} |
| schedule_date | DATE | Required By {oldfieldname=schedule_date; oldfieldtype=Date; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Accepted Qty in Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; no_copy=1; oldfieldname=stock_qty; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| project | VARCHAR(140) | FK → project {print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center; default :Company {depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company)); print_hide=1} |
| purchase_order_item | VARCHAR(140) | Purchase Order Item {no_copy=1; oldfieldname=prevdoc_detail_docname; oldfieldtype=Data; print_hide=1; print_width=150px; read_only=1; search_index=1; width=150px} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1} |
| billed_amt | DECIMAL(18,6) | Billed Amt {no_copy=1; print_hide=1; read_only=1} |
| closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| landed_cost_voucher_amount | DECIMAL(18,6) | Landed Cost Voucher Amount {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | FK → brand {fetch_from=item_code.brand; oldfieldname=brand; oldfieldtype=Link; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {fetch_from=item_code.item_group; oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| rm_supp_cost | DECIMAL(18,6) | Raw Materials Supplied Cost {no_copy=1; oldfieldname=rm_supp_cost; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| item_tax_amount | DECIMAL(18,6) | Item Tax Amount Included in Value {no_copy=1; oldfieldname=item_tax_amount; oldfieldtype=Currency; print_hide=1; print_width=150px; read_only=1; width=150px} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {allow_on_submit=1; no_copy=1; oldfieldname=valuation_rate; oldfieldtype=Currency; print_hide=1; print_width=80px; read_only=1; width=80px} |
| item_tax_rate | TEXT | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1; report_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1} |
| material_request | VARCHAR(140) | FK → material_request {read_only=1; search_index=1} |
| material_request_item | VARCHAR(140) | Material Request Item {read_only=1; search_index=1} |
| expense_account | VARCHAR(140) | FK → account {print_hide=1} |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number |
| asset_location | VARCHAR(140) | FK → location {depends_on=is_fixed_asset; print_hide=1} |
| asset_category | VARCHAR(140) | FK → asset_category {depends_on=is_fixed_asset; fetch_from=item_code.asset_category; print_hide=1; read_only=1} |
| from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:parent.is_internal_supplier; ignore_user_permissions=1} |
| purchase_receipt_item | VARCHAR(140) | Purchase Receipt Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| putaway_rule | VARCHAR(140) | FK → putaway_rule {no_copy=1; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty in Stock UOM {depends_on=doc.returned_qty; no_copy=1; print_hide=1; read_only=1} |
| received_stock_qty | DECIMAL(18,6) | Received Qty in Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| delivery_note_item | VARCHAR(140) | Delivery Note Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| delivery_note_packed_item | VARCHAR(140) | Delivery Note Packed Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1} |
| purchase_invoice | VARCHAR(140) | FK → purchase_invoice {read_only=1; search_index=1} |
| purchase_invoice_item | VARCHAR(140) | Purchase Invoice Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle; Product Bundle version this row was packed from {read_only=1} |
| provisional_expense_account | VARCHAR(140) | FK → account |
| has_item_scanned | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=barcode; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| serial_no | TEXT | Serial No {no_copy=1} |
| rejected_serial_no | TEXT | Rejected Serial No |
| batch_no | VARCHAR(140) | FK → batch {search_index=1} |
| rejected_serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; search_index=1} |
| wip_composite_asset | VARCHAR(140) | FK → asset |
| sales_order | VARCHAR(140) | FK → sales_order {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| subcontracting_receipt_item | VARCHAR(140) | Subcontracting Receipt Item {no_copy=1; print_hide=1; read_only=1; report_hide=1; search_index=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| return_qty_from_rejected_warehouse | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| sales_incoming_rate | DECIMAL(18,6) | Valuation rate for the item as per Sales Invoice (Only for Internal Transfers) {no_copy=1; print_hide=1} |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount {print_hide=1} |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| amount_difference_with_purchase_invoice | DECIMAL(18,6) | Amount Difference with Purchase Invoice {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (37) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_2 | Section Break |  |
| column_break_2 | Column Break |  |
| section_break_4 | Section Break | Description |
| received_and_accepted | Section Break | Received and Accepted |
| col_break2 | Column Break |  |
| rate_and_amount | Section Break | Rate and Amount |
| col_break3 | Column Break |  |
| sec_break1 | Section Break |  |
| col_break4 | Column Break |  |
| section_break_29 | Section Break |  |
| column_break_32 | Column Break |  |
| item_weight_details | Section Break | Item Weight Details |
| column_break_41 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse and Reference |
| column_break_40 | Column Break |  |
| section_break_45 | Section Break | Serial and Batch No |
| col_break5 | Column Break |  |
| section_break_80 | Section Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| manufacture_details | Section Break | Manufacture |
| column_break_16 | Column Break |  |
| image_column | Column Break |  |
| tracking_section | Section Break | Qty as Per Stock UOM |
| col_break_tracking_section | Column Break |  |
| discount_and_margin_section | Section Break | Discount and Margin |
| column_break_37 | Column Break |  |
| accounting_details_section | Section Break | Accounting Details |
| column_break_102 | Column Break |  |
| add_serial_batch_for_rejected_qty | Button | Add Serial / Batch No (Rejected Qty) |
| section_break_3vxt | Section Break |  |
| column_break_tolu | Column Break |  |
| add_serial_batch_bundle | Button | Add Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| rejected_serial_batch_entries_section | Section Break | Rejected Serial / Batch Entries |
| rejected_serial_batch_entries_html | HTML |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_receipt_item_name (name)
- INDEX ix_purchase_receipt_item_item_code (name, item_code)
- INDEX ix_purchase_receipt_item_item_code_search (item_code)
- INDEX ix_purchase_receipt_item_uom (name, uom)
- INDEX ix_purchase_receipt_item_stock_uom (name, stock_uom)
- INDEX ix_purchase_receipt_item_weight_uom (name, weight_uom)
- INDEX ix_purchase_receipt_item_warehouse (name, warehouse)
- INDEX ix_purchase_receipt_item_rejected_warehouse (name, rejected_warehouse)
- INDEX ix_purchase_receipt_item_quality_inspection (name, quality_inspection)
- INDEX ix_purchase_receipt_item_purchase_order (name, purchase_order)
- INDEX ix_purchase_receipt_item_purchase_order_search (purchase_order)
- INDEX ix_purchase_receipt_item_item_tax_template (name, item_tax_template)
- INDEX ix_purchase_receipt_item_project (name, project)
- INDEX ix_purchase_receipt_item_cost_center (name, cost_center)
- INDEX ix_purchase_receipt_item_purchase_order_item_search (purchase_order_item)
- INDEX ix_purchase_receipt_item_brand (name, brand)
- INDEX ix_purchase_receipt_item_item_group (name, item_group)
- INDEX ix_purchase_receipt_item_material_request (name, material_request)
- INDEX ix_purchase_receipt_item_material_request_search (material_request)
- INDEX ix_purchase_receipt_item_material_request_item_search (material_request_item)
- INDEX ix_purchase_receipt_item_expense_account (name, expense_account)
- INDEX ix_purchase_receipt_item_manufacturer (name, manufacturer)
- INDEX ix_purchase_receipt_item_asset_location (name, asset_location)
- INDEX ix_purchase_receipt_item_asset_category (name, asset_category)
- INDEX ix_purchase_receipt_item_from_warehouse (name, from_warehouse)
- INDEX ix_purchase_receipt_item_purchase_receipt_item_search (purchase_receipt_item)
- INDEX ix_purchase_receipt_item_putaway_rule (name, putaway_rule)
- INDEX ix_purchase_receipt_item_delivery_note_item_search (delivery_note_item)
- INDEX ix_purchase_receipt_item_delivery_note_packed_item_search (delivery_note_packed_item)
- INDEX ix_purchase_receipt_item_purchase_invoice (name, purchase_invoice)
- INDEX ix_purchase_receipt_item_purchase_invoice_search (purchase_invoice)
- INDEX ix_purchase_receipt_item_purchase_invoice_item_search (purchase_invoice_item)
- INDEX ix_purchase_receipt_item_product_bundle (name, product_bundle)
- INDEX ix_purchase_receipt_item_provisional_expense_account (name, provisional_expense_account)
- INDEX ix_purchase_receipt_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_purchase_receipt_item_serial_and_batch_bundle_search (serial_and_batch_bundle)
- INDEX ix_purchase_receipt_item_batch_no (name, batch_no)
- INDEX ix_purchase_receipt_item_batch_no_search (batch_no)
- INDEX ix_purchase_receipt_item_rejected_serial_and_batch_bundle (name, rejected_serial_and_batch_bundle)
- INDEX ix_purchase_receipt_item_rejected_serial_and_batch_bundle_search (rejected_serial_and_batch_bundle)
- INDEX ix_purchase_receipt_item_wip_composite_asset (name, wip_composite_asset)
- INDEX ix_purchase_receipt_item_sales_order (name, sales_order)
- INDEX ix_purchase_receipt_item_sales_order_search (sales_order)
- INDEX ix_purchase_receipt_item_sales_order_item_search (sales_order_item)
- INDEX ix_purchase_receipt_item_subcontracting_receipt_item_search (subcontracting_receipt_item)

---

3.71 quality_inspection_reading

Description: Quality Inspection Reading — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\quality_inspection_reading\quality_inspection_reading.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| specification | VARCHAR(140) NOT NULL | FK → quality_inspection_parameter {columns=3; oldfieldname=specification; oldfieldtype=Data} |
| value | VARCHAR(140) | Acceptance Criteria Value {columns=2; depends_on=eval:(!doc.formula_based_criteria && !doc.numeric); oldfieldname=value; oldfieldtype=Data} |
| reading_1 | VARCHAR(140) | Reading 1 {columns=2; oldfieldname=reading_1; oldfieldtype=Data} |
| reading_2 | VARCHAR(140) | Reading 2 {columns=1; oldfieldname=reading_2; oldfieldtype=Data} |
| reading_3 | VARCHAR(140) | Reading 3 {columns=1; oldfieldname=reading_3; oldfieldtype=Data} |
| reading_4 | VARCHAR(140) | Reading 4 {oldfieldname=reading_4; oldfieldtype=Data} |
| reading_5 | VARCHAR(140) | Reading 5 {oldfieldname=reading_5; oldfieldtype=Data} |
| reading_6 | VARCHAR(140) | Reading 6 {oldfieldname=reading_6; oldfieldtype=Data} |
| reading_7 | VARCHAR(140) | Reading 7 {oldfieldname=reading_7; oldfieldtype=Data} |
| reading_8 | VARCHAR(140) | Reading 8 {oldfieldname=reading_8; oldfieldtype=Data} |
| reading_9 | VARCHAR(140) | Reading 9 {oldfieldname=reading_9; oldfieldtype=Data} |
| reading_10 | VARCHAR(140) | Reading 10 {oldfieldname=reading_10; oldfieldtype=Data} |
| status | VARCHAR(140) | one of: , Accepted, Rejected; default Accepted {columns=2; oldfieldname=status; oldfieldtype=Select} |
| acceptance_formula | TEXT | Simple Python formula applied on Reading fields.<br> Numeric eg. 1: <b>reading_1 &gt; 0.2 and reading_1 &lt; 0.5</b><br> Numeric eg. 2: <b>mean &gt; 3.5</b> (mean of populated fields)<br> Value based eg.:  <b>reading_value in ("A", "B", "C")</b> {depends_on=formula_based_criteria} |
| formula_based_criteria | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| min_value | DECIMAL(18,6) | Applied on each reading. {depends_on=eval:(!doc.formula_based_criteria && doc.numeric)} |
| max_value | DECIMAL(18,6) | Applied on each reading. {depends_on=eval:(!doc.formula_based_criteria && doc.numeric)} |
| reading_value | VARCHAR(140) | Reading Value {columns=2; depends_on=eval:!doc.numeric} |
| manual_inspection | TINYINT(1) NOT NULL DEFAULT 0 | Set the status manually.; default 0 |
| numeric | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| parameter_group | VARCHAR(140) | FK → quality_inspection_parameter_group {fetch_from=specification.parameter_group; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break | Value Based Inspection |
| column_break_4 | Column Break |  |
| column_break_10 | Column Break |  |
| column_break_14 | Column Break |  |
| section_break_14 | Section Break | Numeric Inspection |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_quality_inspection_reading_name (name)
- INDEX ix_quality_inspection_reading_specification (name, specification)
- INDEX ix_quality_inspection_reading_parameter_group (name, parameter_group)

---

3.72 serial_and_batch_entry

Description: Serial and Batch Entry — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\serial_and_batch_entry\serial_and_batch_entry.py`
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| serial_no | VARCHAR(140) | FK → serial_no {depends_on=eval:parent.has_serial_no == 1; in_standard_filter=1} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:parent.has_batch_no == 1; in_standard_filter=1; search_index=1} |
| qty | DECIMAL(18,6) | default 1 |
| warehouse | VARCHAR(140) | FK → warehouse |
| incoming_rate | DECIMAL(18,6) | Valuation Rate {no_copy=1; non_negative=1; read_only=1; read_only_depends_on=eval:parent.type_of_transaction == "Outward"} |
| outgoing_rate | DECIMAL(18,6) | Outgoing Rate {no_copy=1; read_only=1} |
| stock_value_difference | DECIMAL(18,6) | Change in Stock Value {no_copy=1; read_only=1} |
| is_outward | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| stock_queue | TEXT | FIFO Stock Queue (qty, rate) {read_only=1} |
| delivered_qty | DECIMAL(18,6) | default 0 {depends_on=eval: parent.doctype == "Stock Reservation Entry"; no_copy=1; non_negative=1; print_hide=1; read_only=1; report_hide=1} |
| reference_for_reservation | VARCHAR(140) | Reference for Reservation {no_copy=1; print_hide=1; read_only=1} |
| posting_datetime | DATETIME(6) | Posting Datetime {no_copy=1; read_only=1} |
| voucher_type | VARCHAR(140) | Voucher Type {no_copy=1; read_only=1} |
| voucher_no | VARCHAR(140) | Voucher No {no_copy=1; read_only=1} |
| voucher_detail_no | VARCHAR(140) | Voucher Detail No {no_copy=1; read_only=1; search_index=1} |
| type_of_transaction | VARCHAR(140) | Type of Transaction {no_copy=1; read_only=1} |
| is_cancelled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| item_code | VARCHAR(140) | FK → item {no_copy=1; read_only=1} |
| fg_serial_no | VARCHAR(140) | FK → serial_no; Finished good serial no this raw material was consumed into (Manufacture / Repack) {depends_on=fg_serial_no; no_copy=1; read_only=1; show_description_on_click=1} |
| fg_batch_no | VARCHAR(140) | FK → batch; Finished good batch this raw material was consumed into (Manufacture / Repack) {depends_on=fg_batch_no; no_copy=1; read_only=1; show_description_on_click=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_6 | Section Break | Rate Section |
| column_break_8 | Column Break |  |
| section_break_gmim | Section Break |  |
| column_break_eykr | Column Break |  |
| finished_good_section | Section Break | Finished Good |
| column_break_fg | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_serial_and_batch_entry_name (name)
- INDEX ix_serial_and_batch_entry_serial_no (name, serial_no)
- INDEX ix_serial_and_batch_entry_batch_no (name, batch_no)
- INDEX ix_serial_and_batch_entry_batch_no_search (batch_no)
- INDEX ix_serial_and_batch_entry_warehouse (name, warehouse)
- INDEX ix_serial_and_batch_entry_voucher_detail_no_search (voucher_detail_no)
- INDEX ix_serial_and_batch_entry_item_code (name, item_code)
- INDEX ix_serial_and_batch_entry_fg_serial_no (name, fg_serial_no)
- INDEX ix_serial_and_batch_entry_fg_batch_no (name, fg_batch_no)

---

3.73 shipment_delivery_note

Description: Shipment Delivery Note — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\shipment_delivery_note\shipment_delivery_note.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| delivery_note | VARCHAR(140) NOT NULL | FK → delivery_note |
| grand_total | DECIMAL(18,6) | Value {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipment_delivery_note_name (name)
- INDEX ix_shipment_delivery_note_delivery_note (name, delivery_note)

---

3.74 shipment_parcel

Description: Shipment Parcel — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\shipment_parcel\shipment_parcel.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| length | DECIMAL(18,6) | Length (cm) |
| width | DECIMAL(18,6) | Width (cm) |
| height | DECIMAL(18,6) | Height (cm) |
| weight | DECIMAL(18,6) NOT NULL | Weight (kg) {precision=1} |
| count | INT NOT NULL | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_shipment_parcel_name (name)

---

3.75 stock_entry_detail

Description: Stock Entry Detail — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_entry_detail\stock_entry_detail.py`
- class members (6): validate_batch [method (not ported)], validate_and_update_item_details [method (not ported)], validate_expense_account [method (not ported)], set_transfer_qty [method (not ported)], set_actual_qty [method (not ported)], delink_asset_repair_sabb [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Other · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) | Barcode |
| s_warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=s_warehouse; oldfieldtype=Link; read_only_depends_on=eval:in_list(["Subcontracting Delivery", "Return Raw Material to Customer"], parent.purpose)} |
| t_warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=t_warehouse; oldfieldtype=Link; read_only_depends_on=eval:parent.purpose === "Receive from Customer"} |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| item_name | VARCHAR(140) | Item Name {print_hide=1; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Qty {bold=1; oldfieldname=qty; oldfieldtype=Currency} |
| basic_rate | DECIMAL(18,6) | Basic Rate (as per Stock UOM) {bold=1; in_import_template=1; non_negative=1; oldfieldname=incoming_rate; oldfieldtype=Currency; print_hide=1} |
| basic_amount | DECIMAL(18,6) | Basic Amount {print_hide=1; read_only=1} |
| additional_cost | DECIMAL(18,6) | Additional Cost {print_hide=1; read_only=1} |
| amount | DECIMAL(18,6) | Amount {oldfieldname=amount; oldfieldtype=Currency; read_only=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {read_only=1} |
| uom | VARCHAR(140) NOT NULL | FK → uom {oldfieldname=uom; oldfieldtype=Link} |
| conversion_factor | DECIMAL(18,6) NOT NULL | Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=conversion_factor; oldfieldtype=Currency; precision=9; print_hide=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; fetch_from=item_code.stock_uom; oldfieldname=stock_uom; oldfieldtype=Link; print_hide=1; read_only=1} |
| transfer_qty | DECIMAL(18,6) | Qty as per Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=transfer_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| retain_sample | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=item_code.retain_sample; read_only=1} |
| sample_quantity | INT | Sample Quantity {depends_on=retain_sample} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1; no_copy=1; oldfieldname=serial_no; oldfieldtype=Text} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; no_copy=1; oldfieldname=batch_no; oldfieldtype=Link; search_index=1} |
| quality_inspection | VARCHAR(140) | FK → quality_inspection {depends_on=eval:parent.inspection_required; no_copy=1} |
| expense_account | VARCHAR(140) | FK → account {depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company)); print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center {depends_on=eval:cint(erpnext.is_perpetual_inventory_enabled(parent.company)); print_hide=1} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only_depends_on=eval:doc.s_warehouse} |
| actual_qty | DECIMAL(18,6) | Actual Qty (at source/target) {allow_on_submit=1; no_copy=1; oldfieldname=actual_qty; oldfieldtype=Read Only; print_hide=1; read_only=1; search_index=1} |
| bom_no | VARCHAR(140) | FK → bom; BOM No. for a Finished Good Item {print_hide=1} |
| allow_alternative_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=s_warehouse; print_hide=1; read_only=1} |
| material_request | VARCHAR(140) | FK → material_request; Material Request used to make this Stock Entry {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| material_request_item | VARCHAR(140) | FK → material_request_item {no_copy=1; print_hide=1; read_only=1} |
| pick_list_item | VARCHAR(140) | FK → pick_list_item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| original_item | VARCHAR(140) | FK → item {no_copy=1; print_hide=1; read_only=1} |
| subcontracted_item | VARCHAR(140) | FK → item {depends_on=eval:parent.purpose == 'Send to Subcontractor'} |
| against_stock_entry | VARCHAR(140) | FK → stock_entry {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| ste_detail | VARCHAR(140) | Stock Entry Child {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| transferred_qty | DECIMAL(18,6) | Transferred Qty {no_copy=1; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | Item Group {fetch_from=item_code.item_group} |
| reference_purchase_receipt | VARCHAR(140) | FK → purchase_receipt {read_only=1; search_index=1} |
| project | VARCHAR(140) | FK → project {search_index=1} |
| po_detail | VARCHAR(140) | PO Supplied Item {no_copy=1; print_hide=1; read_only=1} |
| sco_rm_detail | VARCHAR(140) | SCO Supplied Item {no_copy=1; print_hide=1; read_only=1} |
| set_basic_rate_manually | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:parent.purpose==="Repack" && doc.t_warehouse} |
| putaway_rule | VARCHAR(140) | FK → putaway_rule {depends_on=eval:in_list(["Material Transfer", "Material Receipt"], parent.purpose); no_copy=1; print_hide=1; read_only=1} |
| is_finished_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.valuation_type && !doc.secondary_item_type; read_only_depends_on=eval:in_list(["Subcontracting Delivery", "Subcontracting Return"], parent.purpose)} |
| job_card_item | VARCHAR(140) | Job Card Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| has_item_scanned | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=barcode; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| landed_cost_voucher_amount | DECIMAL(18,6) | Landed Cost Voucher Amount {no_copy=1; read_only=1} |
| customer_provided_item_cost | DECIMAL(18,6) | Customer Provided Item Cost {depends_on=eval:parent.purpose == "Receive from Customer"; no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| scio_detail | VARCHAR(140) | SCIO Detail {print_hide=1; read_only=1; search_index=1} |
| against_fg | VARCHAR(140) | FK → subcontracting_inward_order_item {depends_on=eval:parent.purpose === "Receive from Customer" && !doc.scio_detail; mandatory_depends_on=eval:parent.purpose === "Receive from Customer" && !doc.scio_detail; no_copy=1; set_only_once=1} |
| secondary_item_type | VARCHAR(140) | one of: , Co-Product, By-Product, Scrap, Additional Finished Good {depends_on=eval:parent.purpose == "Manufacture" && doc.t_warehouse && !doc.is_finished_item; read_only_depends_on=eval:doc.bom_secondary_item} |
| bom_secondary_item | VARCHAR(140) | BOM Secondary Item {read_only=1} |
| valuation_type | VARCHAR(140) | one of: , Valuation Rate, % of Component Cost, Manual {depends_on=secondary_item_type; read_only_depends_on=eval:!doc.secondary_item_type \|\| doc.bom_secondary_item} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (24) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_2 | Section Break |  |
| col_break1 | Column Break |  |
| sec_break1 | Section Break |  |
| col_break2 | Column Break |  |
| section_break_8 | Section Break | Description |
| column_break_10 | Column Break |  |
| col_break3 | Column Break |  |
| serial_no_batch | Section Break | Serial No / Batch |
| col_break4 | Column Break |  |
| accounting | Section Break | Accounting |
| more_info | Section Break | More Information |
| col_break6 | Column Break |  |
| reference_section | Section Break | Reference |
| column_break_51 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| quantity_section | Section Break | Quantity |
| column_break_20 | Column Break |  |
| rates_section | Section Break | Rates |
| add_serial_batch_bundle | Button | Add Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_rdtg | Section Break |  |
| column_break_prps | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_entry_detail_name (name)
- INDEX ix_stock_entry_detail_s_warehouse (name, s_warehouse)
- INDEX ix_stock_entry_detail_t_warehouse (name, t_warehouse)
- INDEX ix_stock_entry_detail_item_code (name, item_code)
- INDEX ix_stock_entry_detail_item_code_search (item_code)
- INDEX ix_stock_entry_detail_uom (name, uom)
- INDEX ix_stock_entry_detail_stock_uom (name, stock_uom)
- INDEX ix_stock_entry_detail_batch_no (name, batch_no)
- INDEX ix_stock_entry_detail_batch_no_search (batch_no)
- INDEX ix_stock_entry_detail_quality_inspection (name, quality_inspection)
- INDEX ix_stock_entry_detail_expense_account (name, expense_account)
- INDEX ix_stock_entry_detail_cost_center (name, cost_center)
- INDEX ix_stock_entry_detail_actual_qty_search (actual_qty)
- INDEX ix_stock_entry_detail_bom_no (name, bom_no)
- INDEX ix_stock_entry_detail_material_request (name, material_request)
- INDEX ix_stock_entry_detail_material_request_search (material_request)
- INDEX ix_stock_entry_detail_material_request_item (name, material_request_item)
- INDEX ix_stock_entry_detail_pick_list_item (name, pick_list_item)
- INDEX ix_stock_entry_detail_pick_list_item_search (pick_list_item)
- INDEX ix_stock_entry_detail_original_item (name, original_item)
- INDEX ix_stock_entry_detail_subcontracted_item (name, subcontracted_item)
- INDEX ix_stock_entry_detail_against_stock_entry (name, against_stock_entry)
- INDEX ix_stock_entry_detail_against_stock_entry_search (against_stock_entry)
- INDEX ix_stock_entry_detail_ste_detail_search (ste_detail)
- INDEX ix_stock_entry_detail_reference_purchase_receipt (name, reference_purchase_receipt)
- INDEX ix_stock_entry_detail_reference_purchase_receipt_search (reference_purchase_receipt)
- INDEX ix_stock_entry_detail_project (name, project)
- INDEX ix_stock_entry_detail_project_search (project)
- INDEX ix_stock_entry_detail_putaway_rule (name, putaway_rule)
- INDEX ix_stock_entry_detail_job_card_item_search (job_card_item)
- INDEX ix_stock_entry_detail_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_stock_entry_detail_serial_and_batch_bundle_search (serial_and_batch_bundle)
- INDEX ix_stock_entry_detail_scio_detail_search (scio_detail)
- INDEX ix_stock_entry_detail_against_fg (name, against_fg)

---

3.76 stock_reconciliation_item

Description: Stock Reconciliation Item — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\stock_reconciliation_item\stock_reconciliation_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Other · `editable_grid`=1 · `grid_page_length`=50 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| barcode | VARCHAR(140) | Barcode {print_hide=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {columns=3; in_global_search=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; in_global_search=1; no_copy=1; print_hide=1; read_only=1} |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse {columns=3} |
| qty | DECIMAL(18,6) | Quantity {columns=2} |
| stock_uom | VARCHAR(140) | FK → uom {columns=2; fetch_from=item_code.stock_uom; read_only=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {columns=2} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1; no_copy=1} |
| current_qty | DECIMAL(18,6) | default 0 {read_only=1} |
| current_serial_no | TEXT | Current Serial No {no_copy=1; print_hide=1; read_only=1} |
| current_valuation_rate | DECIMAL(18,6) | Current Valuation Rate {read_only=1} |
| current_amount | DECIMAL(18,6) | Current Amount {read_only=1} |
| amount_difference | DECIMAL(18,6) | Amount Difference {read_only=1} |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; search_index=1} |
| allow_zero_valuation_rate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| has_item_scanned | VARCHAR(140) | Has Item Scanned {depends_on=barcode; read_only=1} |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1; search_index=1} |
| current_serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {fetch_from=item_code.item_group} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| reconcile_all_serial_batch | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.use_serial_batch_fields} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| serial_no_and_batch_section | Section Break | Serial No and Batch |
| column_break_11 | Column Break |  |
| section_break_3 | Section Break | Before reconciliation |
| column_break_9 | Column Break |  |
| section_break_14 | Section Break |  |
| quantity_difference | Read Only | Quantity Difference |
| column_break_16 | Column Break |  |
| add_serial_batch_bundle | Button | Add Serial / Batch No |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_lypk | Section Break |  |
| column_break_eefq | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_stock_reconciliation_item_name (name)
- INDEX ix_stock_reconciliation_item_item_code (name, item_code)
- INDEX ix_stock_reconciliation_item_warehouse (name, warehouse)
- INDEX ix_stock_reconciliation_item_stock_uom (name, stock_uom)
- INDEX ix_stock_reconciliation_item_batch_no (name, batch_no)
- INDEX ix_stock_reconciliation_item_batch_no_search (batch_no)
- INDEX ix_stock_reconciliation_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_stock_reconciliation_item_serial_and_batch_bundle_search (serial_and_batch_bundle)
- INDEX ix_stock_reconciliation_item_current_serial_and_batch_bundle (name, current_serial_and_batch_bundle)
- INDEX ix_stock_reconciliation_item_item_group (name, item_group)

---

3.77 uom_conversion_detail

Description: UOM Conversion Detail — child table rows embedded in parent documents. Served by the `stock` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\uom_conversion_detail\uom_conversion_detail.py`

Doc meta: `actions`=[] · `autoname`=hash · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| uom | VARCHAR(140) NOT NULL | FK → uom {oldfieldname=uom; oldfieldtype=Link} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {non_negative=1; oldfieldname=conversion_factor; oldfieldtype=Float; precision=9} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_nmeg | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_uom_conversion_detail_name (name)
- INDEX ix_uom_conversion_detail_uom (name, uom)

---

3.78 variant_field

Description: Variant Field — child table rows embedded in parent documents. Served by the `stock` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\stock\doctype\variant_field\variant_field.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| field_name | VARCHAR(140) NOT NULL | Field Name |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_variant_field_name (name)

---
