# SECTION 35: FLOW — Data Model

> ERPNext-MERN · 20 tables (14 standalone + 6 child)

35.1 flow_agent

Description: Flow Agent — Flow module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_agent\flow_agent.py` (+ test file)
- class members (31): on_update [pending], on_change [pending], on_trash [pending], before_insert [pending], before_rename [pending], after_rename [pending], validate [pending], _validate_max_iterations [method (not ported)], _validate_token_budget [method (not ported)], _validate_session_retention_days [method (not ported)], _validate_skills [method (not ported)], _validate_sub_agents [method (not ported)], _ensure_knowledge_search_tool [method (not ported)], _ensure_skill_tool [method (not ported)], _ensure_subagent_tool [method (not ported)], client_tool_config [method (not ported)], client_tools [method (not ported)], server_tools [method (not ported)], subagent_configs [method (not ported)], session_tool_config [method (not ported)], render_instructions [method (not ported)], additional_instructions_text [method (not ported)], extension_tools [method (not ported)], has_tool [method (not ported)], _enabled_tool_docs [method (not ported)], skill_index [method (not ported)], visible_skills [method (not ported)], invocable_skills [method (not ported)], _skills [method (not ported)], new_session [method (not ported)], run [method (not ported)]
- module functions (2): _escape, _one_line

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Flow User |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| description | TEXT | What this agent is for, shown to an agent that has it as a sub-agent. {ignore_xss_filter=1; read_only_depends_on=eval:doc.is_system_generated} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_standard_filter=1} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | Defined in code and owned by it: the Desk can enable or disable the agent and switch its model, nothing else. {no_copy=1; read_only=1} |
| app | VARCHAR(140) | The app this agent belongs to. It shows in that app's settings; with no app, it shows in every app's. {read_only_depends_on=eval:doc.is_system_generated} |
| model | VARCHAR(140) | FK → flow_model; Leave empty to use the default model in Flow Settings. {in_standard_filter=1; link_filters=[["Flow Model", "enabled", "=", 1], ["Flow Model", "embedding", "=", 0]]} |
| max_iterations | INT | Maximum number of think → tool → think loops before the run gives up.; default 100 {non_negative=1; read_only_depends_on=eval:doc.is_system_generated} |
| token_budget | INT | Tokens a single run may spend, shared with its sub-agents. Cached reads are not counted. 0 means no limit. {non_negative=1} |
| session_retention_days | INT | Delete each chat with this agent once it has been idle this many days, a person's own chats included. 0 keeps them as Log Settings does. Deleting the agent drops this, so disable it instead. {non_negative=1; read_only_depends_on=eval:doc.is_system_generated} |
| instructions | TEXT NOT NULL | System message shown to the LLM. Describe the agent's role, scope, and rules. Jinja tags {{ user }}, {{ full_name }} and {{ today }} are filled in when a session starts. {ignore_xss_filter=1; read_only_depends_on=eval:doc.is_system_generated} |
| additional_instructions | TEXT | Added as written after the agent's instructions in every new chat. Editable on agents that come with an app. {ignore_xss_filter=1} |
| tools | Table MultiSelect | Child rows → `flow_agent_tool` {read_only_depends_on=eval:doc.is_system_generated} |
| sub_agents | Table MultiSelect | Child rows → `flow_agent_sub_agent` {read_only_depends_on=eval:doc.is_system_generated} |
| skills | Table MultiSelect | Child rows → `flow_agent_skill` {read_only_depends_on=eval:doc.is_system_generated && doc.name != 'Flow'} |
| knowledge_bases | Table MultiSelect | Child rows → `flow_agent_knowledge_base` {read_only_depends_on=eval:doc.is_system_generated && doc.name != 'Flow'} |
| roles | Table MultiSelect | Child rows → `has_role` |
| public | TINYINT(1) NOT NULL DEFAULT 0 | Let people who are not signed in chat with this agent through Flow's guest API. Its tools run as Guest and without asking for approval, as in a trigger's chat, so give it only tools that are safe for anyone to use. Global skills and memory are left out.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_instructions | Section Break | Instructions |
| section_break_tools | Section Break | Tools |
| section_break_sub_agents | Section Break | Sub-agents |
| section_break_skills | Section Break | Skills |
| section_break_knowledge | Section Break | Knowledge |
| section_break_access | Section Break | Access |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_agent_name (name)
- UNIQUE INDEX uq_flow_agent_title (title)
- INDEX ix_flow_agent_model (name, model)

---

35.2 flow_agent_memory

Description: Flow Agent Memory — Flow module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_agent_memory\flow_agent_memory.py` (+ test file)
- class members (3): validate [pending], on_update [pending], on_trash [pending]

