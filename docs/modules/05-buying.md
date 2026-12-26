# Module 5: Buying

**19 DocTypes** — 10 standalone, 9 child tables.

## Functional Requirements

Procurement cycle: Request for Quotation → Supplier Quotation → Purchase Order (taxes, schedules, items) → receipts/invoices; supplier + supplier groups, buying settings, request-for-quotation supplier items.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Buying Settings | single | `auto` | buying | ✓ |
| Customer Number At Supplier | child | `auto` | buying | — |
| Purchase Order | submittable | `naming_series:` | buying | ✓ |
| Purchase Order Item | child | `hash` | buying | — |
| Purchase Receipt Item Supplied | child | `auto` | buying | — |
| Request for Quotation | submittable | `naming_series:` | buying | ✓ |
| Request for Quotation Item | child | `hash` | buying | — |
| Request for Quotation Supplier | child | `auto` | buying | — |
| Supplier | doc | `naming_series:` | buying | ✓ |
| Supplier Quotation | submittable | `naming_series:` | buying | ✓ |
| Supplier Quotation Item | child | `hash` | buying | — |
| Supplier Scorecard | doc | `field:supplier` | buying | ✓ |
| Supplier Scorecard Criteria | doc | `field:criteria_name` | buying | ✓ |
| Supplier Scorecard Period | submittable | `naming_series:` | buying | ✓ |
| Supplier Scorecard Scoring Criteria | child | `auto` | buying | — |
| Supplier Scorecard Scoring Standing | child | `auto` | buying | — |
| Supplier Scorecard Scoring Variable | child | `auto` | buying | — |
| Supplier Scorecard Standing | doc | `field:standing_name` | buying | ✓ |
| Supplier Scorecard Variable | doc | `field:variable_label` | buying | ✓ |

---

### Buying Settings

