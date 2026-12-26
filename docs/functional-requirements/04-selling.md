# W4: Selling — Functional Requirements

> ERPNext-MERN · 20 DocTypes (12 standalone, 8 child) · 12 requirements

## Overview

Sales cycle: quotations, sales orders with delivery and payment schedules, proforma invoices, installation notes, product bundles, party-specific items, SMS center, industry and sales partner types, and selling settings.

## Requirements

### SL-01: Customer [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-01 |
| Requirement Name | Customer |
| Module | Selling / DocType Customer |
| Priority | P1 |
| Actor | Sales User, Sales Master Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/customer.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\customer\customer.py` — 34 class members, 18 module functions; lifecycle hooks pending port: onload, before_save, autoname, after_insert, on_update, on_trash, before_rename, after_rename; whitelisted: get_loyalty_programs, send_emails |
| Description | The system shall maintain Customer records in the Selling module. Each record shall be named per rule `naming_series:`. Required fields: `customer_name` (Customer Name), `customer_type` (Customer Type). References: `gender` → Gender; `default_bank_account` → Bank Account; `lead_name` → Lead; `account_manager` → User; `customer_group` → Customer Group; `territory` → Territory; `tax_category` → Tax Category; `represents_company` → Company; `default_currency` → Currency; `default_price_list` → Price List; `language` → Language; `customer_primary_contact` → Contact; `customer_primary_address` → Address; `payment_terms` → Payment Terms Template; `market_segment` → Market Segment; `industry` → Industry Type; `loyalty_program` → Loyalty Program; `default_sales_partner` → Sales Partner; `tax_withholding_category` → Tax Withholding Category; `opportunity_name` → Opportunity; `prospect_name` → Prospect; `tax_withholding_group` → Tax Withholding Group. Child tables: `companies` (Allowed To Transact With); `accounts` (Party Account); `sales_team` (Sales Team); `credit_limits` (Customer Credit Limit); `portal_users` (Portal User); `supplier_numbers` (Supplier Number At Customer). Flags: `disabled`, `is_internal_customer`, `is_frozen`, `on_hold`, `so_required`, `dn_required`, `restrict_to_companies`. The system shall reject the record with `Customer Name is mandatory` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 101 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Customer, WHEN required fields (customer_name, customer_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Customer violating the rule, WHEN it is saved, THEN the system blocks with "Customer Name is mandatory" |
| System Impact | table `customer` in service `selling`; controller `services/selling/controllers/customer.js` |

### SL-02: Delivery Schedule Item [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-02 |
| Requirement Name | Delivery Schedule Item |
| Module | Selling / DocType Delivery Schedule Item |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/delivery_schedule_item.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\delivery_schedule_item\delivery_schedule_item.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Delivery Schedule Item records in the Selling module. References: `item_code` → Item; `sales_order` → Sales Order; `warehouse` → Warehouse; `uom` → UOM; `stock_uom` → UOM. The system shall reject the record with `Scheduled qty must be > 0` when the rule fails. The system shall reject the record with `Delivery Date is required` when the rule fails. The system shall reject the record with `Warehouse ${doc.warehouse} does not exist` when the rule fails. Reads/writes other doctypes: `Warehouse`. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a Delivery Schedule Item violating the rule, WHEN it is saved, THEN the system blocks with "Scheduled qty must be > 0"<br>- GIVEN a Delivery Schedule Item violating the rule, WHEN it is saved, THEN the system blocks with "Delivery Date is required"<br>- GIVEN a Delivery Schedule Item violating the rule, WHEN it is saved, THEN the system blocks with "Warehouse ${doc.warehouse} does not exist" |
| System Impact | table `delivery_schedule_item` in service `selling`; controller `services/selling/controllers/delivery_schedule_item.js` |

### SL-03: Industry Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-03 |
| Requirement Name | Industry Type |
| Module | Selling / DocType Industry Type |
| Priority | P1 |
| Actor | Sales Manager, Sales Master Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/industry_type.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\industry_type\industry_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Industry Type records in the Selling module. Each record shall be named per rule `field:industry`. Required fields: `industry` (Industry). Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Industry Type, WHEN required fields (industry) are missing, THEN the system blocks save with a validation error |
| System Impact | table `industry_type` in service `selling`; controller `services/selling/controllers/industry_type.js` |

### SL-04: Installation Note [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-04 |
| Requirement Name | Installation Note |
| Module | Selling / DocType Installation Note |
| Priority | P0 |
| Actor | Sales User |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/installation_note.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\installation_note\installation_note.py` — 13 class members, 0 module functions; lifecycle hooks pending port: on_update, on_submit, on_cancel |
| Description | The system shall maintain Installation Note records in the Selling module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `customer` (Customer), `territory` (Territory), `inst_date` (Installation Date), `status` (Status), `company` (Company), `items` (Items). References: `customer` → Customer; `customer_address` → Address; `contact_person` → Contact; `territory` → Territory; `customer_group` → Customer Group; `company` → Company; `amended_from` → Installation Note; `project` → Project. Child tables: `items` (Installation Note Item). The system shall reject the record with `Installation Note requires items` when the rule fails. The system shall reject the record with `Each row needs an item or a source document` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 23 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Installation Note, WHEN required fields (naming_series, customer, territory) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Installation Note violating the rule, WHEN it is saved, THEN the system blocks with "Installation Note requires items"<br>- GIVEN a Installation Note violating the rule, WHEN it is saved, THEN the system blocks with "Each row needs an item or a source document"<br>- GIVEN a submitted Installation Note, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `installation_note` in service `selling`; controller `services/selling/controllers/installation_note.js` |

