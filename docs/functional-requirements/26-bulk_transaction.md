# W26: Bulk Transaction — Functional Requirements

> ERPNext-MERN · 2 DocTypes (2 standalone, 0 child) · 2 requirements

## Overview

Bulk document processing logs.

## Requirements

### BT-01: Bulk Transaction Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | BT-01 |
| Requirement Name | Bulk Transaction Log |
| Module | Bulk Transaction / DocType Bulk Transaction Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Bulk Transaction module — doctype spec `integrations/doctypes/bulk_transaction_log.json` + ported controller |
| Python Source | `erpnext\erpnext\bulk_transaction\doctype\bulk_transaction_log\bulk_transaction_log.py` — 7 class members, 6 module functions |
| Description | The system shall maintain Bulk Transaction Log records in the Bulk Transaction module. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Bulk Transaction. |
| Acceptance Criteria | - GIVEN a valid Bulk Transaction Log, WHEN saved, THEN it is persisted and readable via /api/resource/Bulk Transaction Log |
| System Impact | table `bulk_transaction_log` in service `integrations`; controller `services/integrations/controllers/bulk_transaction_log.js` |

### BT-02: Bulk Transaction Log Detail [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | BT-02 |
| Requirement Name | Bulk Transaction Log Detail |
| Module | Bulk Transaction / DocType Bulk Transaction Log Detail |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Bulk Transaction module — doctype spec `integrations/doctypes/bulk_transaction_log_detail.json` + ported controller |
| Python Source | `erpnext\erpnext\bulk_transaction\doctype\bulk_transaction_log_detail\bulk_transaction_log_detail.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Bulk Transaction Log Detail records in the Bulk Transaction module. References: `from_doctype` → DocType; `to_doctype` → DocType. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §Bulk Transaction. |
| Acceptance Criteria | - GIVEN a valid Bulk Transaction Log Detail, WHEN saved, THEN it is persisted and readable via /api/resource/Bulk Transaction Log Detail |
| System Impact | table `bulk_transaction_log_detail` in service `integrations`; controller `services/integrations/controllers/bulk_transaction_log_detail.js` |