*standalone · single · tracked — module Buying, service `buying`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supp_master_name` | Supplier Naming By | Select | Supplier Name Naming Series Auto Name |  | Supplier Name |  |  |  |  |
| 2 | `supplier_group` | Default Supplier Group | Link | Supplier Group |  |  |  |  |  |  |
| 3 | `buying_price_list` | Default Buying Price List | Link | Price List |  |  |  |  |  |  |
| 4 | `po_required` | Is Purchase Order required for Purchase Invoice & Receipt creation? | Select | No Yes |  |  |  |  |  |  |
| 5 | `pr_required` | Is Purchase Receipt required for Purchase Invoice creation? | Select | No Yes |  |  |  |  |  |  |
| 6 | `maintain_same_rate` | Maintain same rate throughout the purchase  cycle | Check |  |  | 0 |  |  |  | Warn or stop if Item rate is changed in Purchase Invoice or Purchase Receipt generated from a Purchase Order. |
| 7 | `allow_multiple_items` | Allow Item to be added multiple times in a transaction | Check |  |  | 0 |  |  |  |  |
| 8 | `subcontract` | Subcontracting Settings | Tab Break |  |  |  |  |  |  |  |
| 9 | `backflush_raw_materials_of_subcontract_based_on` | Backflush raw materials of subcontract based on | Select | BOM Material Transferred for Subcontract |  | BOM |  |  |  |  |
| 10 | `over_transfer_allowance` | Over Transfer Allowance (%) | Float |  |  |  |  |  |  | Percentage you are allowed to transfer more against the quantity ordered. For example: If you have ordered 100 units. and your Allowance is 10% then you are allowed to transfer 110 units. |
| 11 | `maintain_same_rate_action` | Action if same rate is not maintained | Select | Stop Warn |  | Stop |  |  |  | Configure the action to stop the transaction or just warn if the same rate is not maintained. |
| 12 | `role_to_override_stop_action` | Role allowed to override stop action | Link | Role |  |  |  |  |  |  |
| 13 | `bill_for_rejected_quantity_in_purchase_invoice` | Bill for rejected quantity in Purchase Invoice | Check |  |  | 1 |  |  |  | If checked, the rejected quantity is billed anywhere in the purchase cycle. |
| 14 | `supplier_and_price_defaults_section` | Defaults | Tab Break |  |  |  |  |  |  |  |
| 15 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `transaction_settings_section` | Transaction Settings | Tab Break |  |  |  |  |  |  |  |
| 17 | `disable_last_purchase_rate` | Disable last purchase rate | Check |  |  | 0 |  |  |  | Prevents the system from automatically using the rate from the last purchase transaction when creating new purchase orders or transactions. |
| 18 | `set_landed_cost_based_on_purchase_invoice_rate` | Set Landed Cost Based on Purchase Invoice Rate | Check |  |  | 0 |  |  |  | Users can enable the checkbox If they want to adjust the incoming rate (set using purchase receipt) based on the purchase invoice rate. |
| 19 | `use_transaction_date_exchange_rate` | Use Transaction Date Exchange Rate | Check |  |  | 0 |  |  |  | While making a Purchase Receipt or Purchase Invoice from a Purchase Order, use the exchange rate on its posting date rather than inheriting it from the Purchase Order. |
| 20 | `blanket_order_allowance` | Blanket Order Allowance (%) | Float |  |  | 0 |  |  |  | Percentage you are allowed to order beyond the Blanket Order quantity. |
| 21 | `section_break_xcug` |  | Section Break |  |  |  |  |  |  |  |
| 22 | `auto_create_subcontracting_order` | Auto create Subcontracting Order | Check |  |  | 0 |  |  |  | Subcontracting Order (Draft) will be auto-created on submission of Purchase Order. |
| 23 | `auto_create_purchase_receipt` | Auto create Purchase Receipt | Check |  |  | 0 |  |  |  | Purchase Receipt (Draft) will be auto-created on submission of Subcontracting Receipt. |
| 24 | `project_update_frequency` | How often should project be updated of Total Purchase Cost ? | Select | Each Transaction Manual |  | Each Transaction |  |  |  |  |
| 25 | `allow_zero_qty_in_purchase_order` | Allow Purchase Order with Zero Quantity | Check |  |  | 0 |  |  |  | Allows users to submit Purchase Orders with zero quantity. Useful when rates are fixed but the quantities are not. Eg. Rate Contracts. |
| 26 | `allow_zero_qty_in_request_for_quotation` | Allow Request for Quotation with Zero Quantity | Check |  |  | 0 |  |  |  | Allows users to submit Request for Quotations with zero quantity. Useful when rates are fixed but the quantities are not. Eg. Rate Contracts. |
| 27 | `allow_zero_qty_in_supplier_quotation` | Allow Supplier Quotation with Zero Quantity | Check |  |  | 0 |  |  |  | Allows users to submit Supplier Quotations with zero quantity. Useful when rates are fixed but the quantities are not. Eg. Rate Contracts. |
| 28 | `column_break_fcyl` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `set_valuation_rate_for_rejected_materials` | Set valuation rate for rejected Materials | Check |  |  | 0 |  |  |  | If enabled, the system will generate an accounting entry for material rejected anywhere in the purchase cycle. |
| 30 | `request_for_quotation_tab` | Request for Quotation | Tab Break |  |  |  |  |  |  |  |
| 31 | `fixed_email` | Fixed Outgoing Email Account | Link | Email Account |  |  |  |  |  | If set, the system does not use the user's Email or the standard outgoing Email account for sending request for quotations. |
| 32 | `validate_consumed_qty` | Validate consumed quantity (as per BOM) | Check |  |  | 0 |  |  |  | Raw materials consumed qty will be validated based on FG BOM required qty |
| 33 | `allow_negative_rates_for_items` | Allow negative rates for Items | Check |  |  | 0 |  |  |  |  |
| 34 | `supplier_defaults_section` | Supplier Defaults | Section Break |  |  |  |  |  |  |  |
| 35 | `section_break_vwgg` |  | Section Break |  |  |  |  |  |  |  |
| 36 | `blanket_order_section` | Blanket Orders | Section Break |  |  |  |  |  |  |  |
| 37 | `zero_quantity_line_items_section` | Zero-Quantity Line Items | Section Break |  |  |  |  |  |  |  |
| 38 | `purchase_invoice_settings_section` | Purchase Invoice Settings | Section Break |  |  |  |  |  |  |  |
| 39 | `column_break_lwxs` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `pricing_tab` | Pricing | Tab Break |  |  |  |  |  |  |  |
| 41 | `document_naming_tab` | Document Naming | Tab Break |  |  |  |  |  |  |  |
| 42 | `configure` | Configure Series | Button |  |  |  |  |  | ✓ |  |
| 43 | `transaction_naming_html` |  | HTML |  |  |  |  |  |  |  |
| 44 | `naming_series_details` | Naming Series options | Small Text |  |  |  |  |  | ✓ |  |
| 45 | `over_order_allowance` | Over Order Allowance (%) | Float |  |  |  |  |  |  | The percentage by which you are allowed to order more on a Purchase Order than the quantity requested on the originating Material Request. For example, if the Material Request has 100 units and the allowance is 10%, you can order up to 110 units |
| 46 | `column_break_kdcm` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `supplier_overview_section` | Supplier Overview | Section Break |  |  |  |  |  |  |  |
| 48 | `load_supplier_overview` | Enable Supplier Overview Dashboard | Check |  |  | 1 |  |  |  | When off, the Overview tab on a supplier shows a Load Overview button and loads only when clicked. |

- **Ported logic** (`services/buying/controllers/buying_settings.js`): hooks [validate]

### Purchase Order

*standalone · submittable · tracked · naming:By "Naming Series" field — module Buying, service `buying`*
- **Naming:** `naming_series:`
- An order you place with a supplier.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `title` | Title | Data |  |  |  |  |  |  |  |
| 3 | `naming_series` | Series | Select | PUR-ORD-.YYYY.- | ✓ |  |  |  |  |  |
| 4 | `supplier` | Supplier | Link | Supplier | ✓ |  |  |  |  |  |
| 5 | `supplier_name` | Supplier Name | Data |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `transaction_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 9 | `schedule_date` | Required By | Date |  |  |  | ✓ |  |  |  |
| 10 | `order_confirmation_no` | Order Confirmation No | Data |  |  |  |  |  |  |  |
| 11 | `order_confirmation_date` | Order Confirmation Date | Date |  |  |  |  |  |  |  |
| 12 | `amended_from` | Amended From | Link | Purchase Order |  |  |  |  |  |  |
| 13 | `drop_ship` | Drop Ship | Tab Break |  |  |  |  |  |  |  |
| 14 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 15 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 16 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `customer_contact_person` | Customer Contact | Link | Contact |  |  |  |  |  |  |
| 18 | `customer_contact_display` | Customer Contact | Small Text |  |  |  |  |  |  |  |
| 19 | `customer_contact_mobile` | Customer Mobile No | Small Text | Phone |  |  |  |  | ✓ |  |
| 20 | `customer_contact_email` | Customer Contact Email | Code | Email |  |  |  |  | ✓ |  |
| 21 | `section_addresses` | Supplier Address | Section Break |  |  |  |  |  |  |  |
| 22 | `supplier_address` | Supplier Address | Link | Address |  |  |  |  |  |  |
| 23 | `contact_person` | Supplier Contact | Link | Contact |  |  |  |  |  |  |
| 24 | `address_display` | Supplier Address Details | Text Editor |  |  |  |  |  |  |  |
| 25 | `contact_display` | Contact Name | Small Text |  |  |  |  |  |  |  |
| 26 | `contact_mobile` | Contact Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 27 | `contact_email` | Contact Email | Small Text | Email |  |  |  |  |  |  |
| 28 | `col_break_address` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `shipping_address` | Shipping Address | Link | Address |  |  |  |  |  |  |
| 30 | `shipping_address_display` | Shipping Address Details | Text Editor |  |  |  |  |  |  |  |
| 31 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 32 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 33 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  |  |
| 34 | `cb_price_list` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 36 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 37 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  |  |
| 38 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 39 | `set_warehouse` | Set Target Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 40 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 41 | `supplier_warehouse` | Supplier Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 42 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 43 | `scan_barcode` | Scan Barcode | Data | Barcode |  |  |  |  |  |  |
| 44 | `items` | Items | Table | Purchase Order Item | ✓ |  |  |  |  |  |
| 45 | `section_break_48` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 46 | `pricing_rules` | Purchase Order Pricing Rule | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 47 | `sb_last_purchase` |  | Section Break |  |  |  |  |  |  |  |
| 48 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 49 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 50 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 51 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 53 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 54 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 55 | `taxes_section` | Taxes and Charges | Section Break | fa fa-money |  |  |  |  |  |  |
| 56 | `taxes_and_charges` | Purchase Taxes and Charges Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 57 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 58 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 59 | `section_break_52` |  | Section Break |  |  |  |  |  |  |  |
| 60 | `taxes` | Purchase Taxes and Charges | Table | Purchase Taxes and Charges |  |  |  |  |  |  |
| 61 | `sec_tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 62 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 63 | `totals` |  | Section Break | fa fa-money |  |  |  |  |  |  |
| 64 | `base_taxes_and_charges_added` | Taxes and Charges Added (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 65 | `base_taxes_and_charges_deducted` | Taxes and Charges Deducted (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 66 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 67 | `column_break_39` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `taxes_and_charges_added` | Taxes and Charges Added | Currency | currency |  |  |  |  |  |  |
| 69 | `taxes_and_charges_deducted` | Taxes and Charges Deducted | Currency | currency |  |  |  |  |  |  |
| 70 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 71 | `discount_section` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 72 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 73 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 74 | `column_break_45` |  | Column Break |  |  |  |  |  |  |  |
| 75 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 76 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 77 | `totals_section` | Totals | Section Break |  |  |  |  |  |  |  |
| 78 | `base_grand_total` | Grand Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 79 | `base_rounding_adjustment` | Rounding Adjustment | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 80 | `base_in_words` | In Words | Data |  |  |  |  |  |  |  |
| 81 | `base_rounded_total` | Rounded Total | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 82 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 83 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 84 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 85 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 86 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 87 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 88 | `advance_paid` | Advance Paid (Company Currency) | Currency | party_account_currency |  |  |  |  |  |  |
| 89 | `payment_schedule_section` | Payment Terms | Section Break |  |  |  |  |  |  |  |
| 90 | `payment_terms_template` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 91 | `payment_schedule` | Payment Schedule | Table | Payment Schedule |  |  |  |  |  |  |
| 92 | `terms_section_break` | Terms & Conditions | Section Break | fa fa-legal |  |  |  |  |  |  |
| 93 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 94 | `terms` | Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 95 | `status` | Status | Select |  Draft On Hold To Pay To Receive and Bill To Bill To Receive Completed Cancelled Closed Delivered | ✓ | Draft |  |  |  |  |
| 96 | `ref_sq` | Supplier Quotation | Link | Supplier Quotation |  |  |  |  |  |  |
| 97 | `party_account_currency` | Party Account Currency | Link | Currency |  |  |  |  | ✓ |  |
| 98 | `inter_company_order_reference` | Inter Company Order Reference | Link | Sales Order |  |  |  |  |  |  |
| 99 | `remarks` | Remarks | Small Text |  |  |  |  |  |  |  |
| 100 | `column_break_74` |  | Column Break |  |  |  |  |  |  |  |
| 101 | `per_received` | % Received | Percent |  |  |  | ✓ |  |  |  |
| 102 | `per_billed` | % Billed | Percent |  |  |  | ✓ |  |  |  |
| 103 | `column_break5` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 104 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 105 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 106 | `column_break_86` |  | Column Break |  |  |  |  |  |  |  |
| 107 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 108 | `language` | Print Language | Data |  |  |  |  |  |  |  |
| 109 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 110 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 111 | `column_break_97` |  | Column Break |  |  |  |  |  |  |  |
| 112 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 113 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 114 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 115 | `set_reserve_warehouse` | Set Reserve Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 116 | `tracking_section` | Order Status | Section Break |  |  |  |  |  |  |  |
| 117 | `column_break_75` |  | Column Break |  |  |  |  |  |  |  |
| 118 | `billing_address` | Company Billing Address | Link | Address |  |  |  |  |  |  |
| 119 | `billing_address_display` | Billing Address Details | Text Editor |  |  |  |  |  |  |  |
| 120 | `before_items_section` |  | Section Break |  |  |  |  |  |  |  |
| 121 | `items_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 122 | `is_internal_supplier` | Is Internal Supplier | Check |  |  | 0 |  |  |  |  |
| 123 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  |  |
| 124 | `accounting_dimensions_section` | Accounting Dimensions  | Section Break |  |  |  |  |  |  |  |
| 125 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 126 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 127 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 128 | `set_from_warehouse` | Set From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 129 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 130 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 131 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 132 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 133 | `column_break_53` |  | Column Break |  |  |  |  |  |  |  |
| 134 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 135 | `company_billing_address_section` | Company Billing Address | Section Break |  |  |  |  |  |  |  |
| 136 | `additional_info_section` | Additional Info | Section Break |  |  |  |  |  |  |  |
| 137 | `column_break_99` |  | Column Break |  |  |  |  |  |  |  |
| 138 | `column_break_103` |  | Column Break |  |  |  |  |  |  |  |
| 139 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 140 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 141 | `shipping_address_section` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 142 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 143 | `advance_payment_status` | Advance Payment Status | Select | Not Initiated Initiated Partially Paid Fully Paid |  |  |  |  | ✓ |  |
| 144 | `has_unit_price_items` | Has Unit Price Items | Check |  |  | 0 |  |  | ✓ |  |
| 145 | `dispatch_address` | Dispatch Address | Link | Address |  |  |  |  |  |  |
| 146 | `dispatch_address_display` | Dispatch Address Details | Text Editor |  |  |  |  |  |  |  |
| 147 | `supplier_group` | Supplier Group | Link | Supplier Group |  |  |  |  | ✓ |  |
| 148 | `last_scanned_warehouse` | Last Scanned Warehouse | Data |  |  |  |  |  |  |  |
| 149 | `mps` | MPS | Link | Master Production Schedule |  |  |  |  |  |  |
| 150 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 151 | `column_break_jkoz` |  | Column Break |  |  |  |  |  |  |  |
| 152 | `base_totals_section` | Totals (Company Currency) | Section Break | Company:company:default_currency |  |  |  |  |  |  |
| 153 | `section_break_tnkm` |  | Section Break |  |  |  |  |  |  |  |
| 154 | `transaction_time` | Time | Time |  |  | Now |  |  |  |  |
| 155 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/purchase_order.js`): hooks [validate, onSubmit, onCancel]

### Request for Quotation

*standalone · submittable · naming:By "Naming Series" field — module Buying, service `buying`*
- **Naming:** `naming_series:`
- Ask suppliers for prices on the items you need.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | PUR-RFQ-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 3 | `vendor` | Supplier | Link | Supplier |  |  | ✓ |  | ✓ | For individual supplier |
| 4 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `transaction_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 6 | `suppliers_section` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `suppliers` | Suppliers | Table | Request for Quotation Supplier | ✓ |  |  |  |  |  |
| 8 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 9 | `items` | Items | Table | Request for Quotation Item | ✓ |  |  |  |  |  |
| 10 | `supplier_response_section` | Email Details | Section Break |  |  |  |  |  |  |  |
| 11 | `email_template` | Email Template | Link | Email Template |  |  |  |  |  |  |
| 12 | `message_for_supplier` | Message for Supplier | Text Editor |  |  | Please supply the specified items at the best possible rates |  |  |  |  |
| 13 | `terms_section_break` | Terms and Conditions | Section Break | fa fa-legal |  |  |  |  |  |  |
| 14 | `tc_name` | Terms | Link | Terms and Conditions |  |  |  |  |  |  |
| 15 | `terms` | Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 16 | `printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 17 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 18 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 19 | `more_info` | More Information | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 20 | `opportunity` | Opportunity | Link | Opportunity |  |  |  |  |  |  |
| 21 | `status` | Status | Select |  Draft Submitted Cancelled | ✓ |  | ✓ |  |  |  |
| 22 | `amended_from` | Amended From | Link | Request for Quotation |  |  |  |  |  |  |
| 23 | `col_break_email_1` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `preview` | Preview Email | Button |  |  |  |  |  |  |  |
| 25 | `sec_break_email_2` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `schedule_date` | Required Date | Date |  |  |  | ✓ |  |  |  |
| 27 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 28 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 29 | `html_llwp` |  | HTML | <p>In your <b>Email Template</b>, you can use the following special variables: </p> <ul>         <li>             <code>{{ update_password_link }}</code>: A link where your supplier can set a new password to log into your portal.         </li>         <li>             <code>{{ portal_link }}</code>: A link to this RFQ in your supplier portal.         </li>         <li>             <code>{{ supplier_name }}</code>: The company name of your supplier.         </li>         <li>             <code>{{ contact.salutation }} {{ contact.last_name }}</code>: The contact person of your supplier.         </li><li>             <code>{{ user_fullname }}</code>: Your full name.         </li>     </ul> <p></p> <p>Apart from these, you can access all values in this RFQ, like <code>{{ message_for_supplier }}</code> or <code>{{ terms }}</code>.</p> |  |  |  |  |  |  |
| 30 | `send_attached_files` | Send Attached Files | Check |  |  | 1 |  |  |  | If enabled, all files attached to this document will be attached to each email |
| 31 | `send_document_print` | Send Document Print | Check |  |  | 0 |  |  |  | If enabled, a print of this document will be attached to each email |
| 32 | `billing_address` | Company Billing Address | Link | Address |  |  |  |  |  |  |
| 33 | `billing_address_display` | Billing Address Details | Text Editor |  |  |  |  |  |  |  |
| 34 | `has_unit_price_items` | Has Unit Price Items | Check |  |  | 0 |  |  | ✓ |  |
| 35 | `subject` | Subject | Data |  | ✓ | Request for Quotation |  |  |  |  |
| 36 | `mfs_html` | Message for Supplier | Code |  |  |  |  |  |  |  |
| 37 | `use_html` | Use HTML | Check |  |  | 0 |  |  | ✓ |  |
| 38 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 39 | `column_break_czul` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `shipping_address` | Company Shipping Address | Link | Address |  |  |  |  |  |  |
| 41 | `shipping_address_display` | Shipping Address Details | Text Editor |  |  |  |  |  |  |  |
| 42 | `title` | Title | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/request_for_quotation.js`): hooks [validate, onSubmit, onCancel]