### SL-05: Party Specific Item [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-05 |
| Requirement Name | Party Specific Item |
| Module | Selling / DocType Party Specific Item |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/party_specific_item.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\party_specific_item\party_specific_item.py` — 1 class members, 13 module functions; whitelisted: get_frequently_ordered_items, get_party_specific_items |
| Description | The system shall maintain Party Specific Item records in the Selling module. Required fields: `party_type` (Party Type), `party` (Party Name), `restrict_based_on` (Restrict Items Based On), `based_on_value` (Based On Value). The system shall reject the record with `Party Type is required` when the rule fails. The system shall reject the record with `Party is required` when the rule fails. The system shall reject the record with `Restrict Based On is required` when the rule fails. The system shall reject the record with `${doc.restrict_based_on} is required` when the rule fails. The system shall reject the record with `This party/item restriction already exists` when the rule fails. Reads/writes other doctypes: `Party Specific Item`. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Party Specific Item, WHEN required fields (party_type, party, restrict_based_on) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Party Specific Item violating the rule, WHEN it is saved, THEN the system blocks with "Party Type is required"<br>- GIVEN a Party Specific Item violating the rule, WHEN it is saved, THEN the system blocks with "Party is required"<br>- GIVEN a Party Specific Item violating the rule, WHEN it is saved, THEN the system blocks with "Restrict Based On is required"<br>- GIVEN a Party Specific Item violating the rule, WHEN it is saved, THEN the system blocks with "${doc.restrict_based_on} is required"<br>- GIVEN a Party Specific Item violating the rule, WHEN it is saved, THEN the system blocks with "This party/item restriction already exists" |
| System Impact | table `party_specific_item` in service `selling`; controller `services/selling/controllers/party_specific_item.js` |

### SL-06: Product Bundle [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-06 |
| Requirement Name | Product Bundle |
| Module | Selling / DocType Product Bundle |
| Priority | P0 |
| Actor | Stock Manager, Sales User |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/product_bundle.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\product_bundle\product_bundle.py` — 13 class members, 5 module functions; lifecycle hooks pending port: autoname, on_submit, on_cancel, on_update_after_submit, on_trash; whitelisted: make_new_version |
| Description | The system shall maintain Product Bundle records in the Selling module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `new_item_code` (Parent Item), `items` (Items). References: `new_item_code` → Item; `amended_from` → Product Bundle. Child tables: `items` (Product Bundle Item). Flags: `is_active`, `disabled`. The system shall reject the record with `Parent Item is required` when the rule fails. The system shall reject the record with `Product Bundle requires at least one item` when the rule fails. The system shall reject the record with `Product Bundle row missing item_code` when the rule fails. The system shall reject the record with `Product Bundle cannot contain itself` when the rule fails. The system shall reject the record with `Qty must be > 0 for ${it.item_code}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Product Bundle, WHEN required fields (new_item_code, items) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Product Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Parent Item is required"<br>- GIVEN a Product Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Product Bundle requires at least one item"<br>- GIVEN a Product Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Product Bundle row missing item_code"<br>- GIVEN a Product Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Product Bundle cannot contain itself"<br>- GIVEN a Product Bundle violating the rule, WHEN it is saved, THEN the system blocks with "Qty must be > 0 for ${it.item_code}"<br>- GIVEN a submitted Product Bundle, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `product_bundle` in service `selling`; controller `services/selling/controllers/product_bundle.js` |

### SL-07: Proforma Invoice [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-07 |
| Requirement Name | Proforma Invoice |
| Module | Selling / DocType Proforma Invoice |
| Priority | P0 |
| Actor | Sales User, Sales Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/proforma_invoice.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\proforma_invoice\proforma_invoice.py` — 18 class members, 7 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: get_sales_order_items, make_proforma_invoice, send_proforma_email |
| Description | The system shall maintain Proforma Invoice records in the Selling module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `sales_order` (Sales Order), `proforma_date` (Date), `company` (Company), `items` (Items). References: `sales_order` → Sales Order; `customer` → Customer; `company` → Company; `currency` → Currency; `print_format` → Print Format; `letter_head` → Letter Head; `amended_from` → Proforma Invoice. Child tables: `items` (Proforma Invoice Item). Flags: `hide_item_qty`. The system shall reject the record with `Proforma Invoice requires items` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 29 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Proforma Invoice, WHEN required fields (naming_series, sales_order, proforma_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Proforma Invoice violating the rule, WHEN it is saved, THEN the system blocks with "Proforma Invoice requires items"<br>- GIVEN a submitted Proforma Invoice, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `proforma_invoice` in service `selling`; controller `services/selling/controllers/proforma_invoice.js` |

### SL-08: Quotation [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-08 |
| Requirement Name | Quotation |
| Module | Selling / DocType Quotation |
| Priority | P0 |
| Actor | Sales User, Sales Manager, Maintenance Manager, Maintenance User |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/quotation.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\quotation\quotation.py` — 46 class members, 4 module functions; lifecycle hooks pending port: autoname, onload, before_validate, after_insert, before_update_after_submit, on_update_after_submit, on_submit, on_cancel, on_recurring; whitelisted: get_open_count |
| Description | The system shall maintain Quotation records in the Selling module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `quotation_to` (Quotation To), `company` (Company), `transaction_date` (Date), `order_type` (Order Type), `currency` (Currency), `conversion_rate` (Exchange Rate), `selling_price_list` (Price List), `price_list_currency` (Price List Currency), `plc_conversion_rate` (Price List Exchange Rate), `items` (Items), `status` (Status). References: `quotation_to` → DocType; `amended_from` → Quotation; `revision_of` → Quotation; `company` → Company; `customer_address` → Address; `contact_person` → Contact; `shipping_address_name` → Address; `customer_group` → Customer Group; `territory` → Territory; `currency` → Currency; `selling_price_list` → Price List; `price_list_currency` → Currency; `tax_category` → Tax Category; `shipping_rule` → Shipping Rule; `taxes_and_charges` → Sales Taxes and Charges Template; `coupon_code` → Coupon Code; `referral_sales_partner` → Sales Partner; `payment_terms_template` → Payment Terms Template; `tc_name` → Terms and Conditions; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `language` → Language; `auto_repeat` → Auto Repeat; `supplier_quotation` → Supplier Quotation; `opportunity` → Opportunity; `company_address` → Address; `incoterm` → Incoterm; `utm_campaign` → UTM Campaign; `utm_source` → UTM Source; `utm_medium` → UTM Medium; `company_contact_person` → Contact. Child tables: `items` (Quotation Item); `pricing_rules` (Pricing Rule Detail); `taxes` (Sales Taxes and Charges); `payment_schedule` (Payment Schedule); `packed_items` (Packed Item); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `is_latest_revision`, `is_active`, `ignore_pricing_rule`, `group_same_items`, `disable_rounded_total`, `has_unit_price_items`. The system shall reject the record with `Quotation requires items` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 135 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Quotation, WHEN required fields (naming_series, quotation_to, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Quotation violating the rule, WHEN it is saved, THEN the system blocks with "Quotation requires items"<br>- GIVEN a submitted Quotation, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `quotation` in service `selling`; controller `services/selling/controllers/quotation.js` |

### SL-09: Sales Order [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-09 |
| Requirement Name | Sales Order |
| Module | Selling / DocType Sales Order |
| Priority | P0 |
| Actor | Sales User, Sales Manager, Maintenance User |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/sales_order.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\sales_order\sales_order.py` — 51 class members, 16 module functions; lifecycle hooks pending port: onload, before_validate, on_submit, on_cancel, on_trash, on_update_after_submit, before_update_after_submit, on_recurring; whitelisted: is_enable_cutoff_date_on_bulk_delivery_note_creation, close_or_unclose_sales_orders, get_events, update_status, get_work_order_items, get_stock_reservation_status |
| Description | The system shall maintain Sales Order records in the Selling module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `customer` (Customer), `order_type` (Order Type), `company` (Company), `transaction_date` (Date), `currency` (Currency), `conversion_rate` (Exchange Rate), `selling_price_list` (Price List), `price_list_currency` (Price List Currency), `plc_conversion_rate` (Price List Exchange Rate), `items` (Items), `status` (Status). References: `customer` → Customer; `amended_from` → Sales Order; `company` → Company; `customer_address` → Address; `contact_person` → Contact; `company_address` → Address; `shipping_address_name` → Address; `shipping_contact_person` → Contact; `customer_group` → Customer Group; `territory` → Territory; `currency` → Currency; `selling_price_list` → Price List; `price_list_currency` → Currency; `set_warehouse` → Warehouse; `tax_category` → Tax Category; `shipping_rule` → Shipping Rule; `taxes_and_charges` → Sales Taxes and Charges Template; `coupon_code` → Coupon Code; `payment_terms_template` → Payment Terms Template; `tc_name` → Terms and Conditions; `inter_company_order_reference` → Purchase Order; `project` → Project; `party_account_currency` → Currency; `language` → Language; `letter_head` → Letter Head; `select_print_heading` → Print Heading; `sales_partner` → Sales Partner; `auto_repeat` → Auto Repeat; `represents_company` → Company; `dispatch_address_name` → Address; `cost_center` → Cost Center; `incoterm` → Incoterm; `utm_medium` → UTM Medium; `utm_source` → UTM Source; `utm_campaign` → UTM Campaign; `company_contact_person` → Contact. Child tables: `items` (Sales Order Item); `pricing_rules` (Pricing Rule Detail); `taxes` (Sales Taxes and Charges); `packed_items` (Packed Item); `payment_schedule` (Payment Schedule); `sales_team` (Sales Team); `item_wise_tax_details` (Item Wise Tax Detail). Flags: `ignore_pricing_rule`, `group_same_items`, `is_internal_customer`, `disable_rounded_total`, `reserve_stock`, `skip_delivery_note`, `has_unit_price_items`, `is_subcontracted`, `ignore_default_payment_terms_template`. The system shall reject the record with `Sales Order requires items` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 176 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Sales Order, WHEN required fields (naming_series, customer, order_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Sales Order violating the rule, WHEN it is saved, THEN the system blocks with "Sales Order requires items"<br>- GIVEN a submitted Sales Order, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `sales_order` in service `selling`; controller `services/selling/controllers/sales_order.js` |

### SL-10: Sales Partner Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-10 |
| Requirement Name | Sales Partner Type |
| Module | Selling / DocType Sales Partner Type |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/sales_partner_type.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\sales_partner_type\sales_partner_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Sales Partner Type records in the Selling module. Each record shall be named per rule `field:sales_partner_type`. Required fields: `sales_partner_type` (Sales Partner Type). Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Sales Partner Type, WHEN required fields (sales_partner_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `sales_partner_type` in service `selling`; controller `services/selling/controllers/sales_partner_type.js` |

### SL-11: Selling Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-11 |
| Requirement Name | Selling Settings |
| Module | Selling / DocType Selling Settings |
| Priority | P2 |
| Actor | System Manager, Sales Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/selling_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\selling_settings\selling_settings.py` — 7 class members, 2 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Selling Settings records in the Selling module. Required fields: `sales_update_frequency` (How often should sales data be updated in Company/Project?). References: `customer_group` → Customer Group; `territory` → Territory; `selling_price_list` → Price List; `role_to_override_stop_action` → Role; `default_proforma_print_format` → Print Format; `proforma_email_template` → Email Template. Flags: `skip_delivery_note_for_service_items`, `maintain_same_sales_rate`, `editable_price_list_rate`, `allow_multiple_items`, `allow_against_multiple_purchase_orders`, `validate_selling_price`, `hide_tax_id`, `editable_bundle_item_rates`, `enable_discount_accounting`, `allow_sales_order_creation_for_expired_quotation`, `dont_reserve_sales_order_qty_on_sales_return`, `allow_negative_rates_for_items`, `enable_cutoff_date_on_bulk_delivery_note_creation`, `allow_zero_qty_in_sales_order`, `allow_zero_qty_in_quotation`, `allow_delivery_of_overproduced_qty`, `fallback_to_default_price_list`, `use_legacy_js_reactivity`, `set_zero_rate_for_expired_batch`, `enable_tracking_sales_commissions`, `enable_utm`, `deliver_secondary_items`, `enable_proforma_invoice`, `load_customer_overview`. The system shall reject the record with `Reserve stock duration cannot be negative` when the rule fails. The system shall reject the record with `Duplicate item settings conflict` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 63 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new Selling Settings, WHEN required fields (sales_update_frequency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Selling Settings violating the rule, WHEN it is saved, THEN the system blocks with "Reserve stock duration cannot be negative"<br>- GIVEN a Selling Settings violating the rule, WHEN it is saved, THEN the system blocks with "Duplicate item settings conflict" |
| System Impact | table `selling_settings` in service `selling`; controller `services/selling/controllers/selling_settings.js` |

### SL-12: SMS Center [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | SL-12 |
| Requirement Name | SMS Center |
| Module | Selling / DocType SMS Center |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Selling module — doctype spec `selling/doctypes/sms_center.json` + ported controller |
| Python Source | `erpnext\erpnext\selling\doctype\sms_center\sms_center.py` — 7 class members, 0 module functions |
| Description | The system shall maintain SMS Center records in the Selling module. Required fields: `message` (Message). References: `customer` → Customer; `supplier` → Supplier; `sales_partner` → Sales Partner; `department` → Department; `branch` → Branch. The system shall reject the record with `Message is required` when the rule fails. The system shall reject the record with `Receiver List is required` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 13 spec fields — see Data Model §Selling. |
| Acceptance Criteria | - GIVEN a new SMS Center, WHEN required fields (message) are missing, THEN the system blocks save with a validation error<br>- GIVEN a SMS Center violating the rule, WHEN it is saved, THEN the system blocks with "Message is required"<br>- GIVEN a SMS Center violating the rule, WHEN it is saved, THEN the system blocks with "Receiver List is required" |
| System Impact | table `sms_center` in service `selling`; controller `services/selling/controllers/sms_center.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Customer Credit Limit** (`customer_credit_limit`) — child rows
- **Installation Note Item** (`installation_note_item`) — child rows
- **Product Bundle Item** (`product_bundle_item`) — child rows
- **Proforma Invoice Item** (`proforma_invoice_item`) — child rows
- **Quotation Item** (`quotation_item`) — child rows
- **Sales Order Item** (`sales_order_item`) — child rows
- **Sales Team** (`sales_team`) — child rows
- **Supplier Number At Customer** (`supplier_number_at_customer`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (4):

- Item-wise Annual Sales
- Sales Order Analysis
- Sales Order Trends
- Top Customers

**Form Tour** (1):

- Customer Form Tour

**Insights Workbook** (1):

- Selling

**Module Onboarding** (1):

- Make your first sale

**Number Card** (7):

- Active Customers
- Annual Sales
- Average Sales Order Value
- Sales Orders Count
- Sales Orders to Bill
- Sales Orders to Deliver
- Total Sales Amount

**Page** (2):

- Point Of Sale
- Sales Funnel

**Print Format Field Template** (2):

- Quotation Taxes
- Sales Order Taxes

**Print Format** (12):

- POS Invoice
- Proforma Invoice
- Quotation Bordered
- Quotation Classic
- Quotation Modern
- Quotation Modern with Images
- Return POS Invoice
- Sales Order Bordered
- Sales Order Classic
- Sales Order Modern
- Sales Order Modern with Images
- Sales Orders Outstanding

**Report** (23):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Address And Contacts | Script Report | Address | .py script | Sales User, Purchase User, Maintenance User, Accounts User | not ported |
| Available Stock for Packing Items | Script Report | Product Bundle | .py script | Stock Manager, Stock User, Sales User | not ported |
| Customer Acquisition and Loyalty | Script Report | Customer | .py script | Sales User, Sales Manager, Sales Master Manager, Stock User, Stock Manager, Accounts User, Accounts Manager | not ported |
| Customer Credit Balance | Script Report | Customer | .py script | Sales User, Sales Manager, Sales Master Manager, Stock User, Stock Manager, Accounts User, Accounts Manager | not ported |
| Customer-wise Item Price | Script Report | Customer | .py script | Sales User, Stock Manager, Accounts User, Accounts Manager, Sales Manager, Sales Master Manager, Stock User | not ported |
| Customers Without Any Sales Transactions | Script Report | Customer | .py script | Sales User, Sales Manager, System Manager | not ported |
| Inactive Customers | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Item-wise Sales History | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Lost Quotations | Script Report | Quotation | .py script | Sales User, Sales Manager | not ported |
| Payment Terms Status for Sales Order | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Pending SO Items For Purchase Request | Script Report | Sales Order | .py script | Stock User, Sales Manager, Maintenance User, Accounts User, Sales User | not ported |
| Quotation Trends | Script Report | Quotation | .py script | Sales User, Sales Manager, Maintenance Manager, Maintenance User | not ported |
| Sales Analytics | Script Report | Sales Order | .py script | Stock User, Maintenance User, Accounts User, Sales Manager | not ported |
| Sales Order Analysis | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Sales Order Trends | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Sales Partner Commission Summary | Script Report | Sales Order | .py script | Sales Manager, Maintenance User | not ported |
| Sales Partner Target Variance based on Item Group | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Sales Partner Transaction Summary | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Sales Person Commission Summary | Script Report | Sales Order | .py script | Sales Manager, Maintenance User | not ported |
| Sales Person Target Variance Based On Item Group | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Sales Person-wise Transaction Summary | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Territory Target Variance Based On Item Group | Script Report | Sales Order | .py script | Sales User, Sales Manager, Maintenance User, Accounts User, Stock User | not ported |
| Territory-wise Sales | Script Report | Opportunity | .py script | Sales User, Sales Manager | not ported |

**Sidebar** (1):

- Selling

**Workspace** (1):

- Selling
