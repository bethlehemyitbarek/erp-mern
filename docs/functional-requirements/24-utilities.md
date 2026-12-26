# W24: Utilities — Functional Requirements

> ERPNext-MERN · 4 DocTypes (3 standalone, 1 child) · 3 requirements

## Overview

Utility doctypes.

## Requirements

### UT-01: Rename Tool [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | UT-01 |
| Requirement Name | Rename Tool |
| Module | Utilities / DocType Rename Tool |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Utilities module — doctype spec `integrations/doctypes/rename_tool.json` + ported controller |
| Python Source | `erpnext\erpnext\utilities\doctype\rename_tool\rename_tool.py` — 0 class members, 7 module functions; whitelisted: upload |
| Description | The system shall maintain Rename Tool records in the Utilities module. References: `select_doctype` → DocType. The system shall reject the record with `Select DocType is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Whitelisted methods exposed: renameDocuments (POST /api/method/integrations.<method>). Data model: 3 spec fields — see Data Model §Utilities. |
| Acceptance Criteria | - GIVEN a Rename Tool violating the rule, WHEN it is saved, THEN the system blocks with "Select DocType is required" |
| System Impact | table `rename_tool` in service `integrations`; controller `services/integrations/controllers/rename_tool.js` |

### UT-02: Video [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | UT-02 |
| Requirement Name | Video |
| Module | Utilities / DocType Video |
| Priority | P1 |
| Actor | Desk User, System Manager |
| Source | ERPNext Utilities module — doctype spec `integrations/doctypes/video.json` + ported controller |
| Python Source | `erpnext\erpnext\utilities\doctype\video\video.py` — 7 class members, 9 module functions; whitelisted: get_id_from_url, batch_update_youtube_data |
| Description | The system shall maintain Video records in the Utilities module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `provider` (Provider), `url` (URL), `description` (Description). The system shall reject the record with `Video URL or file required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 16 spec fields — see Data Model §Utilities. |
| Acceptance Criteria | - GIVEN a new Video, WHEN required fields (title, provider, url) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Video violating the rule, WHEN it is saved, THEN the system blocks with "Video URL or file required" |
| System Impact | table `video` in service `integrations`; controller `services/integrations/controllers/video.js` |

### UT-03: Video Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | UT-03 |
| Requirement Name | Video Settings |
| Module | Utilities / DocType Video Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Utilities module — doctype spec `integrations/doctypes/video_settings.json` + ported controller |
| Python Source | `erpnext\erpnext\utilities\doctype\video_settings\video_settings.py` — 4 class members, 0 module functions |
| Description | The system shall maintain Video Settings records in the Utilities module. Flags: `enable_youtube_tracking`. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Utilities. |
| Acceptance Criteria | - GIVEN a valid Video Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Video Settings |
| System Impact | table `video_settings` in service `integrations`; controller `services/integrations/controllers/video_settings.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Portal User** (`portal_user`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| YouTube Interactions | Script Report | Video | .py script | All, System Manager | not ported |

**Web Form** (1):

- Address

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `utilities/activation.py` | 1 | — |
| `utilities/bulk_transaction.py` | 11 | transaction_processing, retry |
| `utilities/email_template.py` | 1 | — |
| `utilities/naming.py` | 1 | — |
| `utilities/party_import_provider.py` | 8 | — |
| `utilities/product.py` | 2 | — |
| `utilities/query.py` | 6 | — |
| `utilities/regional.py` | 1 | — |
| `utilities/transaction_base.py` | 5 | — |
