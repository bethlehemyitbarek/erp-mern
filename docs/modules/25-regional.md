# Module 25: Regional

**5 DocTypes** — 4 standalone, 1 child tables.

## Functional Requirements

Regional compliance: UAE/South Africa VAT settings and helpers.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Import Supplier Invoice | doc | `auto` | setup | ✓ |
| Lower Deduction Certificate | doc | `field:certificate_no` | setup | ✓ |
| South Africa VAT Settings | doc | `field:company` | setup | ✓ |
| UAE VAT Account | child | `account` | setup | — |
| UAE VAT Settings | doc | `field:company` | setup | ✓ |

---

### Import Supplier Invoice

*standalone · tracked — module Regional, service `setup`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 3 | `supplier_group` | Supplier Group | Link | Supplier Group | ✓ |  | ✓ |  |  |  |
| 4 | `tax_account` | Tax Account | Link | Account | ✓ |  | ✓ |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `zip_file` | Zip File | Attach |  |  |  |  |  |  |  |
| 7 | `import_invoices` | Import Invoices | Button | process_file_data |  |  |  |  |  | Click on Import Invoices button once the zip file has been attached to the document. Any errors related to processing will be shown in the Error Log. |
| 8 | `status` | Status | Data |  |  |  |  |  |  |  |
| 9 | `invoice_series` | Invoice Series | Select | ACC-PINV-.YYYY.- | ✓ |  |  |  |  |  |
| 10 | `default_buying_price_list` | Default Buying Price List | Link | Price List | ✓ |  |  |  |  |  |
| 11 | `upload_xml_invoices_section` | Upload XML Invoices | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/import_supplier_invoice.js`): hooks [validate]

### Lower Deduction Certificate

*standalone · tracked · naming:By fieldname — module Regional, service `setup`*
- **Naming:** `field:certificate_no`
- A certificate that lets you withhold less tax from a supplier.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `certificate_no` | Certificate No | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `section_break_3` | Deductee Details | Section Break |  |  |  |  |  |  |  |
| 3 | `supplier` | Supplier | Link | Supplier | ✓ |  | ✓ |  |  |  |
| 4 | `pan_no` | PAN No | Data |  | ✓ |  | ✓ |  |  |  |
| 5 | `validity_details_section` | Validity Details | Section Break |  |  |  |  |  |  |  |
| 6 | `valid_upto` | Valid Up To | Date |  | ✓ |  |  |  |  |  |
| 7 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `rate` | Rate Of TDS As Per Certificate | Percent |  | ✓ |  |  |  |  |  |
| 9 | `certificate_limit` | Certificate Limit | Currency |  | ✓ |  |  |  |  |  |
| 10 | `certificate_details_section` | Certificate Details | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `valid_from` | Valid From | Date |  | ✓ |  | ✓ |  |  |  |
| 16 | `fiscal_year` | Fiscal Year | Link | Fiscal Year | ✓ |  |  |  |  |  |
| 17 | `tax_withholding_category` | Tax Withholding Category | Link | Tax Withholding Category | ✓ |  |  |  |  |  |
| 18 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/lower_deduction_certificate.js`): hooks [validate]

### South Africa VAT Settings

*standalone · tracked — module Regional, service `setup`*
- **Naming:** `field:company`
- The VAT accounts to report in the South Africa VAT audit report.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Auditor | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ | ✓ |  |  |
| 2 | `vat_accounts` | VAT Accounts | Table | South Africa VAT Account | ✓ |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/south_africa_vat_settings.js`): hooks [validate]

### UAE VAT Settings

*standalone · tracked — module Regional, service `setup`*
- **Naming:** `field:company`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ | ✓ |  |  |
| 2 | `uae_vat_accounts` | UAE VAT Accounts | Table | UAE VAT Account | ✓ |  |  |  |  |  |

- **Ported logic** (`services/setup/controllers/uae_vat_settings.js`): hooks [validate]

---

## Child Tables

### UAE VAT Account

*child table · tracked — module Regional, service `setup`*
- **Naming:** `account`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `account` | Account | Link | Account |  |  | ✓ |  |  |  |
