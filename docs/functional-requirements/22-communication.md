# W22: Communication — Functional Requirements

> ERPNext-MERN · 2 DocTypes (1 standalone, 1 child) · 1 requirements

## Overview

Communication medium registry.

## Requirements

### CM-01: Communication Medium [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CM-01 |
| Requirement Name | Communication Medium |
| Module | Communication / DocType Communication Medium |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Communication module — doctype spec `integrations/doctypes/communication_medium.json` + ported controller |
| Python Source | `erpnext\erpnext\communication\doctype\communication_medium\communication_medium.py` — 2 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Communication Medium records in the Communication module. Each record shall be named per rule `Prompt`. Required fields: `communication_medium_type` (Communication Medium Type). References: `catch_all` → Employee Group; `provider` → Supplier. Child tables: `timeslots` (Communication Medium Timeslot). Flags: `disabled`. Business logic hooks executed on the document pipeline: autoname. Data model: 8 spec fields — see Data Model §Communication. |
| Acceptance Criteria | - GIVEN a new Communication Medium, WHEN required fields (communication_medium_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `communication_medium` in service `integrations`; controller `services/integrations/controllers/communication_medium.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Communication Medium Timeslot** (`communication_medium_timeslot`) — child rows