Doc meta: `actions`=[] · `autoname`=hash · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| agent | VARCHAR(140) NOT NULL | FK → flow_agent {in_standard_filter=1} |
| scope | VARCHAR(140) NOT NULL | one of: Agent, User; <code>Agent</code> memories are shared with everyone who uses the agent. <code>User</code> memories are visible only to their user.; default Agent {in_standard_filter=1; set_only_once=1} |
| user | VARCHAR(140) | FK → user {depends_on=eval:doc.scope === 'User'; mandatory_depends_on=eval:doc.scope === 'User'; set_only_once=1} |
| status | VARCHAR(140) | one of: Active, Archived; default Active {in_standard_filter=1} |
| source | VARCHAR(140) | one of: Agent, Feedback, Manual; default Manual {read_only=1} |
| source_run | VARCHAR(140) | FK → flow_run {read_only=1} |
| content | TEXT NOT NULL | One short, self-contained fact. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_content | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_agent_memory_name (name)
- INDEX ix_flow_agent_memory_agent (name, agent)
- INDEX ix_flow_agent_memory_user (name, user)
- INDEX ix_flow_agent_memory_source_run (name, source_run)

---

35.3 flow_knowledge_base

Description: Flow Knowledge Base — Flow module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_knowledge_base\flow_knowledge_base.py`
- class members (4): validate [pending], on_trash [pending], before_rename [pending], after_rename [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"Flow Knowledge Source","link_fieldname":"knowledge_base"}] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_standard_filter=1} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| description | TEXT | Shown to the agent: what this knowledge base contains and when to search it. Helps the agent decide whether to use it. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_description | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_knowledge_base_name (name)
- UNIQUE INDEX uq_flow_knowledge_base_title (title)

---

35.4 flow_knowledge_chunk

Description: Flow Knowledge Chunk — Flow module document. Served by the `core` microservice. Naming: autoincrement.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_knowledge_chunk\flow_knowledge_chunk.py`

