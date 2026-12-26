# Module 21: EDI

**2 DocTypes** — 2 standalone, 0 child tables.

## Functional Requirements

Electronic data interchange code lists.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Code List | doc | `prompt` | integrations | ✓ |
| Common Code | doc | `hash` | integrations | ✓ |

---

### Code List

*standalone · naming:Set by user — module EDI, service `integrations`*
- **Naming:** `prompt`
- A published list of codes, like units or tax categories, used in e-invoicing.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `publisher` | Publisher | Data |  |  |  |  |  |  |  |
| 3 | `version` | Version | Data |  |  |  | ✓ |  |  |  |
| 4 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 5 | `canonical_uri` | Canonical URI | Data |  |  |  | ✓ |  |  |  |
| 6 | `column_break_nkls` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `section_break_npxp` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `publisher_id` | Publisher ID | Data |  |  |  |  |  |  |  |
| 9 | `url` | URL | Data | URL |  |  |  |  |  |  |
| 10 | `default_common_code` | Default Common Code | Link | Common Code |  |  |  |  |  | This value shall be used when no matching Common Code for a record is found. |

- **Ported logic** (`services/integrations/controllers/code_list.js`): hooks [validate]

### Common Code

*standalone · naming:Random — module EDI, service `integrations`*
- **Naming:** `hash`
- A code from a code list and what it maps to.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `code_list` | Code List | Link | Code List | ✓ |  | ✓ |  |  |  |
| 2 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_wxsw` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_rhgh` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `applies_to` | Applies To | Table | Dynamic Link |  |  |  |  |  |  |
| 6 | `common_code` | Common Code | Data |  | ✓ |  | ✓ |  |  |  |
| 7 | `additional_data` | Additional Data | Code |  |  |  |  |  |  |  |
| 8 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 9 | `canonical_uri` | Canonical URI | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/common_code.js`): hooks [autoname]
