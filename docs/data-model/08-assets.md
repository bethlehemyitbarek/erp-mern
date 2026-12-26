# SECTION 8: ASSETS — Data Model

> ERPNext-MERN · 26 tables (14 standalone + 12 child)

8.1 asset

Description: Asset — Something your business owns and uses over time, like a machine or a laptop.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset\asset.py` (+ test file)
- class members (69): validate [ported], before_save [pending], create_asset_depreciation_schedule [method (not ported)], evaluate_and_recreate_depreciation_schedule [method (not ported)], has_asset_details_changed [method (not ported)], has_depreciation_settings_changed [method (not ported)], should_regenerate_depreciation_schedule [method (not ported)], set_depr_rate_and_value_after_depreciation [method (not ported)], show_schedule_creation_message [method (not ported)], on_update [pending], before_submit [method (not ported)], on_submit [pending], on_cancel [pending], after_insert [pending], on_trash [pending], after_delete [method (not ported)], delete_draft_depreciation_schedules [method (not ported)], set_purchase_doc_row_item [method (not ported)], get_purchase_row_amount [method (not ported)], get_linked_item [method (not ported)], validate_asset_and_reference [method (not ported)], validate_item [method (not ported)], validate_cost_center [method (not ported)], validate_in_use_date [method (not ported)], set_missing_values [method (not ported)], validate_finance_books [method (not ported)], sync_salvage_values [method (not ported)], validate_category [method (not ported)], validate_precision [method (not ported)], validate_asset_values [method (not ported)], validate_opening_accumulated_depreciation [method (not ported)], validate_linked_purchase_documents [method (not ported)], validate_asset_qty_with_purchase_doc [method (not ported)], validate_gross_and_purchase_amount [method (not ported)], make_asset_movement [method (not ported)], set_depreciation_rate [method (not ported)], validate_asset_finance_books [method (not ported)], validate_written_down_value_rate [method (not ported)], validate_opening_depreciation_values [method (not ported)], validate_total_number_of_depreciations_and_frequency [method (not ported)], validate_depreciation_start_date [method (not ported)], set_total_booked_depreciations [method (not ported)], validate_expected_value_after_useful_life [method (not ported)], validate_cancellation [method (not ported)], cancel_asset_capitalizations [method (not ported)], cancel_movement_entries [method (not ported)], delete_depreciation_entries [method (not ported)], set_status [method (not ported)], get_maintenance_status [method (not ported)], has_due_maintenance [method (not ported)], has_pending_repair [method (not ported)], get_status [method (not ported)], is_sold [method (not ported)], get_value_after_depreciation [method (not ported)], sync_value_after_depreciation [method (not ported)], get_default_finance_book_idx [method (not ported)], get_manual_depreciation_entries [method (not ported)], validate_make_gl_entry [method (not ported)], get_purchase_document [method (not ported)], get_fixed_asset_account [method (not ported)], get_cwip_account [method (not ported)], make_gl_entries [method (not ported)], check_asset_capitalization_gl_entries [method (not ported)], get_depreciation_rate [method (not ported)], is_derived_rate_unchanged [method (not ported)], is_entered_depreciation_rate [method (not ported)], get_initial_depreciation_rate [method (not ported)], get_double_declining_balance_rate [method (not ported)], get_written_down_value_rate [method (not ported)]
- whitelisted server methods (4): get_item_details, get_asset_value_after_depreciation, has_active_capitalization, get_values_from_purchase_doc
- module functions (12): has_gl_entries, update_maintenance_status, has_due_maintenance, make_post_gl_entry, post_cwip_gl_entry, get_asset_naming_series, check_asset_category_access, get_finance_books_from_category, get_asset_account, is_cwip_accounting_enabled, _check_asset_company, _has_changed

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=naming_series: · `description`=Something your business owns and uses over time, like a machine or a laptop. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset · `icon`=building · `image_field`=image · `is_submittable`=1 · `links`=[{"group":"Maintenance","link_doctype":"Asset Maintenance","link_fieldname":"asset_name"},{"group":"Repair","link_doctype":"Asset Repair","link_fieldname":"asset"},{"group":"Value","link_doctype":"Asset Value Adjustment","link_fieldname":"asset"},{"group":"Depreciation","link_doctype":"Asset Depreciation Schedule","link_fieldname":"asset"},{"group":"Activity","link_doctype":"Asset Activity","link_fieldname":"asset"},{"group":"Journal Entry","link_doctype":"Journal Entry","link_fieldname":"reference_name","table_fieldname":"accounts"},{"group":"Asset Capitalization","link_doctype":"Asset Capitalization","link_fieldname":"target_asset"}] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `title_field`=asset_name · `track_changes`=1

Permissions (10 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Quality Manager |  | 1 | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Manufacturing Manager |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Manufacturing User |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase Manager |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Purchase User |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock Manager |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Stock User |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| Accounts Manager |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| System Manager |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) | one of: ACC-ASS-.YYYY.- |
| asset_name | VARCHAR(140) NOT NULL | Asset Name {allow_on_submit=1; depends_on=item_code; fetch_from=item_code.item_name; fetch_if_empty=1; in_global_search=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {in_global_search=1; in_standard_filter=1} |
| asset_category | VARCHAR(140) | FK → asset_category {depends_on=item_code; fetch_from=item_code.asset_category; in_standard_filter=1; read_only=1} |
| asset_owner | VARCHAR(140) | one of: , Company, Supplier, Customer; default Company |
| asset_owner_company | VARCHAR(140) | FK → company {depends_on=eval:doc.asset_owner == "Company"} |
| supplier | VARCHAR(140) | FK → supplier {depends_on=eval:doc.asset_owner == "Supplier"} |
| customer | VARCHAR(140) | FK → customer {depends_on=eval:doc.asset_owner == "Customer"} |
| image | VARCHAR(500) | Image {allow_on_submit=1; fetch_from=item_code.image; fetch_if_empty=1; no_copy=1; print_hide=1} |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| location | VARCHAR(140) NOT NULL | FK → location |
| custodian | VARCHAR(140) | FK → employee {ignore_user_permissions=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| department | VARCHAR(140) | FK → department |
| purchase_date | DATE NOT NULL | Purchase Date {read_only_depends_on=eval:doc.asset_type != "Existing Asset" && doc.asset_type != "Composite Asset"} |
| disposal_date | DATE | Disposal Date {no_copy=1; read_only=1} |
| journal_entry_for_scrap | VARCHAR(140) | FK → journal_entry {no_copy=1; print_hide=1; read_only=1} |
| available_for_use_date | DATE | Available for Use Date {in_import_template=1; mandatory_depends_on=eval:(!(doc.asset_type == "Composite Component" \|\| doc.asset_type == "Composite Asset") \|\| doc.docstatus==1)} |
| calculate_depreciation | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1; read_only_depends_on=eval:(doc.asset_type == "Composite Asset" && !doc.net_purchase_amount) \|\| doc.asset_type == "Composite Component"} |
| opening_accumulated_depreciation | DECIMAL(18,6) | Opening Accumulated Depreciation {depends_on=eval:(doc.asset_type == "Existing Asset"); in_import_template=1} |
| finance_books | Table | Child rows → `asset_finance_book` {columns=10} |
| depreciation_method | VARCHAR(140) | one of: , Straight Line, Double Declining Balance, Written Down Value, Manual {in_import_template=1} |
| value_after_depreciation | DECIMAL(18,6) | Value After Depreciation {read_only=1} |
| total_number_of_depreciations | INT | Total Number of Depreciations {in_import_template=1} |
| frequency_of_depreciation | INT | Frequency of Depreciation (Months) {in_import_template=1} |
| next_depreciation_date | DATE | Next Depreciation Date {no_copy=1} |
| policy_number | VARCHAR(140) | Policy number |
| insurer | VARCHAR(140) | Insurer |
| insured_value | VARCHAR(140) | Insured value |
| insurance_start_date | DATE | Insurance Start Date |
| insurance_end_date | DATE | Insurance End Date |
| comprehensive_insurance | VARCHAR(140) | Comprehensive Insurance |
| maintenance_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Cancelled, Partially Depreciated, Fully Depreciated, Sold, Scrapped, In Maintenance, Out of Order, Issue, Receipt, Capitalized, Work In Progress; default Draft {in_standard_filter=1; no_copy=1; read_only=1} |
| booked_fixed_asset | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| purchase_receipt | VARCHAR(140) | FK → purchase_receipt {depends_on=eval:doc.asset_type != "Composite Asset" && doc.asset_type != "Existing Asset"; no_copy=1; print_hide=1} |
| purchase_invoice | VARCHAR(140) | FK → purchase_invoice {depends_on=eval:doc.asset_type != "Composite Asset" && doc.asset_type != "Existing Asset"; no_copy=1} |
| default_finance_book | VARCHAR(140) | FK → finance_book {fetch_from=company.default_finance_book; read_only=1} |
| amended_from | VARCHAR(140) | FK → asset {no_copy=1; print_hide=1; read_only=1} |
| split_from | VARCHAR(140) | FK → asset {no_copy=1; read_only=1} |
| asset_quantity | INT | default 1 |
| depr_entry_posting_status | VARCHAR(140) | one of: , Successful, Failed {no_copy=1; print_hide=1; read_only=1} |
| is_fully_depreciated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.asset_type == "Existing Asset" && !doc.calculate_depreciation) \|\| doc.calculate_depreciation; read_only_depends_on=eval:doc.calculate_depreciation} |
| total_asset_cost | DECIMAL(18,6) | Total Asset Cost {depends_on=eval:doc.docstatus > 0; no_copy=1; read_only=1} |
| additional_asset_cost | DECIMAL(18,6) | default 0 {depends_on=eval:doc.docstatus > 0; no_copy=1; read_only=1} |
| value_adjustment_amount | DECIMAL(18,6) | Net change from Asset Value Adjustments {depends_on=value_adjustment_amount; no_copy=1; read_only=1} |
| purchase_amount | DECIMAL(18,6) | Purchase Amount {no_copy=1; print_hide=1; read_only=1} |
| opening_number_of_booked_depreciations | INT | Opening Number of Booked Depreciations {depends_on=eval:(doc.asset_type == "Existing Asset"); in_import_template=1} |
| purchase_receipt_item | VARCHAR(140) | Purchase Receipt Item |
| purchase_invoice_item | VARCHAR(140) | Purchase Invoice Item |
| net_purchase_amount | DECIMAL(18,6) | Net Purchase Amount {in_import_template=1; mandatory_depends_on=eval:(doc.asset_type != "Composite Asset" \|\| doc.docstatus==1); read_only_depends_on=eval: doc.asset_type == "Composite Asset"} |
| asset_type | VARCHAR(140) | one of: , Existing Asset, Composite Asset, Composite Component {in_import_template=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (25) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_33 | Section Break | Depreciation Details |
| column_break_24 | Column Break |  |
| column_break_48 | Column Break |  |
| column_break_51 | Column Break |  |
| purchase_details_section | Section Break | Purchase Details |
| column_break_23 | Column Break |  |
| column_break_33 | Column Break |  |
| section_break_36 | Section Break |  |
| depreciation_schedule_sb | Section Break | Depreciation Schedule |
| depreciation_schedule_view | HTML | Depreciation Schedule View |
| other_info_tab | Tab Break | More Info |
| connections_tab | Tab Break | Connections |
| depreciation_tab | Tab Break | Depreciation |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| section_break_jtou | Section Break | Additional Info |
| column_break_wqzi | Column Break |  |
| dimension_col_break | Column Break |  |
| insurance_section | Section Break | Insurance |
| section_break_uiyd | Section Break |  |
| column_break_bbwr | Column Break |  |
| column_break_bfkm | Column Break |  |
| item_name | Read Only | Item Name |
| asset_owner_section | Section Break | Ownership |
| column_break_yeds | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_name (name)
- INDEX ix_asset_item_code (name, item_code)
- INDEX ix_asset_asset_category (name, asset_category)
- INDEX ix_asset_asset_owner_company (name, asset_owner_company)
- INDEX ix_asset_supplier (name, supplier)
- INDEX ix_asset_customer (name, customer)
- INDEX ix_asset_company (name, company)
- INDEX ix_asset_location (name, location)
- INDEX ix_asset_custodian (name, custodian)
- INDEX ix_asset_cost_center (name, cost_center)
- INDEX ix_asset_department (name, department)
- INDEX ix_asset_journal_entry_for_scrap (name, journal_entry_for_scrap)
- INDEX ix_asset_purchase_receipt (name, purchase_receipt)
- INDEX ix_asset_purchase_invoice (name, purchase_invoice)
- INDEX ix_asset_default_finance_book (name, default_finance_book)
- INDEX ix_asset_amended_from (name, amended_from)
- INDEX ix_asset_split_from (name, split_from)

---

8.2 asset_activity

Description: Asset Activity — Assets module document. Served by the `assets` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_activity\asset_activity.py` (+ test file)
- module functions (3): add_asset_activity, get_permission_query_conditions, has_permission

