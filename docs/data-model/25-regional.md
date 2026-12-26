# SECTION 25: REGIONAL — Data Model

> ERPNext-MERN · 5 tables (4 standalone + 1 child)

25.1 import_supplier_invoice

Description: Import Supplier Invoice — Regional module document. Served by the `setup` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\regional\doctype\import_supplier_invoice\import_supplier_invoice.py` (+ test file)
- class members (12): validate [ported], autoname [pending], import_xml_data [method (not ported)], import_zip_file [method (not ported)], log_unreadable_file [method (not ported)], log_signed_file [method (not ported)], prepare_data_for_import [method (not ported)], create_invoice_from_file [method (not ported)], prepare_items_for_invoice [method (not ported)], append_item [method (not ported)], process_file_data [method (not ported)], publish [method (not ported)]
- module functions (13): attach_file_to_invoice, get_file_content, get_supplier_details, get_taxes_from_file, get_payment_terms_from_file, get_destination_code_from_file, create_supplier, get_unique_supplier_name, create_address, validate_invoice_not_imported, create_purchase_invoice, get_country, create_uom

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=file-input · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| item_code | VARCHAR(140) NOT NULL | FK → item |
| supplier_group | VARCHAR(140) NOT NULL | FK → supplier_group |
| tax_account | VARCHAR(140) NOT NULL | FK → account |
| zip_file | VARCHAR(500) | Zip File |
| status | VARCHAR(140) | Status {read_only=1} |
| invoice_series | VARCHAR(140) NOT NULL | one of: ACC-PINV-.YYYY.- |
| default_buying_price_list | VARCHAR(140) NOT NULL | FK → price_list |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| import_invoices | Button | Import Invoices |
| upload_xml_invoices_section | Section Break | Upload XML Invoices |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_import_supplier_invoice_name (name)
- INDEX ix_import_supplier_invoice_company (name, company)
- INDEX ix_import_supplier_invoice_item_code (name, item_code)
- INDEX ix_import_supplier_invoice_supplier_group (name, supplier_group)
- INDEX ix_import_supplier_invoice_tax_account (name, tax_account)
- INDEX ix_import_supplier_invoice_default_buying_price_list (name, default_buying_price_list)

---

25.2 lower_deduction_certificate

Description: Lower Deduction Certificate — A certificate that lets you withhold less tax from a supplier.. Served by the `setup` microservice. Naming: field:certificate_no. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\regional\doctype\lower_deduction_certificate\lower_deduction_certificate.py` (+ test file)
- class members (9): validate [ported], on_trash [pending], set_pan_from_supplier [method (not ported)], validate_dates [method (not ported)], validate_rate_and_limit [method (not ported)], validate_supplier_against_tax_category [method (not ported)], are_dates_overlapping [method (not ported)], validate_changes_after_use [method (not ported)], is_used [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:certificate_no · `description`=A certificate that lets you withhold less tax from a supplier. · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/lower-deduction-certificate · `editable_grid`=1 · `icon`=file-badge · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| certificate_no | VARCHAR(140) NOT NULL | unique |
| supplier | VARCHAR(140) NOT NULL | FK → supplier |
| pan_no | VARCHAR(140) NOT NULL | PAN No {fetch_from=supplier.pan; fetch_if_empty=1} |
| valid_upto | DATE NOT NULL | Valid Up To |
| rate | DECIMAL(18,6) NOT NULL | Rate Of TDS As Per Certificate |
| certificate_limit | DECIMAL(18,6) NOT NULL | Certificate Limit |
| valid_from | DATE NOT NULL | Valid From |
| fiscal_year | VARCHAR(140) NOT NULL | FK → fiscal_year |
| tax_withholding_category | VARCHAR(140) NOT NULL | FK → tax_withholding_category |
| company | VARCHAR(140) NOT NULL | FK → company |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_3 | Section Break | Deductee Details |
| validity_details_section | Section Break | Validity Details |
| section_break_9 | Section Break |  |
| certificate_details_section | Section Break | Certificate Details |
| column_break_3 | Column Break |  |
| column_break_10 | Column Break |  |
| column_break_14 | Column Break |  |
| column_break_7 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_lower_deduction_certificate_name (name)
- UNIQUE INDEX uq_lower_deduction_certificate_certificate_no (certificate_no)
- INDEX ix_lower_deduction_certificate_supplier (name, supplier)
- INDEX ix_lower_deduction_certificate_fiscal_year (name, fiscal_year)
- INDEX ix_lower_deduction_certificate_tax_withholding_category (name, tax_withholding_category)
- INDEX ix_lower_deduction_certificate_company (name, company)

---

25.3 south_africa_vat_settings

Description: South Africa VAT Settings — The VAT accounts to report in the South Africa VAT audit report.. Served by the `setup` microservice. Naming: field:company. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\regional\doctype\south_africa_vat_settings\south_africa_vat_settings.py` (+ test file)
- class members (5): validate [ported], validate_company_unchanged [method (not ported)], validate_company_region [method (not ported)], validate_accounts [method (not ported)], validate_account [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:company · `description`=The VAT accounts to report in the South Africa VAT audit report. · `editable_grid`=1 · `icon`=percent · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Accounts Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Auditor |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company; unique |
| vat_accounts | Table | Child rows → `south_africa_vat_account` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_south_africa_vat_settings_name (name)
- INDEX ix_south_africa_vat_settings_company (name, company)
- UNIQUE INDEX uq_south_africa_vat_settings_company (company)

---

25.4 uae_vat_settings

Description: UAE VAT Settings — Regional module document. Served by the `setup` microservice. Naming: field:company. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\regional\doctype\uae_vat_settings\uae_vat_settings.py` (+ test file)
- class members (4): validate [ported], validate_company_region [method (not ported)], validate_accounts [method (not ported)], validate_account [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:company · `editable_grid`=1 · `icon`=percent · `index_web_pages_for_search`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company; unique |
| uae_vat_accounts | Table | Child rows → `uae_vat_account` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_uae_vat_settings_name (name)
- INDEX ix_uae_vat_settings_company (name, company)
- UNIQUE INDEX uq_uae_vat_settings_company (company)

---

## Child Tables

25.5 uae_vat_account

Description: UAE VAT Account — child table rows embedded in parent documents. Served by the `setup` microservice. Naming: account.

Sensitivity: Internal

Python source: `erpnext\erpnext\regional\doctype\uae_vat_account\uae_vat_account.py`

Doc meta: `actions`=[] · `autoname`=account · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| account | VARCHAR(140) | FK → account {allow_in_quick_entry=1; in_preview=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_uae_vat_account_name (name)
- INDEX ix_uae_vat_account_account (name, account)

---
