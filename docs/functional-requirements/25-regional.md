# W25: Regional — Functional Requirements

> ERPNext-MERN · 5 DocTypes (4 standalone, 1 child) · 4 requirements

## Overview

Regional compliance: UAE and South Africa VAT settings and related doctypes.

## Requirements

### RG-01: Import Supplier Invoice [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | RG-01 |
| Requirement Name | Import Supplier Invoice |
| Module | Regional / DocType Import Supplier Invoice |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Regional module — doctype spec `setup/doctypes/import_supplier_invoice.json` + ported controller |
| Python Source | `erpnext\erpnext\regional\doctype\import_supplier_invoice\import_supplier_invoice.py` — 12 class members, 13 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Import Supplier Invoice records in the Regional module. Required fields: `company` (Company), `item_code` (Item Code), `supplier_group` (Supplier Group), `tax_account` (Tax Account), `invoice_series` (Invoice Series), `default_buying_price_list` (Default Buying Price List). References: `company` → Company; `item_code` → Item; `supplier_group` → Supplier Group; `tax_account` → Account; `default_buying_price_list` → Price List. The system shall reject the record with `Company is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Regional. |
| Acceptance Criteria | - GIVEN a new Import Supplier Invoice, WHEN required fields (company, item_code, supplier_group) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Import Supplier Invoice violating the rule, WHEN it is saved, THEN the system blocks with "Company is required" |
| System Impact | table `import_supplier_invoice` in service `setup`; controller `services/setup/controllers/import_supplier_invoice.js` |

### RG-02: Lower Deduction Certificate [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | RG-02 |
| Requirement Name | Lower Deduction Certificate |
| Module | Regional / DocType Lower Deduction Certificate |
| Priority | P1 |
| Actor | System Manager, Accounts Manager, Accounts User |
| Source | ERPNext Regional module — doctype spec `setup/doctypes/lower_deduction_certificate.json` + ported controller |
| Python Source | `erpnext\erpnext\regional\doctype\lower_deduction_certificate\lower_deduction_certificate.py` — 9 class members, 0 module functions; lifecycle hooks pending port: on_trash |
| Description | The system shall maintain Lower Deduction Certificate records in the Regional module. Each record shall be named per rule `field:certificate_no`. Required fields: `certificate_no` (Certificate No), `supplier` (Supplier), `pan_no` (PAN No), `valid_upto` (Valid Up To), `rate` (Rate Of TDS As Per Certificate), `certificate_limit` (Certificate Limit), `valid_from` (Valid From), `fiscal_year` (Fiscal Year), `tax_withholding_category` (Tax Withholding Category), `company` (Company). References: `supplier` → Supplier; `fiscal_year` → Fiscal Year; `tax_withholding_category` → Tax Withholding Category; `company` → Company. The system shall reject the record with `Supplier is required` when the rule fails. The system shall reject the record with `Fiscal Year is required` when the rule fails. The system shall reject the record with `Rate must be 0-100` when the rule fails. The system shall reject the record with `Valid From cannot be after Valid Upto` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §Regional. |
| Acceptance Criteria | - GIVEN a new Lower Deduction Certificate, WHEN required fields (certificate_no, supplier, pan_no) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Lower Deduction Certificate violating the rule, WHEN it is saved, THEN the system blocks with "Supplier is required"<br>- GIVEN a Lower Deduction Certificate violating the rule, WHEN it is saved, THEN the system blocks with "Fiscal Year is required"<br>- GIVEN a Lower Deduction Certificate violating the rule, WHEN it is saved, THEN the system blocks with "Rate must be 0-100"<br>- GIVEN a Lower Deduction Certificate violating the rule, WHEN it is saved, THEN the system blocks with "Valid From cannot be after Valid Upto" |
| System Impact | table `lower_deduction_certificate` in service `setup`; controller `services/setup/controllers/lower_deduction_certificate.js` |

### RG-03: South Africa VAT Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | RG-03 |
| Requirement Name | South Africa VAT Settings |
| Module | Regional / DocType South Africa VAT Settings |
| Priority | P2 |
| Actor | Accounts Manager, Accounts User |
| Source | ERPNext Regional module — doctype spec `setup/doctypes/south_africa_vat_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\regional\doctype\south_africa_vat_settings\south_africa_vat_settings.py` — 5 class members, 0 module functions |
| Description | The system shall maintain South Africa VAT Settings records in the Regional module. Each record shall be named per rule `field:company`. Required fields: `company` (Company), `vat_accounts` (VAT Accounts). References: `company` → Company. Child tables: `vat_accounts` (South Africa VAT Account). Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Regional. |
| Acceptance Criteria | - GIVEN a new South Africa VAT Settings, WHEN required fields (company, vat_accounts) are missing, THEN the system blocks save with a validation error |
| System Impact | table `south_africa_vat_settings` in service `setup`; controller `services/setup/controllers/south_africa_vat_settings.js` |

### RG-04: UAE VAT Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | RG-04 |
| Requirement Name | UAE VAT Settings |
| Module | Regional / DocType UAE VAT Settings |
| Priority | P2 |
| Actor | System Administrator |
| Source | ERPNext Regional module — doctype spec `setup/doctypes/uae_vat_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\regional\doctype\uae_vat_settings\uae_vat_settings.py` — 4 class members, 0 module functions |
| Description | The system shall maintain UAE VAT Settings records in the Regional module. Each record shall be named per rule `field:company`. Required fields: `company` (Company), `uae_vat_accounts` (UAE VAT Accounts). References: `company` → Company. Child tables: `uae_vat_accounts` (UAE VAT Account). The system shall reject the record with `UAE VAT rows need company + account` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Regional. |
| Acceptance Criteria | - GIVEN a new UAE VAT Settings, WHEN required fields (company, uae_vat_accounts) are missing, THEN the system blocks save with a validation error<br>- GIVEN a UAE VAT Settings violating the rule, WHEN it is saved, THEN the system blocks with "UAE VAT rows need company + account" |
| System Impact | table `uae_vat_settings` in service `setup`; controller `services/setup/controllers/uae_vat_settings.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **UAE VAT Account** (`uae_vat_account`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Print Format** (5):

- Detailed Tax Invoice
- IRS 1099 Form
- Purchase eInvoice
- Simplified Tax Invoice
- Tax Invoice

**Report** (4):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Electronic Invoice Register | Script Report | Sales Invoice | .py script |  | not ported |
| IRS 1099 | Script Report | Supplier | .py script | System Manager, Accounts Manager | not ported |
| UAE VAT 201 | Script Report | GL Entry | .py script |  | not ported |
| VAT Audit Report | Script Report | GL Entry | .py script |  | not ported |
