# W33: Contacts — Functional Requirements

> ERPNext-MERN · 7 DocTypes (5 standalone, 2 child) · 5 requirements

## Overview

Party contact data: addresses with templates and contacts with emails/phones/links.

## Requirements

### CT-01: Address [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CT-01 |
| Requirement Name | Address |
| Module | Contacts / DocType Address |
| Priority | P1 |
| Actor | Sales User, Purchase User, Maintenance User, Accounts User |
| Source | ERPNext Contacts module — doctype spec `core/doctypes/address.json` + ported controller |
| Python Source | `frappe\frappe\contacts\doctype\address\address.py` — 8 class members, 17 module functions; whitelisted: get_default_address, get_address_display |
| Description | The system shall maintain Address records in the Contacts module. Required fields: `address_type` (Address Type), `address_line1` (Address Line 1), `city` (City/Town), `country` (Country). References: `country` → Country. Child tables: `links` (Dynamic Link). Flags: `is_primary_address`, `is_shipping_address`, `disabled`. The system shall reject the record with `Address Line 1 is required` when the rule fails. The system shall reject the record with `Link rows need link_doctype + link_name` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 19 spec fields — see Data Model §Contacts. |
| Acceptance Criteria | - GIVEN a new Address, WHEN required fields (address_type, address_line1, city) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Address violating the rule, WHEN it is saved, THEN the system blocks with "Address Line 1 is required"<br>- GIVEN a Address violating the rule, WHEN it is saved, THEN the system blocks with "Link rows need link_doctype + link_name" |
| System Impact | table `address` in service `core`; controller `services/core/controllers/address.js` |

### CT-02: Address Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CT-02 |
| Requirement Name | Address Template |
| Module | Contacts / DocType Address Template |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Contacts module — doctype spec `core/doctypes/address_template.json` + ported controller |
| Python Source | `frappe\frappe\contacts\doctype\address_template\address_template.py` — 4 class members, 1 module functions; lifecycle hooks pending port: on_update, on_trash; whitelisted: get_default_address_template |
| Description | The system shall maintain Address Template records in the Contacts module. Each record shall be named per rule `field:country`. Required fields: `country` (Country). References: `country` → Country. Flags: `is_default`. The system shall reject the record with `Country is required` when the rule fails. The system shall reject the record with `Template is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Contacts. |
| Acceptance Criteria | - GIVEN a new Address Template, WHEN required fields (country) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Address Template violating the rule, WHEN it is saved, THEN the system blocks with "Country is required"<br>- GIVEN a Address Template violating the rule, WHEN it is saved, THEN the system blocks with "Template is required" |
| System Impact | table `address_template` in service `core`; controller `services/core/controllers/address_template.js` |

### CT-03: Contact [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CT-03 |
| Requirement Name | Contact |
| Module | Contacts / DocType Contact |
| Priority | P1 |
| Actor | System Manager, Sales Master Manager, Purchase Master Manager, Sales Manager |
| Source | ERPNext Contacts module — doctype spec `core/doctypes/contact.json` + ported controller |
| Python Source | `frappe\frappe\contacts\doctype\contact\contact.py` — 16 class members, 16 module functions; whitelisted: download_vcard, download_vcards, invite_user, get_contact_details, address_query |
| Description | The system shall maintain Contact records in the Contacts module. References: `user` → User; `salutation` → Salutation; `gender` → Gender; `address` → Address; `google_contacts` → Google Contacts. Child tables: `links` (Dynamic Link); `email_ids` (Contact Email); `phone_nos` (Contact Phone). Flags: `is_primary_contact`, `unsubscribed`, `pulled_from_google_contacts`, `sync_with_google_contacts`. The system shall reject the record with `Link rows need link_doctype + link_name` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 32 spec fields — see Data Model §Contacts. |
| Acceptance Criteria | - GIVEN a Contact violating the rule, WHEN it is saved, THEN the system blocks with "Link rows need link_doctype + link_name" |
| System Impact | table `contact` in service `core`; controller `services/core/controllers/contact.js` |

### CT-04: Gender [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CT-04 |
| Requirement Name | Gender |
| Module | Contacts / DocType Gender |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Contacts module — doctype spec `core/doctypes/gender.json` + ported controller |
| Python Source | `frappe\frappe\contacts\doctype\gender\gender.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Gender records in the Contacts module. Each record shall be named per rule `field:gender`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Contacts. |
| Acceptance Criteria | - GIVEN a valid Gender, WHEN saved, THEN it is persisted and readable via /api/resource/Gender |
| System Impact | table `gender` in service `core`; controller `services/core/controllers/gender.js` |

### CT-05: Salutation [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | CT-05 |
| Requirement Name | Salutation |
| Module | Contacts / DocType Salutation |
| Priority | P1 |
| Actor | System Manager, Administrator |
| Source | ERPNext Contacts module — doctype spec `core/doctypes/salutation.json` + ported controller |
| Python Source | `frappe\frappe\contacts\doctype\salutation\salutation.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Salutation records in the Contacts module. Each record shall be named per rule `field:salutation`. Business logic hooks executed on the document pipeline: autoname. Data model: 1 spec fields — see Data Model §Contacts. |
| Acceptance Criteria | - GIVEN a valid Salutation, WHEN saved, THEN it is persisted and readable via /api/resource/Salutation |
| System Impact | table `salutation` in service `core`; controller `services/core/controllers/salutation.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Contact Email** (`contact_email`) — child rows
- **Contact Phone** (`contact_phone`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Addresses And Contacts | Script Report | Address | .py script | Sales User, Purchase User, Maintenance User, Accounts User | not ported |

**Sidebar** (1):

- Contacts

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `contacts/address_and_contact.py` | 12 | remove_link |