Doc meta: `actions`=[] · `autoname`=autoincrement · `in_create`=1 · `links`=[] · `naming_rule`=Autoincrement · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | read | report |
|---|---|---|
| System Manager | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| knowledge_base | VARCHAR(140) NOT NULL | FK → flow_knowledge_base {in_standard_filter=1; read_only=1; search_index=1} |
| source | VARCHAR(140) NOT NULL | FK → flow_knowledge_source {in_standard_filter=1; read_only=1; search_index=1} |
| chunk_index | INT | Position of this chunk within its source, starting at 0. {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| reference_name | VARCHAR(140) | FK via reference_doctype {read_only=1; search_index=1} |
| content | TEXT NOT NULL | Content {read_only=1} |
| content_hash | VARCHAR(140) | Hash of the source document's indexed text; lets re-sync skip unchanged rows. {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_content | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_knowledge_chunk_name (name)
- INDEX ix_flow_knowledge_chunk_knowledge_base (name, knowledge_base)
- INDEX ix_flow_knowledge_chunk_knowledge_base_search (knowledge_base)
- INDEX ix_flow_knowledge_chunk_source (name, source)
- INDEX ix_flow_knowledge_chunk_source_search (source)
- INDEX ix_flow_knowledge_chunk_reference_doctype (name, reference_doctype)
- INDEX ix_flow_knowledge_chunk_reference_name_search (reference_name)

---

35.5 flow_knowledge_settings

Description: Flow Knowledge Settings — Flow module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_knowledge_settings\flow_knowledge_settings.py`
- class members (5): validate [pending], _validate_chunking [method (not ported)], on_update [pending], _guard_model_change [method (not ported)], _sync_embedding_dimension [method (not ported)]
- module functions (3): fill_embedding_model, embeddings_configured, require_embedding_model

Doc meta: `actions`=[] · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | print | read | share | write |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| embedding_model | VARCHAR(140) | FK → flow_model; Flow Model used to embed chunks and queries. Lists the models with Embedding model checked; the first one added is set here, e.g. <code>openai/text-embedding-3-small</code>. {link_filters=[["Flow Model", "enabled", "=", 1], ["Flow Model", "embedding", "=", 1]]} |
| embedding_dimension | INT | Vector width of the embedding model. Detected automatically when the embedding model is saved. {read_only=1} |
| search_type | VARCHAR(140) | one of: Hybrid, Vector; Hybrid fuses vector similarity with keyword matching. Vector uses similarity alone.; default Hybrid |
| chunk_size | INT | Maximum characters per chunk.; default 1000 {non_negative=1} |
| chunk_overlap | INT | Characters shared between consecutive chunks to preserve context across boundaries.; default 200 {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_search | Column Break |  |
| section_break_chunking | Section Break | Chunking |
| column_break_chunking | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_knowledge_settings_name (name)
- INDEX ix_flow_knowledge_settings_embedding_model (name, embedding_model)

---

35.6 flow_knowledge_source

Description: Flow Knowledge Source — Flow module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_knowledge_source\flow_knowledge_source.py`
- class members (7): validate [pending], _validate_chunking [method (not ported)], after_insert [pending], on_update [pending], on_trash [pending], resync [method (not ported)], reconcile [method (not ported)]

Doc meta: `actions`=[] · `autoname`=hash · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| knowledge_base | VARCHAR(140) NOT NULL | FK → flow_knowledge_base {in_standard_filter=1; search_index=1} |
| source_type | VARCHAR(140) NOT NULL | one of: Text, File, URL, DocType; default Text {in_standard_filter=1} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| content | TEXT | Content {depends_on=eval:doc.source_type == "Text"; mandatory_depends_on=eval:doc.source_type == "Text"} |
| file | VARCHAR(500) | File {depends_on=eval:doc.source_type == "File"; mandatory_depends_on=eval:doc.source_type == "File"} |
| url | VARCHAR(140) | URL {depends_on=eval:doc.source_type == "URL"; mandatory_depends_on=eval:doc.source_type == "URL"} |
| reference_doctype | VARCHAR(140) | FK → doctype {depends_on=eval:doc.source_type == "DocType"; mandatory_depends_on=eval:doc.source_type == "DocType"} |
| filters | JSON | Optional JSON filters selecting which documents to index, e.g. <code>{"status": "Resolved"}</code> {depends_on=eval:doc.source_type == "DocType"} |
| content_fields | TEXT | Comma-separated fieldnames whose values are indexed, e.g. <code>subject, description, resolution</code> {depends_on=eval:doc.source_type == "DocType"; mandatory_depends_on=eval:doc.source_type == "DocType"} |
| auto_sync | TINYINT(1) NOT NULL DEFAULT 0 | Keep this source in sync with a daily incremental sweep.; default 0 {depends_on=eval:doc.source_type == "DocType"} |
| chunk_size | INT | Characters per chunk for this source. Leave empty to use the default from Flow Knowledge Settings.; default 0 {non_negative=1; placeholder=Default} |
| chunk_overlap | INT | Characters shared between consecutive chunks. Leave empty to use the default.; default 0 {non_negative=1; placeholder=Default} |
| status | VARCHAR(140) | one of: Pending, Processing, Completed, Failed; default Pending {in_standard_filter=1; read_only=1} |
| chunk_count | INT | Chunk Count {read_only=1} |
| last_synced_at | DATETIME(6) | Watermark for incremental DocType sync: rows modified after this are re-checked. {read_only=1} |
| error_log | TEXT | Error Log {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_input | Section Break | Source |
| section_break_chunking | Section Break | Chunking |
| column_break_chunking | Column Break |  |
| section_break_status | Section Break | Indexing |
| column_break_status | Column Break |  |
| section_break_error | Section Break | Error |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_knowledge_source_name (name)
- INDEX ix_flow_knowledge_source_knowledge_base (name, knowledge_base)
- INDEX ix_flow_knowledge_source_knowledge_base_search (knowledge_base)
- INDEX ix_flow_knowledge_source_reference_doctype (name, reference_doctype)

---

35.7 flow_model

Description: Flow Model — Flow module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_model\flow_model.py` (+ test file)
- class members (13): validate [pending], on_change [pending], on_trash [pending], before_rename [pending], _normalize [method (not ported)], _apply_provider [method (not ported)], _validate_model_id [method (not ported)], _validate_base_url [method (not ported)], _validate_extra_params [method (not ported)], model_params [method (not ported)], _resolve_context_window [method (not ported)], _validate_provider_known [method (not ported)], test_connection [method (not ported)]
- whitelisted server methods (1): get_provider_models
- module functions (3): _detect_context_window, _grove_models, _live_models

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Flow User |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| embedding | TINYINT(1) NOT NULL DEFAULT 0 | Turns text into vectors for Knowledge's search. Not offered in chats.; default 0 |
| provider | VARCHAR(140) | FK → flow_provider |
| model_id | VARCHAR(140) NOT NULL | The model, as <code>provider/model</code>. With a Provider linked, pick or type just the model (e.g. <code>claude-sonnet-4-6</code>); otherwise use <code>provider/model</code> form, e.g. <code>anthropic/claude-sonnet-4-6</code>, <code>openai/gpt-4.1</code>, <code>ollama/llama3.1</code> |
| context_window | INT | Max input tokens. Auto-detected from the model on save; managed by Flow, not user-editable. 0 = unknown. {non_negative=1; read_only=1} |
| api_key | VARCHAR(255) | API key to authenticate with this model's endpoint. Needed when no Provider is linked. {depends_on=eval:!doc.provider} |
| base_url | VARCHAR(140) | Endpoint for this model, e.g. a self-hosted Ollama (<code>http://localhost:11434</code>) or a proxy. Needed when no Provider is linked. {depends_on=eval:!doc.provider} |
| extra_params | JSON | Extra fields sent in the body of every call to this model, e.g. <code>{"provider": {"zdr": true}}</code> for OpenRouter's zero data retention. <code>headers</code> are sent as HTTP headers and <code>timeout</code> is the wait in seconds. On Azure, <code>deployment</code> names a deployment called otherwise than its model. Flow Users can read them, so keep keys out. |
| roles | Table MultiSelect | Child rows → `has_role` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_config | Section Break |  |
| section_break_access | Section Break | Access |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_model_name (name)
- UNIQUE INDEX uq_flow_model_title (title)
- INDEX ix_flow_model_provider (name, provider)

---

35.8 flow_provider

Description: Flow Provider — Flow module document. Served by the `core` microservice. Naming: field:provider.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_provider\flow_provider.py` (+ test file)
- class members (9): autoname [pending], validate [pending], on_change [pending], on_trash [pending], _normalize [method (not ported)], _validate_provider_known [method (not ported)], _validate_custom [method (not ported)], _validate_azure [method (not ported)], _validate_base_url [method (not ported)]

Doc meta: `actions`=[] · `autoname`=field:provider · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| provider | VARCHAR(140) NOT NULL | Any Flow Model whose Model ID starts with this provider uses these credentials unless it sets its own. For a server of your own, such as vLLM, LM Studio or a gateway, type a name for it and pick its API.; unique |
| api | VARCHAR(140) | one of: , chat_completions, anthropic_messages, responses, gemini; For a provider of your own: the API its server speaks. Leave it empty for the providers listed. |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| api_key | VARCHAR(255) | API key for this provider. Leave empty for local servers (Ollama, LM Studio) that don't require authentication. |
| base_url | VARCHAR(140) | Optional. Override the provider's default endpoint, e.g. a proxy or self-hosted gateway. Azure needs your resource's endpoint, e.g. https://my-resource.openai.azure.com. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_config | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_provider_name (name)
- UNIQUE INDEX uq_flow_provider_provider (provider)

---

35.9 flow_run

Description: Flow Run — Flow module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_run\flow_run.py` (+ test file)
- class members (5): validate [pending], on_trash [pending], _validate_json_fields [method (not ported)], _validate_status_invariants [method (not ported)], mark_failed [method (not ported)]
- module functions (1): _json_has_items

Doc meta: `actions`=[] · `autoname`=hash · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | delete | print | read | report | share | if_owner |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |  |
| Flow User |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| session | VARCHAR(140) NOT NULL | FK → flow_session; Conversation this run belongs to. {in_standard_filter=1} |
| source | VARCHAR(140) NOT NULL | one of: Manual, Trigger; How this run was started.; default Manual {in_standard_filter=1} |
| trigger | VARCHAR(140) | FK → flow_trigger; Flow Trigger that started this run, when source is Trigger. {depends_on=eval:doc.source === 'Trigger'; in_standard_filter=1} |
| reference_doctype | VARCHAR(140) | FK → doctype; DocType of the document that fired the trigger. {depends_on=eval:doc.source === 'Trigger'} |
| reference_name | VARCHAR(140) | FK via reference_doctype; Document that fired the trigger. {depends_on=eval:doc.source === 'Trigger'; in_standard_filter=1} |
| status | VARCHAR(140) NOT NULL | one of: Running, Paused, Completed, Denied, Failed; default Running {in_standard_filter=1} |
| iterations | INT | default 0 {non_negative=1} |
| daemon_run_id | VARCHAR(140) | The flow server's id of this run's latest segment (a resume starts a new one). {read_only=1} |
| on_complete | VARCHAR(140) | Dotted path of a function Flow calls with this run once it ends; cleared once called. {read_only=1} |
| input | TEXT | Original user input that started the run. {ignore_xss_filter=1; read_only=1} |
| output | TEXT | Final assistant message when the run completes. {ignore_xss_filter=1; read_only=1} |
| tool_calls | JSON | List of tool calls the agent executed. {read_only=1} |
| questions | JSON | Questions waiting on a user answer. Present only when status is Paused. {read_only=1} |
| approval_seq | INT | Log position of the approval batch the questions belong to.; default 0 {read_only=1} |
| usage | JSON | Token Usage {read_only=1} |
| error | TEXT | Error {ignore_xss_filter=1; read_only=1} |
| feedback_rating | VARCHAR(140) | one of: , Up, Down; Thumbs rating the user gave this response. {in_standard_filter=1; read_only=1} |
| feedback_comment | TEXT | Feedback Comment {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_io | Section Break | Input → Output |
| section_break_detail | Section Break | Detail |
| detail_html | HTML | Detail |
| section_break_error | Section Break | Error |
| section_break_feedback | Section Break | Feedback |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_run_name (name)
- INDEX ix_flow_run_session (name, session)
- INDEX ix_flow_run_trigger (name, trigger)
- INDEX ix_flow_run_reference_doctype (name, reference_doctype)

---

35.10 flow_session

Description: Flow Session — Flow module document. Served by the `core` microservice. Naming: hash.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_session\flow_session.py` (+ test file)
- class members (29): before_insert [pending], validate [pending], on_update [pending], on_trash [pending], current_model [method (not ported)], validate_share [method (not ported)], _validate_model_enabled [method (not ported)], _validate_agent_unchanged [method (not ported)], clear_old_logs [method (not ported)], transcript [method (not ported)], server_config [method (not ported)], chat [method (not ported)], resume [method (not ported)], abort [method (not ported)], cancel_pending [method (not ported)], rewind [method (not ported)], compact [method (not ported)], _assert_can_run [method (not ported)], set_model [method (not ported)], _send_model [method (not ported)], set_title [method (not ported)], set_approval_mode [method (not ported)], entries [method (not ported)], system_prompt [method (not ported)], sync [method (not ported)], _lock [method (not ported)], _active_run [method (not ported)], _paused_run [method (not ported)], idle_for [method (not ported)]
- module functions (13): today_block, on_share_removed, recheck_live_access, _publish_access_notice, _delete_server_session, _delete_server_sessions, _delete_session_rows, _idle_sessions, _delete_runs, _claim_attachment_file, _delete_attachment_files, _purge_attachment_chunks, _row_to_message

Doc meta: `actions`=[] · `autoname`=hash · `links`=[{"group":"Runs","link_doctype":"Flow Run","link_fieldname":"session"}] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `title_field`=title

Permissions (4 rows):

| Role | delete | print | read | report | share | create | if_owner | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |  |  |  |
| System Manager |  |  |  |  |  | 1 | 1 | 1 |
| Flow User | 1 |  | 1 |  | 1 | 1 | 1 | 1 |
| Flow User |  |  | 1 |  |  |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Short label for this conversation. The flow server titles it from the first message if left blank. {length=200} |
| agent | VARCHAR(140) NOT NULL | FK → flow_agent; Saved Flow Agent driving this conversation. {in_standard_filter=1} |
| model | VARCHAR(140) | FK → flow_model; Override the agent's default model for this conversation. Empty falls back to the agent's model. {in_standard_filter=1; link_filters=[["Flow Model", "enabled", "=", 1], ["Flow Model", "embedding", "=", 0]]} |
| source | VARCHAR(140) | one of: Manual, Trigger; How this conversation was started. Trigger sessions are hidden from the chat panel's recent list.; default Manual {in_standard_filter=1; read_only=1} |
| personal_trigger | TINYINT(1) NOT NULL DEFAULT 0 | Started by a Flow User's own trigger, so System Managers do not see it.; default 0 {read_only=1; set_only_once=1} |
| approval_mode | VARCHAR(140) | one of: Ask, Auto, Auto-approve; Ask stops at every confirmation-gated tool call. Auto lets the helper model approve the calls the user asked for and asks about the rest. Auto-approve runs everything; always so for Trigger sessions, and guest chats start in it.; default Auto {read_only=1} |
| general_access | VARCHAR(140) | one of: Restricted, Everyone; Who else may view this conversation: only the people it is shared with, or every Flow user. Set from its Share dialog.; default Restricted {read_only=1} |
| last_synced_seq | INT | How far the flow server's log has been mirrored into this session.; default 0 {read_only=1} |
| guest_token | VARCHAR(140) | Hash of the key that opens a guest chat with a public agent. {no_copy=1; read_only=1} |
| messages | Table | Child rows → `flow_session_message` {read_only=1} |
| attachments | Table | Child rows → `flow_session_attachment` {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_transcript | Section Break | Transcript |
| transcript_html | HTML | Transcript |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_session_name (name)
- INDEX ix_flow_session_agent (name, agent)
- INDEX ix_flow_session_model (name, model)

---

35.11 flow_settings

Description: Flow Settings — Flow module document. Served by the `core` microservice. Single (one-row settings) document.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_settings\flow_settings.py`
- class members (3): validate [pending], on_change [pending], _validate_default_model [method (not ported)]
- module functions (3): fill_default_model, unset_chat_model, replace_unusable_default_model

Doc meta: `actions`=[] · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | print | read | share | write |
|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| default_model | VARCHAR(140) | FK → flow_model; Runs every agent without a model of its own. The first chat model added is set here. {link_filters=[["Flow Model", "enabled", "=", 1], ["Flow Model", "embedding", "=", 0]]} |
| small_model | VARCHAR(140) | FK → flow_model; Does quick side jobs, like chat titles. A cheaper model saves credits. {link_filters=[["Flow Model", "enabled", "=", 1], ["Flow Model", "embedding", "=", 0]]} |
| search_provider | VARCHAR(140) | one of: DuckDuckGo, Brave, Tavily, Exa; The service agents use to search the web.; default DuckDuckGo |
| search_api_key | VARCHAR(255) | Search API Key {depends_on=eval:doc.search_provider && doc.search_provider !== "DuckDuckGo"; mandatory_depends_on=eval:doc.search_provider && doc.search_provider !== "DuckDuckGo"} |
| guest_messages_per_hour | INT | How many messages one address may send to public agents in an hour. Leave empty to use the default of 30.; default 0 {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| web_search_section | Section Break | Web Search |
| guest_section | Section Break | Guest Chats |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_settings_name (name)
- INDEX ix_flow_settings_default_model (name, default_model)
- INDEX ix_flow_settings_small_model (name, small_model)

---

35.12 flow_skill

Description: Flow Skill — Flow module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_skill\flow_skill.py` (+ test file)
- class members (7): before_insert [pending], validate [pending], on_trash [pending], before_rename [pending], _validate_description [method (not ported)], _validate_command [method (not ported)], _validate_global_limit [method (not ported)]
- module functions (7): expand_skill_command, _skill_block, skill_command, sync_skills, _ensure_skill, skill_file, _list_files

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Flow User |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_standard_filter=1} |
| is_global | TINYINT(1) NOT NULL DEFAULT 0 | Every agent gets this skill without binding it. Use it for site-wide conventions, and to give the built-in assistant skills.; default 0 {in_standard_filter=1} |
| user_invocable | TINYINT(1) NOT NULL DEFAULT 0 | Anyone chatting with an agent that has this skill can start it by typing /skill: and its name. Agents can load it either way.; default 0 {in_standard_filter=1} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| app | VARCHAR(140) | The app this skill belongs to. It shows in that app's settings; with no app, it shows in every app's. {read_only_depends_on=eval:doc.is_system_generated} |
| description | TEXT NOT NULL | Shown to the agent in its skill index: what this skill covers and when to load it. Keep it to one line. {ignore_xss_filter=1; read_only_depends_on=eval:doc.is_system_generated} |
| instructions | TEXT NOT NULL | Markdown instructions the agent receives when it loads this skill. {ignore_xss_filter=1; read_only_depends_on=eval:doc.is_system_generated} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_description | Section Break |  |
| section_break_instructions | Section Break | Instructions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_skill_name (name)
- UNIQUE INDEX uq_flow_skill_title (title)

---

35.13 flow_tool

Description: Flow Tool — Flow module document. Served by the `core` microservice. Naming: field:slug.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_tool\flow_tool.py` (+ test file)
- class members (11): validate [pending], on_update [pending], on_trash [pending], before_rename [pending], to_tool [method (not ported)], _normalize [method (not ported)], _validate_slug [method (not ported)], _validate_reserved_name [method (not ported)], _validate_type_fields [method (not ported)], _warn_if_server_scripts_disabled [method (not ported)], _validate_code [method (not ported)]
- whitelisted server methods (1): unavailable_tools
- module functions (1): sync_server_tools

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:slug · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | print | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| slug | VARCHAR(140) NOT NULL | Snake-cased name the LLM sees. Used as the unique identifier.; unique {in_standard_filter=1} |
| type | VARCHAR(140) NOT NULL | one of: Script, Imported, Server; <code>Imported</code> tools are loaded from a Python module by path. <code>Script</code> tools store code in the database and run it in a <code>safe_exec</code> sandbox. <code>Server</code> tools are extension tools the flow server loaded, mirrored here by the app.; default Imported {in_standard_filter=1; read_only_depends_on=eval:doc.is_system_generated} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| requires_confirmation | TINYINT(1) NOT NULL DEFAULT 0 | Pause the run and ask the user to approve each call before this tool executes. {read_only_depends_on=eval:doc.is_system_generated} |
| background | TINYINT(1) NOT NULL DEFAULT 0 | Run each call in a background job, so a slow tool doesn't hold a web worker. {depends_on=eval:doc.type !== 'Server'; read_only_depends_on=eval:doc.is_system_generated} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | Defined in code and owned by it: the Desk can only enable or disable the tool. {read_only=1} |
| description | TEXT NOT NULL | Shown to the LLM. Should state what the tool does and how to interpret the return value. {read_only_depends_on=eval:doc.is_system_generated} |
| summary | TEXT | Optional plain-English summary for human reviewers. {depends_on=eval:doc.type === 'Script'} |
| import_path | VARCHAR(140) | Dotted Python path to the <code>Tool</code> object, e.g. <code>frappe.flow.tools.builtins.search_doctypes</code>. {depends_on=eval:doc.type === 'Imported'; mandatory_depends_on=eval:doc.type === 'Imported'; read_only_depends_on=eval:doc.is_system_generated} |
| code | TEXT | Python source. Must define a top-level <code>main</code> function. Executed in a server-script sandbox. Requires server scripts to be enabled in the bench configuration. {depends_on=eval:doc.type === 'Script'; mandatory_depends_on=eval:doc.type === 'Script'} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_description | Section Break | Description |
| section_break_definition | Section Break | Definition |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_tool_name (name)
- UNIQUE INDEX uq_flow_tool_slug (slug)

---

35.14 flow_trigger

Description: Flow Trigger — Flow module document. Served by the `core` microservice. Naming: field:title.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_trigger\flow_trigger.py` (+ test file)
- class members (10): before_insert [pending], before_rename [pending], validate [pending], on_change [pending], on_trash [pending], _validate_run_as [method (not ported)], _validate_event_fields [method (not ported)], _validate_cron [method (not ported)], _validate_condition [method (not ported)], _validate_template [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `index_web_pages_for_search`=1 · `links`=[{"link_doctype":"Flow Run","link_fieldname":"trigger"}] · `naming_rule`=By fieldname · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | print | read | report | share | write | if_owner |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Flow User | 1 | 1 |  | 1 |  |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_standard_filter=1} |
| is_system_generated | TINYINT(1) NOT NULL DEFAULT 0 | Shipped by an app: the Desk can switch it on or off, nothing else.; default 0 {no_copy=1; read_only=1} |
| app | VARCHAR(140) | The app this trigger belongs to. It shows in that app's settings; with no app, it shows in every app's. {read_only_depends_on=eval:doc.is_system_generated} |
| agent | VARCHAR(140) NOT NULL | FK → flow_agent; Flow Agent to run when this trigger fires. {in_standard_filter=1} |
| event | VARCHAR(140) NOT NULL | one of: DocType Event, Scheduled; What kind of event fires this trigger.; default DocType Event {in_standard_filter=1} |
| run_as | VARCHAR(140) | FK → user; Run the agent as this user, so its tools act with a defined, least-privilege permission scope. Defaults to the trigger's owner when empty; only System Managers can pick another user. Prefer a purpose-scoped service user over a full administrator. |
| target_doctype | VARCHAR(140) | FK → doctype; DocType whose events fire this trigger. {depends_on=eval:doc.event === 'DocType Event'; in_standard_filter=1; mandatory_depends_on=eval:doc.event === 'DocType Event'} |
| doc_event | VARCHAR(140) | one of: , after_insert, on_update, on_submit, on_cancel, on_trash; Which lifecycle event of the target DocType fires this trigger. {depends_on=eval:doc.event === 'DocType Event'; mandatory_depends_on=eval:doc.event === 'DocType Event'} |
| cron_expression | VARCHAR(140) | Standard 5-field cron, e.g. '0 9 * * 5' for every Friday 09:00. {depends_on=eval:doc.event === 'Scheduled'; mandatory_depends_on=eval:doc.event === 'Scheduled'} |
| last_fired_at | DATETIME(6) | Last time this scheduled trigger fired. Set by the system. {depends_on=eval:doc.event === 'Scheduled'; read_only=1} |
| condition | TEXT | Optional Python expression; the trigger fires only if it is truthy, e.g. <code>doc.status == "Open"</code>. Only <code>doc</code> (its fields), <code>utils</code> and <code>len</code> are in scope. |
| prompt_template | TEXT NOT NULL | Jinja template rendered into the agent input. Only <code>doc</code> (its fields) and <code>now</code> are in scope, e.g. <code>Summarize {{ doc.doctype }} {{ doc.name }} and suggest next steps: {{ doc.description }}</code> |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_meta | Column Break |  |
| section_break_when | Section Break | When |
| column_break_when | Column Break |  |
| section_break_filter | Section Break | Condition |
| section_break_prompt | Section Break | Prompt |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_trigger_name (name)
- UNIQUE INDEX uq_flow_trigger_title (title)
- INDEX ix_flow_trigger_agent (name, agent)
- INDEX ix_flow_trigger_run_as (name, run_as)
- INDEX ix_flow_trigger_target_doctype (name, target_doctype)

---

## Child Tables

35.15 flow_agent_knowledge_base

Description: Flow Agent Knowledge Base — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_agent_knowledge_base\flow_agent_knowledge_base.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| knowledge_base | VARCHAR(140) NOT NULL | FK → flow_knowledge_base |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_agent_knowledge_base_name (name)
- INDEX ix_flow_agent_knowledge_base_knowledge_base (name, knowledge_base)

---

35.16 flow_agent_skill

Description: Flow Agent Skill — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_agent_skill\flow_agent_skill.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| skill | VARCHAR(140) NOT NULL | FK → flow_skill |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_agent_skill_name (name)
- INDEX ix_flow_agent_skill_skill (name, skill)

---

35.17 flow_agent_sub_agent

Description: Flow Agent Sub Agent — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_agent_sub_agent\flow_agent_sub_agent.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| agent | VARCHAR(140) NOT NULL | FK → flow_agent |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_agent_sub_agent_name (name)
- INDEX ix_flow_agent_sub_agent_agent (name, agent)

---

35.18 flow_agent_tool

Description: Flow Agent Tool — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_agent_tool\flow_agent_tool.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| tool | VARCHAR(140) NOT NULL | FK → flow_tool |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_agent_tool_name (name)
- INDEX ix_flow_agent_tool_tool (name, tool)

---

35.19 flow_session_attachment

Description: Flow Session Attachment — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_session_attachment\flow_session_attachment.py` (+ test file)
- module functions (29): build_turn, stage_attachment, cleanup_indexed_files, load_attachment, staged_attachment, _readable_file, _extract, _cache_key, _inline_text_budget, _model_sees_images, _session_model, _pasted_files, _retrieval_files, _index, _file_block, _preview, _table_rows, _csv_lines, _extension, _size_text, read_attachment, _session_file_named, _session_files, hold_sent_files, release_sent_files, _sending_key, _attachment_text, _excerpts, _xml_attr

Doc meta: `actions`=[] · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=idx · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| file | VARCHAR(140) NOT NULL | FK → file {read_only=1} |
| file_name | VARCHAR(140) | File Name {read_only=1} |
| file_size | INT | Size in bytes. {read_only=1} |
| run | VARCHAR(140) | FK → flow_run; The run (turn) this file was sent with. {read_only=1} |
| mode | VARCHAR(140) | one of: Inline, Retrieval, Image; Inline: the text went into its turn's message. Retrieval: chunked and embedded (oversized files); the best matches are appended to each later turn. Image: sent to the model as an image.; default Inline {read_only=1} |
| extracted_text | TEXT | Extracted Text {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_session_attachment_name (name)
- INDEX ix_flow_session_attachment_file (name, file)
- INDEX ix_flow_session_attachment_run (name, run)

---

35.20 flow_session_message

Description: Flow Session Message — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\flow\doctype\flow_session_message\flow_session_message.py`

Doc meta: `actions`=[] · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=idx · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) NOT NULL | system \| user \| assistant \| tool {length=16} |
| content | TEXT | Message body. Null for assistant turns that only call tools. {ignore_xss_filter=1} |
| tool_call_id | TEXT | When role is 'tool', the assistant tool_call.id this result answers. |
| tool_calls | JSON | When role is 'assistant', the list of tool calls the model requested. |
| run | VARCHAR(140) | FK → flow_run; The Flow Run that produced this message. {read_only=1} |
| seq | INT | The flow server log row this message was recorded from. {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_flow_session_message_name (name)
- INDEX ix_flow_session_message_run (name, run)

---
