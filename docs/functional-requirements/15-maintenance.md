# W15: Maintenance — Functional Requirements

> ERPNext-MERN · 5 DocTypes (2 standalone, 3 child) · 2 requirements

## Overview

After-sales service: periodic maintenance schedules and maintenance visits.

## Requirements

### MT-01: Maintenance Schedule [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MT-01 |
| Requirement Name | Maintenance Schedule |
| Module | Maintenance / DocType Maintenance Schedule |
| Priority | P0 |
| Actor | Maintenance Manager |
| Source | ERPNext Maintenance module — doctype spec `maintenance/doctypes/maintenance_schedule.json` + ported controller |
| Python Source | `erpnext\erpnext\maintenance\doctype\maintenance_schedule\maintenance_schedule.py` — 26 class members, 6 module functions; lifecycle hooks pending port: on_submit, on_update, on_cancel, on_trash; whitelisted: get_serial_nos_from_schedule, make_maintenance_visit |
| Description | The system shall maintain Maintenance Schedule records in the Maintenance module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `status` (Status), `transaction_date` (Transaction Date), `items` (Items), `company` (Company). References: `customer` → Customer; `contact_person` → Contact; `customer_address` → Address; `territory` → Territory; `customer_group` → Customer Group; `company` → Company; `amended_from` → Maintenance Schedule. Child tables: `items` (Maintenance Schedule Item); `schedules` (Maintenance Schedule Detail). The system shall reject the record with `Customer is required` when the rule fails. The system shall reject the record with `Maintenance Schedule requires items` when the rule fails. The system shall reject the record with `Row missing item_code` when the rule fails. The system shall reject the record with `Schedule rows need start/end date` when the rule fails. The system shall reject the record with `End before start for ${it.item_code}` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 24 spec fields — see Data Model §Maintenance. |
| Acceptance Criteria | - GIVEN a new Maintenance Schedule, WHEN required fields (naming_series, status, transaction_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Maintenance Schedule violating the rule, WHEN it is saved, THEN the system blocks with "Customer is required"<br>- GIVEN a Maintenance Schedule violating the rule, WHEN it is saved, THEN the system blocks with "Maintenance Schedule requires items"<br>- GIVEN a Maintenance Schedule violating the rule, WHEN it is saved, THEN the system blocks with "Row missing item_code"<br>- GIVEN a Maintenance Schedule violating the rule, WHEN it is saved, THEN the system blocks with "Schedule rows need start/end date"<br>- GIVEN a Maintenance Schedule violating the rule, WHEN it is saved, THEN the system blocks with "End before start for ${it.item_code}"<br>- GIVEN a submitted Maintenance Schedule, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `maintenance_schedule` in service `maintenance`; controller `services/maintenance/controllers/maintenance_schedule.js` |

### MT-02: Maintenance Visit [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | MT-02 |
| Requirement Name | Maintenance Visit |
| Module | Maintenance / DocType Maintenance Visit |
| Priority | P0 |
| Actor | Maintenance User, Maintenance Manager |
| Source | ERPNext Maintenance module — doctype spec `maintenance/doctypes/maintenance_visit.json` + ported controller |
| Python Source | `erpnext\erpnext\maintenance\doctype\maintenance_visit\maintenance_visit.py` — 17 class members, 5 module functions; lifecycle hooks pending port: on_submit, on_cancel, on_update |
| Description | The system shall maintain Maintenance Visit records in the Maintenance module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `customer` (Customer), `mntc_date` (Maintenance Date), `completion_status` (Completion Status), `maintenance_type` (Maintenance Type), `status` (Status), `company` (Company). References: `customer` → Customer; `amended_from` → Maintenance Visit; `company` → Company; `customer_address` → Address; `contact_person` → Contact; `territory` → Territory; `customer_group` → Customer Group; `maintenance_schedule` → Maintenance Schedule; `maintenance_schedule_detail` → Maintenance Schedule Detail. Child tables: `purposes` (Maintenance Visit Purpose). The system shall reject the record with `Customer is required` when the rule fails. The system shall reject the record with `Maintenance Visit needs purposes/items` when the rule fails. The system shall reject the record with `Purpose row missing item_code` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 32 spec fields — see Data Model §Maintenance. |
| Acceptance Criteria | - GIVEN a new Maintenance Visit, WHEN required fields (naming_series, customer, mntc_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Maintenance Visit violating the rule, WHEN it is saved, THEN the system blocks with "Customer is required"<br>- GIVEN a Maintenance Visit violating the rule, WHEN it is saved, THEN the system blocks with "Maintenance Visit needs purposes/items"<br>- GIVEN a Maintenance Visit violating the rule, WHEN it is saved, THEN the system blocks with "Purpose row missing item_code"<br>- GIVEN a submitted Maintenance Visit, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `maintenance_visit` in service `maintenance`; controller `services/maintenance/controllers/maintenance_visit.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Maintenance Schedule Detail** (`maintenance_schedule_detail`) — child rows
- **Maintenance Schedule Item** (`maintenance_schedule_item`) — child rows
- **Maintenance Visit Purpose** (`maintenance_visit_purpose`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Maintenance Schedules | Query Report | Maintenance Schedule | SQL query |  | not ported |
