# W35: Flow — Functional Requirements

> ERPNext-MERN · 20 DocTypes (14 standalone, 6 child) · 14 requirements

## Overview

AI flow builder: providers, models, agents, skills, tools, sessions, runs, triggers and knowledge bases.

## Requirements

### FL-01: Flow Agent [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-01 |
| Requirement Name | Flow Agent |
| Module | Flow / DocType Flow Agent |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_agent.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_agent\flow_agent.py` — 31 class members, 2 module functions; lifecycle hooks pending port: on_update, on_change, on_trash, before_insert, before_rename, after_rename, validate |
| Description | The system shall maintain Flow Agent records in the Flow module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `instructions` (Instructions). References: `model` → Flow Model. Flags: `enabled`, `is_system_generated`, `public`. Data model: 24 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Agent, WHEN required fields (title, instructions) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_agent` in service `core` |

### FL-02: Flow Agent Memory [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-02 |
| Requirement Name | Flow Agent Memory |
| Module | Flow / DocType Flow Agent Memory |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_agent_memory.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_agent_memory\flow_agent_memory.py` — 3 class members, 0 module functions; lifecycle hooks pending port: validate, on_update, on_trash |
| Description | The system shall maintain Flow Agent Memory records in the Flow module. Required fields: `agent` (Agent), `scope` (Scope), `content` (Content). References: `agent` → Flow Agent; `user` → User; `source_run` → Flow Run. Data model: 9 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Agent Memory, WHEN required fields (agent, scope, content) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_agent_memory` in service `core` |

### FL-03: Flow Knowledge Base [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-03 |
| Requirement Name | Flow Knowledge Base |
| Module | Flow / DocType Flow Knowledge Base |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_knowledge_base.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_knowledge_base\flow_knowledge_base.py` — 4 class members, 0 module functions; lifecycle hooks pending port: validate, on_trash, before_rename, after_rename |
| Description | The system shall maintain Flow Knowledge Base records in the Flow module. Each record shall be named per rule `field:title`. Required fields: `title` (Title). Flags: `enabled`, `is_system_generated`. Data model: 5 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Knowledge Base, WHEN required fields (title) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_knowledge_base` in service `core` |

### FL-04: Flow Knowledge Chunk [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-04 |
| Requirement Name | Flow Knowledge Chunk |
| Module | Flow / DocType Flow Knowledge Chunk |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_knowledge_chunk.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_knowledge_chunk\flow_knowledge_chunk.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Flow Knowledge Chunk records in the Flow module. Each record shall be named per rule `autoincrement`. Required fields: `knowledge_base` (Knowledge Base), `source` (Source), `content` (Content). References: `knowledge_base` → Flow Knowledge Base; `source` → Flow Knowledge Source; `reference_doctype` → DocType. Data model: 9 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Knowledge Chunk, WHEN required fields (knowledge_base, source, content) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_knowledge_chunk` in service `core` |

### FL-05: Flow Knowledge Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-05 |
| Requirement Name | Flow Knowledge Settings |
| Module | Flow / DocType Flow Knowledge Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_knowledge_settings.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_knowledge_settings\flow_knowledge_settings.py` — 5 class members, 3 module functions; lifecycle hooks pending port: validate, on_update |
| Description | The system shall maintain Flow Knowledge Settings records in the Flow module. References: `embedding_model` → Flow Model. Data model: 8 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a valid Flow Knowledge Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Flow Knowledge Settings |
| System Impact | table `flow_knowledge_settings` in service `core` |

### FL-06: Flow Knowledge Source [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-06 |
| Requirement Name | Flow Knowledge Source |
| Module | Flow / DocType Flow Knowledge Source |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_knowledge_source.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_knowledge_source\flow_knowledge_source.py` — 7 class members, 0 module functions; lifecycle hooks pending port: validate, after_insert, on_update, on_trash |
| Description | The system shall maintain Flow Knowledge Source records in the Flow module. Required fields: `title` (Title), `knowledge_base` (Knowledge Base), `source_type` (Source Type). References: `knowledge_base` → Flow Knowledge Base; `reference_doctype` → DocType. Flags: `is_system_generated`, `auto_sync`. Data model: 24 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Knowledge Source, WHEN required fields (title, knowledge_base, source_type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_knowledge_source` in service `core` |

### FL-07: Flow Model [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-07 |
| Requirement Name | Flow Model |
| Module | Flow / DocType Flow Model |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_model.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_model\flow_model.py` — 13 class members, 4 module functions; lifecycle hooks pending port: validate, on_change, on_trash, before_rename; whitelisted: get_provider_models |
| Description | The system shall maintain Flow Model records in the Flow module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `model_id` (Model ID). References: `provider` → Flow Provider. Flags: `enabled`, `embedding`. Data model: 12 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Model, WHEN required fields (title, model_id) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_model` in service `core` |

### FL-08: Flow Provider [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-08 |
| Requirement Name | Flow Provider |
| Module | Flow / DocType Flow Provider |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_provider.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_provider\flow_provider.py` — 9 class members, 0 module functions; lifecycle hooks pending port: autoname, validate, on_change, on_trash |
| Description | The system shall maintain Flow Provider records in the Flow module. Each record shall be named per rule `field:provider`. Required fields: `provider` (Provider). Flags: `enabled`. Data model: 6 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Provider, WHEN required fields (provider) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_provider` in service `core` |

