# SECTION 26: BULK TRANSACTION — Data Model

> ERPNext-MERN · 2 tables (2 standalone + 0 child)

26.1 bulk_transaction_log

Description: Bulk Transaction Log — The result of creating or submitting many documents at once.. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\bulk_transaction\doctype\bulk_transaction_log\bulk_transaction_log.py` (+ test file)
- class members (7): db_insert [method (not ported)], load_from_db [method (not ported)], get_list [method (not ported)], get_count [method (not ported)], get_stats [method (not ported)], db_update [method (not ported)], delete [method (not ported)]
- module functions (6): serialize_transaction_log, count_with_status, filter_by_date, parse_list_filters, with_operator, is_list

Doc meta: `actions`=[] · `allow_copy`=1 · `default_view`=List · `description`=The result of creating or submitting many documents at once. · `in_create`=1 · `is_virtual`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=date

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| date | DATE | Date {in_standard_filter=1; read_only=1} |
| log_entries | INT | Log Entries {read_only=1} |
| succeeded | INT | Succeeded {read_only=1} |
| failed | INT | Failed {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_bsan | Column Break |  |
| section_break_mdmv | Section Break |  |
| column_break_qryp | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bulk_transaction_log_name (name)

---

26.2 bulk_transaction_log_detail

Description: Bulk Transaction Log Detail — Bulk Transaction module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\bulk_transaction\doctype\bulk_transaction_log_detail\bulk_transaction_log_detail.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| transaction_name | VARCHAR(140) | FK via from_doctype {in_standard_filter=1; read_only=1; search_index=1} |
| transaction_status | VARCHAR(140) | Status {read_only=1} |
| error_description | TEXT | Error Description {read_only=1} |
| from_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1; read_only=1; search_index=1} |
| to_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| date | DATE | Date  {in_standard_filter=1; read_only=1; search_index=1} |
| time | TIME | Time {read_only=1} |
| retried | INT | Retried {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bulk_transaction_log_detail_name (name)
- INDEX ix_bulk_transaction_log_detail_transaction_name_search (transaction_name)
- INDEX ix_bulk_transaction_log_detail_from_doctype (name, from_doctype)
- INDEX ix_bulk_transaction_log_detail_from_doctype_search (from_doctype)
- INDEX ix_bulk_transaction_log_detail_to_doctype (name, to_doctype)
- INDEX ix_bulk_transaction_log_detail_date_search (date)

---
