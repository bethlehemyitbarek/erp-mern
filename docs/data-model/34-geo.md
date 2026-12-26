# SECTION 34: GEO — Data Model

> ERPNext-MERN · 2 tables (2 standalone + 0 child)

34.1 country

Description: Country — Geo module document. Served by the `core` microservice. Naming: field:country_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\geo\doctype\country\country.py` (+ test file)
- class members (1): validate [ported]
- module functions (2): import_country_and_currency, get_countries_and_currencies

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_import`=1 · `autoname`=field:country_name · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/country · `icon`=globe · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=country_name · `sort_order`=ASC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | email | export | import | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All |  | 1 |  |  | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| country_name | VARCHAR(140) NOT NULL | unique {oldfieldname=country_name; oldfieldtype=Data} |
| date_format | VARCHAR(140) | Date Format |
| time_format | VARCHAR(140) | default HH:mm:ss |
| time_zones | TEXT | Time Zones |
| code | VARCHAR(140) NOT NULL | The country's ISO 3166 ALPHA-2 code. {length=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_country_name (name)
- UNIQUE INDEX uq_country_country_name (country_name)

---

34.2 currency

Description: Currency — Currency list stores the currency value, its symbol and fraction unit. Served by the `core` microservice. Naming: field:currency_name. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\geo\doctype\currency\currency.py` (+ test file)
- class members (1): validate [ported]
- module functions (1): enable_default_currencies

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:currency_name · `description`=Currency list stores the currency value, its symbol and fraction unit · `document_type`=Setup · `icon`=currency · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (6 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager |  |  |  |  |  |  | 1 |  |  |  |  |
| Accounts User |  |  |  |  |  |  | 1 |  |  |  |  |
| Sales User |  |  |  |  |  |  | 1 |  |  |  |  |
| Purchase User |  |  |  |  |  |  | 1 |  |  |  |  |
| Desk User |  |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| currency_name | VARCHAR(140) NOT NULL | unique {oldfieldname=currency_name; oldfieldtype=Data} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| fraction | VARCHAR(140) | Sub-currency. For e.g. "Cent" |
| fraction_units | INT | 1 Currency = [?] Fraction For e.g. 1 USD = 100 Cent |
| smallest_currency_fraction_value | DECIMAL(18,6) | Smallest circulating fraction unit (coin). For e.g. 1 cent for USD and it should be entered as 0.01 {non_negative=1} |
| symbol | VARCHAR(140) | A symbol for this currency. For e.g. $ |
| number_format | VARCHAR(140) | one of: , #,###.##, #.###,##, # ###.##, # ###,##, #'###.##, #, ###.##, #,##,###.##, #,###.###, #.###, #,###; How should this currency be formatted? If not set, will use system defaults |
| symbol_on_right | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_currency_name (name)
- UNIQUE INDEX uq_currency_currency_name (currency_name)

---
