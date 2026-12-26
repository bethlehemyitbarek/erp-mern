# SECTION 21: EDI — Data Model

> ERPNext-MERN · 2 tables (2 standalone + 0 child)

21.1 code_list

Description: Code List — A published list of codes, like units or tax categories, used in e-invoicing.. Served by the `integrations` microservice. Naming: prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\edi\doctype\code_list\code_list.py` (+ test file)
- class members (8): validate [ported], validate_default_common_code [method (not ported)], on_trash [pending], __delete_linked_docs [method (not ported)], get_codes_for [method (not ported)], get_docnames_for [method (not ported)], get_default_code [method (not ported)], from_genericode [method (not ported)]
- module functions (6): get_required_text, _version_key, resolve_code_list, get_codes_for, get_docnames_for, get_default_code

Doc meta: `actions`=[] · `allow_copy`=1 · `allow_rename`=1 · `autoname`=prompt · `description`=A published list of codes, like units or tax categories, used in e-invoicing. · `icon`=list · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"Common Code","link_fieldname":"code_list"}] · `naming_rule`=Set by user · `search_fields`=description · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title |
| publisher | VARCHAR(140) | Publisher {in_standard_filter=1} |
| version | VARCHAR(140) | Version {columns=1} |
| description | TEXT | Description |
| canonical_uri | VARCHAR(140) | Canonical URI |
| publisher_id | VARCHAR(140) | Publisher ID {in_standard_filter=1} |
| url | VARCHAR(140) | URL |
| default_common_code | VARCHAR(140) | FK → common_code; This value shall be used when no matching Common Code for a record is found. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_nkls | Column Break |  |
| section_break_npxp | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_code_list_name (name)
- INDEX ix_code_list_default_common_code (name, default_common_code)

---

21.2 common_code

Description: Common Code — A code from a code list and what it maps to.. Served by the `integrations` microservice. Naming: hash. Ported controller: autoname.

Sensitivity: Internal

Python source: `erpnext\erpnext\edi\doctype\common_code\common_code.py` (+ test file)
- class members (3): validate [pending], validate_distinct_references [method (not ported)], from_genericode [method (not ported)]
- module functions (7): simple_hash, import_genericode, get_row_code, get_common_code, get_filtered_rows, get_simple_value, on_doctype_update

Doc meta: `actions`=[] · `autoname`=hash · `description`=A code from a code list and what it maps to. · `grid_page_length`=50 · `icon`=code · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `search_fields`=common_code,description · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| code_list | VARCHAR(140) NOT NULL | FK → code_list {in_standard_filter=1; search_index=1} |
| title | VARCHAR(140) NOT NULL | Title {in_standard_filter=1; length=300} |
| applies_to | Table | Child rows → `dynamic_link` |
| common_code | VARCHAR(140) NOT NULL | Common Code {in_standard_filter=1; length=300; search_index=1} |
| additional_data | TEXT | Additional Data {max_height=190px; read_only=1} |
| description | TEXT | Description {max_height=60px} |
| canonical_uri | VARCHAR(140) | Canonical URI {fetch_from=code_list.canonical_uri} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_wxsw | Column Break |  |
| section_break_rhgh | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_common_code_name (name)
- INDEX ix_common_code_code_list (name, code_list)
- INDEX ix_common_code_code_list_search (code_list)
- INDEX ix_common_code_common_code_search (common_code)

---
