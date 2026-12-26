# W34: Geo — Functional Requirements

> ERPNext-MERN · 2 DocTypes (2 standalone, 0 child) · 2 requirements

## Overview

Geography: countries and currencies.

## Requirements

### GE-01: Country [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | GE-01 |
| Requirement Name | Country |
| Module | Geo / DocType Country |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Geo module — doctype spec `core/doctypes/country.json` + ported controller |
| Python Source | `frappe\frappe\geo\doctype\country\country.py` — 1 class members, 2 module functions |
| Description | The system shall maintain Country records in the Geo module. Each record shall be named per rule `field:country_name`. Required fields: `country_name` (Country Name), `code` (Code). Business logic hooks executed on the document pipeline: autoname, validate. Data model: 5 spec fields — see Data Model §Geo. |
| Acceptance Criteria | - GIVEN a new Country, WHEN required fields (country_name, code) are missing, THEN the system blocks save with a validation error |
| System Impact | table `country` in service `core`; controller `services/core/controllers/country.js` |

### GE-02: Currency [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | GE-02 |
| Requirement Name | Currency |
| Module | Geo / DocType Currency |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Geo module — doctype spec `core/doctypes/currency.json` + ported controller |
| Python Source | `frappe\frappe\geo\doctype\currency\currency.py` — 1 class members, 1 module functions |
| Description | The system shall maintain Currency records in the Geo module. Each record shall be named per rule `field:currency_name`. Required fields: `currency_name` (Currency Name). Flags: `enabled`, `symbol_on_right`. The system shall reject the record with `Currency Name is required` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 8 spec fields — see Data Model §Geo. |
| Acceptance Criteria | - GIVEN a new Currency, WHEN required fields (currency_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Currency violating the rule, WHEN it is saved, THEN the system blocks with "Currency Name is required" |
| System Impact | table `currency` in service `core`; controller `services/core/controllers/currency.js` |

## ERPNext Source Surface (fixtures — porting status)

**Sidebar** (1):

- Geo

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `geo/country_info.py` | 6 | — |
