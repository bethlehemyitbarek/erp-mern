# W20: Telephony — Functional Requirements

> ERPNext-MERN · 5 DocTypes (4 standalone, 1 child) · 4 requirements

## Overview

Telephony: call logs, call types and voice/incoming-call settings.

## Requirements

### TL-01: Call Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | TL-01 |
| Requirement Name | Call Log |
| Module | Telephony / DocType Call Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Telephony module — doctype spec `integrations/doctypes/call_log.json` + ported controller |
| Python Source | `erpnext\erpnext\telephony\doctype\call_log\call_log.py` — 11 class members, 12 module functions; lifecycle hooks pending port: before_insert, after_insert, on_update; whitelisted: add_call_summary_and_call_type |
| Description | The system shall maintain Call Log records in the Telephony module. Each record shall be named per rule `field:id`. References: `customer` → Customer; `employee_user_id` → User; `type_of_call` → Telephony Call Type; `call_received_by` → Employee. Child tables: `links` (Dynamic Link). Business logic hooks executed on the document pipeline: validate. Data model: 21 spec fields — see Data Model §Telephony. |
| Acceptance Criteria | - GIVEN a valid Call Log, WHEN saved, THEN it is persisted and readable via /api/resource/Call Log |
| System Impact | table `call_log` in service `integrations`; controller `services/integrations/controllers/call_log.js` |

### TL-02: Incoming Call Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | TL-02 |
| Requirement Name | Incoming Call Settings |
| Module | Telephony / DocType Incoming Call Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Telephony module — doctype spec `integrations/doctypes/incoming_call_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\telephony\doctype\incoming_call_settings\incoming_call_settings.py` — 5 class members, 0 module functions |
| Description | The system shall maintain Incoming Call Settings records in the Telephony module. Each record shall be named per rule `Prompt`. Required fields: `call_handling_schedule` (Call Handling Schedule). Child tables: `call_handling_schedule` (Incoming Call Handling Schedule). Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §Telephony. |
| Acceptance Criteria | - GIVEN a new Incoming Call Settings, WHEN required fields (call_handling_schedule) are missing, THEN the system blocks save with a validation error |
| System Impact | table `incoming_call_settings` in service `integrations`; controller `services/integrations/controllers/incoming_call_settings.js` |

### TL-03: Telephony Call Type [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | TL-03 |
| Requirement Name | Telephony Call Type |
| Module | Telephony / DocType Telephony Call Type |
| Priority | P0 |
| Actor | System Manager |
| Source | ERPNext Telephony module — doctype spec `integrations/doctypes/telephony_call_type.json` + ported controller |
| Python Source | `erpnext\erpnext\telephony\doctype\telephony_call_type\telephony_call_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Telephony Call Type records in the Telephony module. Each record shall be named per rule `field:call_type`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `call_type` (Call Type). References: `amended_from` → Telephony Call Type. Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §Telephony. |
| Acceptance Criteria | - GIVEN a new Telephony Call Type, WHEN required fields (call_type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Telephony Call Type, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `telephony_call_type` in service `integrations`; controller `services/integrations/controllers/telephony_call_type.js` |

### TL-04: Voice Call Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | TL-04 |
| Requirement Name | Voice Call Settings |
| Module | Telephony / DocType Voice Call Settings |
| Priority | P2 |
| Actor | Desk User, System Manager |
| Source | ERPNext Telephony module — doctype spec `integrations/doctypes/voice_call_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\telephony\doctype\voice_call_settings\voice_call_settings.py` — 2 class members, 3 module functions; lifecycle hooks pending port: before_insert |
| Description | The system shall maintain Voice Call Settings records in the Telephony module. Each record shall be named per rule `field:user`. Required fields: `user` (User). References: `user` → User. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Telephony. |
| Acceptance Criteria | - GIVEN a new Voice Call Settings, WHEN required fields (user) are missing, THEN the system blocks save with a validation error |
| System Impact | table `voice_call_settings` in service `integrations`; controller `services/integrations/controllers/voice_call_settings.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Incoming Call Handling Schedule** (`incoming_call_handling_schedule`) — child rows