### Supplier

*standalone · tracked · naming:By "Naming Series" field — module Buying, service `buying`*
- **Naming:** `naming_series:`
- A company or person you buy goods or services from.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Stock Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Delivery User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Quality Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Master Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `overview_tab` | Overview | Tab Break |  |  |  |  |  |  |  |
| 2 | `overview_html` | Overview HTML | HTML |  |  |  |  |  |  |  |
| 3 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 4 | `naming_series` | Series | Select | SUP-.YYYY.- |  |  |  |  |  |  |
| 5 | `supplier_name` | Supplier Name | Data |  | ✓ |  |  |  |  |  |
| 6 | `country` | Country | Link | Country |  |  |  |  |  |  |
| 7 | `default_bank_account` | Company Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 8 | `tax_id` | Tax ID | Data |  |  |  |  |  |  | Supplier's tax identification number (e.g. PAN, VAT, GST) |
| 9 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  | Determines which tax rules apply to this supplier |
| 10 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category |  |  |  |  |  | TDS / withholding tax category applied when paying this supplier |
| 11 | `is_transporter` | Is Transporter | Check |  |  | 0 |  |  |  | Enable to make this supplier selectable as a transporter on Delivery Notes and Stock Entries |
| 12 | `is_internal_supplier` | Is Internal Supplier | Check |  |  | 0 |  |  |  | Used for inter-company transactions |
| 13 | `represents_company` | Represents Company | Link | Company |  |  |  |  |  | Select the related company that this Supplier represents for inter-company transactions. |
| 14 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 15 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `supplier_group` | Supplier Group | Link | Supplier Group |  |  | ✓ |  |  |  |
| 17 | `supplier_type` | Supplier Type | Select | Company Individual Partnership | ✓ | Company | ✓ |  |  |  |
| 18 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 19 | `disabled` | Disabled | Check |  |  | 0 |  |  |  | Disabled suppliers are hidden from selection in new transactions but remain in historical records |
| 20 | `warn_rfqs` | Warn RFQs | Check |  |  | 0 |  |  | ✓ |  |
| 21 | `warn_pos` | Warn POs | Check |  |  | 0 |  |  | ✓ |  |
| 22 | `prevent_rfqs` | Prevent RFQs | Check |  |  | 0 |  |  | ✓ |  |
| 23 | `prevent_pos` | Prevent POs | Check |  |  | 0 |  |  | ✓ |  |
| 24 | `companies` | Allowed to transact with | Table | Allowed To Transact With |  |  |  |  |  |  |
| 25 | `default_currency` | Billing Currency | Link | Currency |  |  | ✓ |  |  |  |
| 26 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `default_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 28 | `payment_terms` | Payment Terms Template | Link | Payment Terms Template |  |  |  |  |  |  |
| 29 | `on_hold` | Block Supplier | Check |  |  | 0 |  |  |  | When enabled, transactions with this supplier will be blocked based on the Hold Type below |
| 30 | `hold_type` | Hold Type | Select | All Invoices Payments |  | All |  |  |  |  |
| 31 | `release_date` | Release Date | Date |  |  |  |  |  |  | Leave blank if the Supplier is blocked indefinitely |
| 32 | `address_contacts` | Address and Contacts | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 33 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 34 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 36 | `accounts` | Per-Company Accounts | Table | Party Account |  |  |  |  |  | Override the default payable / advance accounts on a per-company basis. Leave blank to use each company's defaults from Company settings. |
| 37 | `column_break2` | More Information | Section Break |  |  |  |  |  |  |  |
| 38 | `website` | Website | Data |  |  |  |  |  |  |  |
| 39 | `supplier_details` | Supplier Details | Text |  |  |  |  |  |  | General information about your Supplier |
| 40 | `column_break_30` |  | Column Break |  |  |  |  |  |  |  |
| 41 | `is_frozen` | Is Frozen | Check |  |  | 0 |  |  |  | Frozen suppliers block new transactions and ledger entries until unfrozen. Only users with the role set in Company's "Roles Allowed to Set and Edit Frozen Account Entries" can transact. |
| 42 | `allow_purchase_invoice_creation_without_purchase_order` | Allow purchase invoice creation without purchase order | Check |  |  | 0 |  |  |  |  |
| 43 | `allow_purchase_invoice_creation_without_purchase_receipt` | Allow purchase invoice creation without purchase receipt | Check |  |  | 0 |  |  |  |  |
| 44 | `primary_address_and_contact_detail_section` | Primary Address and Contact | Section Break |  |  |  |  |  |  |  |
| 45 | `supplier_primary_contact` | Primary Contact | Link | Contact |  |  |  |  | ✓ | Reselect, if the chosen contact is edited after save |
| 46 | `mobile_no` | Mobile No | Read Only |  |  |  |  |  | ✓ |  |
| 47 | `email_id` | Email ID | Read Only |  |  |  |  |  | ✓ |  |
| 48 | `primary_address` | Primary Address Preview | Text Editor |  |  |  |  |  | ✓ |  |
| 49 | `supplier_primary_address` | Primary Address | Link | Address |  |  |  |  | ✓ | Reselect, if the chosen address is edited after save |
| 50 | `dashboard_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 51 | `items_tab` | Items | Tab Break |  |  |  |  |  |  |  |
| 52 | `frequently_bought_html` | Frequently Bought HTML | HTML |  |  |  |  |  |  |  |
| 53 | `party_specific_items_section` |  | Section Break |  |  |  |  |  |  |  |
| 54 | `party_specific_items_html` | Party Specific Items HTML | HTML |  |  |  |  |  |  |  |
| 55 | `settings_tab` | Settings | Tab Break |  |  |  |  |  |  |  |
| 56 | `company_restrictions_section` | Company Restrictions | Section Break |  |  |  |  |  |  |  |
| 57 | `restrict_to_companies` | Restrict to Companies | Check |  |  | 0 |  |  |  | If checked, this Supplier is only available for transactions in the companies listed below. |
| 58 | `allowed_companies` | Allowed Companies | Table MultiSelect | Company Restriction |  |  |  |  |  |  |
| 59 | `contact_and_address_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 60 | `accounting_tab` | Accounting | Tab Break |  |  |  |  |  |  |  |
| 61 | `defaults_section` | Defaults | Section Break |  |  |  |  |  |  |  |
| 62 | `tax_tab` | Tax | Tab Break |  |  |  |  |  |  |  |
| 63 | `internal_supplier_section` | Internal Supplier Details | Section Break |  |  |  |  |  |  |  |
| 64 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `column_break_54` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `block_supplier_section` | Block Supplier | Section Break |  |  |  |  |  |  |  |
| 68 | `default_accounts_section` | Default Accounts | Section Break |  |  |  |  |  |  |  |
| 69 | `portal_users_tab` | Portal Users | Tab Break |  |  |  |  |  |  |  |
| 70 | `portal_users` | Supplier Portal Users | Table | Portal User |  |  |  |  |  |  |
| 71 | `column_break_mglr` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `customer_numbers` | Customer Numbers | Table | Customer Number At Supplier |  |  |  |  |  | Account / customer numbers assigned to your companies by this supplier (for reconciliation on their statements) |
| 73 | `tax_withholding_group` | Tax Withholding Group | Link | Tax Withholding Group |  |  |  |  |  | Used to pick the correct rate row inside the Tax Withholding Category for this supplier (e.g. Company vs Individual rates) |
| 74 | `gender` | Gender | Link | Gender |  |  |  |  |  |  |
| 75 | `rfq_and_purchase_order_settings_section` | RFQ and Purchase Order Settings | Section Break |  |  |  |  |  | ✓ |  |
| 76 | `column_break_oxjw` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `taxation_section` | Tax Identification | Section Break |  |  |  |  |  |  |  |
| 78 | `invoice_settings_section` |  | Section Break |  |  |  |  |  |  |  |
| 79 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 80 | `section_break_jqla` |  | Section Break |  |  |  |  |  |  |  |
| 81 | `section_break_pgad` |  | Section Break |  |  |  |  |  |  |  |
| 82 | `alias` | Alias | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/buying/controllers/supplier.js`): hooks [validate]

