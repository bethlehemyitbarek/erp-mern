# Module 36: Studio

**7 DocTypes** — 4 standalone, 3 child tables.

## Functional Requirements

Studio app builder: apps + files, components, pages.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Studio App | doc | `field:app_name` | core | — |
| Studio App File | doc | `hash` | core | — |
| Studio Component | doc | `auto` | core | — |
| Studio Component Input | child | `auto` | core | — |
| Studio Page | doc | `field:page_name` | core | — |
| Studio Page Resource | child | `auto` | core | — |
| Studio Page Variable | child | `auto` | core | — |

---

### Studio App

*standalone · tracked · naming:By fieldname — module Studio, service `core`*
- **Naming:** `field:app_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `route` | Route | Data |  |  |  | ✓ |  |  |  |
| 2 | `column_break_aroi` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `app_home` | App Home | Link | Studio Page |  |  |  |  |  |  |
| 4 | `favicon` | Favicon | Attach Image |  |  |  |  |  |  | Shown in the browser tab and as the app's icon on the desktop. Use a square PNG or SVG |
| 5 | `show_on_desktop` | Show on Desktop | Check |  |  | 1 |  |  |  | Show this app on the desktop and in the app switcher |
| 6 | `app_name` | App Name | Data |  |  |  |  | ✓ |  |  |
| 7 | `app_title` | App Title | Data |  | ✓ |  |  |  |  |  |
| 8 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 9 | `export_section` | Export | Section Break |  |  |  |  |  |  |  |
| 10 | `frappe_app` | Frappe App (for export) | Select |  |  |  |  |  |  |  |
| 11 | `folder_name` | Folder Name | Data |  |  |  |  |  | ✓ | The folder of the app in the studio folder of its Frappe app |

### Studio App File

*standalone · tracked — module Studio, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `studio_app` | Studio App | Link | Studio App | ✓ |  | ✓ |  |  |  |
| 2 | `file_path` | File Path | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `content` | Content | Code |  |  |  |  |  |  |  |

### Studio Component

*standalone · naming:By script — module Studio, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `component_name` | Component Name | Data |  |  |  |  |  |  |  |
| 2 | `component_id` | Component ID | Data |  |  |  |  |  |  |  |
| 3 | `interface_tab` | Interface | Tab Break |  |  |  |  |  |  |  |
| 4 | `inputs` | Inputs | Table | Studio Component Input |  |  |  |  |  | Legacy input rows are kept for compatibility. Define new props in the component script. |
| 5 | `block` | Block | Long Text |  |  |  |  |  |  |  |
| 6 | `is_disabled` | Is Disabled | Check |  |  | 0 |  |  |  |  |
| 7 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  | Exported to the app's files |
| 8 | `script` | Script | Code | JavaScript |  |  |  |  |  | The script of the component. Its default export declares the props, the emits and the setup function, as in a Vue component. |
| 9 | `studio_app` | Studio App | Link | Studio App |  |  |  |  |  | The app that owns the component. A component without an app is available in every app. |

### Studio Page

*standalone · tracked · naming:By fieldname — module Studio, service `core`*
- **Naming:** `field:page_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Studio User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `page_name` | Page Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `page_title` | Title | Data |  |  |  | ✓ |  |  |  |
| 3 | `tab_title` | Tab Title | Data |  |  |  |  |  |  | Defaults to the page title. Use {{ }} for dynamic data |
| 4 | `column_break_zpqw` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `route` | Route | Data |  |  |  | ✓ |  |  |  |
| 6 | `section_break_qtyt` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `blocks` | Blocks | Long Text |  |  |  |  |  |  |  |
| 8 | `published` | Published | Check |  |  | 0 | ✓ |  |  |  |
| 9 | `allow_guest` | Allow Guest Access | Check |  |  | 0 |  |  |  | Render this page for logged-out visitors. Its layout and script become publicly readable; data it fetches depends on the data source permissions |
| 10 | `draft_blocks` | Draft Blocks | Long Text |  |  |  |  |  |  |  |
| 11 | `data_tab` | Data | Tab Break |  |  |  |  |  |  |  |
| 12 | `resources` | Resources | Table | Studio Page Resource |  |  |  |  |  |  |
| 13 | `variables` | Variables | Table | Studio Page Variable |  |  |  |  |  |  |
| 14 | `studio_app` | Studio App | Link | Studio App |  |  | ✓ |  |  |  |
| 15 | `scripts_tab` | Scripts | Tab Break |  |  |  |  |  |  |  |
| 16 | `script` | Page Script | Code | JS |  |  |  |  |  |  |
| 17 | `export_tab` | Export | Tab Break |  |  |  |  |  |  |  |
| 18 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 19 | `frappe_app` | Frappe App (for export) | Select |  |  |  |  |  |  |  |

---

## Child Tables

### Studio Component Input

*child table — module Studio, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `input_name` | Input Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `type` | Type | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_lmzs` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 5 | `options` | Options | Small Text |  |  |  |  |  |  |  |
| 6 | `required` | Required | Check |  |  | 0 |  |  |  |  |
| 7 | `default` | Default Value | Code |  |  |  | ✓ |  |  |  |

### Studio Page Resource

*child table — module Studio, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `resource_type` | Resource Type | Select | Document List Document API Resource | ✓ |  | ✓ |  |  |  |
| 2 | `fields` | Fields | JSON |  |  |  |  |  |  |  |
| 3 | `document_resource_section` | Document Resource | Section Break |  |  |  |  |  |  |  |
| 4 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 5 | `document_name` | Document Name | Data |  |  |  |  |  |  |  |
| 6 | `api_resource_section` | API Resource | Section Break |  |  |  |  |  |  |  |
| 7 | `url` | API URL | Data |  |  |  |  |  |  |  |
| 8 | `column_break_cvbv` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `method` | API Method | Select | GET POST PUT DELETE |  | GET |  |  |  |  |
| 10 | `params` | API Parameters | JSON |  |  |  |  |  |  |  |
| 11 | `transform_section` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `transform` | Transform | Code | JavaScript |  |  |  |  |  |  |
| 13 | `filters` | Filters | JSON |  |  |  |  |  |  |  |
| 14 | `limit` | Limit | Int |  |  |  |  |  |  |  |
| 15 | `section_break_jlam` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `whitelisted_methods` | Whitelisted Methods | JSON |  |  |  |  |  |  |  |
| 17 | `fetch_document_using_filters` | Dynamically fetch document using filters | Check |  |  | 0 |  |  |  |  |
| 18 | `column_break_mkdu` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `resource_name` | Resource Name | Data |  | ✓ |  | ✓ |  |  |  |
| 20 | `sort_field` | Sort Field | Data |  |  |  |  |  |  |  |
| 21 | `sort_order` | Sort Order | Select |  ASC DESC |  |  |  |  |  |  |
| 22 | `on_success` | On Success | Code |  |  |  |  |  |  |  |
| 23 | `on_error` | On Error | Code |  |  |  |  |  |  |  |
| 24 | `on_success_error_section` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `auto` | Auto fetch data on load | Check |  |  | 1 | ✓ |  |  |  |

### Studio Page Variable

*child table — module Studio, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `variable_name` | Variable Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `variable_type` | Variable Type | Select | String Number Boolean Object |  |  | ✓ |  |  |  |
| 3 | `initial_value` | Initial Value | Code |  |  |  | ✓ |  |  |  |
