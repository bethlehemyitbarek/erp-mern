# W5: Buying — Functional Requirements

> ERPNext-MERN · 19 DocTypes (10 standalone, 9 child) · 10 requirements

## Overview

Procurement: request for quotation, supplier quotations, purchase orders with taxes and schedules, supplier master data and buying settings.

## Requirements

### BY-01: Buying Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-01 |
| Requirement Name | Buying Settings |
| Module | Buying / DocType Buying Settings |
| Priority | P2 |
| Actor | System Manager, Purchase Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/buying_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\buying_settings\buying_settings.py` — 4 class members, 5 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain Buying Settings records in the Buying module. References: `supplier_group` → Supplier Group; `buying_price_list` → Price List; `role_to_override_stop_action` → Role; `fixed_email` → Email Account. Flags: `maintain_same_rate`, `allow_multiple_items`, `bill_for_rejected_quantity_in_purchase_invoice`, `disable_last_purchase_rate`, `set_landed_cost_based_on_purchase_invoice_rate`, `use_transaction_date_exchange_rate`, `auto_create_subcontracting_order`, `auto_create_purchase_receipt`, `allow_zero_qty_in_purchase_order`, `allow_zero_qty_in_request_for_quotation`, `allow_zero_qty_in_supplier_quotation`, `set_valuation_rate_for_rejected_materials`, `validate_consumed_qty`, `allow_negative_rates_for_items`, `load_supplier_overview`. The system shall reject the record with `Invalid backflush basis` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 48 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a Buying Settings violating the rule, WHEN it is saved, THEN the system blocks with "Invalid backflush basis" |
| System Impact | table `buying_settings` in service `buying`; controller `services/buying/controllers/buying_settings.js` |

### BY-02: Purchase Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-02 |
| Requirement Name | Purchase Order |
| Module | Buying / DocType Purchase Order |
| Priority | P0 |
| Actor | Purchase Manager, Purchase User |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/purchase_order.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\purchase_order\purchase_order.py` — 32 class members, 4 module functions; lifecycle hooks pending port: onload, before_validate, on_submit, on_cancel; whitelisted: close_or_unclose_purchase_orders, update_status |
| Description | The system shall maintain Purchase Order records in the Buying module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `supplier` (Supplier), `company` (Company), `transaction_date` (Date), `currency` (Currency), `conversion_rate` (Exchange Rate), `items` (Items), `status` (Status). References: `supplier` → Supplier; `company` → Company; `amended_from` → Purchase Order; `customer` → Customer; `customer_contact_person` → Contact; `supplier_address` → Address; `contact_person` → Contact; `shipping_address` → Address; `currency` → Currency; `buying_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `supplier_warehouse` → Warehouse; `taxes_and_charges` → Purchase Taxes and Charges Template; `shipping_rule` → Shipping Rule; `payment_terms_template` → Payment Terms Template; `tc_name` → Terms and Conditions; `ref_sq` → Supplier Quotation; `party_account_currency` → Currency; `inter_company_order_reference` → Sales Order; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `auto_repeat` → Auto Repeat; `tax_category` → Tax Category; `set_reserve_warehouse` → Warehouse; `billing_address` → Address; `represents_company` → Company; `cost_center` → Cost Center; `project` → Project; `set_from_warehouse` → Warehouse; `incoterm` → Incoterm; `dispatch_address` → Address; `supplier_group` → Supplier Group; `mps` → Master Production Schedule. Child tables: `items` (Purchase Order Item); `pricing_rules` (Pricing Rule Detail); `taxes` (Purchase Taxes and Charges); `payment_schedule` (Payment Schedule); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `ignore_pricing_rule`, `is_subcontracted`, `disable_rounded_total`, `group_same_items`, `is_internal_supplier`, `has_unit_price_items`. The system shall reject the record with `Purchase Order requires items` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 155 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Purchase Order, WHEN required fields (naming_series, supplier, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Purchase Order violating the rule, WHEN it is saved, THEN the system blocks with "Purchase Order requires items"<br>- GIVEN a submitted Purchase Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `purchase_order` in service `buying`; controller `services/buying/controllers/purchase_order.js` |

### BY-03: Request for Quotation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-03 |
| Requirement Name | Request for Quotation |
| Module | Buying / DocType Request for Quotation |
| Priority | P0 |
| Actor | Manufacturing Manager, Purchase Manager, Purchase User |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/request_for_quotation.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\request_for_quotation\request_for_quotation.py` — 26 class members, 7 module functions; lifecycle hooks pending port: before_validate, on_submit, before_print, on_cancel; whitelisted: send_supplier_emails, get_pdf, get_supplier_tag |
| Description | The system shall maintain Request for Quotation records in the Buying module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `company` (Company), `transaction_date` (Date), `suppliers` (Suppliers), `items` (Items), `status` (Status), `subject` (Subject). References: `company` → Company; `vendor` → Supplier; `email_template` → Email Template; `tc_name` → Terms and Conditions; `select_print_heading` → Print Heading; `letter_head` → Letter Head; `opportunity` → Opportunity; `amended_from` → Request for Quotation; `incoterm` → Incoterm; `billing_address` → Address; `shipping_address` → Address. Child tables: `suppliers` (Request for Quotation Supplier); `items` (Request for Quotation Item). Flags: `send_attached_files`, `send_document_print`, `has_unit_price_items`, `use_html`. The system shall reject the record with `At least one Supplier is required` when the rule fails. The system shall reject the record with `At least one Item is required` when the rule fails. The system shall reject the record with `Supplier row missing supplier` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 42 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Request for Quotation, WHEN required fields (naming_series, company, transaction_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Request for Quotation violating the rule, WHEN it is saved, THEN the system blocks with "At least one Supplier is required"<br>- GIVEN a Request for Quotation violating the rule, WHEN it is saved, THEN the system blocks with "At least one Item is required"<br>- GIVEN a Request for Quotation violating the rule, WHEN it is saved, THEN the system blocks with "Supplier row missing supplier"<br>- GIVEN a submitted Request for Quotation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `request_for_quotation` in service `buying`; controller `services/buying/controllers/request_for_quotation.js` |

### BY-04: Supplier [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-04 |
| Requirement Name | Supplier |
| Module | Buying / DocType Supplier |
| Priority | P1 |
| Actor | Purchase Manager, Purchase Master Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier\supplier.py` — 18 class members, 1 module functions; lifecycle hooks pending port: onload, before_save, autoname, on_update, on_trash, before_rename, after_rename |
| Description | The system shall maintain Supplier records in the Buying module. Each record shall be named per rule `naming_series:`. Required fields: `supplier_name` (Supplier Name), `supplier_type` (Supplier Type). References: `country` → Country; `default_bank_account` → Bank Account; `tax_category` → Tax Category; `tax_withholding_category` → Tax Withholding Category; `represents_company` → Company; `supplier_group` → Supplier Group; `language` → Language; `default_currency` → Currency; `default_price_list` → Price List; `payment_terms` → Payment Terms Template; `supplier_primary_contact` → Contact; `supplier_primary_address` → Address; `tax_withholding_group` → Tax Withholding Group; `gender` → Gender. Child tables: `companies` (Allowed To Transact With); `accounts` (Party Account); `portal_users` (Portal User); `customer_numbers` (Customer Number At Supplier). Flags: `is_transporter`, `is_internal_supplier`, `disabled`, `warn_rfqs`, `warn_pos`, `prevent_rfqs`, `prevent_pos`, `on_hold`, `is_frozen`, `allow_purchase_invoice_creation_without_purchase_order`, `allow_purchase_invoice_creation_without_purchase_receipt`, `restrict_to_companies`. The system shall reject the record with `Supplier Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 82 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Supplier, WHEN required fields (supplier_name, supplier_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier violating the rule, WHEN it is saved, THEN the system blocks with "Supplier Name is mandatory" |
| System Impact | table `supplier` in service `buying`; controller `services/buying/controllers/supplier.js` |

### BY-05: Supplier Quotation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-05 |
| Requirement Name | Supplier Quotation |
| Module | Buying / DocType Supplier Quotation |
| Priority | P0 |
| Actor | Manufacturing Manager, Purchase Manager, Purchase User |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier_quotation.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier_quotation\supplier_quotation.py` — 13 class members, 2 module functions; lifecycle hooks pending port: before_validate, on_submit, on_cancel, on_trash |
| Description | The system shall maintain Supplier Quotation records in the Buying module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `supplier` (Supplier), `transaction_date` (Date), `company` (Company), `currency` (Currency), `conversion_rate` (Exchange Rate), `items` (Items), `status` (Status). References: `supplier` → Supplier; `amended_from` → Supplier Quotation; `company` → Company; `supplier_address` → Address; `contact_person` → Contact; `currency` → Currency; `buying_price_list` → Price List; `price_list_currency` → Currency; `tax_category` → Tax Category; `shipping_rule` → Shipping Rule; `taxes_and_charges` → Purchase Taxes and Charges Template; `tc_name` → Terms and Conditions; `select_print_heading` → Print Heading; `letter_head` → Letter Head; `auto_repeat` → Auto Repeat; `opportunity` → Opportunity; `incoterm` → Incoterm; `shipping_address` → Address; `billing_address` → Address; `cost_center` → Cost Center; `project` → Project. Child tables: `items` (Supplier Quotation Item); `pricing_rules` (Pricing Rule Detail); `taxes` (Purchase Taxes and Charges); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `ignore_pricing_rule`, `disable_rounded_total`, `group_same_items`, `is_subcontracted`, `has_unit_price_items`. The system shall reject the record with `Supplier Quotation requires items` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 111 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Supplier Quotation, WHEN required fields (naming_series, supplier, transaction_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier Quotation violating the rule, WHEN it is saved, THEN the system blocks with "Supplier Quotation requires items"<br>- GIVEN a submitted Supplier Quotation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `supplier_quotation` in service `buying`; controller `services/buying/controllers/supplier_quotation.js` |

### BY-06: Supplier Scorecard [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-06 |
| Requirement Name | Supplier Scorecard |
| Module | Buying / DocType Supplier Scorecard |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier_scorecard.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier_scorecard\supplier_scorecard.py` — 11 class members, 9 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Supplier Scorecard records in the Buying module. Each record shall be named per rule `field:supplier`. Required fields: `period` (Evaluation Period), `weighting_function` (Weighting Function), `standings` (Scoring Standings), `criteria` (Scoring Criteria). References: `supplier` → Supplier; `employee` → Employee. Child tables: `standings` (Supplier Scorecard Scoring Standing); `criteria` (Supplier Scorecard Scoring Criteria). Flags: `warn_rfqs`, `warn_pos`, `prevent_rfqs`, `prevent_pos`, `notify_supplier`, `notify_employee`. The system shall reject the record with `Supplier is required` when the rule fails. The system shall reject the record with `Evaluation Period is required` when the rule fails. The system shall reject the record with `Period is required` when the rule fails. The system shall reject the record with `Criteria row missing criteria_name` when the rule fails. The system shall reject the record with `Criteria weights must total 100, got ${weightTotal}` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 21 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Supplier Scorecard, WHEN required fields (period, weighting_function, standings) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier Scorecard violating the rule, WHEN it is saved, THEN the system blocks with "Supplier is required"<br>- GIVEN a Supplier Scorecard violating the rule, WHEN it is saved, THEN the system blocks with "Evaluation Period is required"<br>- GIVEN a Supplier Scorecard violating the rule, WHEN it is saved, THEN the system blocks with "Period is required"<br>- GIVEN a Supplier Scorecard violating the rule, WHEN it is saved, THEN the system blocks with "Criteria row missing criteria_name"<br>- GIVEN a Supplier Scorecard violating the rule, WHEN it is saved, THEN the system blocks with "Criteria weights must total 100, got ${weightTotal}" |
| System Impact | table `supplier_scorecard` in service `buying`; controller `services/buying/controllers/supplier_scorecard.js` |

### BY-07: Supplier Scorecard Criteria [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-07 |
| Requirement Name | Supplier Scorecard Criteria |
| Module | Buying / DocType Supplier Scorecard Criteria |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier_scorecard_criteria.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier_scorecard_criteria\supplier_scorecard_criteria.py` — 3 class members, 3 module functions; whitelisted: get_criteria_list |
| Description | The system shall maintain Supplier Scorecard Criteria records in the Buying module. Each record shall be named per rule `field:criteria_name`. Required fields: `criteria_name` (Criteria Name), `max_score` (Max Score), `formula` (Criteria Formula). The system shall reject the record with `Criteria Name is required` when the rule fails. The system shall reject the record with `Max Score must be > 0` when the rule fails. The system shall reject the record with `Weight must be between 0 and 100` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Supplier Scorecard Criteria, WHEN required fields (criteria_name, max_score, formula) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier Scorecard Criteria violating the rule, WHEN it is saved, THEN the system blocks with "Criteria Name is required"<br>- GIVEN a Supplier Scorecard Criteria violating the rule, WHEN it is saved, THEN the system blocks with "Max Score must be > 0"<br>- GIVEN a Supplier Scorecard Criteria violating the rule, WHEN it is saved, THEN the system blocks with "Weight must be between 0 and 100" |
| System Impact | table `supplier_scorecard_criteria` in service `buying`; controller `services/buying/controllers/supplier_scorecard_criteria.js` |

### BY-08: Supplier Scorecard Period [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-08 |
| Requirement Name | Supplier Scorecard Period |
| Module | Buying / DocType Supplier Scorecard Period |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier_scorecard_period.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier_scorecard_period\supplier_scorecard_period.py` — 10 class members, 5 module functions |
| Description | The system shall maintain Supplier Scorecard Period records in the Buying module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `supplier` (Supplier), `naming_series` (Naming Series), `start_date` (Start Date), `end_date` (End Date), `criteria` (Criteria), `scorecard` (Supplier Scorecard Setup). References: `supplier` → Supplier; `scorecard` → Supplier Scorecard; `amended_from` → Supplier Scorecard Period. Child tables: `criteria` (Supplier Scorecard Scoring Criteria); `variables` (Supplier Scorecard Scoring Variable). The system shall reject the record with `Period Name is required` when the rule fails. The system shall reject the record with `Start and End Date are required` when the rule fails. The system shall reject the record with `Start Date cannot be after End Date` when the rule fails. The system shall reject the record with `Total Score must be between 0 and 100` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Supplier Scorecard Period, WHEN required fields (supplier, naming_series, start_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier Scorecard Period violating the rule, WHEN it is saved, THEN the system blocks with "Period Name is required"<br>- GIVEN a Supplier Scorecard Period violating the rule, WHEN it is saved, THEN the system blocks with "Start and End Date are required"<br>- GIVEN a Supplier Scorecard Period violating the rule, WHEN it is saved, THEN the system blocks with "Start Date cannot be after End Date"<br>- GIVEN a Supplier Scorecard Period violating the rule, WHEN it is saved, THEN the system blocks with "Total Score must be between 0 and 100"<br>- GIVEN a submitted Supplier Scorecard Period, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `supplier_scorecard_period` in service `buying`; controller `services/buying/controllers/supplier_scorecard_period.js` |

### BY-09: Supplier Scorecard Standing [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-09 |
| Requirement Name | Supplier Scorecard Standing |
| Module | Buying / DocType Supplier Scorecard Standing |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier_scorecard_standing.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier_scorecard_standing\supplier_scorecard_standing.py` — 0 class members, 2 module functions; whitelisted: get_scoring_standing, get_standings_list |
| Description | The system shall maintain Supplier Scorecard Standing records in the Buying module. Each record shall be named per rule `field:standing_name`. References: `employee_link` → Employee. Flags: `warn_rfqs`, `warn_pos`, `prevent_rfqs`, `prevent_pos`, `notify_supplier`, `notify_employee`. The system shall reject the record with `Standing Name is required` when the rule fails. The system shall reject the record with `Grade range is required` when the rule fails. The system shall reject the record with `Max Grade cannot be less than Min Grade` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a Supplier Scorecard Standing violating the rule, WHEN it is saved, THEN the system blocks with "Standing Name is required"<br>- GIVEN a Supplier Scorecard Standing violating the rule, WHEN it is saved, THEN the system blocks with "Grade range is required"<br>- GIVEN a Supplier Scorecard Standing violating the rule, WHEN it is saved, THEN the system blocks with "Max Grade cannot be less than Min Grade" |
| System Impact | table `supplier_scorecard_standing` in service `buying`; controller `services/buying/controllers/supplier_scorecard_standing.js` |

### BY-10: Supplier Scorecard Variable [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | BY-10 |
| Requirement Name | Supplier Scorecard Variable |
| Module | Buying / DocType Supplier Scorecard Variable |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Buying module — doctype spec `buying/doctypes/supplier_scorecard_variable.json` + ported controller |
| Python Source | `erpnext\erpnext\buying\doctype\supplier_scorecard_variable\supplier_scorecard_variable.py` — 2 class members, 23 module functions |
| Description | The system shall maintain Supplier Scorecard Variable records in the Buying module. Each record shall be named per rule `field:variable_label`. Required fields: `variable_label` (Variable Name), `param_name` (Parameter Name), `path` (Path). Flags: `is_custom`. The system shall reject the record with `Variable Name is required` when the rule fails. The system shall reject the record with `Param Name is required` when the rule fails. The system shall reject the record with `Path is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Buying. |
| Acceptance Criteria | - GIVEN a new Supplier Scorecard Variable, WHEN required fields (variable_label, param_name, path) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Supplier Scorecard Variable violating the rule, WHEN it is saved, THEN the system blocks with "Variable Name is required"<br>- GIVEN a Supplier Scorecard Variable violating the rule, WHEN it is saved, THEN the system blocks with "Param Name is required"<br>- GIVEN a Supplier Scorecard Variable violating the rule, WHEN it is saved, THEN the system blocks with "Path is required" |
| System Impact | table `supplier_scorecard_variable` in service `buying`; controller `services/buying/controllers/supplier_scorecard_variable.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Customer Number At Supplier** (`customer_number_at_supplier`) — child rows
- **Purchase Order Item** (`purchase_order_item`) — child rows
- **Purchase Receipt Item Supplied** (`purchase_receipt_item_supplied`) — child rows
- **Request for Quotation Item** (`request_for_quotation_item`) — child rows
- **Request for Quotation Supplier** (`request_for_quotation_supplier`) — child rows
- **Supplier Quotation Item** (`supplier_quotation_item`) — child rows
- **Supplier Scorecard Scoring Criteria** (`supplier_scorecard_scoring_criteria`) — child rows
- **Supplier Scorecard Scoring Standing** (`supplier_scorecard_scoring_standing`) — child rows
- **Supplier Scorecard Scoring Variable** (`supplier_scorecard_scoring_variable`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (4):

- Material Request Analysis
- Purchase Order Analysis
- Purchase Order Trends
- Top Suppliers

**Form Tour** (1):

- Supplier Form Tour

**Insights Workbook** (1):

- Buying

**Module Onboarding** (1):

- Order from your suppliers

**Number Card** (7):

- Active Suppliers
- Annual Purchase
- Average Order Values
- Purchase Orders Count
- Purchase Orders to Bill
- Purchase Orders to Receive
- Total Purchase Amount

**Print Format Field Template** (2):

- Purchase Order Taxes
- Supplier Quotation Taxes

**Print Format** (9):

- Purchase Order Bordered
- Purchase Order Classic
- Purchase Order Modern
- Purchase Order Modern with Images
- Purchase Orders Outstanding
- Request for Quotation Bordered
- Request for Quotation Classic
- Request for Quotation Modern
- Request for Quotation Modern with Images

**Report** (10):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Item-wise Purchase History | Script Report | Purchase Order | .py script | Stock User, Purchase Manager, Purchase User | not ported |
| Procurement Tracker | Script Report | Purchase Order | .py script | Purchase Manager, Purchase User | not ported |
| Purchase Analytics | Script Report | Purchase Order | .py script | Purchase Manager, Purchase User | not ported |
| Purchase Order Analysis | Script Report | Purchase Order | .py script | Purchase Manager, Purchase User, Stock User, Supplier | not ported |
| Purchase Order Trends | Script Report | Purchase Order | .py script | Stock User, Purchase Manager, Purchase User | not ported |
| Requested Items to Order and Receive | Script Report | Material Request | .py script | Purchase Manager, Stock Manager, Stock User, Purchase User | not ported |
| Subcontract Order Summary | Script Report | Subcontracting Order | .py script | Stock User, Purchase Manager, Purchase User | not ported |
| Subcontracted Item To Be Received | Script Report | Subcontracting Order | .py script | Stock User, Purchase Manager, Purchase User | not ported |
| Subcontracted Raw Materials To Be Transferred | Script Report | Subcontracting Order | .py script | Stock User, Purchase Manager, Purchase User | not ported |
| Supplier Quotation Comparison | Script Report | Supplier Quotation | .py script | Manufacturing Manager, Purchase Manager, Purchase User, Stock User | not ported |

**Sidebar** (1):

- Buying

**Workspace** (1):

- Buying

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `buying/test_utils.py` | 1 | — |
| `buying/utils.py` | 11 | get_linked_material_requests |