### Supplier Quotation

*standalone · submittable · naming:By "Naming Series" field — module Buying, service `buying`*
- **Naming:** `naming_series:`
- Prices a supplier offered you.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Manufacturing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Stock User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Purchase Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `title` | Title | Data |  |  |  |  |  |  |  |
| 3 | `naming_series` | Series | Select | PUR-SQTN-.YYYY.- | ✓ |  |  |  |  |  |
| 4 | `supplier` | Supplier | Link | Supplier | ✓ |  |  |  |  |  |
| 5 | `supplier_name` | Supplier Name | Data |  |  |  |  |  |  |  |
| 6 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `transaction_date` | Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 8 | `amended_from` | Amended From | Link | Supplier Quotation |  |  |  |  | ✓ |  |
| 9 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 10 | `supplier_address` | Supplier Address | Link | Address |  |  |  |  |  |  |
| 11 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 12 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 13 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 14 | `contact_mobile` | Mobile No | Small Text | Phone |  |  |  |  |  |  |
| 15 | `contact_email` | Contact Email | Data | Email |  |  |  |  |  |  |
| 16 | `currency_and_price_list` | Currency and Price List | Section Break | fa fa-tag |  |  |  |  |  |  |
| 17 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 18 | `conversion_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  |  |
| 19 | `cb_price_list` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `buying_price_list` | Price List | Link | Price List |  |  |  |  |  |  |
| 21 | `price_list_currency` | Price List Currency | Link | Currency |  |  |  |  |  |  |
| 22 | `plc_conversion_rate` | Price List Exchange Rate | Float |  |  |  |  |  |  |  |
| 23 | `ignore_pricing_rule` | Ignore Pricing Rule | Check |  |  | 0 |  |  |  |  |
| 24 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 25 | `items` | Items | Table | Supplier Quotation Item | ✓ |  |  |  |  |  |
| 26 | `pricing_rule_details` | Pricing Rules | Section Break |  |  |  |  |  |  |  |
| 27 | `pricing_rules` | Pricing Rule Detail | Table | Pricing Rule Detail |  |  |  |  |  |  |
| 28 | `section_break_22` |  | Section Break |  |  |  |  |  |  |  |
| 29 | `total_qty` | Total Quantity | Float |  |  |  |  |  |  |  |
| 30 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 31 | `base_net_total` | Net Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 32 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 34 | `net_total` | Net Total | Currency | currency |  |  |  |  |  |  |
| 35 | `total_net_weight` | Total Net Weight | Float |  |  |  |  |  |  |  |
| 36 | `taxes_section` | Taxes and Charges | Section Break | fa fa-money |  |  |  |  |  |  |
| 37 | `tax_category` | Tax Category | Link | Tax Category |  |  |  |  |  |  |
| 38 | `column_break_36` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `shipping_rule` | Shipping Rule | Link | Shipping Rule |  |  |  |  |  |  |
| 40 | `section_break_38` |  | Section Break |  |  |  |  |  |  |  |
| 41 | `taxes_and_charges` | Purchase Taxes and Charges Template | Link | Purchase Taxes and Charges Template |  |  |  |  |  |  |
| 42 | `taxes` | Purchase Taxes and Charges | Table | Purchase Taxes and Charges |  |  |  |  |  |  |
| 43 | `tax_breakup` | Tax Breakup | Section Break |  |  |  |  |  |  |  |
| 44 | `other_charges_calculation` | Taxes and Charges Calculation | Text Editor |  |  |  |  |  |  |  |
| 45 | `totals` |  | Section Break | fa fa-money |  |  |  |  |  |  |
| 46 | `base_taxes_and_charges_added` | Taxes and Charges Added (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 47 | `base_taxes_and_charges_deducted` | Taxes and Charges Deducted (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 48 | `base_total_taxes_and_charges` | Total Taxes and Charges (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 49 | `column_break_37` |  | Column Break |  |  |  |  |  |  |  |
| 50 | `taxes_and_charges_added` | Taxes and Charges Added | Currency | currency |  |  |  |  |  |  |
| 51 | `taxes_and_charges_deducted` | Taxes and Charges Deducted | Currency | currency |  |  |  |  |  |  |
| 52 | `total_taxes_and_charges` | Total Taxes and Charges | Currency | currency |  |  |  |  |  |  |
| 53 | `section_break_41` | Additional Discount | Section Break |  |  |  |  |  |  |  |
| 54 | `apply_discount_on` | Apply Additional Discount On | Select |  Grand Total Net Total |  | Grand Total |  |  |  |  |
| 55 | `base_discount_amount` | Additional Discount Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 56 | `column_break_43` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `additional_discount_percentage` | Additional Discount Percentage | Float |  |  |  |  |  |  |  |
| 58 | `discount_amount` | Additional Discount Amount | Currency | currency |  |  |  |  |  |  |
| 59 | `section_break_46` | Totals | Section Break |  |  |  |  |  |  |  |
| 60 | `base_grand_total` | Grand Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 61 | `base_rounding_adjustment` | Rounding Adjustment (Company Currency | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 62 | `base_in_words` | In Words (Company Currency) | Data |  |  |  |  |  |  |  |
| 63 | `base_rounded_total` | Rounded Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 64 | `column_break4` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `grand_total` | Grand Total | Currency | currency |  |  | ✓ |  |  |  |
| 66 | `rounding_adjustment` | Rounding Adjustment | Currency | currency |  |  |  |  |  |  |
| 67 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 68 | `in_words` | In Words | Data |  |  |  |  |  |  |  |
| 69 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  |  |
| 70 | `tc_name` | Terms Template | Link | Terms and Conditions |  |  |  |  |  |  |
| 71 | `terms` | Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 72 | `printing_settings` | Printing Settings | Section Break |  |  |  |  |  |  |  |
| 73 | `select_print_heading` | Print Heading | Link | Print Heading |  |  |  |  |  |  |
| 74 | `group_same_items` | Group same items | Check |  |  | 0 |  |  |  |  |
| 75 | `column_break_72` |  | Column Break |  |  |  |  |  |  |  |
| 76 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 77 | `language` | Print Language | Data |  |  |  |  |  |  |  |
| 78 | `auto_repeat` | Auto Repeat | Link | Auto Repeat |  |  |  |  |  |  |
| 79 | `update_auto_repeat_reference` | Update Auto Repeat Reference | Button |  |  |  |  |  |  |  |
| 80 | `more_info` | Additional Info | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 81 | `status` | Status | Select |  Draft Submitted Partially Ordered Ordered Stopped Cancelled Expired | ✓ |  |  |  |  |  |
| 82 | `column_break_57` |  | Column Break |  |  |  |  |  |  |  |
| 83 | `is_subcontracted` | Is Subcontracted | Check |  |  | 0 |  |  |  |  |
| 84 | `opportunity` | Opportunity | Link | Opportunity |  |  |  |  |  |  |
| 85 | `valid_till` | Valid Till | Date |  |  |  | ✓ |  |  |  |
| 86 | `quotation_number` | Quotation Number | Data |  |  |  |  |  |  |  |
| 87 | `address_and_contact_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 88 | `terms_tab` | Terms | Tab Break |  |  |  |  |  |  |  |
| 89 | `more_info_tab` | More Info | Tab Break |  |  |  |  |  |  |  |
| 90 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 91 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 92 | `column_break_34` |  | Column Break |  |  |  |  |  |  |  |
| 93 | `column_break_85` |  | Column Break |  |  |  |  |  |  |  |
| 94 | `incoterm` | Incoterm | Link | Incoterm |  |  |  |  |  |  |
| 95 | `named_place` | Named Place | Data |  |  |  |  |  |  |  |
| 96 | `shipping_address` | Shipping Address | Link | Address |  |  |  |  |  |  |
| 97 | `column_break_zjaq` |  | Column Break |  |  |  |  |  |  |  |
| 98 | `shipping_address_display` | Shipping Address Details | Text Editor |  |  |  |  |  |  |  |
| 99 | `shipping_address_section` | Shipping Address | Section Break |  |  |  |  |  |  |  |
| 100 | `supplier_address_section` | Supplier Address | Section Break |  |  |  |  |  |  |  |
| 101 | `company_billing_address_section` | Company Billing Address | Section Break |  |  |  |  |  |  |  |
| 102 | `billing_address` | Company Billing Address | Link | Address |  |  |  |  |  |  |
| 103 | `column_break_gcth` |  | Column Break |  |  |  |  |  |  |  |
| 104 | `billing_address_display` | Billing Address Details | Text Editor |  |  |  |  |  |  |  |
| 105 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 106 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 107 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 108 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 109 | `has_unit_price_items` | Has Unit Price Items | Check |  |  | 0 |  |  | ✓ |  |
| 110 | `item_wise_tax_details` | Item Wise Tax Details | Table | Item Wise Tax Detail |  |  |  |  | ✓ |  |
| 111 | `auto_repeat_section` | Auto Repeat | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/supplier_quotation.js`): hooks [validate, onSubmit, onCancel]

### Supplier Scorecard

*standalone — module Buying, service `buying`*
- **Naming:** `field:supplier`
- Rates a supplier over time on criteria you choose.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier` | Supplier | Link | Supplier |  |  |  | ✓ |  |  |
| 2 | `supplier_score` | Supplier Score | Data |  |  |  |  |  |  |  |
| 3 | `indicator_color` | Indicator Color | Data |  |  |  |  |  | ✓ |  |
| 4 | `status` | Status | Data |  |  |  |  |  | ✓ |  |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `period` | Evaluation Period | Select | Per Week Per Month Per Year | ✓ | Per Month | ✓ |  |  |  |
| 7 | `scoring_setup` | Scoring Setup | Section Break |  |  |  |  |  |  |  |
| 8 | `weighting_function` | Weighting Function | Small Text |  | ✓ | {total_score} * max( 0, min ( 1 , (12 - {period_number}) / 12) ) |  |  |  | Scorecard variables can be used, as well as: {total_score} (the total score from that period), {period_number} (the number of periods to present day)  |
| 9 | `standings` | Scoring Standings | Table | Supplier Scorecard Scoring Standing | ✓ |  |  |  |  |  |
| 10 | `criteria_setup` | Criteria Setup | Section Break |  |  |  |  |  |  |  |
| 11 | `load_criteria` | Load All Criteria | Button |  |  |  |  |  |  |  |
| 12 | `criteria` | Scoring Criteria | Table | Supplier Scorecard Scoring Criteria | ✓ |  |  |  |  |  |
| 13 | `scorecard_actions` | Scorecard Actions | Section Break |  |  |  |  |  |  |  |
| 14 | `warn_rfqs` | Warn for new Request for Quotations | Check |  |  | 0 |  |  |  |  |
| 15 | `warn_pos` | Warn for new Purchase Orders | Check |  |  | 0 |  |  |  |  |
| 16 | `prevent_rfqs` | Prevent RFQs | Check |  |  | 0 |  |  |  |  |
| 17 | `prevent_pos` | Prevent POs | Check |  |  | 0 |  |  |  |  |
| 18 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `notify_supplier` | Notify Supplier | Check |  |  | 0 |  |  | ✓ |  |
| 20 | `notify_employee` | Notify Employee | Check |  |  | 0 |  |  | ✓ |  |
| 21 | `employee` | Employee | Link | Employee |  |  |  |  | ✓ |  |

