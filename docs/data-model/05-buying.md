# SECTION 5: BUYING — Data Model

> ERPNext-MERN · 19 tables (10 standalone + 9 child)

5.1 buying_settings

Description: Buying Settings — Buying module document. Served by the `buying` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\buying_settings\buying_settings.py` (+ test file)
- class members (4): validate [ported], update_supplier_naming_settings [method (not ported)], before_save [pending], check_maintain_same_rate [method (not ported)]
- module functions (5): is_rejected_material_valued, is_material_from_in_transit_warehouse, bills_rejected_quantity, get_billed_qty, get_billed_stock_qty

Doc meta: `actions`=[] · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/buying-settings · `grid_page_length`=50 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (7 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  |  | 1 |  |  |
| Accounts Manager |  |  |  | 1 |  |  |
| Stock Manager |  |  |  | 1 |  |  |
| Stock User |  |  |  | 1 |  |  |
| Purchase User |  |  |  | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supp_master_name | VARCHAR(140) | one of: Supplier Name, Naming Series, Auto Name; default Supplier Name |
| supplier_group | VARCHAR(140) | FK → supplier_group {documentation_url=https://docs.frappe.io/erpnext/buying-settings#2-default-supplier-group} |
| buying_price_list | VARCHAR(140) | FK → price_list |
| po_required | VARCHAR(140) | one of: No, Yes |
| pr_required | VARCHAR(140) | one of: No, Yes |
| maintain_same_rate | TINYINT(1) NOT NULL DEFAULT 0 | Warn or stop if Item rate is changed in Purchase Invoice or Purchase Receipt generated from a Purchase Order.; default 0 |
| allow_multiple_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| backflush_raw_materials_of_subcontract_based_on | VARCHAR(140) | one of: BOM, Material Transferred for Subcontract; default BOM {documentation_url=https://docs.frappe.io/erpnext/buying-settings#1-backflush-raw-materials-of-subcontract-based-on} |
| over_transfer_allowance | DECIMAL(18,6) | Percentage you are allowed to transfer more against the quantity ordered. For example: If you have ordered 100 units. and your Allowance is 10% then you are allowed to transfer 110 units. {depends_on=eval:doc.backflush_raw_materials_of_subcontract_based_on == "BOM"} |
| maintain_same_rate_action | VARCHAR(140) | one of: Stop, Warn; Configure the action to stop the transaction or just warn if the same rate is not maintained.; default Stop {depends_on=maintain_same_rate; mandatory_depends_on=maintain_same_rate} |
| role_to_override_stop_action | VARCHAR(140) | FK → role {depends_on=maintain_same_rate} |
| bill_for_rejected_quantity_in_purchase_invoice | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the rejected quantity is billed anywhere in the purchase cycle.; default 1 |
| disable_last_purchase_rate | TINYINT(1) NOT NULL DEFAULT 0 | Prevents the system from automatically using the rate from the last purchase transaction when creating new purchase orders or transactions.; default 0 |
| set_landed_cost_based_on_purchase_invoice_rate | TINYINT(1) NOT NULL DEFAULT 0 | Users can enable the checkbox If they want to adjust the incoming rate (set using purchase receipt) based on the purchase invoice rate.; default 0 {depends_on=eval: !doc.maintain_same_rate} |
| use_transaction_date_exchange_rate | TINYINT(1) NOT NULL DEFAULT 0 | While making a Purchase Receipt or Purchase Invoice from a Purchase Order, use the exchange rate on its posting date rather than inheriting it from the Purchase Order.; default 0 |
| blanket_order_allowance | DECIMAL(18,6) | Percentage you are allowed to order beyond the Blanket Order quantity.; default 0 |
| auto_create_subcontracting_order | TINYINT(1) NOT NULL DEFAULT 0 | Subcontracting Order (Draft) will be auto-created on submission of Purchase Order.; default 0 |
| auto_create_purchase_receipt | TINYINT(1) NOT NULL DEFAULT 0 | Purchase Receipt (Draft) will be auto-created on submission of Subcontracting Receipt.; default 0 |
| project_update_frequency | VARCHAR(140) | one of: Each Transaction, Manual; default Each Transaction |
| allow_zero_qty_in_purchase_order | TINYINT(1) NOT NULL DEFAULT 0 | Allows users to submit Purchase Orders with zero quantity. Useful when rates are fixed but the quantities are not. Eg. Rate Contracts.; default 0 |
| allow_zero_qty_in_request_for_quotation | TINYINT(1) NOT NULL DEFAULT 0 | Allows users to submit Request for Quotations with zero quantity. Useful when rates are fixed but the quantities are not. Eg. Rate Contracts.; default 0 |
| allow_zero_qty_in_supplier_quotation | TINYINT(1) NOT NULL DEFAULT 0 | Allows users to submit Supplier Quotations with zero quantity. Useful when rates are fixed but the quantities are not. Eg. Rate Contracts.; default 0 |
| set_valuation_rate_for_rejected_materials | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the system will generate an accounting entry for material rejected anywhere in the purchase cycle.; default 0 {depends_on=bill_for_rejected_quantity_in_purchase_invoice} |
| fixed_email | VARCHAR(140) | FK → email_account; If set, the system does not use the user's Email or the standard outgoing Email account for sending request for quotations. {link_filters=[["Email Account","enable_outgoing","=",1]]} |
| validate_consumed_qty | TINYINT(1) NOT NULL DEFAULT 0 | Raw materials consumed qty will be validated based on FG BOM required qty; default 0 {depends_on=eval:doc.backflush_raw_materials_of_subcontract_based_on == "Material Transferred for Subcontract"} |
| allow_negative_rates_for_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| naming_series_details | TEXT | Naming Series options {is_virtual=1} |
| over_order_allowance | DECIMAL(18,6) | The percentage by which you are allowed to order more on a Purchase Order than the quantity requested on the originating Material Request. For example, if the Material Request has 100 units and the allowance is 10%, you can order up to 110 units |
| load_supplier_overview | TINYINT(1) NOT NULL DEFAULT 0 | When off, the Overview tab on a supplier shows a Load Overview button and loads only when clicked.; default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (19) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| subcontract | Tab Break | Subcontracting Settings |
| supplier_and_price_defaults_section | Tab Break | Defaults |
| column_break_4 | Column Break |  |
| transaction_settings_section | Tab Break | Transaction Settings |
| section_break_xcug | Section Break |  |
| column_break_fcyl | Column Break |  |
| request_for_quotation_tab | Tab Break | Request for Quotation |
| supplier_defaults_section | Section Break | Supplier Defaults |
| section_break_vwgg | Section Break |  |
| blanket_order_section | Section Break | Blanket Orders |
| zero_quantity_line_items_section | Section Break | Zero-Quantity Line Items |
| purchase_invoice_settings_section | Section Break | Purchase Invoice Settings |
| column_break_lwxs | Column Break |  |
| pricing_tab | Tab Break | Pricing |
| document_naming_tab | Tab Break | Document Naming |
| configure | Button | Configure Series |
| transaction_naming_html | HTML |  |
| column_break_kdcm | Column Break |  |
| supplier_overview_section | Section Break | Supplier Overview |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_buying_settings_name (name)
- INDEX ix_buying_settings_supplier_group (name, supplier_group)
- INDEX ix_buying_settings_buying_price_list (name, buying_price_list)
- INDEX ix_buying_settings_role_to_override_stop_action (name, role_to_override_stop_action)
- INDEX ix_buying_settings_fixed_email (name, fixed_email)

---

5.2 purchase_order

Description: Purchase Order — An order you place with a supplier.. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\purchase_order\purchase_order.py` (+ test file)
- class members (32): __init__ [method (not ported)], onload [pending], before_validate [pending], validate [ported], set_last_purchase_rate [method (not ported)], set_has_unit_price_items [method (not ported)], validate_with_previous_doc [method (not ported)], validate_maintain_same_rate [method (not ported)], validate_supplier [method (not ported)], validate_minimum_order_qty [method (not ported)], warn_marginal_min_order_qty [method (not ported)], get_schedule_dates [method (not ported)], get_last_purchase_rate [method (not ported)], update_ordered_qty [method (not ported)], update_status [method (not ported)], on_item_close_status_change [method (not ported)], is_item_closable [method (not ported)], validate_item_close [method (not ported)], update_prevdoc_status [method (not ported)], on_submit [pending], on_cancel [pending], update_status_updater [method (not ported)], get_sales_order_status_updater [method (not ported)], update_status_updater_if_from_pp [method (not ported)], update_dropship_received_qty [method (not ported)], is_against_so [method (not ported)], is_against_pp [method (not ported)], update_receiving_percentage [method (not ported)], set_service_items_for_finished_goods [method (not ported)], can_update_items [method (not ported)], has_pending_receivable_qty [method (not ported)], update_ordered_qty_in_so_for_removed_items [method (not ported)]
- whitelisted server methods (2): close_or_unclose_purchase_orders, update_status
- module functions (2): item_last_purchase_rate, get_list_context

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=An order you place with a supplier. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/purchase-order · `grid_page_length`=50 · `icon`=shopping-cart · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, transaction_date, supplier, grand_total · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=supplier · `title_field`=supplier_name · `track_changes`=1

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
| naming_series | VARCHAR(140) NOT NULL | one of: PUR-ORD-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {bold=1; in_standard_filter=1; oldfieldname=supplier; oldfieldtype=Link; print_hide=1; search_index=1} |
| supplier_name | VARCHAR(140) | Supplier Name {bold=1; fetch_from=supplier.supplier_name; in_global_search=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1} |
| transaction_date | DATE NOT NULL | default Today {oldfieldname=transaction_date; oldfieldtype=Date; search_index=1} |
| schedule_date | DATE | Required By {allow_on_submit=1; in_import_template=1} |
| order_confirmation_no | VARCHAR(140) | Order Confirmation No {allow_on_submit=1; depends_on=eval:doc.docstatus===1} |
| order_confirmation_date | DATE | Order Confirmation Date {allow_on_submit=1; depends_on=eval:doc.order_confirmation_no} |
| amended_from | VARCHAR(140) | FK → purchase_order {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1} |
| customer | VARCHAR(140) | FK → customer {read_only=1} |
| customer_name | VARCHAR(140) | Customer Name {bold=1; print_hide=1; read_only=1} |
| customer_contact_person | VARCHAR(140) | FK → contact |
| customer_contact_display | TEXT | Customer Contact {print_hide=1} |
| customer_contact_mobile | TEXT | Customer Mobile No {print_hide=1} |
| customer_contact_email | TEXT | Customer Contact Email {print_hide=1} |
| supplier_address | VARCHAR(140) | FK → address {print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| address_display | TEXT | Supplier Address Details {read_only=1} |
| contact_display | TEXT | Contact Name {read_only=1} |
| contact_mobile | TEXT | Contact Mobile No {read_only=1} |
| contact_email | TEXT | Contact Email {print_hide=1; read_only=1} |
| shipping_address | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address_display | TEXT | Shipping Address Details {print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1; read_only_depends_on=eval:doc.inter_company_order_reference} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Exchange Rate {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {print_hide=1} |
| price_list_currency | VARCHAR(140) | FK → currency {print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) | Price List Exchange Rate {precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {permlevel=1; print_hide=1} |
| set_warehouse | VARCHAR(140) | FK → warehouse {print_hide=1} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| supplier_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:doc.is_subcontracted; ignore_user_permissions=1} |
| scan_barcode | VARCHAR(140) | Scan Barcode |
| items | Table | Child rows → `purchase_order_item` {allow_bulk_edit=1; oldfieldname=po_details; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) | Net Total (Company Currency) {no_copy=1; oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {oldfieldname=net_total_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {depends_on=total_net_weight; print_hide=1; read_only=1} |
| taxes_and_charges | VARCHAR(140) | FK → purchase_taxes_and_charges_template {oldfieldname=purchase_other_charges; oldfieldtype=Link; print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule {print_hide=1} |
| taxes | Table | Child rows → `purchase_taxes_and_charges` {oldfieldname=purchase_tax_details; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added (Company Currency) {depends_on=base_taxes_and_charges_added; oldfieldname=other_charges_added; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted (Company Currency) {depends_on=base_taxes_and_charges_deducted; oldfieldname=other_charges_deducted; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {depends_on=base_total_taxes_and_charges; no_copy=1; oldfieldname=total_tax; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added {depends_on=taxes_and_charges_added; oldfieldname=other_charges_added_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted {depends_on=taxes_and_charges_deducted; oldfieldname=other_charges_deducted_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total {no_copy=1; oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total {oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total_import; oldfieldtype=Currency; read_only=1} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {read_only=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words_import; oldfieldtype=Data; print_hide=1; read_only=1} |
| advance_paid | DECIMAL(18,6) | Advance Paid (Company Currency) {no_copy=1; print_hide=1; read_only=1} |
| payment_terms_template | VARCHAR(140) | FK → payment_terms_template |
| payment_schedule | Table | Child rows → `payment_schedule` {no_copy=1; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions {oldfieldname=terms; oldfieldtype=Text Editor} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, On Hold, To Pay, To Receive and Bill, To Bill, To Receive, Completed, Cancelled, Closed, Delivered; default Draft {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; read_only=1; search_index=1} |
| ref_sq | VARCHAR(140) | FK → supplier_quotation {no_copy=1; oldfieldname=ref_sq; oldfieldtype=Data; print_hide=1; read_only=1} |
| party_account_currency | VARCHAR(140) | FK → currency {no_copy=1; print_hide=1; read_only=1} |
| inter_company_order_reference | VARCHAR(140) | FK → sales_order {no_copy=1; read_only=1; search_index=1} |
| remarks | TEXT | Remarks {no_copy=1; print_hide=1} |
| per_received | DECIMAL(18,6) | % Received {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| per_billed | DECIMAL(18,6) | % Billed {depends_on=eval:!doc.__islocal; no_copy=1; print_hide=1; read_only=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| language | VARCHAR(140) | Print Language {print_hide=1} |
| from_date | DATE | From Date {allow_on_submit=1; no_copy=1; print_hide=1} |
| to_date | DATE | To Date {allow_on_submit=1; no_copy=1; print_hide=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category |
| set_reserve_warehouse | VARCHAR(140) | FK → warehouse {depends_on=supplied_items} |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address Details {read_only=1} |
| is_internal_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=supplier.is_internal_supplier; read_only=1} |
| represents_company | VARCHAR(140) | FK → company {fetch_from=supplier.represents_company; ignore_user_permissions=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| set_from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=is_internal_supplier; ignore_user_permissions=1} |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| advance_payment_status | VARCHAR(140) | one of: Not Initiated, Initiated, Partially Paid, Fully Paid {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1} |
| has_unit_price_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| dispatch_address | VARCHAR(140) | FK → address {print_hide=1} |
| dispatch_address_display | TEXT | Dispatch Address Details {print_hide=1; read_only=1} |
| supplier_group | VARCHAR(140) | FK → supplier_group {print_hide=1} |
| last_scanned_warehouse | VARCHAR(140) | Last Scanned Warehouse {depends_on=eval: doc.last_scanned_warehouse; is_virtual=1} |
| mps | VARCHAR(140) | FK → master_production_schedule {read_only=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1} |
| transaction_time | TIME | default Now {depends_on=is_internal_supplier; mandatory_depends_on=is_internal_supplier} |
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
| column_break1 | Column Break |  |
| drop_ship | Tab Break | Drop Ship |
| column_break_19 | Column Break |  |
| section_addresses | Section Break | Supplier Address |
| col_break_address | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| cb_price_list | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| section_break_48 | Section Break | Pricing Rules |
| sb_last_purchase | Section Break |  |
| column_break_26 | Column Break |  |
| taxes_section | Section Break | Taxes and Charges |
| column_break_50 | Column Break |  |
| section_break_52 | Section Break |  |
| sec_tax_breakup | Section Break | Tax Breakup |
| totals | Section Break | fa fa-money |
| column_break_39 | Column Break |  |
| discount_section | Section Break | Additional Discount |
| column_break_45 | Column Break |  |
| totals_section | Section Break | Totals |
| column_break4 | Column Break |  |
| payment_schedule_section | Section Break | Payment Terms |
| terms_section_break | Section Break | Terms & Conditions |
| column_break_74 | Column Break |  |
| column_break5 | Section Break | Printing Settings |
| column_break_86 | Column Break |  |
| column_break_97 | Column Break |  |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| tracking_section | Section Break | Order Status |
| column_break_75 | Column Break |  |
| before_items_section | Section Break |  |
| items_col_break | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions  |
| dimension_col_break | Column Break |  |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| column_break_7 | Column Break |  |
| column_break_40 | Column Break |  |
| column_break_53 | Column Break |  |
| address_and_contact_tab | Tab Break | Address & Contact |
| company_billing_address_section | Section Break | Company Billing Address |
| additional_info_section | Section Break | Additional Info |
| column_break_99 | Column Break |  |
| column_break_103 | Column Break |  |
| shipping_address_section | Section Break | Shipping Address |
| connections_tab | Tab Break | Connections |
| column_break_jkoz | Column Break |  |
| base_totals_section | Section Break | Totals (Company Currency) |
| section_break_tnkm | Section Break |  |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_order_name (name)
- INDEX ix_purchase_order_supplier (name, supplier)
- INDEX ix_purchase_order_supplier_search (supplier)
- INDEX ix_purchase_order_company (name, company)
- INDEX ix_purchase_order_transaction_date_search (transaction_date)
- INDEX ix_purchase_order_amended_from (name, amended_from)
- INDEX ix_purchase_order_customer (name, customer)
- INDEX ix_purchase_order_customer_contact_person (name, customer_contact_person)
- INDEX ix_purchase_order_supplier_address (name, supplier_address)
- INDEX ix_purchase_order_contact_person (name, contact_person)
- INDEX ix_purchase_order_shipping_address (name, shipping_address)
- INDEX ix_purchase_order_currency (name, currency)
- INDEX ix_purchase_order_buying_price_list (name, buying_price_list)
- INDEX ix_purchase_order_price_list_currency (name, price_list_currency)
- INDEX ix_purchase_order_set_warehouse (name, set_warehouse)
- INDEX ix_purchase_order_supplier_warehouse (name, supplier_warehouse)
- INDEX ix_purchase_order_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_purchase_order_shipping_rule (name, shipping_rule)
- INDEX ix_purchase_order_payment_terms_template (name, payment_terms_template)
- INDEX ix_purchase_order_tc_name (name, tc_name)
- INDEX ix_purchase_order_status_search (status)
- INDEX ix_purchase_order_ref_sq (name, ref_sq)
- INDEX ix_purchase_order_party_account_currency (name, party_account_currency)
- INDEX ix_purchase_order_inter_company_order_reference (name, inter_company_order_reference)
- INDEX ix_purchase_order_inter_company_order_reference_search (inter_company_order_reference)
- INDEX ix_purchase_order_letter_head (name, letter_head)
- INDEX ix_purchase_order_select_print_heading (name, select_print_heading)
- INDEX ix_purchase_order_auto_repeat (name, auto_repeat)
- INDEX ix_purchase_order_tax_category (name, tax_category)
- INDEX ix_purchase_order_set_reserve_warehouse (name, set_reserve_warehouse)
- INDEX ix_purchase_order_billing_address (name, billing_address)
- INDEX ix_purchase_order_represents_company (name, represents_company)
- INDEX ix_purchase_order_cost_center (name, cost_center)
- INDEX ix_purchase_order_project (name, project)
- INDEX ix_purchase_order_set_from_warehouse (name, set_from_warehouse)
- INDEX ix_purchase_order_incoterm (name, incoterm)
- INDEX ix_purchase_order_dispatch_address (name, dispatch_address)
- INDEX ix_purchase_order_supplier_group (name, supplier_group)
- INDEX ix_purchase_order_mps (name, mps)

---

5.3 request_for_quotation

Description: Request for Quotation — Ask suppliers for prices on the items you need.. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\request_for_quotation\request_for_quotation.py` (+ test file)
- class members (26): before_validate [pending], validate [ported], set_missing_item_names [method (not ported)], set_has_unit_price_items [method (not ported)], set_data_for_supplier [method (not ported)], validate_with_previous_doc [method (not ported)], validate_duplicate_supplier [method (not ported)], validate_supplier_list [method (not ported)], set_contact_and_email_id [method (not ported)], clear_previous_supplier_contact [method (not ported)], validate_email_id [method (not ported)], on_submit [pending], before_print [pending], on_cancel [pending], get_supplier_email_preview [method (not ported)], send_to_supplier [method (not ported)], get_link [method (not ported)], update_supplier_part_no [method (not ported)], update_supplier_contact [method (not ported)], link_supplier_contact [method (not ported)], update_user_in_supplier [method (not ported)], create_user [method (not ported)], supplier_rfq_mail [method (not ported)], send_email [method (not ported)], get_attachments [method (not ported)], update_rfq_supplier_status [method (not ported)]
- whitelisted server methods (3): send_supplier_emails, get_pdf, get_supplier_tag
- module functions (4): can_link_portal_user, get_list_context, get_supplier_part_nos, get_rfq_containing_supplier

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=Ask suppliers for prices on the items you need. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/request-for-quotation · `grid_page_length`=50 · `icon`=file-question-mark · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, transaction_date · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=company

Permissions (6 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 |  | 1 |  |
| Stock User |  |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |
| Purchase Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |
| All |  |  |  |  |  |  | 1 |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: PUR-RFQ-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| company | VARCHAR(140) NOT NULL | FK → company {oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; search_index=1} |
| vendor | VARCHAR(140) | FK → supplier; For individual supplier {in_standard_filter=1; no_copy=1; read_only=1} |
| transaction_date | DATE NOT NULL | default Today {in_standard_filter=1; oldfieldname=transaction_date; oldfieldtype=Date; search_index=1} |
| suppliers | Table | Child rows → `request_for_quotation_supplier` {print_hide=1} |
| items | Table | Child rows → `request_for_quotation_item` {oldfieldname=po_details; oldfieldtype=Table} |
| email_template | VARCHAR(140) | FK → email_template {print_hide=1} |
| message_for_supplier | TEXT | default Please supply the specified items at the best possible rates {allow_on_submit=1; depends_on=eval:doc.use_html == 0; mandatory_depends_on=eval:doc.use_html == 0; print_hide=1} |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions {oldfieldname=terms; oldfieldtype=Text Editor} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| opportunity | VARCHAR(140) | FK → opportunity {print_hide=1; read_only=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Submitted, Cancelled {in_standard_filter=1; no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; read_only=1; search_index=1} |
| amended_from | VARCHAR(140) | FK → request_for_quotation {no_copy=1; print_hide=1; read_only=1} |
| schedule_date | DATE | Required Date |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| send_attached_files | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, all files attached to this document will be attached to each email; default 1 |
| send_document_print | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, a print of this document will be attached to each email; default 0 {print_hide=1} |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address Details {read_only=1} |
| has_unit_price_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| subject | VARCHAR(140) NOT NULL | default Request for Quotation {not_nullable=1} |
| mfs_html | TEXT | Message for Supplier {allow_on_submit=1; depends_on=eval:doc.use_html == 1; mandatory_depends_on=eval:doc.use_html == 1; print_hide=1} |
| use_html | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| shipping_address | VARCHAR(140) | FK → address |
| shipping_address_display | TEXT | Shipping Address Details {read_only=1} |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (13) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break1 | Column Break |  |
| suppliers_section | Section Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| supplier_response_section | Section Break | Email Details |
| terms_section_break | Section Break | Terms and Conditions |
| printing_settings | Section Break | Printing Settings |
| more_info | Section Break | More Information |
| col_break_email_1 | Column Break |  |
| preview | Button | Preview Email |
| sec_break_email_2 | Section Break |  |
| html_llwp | HTML | <p>In your <b>Email Template</b>, you can use the following special variables: </p> <ul>         <li>             <code>{{ update_password_link }}</code>: A link where your supplier can set a new password to log into your portal.         </li>         <li>             <code>{{ portal_link }}</code>: A link to this RFQ in your supplier portal.         </li>         <li>             <code>{{ supplier_name }}</code>: The company name of your supplier.         </li>         <li>             <code>{{ contact.salutation }} {{ contact.last_name }}</code>: The contact person of your supplier.         </li><li>             <code>{{ user_fullname }}</code>: Your full name.         </li>     </ul> <p></p> <p>Apart from these, you can access all values in this RFQ, like <code>{{ message_for_supplier }}</code> or <code>{{ terms }}</code>.</p> |
| address_and_contact_tab | Tab Break | Address & Contact |
| column_break_czul | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_request_for_quotation_name (name)
- INDEX ix_request_for_quotation_company (name, company)
- INDEX ix_request_for_quotation_company_search (company)
- INDEX ix_request_for_quotation_vendor (name, vendor)
- INDEX ix_request_for_quotation_transaction_date_search (transaction_date)
- INDEX ix_request_for_quotation_email_template (name, email_template)
- INDEX ix_request_for_quotation_tc_name (name, tc_name)
- INDEX ix_request_for_quotation_select_print_heading (name, select_print_heading)
- INDEX ix_request_for_quotation_letter_head (name, letter_head)
- INDEX ix_request_for_quotation_opportunity (name, opportunity)
- INDEX ix_request_for_quotation_status_search (status)
- INDEX ix_request_for_quotation_amended_from (name, amended_from)
- INDEX ix_request_for_quotation_incoterm (name, incoterm)
- INDEX ix_request_for_quotation_billing_address (name, billing_address)
- INDEX ix_request_for_quotation_shipping_address (name, shipping_address)

---

5.4 supplier

Description: Supplier — A company or person you buy goods or services from.. Served by the `buying` microservice. Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier\supplier.py` (+ test file)
- class members (18): onload [pending], before_save [pending], is_blocked_for [method (not ported)], load_dashboard_info [method (not ported)], autoname [pending], on_update [pending], add_role_for_user [method (not ported)], _add_supplier_role [method (not ported)], validate [ported], validate_supplier_group [method (not ported)], validate_primary_contact_and_address [method (not ported)], get_supplier_group_details [method (not ported)], validate_internal_supplier [method (not ported)], create_primary_contact [method (not ported)], create_primary_address [method (not ported)], on_trash [pending], before_rename [pending], after_rename [pending]
- module functions (1): get_supplier_primary

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=A company or person you buy goods or services from. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/supplier · `grid_page_length`=50 · `icon`=truck · `image_field`=image · `links`=[{"group":"Allowed Items","link_doctype":"Party Specific Item","link_fieldname":"party"}] · `naming_rule`=By "Naming Series" field · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=supplier_group, alias · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `title_field`=supplier_name · `track_changes`=1

Permissions (14 rows):

| Role | email | print | read | report | write | create | delete | export | import | share | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase User | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock User |  |  | 1 |  |  |  |  |  |  |  |  |  |
| Stock Manager | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Accounts User |  |  | 1 |  |  |  |  |  |  |  |  |  |
| Accounts Manager | 1 | 1 | 1 | 1 |  |  |  |  |  |  |  |  |
| Purchase Master Manager |  |  | 1 |  | 1 |  |  |  |  |  | 1 |  |
| Delivery Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Delivery User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Quality Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Sales Master Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Website Manager |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: SUP-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; set_only_once=1} |
| supplier_name | VARCHAR(140) NOT NULL | Supplier Name {bold=1; in_global_search=1; no_copy=1; oldfieldname=supplier_name; oldfieldtype=Data} |
| country | VARCHAR(140) | FK → country {in_import_template=1} |
| default_bank_account | VARCHAR(140) | FK → bank_account |
| tax_id | VARCHAR(140) | Supplier's tax identification number (e.g. PAN, VAT, GST) {in_global_search=1; in_import_template=1} |
| tax_category | VARCHAR(140) | FK → tax_category; Determines which tax rules apply to this supplier {in_import_template=1} |
| tax_withholding_category | VARCHAR(140) | FK → tax_withholding_category; TDS / withholding tax category applied when paying this supplier {in_import_template=1} |
| is_transporter | TINYINT(1) NOT NULL DEFAULT 0 | Enable to make this supplier selectable as a transporter on Delivery Notes and Stock Entries; default 0 |
| is_internal_supplier | TINYINT(1) NOT NULL DEFAULT 0 | Used for inter-company transactions; default 0 {show_description_on_click=1} |
| represents_company | VARCHAR(140) | FK → company; Select the related company that this Supplier represents for inter-company transactions. {depends_on=is_internal_supplier; ignore_user_permissions=1; show_description_on_click=1} |
| image | VARCHAR(500) | Image {no_copy=1; print_hide=1} |
| supplier_group | VARCHAR(140) | FK → supplier_group {in_import_template=1; in_standard_filter=1; link_filters=[["Supplier Group","is_group","=",0]]; oldfieldname=supplier_type; oldfieldtype=Link} |
| supplier_type | VARCHAR(140) NOT NULL | one of: Company, Individual, Partnership; default Company |
| language | VARCHAR(140) | FK → language |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | Disabled suppliers are hidden from selection in new transactions but remain in historical records; default 0 {bold=1} |
| warn_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| warn_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| prevent_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| prevent_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| companies | Table | Child rows → `allowed_to_transact_with` {depends_on=represents_company} |
| default_currency | VARCHAR(140) | FK → currency {ignore_user_permissions=1; in_import_template=1; no_copy=1} |
| default_price_list | VARCHAR(140) | FK → price_list {ignore_user_permissions=1; in_import_template=1} |
| payment_terms | VARCHAR(140) | FK → payment_terms_template {in_import_template=1} |
| on_hold | TINYINT(1) NOT NULL DEFAULT 0 | When enabled, transactions with this supplier will be blocked based on the Hold Type below; default 0 {show_description_on_click=1} |
| hold_type | VARCHAR(140) | one of: All, Invoices, Payments; default All {depends_on=eval:doc.on_hold} |
| release_date | DATE | Leave blank if the Supplier is blocked indefinitely {depends_on=eval:doc.on_hold} |
| accounts | Table | Child rows → `party_account` |
| website | VARCHAR(140) | Website {oldfieldname=website; oldfieldtype=Data} |
| supplier_details | TEXT | General information about your Supplier {oldfieldname=supplier_details; oldfieldtype=Code} |
| is_frozen | TINYINT(1) NOT NULL DEFAULT 0 | Frozen suppliers block new transactions and ledger entries until unfrozen. Only users with the role set in Company's "Roles Allowed to Set and Edit Frozen Account Entries" can transact.; default 0 |
| allow_purchase_invoice_creation_without_purchase_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allow_purchase_invoice_creation_without_purchase_receipt | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| supplier_primary_contact | VARCHAR(140) | FK → contact; Reselect, if the chosen contact is edited after save {no_copy=1; show_on_timeline=1} |
| primary_address | TEXT | Primary Address Preview {no_copy=1; read_only=1} |
| supplier_primary_address | VARCHAR(140) | FK → address; Reselect, if the chosen address is edited after save {no_copy=1; show_on_timeline=1} |
| restrict_to_companies | TINYINT(1) NOT NULL DEFAULT 0 | If checked, this Supplier is only available for transactions in the companies listed below.; default 0 {permlevel=1} |
| allowed_companies | Table MultiSelect | Child rows → `company_restriction` {depends_on=eval:doc.restrict_to_companies; mandatory_depends_on=eval:doc.restrict_to_companies; permlevel=1} |
| portal_users | Table | Child rows → `portal_user` |
| customer_numbers | Table | Child rows → `customer_number_at_supplier` |
| tax_withholding_group | VARCHAR(140) | FK → tax_withholding_group; Used to pick the correct rate row inside the Tax Withholding Category for this supplier (e.g. Company vs Individual rates) |
| gender | VARCHAR(140) | FK → gender {depends_on=eval:doc.supplier_type == 'Individual'} |
| alias | VARCHAR(140) | unique {in_global_search=1; no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (40) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| overview_tab | Tab Break | Overview |
| overview_html | HTML | Overview HTML |
| details_tab | Tab Break | Details |
| column_break0 | Column Break |  |
| column_break_10 | Column Break |  |
| address_contacts | Section Break | Address and Contacts |
| address_html | HTML | Address HTML |
| column_break1 | Column Break |  |
| contact_html | HTML | Contact HTML |
| column_break2 | Section Break | More Information |
| column_break_30 | Column Break |  |
| primary_address_and_contact_detail_section | Section Break | Primary Address and Contact |
| mobile_no | Read Only | Mobile No |
| email_id | Read Only | Email ID |
| dashboard_tab | Tab Break | Connections |
| items_tab | Tab Break | Items |
| frequently_bought_html | HTML | Frequently Bought HTML |
| party_specific_items_section | Section Break |  |
| party_specific_items_html | HTML | Party Specific Items HTML |
| settings_tab | Tab Break | Settings |
| company_restrictions_section | Section Break | Company Restrictions |
| contact_and_address_tab | Tab Break | Address & Contact |
| accounting_tab | Tab Break | Accounting |
| defaults_section | Section Break | Defaults |
| tax_tab | Tab Break | Tax |
| internal_supplier_section | Section Break | Internal Supplier Details |
| column_break_16 | Column Break |  |
| column_break_27 | Column Break |  |
| column_break_54 | Column Break |  |
| block_supplier_section | Section Break | Block Supplier |
| default_accounts_section | Section Break | Default Accounts |
| portal_users_tab | Tab Break | Portal Users |
| column_break_mglr | Column Break |  |
| rfq_and_purchase_order_settings_section | Section Break | RFQ and Purchase Order Settings |
| column_break_oxjw | Column Break |  |
| taxation_section | Section Break | Tax Identification |
| invoice_settings_section | Section Break |  |
| more_info_tab | Tab Break | More Info |
| section_break_jqla | Section Break |  |
| section_break_pgad | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_name (name)
- INDEX ix_supplier_country (name, country)
- INDEX ix_supplier_default_bank_account (name, default_bank_account)
- INDEX ix_supplier_tax_category (name, tax_category)
- INDEX ix_supplier_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_supplier_represents_company (name, represents_company)
- INDEX ix_supplier_supplier_group (name, supplier_group)
- INDEX ix_supplier_language (name, language)
- INDEX ix_supplier_default_currency (name, default_currency)
- INDEX ix_supplier_default_price_list (name, default_price_list)
- INDEX ix_supplier_payment_terms (name, payment_terms)
- INDEX ix_supplier_supplier_primary_contact (name, supplier_primary_contact)
- INDEX ix_supplier_supplier_primary_address (name, supplier_primary_address)
- INDEX ix_supplier_tax_withholding_group (name, tax_withholding_group)
- INDEX ix_supplier_gender (name, gender)
- UNIQUE INDEX uq_supplier_alias (alias)

---

5.5 supplier_quotation

Description: Supplier Quotation — Prices a supplier offered you.. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_quotation\supplier_quotation.py` (+ test file)
- class members (13): before_validate [pending], validate [ported], on_submit [pending], on_cancel [pending], on_trash [pending], set_has_unit_price_items [method (not ported)], validate_with_previous_doc [method (not ported)], validate_valid_till [method (not ported)], get_ordered_status [method (not ported)], is_fully_ordered [method (not ported)], is_partially_ordered [method (not ported)], get_request_for_quotations [method (not ported)], update_rfq_supplier_status [method (not ported)]
- module functions (2): get_list_context, set_expired_status

Doc meta: `actions`=[] · `allow_auto_repeat`=1 · `allow_import`=1 · `autoname`=naming_series: · `description`=Prices a supplier offered you. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/supplier-quotation · `enable_upload_first_workflow`=1 · `grid_page_length`=50 · `icon`=file-text · `is_submittable`=1 · `link_display_mode`=Search · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=status, transaction_date, supplier,grand_total · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `timeline_field`=supplier · `title_field`=supplier_name

Permissions (7 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | permlevel | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Purchase User | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| Stock User |  |  |  |  | 1 | 1 | 1 | 1 |  |  |  |  |  |
| Purchase Manager |  |  |  |  |  |  | 1 |  |  |  | 1 | 1 |  |
| Maintenance Manager |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Maintenance User |  |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title {allow_on_submit=1; no_copy=1; print_hide=1; report_hide=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: PUR-SQTN-.YYYY.- {no_copy=1; oldfieldname=naming_series; oldfieldtype=Select; print_hide=1; set_only_once=1} |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {bold=1; in_standard_filter=1; oldfieldname=supplier; oldfieldtype=Link; print_hide=1; search_index=1} |
| supplier_name | VARCHAR(140) | Supplier Name {bold=1; fetch_from=supplier.supplier_name; in_global_search=1; read_only=1} |
| transaction_date | DATE NOT NULL | default Today {oldfieldname=transaction_date; oldfieldtype=Date; search_index=1} |
| amended_from | VARCHAR(140) | FK → supplier_quotation {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; oldfieldname=company; oldfieldtype=Link; print_hide=1; remember_last_selected_value=1; search_index=1} |
| supplier_address | VARCHAR(140) | FK → address {print_hide=1} |
| contact_person | VARCHAR(140) | FK → contact {print_hide=1} |
| address_display | TEXT | Address {read_only=1} |
| contact_display | TEXT | Contact {read_only=1} |
| contact_mobile | TEXT | Mobile No {read_only=1} |
| contact_email | VARCHAR(140) | Contact Email {print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {oldfieldname=currency; oldfieldtype=Select; print_hide=1} |
| conversion_rate | DECIMAL(18,6) NOT NULL | Exchange Rate {oldfieldname=conversion_rate; oldfieldtype=Currency; precision=9; print_hide=1} |
| buying_price_list | VARCHAR(140) | FK → price_list {print_hide=1} |
| price_list_currency | VARCHAR(140) | FK → currency {depends_on=buying_price_list; print_hide=1; read_only=1} |
| plc_conversion_rate | DECIMAL(18,6) | Price List Exchange Rate {depends_on=buying_price_list; precision=9; print_hide=1} |
| ignore_pricing_rule | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; permlevel=1; print_hide=1} |
| items | Table | Child rows → `supplier_quotation_item` {allow_bulk_edit=1; oldfieldname=po_details; oldfieldtype=Table} |
| pricing_rules | Table | Child rows → `pricing_rule_detail` {read_only=1} |
| total_qty | DECIMAL(18,6) | Total Quantity {read_only=1} |
| base_total | DECIMAL(18,6) | Total (Company Currency) {print_hide=1; read_only=1} |
| base_net_total | DECIMAL(18,6) | Net Total (Company Currency) {no_copy=1; oldfieldname=net_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total | DECIMAL(18,6) | Total {read_only=1} |
| net_total | DECIMAL(18,6) | Net Total {oldfieldname=net_total_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_net_weight | DECIMAL(18,6) | Total Net Weight {print_hide=1; read_only=1} |
| tax_category | VARCHAR(140) | FK → tax_category {print_hide=1} |
| shipping_rule | VARCHAR(140) | FK → shipping_rule |
| taxes_and_charges | VARCHAR(140) | FK → purchase_taxes_and_charges_template {no_copy=1; oldfieldname=purchase_other_charges; oldfieldtype=Link; print_hide=1} |
| taxes | Table | Child rows → `purchase_taxes_and_charges` {oldfieldname=purchase_tax_details; oldfieldtype=Table} |
| other_charges_calculation | TEXT | Taxes and Charges Calculation {no_copy=1; oldfieldtype=HTML; print_hide=1; read_only=1} |
| base_taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added (Company Currency) {oldfieldname=other_charges_added; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted (Company Currency) {oldfieldname=other_charges_deducted; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges (Company Currency) {no_copy=1; oldfieldname=total_tax; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_added | DECIMAL(18,6) | Taxes and Charges Added {oldfieldname=other_charges_added_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| taxes_and_charges_deducted | DECIMAL(18,6) | Taxes and Charges Deducted {oldfieldname=other_charges_deducted_import; oldfieldtype=Currency; print_hide=1; read_only=1} |
| total_taxes_and_charges | DECIMAL(18,6) | Total Taxes and Charges {print_hide=1; read_only=1} |
| apply_discount_on | VARCHAR(140) | one of: , Grand Total, Net Total; default Grand Total {print_hide=1} |
| base_discount_amount | DECIMAL(18,6) | Additional Discount Amount (Company Currency) {print_hide=1; read_only=1} |
| additional_discount_percentage | DECIMAL(18,6) | Additional Discount Percentage {print_hide=1} |
| discount_amount | DECIMAL(18,6) | Additional Discount Amount {print_hide=1} |
| base_grand_total | DECIMAL(18,6) | Grand Total (Company Currency) {no_copy=1; oldfieldname=grand_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| base_rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment (Company Currency {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| base_in_words | VARCHAR(140) | In Words (Company Currency) {length=240; oldfieldname=in_words; oldfieldtype=Data; print_hide=1; read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total (Company Currency) {oldfieldname=rounded_total; oldfieldtype=Currency; print_hide=1; read_only=1} |
| grand_total | DECIMAL(18,6) | Grand Total {oldfieldname=grand_total_import; oldfieldtype=Currency; read_only=1} |
| rounding_adjustment | DECIMAL(18,6) | Rounding Adjustment {depends_on=eval:!doc.disable_rounded_total; no_copy=1; print_hide=1; read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {read_only=1} |
| in_words | VARCHAR(140) | In Words {length=240; oldfieldname=in_words_import; oldfieldtype=Data; print_hide=1; read_only=1} |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| tc_name | VARCHAR(140) | FK → terms_and_conditions {oldfieldname=tc_name; oldfieldtype=Link; print_hide=1} |
| terms | TEXT | Terms and Conditions {oldfieldname=terms; oldfieldtype=Text Editor} |
| select_print_heading | VARCHAR(140) | FK → print_heading {allow_on_submit=1; no_copy=1; oldfieldname=select_print_heading; oldfieldtype=Link; print_hide=1; report_hide=1} |
| group_same_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; print_hide=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; oldfieldname=letter_head; oldfieldtype=Select; print_hide=1} |
| language | VARCHAR(140) | Print Language {print_hide=1; read_only=1} |
| auto_repeat | VARCHAR(140) | FK → auto_repeat {no_copy=1; print_hide=1; read_only=1} |
| status | VARCHAR(140) NOT NULL | one of: , Draft, Submitted, Partially Ordered, Ordered, Stopped, Cancelled, Expired {no_copy=1; oldfieldname=status; oldfieldtype=Select; print_hide=1; read_only=1; search_index=1} |
| is_subcontracted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| opportunity | VARCHAR(140) | FK → opportunity {no_copy=1; print_hide=1; read_only=1} |
| valid_till | DATE | Valid Till |
| quotation_number | VARCHAR(140) | Quotation Number |
| incoterm | VARCHAR(140) | FK → incoterm |
| named_place | VARCHAR(140) | Named Place {depends_on=incoterm} |
| shipping_address | VARCHAR(140) | FK → address {print_hide=1} |
| shipping_address_display | TEXT | Shipping Address Details {print_hide=1; read_only=1} |
| billing_address | VARCHAR(140) | FK → address |
| billing_address_display | TEXT | Billing Address Details {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| has_unit_price_items | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1} |
| item_wise_tax_details | Table | Child rows → `item_wise_tax_detail` {no_copy=1; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (38) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| supplier_section | Section Break | fa fa-user |
| column_break1 | Column Break |  |
| currency_and_price_list | Section Break | Currency and Price List |
| cb_price_list | Column Break |  |
| items_section | Section Break | fa fa-shopping-cart |
| pricing_rule_details | Section Break | Pricing Rules |
| section_break_22 | Section Break |  |
| column_break_24 | Column Break |  |
| taxes_section | Section Break | Taxes and Charges |
| column_break_36 | Column Break |  |
| section_break_38 | Section Break |  |
| tax_breakup | Section Break | Tax Breakup |
| totals | Section Break | fa fa-money |
| column_break_37 | Column Break |  |
| section_break_41 | Section Break | Additional Discount |
| column_break_43 | Column Break |  |
| section_break_46 | Section Break | Totals |
| column_break4 | Column Break |  |
| printing_settings | Section Break | Printing Settings |
| column_break_72 | Column Break |  |
| update_auto_repeat_reference | Button | Update Auto Repeat Reference |
| more_info | Section Break | Additional Info |
| column_break_57 | Column Break |  |
| address_and_contact_tab | Tab Break | Address & Contact |
| terms_tab | Tab Break | Terms |
| more_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| column_break_26 | Column Break |  |
| column_break_34 | Column Break |  |
| column_break_85 | Column Break |  |
| column_break_zjaq | Column Break |  |
| shipping_address_section | Section Break | Shipping Address |
| supplier_address_section | Section Break | Supplier Address |
| company_billing_address_section | Section Break | Company Billing Address |
| column_break_gcth | Column Break |  |
| dimension_col_break | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| auto_repeat_section | Section Break | Auto Repeat |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_quotation_name (name)
- INDEX ix_supplier_quotation_supplier (name, supplier)
- INDEX ix_supplier_quotation_supplier_search (supplier)
- INDEX ix_supplier_quotation_transaction_date_search (transaction_date)
- INDEX ix_supplier_quotation_amended_from (name, amended_from)
- INDEX ix_supplier_quotation_company (name, company)
- INDEX ix_supplier_quotation_company_search (company)
- INDEX ix_supplier_quotation_supplier_address (name, supplier_address)
- INDEX ix_supplier_quotation_contact_person (name, contact_person)
- INDEX ix_supplier_quotation_currency (name, currency)
- INDEX ix_supplier_quotation_buying_price_list (name, buying_price_list)
- INDEX ix_supplier_quotation_price_list_currency (name, price_list_currency)
- INDEX ix_supplier_quotation_tax_category (name, tax_category)
- INDEX ix_supplier_quotation_shipping_rule (name, shipping_rule)
- INDEX ix_supplier_quotation_taxes_and_charges (name, taxes_and_charges)
- INDEX ix_supplier_quotation_tc_name (name, tc_name)
- INDEX ix_supplier_quotation_select_print_heading (name, select_print_heading)
- INDEX ix_supplier_quotation_letter_head (name, letter_head)
- INDEX ix_supplier_quotation_auto_repeat (name, auto_repeat)
- INDEX ix_supplier_quotation_status_search (status)
- INDEX ix_supplier_quotation_opportunity (name, opportunity)
- INDEX ix_supplier_quotation_incoterm (name, incoterm)
- INDEX ix_supplier_quotation_shipping_address (name, shipping_address)
- INDEX ix_supplier_quotation_billing_address (name, billing_address)
- INDEX ix_supplier_quotation_cost_center (name, cost_center)
- INDEX ix_supplier_quotation_project (name, project)

---

5.6 supplier_scorecard

Description: Supplier Scorecard — Rates a supplier over time on criteria you choose.. Served by the `buying` microservice. Naming: field:supplier. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard\supplier_scorecard.py` (+ test file)
- class members (11): validate [ported], on_update [pending], notify_standing [method (not ported)], get_standing_recipients [method (not ported)], on_trash [pending], validate_standings [method (not ported)], validate_criteria_weights [method (not ported)], calculate_total_score [method (not ported)], update_standing [method (not ported)], score_within_standing [method (not ported)], apply_standing [method (not ported)]
- module functions (9): get_timeline_data, daterange, refresh_scorecards, make_all_scorecards, create_scorecard_periods, get_scorecard_date, get_default_scorecard_variables, get_default_scorecard_standing, make_default_records

Doc meta: `actions`=[] · `autoname`=field:supplier · `description`=Rates a supplier over time on criteria you choose. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/supplier-scorecard · `editable_grid`=1 · `icon`=award · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier | VARCHAR(140) | FK → supplier; unique |
| supplier_score | VARCHAR(140) | Supplier Score {read_only=1} |
| indicator_color | VARCHAR(140) | Indicator Color |
| status | VARCHAR(140) | Status |
| period | VARCHAR(140) NOT NULL | one of: Per Week, Per Month, Per Year; default Per Month |
| weighting_function | TEXT NOT NULL | Scorecard variables can be used, as well as: {total_score} (the total score from that period), {period_number} (the number of periods to present day) ; default {total_score} * max( 0, min ( 1 , (12 - {period_number}) / 12) ) {ignore_xss_filter=1} |
| standings | Table | Child rows → `supplier_scorecard_scoring_standing` |
| criteria | Table | Child rows → `supplier_scorecard_scoring_criteria` |
| warn_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| warn_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| prevent_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| prevent_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| notify_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| notify_employee | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| employee | VARCHAR(140) | FK → employee {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| scoring_setup | Section Break | Scoring Setup |
| criteria_setup | Section Break | Criteria Setup |
| load_criteria | Button | Load All Criteria |
| scorecard_actions | Section Break | Scorecard Actions |
| column_break_16 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_scorecard_name (name)
- INDEX ix_supplier_scorecard_supplier (name, supplier)
- UNIQUE INDEX uq_supplier_scorecard_supplier (supplier)
- INDEX ix_supplier_scorecard_employee (name, employee)

---

5.7 supplier_scorecard_criteria

Description: Supplier Scorecard Criteria — Something a supplier is scored on, like on-time delivery.. Served by the `buying` microservice. Naming: field:criteria_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_criteria\supplier_scorecard_criteria.py` (+ test file)
- class members (3): validate [ported], validate_variables [method (not ported)], validate_formula [method (not ported)]
- whitelisted server methods (1): get_criteria_list
- module functions (2): get_variables, _get_variables

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:criteria_name · `description`=Something a supplier is scored on, like on-time delivery. · `editable_grid`=1 · `icon`=list-checks · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| criteria_name | VARCHAR(140) NOT NULL | unique |
| max_score | DECIMAL(18,6) NOT NULL | default 100 |
| formula | TEXT NOT NULL | Criteria Formula {ignore_xss_filter=1} |
| weight | DECIMAL(18,6) | Criteria Weight |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_scorecard_criteria_name (name)
- UNIQUE INDEX uq_supplier_scorecard_criteria_criteria_name (criteria_name)

---

5.8 supplier_scorecard_period

Description: Supplier Scorecard Period — Buying module document. Served by the `buying` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_period\supplier_scorecard_period.py` (+ test file)
- class members (10): validate [ported], validate_overlapping_period [method (not ported)], validate_criteria_weights [method (not ported)], calculate_variables [method (not ported)], calculate_criteria [method (not ported)], calculate_score [method (not ported)], calculate_weighted_score [method (not ported)], get_eval_statement [method (not ported)], update_criteria_fields [method (not ported)], post_process [method (not ported)]
- module functions (5): has_overlapping_period, get_overlapping_period_end, import_string_path, import_longest_module, make_supplier_scorecard

Doc meta: `actions`=[] · `autoname`=naming_series: · `editable_grid`=1 · `icon`=calendar-range · `in_create`=1 · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {fetch_from=scorecard.supplier; read_only=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: PU-SSP-.YYYY.- |
| total_score | DECIMAL(18,6) | Period Score {read_only=1} |
| start_date | DATE NOT NULL | Start Date |
| end_date | DATE NOT NULL | End Date |
| criteria | Table | Child rows → `supplier_scorecard_scoring_criteria` |
| variables | Table | Child rows → `supplier_scorecard_scoring_variable` |
| scorecard | VARCHAR(140) NOT NULL | FK → supplier_scorecard |
| amended_from | VARCHAR(140) | FK → supplier_scorecard_period {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_11 | Section Break | Calculations |
| sec_ref | Section Break | Reference |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_scorecard_period_name (name)
- INDEX ix_supplier_scorecard_period_supplier (name, supplier)
- INDEX ix_supplier_scorecard_period_scorecard (name, scorecard)
- INDEX ix_supplier_scorecard_period_amended_from (name, amended_from)

---

5.9 supplier_scorecard_standing

Description: Supplier Scorecard Standing — A band of scores, and what happens to suppliers in it.. Served by the `buying` microservice. Naming: field:standing_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_standing\supplier_scorecard_standing.py` (+ test file)
- whitelisted server methods (2): get_scoring_standing, get_standings_list

Doc meta: `actions`=[] · `autoname`=field:standing_name · `description`=A band of scores, and what happens to suppliers in it. · `editable_grid`=1 · `icon`=podium · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| standing_name | VARCHAR(140) | unique |
| standing_color | VARCHAR(140) | one of: Blue, Purple, Green, Yellow, Orange, Red |
| min_grade | DECIMAL(18,6) | Min Grade |
| max_grade | DECIMAL(18,6) | Max Grade |
| warn_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| warn_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| prevent_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| prevent_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| notify_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| notify_employee | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| employee_link | VARCHAR(140) | FK → employee |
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
- UNIQUE INDEX uk_supplier_scorecard_standing_name (name)
- UNIQUE INDEX uq_supplier_scorecard_standing_standing_name (standing_name)
- INDEX ix_supplier_scorecard_standing_employee_link (name, employee_link)

---

5.10 supplier_scorecard_variable

Description: Supplier Scorecard Variable — A value a scorecard criterion is calculated from.. Served by the `buying` microservice. Naming: field:variable_label. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_variable\supplier_scorecard_variable.py` (+ test file)
- class members (2): validate [ported], validate_path_exists [method (not ported)]
- module functions (23): get_total_workdays, get_item_workdays, get_total_cost_of_shipments, get_cost_of_delayed_shipments, get_cost_of_on_time_shipments, get_total_days_late, get_on_time_shipments, get_late_shipments, get_total_received, get_total_received_amount, get_total_received_items, get_total_rejected_amount, get_total_rejected_items, get_total_accepted_amount, get_total_accepted_items, get_total_shipments, get_ordered_qty, get_invoiced_qty, get_rfq_total_number, get_rfq_total_items, get_sq_total_number, get_sq_total_items, get_rfq_response_days

Doc meta: `actions`=[] · `autoname`=field:variable_label · `description`=A value a scorecard criterion is calculated from. · `editable_grid`=1 · `icon`=variable · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| variable_label | VARCHAR(140) NOT NULL | unique |
| is_custom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| param_name | VARCHAR(140) NOT NULL | unique |
| path | VARCHAR(140) NOT NULL | Path |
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
- UNIQUE INDEX uk_supplier_scorecard_variable_name (name)
- UNIQUE INDEX uq_supplier_scorecard_variable_variable_label (variable_label)
- UNIQUE INDEX uq_supplier_scorecard_variable_param_name (param_name)

---

## Child Tables

5.11 customer_number_at_supplier

Description: Customer Number At Supplier — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\customer_number_at_supplier\customer_number_at_supplier.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| customer_number | VARCHAR(140) | Customer Number |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_customer_number_at_supplier_name (name)
- INDEX ix_customer_number_at_supplier_company (name, company)

---

5.12 purchase_order_item

Description: Purchase Order Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\purchase_order_item\purchase_order_item.py`
- class members (1): max_receivable_qty [method (not ported)]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=item_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; oldfieldname=item_code; oldfieldtype=Link} |
| supplier_part_no | VARCHAR(140) | Supplier Part Number {print_hide=1; read_only=1} |
| item_name | VARCHAR(140) NOT NULL | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1} |
| schedule_date | DATE NOT NULL | Required By {allow_on_submit=1; bold=1; columns=2; oldfieldname=schedule_date; oldfieldtype=Date; print_hide=1} |
| expected_delivery_date | DATE | Expected Delivery Date {allow_on_submit=1; bold=1; search_index=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {bold=1; columns=1; non_negative=1; oldfieldname=qty; oldfieldtype=Currency; print_width=60px; width=60px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=stock_uom; oldfieldtype=Data; print_width=100px; read_only=1; width=100px} |
| uom | VARCHAR(140) NOT NULL | FK → uom {columns=1; oldfieldname=uom; oldfieldtype=Link; print_width=100px} |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {depends_on=eval:doc.uom != doc.stock_uom; oldfieldname=conversion_factor; oldfieldtype=Currency; precision=9; print_hide=1; print_width=100px; width=100px} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {print_hide=1} |
| discount_percentage | DECIMAL(18,6) | Discount on Price List Rate (%) {depends_on=price_list_rate; print_hide=1} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate; print_hide=1} |
| last_purchase_rate | DECIMAL(18,6) | Last Purchase Rate {print_hide=1; read_only=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) | Rate {bold=1; columns=2; in_import_template=1; oldfieldname=import_rate; oldfieldtype=Currency} |
| amount | DECIMAL(18,6) | Amount {columns=2; oldfieldname=import_amount; oldfieldtype=Currency; read_only=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=purchase_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| pricing_rules | TEXT | Pricing Rules {read_only=1} |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_free_item; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {print_hide=1; read_only=1} |
| total_weight | DECIMAL(18,6) | Total Weight {print_hide=1; read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom {read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=warehouse; oldfieldtype=Link; print_hide=1} |
| project | VARCHAR(140) | FK → project {print_hide=1} |
| material_request | VARCHAR(140) | FK → material_request {mandatory_depends_on=eval: doc.material_request_item; no_copy=1; oldfieldname=prevdoc_docname; oldfieldtype=Link; print_hide=1; print_width=120px; read_only=1; search_index=1; width=120px} |
| material_request_item | VARCHAR(140) | Material Request Item {mandatory_depends_on=eval: doc.material_request; no_copy=1; oldfieldname=prevdoc_detail_docname; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| sales_order | VARCHAR(140) | FK → sales_order {no_copy=1; print_hide=1; search_index=1} |
| sales_order_item | VARCHAR(140) | Sales Order Item {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| supplier_quotation | VARCHAR(140) | FK → supplier_quotation {no_copy=1; read_only=1} |
| supplier_quotation_item | VARCHAR(140) | FK → supplier_quotation_item {no_copy=1; read_only=1; search_index=1} |
| delivered_by_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1} |
| blanket_order | VARCHAR(140) | FK → blanket_order {depends_on=eval:doc.against_blanket_order; search_index=1} |
| blanket_order_rate | DECIMAL(18,6) | Blanket Order Rate {depends_on=eval:doc.against_blanket_order; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; read_only=1} |
| bom | VARCHAR(140) | FK → bom {print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty in Stock UOM {depends_on=eval:doc.uom != doc.stock_uom; no_copy=1; print_hide=1; print_width=100px; read_only=1; width=100px} |
| received_qty | DECIMAL(18,6) | Received Qty {depends_on=received_qty; no_copy=1; non_negative=1; oldfieldname=received_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| returned_qty | DECIMAL(18,6) | Returned Qty {depends_on=returned_qty; no_copy=1; print_hide=1; read_only=1} |
| billed_amt | DECIMAL(18,6) | Billed Amount {depends_on=billed_amt; no_copy=1; print_hide=1; read_only=1} |
| closed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| item_tax_rate | TEXT | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1; report_hide=1} |
| expense_account | VARCHAR(140) | FK → account {print_hide=1} |
| cost_center | VARCHAR(140) | FK → cost_center {print_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number |
| against_blanket_order | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| is_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_fixed_asset; fetch_from=item_code.is_fixed_asset; read_only=1} |
| stock_uom_rate | DECIMAL(18,6) | Rate of Stock UOM {depends_on=eval: doc.uom != doc.stock_uom; no_copy=1; print_hide=1; read_only=1} |
| actual_qty | DECIMAL(18,6) | Available Qty at Target Warehouse {allow_on_submit=1; print_hide=1; read_only=1} |
| company_total_stock | DECIMAL(18,6) | Available Qty at Company {allow_on_submit=1; no_copy=1; print_hide=1; read_only=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| base_rate_with_margin | DECIMAL(18,6) | Rate With Margin (Company Currency) {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| production_plan | VARCHAR(140) | FK → production_plan {no_copy=1; print_hide=1; read_only=1} |
| production_plan_item | VARCHAR(140) | Production Plan Item {no_copy=1; read_only=1} |
| production_plan_sub_assembly_item | VARCHAR(140) | Production Plan Sub Assembly Item {no_copy=1; read_only=1} |
| product_bundle | VARCHAR(140) | FK → product_bundle; Product Bundle version this row was packed from {read_only=1} |
| sales_order_packed_item | VARCHAR(140) | Sales Order Packed Item {no_copy=1; print_hide=1} |
| fg_item | VARCHAR(140) | FK → item {depends_on=eval:parent.is_subcontracted; mandatory_depends_on=eval:parent.is_subcontracted} |
| fg_item_qty | DECIMAL(18,6) | default 1 {depends_on=eval:parent.is_subcontracted; mandatory_depends_on=eval:parent.is_subcontracted; print_hide=1} |
| from_warehouse | VARCHAR(140) | FK → warehouse {depends_on=eval:parent.is_internal_supplier; ignore_user_permissions=1} |
| wip_composite_asset | VARCHAR(140) | FK → asset |
| job_card | VARCHAR(140) | FK → job_card {no_copy=1; print_hide=1; read_only=1} |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount {print_hide=1} |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| subcontracted_qty | DECIMAL(18,6) | default 0 {allow_on_submit=1; depends_on=eval:parent.is_subcontracted; no_copy=1; non_negative=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (30) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_5 | Section Break | Description |
| col_break1 | Column Break |  |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| sec_break1 | Section Break |  |
| col_break3 | Column Break |  |
| sec_break2 | Section Break |  |
| col_break4 | Column Break |  |
| section_break_29 | Section Break |  |
| column_break_32 | Column Break |  |
| item_weight_details | Section Break | Item Weight Details |
| column_break_40 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse Settings |
| col_break5 | Column Break |  |
| section_break_56 | Section Break | Billed, Received & Returned |
| column_break_60 | Column Break |  |
| accounting_details | Section Break | Accounting Details |
| section_break_72 | Section Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions  |
| dimension_col_break | Column Break |  |
| manufacture_details | Section Break | Manufacture |
| column_break_14 | Column Break |  |
| more_info_section_break | Section Break | More Information |
| discount_and_margin_section | Section Break | Discount and Margin |
| column_break_28 | Column Break |  |
| references_section | Section Break | References |
| column_break_54 | Column Break |  |
| column_break_fyqr | Column Break |  |
| column_break_pjyo | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_order_item_name (name)
- INDEX ix_purchase_order_item_item_code (name, item_code)
- INDEX ix_purchase_order_item_expected_delivery_date_search (expected_delivery_date)
- INDEX ix_purchase_order_item_stock_uom (name, stock_uom)
- INDEX ix_purchase_order_item_uom (name, uom)
- INDEX ix_purchase_order_item_weight_uom (name, weight_uom)
- INDEX ix_purchase_order_item_warehouse (name, warehouse)
- INDEX ix_purchase_order_item_project (name, project)
- INDEX ix_purchase_order_item_material_request (name, material_request)
- INDEX ix_purchase_order_item_material_request_search (material_request)
- INDEX ix_purchase_order_item_material_request_item_search (material_request_item)
- INDEX ix_purchase_order_item_sales_order (name, sales_order)
- INDEX ix_purchase_order_item_sales_order_search (sales_order)
- INDEX ix_purchase_order_item_sales_order_item_search (sales_order_item)
- INDEX ix_purchase_order_item_supplier_quotation (name, supplier_quotation)
- INDEX ix_purchase_order_item_supplier_quotation_item (name, supplier_quotation_item)
- INDEX ix_purchase_order_item_supplier_quotation_item_search (supplier_quotation_item)
- INDEX ix_purchase_order_item_blanket_order (name, blanket_order)
- INDEX ix_purchase_order_item_blanket_order_search (blanket_order)
- INDEX ix_purchase_order_item_item_group (name, item_group)
- INDEX ix_purchase_order_item_brand (name, brand)
- INDEX ix_purchase_order_item_bom (name, bom)
- INDEX ix_purchase_order_item_expense_account (name, expense_account)
- INDEX ix_purchase_order_item_cost_center (name, cost_center)
- INDEX ix_purchase_order_item_item_tax_template (name, item_tax_template)
- INDEX ix_purchase_order_item_manufacturer (name, manufacturer)
- INDEX ix_purchase_order_item_production_plan (name, production_plan)
- INDEX ix_purchase_order_item_product_bundle (name, product_bundle)
- INDEX ix_purchase_order_item_fg_item (name, fg_item)
- INDEX ix_purchase_order_item_from_warehouse (name, from_warehouse)
- INDEX ix_purchase_order_item_wip_composite_asset (name, wip_composite_asset)
- INDEX ix_purchase_order_item_job_card (name, job_card)

---

5.13 purchase_receipt_item_supplied

Description: Purchase Receipt Item Supplied — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\purchase_receipt_item_supplied\purchase_receipt_item_supplied.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| main_item_code | VARCHAR(140) | FK → item {oldfieldname=main_item_code; oldfieldtype=Data; read_only=1} |
| rm_item_code | VARCHAR(140) | FK → item {oldfieldname=rm_item_code; oldfieldtype=Data; read_only=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Data; print_width=300px; read_only=1; width=300px} |
| batch_no | VARCHAR(140) | FK → batch {no_copy=1} |
| serial_no | TEXT | Serial No {no_copy=1} |
| required_qty | DECIMAL(18,6) | Available Qty For Consumption {oldfieldname=required_qty; oldfieldtype=Currency; print_hide=1; read_only=1} |
| consumed_qty | DECIMAL(18,6) NOT NULL | Qty to Be Consumed {columns=2; oldfieldname=consumed_qty; oldfieldtype=Currency} |
| stock_uom | VARCHAR(140) | FK → uom {oldfieldname=stock_uom; oldfieldtype=Data; read_only=1} |
| rate | DECIMAL(18,6) | Rate {oldfieldname=rate; oldfieldtype=Currency; read_only=1} |
| amount | DECIMAL(18,6) | Amount {oldfieldname=amount; oldfieldtype=Currency; read_only=1} |
| conversion_factor | DECIMAL(18,6) | Conversion Factor {oldfieldname=conversion_factor; oldfieldtype=Currency; precision=9; read_only=1} |
| current_stock | DECIMAL(18,6) | Current Stock {oldfieldname=current_stock; oldfieldtype=Currency; read_only=1} |
| reference_name | VARCHAR(140) | Reference Name {oldfieldname=reference_name; oldfieldtype=Data; read_only=1} |
| bom_detail_no | VARCHAR(140) | BOM Detail No {oldfieldname=bom_detail_no; oldfieldtype=Data; read_only=1} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| purchase_order | VARCHAR(140) | FK → purchase_order {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| col_break1 | Column Break |  |
| secbreak_1 | Section Break |  |
| col_break2 | Column Break |  |
| secbreak_2 | Section Break |  |
| col_break3 | Column Break |  |
| secbreak_3 | Section Break |  |
| col_break4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_purchase_receipt_item_supplied_name (name)
- INDEX ix_purchase_receipt_item_supplied_main_item_code (name, main_item_code)
- INDEX ix_purchase_receipt_item_supplied_rm_item_code (name, rm_item_code)
- INDEX ix_purchase_receipt_item_supplied_batch_no (name, batch_no)
- INDEX ix_purchase_receipt_item_supplied_stock_uom (name, stock_uom)
- INDEX ix_purchase_receipt_item_supplied_purchase_order (name, purchase_order)

---

5.14 request_for_quotation_item

Description: Request for Quotation Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\request_for_quotation_item\request_for_quotation_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; oldfieldname=item_code; oldfieldtype=Link; print_hide=1; search_index=1} |
| supplier_part_no | VARCHAR(140) | Supplier Part No {no_copy=1; read_only=1} |
| item_name | VARCHAR(140) | Item Name {in_global_search=1; oldfieldname=item_name; oldfieldtype=Data; search_index=1} |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image {fetch_from=item_code.image} |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {bold=1; columns=2; oldfieldname=qty; oldfieldtype=Currency; print_width=60px; width=60px} |
| schedule_date | DATE NOT NULL | default Today {columns=2} |
| uom | VARCHAR(140) NOT NULL | FK → uom {oldfieldname=uom; oldfieldtype=Link; print_width=100px; width=100px} |
| warehouse | VARCHAR(140) | FK → warehouse {columns=2; oldfieldname=warehouse; oldfieldtype=Link; print_hide=1} |
| project_name | VARCHAR(140) | FK → project {print_hide=1} |
| material_request | VARCHAR(140) | FK → material_request {print_hide=1; read_only=1} |
| material_request_item | VARCHAR(140) | Material Request Item {print_hide=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {print_hide=1; read_only=1} |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {precision=9; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty as per Stock UOM {no_copy=1; print_hide=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center {print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break | Description |
| quantity | Section Break | Quantity & Stock |
| col_break2 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse and Reference |
| col_break4 | Column Break |  |
| image_section | Section Break | Image |
| section_break_23 | Section Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_request_for_quotation_item_name (name)
- INDEX ix_request_for_quotation_item_item_code (name, item_code)
- INDEX ix_request_for_quotation_item_item_code_search (item_code)
- INDEX ix_request_for_quotation_item_item_name_search (item_name)
- INDEX ix_request_for_quotation_item_uom (name, uom)
- INDEX ix_request_for_quotation_item_warehouse (name, warehouse)
- INDEX ix_request_for_quotation_item_project_name (name, project_name)
- INDEX ix_request_for_quotation_item_material_request (name, material_request)
- INDEX ix_request_for_quotation_item_brand (name, brand)
- INDEX ix_request_for_quotation_item_item_group (name, item_group)
- INDEX ix_request_for_quotation_item_stock_uom (name, stock_uom)
- INDEX ix_request_for_quotation_item_cost_center (name, cost_center)

---

5.15 request_for_quotation_supplier

Description: Request for Quotation Supplier — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\request_for_quotation_supplier\request_for_quotation_supplier.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| send_email | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {allow_on_submit=1; columns=2} |
| email_sent | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; depends_on=eval:doc.docstatus >= 1; no_copy=1; read_only=1} |
| supplier | VARCHAR(140) NOT NULL | FK → supplier {columns=2; link_filters=[["Supplier","disabled","=",0]]} |
| contact | VARCHAR(140) | FK → contact {allow_on_submit=1; columns=2; no_copy=1} |
| quote_status | VARCHAR(140) | one of: Pending, Received {allow_on_submit=1; depends_on=eval:doc.docstatus >= 1; read_only=1} |
| email_id | VARCHAR(140) | Email ID {columns=3; fetch_from=contact.email_id; no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| supplier_name | Read Only | Supplier Name |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_request_for_quotation_supplier_name (name)
- INDEX ix_request_for_quotation_supplier_supplier (name, supplier)
- INDEX ix_request_for_quotation_supplier_contact (name, contact)

---

5.16 supplier_quotation_item

Description: Supplier Quotation Item — child table rows embedded in parent documents. Served by the `buying` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_quotation_item\supplier_quotation_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) NOT NULL | FK → item {bold=1; columns=2; oldfieldname=item_code; oldfieldtype=Link; search_index=1} |
| supplier_part_no | VARCHAR(140) | Supplier Part Number {print_hide=1; read_only=1} |
| item_name | VARCHAR(140) | Item Name {oldfieldname=item_name; oldfieldtype=Data; print_hide=1; search_index=1} |
| lead_time_days | INT | Supplier Lead Time (days) |
| description | TEXT | Description {oldfieldname=description; oldfieldtype=Small Text; print_width=300px; width=300px} |
| image | VARCHAR(500) | Image |
| image_view | VARCHAR(500) | Image View {print_hide=1} |
| qty | DECIMAL(18,6) NOT NULL | Quantity {bold=1; oldfieldname=qty; oldfieldtype=Currency; print_width=60px; width=60px} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {print_hide=1; read_only=1} |
| price_list_rate | DECIMAL(18,6) | Price List Rate {print_hide=1} |
| discount_percentage | DECIMAL(18,6) | Discount on Price List Rate (%) {depends_on=price_list_rate} |
| discount_amount | DECIMAL(18,6) | Discount Amount {depends_on=price_list_rate} |
| uom | VARCHAR(140) NOT NULL | FK → uom {print_hide=1; print_width=100px; width=100px} |
| conversion_factor | DECIMAL(18,6) NOT NULL | UOM Conversion Factor {precision=9; print_hide=1; read_only=1} |
| stock_qty | DECIMAL(18,6) | Qty as per Stock UOM {no_copy=1; print_hide=1; read_only=1} |
| ordered_qty | DECIMAL(18,6) NOT NULL | default 0 {no_copy=1; non_negative=1; read_only=1} |
| base_price_list_rate | DECIMAL(18,6) | Price List Rate (Company Currency) {print_hide=1; read_only=1} |
| rate | DECIMAL(18,6) | Rate {bold=1; columns=2; oldfieldname=import_rate; oldfieldtype=Currency} |
| amount | DECIMAL(18,6) | Amount {columns=2; oldfieldname=import_amount; oldfieldtype=Currency; read_only=1} |
| base_rate | DECIMAL(18,6) NOT NULL | Rate (Company Currency) {oldfieldname=purchase_rate; oldfieldtype=Currency; print_hide=1; print_width=100px; read_only=1; width=100px} |
| base_amount | DECIMAL(18,6) NOT NULL | Amount (Company Currency) {oldfieldname=amount; oldfieldtype=Currency; print_hide=1; read_only=1} |
| pricing_rules | TEXT | Pricing Rules {print_hide=1; read_only=1} |
| net_rate | DECIMAL(18,6) | Net Rate {print_hide=1; read_only=1} |
| net_amount | DECIMAL(18,6) | Net Amount {print_hide=1; read_only=1} |
| base_net_rate | DECIMAL(18,6) | Net Rate (Company Currency) {print_hide=1; read_only=1} |
| base_net_amount | DECIMAL(18,6) | Net Amount (Company Currency) {print_hide=1; read_only=1} |
| weight_per_unit | DECIMAL(18,6) | Weight Per Unit {read_only=1} |
| total_weight | DECIMAL(18,6) | Total Weight {read_only=1} |
| weight_uom | VARCHAR(140) | FK → uom {read_only=1} |
| warehouse | VARCHAR(140) | FK → warehouse {oldfieldname=warehouse; oldfieldtype=Link; print_hide=1} |
| project | VARCHAR(140) | FK → project {print_hide=1} |
| prevdoc_doctype | VARCHAR(140) | Reference Document Type {no_copy=1; oldfieldname=prevdoc_doctype; oldfieldtype=Data; print_hide=1; read_only=1} |
| material_request | VARCHAR(140) | FK → material_request {oldfieldname=prevdoc_docname; oldfieldtype=Link; print_hide=1; print_width=120px; read_only=1; search_index=1; width=120px} |
| sales_order | VARCHAR(140) | FK → sales_order {print_hide=1; read_only=1; search_index=1} |
| request_for_quotation | VARCHAR(140) | FK → request_for_quotation {no_copy=1; print_hide=1; read_only=1} |
| item_tax_template | VARCHAR(140) | FK → item_tax_template {print_hide=1} |
| material_request_item | VARCHAR(140) | Material Request Item {oldfieldname=prevdoc_detail_docname; oldfieldtype=Data; print_hide=1; read_only=1; search_index=1} |
| request_for_quotation_item | VARCHAR(140) | Request for Quotation Item {no_copy=1; print_hide=1; read_only=1} |
| brand | VARCHAR(140) | FK → brand {oldfieldname=brand; oldfieldtype=Link; print_hide=1; read_only=1} |
| item_group | VARCHAR(140) | FK → item_group {oldfieldname=item_group; oldfieldtype=Link; print_hide=1; read_only=1} |
| item_tax_rate | TEXT | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges {oldfieldname=item_tax_rate; oldfieldtype=Small Text; print_hide=1; read_only=1; report_hide=1} |
| page_break | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; no_copy=1; oldfieldname=page_break; oldfieldtype=Check; print_hide=1} |
| manufacturer | VARCHAR(140) | FK → manufacturer |
| manufacturer_part_no | VARCHAR(140) | Manufacturer Part Number |
| is_free_item | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=is_free_item; print_hide=1; read_only=1} |
| expected_delivery_date | DATE | Expected Delivery Date {allow_on_submit=1; bold=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| distributed_discount_amount | DECIMAL(18,6) | Distributed Discount Amount |
| mapped_additional_discount_amount | DECIMAL(18,6) | Tax-exclusive additional discount carried from a source document, per stock unit.; default 0 {precision=9; print_hide=1; read_only=1} |
| margin_type | VARCHAR(140) | one of: , Percentage, Amount {depends_on=price_list_rate; print_hide=1} |
| margin_rate_or_amount | DECIMAL(18,6) | Margin Rate or Amount {depends_on=eval:doc.margin_type && doc.price_list_rate; print_hide=1} |
| rate_with_margin | DECIMAL(18,6) | Rate With Margin {depends_on=eval:doc.margin_type && doc.price_list_rate && doc.margin_rate_or_amount; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (21) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_5 | Section Break | Description |
| col_break1 | Column Break |  |
| quantity_and_rate | Section Break | Quantity and Rate |
| col_break2 | Column Break |  |
| sec_break1 | Section Break |  |
| col_break3 | Column Break |  |
| section_break_24 | Section Break |  |
| column_break_27 | Column Break |  |
| item_weight_details | Section Break | Item Weight Details |
| column_break_23 | Column Break |  |
| warehouse_and_reference | Section Break | Warehouse and Reference |
| col_break4 | Column Break |  |
| section_break_44 | Section Break |  |
| manufacture_details | Section Break | Manufacture |
| column_break_15 | Column Break |  |
| sec_break_price_list | Section Break |  |
| ad_sec_break | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| discount_and_margin_section | Section Break | Discount and Margin |
| col_break_6 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_quotation_item_name (name)
- INDEX ix_supplier_quotation_item_item_code (name, item_code)
- INDEX ix_supplier_quotation_item_item_code_search (item_code)
- INDEX ix_supplier_quotation_item_item_name_search (item_name)
- INDEX ix_supplier_quotation_item_stock_uom (name, stock_uom)
- INDEX ix_supplier_quotation_item_uom (name, uom)
- INDEX ix_supplier_quotation_item_weight_uom (name, weight_uom)
- INDEX ix_supplier_quotation_item_warehouse (name, warehouse)
- INDEX ix_supplier_quotation_item_project (name, project)
- INDEX ix_supplier_quotation_item_material_request (name, material_request)
- INDEX ix_supplier_quotation_item_material_request_search (material_request)
- INDEX ix_supplier_quotation_item_sales_order (name, sales_order)
- INDEX ix_supplier_quotation_item_sales_order_search (sales_order)
- INDEX ix_supplier_quotation_item_request_for_quotation (name, request_for_quotation)
- INDEX ix_supplier_quotation_item_item_tax_template (name, item_tax_template)
- INDEX ix_supplier_quotation_item_material_request_item_search (material_request_item)
- INDEX ix_supplier_quotation_item_brand (name, brand)
- INDEX ix_supplier_quotation_item_item_group (name, item_group)
- INDEX ix_supplier_quotation_item_manufacturer (name, manufacturer)
- INDEX ix_supplier_quotation_item_cost_center (name, cost_center)

---

5.17 supplier_scorecard_scoring_criteria

Description: Supplier Scorecard Scoring Criteria — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_scoring_criteria\supplier_scorecard_scoring_criteria.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| criteria_name | VARCHAR(140) NOT NULL | FK → supplier_scorecard_criteria {columns=5} |
| score | DECIMAL(18,6) | Score {columns=2; read_only=1} |
| weight | DECIMAL(18,6) NOT NULL | Criteria Weight {columns=2} |
| max_score | DECIMAL(18,6) | default 100 {read_only=1} |
| formula | TEXT | Criteria Formula {ignore_xss_filter=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_6 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_scorecard_scoring_criteria_name (name)
- INDEX ix_supplier_scorecard_scoring_criteria_criteria_name (name, criteria_name)

---

5.18 supplier_scorecard_scoring_standing

Description: Supplier Scorecard Scoring Standing — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_scoring_standing\supplier_scorecard_scoring_standing.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| standing_name | VARCHAR(140) | FK → supplier_scorecard_standing {columns=3} |
| standing_color | VARCHAR(140) | one of: Blue, Purple, Green, Yellow, Orange, Red |
| min_grade | DECIMAL(18,6) | Min Grade {columns=2} |
| max_grade | DECIMAL(18,6) | Max Grade {columns=2} |
| warn_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| warn_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| prevent_rfqs | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| prevent_pos | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| notify_supplier | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| notify_employee | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| employee_link | VARCHAR(140) | FK → employee |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| actions | Section Break | Actions |
| column_break_10 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_scorecard_scoring_standing_name (name)
- INDEX ix_supplier_scorecard_scoring_standing_standing_name (name, standing_name)
- INDEX ix_supplier_scorecard_scoring_standing_employee_link (name, employee_link)

---

5.19 supplier_scorecard_scoring_variable

Description: Supplier Scorecard Scoring Variable — child table rows embedded in parent documents. Served by the `buying` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\buying\doctype\supplier_scorecard_scoring_variable\supplier_scorecard_scoring_variable.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| variable_label | VARCHAR(140) NOT NULL | FK → supplier_scorecard_variable {columns=3; read_only=1} |
| description | TEXT | Description {read_only=1} |
| value | DECIMAL(18,6) | Value {columns=2; read_only=1} |
| param_name | VARCHAR(140) | Parameter Name {read_only=1} |
| path | VARCHAR(140) | Path {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_supplier_scorecard_scoring_variable_name (name)
- INDEX ix_supplier_scorecard_scoring_variable_variable_label (name, variable_label)

---
