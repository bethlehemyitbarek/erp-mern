# SECTION 23: ERPNEXT INTEGRATIONS — Data Model

> ERPNext-MERN · 1 tables (1 standalone + 0 child)

23.1 plaid_settings

Description: Plaid Settings — ERPNext Integrations module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\erpnext_integrations\doctype\plaid_settings\plaid_settings.py` (+ test file)
- class members (1): get_link_token [method (not ported)]
- whitelisted server methods (6): get_plaid_configuration, add_institution, add_bank_accounts, enqueue_synchronization, get_link_token_for_update, update_bank_account_ids
- module functions (8): get_existing_bank_account, add_account_type, add_account_subtype, sync_transactions, get_transactions, new_bank_transaction, automatic_synchronization, get_company

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=landmark · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| automatic_sync | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=enabled} |
| plaid_client_id | VARCHAR(140) | Plaid Client ID |
| plaid_secret | VARCHAR(255) | Plaid Secret |
| plaid_env | VARCHAR(140) | one of: sandbox, development, production |
| enable_european_access | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break |  |
| column_break_7 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_plaid_settings_name (name)

---