- **Ported logic** (`services/buying/controllers/supplier_scorecard.js`): hooks [validate, onSubmit]

### Supplier Scorecard Criteria

*standalone · tracked · naming:By fieldname — module Buying, service `buying`*
- **Naming:** `field:criteria_name`
- Something a supplier is scored on, like on-time delivery.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `criteria_name` | Criteria Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `max_score` | Max Score | Float |  | ✓ | 100 | ✓ |  |  |  |
| 3 | `formula` | Criteria Formula | Small Text |  | ✓ |  | ✓ |  |  |  |
| 4 | `weight` | Criteria Weight | Percent |  |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/supplier_scorecard_criteria.js`): hooks [validate]

### Supplier Scorecard Period

*standalone · submittable — module Buying, service `buying`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `supplier` | Supplier | Link | Supplier | ✓ |  | ✓ |  |  |  |
| 2 | `naming_series` | Naming Series | Select | PU-SSP-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `total_score` | Period Score | Percent |  |  |  | ✓ |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `start_date` | Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 6 | `end_date` | End Date | Date |  | ✓ |  |  |  |  |  |
| 7 | `section_break_11` | Calculations | Section Break |  |  |  |  |  |  |  |
| 8 | `criteria` | Criteria | Table | Supplier Scorecard Scoring Criteria | ✓ |  |  |  |  |  |
| 9 | `variables` | Variables | Table | Supplier Scorecard Scoring Variable |  |  |  |  |  |  |
| 10 | `sec_ref` | Reference | Section Break |  |  |  |  |  |  |  |
| 11 | `scorecard` | Supplier Scorecard Setup | Link | Supplier Scorecard | ✓ |  |  |  |  |  |
| 12 | `amended_from` | Amended From | Link | Supplier Scorecard Period |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/supplier_scorecard_period.js`): hooks [validate]

