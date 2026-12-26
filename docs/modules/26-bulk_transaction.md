# Module 26: Bulk Transaction

**2 DocTypes** — 2 standalone, 0 child tables.

## Functional Requirements

Bulk document processing logs (job + per-doc rows).

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Bulk Transaction Log | doc | `auto` | integrations | ✓ |
| Bulk Transaction Log Detail | doc | `auto` | integrations | ✓ |

---

### Bulk Transaction Log

*standalone — module Bulk Transaction, service `integrations`*
- The result of creating or submitting many documents at once.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `date` | Date | Date |  |  |  | ✓ |  |  |  |
| 2 | `log_entries` | Log Entries | Int |  |  |  | ✓ |  |  |  |
| 3 | `column_break_bsan` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_mdmv` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `succeeded` | Succeeded | Int |  |  |  |  |  |  |  |
| 6 | `column_break_qryp` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `failed` | Failed | Int |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/bulk_transaction_log.js`): hooks [validate]

### Bulk Transaction Log Detail

*standalone · tracked — module Bulk Transaction, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `transaction_name` | Name | Dynamic Link | from_doctype |  |  | ✓ |  |  |  |
| 2 | `transaction_status` | Status | Data |  |  |  | ✓ |  |  |  |
| 3 | `error_description` | Error Description | Long Text |  |  |  |  |  |  |  |
| 4 | `from_doctype` | From Doctype | Link | DocType |  |  |  |  |  |  |
| 5 | `to_doctype` | To Doctype | Link | DocType |  |  |  |  |  |  |
| 6 | `date` | Date  | Date |  |  |  | ✓ |  |  |  |
| 7 | `time` | Time | Time |  |  |  |  |  |  |  |
| 8 | `retried` | Retried | Int |  |  |  | ✓ |  |  |  |

- **Ported logic** (`services/integrations/controllers/bulk_transaction_log_detail.js`): hooks [validate]
