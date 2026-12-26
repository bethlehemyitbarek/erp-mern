# W10: Support — Functional Requirements

> ERPNext-MERN · 11 DocTypes (6 standalone, 5 child) · 6 requirements

## Overview

Customer service: SLA-tracked issues, warranty claims, service level agreements with priorities and response/resolution times, issue types and priorities, support settings.

## Requirements

### SP-01: Issue [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SP-01 |
| Requirement Name | Issue |
| Module | Support / DocType Issue |
| Priority | P1 |
| Actor | Support Team |
| Source | ERPNext Support module — doctype spec `support/doctypes/issue.json` + ported controller |
| Python Source | `erpnext\erpnext\support\doctype\issue\issue.py` — 11 class members, 23 module functions; lifecycle hooks pending port: before_save, on_update, on_change; whitelisted: set_multiple_status, set_status, make_task, make_issue_from_communication |
| Description | The system shall maintain Issue records in the Support module. Each record shall be named per rule `naming_series:`. Required fields: `subject` (Subject). References: `customer` → Customer; `priority` → Issue Priority; `issue_type` → Issue Type; `service_level_agreement` → Service Level Agreement; `lead` → Lead; `contact` → Contact; `email_account` → Email Account; `project` → Project; `company` → Company; `issue_split_from` → Issue. Flags: `via_customer_portal`. Business logic hooks executed on the document pipeline: validate. Data model: 46 spec fields — see Data Model §Support. |
| Acceptance Criteria | - GIVEN a new Issue, WHEN required fields (subject) are missing, THEN the system blocks save with a validation error |
| System Impact | table `issue` in service `support`; controller `services/support/controllers/issue.js` |

### SP-02: Issue Priority [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SP-02 |
| Requirement Name | Issue Priority |
| Module | Support / DocType Issue Priority |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Support module — doctype spec `support/doctypes/issue_priority.json` + ported controller |
| Python Source | `erpnext\erpnext\support\doctype\issue_priority\issue_priority.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Issue Priority records in the Support module. Each record shall be named per rule `Prompt`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Support. |
| Acceptance Criteria | - GIVEN a valid Issue Priority, WHEN saved, THEN it is persisted and readable via /api/resource/Issue Priority |
| System Impact | table `issue_priority` in service `support`; controller `services/support/controllers/issue_priority.js` |

### SP-03: Issue Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SP-03 |
| Requirement Name | Issue Type |
| Module | Support / DocType Issue Type |
| Priority | P1 |
| Actor | System Manager, Support Team |
| Source | ERPNext Support module — doctype spec `support/doctypes/issue_type.json` + ported controller |
| Python Source | `erpnext\erpnext\support\doctype\issue_type\issue_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Issue Type records in the Support module. Each record shall be named per rule `Prompt`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Support. |
| Acceptance Criteria | - GIVEN a valid Issue Type, WHEN saved, THEN it is persisted and readable via /api/resource/Issue Type |
| System Impact | table `issue_type` in service `support`; controller `services/support/controllers/issue_type.js` |

### SP-04: Service Level Agreement [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SP-04 |
| Requirement Name | Service Level Agreement |
| Module | Support / DocType Service Level Agreement |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Support module — doctype spec `support/doctypes/service_level_agreement.json` + ported controller |
| Python Source | `erpnext\erpnext\support\doctype\service_level_agreement\service_level_agreement.py` — 28 class members, 52 module functions; lifecycle hooks pending port: before_insert, on_trash, after_insert, on_update; whitelisted: get_service_level_agreement_filters, reset_service_level_agreement, get_user_time |
| Description | The system shall maintain Service Level Agreement records in the Support module. Each record shall be named per rule `format:SLA-{document_type}-{service_level}`. Required fields: `service_level` (Service Level Name), `holiday_list` (Holiday List), `support_and_resolution` (Working Hours), `priorities` (Priorities), `document_type` (Apply On), `sla_fulfilled_on` (SLA Fulfilled On). References: `holiday_list` → Holiday List; `default_priority` → Issue Priority; `document_type` → DocType. Child tables: `support_and_resolution` (Service Day); `priorities` (Service Level Priority); `pause_sla_on` (Pause SLA On Status); `sla_fulfilled_on` (SLA Fulfilled On Status). Flags: `default_service_level_agreement`, `enabled`, `apply_sla_for_resolution`. The system shall reject the record with `Service Level is required` when the rule fails. The system shall reject the record with `SLA needs at least one priority row` when the rule fails. The system shall reject the record with `Exactly one default priority required` when the rule fails. The system shall reject the record with `Priority row missing priority` when the rule fails. The system shall reject the record with `Response time must be > 0` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 25 spec fields — see Data Model §Support. |
| Acceptance Criteria | - GIVEN a new Service Level Agreement, WHEN required fields (service_level, holiday_list, support_and_resolution) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Service Level Agreement violating the rule, WHEN it is saved, THEN the system blocks with "Service Level is required"<br>- GIVEN a Service Level Agreement violating the rule, WHEN it is saved, THEN the system blocks with "SLA needs at least one priority row"<br>- GIVEN a Service Level Agreement violating the rule, WHEN it is saved, THEN the system blocks with "Exactly one default priority required"<br>- GIVEN a Service Level Agreement violating the rule, WHEN it is saved, THEN the system blocks with "Priority row missing priority"<br>- GIVEN a Service Level Agreement violating the rule, WHEN it is saved, THEN the system blocks with "Response time must be > 0" |
| System Impact | table `service_level_agreement` in service `support`; controller `services/support/controllers/service_level_agreement.js` |

