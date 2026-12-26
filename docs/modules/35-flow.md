# Module 35: Flow

**20 DocTypes** — 14 standalone, 6 child tables.

## Functional Requirements

AI/flow builder: providers, models, agents, skills, tools, sessions, runs, triggers, knowledge bases + chunks + sources, agent memory, settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Flow Agent | doc | `field:title` | core | — |
| Flow Agent Knowledge Base | child | `auto` | core | — |
| Flow Agent Memory | doc | `hash` | core | — |
| Flow Agent Skill | child | `auto` | core | — |
| Flow Agent Sub Agent | child | `auto` | core | — |
| Flow Agent Tool | child | `auto` | core | — |
| Flow Knowledge Base | doc | `field:title` | core | — |
| Flow Knowledge Chunk | doc | `autoincrement` | core | — |
| Flow Knowledge Settings | single | `auto` | core | — |
| Flow Knowledge Source | doc | `hash` | core | — |
| Flow Model | doc | `field:title` | core | — |
| Flow Provider | doc | `field:provider` | core | — |
| Flow Run | doc | `hash` | core | — |
| Flow Session | doc | `hash` | core | — |
| Flow Session Attachment | child | `auto` | core | — |
| Flow Session Message | child | `auto` | core | — |
| Flow Settings | single | `auto` | core | — |
| Flow Skill | doc | `field:title` | core | — |
| Flow Tool | doc | `field:slug` | core | — |
| Flow Trigger | doc | `field:title` | core | — |

---

### Flow Agent

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| Flow User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `description` | Description | Small Text |  |  |  |  |  |  | What this agent is for, shown to an agent that has it as a sub-agent. |
| 3 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 4 | `is_system_generated` | Is Standard | Check |  |  |  |  |  |  | Defined in code and owned by it: the Desk can enable or disable the agent and switch its model, nothing else. |
| 5 | `app` | App | Autocomplete | Installed Applications |  |  |  |  |  | The app this agent belongs to. It shows in that app's settings; with no app, it shows in every app's. |
| 6 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `model` | Model | Link | Flow Model |  |  | ✓ |  |  | Leave empty to use the default model in Flow Settings. |
| 8 | `max_iterations` | Max Iterations | Int |  |  | 100 |  |  |  | Maximum number of think → tool → think loops before the run gives up. |
| 9 | `token_budget` | Token Budget | Int |  |  |  |  |  |  | Tokens a single run may spend, shared with its sub-agents. Cached reads are not counted. 0 means no limit. |
| 10 | `session_retention_days` | Session Retention Days | Int |  |  |  |  |  |  | Delete each chat with this agent once it has been idle this many days, a person's own chats included. 0 keeps them as Log Settings does. Deleting the agent drops this, so disable it instead. |
| 11 | `section_break_instructions` | Instructions | Section Break |  |  |  |  |  |  |  |
| 12 | `instructions` | Instructions | Long Text |  | ✓ |  |  |  |  | System message shown to the LLM. Describe the agent's role, scope, and rules. Jinja tags {{ user }}, {{ full_name }} and {{ today }} are filled in when a session starts. |
| 13 | `additional_instructions` | Additional Instructions | Long Text |  |  |  |  |  |  | Added as written after the agent's instructions in every new chat. Editable on agents that come with an app. |
| 14 | `section_break_tools` | Tools | Section Break |  |  |  |  |  |  |  |
| 15 | `tools` | Tools | Table MultiSelect | Flow Agent Tool |  |  |  |  |  | Flow Tools this agent can call. |
| 16 | `section_break_sub_agents` | Sub-agents | Section Break |  |  |  |  |  |  |  |
| 17 | `sub_agents` | Sub-agents | Table MultiSelect | Flow Agent Sub Agent |  |  |  |  |  | Agents this one can hand a task to. Binding one attaches the subagent tool. |
| 18 | `section_break_skills` | Skills | Section Break |  |  |  |  |  |  |  |
| 19 | `skills` | Skills | Table MultiSelect | Flow Agent Skill |  |  |  |  |  | Flow Skills this agent can load. Their names and descriptions are listed in its prompt; the agent loads one when a task matches. |
| 20 | `section_break_knowledge` | Knowledge | Section Break |  |  |  |  |  |  |  |
| 21 | `knowledge_bases` | Knowledge Bases | Table MultiSelect | Flow Agent Knowledge Base |  |  |  |  |  | Knowledge bases this agent can search. Anyone who can use the agent can read them, whatever their own access. |
| 22 | `section_break_access` | Access | Section Break |  |  |  |  |  |  |  |
| 23 | `roles` | Roles | Table MultiSelect | Has Role |  |  |  |  |  | Who can use this agent directly; empty means every Flow User. As a sub-agent it works for anyone using an agent that has it. Disabling a role also drops it here, which can leave the agent open to every Flow User. |
| 24 | `public` | Public | Check |  |  | 0 |  |  |  | Let people who are not signed in chat with this agent through Flow's guest API. Its tools run as Guest and without asking for approval, as in a trigger's chat, so give it only tools that are safe for anyone to use. Global skills and memory are left out. |