### Supplier Scorecard Standing

*standalone — module Buying, service `buying`*
- **Naming:** `field:standing_name`
- A band of scores, and what happens to suppliers in it.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `standing_name` | Standing Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `standing_color` | Color | Select | Blue Purple Green Yellow Orange Red |  |  |  |  |  |  |
| 3 | `min_grade` | Min Grade | Percent |  |  |  |  |  |  |  |
| 4 | `max_grade` | Max Grade | Percent |  |  |  |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `warn_rfqs` | Warn RFQs | Check |  |  | 0 |  |  |  |  |
| 7 | `warn_pos` | Warn Purchase Orders | Check |  |  | 0 |  |  |  |  |
| 8 | `prevent_rfqs` | Prevent RFQs | Check |  |  | 0 |  |  |  |  |
| 9 | `prevent_pos` | Prevent Purchase Orders | Check |  |  | 0 |  |  |  |  |
| 10 | `notify_supplier` | Notify Supplier | Check |  |  | 0 |  |  | ✓ |  |
| 11 | `notify_employee` | Notify Other | Check |  |  | 0 |  |  | ✓ |  |
| 12 | `employee_link` | Other | Link | Employee |  |  |  |  | ✓ |  |

- **Ported logic** (`services/buying/controllers/supplier_scorecard_standing.js`): hooks [validate]

### Supplier Scorecard Variable