Doc meta: `actions`=[] · `default_view`=List · `editable_grid`=1 · `icon`=activity · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | delete | email | read | report | share |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  | 1 | 1 | 1 | 1 |
| Quality Manager |  | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset | VARCHAR(140) NOT NULL | FK → asset {in_standard_filter=1; print_width=165; read_only=1; width=165} |
| subject | TEXT NOT NULL | Subject {print_width=518; read_only=1; width=518} |
| date | DATETIME(6) NOT NULL | default now {print_width=158; read_only=1; width=158} |
| user | VARCHAR(140) NOT NULL | FK → user {print_width=150; read_only=1; width=150} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_vkdy | Column Break |  |
| section_break_romx | Section Break |  |
| column_break_kkxv | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_activity_name (name)
- INDEX ix_asset_activity_asset (name, asset)
- INDEX ix_asset_activity_user (name, user)

---

8.3 asset_capitalization

Description: Asset Capitalization — Turns stock items or services into an asset, or one asset into another.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_capitalization\asset_capitalization.py` (+ test file)
- class members (35): validate [ported], on_update [pending], before_submit [method (not ported)], on_submit [pending], before_cancel [method (not ported)], cancel_target_asset [method (not ported)], on_cancel [pending], set_title [method (not ported)], set_missing_values [method (not ported)], split_valuation_rate_for_grouped_stock_items [method (not ported)], is_valued_from_shared_queue [method (not ported)], validate_target_item [method (not ported)], validate_target_asset [method (not ported)], validate_consumed_stock_item [method (not ported)], validate_consumed_asset_item [method (not ported)], validate_duplicate_consumed_assets [method (not ported)], validate_consumed_asset_disposal_date [method (not ported)], validate_service_item [method (not ported)], validate_source_mandatory [method (not ported)], validate_item [method (not ported)], get_asset_for_validation [method (not ported)], set_warehouse_details [method (not ported)], set_asset_values [method (not ported)], get_args_for_incoming_rate [method (not ported)], calculate_totals [method (not ported)], update_stock_ledger [method (not ported)], make_gl_entries [method (not ported)], get_gl_entries [method (not ported)], get_target_account [method (not ported)], update_target_asset [method (not ported)], add_to_target_asset_cost [method (not ported)], update_stock_item_rate [method (not ported)], dispose_consumed_assets [method (not ported)], restore_consumed_asset_items [method (not ported)], set_consumed_asset_status [method (not ported)]
- whitelisted server methods (3): get_target_item_details, get_target_asset_details, get_items_tagged_to_wip_composite_asset
- module functions (9): check_capitalization_access, get_consumed_stock_item_details, _get_consumed_stock_item_details, get_warehouse_details, _get_warehouse_details, get_consumed_asset_details, get_service_item_details, get_capitalized_pr_items, process_fixed_asset

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Turns stock items or services into an asset, or one asset into another. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-capitalization · `editable_grid`=1 · `icon`=trending-up · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1 · `track_seen`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User |  |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title |
| target_item_code | VARCHAR(140) | FK → item {depends_on=eval:(doc.target_item_code && !doc.__islocal); in_standard_filter=1; read_only=1} |
| target_asset | VARCHAR(140) NOT NULL | FK → asset {in_standard_filter=1; no_copy=1} |
| target_asset_name | VARCHAR(140) | Asset Name {fetch_from=target_asset.asset_name; no_copy=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| posting_date | DATE NOT NULL | default Today {in_standard_filter=1; no_copy=1; search_index=1} |
| posting_time | TIME NOT NULL | default Now {no_copy=1} |
| set_posting_time | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.docstatus==0} |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-ASC-.YYYY.- |
| amended_from | VARCHAR(140) | FK → asset_capitalization {no_copy=1; print_hide=1; read_only=1} |
| stock_items | Table | Child rows → `asset_capitalization_stock_item` |
| asset_items | Table | Child rows → `asset_capitalization_asset_item` |
| stock_items_total | DECIMAL(18,6) | Consumed Stock Total Value {depends_on=eval: doc.stock_items_total; read_only=1} |
| asset_items_total | DECIMAL(18,6) | Consumed Asset Total Value {depends_on=eval: doc.asset_items_total; read_only=1} |
| finance_book | VARCHAR(140) | FK → finance_book |
| service_items | Table | Child rows → `asset_capitalization_service_item` |
| service_items_total | DECIMAL(18,6) | Service Expense Total Amount {depends_on=eval: doc.service_items_total; read_only=1} |
| total_value | DECIMAL(18,6) | Total Value {read_only=1} |
| target_incoming_rate | DECIMAL(18,6) | Target Incoming Rate {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project |
| target_fixed_asset_account | VARCHAR(140) | FK → account {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (17) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_9 | Column Break |  |
| section_break_16 | Section Break | Consumed Stock Items |
| section_break_26 | Section Break | Consumed Assets |
| service_expenses_section | Section Break | Service Expenses |
| totals_section | Section Break | Totals |
| column_break_36 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| section_break_urtz | Section Break |  |
| column_break_gqep | Column Break |  |
| column_break_yvlx | Column Break |  |
| section_break_arbh | Section Break |  |
| column_break_boeu | Column Break |  |
| column_break_qecy | Column Break |  |
| section_break_ptna | Section Break |  |
| column_break_szvh | Column Break |  |
| column_break_katv | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_capitalization_name (name)
- INDEX ix_asset_capitalization_target_item_code (name, target_item_code)
- INDEX ix_asset_capitalization_target_asset (name, target_asset)
- INDEX ix_asset_capitalization_company (name, company)
- INDEX ix_asset_capitalization_posting_date_search (posting_date)
- INDEX ix_asset_capitalization_amended_from (name, amended_from)
- INDEX ix_asset_capitalization_finance_book (name, finance_book)
- INDEX ix_asset_capitalization_cost_center (name, cost_center)
- INDEX ix_asset_capitalization_project (name, project)
- INDEX ix_asset_capitalization_target_fixed_asset_account (name, target_fixed_asset_account)

---

8.4 asset_category

Description: Asset Category — Groups assets that share accounts and depreciation rules.. Served by the `assets` microservice. Naming: field:asset_category_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_category\asset_category.py` (+ test file)
- class members (12): validate [ported], validate_non_depreciable_category [method (not ported)], validate_finance_books [method (not ported)], validate_account_currency [method (not ported)], validate_account_types [method (not ported)], validate_account_details [method (not ported)], validate_accounts [method (not ported)], validate_duplicate_rows [method (not ported)], validate_cwip_accounts [method (not ported)], validate_depreciation_accounts [method (not ported)], validate_account_change_for_existing_assets [method (not ported)], has_active_assets [method (not ported)]
- module functions (1): get_asset_category_account

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:asset_category_name · `description`=Groups assets that share accounts and depreciation rules. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-category · `icon`=folder · `links`=[] · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Quality Manager | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 |  |
| Item Manager |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset_category_name | VARCHAR(140) NOT NULL | unique |
| finance_books | Table | Child rows → `asset_finance_book` |
| accounts | Table | Child rows → `asset_category_account` |
| enable_cwip_accounting | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| non_depreciable_category | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| finance_book_detail | Section Break | Finance Book Detail |
| section_break_2 | Section Break | Accounts |
| depreciation_options | Section Break | Depreciation Options |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_category_name (name)
- UNIQUE INDEX uq_asset_category_asset_category_name (asset_category_name)

