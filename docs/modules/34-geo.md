# Module 34: Geo

**2 DocTypes** — 2 standalone, 0 child tables.

## Functional Requirements

Geography: countries, currencies.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Country | doc | `field:country_name` | core | ✓ |
| Currency | doc | `field:currency_name` | core | ✓ |

---

### Country

*standalone · tracked · naming:By fieldname — module Geo, service `core`*
- **Naming:** `field:country_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `country_name` | Country Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `date_format` | Date Format | Data |  |  |  | ✓ |  |  |  |
| 3 | `time_format` | Time format | Data |  |  | HH:mm:ss | ✓ |  |  |  |
| 4 | `time_zones` | Time Zones | Text |  |  |  | ✓ |  |  |  |
| 5 | `code` | Code | Data |  | ✓ |  | ✓ |  |  | The country's ISO 3166 ALPHA-2 code. |

- **Ported logic** (`services/core/controllers/country.js`): hooks [autoname, validate]

### Currency

*standalone · tracked · naming:By fieldname — module Geo, service `core`*
- **Naming:** `field:currency_name`
- Currency list stores the currency value, its symbol and fraction unit
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Accounts User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Purchase User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `currency_name` | Currency Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `fraction` | Fraction | Data |  |  |  | ✓ |  |  | Sub-currency. For e.g. "Cent" |
| 4 | `fraction_units` | Fraction Units | Int |  |  |  | ✓ |  |  | 1 Currency = [?] Fraction For e.g. 1 USD = 100 Cent |
| 5 | `smallest_currency_fraction_value` | Smallest Currency Fraction Value | Currency |  |  |  |  |  |  | Smallest circulating fraction unit (coin). For e.g. 1 cent for USD and it should be entered as 0.01 |
| 6 | `symbol` | Symbol | Data |  |  |  | ✓ |  |  | A symbol for this currency. For e.g. $ |
| 7 | `number_format` | Number Format | Select |  #,###.## #.###,## # ###.## # ###,## #'###.## #, ###.## #,##,###.## #,###.### #.### #,### |  |  | ✓ |  |  | How should this currency be formatted? If not set, will use system defaults |
| 8 | `symbol_on_right` | Show Currency Symbol on Right Side | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/currency.js`): hooks [autoname, validate]
