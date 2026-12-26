# Module 24: Utilities

**4 DocTypes** — 3 standalone, 1 child tables.

## Functional Requirements

Utility doctypes (misc tools and helpers).

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Portal User | child | `auto` | integrations | — |
| Rename Tool | single | `auto` | integrations | ✓ |
| Video | doc | `field:title` | integrations | ✓ |
| Video Settings | single | `auto` | integrations | ✓ |

---

### Rename Tool

*standalone · single — module Utilities, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `select_doctype` | Select DocType | Link | DocType |  |  |  |  |  | Type of document to rename. |
| 2 | `file_to_rename` | File to Rename | Attach |  |  |  |  |  |  | Attach a comma separated .csv file with two columns, one for the old name and one for the new name. |
| 3 | `rename_log` | Rename Log | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/rename_tool.js`): hooks [validate]; whitelisted methods: renameDocuments

### Video

*standalone · tracked — module Utilities, service `integrations`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `provider` | Provider | Select | YouTube Vimeo | ✓ |  | ✓ |  |  |  |
| 3 | `url` | URL | Data |  | ✓ |  |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `publish_date` | Publish Date | Date |  |  |  | ✓ |  |  |  |
| 6 | `duration` | Duration | Duration |  |  |  |  |  |  |  |
| 7 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `description` | Description | Text Editor |  | ✓ |  |  |  |  |  |
| 9 | `like_count` | Likes | Float |  |  |  | ✓ |  |  |  |
| 10 | `view_count` | Views | Float |  |  |  | ✓ |  |  |  |
| 11 | `col_break` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `dislike_count` | Dislikes | Float |  |  |  |  |  |  |  |
| 13 | `comment_count` | Comments | Float |  |  |  |  |  |  |  |
| 14 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 15 | `youtube_tracking_section` | Youtube Statistics | Section Break |  |  |  |  |  |  |  |
| 16 | `youtube_video_id` | Youtube ID | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/integrations/controllers/video.js`): hooks [validate]

### Video Settings

*standalone · single · tracked — module Utilities, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable_youtube_tracking` | Enable YouTube Tracking | Check |  |  | 0 |  |  |  |  |
| 2 | `api_key` | API Key | Data |  |  |  |  |  |  |  |
| 3 | `frequency` | Frequency | Select | 1 hr 6 hrs Daily |  | 1 hr |  |  |  |  |
| 4 | `last_youtube_update` | Last YouTube Update | Datetime |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/integrations/controllers/video_settings.js`): hooks [validate]

---

## Child Tables

### Portal User

*child table — module Utilities, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