---

8.5 asset_depreciation_schedule

Description: Asset Depreciation Schedule — When an asset depreciates, and by how much.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_depreciation_schedule\asset_depreciation_schedule.py` (+ test file)
- class members (13): validate [ported], validate_another_asset_depr_schedule_does_not_exist [method (not ported)], validate_manual_schedule [method (not ported)], validate_manual_row [method (not ported)], validate_manual_total [method (not ported)], on_submit [pending], validate_asset [method (not ported)], before_cancel [method (not ported)], on_cancel [pending], cancel_depreciation_entries [method (not ported)], update_shift_depr_schedule [method (not ported)], get_finance_book_row [method (not ported)], fetch_asset_details [method (not ported)]
- whitelisted server methods (1): get_asset_depreciation_schedule
- module functions (15): make_draft_asset_depr_schedule, convert_draft_asset_depr_schedules_into_active, cancel_asset_depr_schedules, reschedule_depreciation, set_modified_depreciation_rate, is_depreciation_rate_entered, get_first_depreciation_schedule, get_temp_depr_schedule_doc, get_current_asset_depr, modify_depreciation_dchedule, get_asset_shift_factors_map, get_depr_schedule, get_asset_depr_schedule_doc, get_asset_depr_schedule_name, is_first_day_of_the_month

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=naming_series: · `description`=When an asset depreciates, and by how much. · `documentation`=https://docs.frappe.io/erpnext/asset-depreciation · `editable_grid`=1 · `icon`=trending-down · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset | VARCHAR(140) NOT NULL | FK → asset {link_filters=[["Asset","docstatus","<","2"]]; search_index=1} |
| naming_series | VARCHAR(140) | one of: ACC-ADS-.YYYY.- |
| amended_from | VARCHAR(140) | FK → asset_depreciation_schedule {no_copy=1; print_hide=1; read_only=1} |
| finance_book | VARCHAR(140) | FK → finance_book |
| depreciation_method | VARCHAR(140) | one of: , Straight Line, Double Declining Balance, Written Down Value, Manual {read_only=1} |
| rate_of_depreciation | DECIMAL(18,6) | In Percentage {depends_on=eval:doc.depreciation_method == 'Written Down Value'; read_only=1} |
| total_number_of_depreciations | INT | Total Number of Depreciations {depends_on=total_number_of_depreciations; read_only=1} |
| depreciation_schedule | Table | Child rows → `depreciation_schedule` |
| notes | TEXT | Notes {read_only=1} |
| status | VARCHAR(140) | one of: Draft, Active, Cancelled {read_only=1} |
| frequency_of_depreciation | INT | Frequency of Depreciation (Months) {depends_on=frequency_of_depreciation; read_only=1} |
| expected_value_after_useful_life | DECIMAL(18,6) | Expected Value After Useful Life {read_only=1} |
| finance_book_id | INT | Finance Book Id {print_hide=1; read_only=1} |
| opening_accumulated_depreciation | DECIMAL(18,6) | Opening Accumulated Depreciation {print_hide=1; read_only=1} |
| opening_number_of_booked_depreciations | INT | Opening Number of Booked Depreciations {print_hide=1; read_only=1} |
| daily_prorata_based | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.depreciation_method == "Straight Line" \|\| doc.depreciation_method == "Manual"; print_hide=1; read_only=1} |
| shift_based | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.depreciation_method == "Straight Line"; read_only=1} |
| company | VARCHAR(140) | FK → company {fetch_from=asset.company; read_only=1} |
| value_after_depreciation | DECIMAL(18,6) | Value After Depreciation {read_only=1} |
| net_purchase_amount | DECIMAL(18,6) | Net Purchase Amount {print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| depreciation_details_section | Section Break | Depreciation Details |
| column_break_8 | Column Break |  |
| depreciation_schedule_section | Section Break | Depreciation Schedule |
| details_section | Section Break | Details |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_depreciation_schedule_name (name)
- INDEX ix_asset_depreciation_schedule_asset (name, asset)
- INDEX ix_asset_depreciation_schedule_asset_search (asset)
- INDEX ix_asset_depreciation_schedule_amended_from (name, amended_from)
- INDEX ix_asset_depreciation_schedule_finance_book (name, finance_book)
- INDEX ix_asset_depreciation_schedule_company (name, company)

---

8.6 asset_maintenance

Description: Asset Maintenance — The upkeep tasks an asset needs, and who does them.. Served by the `assets` microservice. Naming: field:asset_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_maintenance\asset_maintenance.py` (+ test file)
- class members (11): validate [ported], is_schedule_changed [method (not ported)], validate_assignee [method (not ported)], validate_asset [method (not ported)], set_task_status [method (not ported)], on_update [pending], on_trash [pending], after_delete [method (not ported)], close_unassigned_todos [method (not ported)], get_active_tasks [method (not ported)], sync_maintenance_tasks [method (not ported)]
- whitelisted server methods (2): calculate_next_due_date, get_maintenance_log
- module functions (3): assign_tasks, update_maintenance_log, get_team_members

