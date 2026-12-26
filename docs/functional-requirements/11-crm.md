# W11: CRM — Functional Requirements

> ERPNext-MERN · 28 DocTypes (15 standalone, 13 child) · 15 requirements

## Overview

Sales pipeline: leads and qualification, opportunities with lost reasons, prospects, campaigns and email campaigns, contracts, appointments and booking settings, sales stages, market segments and competitors.

## Requirements

### CR-01: Appointment [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-01 |
| Requirement Name | Appointment |
| Module | CRM / DocType Appointment |
| Priority | P1 |
| Actor | System Manager, Sales Manager, Sales User, Employee |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/appointment.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\appointment\appointment.py` — 36 class members, 12 module functions; lifecycle hooks pending port: before_insert, after_insert, on_update, on_trash |
| Description | The system shall maintain Appointment records in the CRM module. Each record shall be named per rule `format:APMT-{customer_name}-{####}`. Required fields: `customer_name` (Name), `scheduled_time` (Scheduled Time), `status` (Status), `customer_email` (Email). References: `calendar_event` → Event; `appointment_with` → DocType. Flags: `created_through_portal`, `email_verified`. The system shall reject the record with `Scheduled Time is required` when the rule fails. The system shall reject the record with `Customer details required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Appointment, WHEN required fields (customer_name, scheduled_time, status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Appointment violating the rule, WHEN it is saved, THEN the system blocks with "Scheduled Time is required"<br>- GIVEN a Appointment violating the rule, WHEN it is saved, THEN the system blocks with "Customer details required" |
| System Impact | table `appointment` in service `crm`; controller `services/crm/controllers/appointment.js` |

### CR-02: Appointment Booking Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-02 |
| Requirement Name | Appointment Booking Settings |
| Module | CRM / DocType Appointment Booking Settings |
| Priority | P2 |
| Actor | System Manager, HR Manager, Sales Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/appointment_booking_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\appointment_booking_settings\appointment_booking_settings.py` — 11 class members, 0 module functions |
| Description | The system shall maintain Appointment Booking Settings records in the CRM module. Required fields: `appointment_duration` (Appointment Duration (In Minutes)). References: `holiday_list` → Holiday List. Child tables: `availability_of_slots` (Appointment Booking Slots). Flags: `email_reminders`, `enable_scheduling`, `enable_appointment_portal`. The system shall reject the record with `Availability rows need day_of_week` when the rule fails. The system shall reject the record with `Invalid time window for ${a.day_of_week}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 20 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Appointment Booking Settings, WHEN required fields (appointment_duration) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Appointment Booking Settings violating the rule, WHEN it is saved, THEN the system blocks with "Availability rows need day_of_week"<br>- GIVEN a Appointment Booking Settings violating the rule, WHEN it is saved, THEN the system blocks with "Invalid time window for ${a.day_of_week}" |
| System Impact | table `appointment_booking_settings` in service `crm`; controller `services/crm/controllers/appointment_booking_settings.js` |

### CR-03: Campaign [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-03 |
| Requirement Name | Campaign |
| Module | CRM / DocType Campaign |
| Priority | P1 |
| Actor | Sales Manager, Sales Master Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/campaign.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\campaign\campaign.py` — 6 class members, 1 module functions; lifecycle hooks pending port: after_insert, on_change, on_trash; whitelisted: get_utm_campaign |
| Description | The system shall maintain Campaign records in the CRM module. Each record shall be named per rule `naming_series:`. Required fields: `campaign_name` (Campaign Name). Child tables: `campaign_schedules` (Campaign Email Schedule). Business logic hooks executed on the document pipeline: autoname. Data model: 7 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Campaign, WHEN required fields (campaign_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `campaign` in service `crm`; controller `services/crm/controllers/campaign.js` |

### CR-04: Competitor [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-04 |
| Requirement Name | Competitor |
| Module | CRM / DocType Competitor |
| Priority | P1 |
| Actor | Sales Master Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/competitor.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\competitor\competitor.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Competitor records in the CRM module. Each record shall be named per rule `field:competitor_name`. Required fields: `competitor_name` (Competitor Name). Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Competitor, WHEN required fields (competitor_name) are missing, THEN the system blocks save with a validation error |
| System Impact | table `competitor` in service `crm`; controller `services/crm/controllers/competitor.js` |

### CR-05: Contract [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-05 |
| Requirement Name | Contract |
| Module | CRM / DocType Contract |
| Priority | P0 |
| Actor | Sales Manager, Purchase Manager, HR Manager, System Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/contract.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\contract\contract.py` — 22 class members, 5 module functions; lifecycle hooks pending port: on_cancel, before_update_after_submit |
| Description | The system shall maintain Contract records in the CRM module. Each record shall be named per rule `CON-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `party_type` (Party Type), `party_name` (Party Name), `contract_terms` (Contract Terms). References: `party_user` → User; `contract_template` → Contract Template; `amended_from` → Contract; `signed_by_company` → User. Child tables: `fulfilment_terms` (Contract Fulfilment Checklist). Flags: `is_signed`, `requires_fulfilment`. The system shall reject the record with `Party Type + Name required` when the rule fails. The system shall reject the record with `End Date before Start Date` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 32 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Contract, WHEN required fields (party_type, party_name, contract_terms) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Contract violating the rule, WHEN it is saved, THEN the system blocks with "Party Type + Name required"<br>- GIVEN a Contract violating the rule, WHEN it is saved, THEN the system blocks with "End Date before Start Date"<br>- GIVEN a submitted Contract, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `contract` in service `crm`; controller `services/crm/controllers/contract.js` |

### CR-06: Contract Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-06 |
| Requirement Name | Contract Template |
| Module | CRM / DocType Contract Template |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/contract_template.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\contract_template\contract_template.py` — 1 class members, 3 module functions; whitelisted: get_contract_template |
| Description | The system shall maintain Contract Template records in the CRM module. Each record shall be named per rule `field:title`. Child tables: `fulfilment_terms` (Contract Template Fulfilment Terms). Flags: `requires_fulfilment`. The system shall reject the record with `Title is required` when the rule fails. The system shall reject the record with `Contract Terms required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 7 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a Contract Template violating the rule, WHEN it is saved, THEN the system blocks with "Title is required"<br>- GIVEN a Contract Template violating the rule, WHEN it is saved, THEN the system blocks with "Contract Terms required" |
| System Impact | table `contract_template` in service `crm`; controller `services/crm/controllers/contract_template.js` |

### CR-07: CRM Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-07 |
| Requirement Name | CRM Settings |
| Module | CRM / DocType CRM Settings |
| Priority | P2 |
| Actor | System Manager, Sales Manager, Sales Master Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/crm_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\crm_settings\crm_settings.py` — 9 class members, 0 module functions; lifecycle hooks pending port: before_save, on_update |
| Description | The system shall maintain CRM Settings records in the CRM module. Flags: `allow_lead_duplication_based_on_emails`, `auto_creation_of_contact`, `carry_forward_communication_and_comments`, `update_timestamp_on_new_communication`, `enable_opportunity_creation_from_contact_us`, `enable_frappe_crm_data_synchronization`. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a valid CRM Settings, WHEN saved, THEN it is persisted and readable via /api/resource/CRM Settings |
| System Impact | table `crm_settings` in service `crm`; controller `services/crm/controllers/crm_settings.js` |

### CR-08: Email Campaign [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-08 |
| Requirement Name | Email Campaign |
| Module | CRM / DocType Email Campaign |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/email_campaign.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\email_campaign\email_campaign.py` — 10 class members, 5 module functions |
| Description | The system shall maintain Email Campaign records in the CRM module. Each record shall be named per rule `format:MAIL-CAMP-{YYYY}-{#####}`. Required fields: `campaign_name` (Campaign), `start_date` (Start Date), `email_campaign_for` (Email Campaign For ), `recipient` (Recipient). References: `campaign_name` → Campaign; `sender` → User. The system shall reject the record with `Campaign Name is required` when the rule fails. The system shall reject the record with `Email Campaign For (doctype) required` when the rule fails. The system shall reject the record with `Recipient is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Email Campaign, WHEN required fields (campaign_name, start_date, email_campaign_for) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Email Campaign violating the rule, WHEN it is saved, THEN the system blocks with "Campaign Name is required"<br>- GIVEN a Email Campaign violating the rule, WHEN it is saved, THEN the system blocks with "Email Campaign For (doctype) required"<br>- GIVEN a Email Campaign violating the rule, WHEN it is saved, THEN the system blocks with "Recipient is required" |
| System Impact | table `email_campaign` in service `crm`; controller `services/crm/controllers/email_campaign.js` |

### CR-09: Lead [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-09 |
| Requirement Name | Lead |
| Module | CRM / DocType Lead |
| Priority | P1 |
| Actor | Sales User, Sales Manager, System Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/lead.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\lead\lead.py` — 26 class members, 3 module functions; lifecycle hooks pending port: onload, before_insert, after_insert, on_update, on_trash; whitelisted: get_lead_details, add_lead_to_prospect |
| Description | The system shall maintain Lead records in the CRM module. Each record shall be named per rule `naming_series:`. Required fields: `status` (Status). References: `lead_owner` → User; `salutation` → Salutation; `gender` → Gender; `customer` → Customer; `market_segment` → Market Segment; `industry` → Industry Type; `company` → Company; `territory` → Territory; `language` → Language; `qualified_by` → User; `country` → Country; `utm_source` → UTM Source; `utm_medium` → UTM Medium; `utm_campaign` → UTM Campaign. Child tables: `notes` (CRM Note). Flags: `unsubscribed`, `blog_subscriber`, `disabled`. The system shall reject the record with `Email ${doc.email_id} already used in Lead ${dup[0].name}` when the rule fails. Reads/writes other doctypes: `Lead`. Business logic hooks executed on the document pipeline: validate. Data model: 71 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Lead, WHEN required fields (status) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Lead violating the rule, WHEN it is saved, THEN the system blocks with "Email ${doc.email_id} already used in Lead ${dup[0].name}" |
| System Impact | table `lead` in service `crm`; controller `services/crm/controllers/lead.js` |

### CR-10: Market Segment [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-10 |
| Requirement Name | Market Segment |
| Module | CRM / DocType Market Segment |
| Priority | P1 |
| Actor | Sales Manager, Sales Master Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/market_segment.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\market_segment\market_segment.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Market Segment records in the CRM module. Each record shall be named per rule `field:market_segment`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a valid Market Segment, WHEN saved, THEN it is persisted and readable via /api/resource/Market Segment |
| System Impact | table `market_segment` in service `crm`; controller `services/crm/controllers/market_segment.js` |

### CR-11: Opportunity [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-11 |
| Requirement Name | Opportunity |
| Module | CRM / DocType Opportunity |
| Priority | P1 |
| Actor | Sales User, Sales Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/opportunity.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\opportunity\opportunity.py` — 42 class members, 5 module functions; lifecycle hooks pending port: onload, after_insert, on_update, on_trash; whitelisted: get_item_details, set_multiple_status |
| Description | The system shall maintain Opportunity records in the CRM module. Each record shall be named per rule `naming_series:`. Required fields: `naming_series` (Series), `opportunity_from` (Opportunity From), `party_name` (Party), `status` (Status), `company` (Company), `transaction_date` (Opportunity Date). References: `opportunity_from` → DocType; `opportunity_type` → Opportunity Type; `currency` → Currency; `sales_stage` → Sales Stage; `customer_address` → Address; `territory` → Territory; `customer_group` → Customer Group; `contact_person` → Contact; `company` → Company; `amended_from` → Opportunity; `language` → Language; `industry` → Industry Type; `market_segment` → Market Segment; `opportunity_owner` → User; `country` → Country; `utm_source` → UTM Source; `utm_campaign` → UTM Campaign; `utm_medium` → UTM Medium. Child tables: `items` (Opportunity Item); `notes` (CRM Note). The system shall reject the record with `Opportunity requires a party (Lead/Customer)` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 84 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Opportunity, WHEN required fields (naming_series, opportunity_from, party_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Opportunity violating the rule, WHEN it is saved, THEN the system blocks with "Opportunity requires a party (Lead/Customer)" |
| System Impact | table `opportunity` in service `crm`; controller `services/crm/controllers/opportunity.js` |

### CR-12: Opportunity Lost Reason [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-12 |
| Requirement Name | Opportunity Lost Reason |
| Module | CRM / DocType Opportunity Lost Reason |
| Priority | P1 |
| Actor | System Manager, Sales User, Sales Manager, Sales Master Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/opportunity_lost_reason.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\opportunity_lost_reason\opportunity_lost_reason.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Opportunity Lost Reason records in the CRM module. Each record shall be named per rule `field:lost_reason`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a valid Opportunity Lost Reason, WHEN saved, THEN it is persisted and readable via /api/resource/Opportunity Lost Reason |
| System Impact | table `opportunity_lost_reason` in service `crm`; controller `services/crm/controllers/opportunity_lost_reason.js` |

### CR-13: Opportunity Type [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-13 |
| Requirement Name | Opportunity Type |
| Module | CRM / DocType Opportunity Type |
| Priority | P1 |
| Actor | System Manager, Sales Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/opportunity_type.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\opportunity_type\opportunity_type.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Opportunity Type records in the CRM module. Each record shall be named per rule `Prompt`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a valid Opportunity Type, WHEN saved, THEN it is persisted and readable via /api/resource/Opportunity Type |
| System Impact | table `opportunity_type` in service `crm`; controller `services/crm/controllers/opportunity_type.js` |

### CR-14: Prospect [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-14 |
| Requirement Name | Prospect |
| Module | CRM / DocType Prospect |
| Priority | P1 |
| Actor | System Manager, Sales Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/prospect.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\prospect\prospect.py` — 11 class members, 4 module functions; lifecycle hooks pending port: onload, on_update, on_trash, after_insert; whitelisted: make_customer, make_opportunity, get_opportunities |
| Description | The system shall maintain Prospect records in the CRM module. Each record shall be named per rule `field:company_name`. Required fields: `company` (Company). References: `industry` → Industry Type; `market_segment` → Market Segment; `customer_group` → Customer Group; `territory` → Territory; `prospect_owner` → User; `company` → Company. Child tables: `opportunities` (Prospect Opportunity); `leads` (Prospect Lead); `notes` (CRM Note). The system shall reject the record with `Company Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 31 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a new Prospect, WHEN required fields (company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Prospect violating the rule, WHEN it is saved, THEN the system blocks with "Company Name is required" |
| System Impact | table `prospect` in service `crm`; controller `services/crm/controllers/prospect.js` |

### CR-15: Sales Stage [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CR-15 |
| Requirement Name | Sales Stage |
| Module | CRM / DocType Sales Stage |
| Priority | P1 |
| Actor | Sales Manager |
| Source | ERPNext CRM module — doctype spec `crm/doctypes/sales_stage.json` + ported controller |
| Python Source | `erpnext\erpnext\crm\doctype\sales_stage\sales_stage.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Sales Stage records in the CRM module. Each record shall be named per rule `field:stage_name`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §CRM. |
| Acceptance Criteria | - GIVEN a valid Sales Stage, WHEN saved, THEN it is persisted and readable via /api/resource/Sales Stage |
| System Impact | table `sales_stage` in service `crm`; controller `services/crm/controllers/sales_stage.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Appointment Booking Slots** (`appointment_booking_slots`) — child rows
- **Availability Of Slots** (`availability_of_slots`) — child rows
- **Campaign Email Schedule** (`campaign_email_schedule`) — child rows
- **Competitor Detail** (`competitor_detail`) — child rows
- **Contract Fulfilment Checklist** (`contract_fulfilment_checklist`) — child rows
- **Contract Template Fulfilment Terms** (`contract_template_fulfilment_terms`) — child rows
- **CRM Note** (`crm_note`) — child rows
- **Frappe CRM Allowed User** (`frappe_crm_allowed_user`) — child rows
- **Lost Reason Detail** (`lost_reason_detail`) — child rows
- **Opportunity Item** (`opportunity_item`) — child rows
- **Opportunity Lost Reason Detail** (`opportunity_lost_reason_detail`) — child rows
- **Prospect Lead** (`prospect_lead`) — child rows
- **Prospect Opportunity** (`prospect_opportunity`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (7):

- Incoming Leads
- Lead Source
- Opportunities via Campaigns
- Opportunity Trends
- Territory Wise Opportunity Count
- Territory Wise Sales
- Won Opportunities

**Number Card** (4):

- New Lead (Last 1 Month)
- New Opportunity (Last 1 Month)
- Open Opportunity
- Won Opportunity (Last 1 Month)

**Report** (9):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Campaign Efficiency | Script Report | Lead | .py script | Sales User, Sales Manager, System Manager | not ported |
| First Response Time for Opportunity | Script Report | Opportunity | .py script | Sales User, Sales Manager | not ported |
| Lead Conversion Time | Script Report | Opportunity | .py script | Sales Manager, Sales User | not ported |
| Lead Details | Script Report | Lead | .py script | Sales User, Sales Manager, System Manager | not ported |
| Lead Owner Efficiency | Script Report | Lead | .py script | Sales User, Sales Manager, System Manager | not ported |
| Lost Opportunity | Script Report | Opportunity | .py script | Sales User, Sales Manager | not ported |
| Opportunity Summary by Sales Stage  | Script Report | Opportunity | .py script | Sales User, Sales Manager | not ported |
| Prospects Engaged But Not Converted | Script Report | Lead | .py script | Sales User, Sales Manager, System Manager | not ported |
| Sales Pipeline Analytics | Script Report | Opportunity | .py script | Sales User, Sales Manager | not ported |

**Sidebar** (1):

- CRM

**Workspace** (1):

- CRM

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `crm/frappe_crm_api.py` | 11 | create_prospect_against_crm_deal, create_customer |
| `crm/utils.py` | 24 | get_open_activities |
