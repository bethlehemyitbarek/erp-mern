# Module 23: ERPNext Integrations

**1 DocTypes** — 1 standalone, 0 child tables.

## Functional Requirements

ERPNext-specific integration endpoints.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Plaid Settings | single | `auto` | integrations | ✓ |

---

### Plaid Settings

*standalone · single · tracked — module ERPNext Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enabled` | Enabled | Check |  |  | 0 |  |  |  |  |
| 2 | `automatic_sync` | Synchronize all accounts every hour | Check |  |  | 0 |  |  |  |  |
| 3 | `plaid_client_id` | Plaid Client ID | Data |  |  |  | ✓ |  |  |  |
| 4 | `plaid_secret` | Plaid Secret | Password |  |  |  | ✓ |  |  |  |
| 5 | `plaid_env` | Plaid Environment | Select | sandbox development production |  |  | ✓ |  |  |  |
| 6 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `enable_european_access` | Enable European Access | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/plaid_settings.js`): hooks [validate]