Doc meta: `actions`=[] · `autoname`=field:asset_name · `description`=The upkeep tasks an asset needs, and who does them. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-maintenance · `editable_grid`=1 · `icon`=wrench · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset_name | VARCHAR(140) NOT NULL | FK → asset; unique |
| asset_category | VARCHAR(140) | FK → asset_category {fetch_from=asset_name.asset_category; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| maintenance_team | VARCHAR(140) NOT NULL | FK → asset_maintenance_team |
| maintenance_manager | VARCHAR(140) | Maintenance Manager {fetch_from=maintenance_team.maintenance_manager; read_only=1} |
| asset_maintenance_tasks | Table | Child rows → `asset_maintenance_task` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| item_code | Read Only | Item Code |
| item_name | Read Only | Item Name |
| column_break_3 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_9 | Column Break |  |
| maintenance_manager_name | Read Only | Maintenance Manager Name |
| section_break_8 | Section Break | Tasks |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_maintenance_name (name)
- INDEX ix_asset_maintenance_asset_name (name, asset_name)
- UNIQUE INDEX uq_asset_maintenance_asset_name (asset_name)
- INDEX ix_asset_maintenance_asset_category (name, asset_category)
- INDEX ix_asset_maintenance_company (name, company)
- INDEX ix_asset_maintenance_maintenance_team (name, maintenance_team)

---

8.7 asset_maintenance_log

Description: Asset Maintenance Log — A record of maintenance done on an asset.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_maintenance_log\asset_maintenance_log.py` (+ test file)
- class members (8): validate [ported], validate_task [method (not ported)], on_submit [pending], on_cancel [pending], revert_maintenance_task [method (not ported)], drives_task_schedule [method (not ported)], update_maintenance_task [method (not ported)], update_asset_status [method (not ported)]
- module functions (2): update_asset_maintenance_log_status, get_maintenance_tasks

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=A record of maintenance done on an asset. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-maintenance-log · `editable_grid`=1 · `icon`=file-clock · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `track_seen`=1

Permissions (1 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset_maintenance | VARCHAR(140) | FK → asset_maintenance |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-AML-.YYYY.- |
| task | VARCHAR(140) | FK → asset_maintenance_task |
| periodicity | VARCHAR(140) | Periodicity {fetch_from=task.periodicity; read_only=1} |
| due_date | DATE | Due Date {fetch_from=task.next_due_date; read_only=1} |
| completion_date | DATE | Completion Date |
| maintenance_status | VARCHAR(140) NOT NULL | one of: Planned, Completed, Cancelled, Overdue {in_standard_filter=1} |
| has_certificate | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=task.certificate_required} |
| certificate_attachement | VARCHAR(500) | Certificate {depends_on=eval:doc.has_certificate} |
| actions_performed | TEXT | Actions performed {allow_on_submit=1} |
| amended_from | VARCHAR(140) | FK → asset_maintenance_log {no_copy=1; print_hide=1; read_only=1} |
| task_name | VARCHAR(140) | Task Name {fetch_from=task.maintenance_task; in_preview=1; read_only=1} |
| task_assignee_email | VARCHAR(140) | Task Assignee Email {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| asset_name | Read Only | Asset Name |
| column_break_2 | Column Break |  |
| item_code | Read Only | Item Code |
| item_name | Read Only | Item Name |
| section_break_5 | Section Break | Maintenance Details |
| maintenance_type | Read Only | Maintenance Type |
| assign_to_name | Read Only | Assign To |
| column_break_6 | Column Break |  |
| description | Read Only | Description |
| column_break_9 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_maintenance_log_name (name)
- INDEX ix_asset_maintenance_log_asset_maintenance (name, asset_maintenance)
- INDEX ix_asset_maintenance_log_task (name, task)
- INDEX ix_asset_maintenance_log_amended_from (name, amended_from)

---

8.8 asset_maintenance_team

Description: Asset Maintenance Team — The people responsible for maintaining assets.. Served by the `assets` microservice. Naming: field:maintenance_team_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_maintenance_team\asset_maintenance_team.py` (+ test file)
- class members (7): validate [ported], validate_unique_members [method (not ported)], validate_manager_is_member [method (not ported)], validate_removed_members_have_no_tasks [method (not ported)], manager_left_members [method (not ported)], get_members [method (not ported)], get_asset_maintenances [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:maintenance_team_name · `description`=The people responsible for maintaining assets. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-maintenance-team · `editable_grid`=1 · `icon`=user-group · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Quality Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| maintenance_team_name | VARCHAR(140) NOT NULL | unique |
| maintenance_manager | VARCHAR(140) | FK → user |
| company | VARCHAR(140) NOT NULL | FK → company |
| maintenance_team_members | Table | Child rows → `maintenance_team_member` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| maintenance_manager_name | Read Only | Maintenance Manager Name |
| column_break_2 | Column Break |  |
| section_break_2 | Section Break | Team |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_maintenance_team_name (name)
- UNIQUE INDEX uq_asset_maintenance_team_maintenance_team_name (maintenance_team_name)
- INDEX ix_asset_maintenance_team_maintenance_manager (name, maintenance_manager)
- INDEX ix_asset_maintenance_team_company (name, company)

---

8.9 asset_movement

Description: Asset Movement — Moves an asset to another location or person.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: format:ACC-ASM-{YYYY}-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_movement\asset_movement.py` (+ test file)
- class members (18): validate [ported], get_asset_details [method (not ported)], get_employee_companies [method (not ported)], get_last_movement_dates [method (not ported)], validate_duplicate_assets [method (not ported)], validate_asset [method (not ported)], validate_movement [method (not ported)], validate_transaction_date [method (not ported)], validate_location_and_employee [method (not ported)], validate_location [method (not ported)], validate_employee [method (not ported)], on_submit [pending], on_cancel [pending], set_latest_location_and_custodian_in_asset [method (not ported)], get_latest_location_and_custodian [method (not ported)], get_latest_movement_value [method (not ported)], update_asset_location_and_custodian [method (not ported)], log_asset_activity [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=format:ACC-ASM-{YYYY}-{#####} · `description`=Moves an asset to another location or person. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-movement · `grid_page_length`=50 · `icon`=move · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {in_standard_filter=1; remember_last_selected_value=1} |
| purpose | VARCHAR(140) NOT NULL | one of: , Issue, Receipt, Transfer, Transfer and Issue |
| transaction_date | DATETIME(6) NOT NULL | default Now |
| reference_doctype | VARCHAR(140) | FK → doctype {no_copy=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype {no_copy=1} |
| amended_from | VARCHAR(140) | FK → asset_movement {no_copy=1; print_hide=1; read_only=1} |
| assets | Table | Child rows → `asset_movement_item` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| reference | Section Break | Reference |
| section_break_10 | Section Break |  |
| column_break_9 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_movement_name (name)
- INDEX ix_asset_movement_company (name, company)
- INDEX ix_asset_movement_reference_doctype (name, reference_doctype)
- INDEX ix_asset_movement_amended_from (name, amended_from)

---

8.10 asset_repair

Description: Asset Repair — A repair made to an asset, and what it cost.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_repair\asset_repair.py` (+ test file)
- class members (34): validate [ported], on_update [pending], validate_asset [method (not ported)], validate_dates [method (not ported)], validate_purchase_invoices [method (not ported)], validate_duplicate_purchase_invoices [method (not ported)], validate_purchase_invoice_status [method (not ported)], validate_expense_account [method (not ported)], validate_purchase_invoice_repair_cost [method (not ported)], add_repair_activity [method (not ported)], update_status [method (not ported)], calculate_consumed_items_cost [method (not ported)], calculate_repair_cost [method (not ported)], calculate_total_repair_cost [method (not ported)], on_submit [pending], cancel_sabb [method (not ported)], on_cancel [pending], cancel_stock_entry [method (not ported)], after_delete [method (not ported)], on_discard [method (not ported)], close_pending_repair_activity [method (not ported)], check_repair_status [method (not ported)], set_downtime [method (not ported)], update_asset_value [method (not ported)], update_value_after_depreciation [method (not ported)], get_total_value_of_stock_consumed [method (not ported)], decrease_stock_quantity [method (not ported)], set_consumed_items_cost_from_stock_entry [method (not ported)], validate_serial_no [method (not ported)], make_gl_entries [method (not ported)], get_gl_entries [method (not ported)], set_increase_in_asset_life [method (not ported)], get_depreciation_note [method (not ported)], add_asset_activity [method (not ported)]
- whitelisted server methods (2): get_downtime, get_unallocated_repair_cost
- module functions (8): update_asset_status_after_repair, check_asset_repair_access, get_purchase_invoice, get_expense_accounts, _get_expense_accounts_for_purchase_invoice, _get_unallocated_repair_cost, get_allocated_repair_cost, get_total_expense_amount

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `description`=A repair made to an asset, and what it cost. · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-repair · `editable_grid`=1 · `icon`=wrench · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[{"link_doctype":"Stock Entry","link_fieldname":"asset_repair"}] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=asset_name · `track_changes`=1 · `track_seen`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | import | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Quality Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Manufacturing User |  |  | 1 |  | 1 | 1 |  | 1 | 1 | 1 | 1 |  | 1 |
| Accounts User |  |  | 1 |  | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-ASR-.YYYY.- |
| failure_date | DATETIME(6) NOT NULL | Failure Date {columns=1} |
| completion_date | DATETIME(6) | Completion Date {depends_on=eval:doc.repair_status=="Completed"; mandatory_depends_on=eval:doc.repair_status=="Completed"; no_copy=1} |
| repair_status | VARCHAR(140) | one of: Pending, Completed, Cancelled; default Pending {no_copy=1; print_hide=1} |
| description | TEXT | Error Description |
| actions_performed | TEXT | Actions performed |
| downtime | VARCHAR(140) | Downtime {read_only=1} |
| repair_cost | DECIMAL(18,6) | default 0 {read_only=1} |
| amended_from | VARCHAR(140) | FK → asset_repair {no_copy=1; print_hide=1; read_only=1} |
| asset | VARCHAR(140) NOT NULL | FK → asset {columns=1; link_filters=[["Asset","status","not in",["Work In Progress","Capitalized","Sold","Scrapped","Cancelled"]]]} |
| capitalize_repair_cost | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.__islocal} |
| stock_items | Table | Child rows → `asset_repair_consumed_item` {mandatory_depends_on=stock_consumption} |
| cost_center | VARCHAR(140) | FK → cost_center {fetch_from=company.cost_center} |
| project | VARCHAR(140) | FK → project |
| total_repair_cost | DECIMAL(18,6) | Total Repair Cost {read_only=1} |
| increase_in_asset_life | INT | Increase In Asset Life(Months) {depends_on=capitalize_repair_cost; no_copy=1} |
| asset_value_updated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; print_hide=1; read_only=1} |
| company | VARCHAR(140) | FK → company {fetch_from=asset.company} |
| invoices | Table | Child rows → `asset_repair_purchase_invoice` {mandatory_depends_on=eval: doc.repair_status == 'Completed' && doc.repair_cost > 0;; no_copy=1} |
| consumed_items_cost | DECIMAL(18,6) | Consumed Items Cost {depends_on=eval: doc.consumed_items_cost} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (18) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_9 | Section Break | Description |
| column_break_9 | Column Break |  |
| asset_name | Read Only | Asset Name |
| accounting_details | Section Break |  |
| dimension_col_break | Column Break |  |
| stock_consumption_details_section | Section Break | Consumed Stock Items |
| section_break_muyc | Section Break |  |
| column_break_hkem | Column Break |  |
| capitalizations_section | Section Break | Totals |
| column_break_spre | Column Break |  |
| column_break_ajbh | Column Break |  |
| section_break_ltbb | Section Break |  |
| column_break_ewor | Column Break |  |
| column_break_ceuc | Column Break |  |
| column_break_xebe | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimension |
| connection_tab | Tab Break | Connection |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_repair_name (name)
- INDEX ix_asset_repair_amended_from (name, amended_from)
- INDEX ix_asset_repair_asset (name, asset)
- INDEX ix_asset_repair_cost_center (name, cost_center)
- INDEX ix_asset_repair_project (name, project)
- INDEX ix_asset_repair_company (name, company)