### SP-05: Support Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | SP-05 |
| Requirement Name | Support Settings |
| Module | Support / DocType Support Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Support module — doctype spec `support/doctypes/support_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\support\doctype\support_settings\support_settings.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Support Settings records in the Support module. Child tables: `search_apis` (Support Search Source). Flags: `show_latest_forum_posts`, `track_service_level_agreement`, `allow_resetting_service_level_agreement`. Business logic hooks executed on the document pipeline: validate. Data model: 23 spec fields — see Data Model §Support. |
| Acceptance Criteria | - GIVEN a valid Support Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Support Settings |
| System Impact | table `support_settings` in service `support`; controller `services/support/controllers/support_settings.js` |

### SP-06: Warranty Claim [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SP-06 |
| Requirement Name | Warranty Claim |
| Module | Support / DocType Warranty Claim |
| Priority | P1 |
| Actor | Maintenance User |
| Source | ERPNext Support module — doctype spec `support/doctypes/warranty_claim.json` + ported controller |
| Python Source | `erpnext\erpnext\support\doctype\warranty_claim\warranty_claim.py` — 9 class members, 1 module functions; lifecycle hooks pending port: on_update; whitelisted: make_maintenance_visit |
| Description | The system shall maintain Warranty Claim records in the Support module. Each record shall be named per rule `naming_series:`. Required fields: `naming_series` (Series), `status` (Status), `complaint_date` (Issue Date), `customer` (Customer), `complaint` (Issue), `company` (Company). References: `serial_no` → Serial No; `customer` → Customer; `item_code` → Item; `resolved_by` → User; `contact_person` → Contact; `territory` → Territory; `customer_group` → Customer Group; `customer_address` → Address; `company` → Company; `amended_from` → Warranty Claim. The system shall reject the record with `Customer is required` when the rule fails. The system shall reject the record with `Item Code is required` when the rule fails. The system shall reject the record with `Complaint is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 38 spec fields — see Data Model §Support. |
| Acceptance Criteria | - GIVEN a new Warranty Claim, WHEN required fields (naming_series, status, complaint_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Warranty Claim violating the rule, WHEN it is saved, THEN the system blocks with "Customer is required"<br>- GIVEN a Warranty Claim violating the rule, WHEN it is saved, THEN the system blocks with "Item Code is required"<br>- GIVEN a Warranty Claim violating the rule, WHEN it is saved, THEN the system blocks with "Complaint is required" |
| System Impact | table `warranty_claim` in service `support`; controller `services/support/controllers/warranty_claim.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Pause SLA On Status** (`pause_sla_on_status`) — child rows
- **Service Day** (`service_day`) — child rows
- **Service Level Priority** (`service_level_priority`) — child rows
- **SLA Fulfilled On Status** (`sla_fulfilled_on_status`) — child rows
- **Support Search Source** (`support_search_source`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (1):

- Issues Opened

**Number Card** (3):

- Open Issues
- Overdue Issues
- Resolved Issues

**Report** (4):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| First Response Time for Issues | Script Report | Issue | .py script | Support Team | not ported |
| Issue Analytics | Script Report | Issue | .py script | Support Team | not ported |
| Issue Summary | Script Report | Issue | .py script | Support Team | not ported |
| Support Hour Distribution | Script Report | Issue | .py script | Support Team, System Manager | not ported |

**Sidebar** (1):

- Support

**Web Form** (1):

- Issue

**Workspace** (1):

- Support
