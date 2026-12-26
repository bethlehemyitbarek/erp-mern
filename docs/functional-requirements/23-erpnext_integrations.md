# W23: ERPNext Integrations — Functional Requirements

> ERPNext-MERN · 1 DocTypes (1 standalone, 0 child) · 1 requirements

## Overview

ERPNext integration endpoints.

## Requirements

### EI-01: Plaid Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | EI-01 |
| Requirement Name | Plaid Settings |
| Module | ERPNext Integrations / DocType Plaid Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext ERPNext Integrations module — doctype spec `integrations/doctypes/plaid_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\erpnext_integrations\doctype\plaid_settings\plaid_settings.py` — 1 class members, 14 module functions; whitelisted: get_plaid_configuration, add_institution, add_bank_accounts, enqueue_synchronization, get_link_token_for_update, update_bank_account_ids |
| Description | The system shall maintain Plaid Settings records in the ERPNext Integrations module. Flags: `enabled`, `automatic_sync`, `enable_european_access`. Business logic hooks executed on the document pipeline: validate. Data model: 9 spec fields — see Data Model §ERPNext Integrations. |
| Acceptance Criteria | - GIVEN a valid Plaid Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Plaid Settings |
| System Impact | table `plaid_settings` in service `integrations`; controller `services/integrations/controllers/plaid_settings.js` |

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `erpnext_integrations/utils.py` | 1 | — |
