# Module 16: Portal

**2 DocTypes** — 0 standalone, 2 child tables.

## Functional Requirements

Customer portal requests: personal data download/deletion (GDPR).

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Website Attribute | child | `auto` | portal | — |
| Website Filter Field | child | `auto` | portal | — |

---

---

## Child Tables

### Website Attribute

*child table · tracked — module Portal, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `attribute` | Attribute | Link | Item Attribute | ✓ |  | ✓ |  |  |  |

### Website Filter Field

*child table · tracked — module Portal, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Autocomplete |  |  |  | ✓ |  |  |  |
