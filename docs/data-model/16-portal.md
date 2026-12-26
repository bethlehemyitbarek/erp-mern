# SECTION 16: PORTAL — Data Model

> ERPNext-MERN · 2 tables (0 standalone + 2 child)

## Child Tables

16.1 website_attribute

Description: Website Attribute — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\portal\doctype\website_attribute\website_attribute.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| attribute | VARCHAR(140) NOT NULL | FK → item_attribute |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_attribute_name (name)
- INDEX ix_website_attribute_attribute (name, attribute)

---

16.2 website_filter_field

Description: Website Filter Field — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\portal\doctype\website_filter_field\website_filter_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) | Fieldname |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_filter_field_name (name)

---