*standalone · tracked — module Buying, service `buying`*
- **Naming:** `field:variable_label`
- A value a scorecard criterion is calculated from.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `variable_label` | Variable Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `is_custom` | Custom? | Check |  |  | 0 |  |  |  |  |
| 3 | `param_name` | Parameter Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 4 | `path` | Path | Data |  | ✓ |  |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/buying/controllers/supplier_scorecard_variable.js`): hooks [validate]

---

## Child Tables

### Customer Number At Supplier

*child table — module Buying, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `customer_number` | Customer Number | Data |  |  |  | ✓ |  |  |  |

### Purchase Order Item

*child table · tracked · naming:Random — module Buying, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `supplier_part_no` | Supplier Part Number | Data |  |  |  |  |  | ✓ |  |
| 3 | `item_name` | Item Name | Data |  | ✓ |  |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `schedule_date` | Required By | Date |  | ✓ |  | ✓ |  |  |  |
| 6 | `expected_delivery_date` | Expected Delivery Date | Date |  |  |  |  |  |  |  |
| 7 | `section_break_5` | Description | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 9 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 11 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 12 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 13 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 14 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 15 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 17 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 18 | `sec_break1` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 20 | `discount_percentage` | Discount on Price List Rate (%) | Percent |  |  |  |  |  |  |  |
| 21 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 22 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `last_purchase_rate` | Last Purchase Rate | Currency | currency |  |  |  |  |  |  |
| 24 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 25 | `sec_break2` |  | Section Break |  |  |  |  |  |  |  |
| 26 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 27 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 28 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 30 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 31 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 32 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 33 | `section_break_29` |  | Section Break |  |  |  |  |  |  |  |
| 34 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 35 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 36 | `column_break_32` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 38 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 39 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 40 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 41 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 42 | `column_break_40` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 44 | `warehouse_and_reference` | Warehouse Settings | Section Break |  |  |  |  |  |  |  |
| 45 | `warehouse` | Target Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 46 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 47 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 48 | `material_request_item` | Material Request Item | Data |  |  |  |  |  | ✓ |  |
| 49 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 50 | `sales_order_item` | Sales Order Item | Data |  |  |  |  |  | ✓ |  |
| 51 | `supplier_quotation` | Supplier Quotation | Link | Supplier Quotation |  |  |  |  |  |  |
| 52 | `supplier_quotation_item` | Supplier Quotation Item | Link | Supplier Quotation Item |  |  |  |  | ✓ |  |
| 53 | `delivered_by_supplier` | To be Delivered to Customer | Check |  |  | 0 |  |  |  |  |
| 54 | `blanket_order` | Blanket Order | Link | Blanket Order |  |  |  |  |  |  |
| 55 | `blanket_order_rate` | Blanket Order Rate | Currency | currency |  |  |  |  |  |  |
| 56 | `col_break5` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 58 | `brand` | Brand | Link | Brand |  |  |  |  | ✓ |  |
| 59 | `bom` | BOM | Link | BOM |  |  |  |  |  |  |
| 60 | `section_break_56` | Billed, Received & Returned | Section Break |  |  |  |  |  |  |  |
| 61 | `stock_qty` | Qty in Stock UOM | Float |  |  |  |  |  |  |  |
| 62 | `received_qty` | Received Qty | Float |  |  |  |  |  |  |  |
| 63 | `returned_qty` | Returned Qty | Float |  |  |  |  |  |  |  |
| 64 | `column_break_60` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `billed_amt` | Billed Amount | Currency | currency |  |  |  |  |  |  |
| 66 | `closed` | Closed | Check |  |  | 0 |  |  |  |  |
| 67 | `item_tax_rate` | Item Tax Rate | Code |  |  |  |  |  | ✓ | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges |
| 68 | `accounting_details` | Accounting Details | Section Break |  |  |  |  |  |  |  |
| 69 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 70 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 71 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 72 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 73 | `section_break_72` |  | Section Break |  |  |  |  |  |  |  |
| 74 | `accounting_dimensions_section` | Accounting Dimensions  | Section Break |  |  |  |  |  |  |  |
| 75 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 76 | `manufacture_details` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 77 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 78 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 79 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 80 | `against_blanket_order` | Against Blanket Order | Check |  |  | 0 |  |  |  |  |
| 81 | `is_fixed_asset` | Is Fixed Asset | Check |  |  | 0 |  |  |  |  |
| 82 | `more_info_section_break` | More Information | Section Break |  |  |  |  |  |  |  |
| 83 | `stock_uom_rate` | Rate of Stock UOM | Currency | currency |  |  |  |  |  |  |
| 84 | `actual_qty` | Available Qty at Target Warehouse | Float |  |  |  |  |  |  |  |
| 85 | `company_total_stock` | Available Qty at Company | Float |  |  |  |  |  |  |  |
| 86 | `discount_and_margin_section` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 87 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 88 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 89 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 90 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 91 | `base_rate_with_margin` | Rate With Margin (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 92 | `production_plan` | Production Plan | Link | Production Plan |  |  |  |  |  |  |
| 93 | `production_plan_item` | Production Plan Item | Data |  |  |  |  |  | ✓ |  |
| 94 | `production_plan_sub_assembly_item` | Production Plan Sub Assembly Item | Data |  |  |  |  |  | ✓ |  |
| 95 | `product_bundle` | Product Bundle | Link | Product Bundle |  |  |  |  | ✓ | Product Bundle version this row was packed from |
| 96 | `sales_order_packed_item` | Sales Order Packed Item | Data |  |  |  |  |  |  |  |
| 97 | `fg_item` | Finished Good | Link | Item |  |  |  |  |  |  |
| 98 | `fg_item_qty` | Finished Good Qty | Float |  |  | 1 |  |  |  |  |
| 99 | `from_warehouse` | From Warehouse | Link | Warehouse |  |  |  |  |  |  |
| 100 | `references_section` | References | Section Break |  |  |  |  |  |  |  |
| 101 | `column_break_54` |  | Column Break |  |  |  |  |  |  |  |
| 102 | `wip_composite_asset` | WIP Composite Asset | Link | Asset |  |  |  |  |  |  |
| 103 | `column_break_fyqr` |  | Column Break |  |  |  |  |  |  |  |
| 104 | `column_break_pjyo` |  | Column Break |  |  |  |  |  |  |  |
| 105 | `job_card` | Job Card | Link | Job Card |  |  |  |  |  |  |
| 106 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 107 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 108 | `subcontracted_qty` | Subcontracted Quantity | Float |  |  | 0 |  |  |  |  |

### Purchase Receipt Item Supplied

*child table · tracked — module Buying, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `main_item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `rm_item_code` | Raw Material Item Code | Link | Item |  |  | ✓ |  |  |  |
| 3 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 4 | `batch_no` | Batch No | Link | Batch |  |  |  |  |  |  |
| 5 | `serial_no` | Serial No | Text |  |  |  |  |  |  |  |
| 6 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `required_qty` | Available Qty For Consumption | Float |  |  |  | ✓ |  |  |  |
| 8 | `consumed_qty` | Qty to Be Consumed | Float |  | ✓ |  | ✓ |  |  |  |
| 9 | `stock_uom` | Stock Uom | Link | UOM |  |  |  |  |  |  |
| 10 | `rate` | Rate | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 11 | `amount` | Amount | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 12 | `conversion_factor` | Conversion Factor | Float |  |  |  |  |  | ✓ |  |
| 13 | `current_stock` | Current Stock | Float |  |  |  | ✓ |  |  |  |
| 14 | `reference_name` | Reference Name | Data |  |  |  | ✓ |  | ✓ |  |
| 15 | `bom_detail_no` | BOM Detail No | Data |  |  |  | ✓ |  | ✓ |  |
| 16 | `secbreak_1` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `secbreak_2` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `secbreak_3` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 23 | `purchase_order` | Purchase Order | Link | Purchase Order |  |  |  |  | ✓ |  |

### Request for Quotation Item