### Flow Agent Memory

*standalone · tracked — module Flow, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `agent` | Agent | Link | Flow Agent | ✓ |  | ✓ |  |  |  |
| 2 | `scope` | Scope | Select | Agent User | ✓ | Agent | ✓ |  |  | <code>Agent</code> memories are shared with everyone who uses the agent. <code>User</code> memories are visible only to their user. |
| 3 | `user` | User | Link | User |  |  |  |  |  |  |
| 4 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `status` | Status | Select | Active Archived |  | Active |  |  |  |  |
| 6 | `source` | Source | Select | Agent Feedback Manual |  | Manual |  |  |  |  |
| 7 | `source_run` | Source Run | Link | Flow Run |  |  |  |  |  |  |
| 8 | `section_break_content` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `content` | Content | Small Text |  | ✓ |  | ✓ |  |  | One short, self-contained fact. |

### Flow Knowledge Base

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 3 | `is_system_generated` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 4 | `section_break_description` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `description` | Description | Small Text |  |  |  |  |  |  | Shown to the agent: what this knowledge base contains and when to search it. Helps the agent decide whether to use it. |

### Flow Knowledge Chunk

*standalone · naming:Autoincrement — module Flow, service `core`*
- **Naming:** `autoincrement`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `knowledge_base` | Knowledge Base | Link | Flow Knowledge Base | ✓ |  | ✓ |  |  |  |
| 2 | `source` | Source | Link | Flow Knowledge Source | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `chunk_index` | Chunk Index | Int |  |  |  |  |  |  | Position of this chunk within its source, starting at 0. |
| 5 | `reference_doctype` | Reference DocType | Link | DocType |  |  |  |  |  |  |
| 6 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 7 | `section_break_content` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `content` | Content | Long Text |  | ✓ |  |  |  |  |  |
| 9 | `content_hash` | Content Hash | Data |  |  |  |  |  |  | Hash of the source document's indexed text; lets re-sync skip unchanged rows. |

### Flow Knowledge Settings

*standalone · single · tracked — module Flow, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `embedding_model` | Embedding Model | Link | Flow Model |  |  |  |  |  | Flow Model used to embed chunks and queries. Lists the models with Embedding model checked; the first one added is set here, e.g. <code>openai/text-embedding-3-small</code>. |
| 2 | `embedding_dimension` | Embedding Dimension | Int |  |  |  |  |  |  | Vector width of the embedding model. Detected automatically when the embedding model is saved. |
| 3 | `column_break_search` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `search_type` | Search Type | Select | Hybrid Vector |  | Hybrid |  |  |  | Hybrid fuses vector similarity with keyword matching. Vector uses similarity alone. |
| 5 | `section_break_chunking` | Chunking | Section Break |  |  |  |  |  |  |  |
| 6 | `chunk_size` | Chunk Size | Int |  |  | 1000 |  |  |  | Maximum characters per chunk. |
| 7 | `column_break_chunking` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `chunk_overlap` | Chunk Overlap | Int |  |  | 200 |  |  |  | Characters shared between consecutive chunks to preserve context across boundaries. |

