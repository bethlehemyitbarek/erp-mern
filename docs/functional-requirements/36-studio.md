# W36: Studio — Functional Requirements

> ERPNext-MERN · 7 DocTypes (4 standalone, 3 child) · 4 requirements

## Overview

Studio app builder: apps, files, components and pages.

## Requirements

### SD-01: Studio App [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SD-01 |
| Requirement Name | Studio App |
| Module | Studio / DocType Studio App |
| Priority | P1 |
| Actor | System Manager, Studio User |
| Source | ERPNext Studio module — doctype spec `core/doctypes/studio_app.json` |
| Python Source | `frappe\frappe\studio\doctype\studio_app\studio_app.py` — 46 class members, 8 module functions; lifecycle hooks pending port: autoname, before_insert, validate, on_update, on_trash, before_rename, after_rename |
| Description | The system shall maintain Studio App records in the Studio module. Each record shall be named per rule `field:app_name`. Required fields: `app_title` (App Title). References: `app_home` → Studio Page. Flags: `show_on_desktop`, `is_standard`. Data model: 11 spec fields — see Data Model §Studio. |
| Acceptance Criteria | - GIVEN a new Studio App, WHEN required fields (app_title) are missing, THEN the system blocks save with a validation error |
| System Impact | table `studio_app` in service `core` |

### SD-02: Studio App File [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SD-02 |
| Requirement Name | Studio App File |
| Module | Studio / DocType Studio App File |
| Priority | P1 |
| Actor | System Manager, Studio User |
| Source | ERPNext Studio module — doctype spec `core/doctypes/studio_app_file.json` |
| Python Source | `frappe\frappe\studio\doctype\studio_app_file\studio_app_file.py` — 4 class members, 1 module functions; lifecycle hooks pending port: validate, on_update |
| Description | The system shall maintain Studio App File records in the Studio module. Required fields: `studio_app` (Studio App), `file_path` (File Path). References: `studio_app` → Studio App. Data model: 3 spec fields — see Data Model §Studio. |
| Acceptance Criteria | - GIVEN a new Studio App File, WHEN required fields (studio_app, file_path) are missing, THEN the system blocks save with a validation error |
| System Impact | table `studio_app_file` in service `core` |

### SD-03: Studio Component [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SD-03 |
| Requirement Name | Studio Component |
| Module | Studio / DocType Studio Component |
| Priority | P1 |
| Actor | System Manager, Studio User |
| Source | ERPNext Studio module — doctype spec `core/doctypes/studio_component.json` |
| Python Source | `frappe\frappe\studio\doctype\studio_component\studio_component.py` — 22 class members, 14 module functions; lifecycle hooks pending port: autoname, before_validate, validate, before_rename, after_rename, on_update, on_trash |
| Description | The system shall maintain Studio Component records in the Studio module. References: `studio_app` → Studio App. Child tables: `inputs` (Studio Component Input). Flags: `is_disabled`, `is_standard`. Data model: 9 spec fields — see Data Model §Studio. |
| Acceptance Criteria | - GIVEN a valid Studio Component, WHEN saved, THEN it is persisted and readable via /api/resource/Studio Component |
| System Impact | table `studio_component` in service `core` |

### SD-04: Studio Page [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | SD-04 |
| Requirement Name | Studio Page |
| Module | Studio / DocType Studio Page |
| Priority | P1 |
| Actor | System Manager, Studio User |
| Source | ERPNext Studio module — doctype spec `core/doctypes/studio_page.json` |
| Python Source | `frappe\frappe\studio\doctype\studio_page\studio_page.py` — 43 class members, 7 module functions; lifecycle hooks pending port: autoname, before_insert, after_insert, before_validate, validate, on_update, on_trash |
| Description | The system shall maintain Studio Page records in the Studio module. Each record shall be named per rule `field:page_name`. References: `studio_app` → Studio App. Child tables: `resources` (Studio Page Resource); `variables` (Studio Page Variable). Flags: `published`, `allow_guest`, `is_standard`. Data model: 19 spec fields — see Data Model §Studio. |
| Acceptance Criteria | - GIVEN a valid Studio Page, WHEN saved, THEN it is persisted and readable via /api/resource/Studio Page |
| System Impact | table `studio_page` in service `core` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Studio Component Input** (`studio_component_input`) — child rows
- **Studio Page Resource** (`studio_page_resource`) — child rows
- **Studio Page Variable** (`studio_page_variable`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Sidebar** (1):

- Studio

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `studio/api.py` | 25 | get_app_boot, get_doctype_fields, get_whitelisted_methods, get_sort_fields, can_use_flow, check_app_permission, get_custom_vue_components, get_studio_page_scripts, get_studio_component, get_studio_component_scripts, list_studio_files, read_studio_file |
| `studio/build.py` | 12 | — |
| `studio/components.py` | 2 | — |
| `studio/export.py` | 10 | — |
| `studio/files.py` | 38 | — |
| `studio/realtime.py` | 1 | — |
| `studio/sync_json.py` | 11 | — |
| `studio/sync.py` | 10 | — |
| `studio/utils.py` | 16 | — |
| `studio/watch.py` | 3 | — |