*child table · tracked · naming:Random — module Buying, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `supplier_part_no` | Supplier Part No | Data |  |  |  |  |  | ✓ |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 5 | `section_break_5` | Description | Section Break |  |  |  |  |  |  |  |
| 6 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 7 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 8 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 9 | `quantity` | Quantity & Stock | Section Break |  |  |  |  |  |  |  |
| 10 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 11 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `schedule_date` | Required Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 13 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 14 | `warehouse_and_reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 15 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 16 | `project_name` | Project | Link | Project |  |  |  |  |  |  |
| 17 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 18 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `material_request_item` | Material Request Item | Data |  |  |  |  |  | ✓ |  |
| 20 | `brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 21 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 22 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 23 | `image_section` | Image | Section Break |  |  |  |  |  |  |  |
| 24 | `section_break_23` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 26 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 27 | `stock_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 28 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 29 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 30 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |

### Request for Quotation Supplier

*child table · tracked — module Buying, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `send_email` | Send Email | Check |  |  | 1 | ✓ |  |  |  |
| 2 | `email_sent` | Email Sent | Check |  |  | 0 |  |  |  |  |
| 3 | `supplier` | Supplier | Link | Supplier | ✓ |  | ✓ |  |  |  |
| 4 | `contact` | Contact | Link | Contact |  |  | ✓ |  |  |  |
| 5 | `quote_status` | Quote Status | Select | Pending Received |  |  |  |  |  |  |
| 6 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `supplier_name` | Supplier Name | Read Only |  |  |  |  |  |  |  |
| 8 | `email_id` | Email ID | Data |  |  |  | ✓ |  |  |  |

### Supplier Quotation Item

*child table · tracked · naming:Random — module Buying, service `buying`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `supplier_part_no` | Supplier Part Number | Data |  |  |  |  |  | ✓ |  |
| 3 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `lead_time_days` | Supplier Lead Time (days) | Int |  |  |  |  |  |  |  |
| 6 | `section_break_5` | Description | Section Break |  |  |  |  |  |  |  |
| 7 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 8 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 10 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 11 | `quantity_and_rate` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 12 | `qty` | Quantity | Float |  | ✓ |  | ✓ |  |  |  |
| 13 | `stock_uom` | Stock UOM | Link | UOM | ✓ |  |  |  |  |  |
| 14 | `price_list_rate` | Price List Rate | Currency | currency |  |  |  |  |  |  |
| 15 | `discount_percentage` | Discount on Price List Rate (%) | Percent |  |  |  |  |  |  |  |
| 16 | `discount_amount` | Discount Amount | Currency | currency |  |  |  |  |  |  |
| 17 | `col_break2` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `uom` | UOM | Link | UOM | ✓ |  | ✓ |  |  |  |
| 19 | `conversion_factor` | UOM Conversion Factor | Float |  | ✓ |  |  |  |  |  |
| 20 | `stock_qty` | Qty as per Stock UOM | Float |  |  |  |  |  |  |  |
| 21 | `ordered_qty` | Ordered Qty | Float |  | ✓ | 0 |  |  | ✓ |  |
| 22 | `base_price_list_rate` | Price List Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 23 | `sec_break1` |  | Section Break |  |  |  |  |  |  |  |
| 24 | `rate` | Rate | Currency | currency |  |  | ✓ |  |  |  |
| 25 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 26 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 28 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 29 | `pricing_rules` | Pricing Rules | Small Text |  |  |  |  |  | ✓ |  |
| 30 | `section_break_24` |  | Section Break |  |  |  |  |  |  |  |
| 31 | `net_rate` | Net Rate | Currency | currency |  |  |  |  |  |  |
| 32 | `net_amount` | Net Amount | Currency | currency |  |  |  |  |  |  |
| 33 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `base_net_rate` | Net Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 35 | `base_net_amount` | Net Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 36 | `item_weight_details` | Item Weight Details | Section Break |  |  |  |  |  |  |  |
| 37 | `weight_per_unit` | Weight Per Unit | Float |  |  |  |  |  |  |  |
| 38 | `total_weight` | Total Weight | Float |  |  |  |  |  |  |  |
| 39 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `weight_uom` | Weight UOM | Link | UOM |  |  |  |  |  |  |
| 41 | `warehouse_and_reference` | Warehouse and Reference | Section Break |  |  |  |  |  |  |  |
| 42 | `warehouse` | Warehouse | Link | Warehouse |  |  | ✓ |  |  |  |
| 43 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 44 | `prevdoc_doctype` | Reference Document Type | Data |  |  |  |  |  | ✓ |  |
| 45 | `material_request` | Material Request | Link | Material Request |  |  |  |  |  |  |
| 46 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 47 | `request_for_quotation` | Request for Quotation | Link | Request for Quotation |  |  |  |  |  |  |
| 48 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `item_tax_template` | Item Tax Template | Link | Item Tax Template |  |  |  |  |  |  |
| 50 | `material_request_item` | Material Request Item | Data |  |  |  |  |  | ✓ |  |
| 51 | `request_for_quotation_item` | Request for Quotation Item | Data |  |  |  |  |  | ✓ |  |
| 52 | `brand` | Brand | Link | Brand |  |  |  |  |  |  |
| 53 | `item_group` | Item Group | Link | Item Group |  |  |  |  |  |  |
| 54 | `item_tax_rate` | Item Tax Rate | Code |  |  |  |  |  | ✓ | Tax detail table fetched from item master as a string and stored in this field. Used for Taxes and Charges |
| 55 | `section_break_44` |  | Section Break |  |  |  |  |  |  |  |
| 56 | `page_break` | Page Break | Check |  |  | 0 |  |  |  |  |
| 57 | `manufacture_details` | Manufacture | Section Break |  |  |  |  |  |  |  |
| 58 | `manufacturer` | Manufacturer | Link | Manufacturer |  |  |  |  |  |  |
| 59 | `manufacturer_part_no` | Manufacturer Part Number | Data |  |  |  |  |  |  |  |
| 60 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `sec_break_price_list` |  | Section Break |  |  |  |  |  |  |  |
| 62 | `ad_sec_break` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 63 | `is_free_item` | Is Free Item | Check |  |  | 0 |  |  |  |  |
| 64 | `expected_delivery_date` | Expected Delivery Date | Date |  |  |  |  |  |  |  |
| 65 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 66 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `distributed_discount_amount` | Distributed Discount Amount | Currency | currency |  |  |  |  |  |  |
| 68 | `mapped_additional_discount_amount` | Additional Discount per Stock Unit | Currency | currency |  | 0 |  |  |  | Tax-exclusive additional discount carried from a source document, per stock unit. |
| 69 | `margin_type` | Margin Type | Select |  Percentage Amount |  |  |  |  |  |  |
| 70 | `margin_rate_or_amount` | Margin Rate or Amount | Float |  |  |  |  |  |  |  |
| 71 | `discount_and_margin_section` | Discount and Margin | Section Break |  |  |  |  |  |  |  |
| 72 | `rate_with_margin` | Rate With Margin | Currency | currency |  |  |  |  |  |  |
| 73 | `col_break_6` |  | Column Break |  |  |  |  |  |  |  |

### Supplier Scorecard Scoring Criteria

*child table · tracked — module Buying, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `criteria_name` | Criteria Name | Link | Supplier Scorecard Criteria | ✓ |  | ✓ |  |  |  |
| 2 | `score` | Score | Percent |  |  |  | ✓ |  | ✓ |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `weight` | Criteria Weight | Percent |  | ✓ |  | ✓ |  |  |  |
| 5 | `max_score` | Max Score | Float |  |  | 100 |  |  | ✓ |  |
| 6 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `formula` | Criteria Formula | Small Text |  |  |  |  |  | ✓ |  |

### Supplier Scorecard Scoring Standing

*child table · tracked — module Buying, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `standing_name` | Standing Name | Link | Supplier Scorecard Standing |  |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `standing_color` | Color | Select | Blue Purple Green Yellow Orange Red |  |  |  |  |  |  |
| 4 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `min_grade` | Min Grade | Percent |  |  |  | ✓ |  |  |  |
| 6 | `max_grade` | Max Grade | Percent |  |  |  | ✓ |  |  |  |
| 7 | `actions` | Actions | Section Break |  |  |  |  |  |  |  |
| 8 | `warn_rfqs` | Warn RFQs | Check |  |  | 0 |  |  |  |  |
| 9 | `warn_pos` | Warn Purchase Orders | Check |  |  | 0 |  |  |  |  |
| 10 | `prevent_rfqs` | Prevent RFQs | Check |  |  | 0 |  |  |  |  |
| 11 | `prevent_pos` | Prevent Purchase Orders | Check |  |  | 0 |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `notify_supplier` | Notify Supplier | Check |  |  | 0 |  |  | ✓ |  |
| 14 | `notify_employee` | Notify Employee | Check |  |  | 0 |  |  | ✓ |  |
| 15 | `employee_link` | Employee  | Link | Employee |  |  |  |  | ✓ |  |

### Supplier Scorecard Scoring Variable

*child table · tracked — module Buying, service `buying`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `variable_label` | Variable Name | Link | Supplier Scorecard Variable | ✓ |  | ✓ |  |  |  |
| 2 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 3 | `value` | Value | Float |  |  |  | ✓ |  |  |  |
| 4 | `param_name` | Parameter Name | Data |  |  |  |  |  | ✓ |  |
| 5 | `path` | Path | Data |  |  |  |  |  | ✓ |  |