### Flow Knowledge Source

*standalone · tracked · naming:Random — module Flow, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `knowledge_base` | Knowledge Base | Link | Flow Knowledge Base | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `source_type` | Source Type | Select | Text File URL DocType | ✓ | Text | ✓ |  |  |  |
| 5 | `is_system_generated` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 6 | `section_break_input` | Source | Section Break |  |  |  |  |  |  |  |
| 7 | `content` | Content | Long Text |  |  |  |  |  |  |  |
| 8 | `file` | File | Attach |  |  |  |  |  |  |  |
| 9 | `url` | URL | Data | URL |  |  |  |  |  |  |
| 10 | `reference_doctype` | Reference DocType | Link | DocType |  |  |  |  |  |  |
| 11 | `filters` | Filters | JSON |  |  |  |  |  |  | Optional JSON filters selecting which documents to index, e.g. <code>{"status": "Resolved"}</code> |
| 12 | `content_fields` | Content Fields | Small Text |  |  |  |  |  |  | Comma-separated fieldnames whose values are indexed, e.g. <code>subject, description, resolution</code> |
| 13 | `auto_sync` | Auto Sync | Check |  |  | 0 |  |  |  | Keep this source in sync with a daily incremental sweep. |
| 14 | `section_break_chunking` | Chunking | Section Break |  |  |  |  |  |  |  |
| 15 | `chunk_size` | Chunk Size | Int |  |  | 0 |  |  |  | Characters per chunk for this source. Leave empty to use the default from Flow Knowledge Settings. |
| 16 | `column_break_chunking` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `chunk_overlap` | Chunk Overlap | Int |  |  | 0 |  |  |  | Characters shared between consecutive chunks. Leave empty to use the default. |
| 18 | `section_break_status` | Indexing | Section Break |  |  |  |  |  |  |  |
| 19 | `status` | Status | Select | Pending Processing Completed Failed |  | Pending | ✓ |  |  |  |
| 20 | `column_break_status` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `chunk_count` | Chunk Count | Int |  |  |  |  |  |  |  |
| 22 | `last_synced_at` | Last Synced At | Datetime |  |  |  |  |  |  | Watermark for incremental DocType sync: rows modified after this are re-checked. |
| 23 | `section_break_error` | Error | Section Break |  |  |  |  |  |  |  |
| 24 | `error_log` | Error Log | Long Text |  |  |  |  |  |  |  |

