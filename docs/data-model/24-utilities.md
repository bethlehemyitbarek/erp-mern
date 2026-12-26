# SECTION 24: UTILITIES — Data Model

> ERPNext-MERN · 4 tables (3 standalone + 1 child)

24.1 rename_tool

Description: Rename Tool — Utilities module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\utilities\doctype\rename_tool\rename_tool.py` (+ test file)
- whitelisted server methods (1): upload
- module functions (6): get_doctypes, validate_access, rename_rows, notify_failed_rows, delete_file_to_rename, get_file_to_rename

Doc meta: `actions`=[] · `hide_toolbar`=1 · `icon`=pencil · `issingle`=1 · `links`=[] · `max_attachments`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | read | share | write |
|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| select_doctype | VARCHAR(140) | FK → doctype; Type of document to rename. {link_filters=[["DocType","allow_rename","=",1],["DocType","module","!=","Core"]]} |
| file_to_rename | VARCHAR(500) | Attach a comma separated .csv file with two columns, one for the old name and one for the new name. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| rename_log | HTML | Rename Log |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_rename_tool_name (name)
- INDEX ix_rename_tool_select_doctype (name, select_doctype)

---

24.2 video

Description: Video — Utilities module document. Served by the `integrations` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\utilities\doctype\video\video.py` (+ test file)
- class members (7): validate [ported], validate_web_url [method (not ported)], set_video_id [method (not ported)], set_youtube_statistics [method (not ported)], get_youtube_statistics [method (not ported)], prepare_and_set_data [method (not ported)], set_youtube_data [method (not ported)]
- whitelisted server methods (2): get_id_from_url, batch_update_youtube_data
- module functions (7): is_tracking_enabled, update_youtube_data, is_update_due, get_frequency_in_hours, start_of_hour, get_formatted_ids, parse_youtube_video_id

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:title · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/video · `editable_grid`=1 · `icon`=video · `image_field`=image · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | if_owner | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 |  | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| provider | VARCHAR(140) NOT NULL | one of: YouTube, Vimeo |
| url | VARCHAR(140) NOT NULL | URL |
| publish_date | DATE | Publish Date |
| duration | INT | Duration |
| description | TEXT NOT NULL | Description |
| like_count | DECIMAL(18,6) | Likes {no_copy=1; read_only=1} |
| view_count | DECIMAL(18,6) | Views {no_copy=1; read_only=1} |
| dislike_count | DECIMAL(18,6) | Dislikes {no_copy=1; read_only=1} |
| comment_count | DECIMAL(18,6) | Comments {no_copy=1; read_only=1} |
| image | VARCHAR(500) | Image {no_copy=1} |
| youtube_video_id | VARCHAR(140) | Youtube ID {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_7 | Section Break |  |
| col_break | Column Break |  |
| youtube_tracking_section | Section Break | Youtube Statistics |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_video_name (name)
- UNIQUE INDEX uq_video_title (title)

---

24.3 video_settings

Description: Video Settings — Utilities module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `erpnext\erpnext\utilities\doctype\video_settings\video_settings.py` (+ test file)
- class members (4): validate [ported], replace_removed_frequency [method (not ported)], validate_tracking_settings [method (not ported)], validate_youtube_api_key [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable_youtube_tracking | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| api_key | VARCHAR(140) | API Key {depends_on=eval:doc.enable_youtube_tracking; mandatory_depends_on=eval:doc.enable_youtube_tracking} |
| frequency | VARCHAR(140) | one of: 1 hr, 6 hrs, Daily; default 1 hr {depends_on=eval:doc.enable_youtube_tracking; mandatory_depends_on=eval:doc.enable_youtube_tracking} |
| last_youtube_update | DATETIME(6) | Last YouTube Update {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_video_settings_name (name)

---

## Child Tables

24.4 portal_user

Description: Portal User — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `erpnext\erpnext\utilities\doctype\portal_user\portal_user.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user {search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_portal_user_name (name)
- INDEX ix_portal_user_user (name, user)
- INDEX ix_portal_user_user_search (user)

---