### FL-09: Flow Run [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-09 |
| Requirement Name | Flow Run |
| Module | Flow / DocType Flow Run |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_run.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_run\flow_run.py` — 5 class members, 1 module functions; lifecycle hooks pending port: validate, on_trash |
| Description | The system shall maintain Flow Run records in the Flow module. Required fields: `session` (Session), `source` (Source), `status` (Status). References: `session` → Flow Session; `trigger` → Flow Trigger; `reference_doctype` → DocType. Data model: 24 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Run, WHEN required fields (session, source, status) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_run` in service `core` |

### FL-10: Flow Session [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-10 |
| Requirement Name | Flow Session |
| Module | Flow / DocType Flow Session |
| Priority | P1 |
| Actor | System Manager, Flow User |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_session.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_session\flow_session.py` — 29 class members, 13 module functions; lifecycle hooks pending port: before_insert, validate, on_update, on_trash |
| Description | The system shall maintain Flow Session records in the Flow module. Required fields: `agent` (Agent). References: `agent` → Flow Agent; `model` → Flow Model. Child tables: `messages` (Flow Session Message); `attachments` (Flow Session Attachment). Flags: `personal_trigger`. Data model: 13 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Session, WHEN required fields (agent) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_session` in service `core` |

### FL-11: Flow Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-11 |
| Requirement Name | Flow Settings |
| Module | Flow / DocType Flow Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_settings.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_settings\flow_settings.py` — 3 class members, 3 module functions; lifecycle hooks pending port: validate, on_change |
| Description | The system shall maintain Flow Settings records in the Flow module. References: `default_model` → Flow Model; `small_model` → Flow Model. Data model: 7 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a valid Flow Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Flow Settings |
| System Impact | table `flow_settings` in service `core` |

### FL-12: Flow Skill [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-12 |
| Requirement Name | Flow Skill |
| Module | Flow / DocType Flow Skill |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_skill.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_skill\flow_skill.py` — 7 class members, 7 module functions; lifecycle hooks pending port: before_insert, validate, on_trash, before_rename |
| Description | The system shall maintain Flow Skill records in the Flow module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `description` (Description), `instructions` (Instructions). Flags: `enabled`, `is_global`, `user_invocable`, `is_system_generated`. Data model: 10 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Skill, WHEN required fields (title, description, instructions) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_skill` in service `core` |

### FL-13: Flow Tool [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-13 |
| Requirement Name | Flow Tool |
| Module | Flow / DocType Flow Tool |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_tool.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_tool\flow_tool.py` — 11 class members, 2 module functions; lifecycle hooks pending port: validate, on_update, on_trash, before_rename; whitelisted: unavailable_tools |
| Description | The system shall maintain Flow Tool records in the Flow module. Each record shall be named per rule `field:slug`. Required fields: `title` (Title), `slug` (Function Name), `type` (Type), `description` (Description (LLM-facing)). Flags: `enabled`, `requires_confirmation`, `background`, `is_system_generated`. Data model: 14 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Tool, WHEN required fields (title, slug, type) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_tool` in service `core` |

### FL-14: Flow Trigger [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | FL-14 |
| Requirement Name | Flow Trigger |
| Module | Flow / DocType Flow Trigger |
| Priority | P1 |
| Actor | System Manager, Flow User |
| Source | ERPNext Flow module — doctype spec `core/doctypes/flow_trigger.json` |
| Python Source | `frappe\frappe\flow\doctype\flow_trigger\flow_trigger.py` — 10 class members, 0 module functions; lifecycle hooks pending port: before_insert, before_rename, validate, on_change, on_trash |
| Description | The system shall maintain Flow Trigger records in the Flow module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `agent` (Agent), `event` (Event), `prompt_template` (Prompt Template). References: `agent` → Flow Agent; `run_as` → User; `target_doctype` → DocType. Flags: `enabled`, `is_system_generated`. Data model: 18 spec fields — see Data Model §Flow. |
| Acceptance Criteria | - GIVEN a new Flow Trigger, WHEN required fields (title, agent, event) are missing, THEN the system blocks save with a validation error |
| System Impact | table `flow_trigger` in service `core` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Flow Agent Knowledge Base** (`flow_agent_knowledge_base`) — child rows
- **Flow Agent Skill** (`flow_agent_skill`) — child rows
- **Flow Agent Sub Agent** (`flow_agent_sub_agent`) — child rows
- **Flow Agent Tool** (`flow_agent_tool`) — child rows
- **Flow Session Attachment** (`flow_session_attachment`) — child rows
- **Flow Session Message** (`flow_session_message`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Sidebar** (1):

- Flow

**Workspace** (1):

- Flow

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `flow/apiapi.py` | 41 | boot, is_enabled, create_session, session, list_sessions, skills, run, resume, screen_result, save_secret, abort, cancel_pending, rewind, compact, entries, system_prompt, set_model, set_title, set_approval_mode, set_prefs, delete_session, list_shares, share_session, unshare_session, set_general_access, find_users, sync_session, submit_feedback, attach_file, cleanup_attachments |
| `flow/apiguest.py` | 10 | — |
| `flow/apisetup.py` | 23 | setup_options, connect, use_site_key, services, add_model, remove_provider |
| `flow/boot.py` | 1 | — |
| `flow/launcher.py` | 2 | — |
| `flow/permissions.py` | 10 | — |
| `flow/utilsconditions.py` | 2 | — |
| `flow/utilssafe_exec.py` | 21 | — |
| `flow/utilssystem_generated.py` | 10 | — |
