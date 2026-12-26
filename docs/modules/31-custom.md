# Module 31: Custom

**5 DocTypes** — 4 standalone, 1 child tables.

## Functional Requirements

Customization records: custom fields, property setters, client scripts, custom roles/workspaces, customize-form tool state.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Client Script | doc | `Prompt` | core | ✓ |
| Custom Field | doc | `auto` | core | ✓ |
| Customize Form | single | `DL.####` | core | ✓ |
| Customize Form Field | child | `hash` | core | — |
| Property Setter | doc | `auto` | core | ✓ |

---

### Client Script

*standalone · tracked · naming:Set by user — module Custom, service `core`*
- **Naming:** `Prompt`
- Adds a custom client script to a DocType
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `dt` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `script` | Script | Code | JS |  |  |  |  |  |  |
| 3 | `sample` | Sample | HTML |  |  |  |  |  |  |  |
| 4 | `enabled` | Enabled | Check |  |  | 0 |  |  |  |  |
| 5 | `view` | Apply To | Select | List Form |  | Form | ✓ |  |  |  |
| 6 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `module` | Module (for export) | Link | Module Def |  |  |  |  |  |  |
| 8 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/client_script.js`): hooks [validate]

### Custom Field

*standalone · tracked — module Custom, service `core`*
- Adds a custom field to a DocType
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `dt` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  |  |  |  |  |  |  |
| 3 | `label_help` | Label Help | HTML |  |  |  |  |  |  |  |
| 4 | `fieldname` | Fieldname | Data |  |  |  | ✓ |  |  |  |
| 5 | `insert_after` | Insert After | Select |  |  |  |  |  |  | Select the label after which you want to insert new field. |
| 6 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `fieldtype` | Field Type | Select | Autocomplete Attach Attach Image Attachment Gallery Barcode Button Check Code Color Column Break Currency Data Date Datetime Duration Dynamic Link Float Fold Geolocation Heading HTML HTML Editor Icon Image Int JSON Link Long Text Markdown Editor Password Percent Phone Read Only Rating Section Break Select Signature Small Text Tab Break Table Table MultiSelect Text Text Editor Time Vue Component | ✓ | Data | ✓ |  |  |  |
| 8 | `precision` | Precision | Select |  0 1 2 3 4 5 6 7 8 9 |  |  |  |  |  | Set non-standard precision for a Float or Currency field |
| 9 | `options` | Options | Small Text |  |  |  | ✓ |  |  |  |
| 10 | `fetch_from` | Fetch From | Small Text |  |  |  |  |  |  |  |
| 11 | `fetch_if_empty` | Fetch on Save if Empty | Check |  |  | 0 |  |  |  | If unchecked, the value will always be re-fetched on save. |
| 12 | `options_help` | Options Help | HTML |  |  |  |  |  |  |  |
| 13 | `section_break_11` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `collapsible` | Collapsible | Check |  |  | 0 |  |  |  |  |
| 15 | `collapsible_depends_on` | Collapsible Depends On | Code |  |  |  |  |  |  |  |
| 16 | `default` | Default Value | Text |  |  |  |  |  |  |  |
| 17 | `depends_on` | Depends On | Code |  |  |  |  |  |  |  |
| 18 | `description` | Field Description | Text |  |  |  |  |  |  |  |
| 19 | `permlevel` | Permission Level | Int |  |  | 0 |  |  |  |  |
| 20 | `width` | Width | Data |  |  |  |  |  |  |  |
| 21 | `columns` | Columns | Int |  |  |  |  |  |  | Number of columns for a field in a List View or a Grid (Total Columns should be less than 11) |
| 22 | `properties` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `reqd` | Is Mandatory Field | Check |  |  | 0 | ✓ |  |  |  |
| 24 | `unique` | Unique | Check |  |  | 0 |  |  |  |  |
| 25 | `is_virtual` | Is Virtual | Check |  |  | 0 |  |  |  |  |
| 26 | `read_only` | Read Only | Check |  |  | 0 |  |  |  |  |
| 27 | `ignore_user_permissions` | Ignore User Permissions | Check |  |  | 0 |  |  |  |  |
| 28 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 29 | `print_hide` | Print Hide | Check |  |  | 0 |  |  |  |  |
| 30 | `print_hide_if_no_value` | Print Hide If No Value | Check |  |  | 0 |  |  |  |  |
| 31 | `print_width` | Print Width | Data |  |  |  |  |  | ✓ |  |
| 32 | `alignment` | Alignment | Select |  Left Center Right |  |  |  |  |  |  |
| 33 | `no_copy` | No Copy | Check |  |  | 0 |  |  |  |  |
| 34 | `ignore_versioning` | Ignore Versioning | Check |  |  | 0 |  |  |  |  |
| 35 | `allow_on_submit` | Allow on Submit | Check |  |  | 0 |  |  |  |  |
| 36 | `in_list_view` | In List View | Check |  |  | 0 |  |  |  |  |
| 37 | `in_standard_filter` | In Standard Filter | Check |  |  | 0 |  |  |  |  |
| 38 | `in_global_search` | In Global Search | Check |  |  | 0 |  |  |  |  |
| 39 | `bold` | Bold | Check |  |  | 0 |  |  |  |  |
| 40 | `report_hide` | Report Hide | Check |  |  | 0 |  |  |  |  |
| 41 | `search_index` | Index | Check |  |  | 0 |  |  | ✓ |  |
| 42 | `ignore_xss_filter` | Ignore XSS Filter | Check |  |  | 0 |  |  |  | Don't HTML Encode HTML tags like &lt;script&gt; or just characters like &lt; or &gt;, as they could be intentionally used in this field |
| 43 | `translatable` | Translatable | Check |  |  | 0 |  |  |  |  |
| 44 | `length` | Length | Int |  |  |  |  |  |  |  |
| 45 | `mandatory_depends_on` | Mandatory Depends On | Code |  |  |  |  |  |  |  |
| 46 | `read_only_depends_on` | Read Only Depends On | Code |  |  |  |  |  |  |  |
| 47 | `allow_in_quick_entry` | Allow in Quick Entry | Check |  |  | 0 |  |  |  |  |
| 48 | `allow_bulk_edit` | Allow Bulk Edit | Check |  |  | 0 |  |  |  |  |
| 49 | `in_preview` | In Preview | Check |  |  | 0 |  |  |  |  |
| 50 | `hide_seconds` | Hide Seconds | Check |  |  | 0 |  |  |  |  |
| 51 | `hide_days` | Hide Days | Check |  |  | 0 |  |  |  |  |
| 52 | `hide_border` | Hide Border | Check |  |  | 0 |  |  |  |  |
| 53 | `non_negative` | Non Negative | Check |  |  | 0 |  |  |  |  |
| 54 | `min_value` | Min Value | Float |  |  |  |  |  |  |  |
| 55 | `max_value` | Max Value | Float |  |  |  |  |  |  |  |
| 56 | `module` | Module (for export) | Link | Module Def |  |  |  |  |  |  |
| 57 | `is_system_generated` | Is System Generated | Check |  |  | 0 |  |  |  |  |
| 58 | `is_app_disabled` | Is App Disabled | Check |  |  | 0 |  |  |  | Set while owner app is disabled. |
| 59 | `sort_options` | Sort Options | Check |  |  | 0 |  |  |  |  |
| 60 | `link_filters` | Filters | JSON |  |  |  |  |  |  | Filters applied to Link queries and Attachment Gallery files. |
| 61 | `show_dashboard` | Show Dashboard | Check |  |  | 0 |  |  |  |  |
| 62 | `placeholder` | Placeholder | Data |  |  |  |  |  |  |  |
| 63 | `button_color` | Button Color | Select |  Default Primary Info Success Warning Danger |  |  |  |  |  |  |
| 64 | `set_only_once` | Set only once | Check |  |  | 0 |  |  |  |  |
| 65 | `mask` | Mask | Check |  |  | 0 |  |  |  |  |
| 66 | `make_attachment_public` | Make Attachment Public (by default) | Check |  |  | 0 |  |  |  |  |
| 67 | `remember_last_selected_value` | Remember Last Selected Value | Check |  |  | 0 |  |  |  |  |
| 68 | `in_import_template` | Include in Import Template | Check |  |  | 0 |  |  |  | Enable this option to include the field in the data import template |

- **Ported logic** (`services/core/controllers/custom_field.js`): hooks [autoname, validate]

### Customize Form

*standalone · single · tracked · naming:Expression (old style) — module Custom, service `core`*
- **Naming:** `DL.####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_rule` | Naming Rule | Select |  Set by user By fieldname By "Naming Series" field Expression Expression (old style) Random By script |  |  |  |  |  |  |
| 2 | `doc_type` | Enter Form Type | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `properties` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `label` | Change Label (via Custom Translation) | Data |  |  |  |  |  |  |  |
| 5 | `default_print_format` | Default Print Format | Link | Print Format |  |  | ✓ |  |  |  |
| 6 | `max_attachments` | Max Attachments | Int |  |  |  |  |  |  |  |
| 7 | `hide_toolbar` | Hide Sidebar, Menu, and Comments | Check |  |  | 0 |  |  |  |  |
| 8 | `allow_copy` | Hide Copy | Check |  |  | 0 |  |  |  |  |
| 9 | `istable` | Is Table | Check |  |  | 0 |  |  |  |  |
| 10 | `editable_grid` | Editable Grid | Check |  |  | 0 |  |  |  |  |
| 11 | `quick_entry` | Quick Entry | Check |  |  | 1 |  |  |  |  |
| 12 | `track_changes` | Track Changes | Check |  |  | 0 |  |  |  |  |
| 13 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `title_field` | Title Field | Data |  |  |  |  |  |  | Use this fieldname to generate title |
| 15 | `image_field` | Image Field | Data |  |  |  |  |  |  | Must be of type "Attach Image" |
| 16 | `search_fields` | Search Fields | Data |  |  |  | ✓ |  |  | Fields separated by comma (,) will be included in the "Search By" list of Search dialog box |
| 17 | `section_break_8` | List Settings | Section Break |  |  |  |  |  |  |  |
| 18 | `sort_field` | Sort Field | Select |  |  |  |  |  |  |  |
| 19 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `sort_order` | Sort Order | Select | ASC DESC |  |  |  |  |  |  |
| 21 | `fields_section_break` | Fields | Section Break |  |  |  |  |  |  |  |
| 22 | `fields` | Fields | Table | Customize Form Field | ✓ |  |  |  |  |  |
| 23 | `track_views` | Track Views | Check |  |  | 0 |  |  |  |  |
| 24 | `allow_auto_repeat` | Allow Auto Repeat | Check |  |  | 0 |  |  |  |  |
| 25 | `allow_import` | Allow Import (via Data Import Tool) | Check |  |  | 0 |  |  |  |  |
| 26 | `allow_bulk_edit` | Allow Bulk Edit | Check |  |  | 1 |  |  |  | Enable bulk edit for child table fields in Form view. |
| 27 | `subject_field` | Subject Field | Data |  |  |  |  |  |  |  |
| 28 | `sender_field` | Sender Email Field | Data |  |  |  |  |  |  |  |
| 29 | `email_append_to` | Allow document creation via Email | Check |  |  | 0 |  |  |  |  |
| 30 | `show_preview_popup` | Show Preview Popup | Check |  |  | 0 |  |  |  |  |
| 31 | `view_settings_section` | View Settings | Section Break |  |  |  |  |  |  |  |
| 32 | `column_break_29` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `email_settings_section` | Email Settings | Section Break |  |  |  |  |  |  |  |
| 34 | `document_links_section` | Document Links | Section Break |  |  |  |  |  |  |  |
| 35 | `links` | Links | Table | DocType Link |  |  |  |  |  |  |
| 36 | `document_actions_section` | Document Actions | Section Break |  |  |  |  |  |  |  |
| 37 | `actions` | Actions | Table | DocType Action |  |  |  |  |  |  |
| 38 | `default_email_template` | Default Email Template | Link | Email Template |  |  |  |  |  |  |
| 39 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `naming_section` | Naming | Section Break |  |  |  |  |  |  |  |
| 41 | `autoname` | Auto Name | Data |  |  |  |  |  |  | Naming Options: <ol><li><b>field:[fieldname]</b> - By Field</li><li><b>naming_series:</b> - By Naming Series (field called naming_series must be present)</li><li><b>Prompt</b> - Prompt user for a name</li><li><b>[series]</b> - Series by prefix (separated by a dot); for example PRE.#####</li> <li><b>format:EXAMPLE-{MM}morewords{fieldname1}-{fieldname2}-{#####}</b> - Replace all braced words (fieldnames, date words (DD, MM, YY), series) with their value. Outside braces, any characters can be used.</li></ol> |
| 42 | `document_states_section` | Document States | Section Break |  |  |  |  |  |  |  |
| 43 | `states` | States | Table | DocType State |  |  |  |  |  |  |
| 44 | `show_title_field_in_link` | Show Title in Link Fields | Check |  |  | 0 |  |  |  |  |
| 45 | `translated_doctype` | Translate Link Fields | Check |  |  | 0 |  |  |  |  |
| 46 | `link_display_mode` | Link Display Mode | Select | Search Select |  | Search |  |  |  | How Link fields to this DocType load their options. Search: fetch matches as the user types. Select: load the whole list once, without a search box (for short lists). Works only with Enable Combobox Fields (Beta) on in System Settings. |
| 47 | `show_image_in_link` | Show Image in Link Fields | Check |  |  | 0 |  |  |  | Show the Image Field as an avatar in Link field dropdowns. Works only with Enable Combobox Fields (Beta) on in System Settings. |
| 48 | `form_settings_section` | Form Settings | Section Break |  |  |  |  |  |  |  |
| 49 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 50 | `make_attachments_public` | Make Attachments Public by Default | Check |  |  | 0 |  |  |  |  |
| 51 | `force_private_attachments` | Force Private Attachments | Check |  |  | 0 |  |  |  | All files attached to this DocType must be private |
| 52 | `queue_in_background` | Queue in Background (BETA) | Check |  |  | 0 |  |  |  | Enabling this will submit documents in background |
| 53 | `default_view` | Default View | Select |  |  |  |  |  |  |  |
| 54 | `force_re_route_to_default_view` | Force Re-route to Default View | Check |  |  | 0 |  |  |  |  |
| 55 | `is_calendar_and_gantt` | Is Calendar and Gantt | Check |  |  | 0 |  |  |  | Enables Calendar and Gantt views. |
| 56 | `form_builder` | Form Builder | HTML |  |  |  |  |  |  |  |
| 57 | `form_tab` | Form | Tab Break |  |  |  |  |  |  |  |
| 58 | `link_filters` | Link Filters | JSON |  |  |  |  |  | ✓ |  |
| 59 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 60 | `sender_name_field` | Sender Name Field | Data |  |  |  |  |  |  |  |
| 61 | `grid_page_length` | Grid Page Length | Int |  |  |  |  |  |  |  |
| 62 | `protect_attached_files` | Protect Attached Files | Check |  |  | 0 |  |  |  | Users are only able to delete attached files if the document is either in draft or if the document is canceled and they are also able to delete the document. |
| 63 | `enable_upload_first_workflow` | Enable Upload First Workflow | Check |  |  | 0 |  |  |  | Allow users to upload documents first and attach them to a new document using the Upload First workflow. |
| 64 | `recipient_account_field` | Recipient Account Field | Data |  |  |  |  |  |  |  |
| 65 | `rows_threshold_for_grid_search` | Rows Threshold for Grid Search | Int |  |  |  |  |  |  |  |
| 66 | `show_name_in_global_search` | Make "name" searchable in Global Search | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/customize_form.js`): hooks [validate]

### Property Setter

*standalone · tracked — module Custom, service `core`*
- Property Setter overrides a standard DocType or Field property
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `help` | Help | HTML | <div class="alert">Please don't update it as it can mess up your form. Use the Customize Form View and Custom Fields to set properties!</div> |  |  |  |  |  |  |
| 2 | `sb0` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `doctype_or_field` | Applied On | Select |  DocField DocType DocType Link DocType Action DocType State | ✓ |  | ✓ |  |  |  |
| 4 | `value` | Set Value | Small Text |  |  |  | ✓ |  |  | New value to be set |
| 5 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `doc_type` | DocType | Link | DocType | ✓ |  |  |  |  |  |
| 7 | `field_name` | Field Name | Data |  |  |  |  |  |  | ID (name) of the entity whose property is to be set |
| 8 | `property` | Property | Data |  | ✓ |  |  |  |  |  |
| 9 | `property_type` | Property Type | Data |  |  |  |  |  |  |  |
| 10 | `default_value` | Default Value | Data |  |  |  |  |  |  |  |
| 11 | `row_name` | Row Name | Data |  |  |  |  |  |  | For DocType Link / DocType Action / DocType State |
| 12 | `module` | Module (for export) | Link | Module Def |  |  |  |  |  |  |
| 13 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `is_system_generated` | Is System Generated | Check |  |  | 0 |  |  |  |  |
| 15 | `is_app_disabled` | Is App Disabled | Check |  |  | 0 |  |  |  | Set while owner app is disabled. |

- **Ported logic** (`services/core/controllers/property_setter.js`): hooks [autoname, validate]

---

## Child Tables

### Customize Form Field

*child table · naming:Random — module Custom, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label_and_type` | Label and Type | Section Break |  |  |  |  |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 3 | `fieldtype` | Type | Select | Autocomplete Attach Attach Image Attachment Gallery Barcode Button Check Code Color Column Break Currency Data Date Datetime Duration Dynamic Link Float Fold Geolocation Heading HTML HTML Editor Icon Image Int JSON Link Long Text Markdown Editor Password Percent Phone Rating Read Only Section Break Select Signature Small Text Tab Break Table Table MultiSelect Text Text Editor Time Vue Component | ✓ | Data | ✓ |  |  |  |
| 4 | `fieldname` | Name | Data |  |  |  | ✓ |  |  |  |
| 5 | `reqd` | Mandatory | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `unique` | Unique | Check |  |  | 0 |  |  |  |  |
| 7 | `is_virtual` | Is Virtual | Check |  |  | 0 |  |  |  |  |
| 8 | `in_list_view` | In List View | Check |  |  | 0 |  |  |  |  |
| 9 | `in_standard_filter` | In Standard Filter | Check |  |  | 0 |  |  |  |  |
| 10 | `in_global_search` | In Global Search | Check |  |  | 0 |  |  |  |  |
| 11 | `bold` | Bold | Check |  |  | 0 |  |  |  |  |
| 12 | `translatable` | Translatable | Check |  |  | 1 |  |  |  |  |
| 13 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `precision` | Precision | Select |  0 1 2 3 4 5 6 7 8 9 |  |  |  |  |  | Set non-standard precision for a Float or Currency field |
| 15 | `length` | Length | Int |  |  |  |  |  |  |  |
| 16 | `options` | Options | Small Text |  |  |  | ✓ |  |  |  |
| 17 | `fetch_from` | Fetch From | Small Text |  |  |  |  |  |  |  |
| 18 | `fetch_if_empty` | Fetch on Save if Empty | Check |  |  | 0 |  |  |  | If unchecked, the value will always be re-fetched on save. |
| 19 | `permissions` | Permissions | Section Break |  |  |  |  |  |  |  |
| 20 | `depends_on` | Depends On | Code | JS |  |  |  |  |  | This field will appear only if the fieldname defined here has value OR the rules are true (examples): myfield eval:doc.myfield=='My Value' eval:doc.age&gt;18 |
| 21 | `permlevel` | Perm Level | Int |  |  | 0 | ✓ |  |  |  |
| 22 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 23 | `read_only` | Read Only | Check |  |  | 0 |  |  |  |  |
| 24 | `collapsible` | Collapsible | Check |  |  | 0 |  |  |  |  |
| 25 | `allow_bulk_edit` | Allow Bulk Edit | Check |  |  | 0 |  |  |  |  |
| 26 | `make_attachment_public` | Make Attachment Public (by default) | Check |  |  | 0 |  |  |  |  |
| 27 | `collapsible_depends_on` | Collapsible Depends On | Code | JS |  |  |  |  |  |  |
| 28 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `ignore_user_permissions` | Ignore User Permissions | Check |  |  | 0 |  |  |  |  |
| 30 | `allow_on_submit` | Allow on Submit | Check |  |  | 0 |  |  |  |  |
| 31 | `report_hide` | Report Hide | Check |  |  | 0 |  |  |  |  |
| 32 | `in_import_template` | Include in Import Template | Check |  |  | 0 |  |  |  | Enable this option to include the field in the data import template |
| 33 | `remember_last_selected_value` | Remember Last Selected Value | Check |  |  | 0 |  |  |  |  |
| 34 | `display` | Display | Section Break |  |  |  |  |  |  |  |
| 35 | `default` | Default | Small Text |  |  |  |  |  |  |  |
| 36 | `in_filter` | In Filter | Check |  |  | 0 |  |  |  |  |
| 37 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `description` | Description | Text |  |  |  |  |  |  |  |
| 39 | `print_hide` | Print Hide | Check |  |  | 0 |  |  |  |  |
| 40 | `print_hide_if_no_value` | Print Hide If No Value | Check |  |  | 0 |  |  |  |  |
| 41 | `print_width` | Print Width | Data |  |  |  |  |  |  | Print Width of the field, if the field is a column in a table |
| 42 | `alignment` | Alignment | Select |  Left Center Right |  |  |  |  |  |  |
| 43 | `columns` | Columns | Int |  |  |  |  |  |  | Number of columns for a field in a Grid (Total Columns in a grid should be less than 11) |
| 44 | `width` | Width | Data |  |  |  | ✓ |  |  |  |
| 45 | `is_custom_field` | Is Custom Field | Check |  |  | 0 |  |  | ✓ |  |
| 46 | `allow_in_quick_entry` | Allow in Quick Entry | Check |  |  | 0 |  |  |  |  |
| 47 | `property_depends_on_section` | Property Depends On | Section Break |  |  |  |  |  |  |  |
| 48 | `mandatory_depends_on` | Mandatory Depends On | Code | JS |  |  |  |  |  |  |
| 49 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 50 | `read_only_depends_on` | Read Only Depends On | Code | JS |  |  |  |  |  |  |
| 51 | `in_preview` | In Preview | Check |  |  | 0 |  |  |  |  |
| 52 | `hide_seconds` | Hide Seconds | Check |  |  | 0 |  |  |  |  |
| 53 | `hide_days` | Hide Days | Check |  |  | 0 |  |  |  |  |
| 54 | `hide_border` | Hide Border | Check |  |  | 0 |  |  |  |  |
| 55 | `non_negative` | Non Negative | Check |  |  | 0 |  |  |  |  |
| 56 | `min_value` | Min Value | Float |  |  |  |  |  |  |  |
| 57 | `max_value` | Max Value | Float |  |  |  |  |  |  |  |
| 58 | `show_dashboard` | Show Dashboard | Check |  |  | 0 |  |  |  |  |
| 59 | `no_copy` | No Copy | Check |  |  | 0 |  |  |  |  |
| 60 | `ignore_versioning` | Ignore Versioning | Check |  |  | 0 |  |  |  |  |
| 61 | `is_system_generated` | Is System Generated | Check |  |  | 0 |  |  | ✓ |  |
| 62 | `ignore_xss_filter` | Ignore XSS Filter | Check |  |  | 0 |  |  |  | Don't encode HTML tags like &lt;script&gt; or just characters like &lt; or &gt;, as they could be intentionally used in this field |
| 63 | `sort_options` | Sort Options | Check |  |  | 0 |  |  |  |  |
| 64 | `link_filters` | Filters | JSON |  |  |  |  |  |  | Filters applied to Link queries and Attachment Gallery files. |
| 65 | `placeholder` | Placeholder | Data |  |  |  |  |  |  |  |
| 66 | `button_color` | Button Color | Select |  Default Primary Info Success Warning Danger |  |  |  |  |  |  |
| 67 | `mask` | Mask | Check |  |  | 0 |  |  |  |  |
| 68 | `set_only_once` | Set only once | Check |  |  | 0 |  |  |  |  |