---

8.11 asset_shift_allocation

Description: Asset Shift Allocation — Changes how many shifts an asset works, which changes its depreciation.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_shift_allocation\asset_shift_allocation.py` (+ test file)
- class members (20): validate [ported], after_insert [pending], before_submit [method (not ported)], on_submit [pending], on_cancel [pending], set_booked_journal_entries [method (not ported)], validate_invalid_shift_change [method (not ported)], update_depr_schedule [method (not ported)], adjust_depr_shifts [method (not ported)], calculate_shift_factor_diff [method (not ported)], reduce_depr_shifts [method (not ported)], get_last_changed_row_index [method (not ported)], add_depr_shifts [method (not ported)], add_schedule_row [method (not ported)], get_finance_book_row [method (not ported)], modify_depr_schedule [method (not ported)], fetch_and_set_depr_schedule [method (not ported)], create_new_asset_depr_schedule [method (not ported)], restore_previous_depr_schedule [method (not ported)], validate_previous_depr_schedule_restorable [method (not ported)]
- module functions (2): replace_active_depr_schedule, get_schedule_rows

Doc meta: `actions`=[] · `autoname`=naming_series: · `description`=Changes how many shifts an asset works, which changes its depreciation. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-shift-allocation · `icon`=clipboard-clock · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | amend | cancel | submit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amended_from | VARCHAR(140) | FK → asset_shift_allocation {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| asset | VARCHAR(140) NOT NULL | FK → asset |
| finance_book | VARCHAR(140) | FK → finance_book |
| previous_depreciation_schedule | VARCHAR(140) | FK → asset_depreciation_schedule; The depreciation schedule this allocation replaced, restored when the allocation is cancelled {no_copy=1; print_hide=1; read_only=1} |
| depreciation_schedule | Table | Child rows → `depreciation_schedule` {no_copy=1; read_only=1} |
| naming_series | VARCHAR(140) NOT NULL | one of: ACC-ASA-.YYYY.- |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_esaa | Section Break |  |
| column_break_tdae | Column Break |  |
| depreciation_schedule_section | Section Break | Depreciation Schedule |
| column_break_jomc | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_shift_allocation_name (name)
- INDEX ix_asset_shift_allocation_amended_from (name, amended_from)
- INDEX ix_asset_shift_allocation_amended_from_search (amended_from)
- INDEX ix_asset_shift_allocation_asset (name, asset)
- INDEX ix_asset_shift_allocation_finance_book (name, finance_book)
- INDEX ix_asset_shift_allocation_previous_depreciation_schedule (name, previous_depreciation_schedule)

---

8.12 asset_shift_factor

Description: Asset Shift Factor — How much faster an asset depreciates on a given shift.. Served by the `assets` microservice. Naming: field:shift_name. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_shift_factor\asset_shift_factor.py` (+ test file)
- class members (3): validate [ported], validate_shift_factor [method (not ported)], validate_default [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:shift_name · `description`=How much faster an asset depreciates on a given shift. · `icon`=gauge · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Quality Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| shift_name | VARCHAR(140) NOT NULL | unique |
| shift_factor | DECIMAL(18,6) NOT NULL | Shift Factor |
| default | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_shift_factor_name (name)
- UNIQUE INDEX uq_asset_shift_factor_shift_name (shift_name)

---

8.13 asset_value_adjustment

Description: Asset Value Adjustment — Changes an asset's value outside its depreciation.. Served by the `assets` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_value_adjustment\asset_value_adjustment.py` (+ test file)
- class members (24): validate [ported], before_cancel [method (not ported)], validate_asset_not_split [method (not ported)], validate_asset_submitted [method (not ported)], validate_asset_not_disposed [method (not ported)], validate_date [method (not ported)], validate_new_asset_value [method (not ported)], validate_finance_book [method (not ported)], validate_finance_book_is_set_on_asset [method (not ported)], validate_asset_has_no_named_finance_book [method (not ported)], validate_difference_amount [method (not ported)], set_difference_amount [method (not ported)], set_current_asset_value [method (not ported)], on_submit [pending], on_cancel [pending], make_asset_revaluation_entry [method (not ported)], get_entry_for_asset_value_decrease [method (not ported)], get_entry_for_asset_value_increase [method (not ported)], update_accounting_dimensions [method (not ported)], cancel_asset_revaluation_entry [method (not ported)], update_asset [method (not ported)], update_asset_value_after_depreciation [method (not ported)], get_adjusted_salvage_value_amount [method (not ported)], get_adjustment_note [method (not ported)]
- whitelisted server methods (1): get_value_of_accounting_dimensions

Doc meta: `actions`=[] · `description`=Changes an asset's value outside its depreciation. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/asset-value-adjustment · `editable_grid`=1 · `icon`=sliders-horizontal · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=asset · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| asset | VARCHAR(140) NOT NULL | FK → asset |
| finance_book | VARCHAR(140) | FK → finance_book |
| journal_entry | VARCHAR(140) | FK → journal_entry {no_copy=1; read_only=1} |
| date | DATE NOT NULL | Date |
| current_asset_value | DECIMAL(18,6) NOT NULL | Current Asset Value {read_only=1} |
| new_asset_value | DECIMAL(18,6) NOT NULL | New Asset Value {no_copy=1} |
| difference_amount | DECIMAL(18,6) | Difference Amount {no_copy=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| amended_from | VARCHAR(140) | FK → asset_value_adjustment {no_copy=1; print_hide=1; read_only=1} |
| difference_account | VARCHAR(140) NOT NULL | FK → account {no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| asset_category | Read Only | Asset Category |
| column_break_4 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| value_details_section | Section Break | Value Details |
| column_break_11 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_value_adjustment_name (name)
- INDEX ix_asset_value_adjustment_company (name, company)
- INDEX ix_asset_value_adjustment_asset (name, asset)
- INDEX ix_asset_value_adjustment_finance_book (name, finance_book)
- INDEX ix_asset_value_adjustment_journal_entry (name, journal_entry)
- INDEX ix_asset_value_adjustment_cost_center (name, cost_center)
- INDEX ix_asset_value_adjustment_amended_from (name, amended_from)
- INDEX ix_asset_value_adjustment_difference_account (name, difference_account)

---

8.14 location

Description: Location — A place where your assets are kept.. Served by the `assets` microservice. Nested-set tree (lft/rgt). Naming: field:location_name. Ported controller: —.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\location\location.py` (+ test file)
- class members (11): validate [pending], on_update [pending], on_trash [pending], validate_coordinates [method (not ported)], calculate_location_area [method (not ported)], get_location_features [method (not ported)], set_location_features [method (not ported)], after_rename [pending], update_ancestor_location_features [method (not ported)], get_subtree_features [method (not ported)], get_own_features [method (not ported)]
- whitelisted server methods (2): get_children, add_node
- module functions (6): get_location_docs, set_features_in_ancestor, compute_area, _polygon_area, _ring_area, on_doctype_update

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:location_name · `default_view`=Tree · `description`=A place where your assets are kept. · `editable_grid`=1 · `icon`=map-pin · `is_tree`=1 · `links`=[] · `naming_rule`=By fieldname · `nsm_parent_field`=parent_location · `quick_entry`=1 · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (5 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Stock Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Quality Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| location_name | VARCHAR(140) NOT NULL | unique {no_copy=1} |
| parent_location | VARCHAR(140) | FK → location {ignore_user_permissions=1; in_import_template=1; search_index=1} |
| is_container | TINYINT(1) NOT NULL DEFAULT 0 | Check if it is a hydroponic unit; default 0 |
| is_group | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {bold=1; in_import_template=1} |
| latitude | DECIMAL(18,6) | Latitude {fetch_from=parent_location.latitude} |
| longitude | DECIMAL(18,6) | Longitude {fetch_from=parent_location.longitude} |
| area | DECIMAL(18,6) | Area {read_only=1} |
| area_uom | VARCHAR(140) | FK → uom {depends_on=eval:doc.area} |
| location | JSON | Location |
| lft | INT | lft {no_copy=1; print_hide=1; read_only=1} |
| rgt | INT | rgt {no_copy=1; print_hide=1; read_only=1} |
| old_parent | VARCHAR(140) | Old Parent {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_details | Column Break |  |
| sb_location_details | Section Break | Location Details |
| cb_latlong | Column Break |  |
| sb_geolocation | Section Break |  |
| tree_details | Section Break | Tree Details |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_location_name (name)
- UNIQUE INDEX uq_location_location_name (location_name)
- INDEX ix_location_parent_location (name, parent_location)
- INDEX ix_location_parent_location_search (parent_location)
- INDEX ix_location_area_uom (name, area_uom)

---

## Child Tables

8.15 asset_capitalization_asset_item

Description: Asset Capitalization Asset Item — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_capitalization_asset_item\asset_capitalization_asset_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset | VARCHAR(140) NOT NULL | FK → asset |
| asset_name | VARCHAR(140) | Asset Name {fetch_from=asset.asset_name; read_only=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item {fetch_from=asset.item_code; read_only=1} |
| item_name | VARCHAR(140) | Item Name {read_only=1} |
| asset_value | DECIMAL(18,6) | default 0 {read_only=1} |
| fixed_asset_account | VARCHAR(140) | FK → account {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| project | VARCHAR(140) | FK → project {allow_on_submit=1} |
| finance_book | VARCHAR(140) | FK → finance_book |
| current_asset_value | DECIMAL(18,6) | Current Asset Value {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break | Value |
| column_break_9 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_capitalization_asset_item_name (name)
- INDEX ix_asset_capitalization_asset_item_asset (name, asset)
- INDEX ix_asset_capitalization_asset_item_item_code (name, item_code)
- INDEX ix_asset_capitalization_asset_item_fixed_asset_account (name, fixed_asset_account)
- INDEX ix_asset_capitalization_asset_item_cost_center (name, cost_center)
- INDEX ix_asset_capitalization_asset_item_project (name, project)
- INDEX ix_asset_capitalization_asset_item_finance_book (name, finance_book)

---

8.16 asset_capitalization_service_item

Description: Asset Capitalization Service Item — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_capitalization_service_item\asset_capitalization_service_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| item_code | VARCHAR(140) | FK → item {bold=1} |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| expense_account | VARCHAR(140) NOT NULL | FK → account |
| qty | DECIMAL(18,6) | default 1 {columns=1; non_negative=1} |
| uom | VARCHAR(140) | FK → uom {columns=1; fetch_from=item_code.stock_uom} |
| rate | DECIMAL(18,6) | Rate |
| amount | DECIMAL(18,6) | default 0 {read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break | Qty and Rate |
| column_break_9 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_capitalization_service_item_name (name)
- INDEX ix_asset_capitalization_service_item_item_code (name, item_code)
- INDEX ix_asset_capitalization_service_item_expense_account (name, expense_account)
- INDEX ix_asset_capitalization_service_item_uom (name, uom)
- INDEX ix_asset_capitalization_service_item_cost_center (name, cost_center)

---

8.17 asset_capitalization_stock_item

Description: Asset Capitalization Stock Item — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_capitalization_stock_item\asset_capitalization_stock_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse |
| batch_no | VARCHAR(140) | FK → batch {depends_on=eval:doc.use_serial_batch_fields === 1; no_copy=1; print_hide=1} |
| stock_qty | DECIMAL(18,6) | Quantity {columns=1; non_negative=1} |
| stock_uom | VARCHAR(140) NOT NULL | FK → uom {columns=1; fetch_from=item_code.stock_uom; read_only=1} |
| valuation_rate | DECIMAL(18,6) | Valuation Rate {read_only=1} |
| amount | DECIMAL(18,6) | default 0 {read_only=1} |
| serial_no | TEXT | Serial No {depends_on=eval:doc.use_serial_batch_fields === 1; print_hide=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| item_name | VARCHAR(140) | Item Name {fetch_from=item_code.item_name; read_only=1} |
| actual_qty | DECIMAL(18,6) | Actual Qty in Warehouse {no_copy=1; read_only=1} |
| cost_center | VARCHAR(140) | FK → cost_center |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle {depends_on=eval:doc.use_serial_batch_fields === 0 \|\| doc.docstatus === 1; no_copy=1; print_hide=1} |
| use_serial_batch_fields | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| purchase_receipt_item | VARCHAR(140) | Purchase Receipt Item |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (11) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_6 | Section Break | Purchase Details |
| column_break_9 | Column Break |  |
| batch_and_serial_no_section | Section Break | Batch and Serial No |
| column_break_13 | Column Break |  |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |
| section_break_bfqc | Section Break |  |
| column_break_mbuv | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_capitalization_stock_item_name (name)
- INDEX ix_asset_capitalization_stock_item_warehouse (name, warehouse)
- INDEX ix_asset_capitalization_stock_item_batch_no (name, batch_no)
- INDEX ix_asset_capitalization_stock_item_stock_uom (name, stock_uom)
- INDEX ix_asset_capitalization_stock_item_item_code (name, item_code)
- INDEX ix_asset_capitalization_stock_item_cost_center (name, cost_center)
- INDEX ix_asset_capitalization_stock_item_serial_and_batch_bundle (name, serial_and_batch_bundle)

---

8.18 asset_category_account

Description: Asset Category Account — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_category_account\asset_category_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company_name | VARCHAR(140) NOT NULL | FK → company {columns=2; remember_last_selected_value=1} |
| fixed_asset_account | VARCHAR(140) NOT NULL | FK → account {columns=2} |
| accumulated_depreciation_account | VARCHAR(140) | FK → account {columns=2; in_import_template=1} |
| depreciation_expense_account | VARCHAR(140) | FK → account {columns=2; in_import_template=1} |
| capital_work_in_progress_account | VARCHAR(140) | FK → account {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_category_account_name (name)
- INDEX ix_asset_category_account_company_name (name, company_name)
- INDEX ix_asset_category_account_fixed_asset_account (name, fixed_asset_account)
- INDEX ix_asset_category_account_accumulated_depreciation_account (name, accumulated_depreciation_account)
- INDEX ix_asset_category_account_depreciation_expense_account (name, depreciation_expense_account)
- INDEX ix_asset_category_account_capital_work_in_progress_account (name, capital_work_in_progress_account)

---

8.19 asset_finance_book

Description: Asset Finance Book — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_finance_book\asset_finance_book.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| finance_book | VARCHAR(140) | FK → finance_book {columns=2} |
| depreciation_method | VARCHAR(140) NOT NULL | one of: , Straight Line, Double Declining Balance, Written Down Value, Manual |
| total_number_of_depreciations | INT NOT NULL | Total Number of Depreciations {columns=2} |
| frequency_of_depreciation | INT NOT NULL | Frequency of Depreciation (Months) {columns=2} |
| depreciation_start_date | DATE | Depreciation Posting Date {mandatory_depends_on=eval:parent.doctype == 'Asset'} |
| expected_value_after_useful_life | DECIMAL(18,6) | Expected Value After Useful Life; default 0 {columns=1; depends_on=eval:parent.doctype == 'Asset'} |
| value_after_depreciation | DECIMAL(18,6) | Value After Depreciation {no_copy=1; print_hide=1; read_only=1} |
| value_adjustment_amount | DECIMAL(18,6) | Net change from Asset Value Adjustments {depends_on=value_adjustment_amount; no_copy=1; print_hide=1; read_only=1} |
| rate_of_depreciation | DECIMAL(18,6) | Rate of Depreciation (%) {depends_on=eval:doc.depreciation_method == 'Written Down Value'; mandatory_depends_on=eval:doc.depreciation_method == 'Written Down Value'; no_copy=1} |
| is_rate_of_depreciation_entered | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| salvage_value_percentage | DECIMAL(18,6) | Salvage Value Percentage |
| daily_prorata_based | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| shift_based | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.depreciation_method == "Straight Line"} |
| total_number_of_booked_depreciations | INT | default 0 {depends_on=total_number_of_booked_depreciations; no_copy=1; read_only=1} |
| increase_in_asset_life | INT | via Asset Repair {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| section_break_jkdf | Section Break |  |
| column_break_sigk | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_finance_book_name (name)
- INDEX ix_asset_finance_book_finance_book (name, finance_book)

---

8.20 asset_maintenance_task

Description: Asset Maintenance Task — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_maintenance_task\asset_maintenance_task.py`

Doc meta: `actions`=[] · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| maintenance_task | VARCHAR(140) NOT NULL | Maintenance Task {in_filter=1; in_standard_filter=1} |
| maintenance_type | VARCHAR(140) | one of: Preventive Maintenance, Calibration |
| maintenance_status | VARCHAR(140) NOT NULL | one of: Planned, Overdue, Cancelled |
| start_date | DATE NOT NULL | default Today |
| periodicity | VARCHAR(140) NOT NULL | one of: , Daily, Weekly, Monthly, Quarterly, Half-yearly, Yearly, 2 Yearly, 3 Yearly |
| end_date | DATE | End Date |
| certificate_required | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {search_index=1; set_only_once=1} |
| assign_to | VARCHAR(140) | FK → user |
| next_due_date | DATE | Next Due Date |
| last_completion_date | DATE | Last Completion Date |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_2 | Section Break |  |
| column_break_4 | Column Break |  |
| section_break_9 | Section Break |  |
| column_break_10 | Column Break |  |
| assign_to_name | Read Only | Assign to Name |
| section_break_10 | Section Break |  |
| column_break_14 | Column Break |  |
| section_break_7 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_maintenance_task_name (name)
- INDEX ix_asset_maintenance_task_certificate_required_search (certificate_required)
- INDEX ix_asset_maintenance_task_assign_to (name, assign_to)

---

8.21 asset_movement_item

Description: Asset Movement Item — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_movement_item\asset_movement_item.py`

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| asset | VARCHAR(140) NOT NULL | FK → asset |
| asset_name | VARCHAR(140) | Asset Name {fetch_from=asset.asset_name; read_only=1} |
| source_location | VARCHAR(140) | FK → location |
| target_location | VARCHAR(140) | FK → location |
| from_employee | VARCHAR(140) | FK → employee {ignore_user_permissions=1} |
| to_employee | VARCHAR(140) | FK → employee {ignore_user_permissions=1} |
| company | VARCHAR(140) | FK → company {read_only=1} |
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
- UNIQUE INDEX uk_asset_movement_item_name (name)
- INDEX ix_asset_movement_item_asset (name, asset)
- INDEX ix_asset_movement_item_source_location (name, source_location)
- INDEX ix_asset_movement_item_target_location (name, target_location)
- INDEX ix_asset_movement_item_from_employee (name, from_employee)
- INDEX ix_asset_movement_item_to_employee (name, to_employee)
- INDEX ix_asset_movement_item_company (name, company)

---

8.22 asset_repair_consumed_item

Description: Asset Repair Consumed Item — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_repair_consumed_item\asset_repair_consumed_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| valuation_rate | DECIMAL(18,6) | Valuation Rate |
| consumed_quantity | VARCHAR(140) | Consumed Quantity |
| total_value | DECIMAL(18,6) | Total Value {read_only=1} |
| serial_no | TEXT | Serial No {print_hide=1} |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| serial_and_batch_bundle | VARCHAR(140) | FK → serial_and_batch_bundle |
| warehouse | VARCHAR(140) NOT NULL | FK → warehouse |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| pick_serial_and_batch | Button | Pick Serial / Batch |
| column_break_xzfr | Column Break |  |
| serial_batch_entries_section | Section Break | Serial / Batch Entries |
| serial_batch_entries_html | HTML |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_repair_consumed_item_name (name)
- INDEX ix_asset_repair_consumed_item_item_code (name, item_code)
- INDEX ix_asset_repair_consumed_item_serial_and_batch_bundle (name, serial_and_batch_bundle)
- INDEX ix_asset_repair_consumed_item_warehouse (name, warehouse)

---

8.23 asset_repair_purchase_invoice

Description: Asset Repair Purchase Invoice — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\asset_repair_purchase_invoice\asset_repair_purchase_invoice.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| purchase_invoice | VARCHAR(140) | FK → purchase_invoice |
| expense_account | VARCHAR(140) NOT NULL | FK → account |
| repair_cost | DECIMAL(18,6) NOT NULL | Repair Cost {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_asset_repair_purchase_invoice_name (name)
- INDEX ix_asset_repair_purchase_invoice_purchase_invoice (name, purchase_invoice)
- INDEX ix_asset_repair_purchase_invoice_expense_account (name, expense_account)

---

8.24 depreciation_schedule

Description: Depreciation Schedule — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\depreciation_schedule\depreciation_schedule.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| schedule_date | DATE NOT NULL | Schedule Date |
| depreciation_amount | DECIMAL(18,6) NOT NULL | Depreciation Amount |
| accumulated_depreciation_amount | DECIMAL(18,6) | Accumulated Depreciation Amount {read_only=1} |
| journal_entry | VARCHAR(140) | FK → journal_entry {depends_on=eval:doc.docstatus==1; read_only=1; search_index=1} |
| shift | VARCHAR(140) | FK → asset_shift_factor |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| make_depreciation_entry | Button | Make Depreciation Entry |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_depreciation_schedule_name (name)
- INDEX ix_depreciation_schedule_journal_entry (name, journal_entry)
- INDEX ix_depreciation_schedule_journal_entry_search (journal_entry)
- INDEX ix_depreciation_schedule_shift (name, shift)

---

8.25 linked_location

Description: Linked Location — child table rows embedded in parent documents. Served by the `assets` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\linked_location\linked_location.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| location | VARCHAR(140) NOT NULL | FK → location |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_linked_location_name (name)
- INDEX ix_linked_location_location (name, location)

---

8.26 maintenance_team_member

Description: Maintenance Team Member — child table rows embedded in parent documents. Served by the `assets` microservice. Naming: hash.

Sensitivity: Internal

Python source: `erpnext\erpnext\assets\doctype\maintenance_team_member\maintenance_team_member.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| team_member | VARCHAR(140) NOT NULL | FK → user |
| full_name | VARCHAR(140) | Full Name {fetch_from=team_member.full_name; in_filter=1; in_standard_filter=1; read_only=1} |
| maintenance_role | VARCHAR(140) NOT NULL | FK → role {in_filter=1; in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_maintenance_team_member_name (name)
- INDEX ix_maintenance_team_member_team_member (name, team_member)
- INDEX ix_maintenance_team_member_maintenance_role (name, maintenance_role)

---
