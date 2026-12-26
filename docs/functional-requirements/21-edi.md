# W21: EDI — Functional Requirements

> ERPNext-MERN · 2 DocTypes (2 standalone, 0 child) · 2 requirements

## Overview

Electronic data interchange code lists.

## Requirements

### ED-01: Code List [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ED-01 |
| Requirement Name | Code List |
| Module | EDI / DocType Code List |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext EDI module — doctype spec `integrations/doctypes/code_list.json` + ported controller |
| Python Source | `erpnext\erpnext\edi\doctype\code_list\code_list.py` — 8 class members, 6 module functions; lifecycle hooks pending port: on_trash |
| Description | The system shall maintain Code List records in the EDI module. Each record shall be named per rule `prompt`. References: `default_common_code` → Common Code. The system shall reject the record with `Code is required` when the rule fails. The system shall reject the record with `Code Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §EDI. |
| Acceptance Criteria | - GIVEN a Code List violating the rule, WHEN it is saved, THEN the system blocks with "Code is required"<br>- GIVEN a Code List violating the rule, WHEN it is saved, THEN the system blocks with "Code Name is required" |
| System Impact | table `code_list` in service `integrations`; controller `services/integrations/controllers/code_list.js` |

### ED-02: Common Code [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | ED-02 |
| Requirement Name | Common Code |
| Module | EDI / DocType Common Code |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext EDI module — doctype spec `integrations/doctypes/common_code.json` + ported controller |
| Python Source | `erpnext\erpnext\edi\doctype\common_code\common_code.py` — 3 class members, 7 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Common Code records in the EDI module. Required fields: `code_list` (Code List), `title` (Title), `common_code` (Common Code). References: `code_list` → Code List. Child tables: `applies_to` (Dynamic Link). Business logic hooks executed on the document pipeline: autoname. Data model: 9 spec fields — see Data Model §EDI. |
| Acceptance Criteria | - GIVEN a new Common Code, WHEN required fields (code_list, title, common_code) are missing, THEN the system blocks save with a validation error |
| System Impact | table `common_code` in service `integrations`; controller `services/integrations/controllers/common_code.js` |