### Flow Model

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| Flow User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 3 | `embedding` | Embedding model | Check |  |  | 0 |  |  |  | Turns text into vectors for Knowledge's search. Not offered in chats. |
| 4 | `section_break_config` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `provider` | Provider | Link | Flow Provider |  |  |  |  |  |  |
| 6 | `model_id` | Model ID | Autocomplete |  | ✓ |  | ✓ |  |  | The model, as <code>provider/model</code>. With a Provider linked, pick or type just the model (e.g. <code>claude-sonnet-4-6</code>); otherwise use <code>provider/model</code> form, e.g. <code>anthropic/claude-sonnet-4-6</code>, <code>openai/gpt-4.1</code>, <code>ollama/llama3.1</code> |
| 7 | `context_window` | Context Window | Int |  |  |  |  |  |  | Max input tokens. Auto-detected from the model on save; managed by Flow, not user-editable. 0 = unknown. |
| 8 | `api_key` | API Key | Password |  |  |  |  |  |  | API key to authenticate with this model's endpoint. Needed when no Provider is linked. |
| 9 | `base_url` | Base URL | Data |  |  |  |  |  |  | Endpoint for this model, e.g. a self-hosted Ollama (<code>http://localhost:11434</code>) or a proxy. Needed when no Provider is linked. |
| 10 | `extra_params` | Extra Params | JSON |  |  |  |  |  |  | Extra fields sent in the body of every call to this model, e.g. <code>{"provider": {"zdr": true}}</code> for OpenRouter's zero data retention. <code>headers</code> are sent as HTTP headers and <code>timeout</code> is the wait in seconds. On Azure, <code>deployment</code> names a deployment called otherwise than its model. Flow Users can read them, so keep keys out. |
| 11 | `section_break_access` | Access | Section Break |  |  |  |  |  |  |  |
| 12 | `roles` | Roles | Table MultiSelect | Has Role |  |  |  |  |  | Who can use this model; empty means every Flow User. Others pick another model for agents that run on it, but a sub-agent on it works for anyone using its agent. Disabling a role also drops it here, which can leave the model open to every Flow User. |

### Flow Provider

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:provider`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `provider` | Provider | Autocomplete | [{"label": "OpenAI", "value": "openai"}, {"label": "Anthropic", "value": "anthropic"}, {"label": "Google Gemini", "value": "gemini"}, {"label": "OpenRouter", "value": "openrouter"}, {"label": "xAI", "value": "xai"}, {"label": "Groq", "value": "groq"}, {"label": "DeepSeek", "value": "deepseek"}, {"label": "Mistral", "value": "mistral"}, {"label": "Cerebras", "value": "cerebras"}, {"label": "Azure", "value": "azure"}] | ✓ |  | ✓ | ✓ |  | Any Flow Model whose Model ID starts with this provider uses these credentials unless it sets its own. For a server of your own, such as vLLM, LM Studio or a gateway, type a name for it and pick its API. |
| 2 | `api` | API | Select |  chat_completions anthropic_messages responses gemini |  |  |  |  |  | For a provider of your own: the API its server speaks. Leave it empty for the providers listed. |
| 3 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 4 | `section_break_config` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `api_key` | API Key | Password |  |  |  |  |  |  | API key for this provider. Leave empty for local servers (Ollama, LM Studio) that don't require authentication. |
| 6 | `base_url` | Base URL | Data |  |  |  |  |  |  | Optional. Override the provider's default endpoint, e.g. a proxy or self-hosted gateway. Azure needs your resource's endpoint, e.g. https://my-resource.openai.azure.com. |

### Flow Run

*standalone · naming:Random — module Flow, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| Flow User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `session` | Session | Link | Flow Session | ✓ |  | ✓ |  |  | Conversation this run belongs to. |
| 2 | `source` | Source | Select | Manual Trigger | ✓ | Manual | ✓ |  |  | How this run was started. |
| 3 | `trigger` | Trigger | Link | Flow Trigger |  |  |  |  |  | Flow Trigger that started this run, when source is Trigger. |
| 4 | `reference_doctype` | Reference DocType | Link | DocType |  |  |  |  |  | DocType of the document that fired the trigger. |
| 5 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  | Document that fired the trigger. |
| 6 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `status` | Status | Select | Running Paused Completed Denied Failed | ✓ | Running | ✓ |  |  |  |
| 8 | `iterations` | Iterations | Int |  |  | 0 |  |  |  |  |
| 9 | `daemon_run_id` | Flow Server Run | Data |  |  |  |  |  | ✓ | The flow server's id of this run's latest segment (a resume starts a new one). |
| 10 | `on_complete` | On Complete | Data |  |  |  |  |  | ✓ | Dotted path of a function Flow calls with this run once it ends; cleared once called. |
| 11 | `section_break_io` | Input → Output | Section Break |  |  |  |  |  |  |  |
| 12 | `input` | Input | Long Text |  |  |  |  |  | ✓ | Original user input that started the run. |
| 13 | `output` | Output | Long Text |  |  |  |  |  | ✓ | Final assistant message when the run completes. |
| 14 | `section_break_detail` | Detail | Section Break |  |  |  |  |  |  |  |
| 15 | `detail_html` | Detail | HTML |  |  |  |  |  |  |  |
| 16 | `tool_calls` | Tool Calls | JSON |  |  |  |  |  | ✓ | List of tool calls the agent executed. |
| 17 | `questions` | Questions | JSON |  |  |  |  |  | ✓ | Questions waiting on a user answer. Present only when status is Paused. |
| 18 | `approval_seq` | Approval Seq | Int |  |  | 0 |  |  | ✓ | Log position of the approval batch the questions belong to. |
| 19 | `usage` | Token Usage | JSON |  |  |  |  |  | ✓ |  |
| 20 | `section_break_error` | Error | Section Break |  |  |  |  |  |  |  |
| 21 | `error` | Error | Long Text |  |  |  |  |  | ✓ |  |
| 22 | `section_break_feedback` | Feedback | Section Break |  |  |  |  |  |  |  |
| 23 | `feedback_rating` | Feedback Rating | Select |  Up Down |  |  |  |  |  | Thumbs rating the user gave this response. |
| 24 | `feedback_comment` | Feedback Comment | Small Text |  |  |  |  |  |  |  |

### Flow Session

*standalone · naming:Random — module Flow, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| System Manager | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Flow User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Flow User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  | ✓ |  |  | Short label for this conversation. The flow server titles it from the first message if left blank. |
| 2 | `agent` | Agent | Link | Flow Agent | ✓ |  | ✓ |  |  | Saved Flow Agent driving this conversation. |
| 3 | `model` | Model | Link | Flow Model |  |  |  |  |  | Override the agent's default model for this conversation. Empty falls back to the agent's model. |
| 4 | `source` | Source | Select | Manual Trigger |  | Manual |  |  |  | How this conversation was started. Trigger sessions are hidden from the chat panel's recent list. |
| 5 | `personal_trigger` | Personal Trigger | Check |  |  | 0 |  |  | ✓ | Started by a Flow User's own trigger, so System Managers do not see it. |
| 6 | `approval_mode` | Approval Mode | Select | Ask Auto Auto-approve |  | Auto |  |  |  | Ask stops at every confirmation-gated tool call. Auto lets the helper model approve the calls the user asked for and asks about the rest. Auto-approve runs everything; always so for Trigger sessions, and guest chats start in it. |
| 7 | `general_access` | General Access | Select | Restricted Everyone |  | Restricted |  |  |  | Who else may view this conversation: only the people it is shared with, or every Flow user. Set from its Share dialog. |
| 8 | `last_synced_seq` | Last Synced Seq | Int |  |  | 0 |  |  | ✓ | How far the flow server's log has been mirrored into this session. |
| 9 | `guest_token` | Guest Token | Data |  |  |  |  |  | ✓ | Hash of the key that opens a guest chat with a public agent. |
| 10 | `section_break_transcript` | Transcript | Section Break |  |  |  |  |  |  |  |
| 11 | `transcript_html` | Transcript | HTML |  |  |  |  |  |  |  |
| 12 | `messages` | Messages | Table | Flow Session Message |  |  |  |  | ✓ | Full chat transcript across all runs in this conversation. |
| 13 | `attachments` | Attachments | Table | Flow Session Attachment |  |  |  |  |  | Files attached across all runs in this conversation. |

### Flow Settings

*standalone · single · tracked — module Flow, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `default_model` | Default Model | Link | Flow Model |  |  |  |  |  | Runs every agent without a model of its own. The first chat model added is set here. |
| 2 | `small_model` | Helper Model | Link | Flow Model |  |  |  |  |  | Does quick side jobs, like chat titles. A cheaper model saves credits. |
| 3 | `web_search_section` | Web Search | Section Break |  |  |  |  |  |  |  |
| 4 | `search_provider` | Search Provider | Select | DuckDuckGo Brave Tavily Exa |  | DuckDuckGo |  |  |  | The service agents use to search the web. |
| 5 | `search_api_key` | Search API Key | Password |  |  |  |  |  |  |  |
| 6 | `guest_section` | Guest Chats | Section Break |  |  |  |  |  |  |  |
| 7 | `guest_messages_per_hour` | Guest Messages per Hour | Int |  |  | 0 |  |  |  | How many messages one address may send to public agents in an hour. Leave empty to use the default of 30. |

### Flow Skill

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| Flow User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 3 | `is_global` | Available to All Agents | Check |  |  | 0 | ✓ |  |  | Every agent gets this skill without binding it. Use it for site-wide conventions, and to give the built-in assistant skills. |
| 4 | `user_invocable` | User Invocable | Check |  |  | 0 |  |  |  | Anyone chatting with an agent that has this skill can start it by typing /skill: and its name. Agents can load it either way. |
| 5 | `is_system_generated` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 6 | `app` | App | Autocomplete | Installed Applications |  |  |  |  |  | The app this skill belongs to. It shows in that app's settings; with no app, it shows in every app's. |
| 7 | `section_break_description` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Small Text |  | ✓ |  |  |  |  | Shown to the agent in its skill index: what this skill covers and when to load it. Keep it to one line. |
| 9 | `section_break_instructions` | Instructions | Section Break |  |  |  |  |  |  |  |
| 10 | `instructions` | Instructions | Long Text |  | ✓ |  |  |  |  | Markdown instructions the agent receives when it loads this skill. |

### Flow Tool

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:slug`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `slug` | Function Name | Data |  | ✓ |  | ✓ | ✓ |  | Snake-cased name the LLM sees. Used as the unique identifier. |
| 3 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `type` | Type | Select | Script Imported Server | ✓ | Imported | ✓ |  |  | <code>Imported</code> tools are loaded from a Python module by path. <code>Script</code> tools store code in the database and run it in a <code>safe_exec</code> sandbox. <code>Server</code> tools are extension tools the flow server loaded, mirrored here by the app. |
| 5 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 6 | `requires_confirmation` | Requires Confirmation | Check |  |  |  |  |  |  | Pause the run and ask the user to approve each call before this tool executes. |
| 7 | `background` | Run in Background | Check |  |  |  |  |  |  | Run each call in a background job, so a slow tool doesn't hold a web worker. |
| 8 | `is_system_generated` | Is Standard | Check |  |  |  |  |  |  | Defined in code and owned by it: the Desk can only enable or disable the tool. |
| 9 | `section_break_description` | Description | Section Break |  |  |  |  |  |  |  |
| 10 | `description` | Description (LLM-facing) | Long Text |  | ✓ |  |  |  |  | Shown to the LLM. Should state what the tool does and how to interpret the return value. |
| 11 | `summary` | Summary (human-facing) | Small Text |  |  |  |  |  |  | Optional plain-English summary for human reviewers. |
| 12 | `section_break_definition` | Definition | Section Break |  |  |  |  |  |  |  |
| 13 | `import_path` | Import Path | Data |  |  |  |  |  |  | Dotted Python path to the <code>Tool</code> object, e.g. <code>frappe.flow.tools.builtins.search_doctypes</code>. |
| 14 | `code` | Code | Code | Python |  |  |  |  |  | Python source. Must define a top-level <code>main</code> function. Executed in a server-script sandbox. Requires server scripts to be enabled in the bench configuration. |

### Flow Trigger

*standalone · tracked · naming:By fieldname — module Flow, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| Flow User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `enabled` | Enabled | Check |  |  | 1 | ✓ |  |  |  |
| 3 | `is_system_generated` | Is Standard | Check |  |  | 0 |  |  |  | Shipped by an app: the Desk can switch it on or off, nothing else. |
| 4 | `app` | App | Autocomplete | Installed Applications |  |  |  |  |  | The app this trigger belongs to. It shows in that app's settings; with no app, it shows in every app's. |
| 5 | `column_break_meta` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `agent` | Agent | Link | Flow Agent | ✓ |  | ✓ |  |  | Flow Agent to run when this trigger fires. |
| 7 | `event` | Event | Select | DocType Event Scheduled | ✓ | DocType Event | ✓ |  |  | What kind of event fires this trigger. |
| 8 | `run_as` | Run As | Link | User |  |  |  |  |  | Run the agent as this user, so its tools act with a defined, least-privilege permission scope. Defaults to the trigger's owner when empty; only System Managers can pick another user. Prefer a purpose-scoped service user over a full administrator. |
| 9 | `section_break_when` | When | Section Break |  |  |  |  |  |  |  |
| 10 | `target_doctype` | Target DocType | Link | DocType |  |  |  |  |  | DocType whose events fire this trigger. |
| 11 | `doc_event` | Doc Event | Select |  after_insert on_update on_submit on_cancel on_trash |  |  |  |  |  | Which lifecycle event of the target DocType fires this trigger. |
| 12 | `column_break_when` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `cron_expression` | Cron Expression | Data |  |  |  |  |  |  | Standard 5-field cron, e.g. '0 9 * * 5' for every Friday 09:00. |
| 14 | `last_fired_at` | Last Fired At | Datetime |  |  |  |  |  |  | Last time this scheduled trigger fired. Set by the system. |
| 15 | `section_break_filter` | Condition | Section Break |  |  |  |  |  |  |  |
| 16 | `condition` | Condition | Code | Python |  |  |  |  |  | Optional Python expression; the trigger fires only if it is truthy, e.g. <code>doc.status == "Open"</code>. Only <code>doc</code> (its fields), <code>utils</code> and <code>len</code> are in scope. |
| 17 | `section_break_prompt` | Prompt | Section Break |  |  |  |  |  |  |  |
| 18 | `prompt_template` | Prompt Template | Code | Jinja | ✓ |  |  |  |  | Jinja template rendered into the agent input. Only <code>doc</code> (its fields) and <code>now</code> are in scope, e.g. <code>Summarize {{ doc.doctype }} {{ doc.name }} and suggest next steps: {{ doc.description }}</code> |

---

## Child Tables

### Flow Agent Knowledge Base

*child table — module Flow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `knowledge_base` | Knowledge Base | Link | Flow Knowledge Base | ✓ |  | ✓ |  |  |  |

### Flow Agent Skill

*child table — module Flow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `skill` | Skill | Link | Flow Skill | ✓ |  | ✓ |  |  |  |

### Flow Agent Sub Agent

*child table — module Flow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `agent` | Agent | Link | Flow Agent | ✓ |  | ✓ |  |  |  |

### Flow Agent Tool

*child table — module Flow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tool` | Tool | Link | Flow Tool | ✓ |  | ✓ |  |  |  |

### Flow Session Attachment

*child table — module Flow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `file` | File | Link | File | ✓ |  | ✓ |  |  |  |
| 2 | `file_name` | File Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `file_size` | File Size | Int |  |  |  | ✓ |  |  | Size in bytes. |
| 4 | `run` | Run | Link | Flow Run |  |  |  |  |  | The run (turn) this file was sent with. |
| 5 | `mode` | Mode | Select | Inline Retrieval Image |  | Inline |  |  |  | Inline: the text went into its turn's message. Retrieval: chunked and embedded (oversized files); the best matches are appended to each later turn. Image: sent to the model as an image. |
| 6 | `extracted_text` | Extracted Text | Long Text |  |  |  |  |  |  |  |

### Flow Session Message

*child table — module Flow, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Data |  | ✓ |  | ✓ |  |  | system \| user \| assistant \| tool |
| 2 | `content` | Content | Long Text |  |  |  | ✓ |  |  | Message body. Null for assistant turns that only call tools. |
| 3 | `tool_call_id` | Tool Call ID | Long Text |  |  |  |  |  |  | When role is 'tool', the assistant tool_call.id this result answers. |
| 4 | `tool_calls` | Tool Calls | JSON |  |  |  |  |  |  | When role is 'assistant', the list of tool calls the model requested. |
| 5 | `run` | Run | Link | Flow Run |  |  |  |  |  | The Flow Run that produced this message. |
| 6 | `seq` | Seq | Int |  |  |  |  |  |  | The flow server log row this message was recorded from. |
