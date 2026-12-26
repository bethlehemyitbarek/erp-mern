# W17: Website — Functional Requirements

> ERPNext-MERN · 37 DocTypes (23 standalone, 14 child) · 23 requirements

## Overview

Website CMS: web pages, templates and forms, themes, sidebars, slideshows, settings, knowledge base (help categories/articles), discussions, analytics and UTM tracking.

## Requirements

### WS-01: About Us Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-01 |
| Requirement Name | About Us Settings |
| Module | Website / DocType About Us Settings |
| Priority | P2 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/about_us_settings.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\about_us_settings\about_us_settings.py` — 1 class members, 1 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain About Us Settings records in the Website module. Child tables: `company_history` (Company History); `team_members` (About Us Team Member). Flags: `is_disabled`. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a valid About Us Settings, WHEN saved, THEN it is persisted and readable via /api/resource/About Us Settings |
| System Impact | table `about_us_settings` in service `portal`; controller `services/portal/controllers/about_us_settings.js` |

### WS-02: Color [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-02 |
| Requirement Name | Color |
| Module | Website / DocType Color |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/color.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\color\color.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Color records in the Website module. Each record shall be named per rule `Prompt`. Required fields: `color` (Color). The system shall reject the record with `Invalid color` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 1 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Color, WHEN required fields (color) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Color violating the rule, WHEN it is saved, THEN the system blocks with "Invalid color" |
| System Impact | table `color` in service `portal`; controller `services/portal/controllers/color.js` |

### WS-03: Contact Us Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-03 |
| Requirement Name | Contact Us Settings |
| Module | Website / DocType Contact Us Settings |
| Priority | P2 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/contact_us_settings.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\contact_us_settings\contact_us_settings.py` — 1 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Contact Us Settings records in the Website module. Flags: `is_disabled`, `send_acknowledgement_email`. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a valid Contact Us Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Contact Us Settings |
| System Impact | table `contact_us_settings` in service `portal`; controller `services/portal/controllers/contact_us_settings.js` |

### WS-04: Discussion Reply [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-04 |
| Requirement Name | Discussion Reply |
| Module | Website / DocType Discussion Reply |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/discussion_reply.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\discussion_reply\discussion_reply.py` — 4 class members, 1 module functions; lifecycle hooks pending port: on_update, after_insert; whitelisted: delete_message |
| Description | The system shall maintain Discussion Reply records in the Website module. Each record shall be named per rule `REPLY.####`. References: `topic` → Discussion Topic. The system shall reject the record with `Topic is required` when the rule fails. The system shall reject the record with `Reply is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a Discussion Reply violating the rule, WHEN it is saved, THEN the system blocks with "Topic is required"<br>- GIVEN a Discussion Reply violating the rule, WHEN it is saved, THEN the system blocks with "Reply is required" |
| System Impact | table `discussion_reply` in service `portal`; controller `services/portal/controllers/discussion_reply.js` |

### WS-05: Discussion Topic [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-05 |
| Requirement Name | Discussion Topic |
| Module | Website / DocType Discussion Topic |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/discussion_topic.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\discussion_topic\discussion_topic.py` — 0 class members, 2 module functions; whitelisted: submit_discussion |
| Description | The system shall maintain Discussion Topic records in the Website module. Each record shall be named per rule `TOPIC.####`. References: `reference_doctype` → DocType. The system shall reject the record with `Title is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a Discussion Topic violating the rule, WHEN it is saved, THEN the system blocks with "Title is required" |
| System Impact | table `discussion_topic` in service `portal`; controller `services/portal/controllers/discussion_topic.js` |

### WS-06: Help Article [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-06 |
| Requirement Name | Help Article |
| Module | Website / DocType Help Article |
| Priority | P1 |
| Actor | Knowledge Base Editor, Knowledge Base Contributor |
| Source | ERPNext Website module — doctype spec `portal/doctypes/help_article.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\help_article\help_article.py` — 8 class members, 4 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Help Article records in the Website module. Required fields: `title` (Title), `category` (Category), `content` (Content). References: `category` → Help Category. Flags: `published`. The system shall reject the record with `Title is required` when the rule fails. The system shall reject the record with `Category is required` when the rule fails. The system shall reject the record with `Content is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 14 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Help Article, WHEN required fields (title, category, content) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Help Article violating the rule, WHEN it is saved, THEN the system blocks with "Title is required"<br>- GIVEN a Help Article violating the rule, WHEN it is saved, THEN the system blocks with "Category is required"<br>- GIVEN a Help Article violating the rule, WHEN it is saved, THEN the system blocks with "Content is required" |
| System Impact | table `help_article` in service `portal`; controller `services/portal/controllers/help_article.js` |

### WS-07: Help Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-07 |
| Requirement Name | Help Category |
| Module | Website / DocType Help Category |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/help_category.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\help_category\help_category.py` — 5 class members, 0 module functions; lifecycle hooks pending port: before_insert, autoname |
| Description | The system shall maintain Help Category records in the Website module. Required fields: `category_name` (Category Name). Flags: `published`. The system shall reject the record with `Category Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Help Category, WHEN required fields (category_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Help Category violating the rule, WHEN it is saved, THEN the system blocks with "Category Name is required" |
| System Impact | table `help_category` in service `portal`; controller `services/portal/controllers/help_category.js` |

### WS-08: Personal Data Deletion Request [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-08 |
| Requirement Name | Personal Data Deletion Request |
| Module | Website / DocType Personal Data Deletion Request |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/personal_data_deletion_request.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\personal_data_deletion_request\personal_data_deletion_request.py` — 24 class members, 6 module functions; lifecycle hooks pending port: autoname, before_validate, after_insert |
| Description | The system shall maintain Personal Data Deletion Request records in the Website module. Required fields: `email` (Email). Child tables: `deletion_steps` (Personal Data Deletion Step). The system shall reject the record with `Email is required` when the rule fails. The system shall reject the record with `Invalid email` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 4 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Personal Data Deletion Request, WHEN required fields (email) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Personal Data Deletion Request violating the rule, WHEN it is saved, THEN the system blocks with "Email is required"<br>- GIVEN a Personal Data Deletion Request violating the rule, WHEN it is saved, THEN the system blocks with "Invalid email" |
| System Impact | table `personal_data_deletion_request` in service `portal`; controller `services/portal/controllers/personal_data_deletion_request.js` |

### WS-09: Personal Data Download Request [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-09 |
| Requirement Name | Personal Data Download Request |
| Module | Website / DocType Personal Data Download Request |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/personal_data_download_request.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\personal_data_download_request\personal_data_download_request.py` — 4 class members, 1 module functions; lifecycle hooks pending port: after_insert |
| Description | The system shall maintain Personal Data Download Request records in the Website module. Required fields: `user` (User). References: `user` → User; `amended_from` → Personal Data Download Request. The system shall reject the record with `User is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 3 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Personal Data Download Request, WHEN required fields (user) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Personal Data Download Request violating the rule, WHEN it is saved, THEN the system blocks with "User is required" |
| System Impact | table `personal_data_download_request` in service `portal`; controller `services/portal/controllers/personal_data_download_request.js` |

### WS-10: UTM Campaign [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-10 |
| Requirement Name | UTM Campaign |
| Module | Website / DocType UTM Campaign |
| Priority | P1 |
| Actor | System Manager, Newsletter Manager, Marketing Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/utm_campaign.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\utm_campaign\utm_campaign.py` — 1 class members, 0 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain UTM Campaign records in the Website module. Each record shall be named per rule `prompt`. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 2 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a valid UTM Campaign, WHEN saved, THEN it is persisted and readable via /api/resource/UTM Campaign |
| System Impact | table `utm_campaign` in service `portal`; controller `services/portal/controllers/utm_campaign.js` |

### WS-11: UTM Medium [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-11 |
| Requirement Name | UTM Medium |
| Module | Website / DocType UTM Medium |
| Priority | P1 |
| Actor | System Manager, Marketing Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/utm_medium.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\utm_medium\utm_medium.py` — 1 class members, 0 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain UTM Medium records in the Website module. Each record shall be named per rule `prompt`. Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a valid UTM Medium, WHEN saved, THEN it is persisted and readable via /api/resource/UTM Medium |
| System Impact | table `utm_medium` in service `portal`; controller `services/portal/controllers/utm_medium.js` |

### WS-12: UTM Source [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-12 |
| Requirement Name | UTM Source |
| Module | Website / DocType UTM Source |
| Priority | P1 |
| Actor | System Manager, Marketing Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/utm_source.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\utm_source\utm_source.py` — 1 class members, 0 module functions; lifecycle hooks pending port: before_save |
| Description | The system shall maintain UTM Source records in the Website module. Each record shall be named per rule `prompt`. Business logic hooks executed on the document pipeline: autoname. Data model: 2 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a valid UTM Source, WHEN saved, THEN it is persisted and readable via /api/resource/UTM Source |
| System Impact | table `utm_source` in service `portal`; controller `services/portal/controllers/utm_source.js` |

### WS-13: Web Form [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-13 |
| Requirement Name | Web Form |
| Module | Website / DocType Web Form |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/web_form.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\web_form\web_form.py` — 36 class members, 25 module functions; lifecycle hooks pending port: after_insert, onload, on_update; whitelisted: get_list_data |
| Description | The system shall maintain Web Form records in the Website module. Required fields: `title` (Title). References: `doc_type` → DocType; `module` → Module Def; `print_format` → Print Format; `website_sidebar` → Website Sidebar. Child tables: `web_form_fields` (Web Form Field); `list_columns` (Web Form List Column). Flags: `is_standard`, `published`, `created_new_doctype`, `login_required`, `allow_edit`, `allow_multiple`, `allow_delete`, `allow_print`, `allow_comments`, `show_attachments`, `allow_incomplete`, `show_sidebar`, `apply_document_permissions`, `show_list`, `anonymous`, `hide_navbar`, `hide_footer`, `key_required`. The system shall reject the record with `DocType is required` when the rule fails. The system shall reject the record with `Title is required` when the rule fails. The system shall reject the record with `Web form field rows need fieldname` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 66 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Web Form, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Web Form violating the rule, WHEN it is saved, THEN the system blocks with "DocType is required"<br>- GIVEN a Web Form violating the rule, WHEN it is saved, THEN the system blocks with "Title is required"<br>- GIVEN a Web Form violating the rule, WHEN it is saved, THEN the system blocks with "Web form field rows need fieldname" |
| System Impact | table `web_form` in service `portal`; controller `services/portal/controllers/web_form.js` |

### WS-14: Web Form Request [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-14 |
| Requirement Name | Web Form Request |
| Module | Website / DocType Web Form Request |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/web_form_request.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\web_form_request\web_form_request.py` — 8 class members, 14 module functions; lifecycle hooks pending port: before_insert; whitelisted: create_for_document, get_requests_for_document |
| Description | The system shall maintain Web Form Request records in the Website module. Required fields: `web_form` (Web Form). References: `web_form` → Web Form. Child tables: `references` (Dynamic Link). The system shall reject the record with `Web Form is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Web Form Request, WHEN required fields (web_form) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Web Form Request violating the rule, WHEN it is saved, THEN the system blocks with "Web Form is required" |
| System Impact | table `web_form_request` in service `portal`; controller `services/portal/controllers/web_form_request.js` |

### WS-15: Web Page [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-15 |
| Requirement Name | Web Page |
| Module | Website / DocType Web Page |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/web_page.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\web_page\web_page.py` — 10 class members, 4 module functions |
| Description | The system shall maintain Web Page records in the Website module. Required fields: `title` (Title). References: `slideshow` → Website Slideshow; `website_sidebar` → Website Sidebar; `module` → Module Def. Child tables: `page_blocks` (Web Page Block). Flags: `published`, `show_title`, `insert_style`, `show_sidebar`, `enable_comments`, `dynamic_template`, `full_width`, `dynamic_route`. The system shall reject the record with `Title is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 45 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Web Page, WHEN required fields (title) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Web Page violating the rule, WHEN it is saved, THEN the system blocks with "Title is required" |
| System Impact | table `web_page` in service `portal`; controller `services/portal/controllers/web_page.js` |

### WS-16: Web Page View [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-16 |
| Requirement Name | Web Page View |
| Module | Website / DocType Web Page View |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/web_page_view.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\web_page_view\web_page_view.py` — 1 class members, 4 module functions |
| Description | The system shall maintain Web Page View records in the Website module. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a valid Web Page View, WHEN saved, THEN it is persisted and readable via /api/resource/Web Page View |
| System Impact | table `web_page_view` in service `portal`; controller `services/portal/controllers/web_page_view.js` |

### WS-17: Web Template [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-17 |
| Requirement Name | Web Template |
| Module | Website / DocType Web Template |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/web_template.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\web_template\web_template.py` — 11 class members, 0 module functions; lifecycle hooks pending port: before_save, on_update, on_trash |
| Description | The system shall maintain Web Template records in the Website module. Each record shall be named per rule `Prompt`. References: `module` → Module Def. Child tables: `fields` (Web Template Field). Flags: `standard`. The system shall reject the record with `Name required` when the rule fails. The system shall reject the record with `Template fields need fieldname + fieldtype` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a Web Template violating the rule, WHEN it is saved, THEN the system blocks with "Name required"<br>- GIVEN a Web Template violating the rule, WHEN it is saved, THEN the system blocks with "Template fields need fieldname + fieldtype" |
| System Impact | table `web_template` in service `portal`; controller `services/portal/controllers/web_template.js` |

### WS-18: Website Route Meta [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-18 |
| Requirement Name | Website Route Meta |
| Module | Website / DocType Website Route Meta |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/website_route_meta.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\website_route_meta\website_route_meta.py` — 2 class members, 0 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Website Route Meta records in the Website module. Each record shall be named per rule `Prompt`. Required fields: `meta_tags` (Meta Tags). Child tables: `meta_tags` (Website Meta Tag). The system shall reject the record with `Route required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Website Route Meta, WHEN required fields (meta_tags) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Website Route Meta violating the rule, WHEN it is saved, THEN the system blocks with "Route required" |
| System Impact | table `website_route_meta` in service `portal`; controller `services/portal/controllers/website_route_meta.js` |

### WS-19: Website Script [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-19 |
| Requirement Name | Website Script |
| Module | Website / DocType Website Script |
| Priority | P2 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/website_script.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\website_script\website_script.py` — 1 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Website Script records in the Website module. The system shall reject the record with `Script or CSS required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a Website Script violating the rule, WHEN it is saved, THEN the system blocks with "Script or CSS required" |
| System Impact | table `website_script` in service `portal`; controller `services/portal/controllers/website_script.js` |

### WS-20: Website Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-20 |
| Requirement Name | Website Settings |
| Module | Website / DocType Website Settings |
| Priority | P2 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/website_settings.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\website_settings\website_settings.py` — 9 class members, 7 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Website Settings records in the Website module. References: `website_theme` → Website Theme; `navbar_template` → Web Template; `footer_template` → Web Template. Child tables: `top_bar_items` (Top Bar Item); `footer_items` (Top Bar Item); `signup_roles` (Has Role); `route_redirects` (Website Route Redirect). Flags: `hide_footer_signup`, `disable_signup`, `enable_google_indexing`, `enable_view_tracking`, `hide_login`, `google_analytics_anonymize_ip`, `show_language_picker`, `show_account_deletion_link`, `show_footer_on_login`. The system shall reject the record with `Top bar rows need label` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 70 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a Website Settings violating the rule, WHEN it is saved, THEN the system blocks with "Top bar rows need label" |
| System Impact | table `website_settings` in service `portal`; controller `services/portal/controllers/website_settings.js` |

### WS-21: Website Sidebar [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-21 |
| Requirement Name | Website Sidebar |
| Module | Website / DocType Website Sidebar |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/website_sidebar.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\website_sidebar\website_sidebar.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Website Sidebar records in the Website module. Each record shall be named per rule `field:title`. Required fields: `title` (Title), `sidebar_items` (Sidebar Items). Child tables: `sidebar_items` (Website Sidebar Item). The system shall reject the record with `Title is required` when the rule fails. The system shall reject the record with `Sidebar rows need title` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 2 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Website Sidebar, WHEN required fields (title, sidebar_items) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Website Sidebar violating the rule, WHEN it is saved, THEN the system blocks with "Title is required"<br>- GIVEN a Website Sidebar violating the rule, WHEN it is saved, THEN the system blocks with "Sidebar rows need title" |
| System Impact | table `website_sidebar` in service `portal`; controller `services/portal/controllers/website_sidebar.js` |

### WS-22: Website Slideshow [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-22 |
| Requirement Name | Website Slideshow |
| Module | Website / DocType Website Slideshow |
| Priority | P1 |
| Actor | Website Manager |
| Source | ERPNext Website module — doctype spec `portal/doctypes/website_slideshow.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\website_slideshow\website_slideshow.py` — 3 class members, 1 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Website Slideshow records in the Website module. Each record shall be named per rule `field:slideshow_name`. Required fields: `slideshow_name` (Slideshow Name). Child tables: `slideshow_items` (Website Slideshow Item). The system shall reject the record with `Slideshow Name is required` when the rule fails. The system shall reject the record with `Slide rows need image` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Website Slideshow, WHEN required fields (slideshow_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Website Slideshow violating the rule, WHEN it is saved, THEN the system blocks with "Slideshow Name is required"<br>- GIVEN a Website Slideshow violating the rule, WHEN it is saved, THEN the system blocks with "Slide rows need image" |
| System Impact | table `website_slideshow` in service `portal`; controller `services/portal/controllers/website_slideshow.js` |

### WS-23: Website Theme [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | WS-23 |
| Requirement Name | Website Theme |
| Module | Website / DocType Website Theme |
| Priority | P1 |
| Actor | Website Manager, Administrator |
| Source | ERPNext Website module — doctype spec `portal/doctypes/website_theme.json` + ported controller |
| Python Source | `frappe\frappe\website\doctype\website_theme\website_theme.py` — 11 class members, 4 module functions; lifecycle hooks pending port: on_update, on_trash |
| Description | The system shall maintain Website Theme records in the Website module. Each record shall be named per rule `field:theme`. Required fields: `theme` (Theme), `module` (Module). References: `module` → Module Def; `primary_color` → Color; `text_color` → Color; `dark_color` → Color; `background_color` → Color; `light_color` → Color. Child tables: `ignored_apps` (Website Theme Ignore App). Flags: `custom`, `button_rounded_corners`, `button_shadows`, `button_gradients`. The system shall reject the record with `Theme name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 24 spec fields — see Data Model §Website. |
| Acceptance Criteria | - GIVEN a new Website Theme, WHEN required fields (theme, module) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Website Theme violating the rule, WHEN it is saved, THEN the system blocks with "Theme name is required" |
| System Impact | table `website_theme` in service `portal`; controller `services/portal/controllers/website_theme.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **About Us Team Member** (`about_us_team_member`) — child rows
- **Company History** (`company_history`) — child rows
- **Personal Data Deletion Step** (`personal_data_deletion_step`) — child rows
- **Social Link Settings** (`social_link_settings`) — child rows
- **Top Bar Item** (`top_bar_item`) — child rows
- **Web Form Field** (`web_form_field`) — child rows
- **Web Form List Column** (`web_form_list_column`) — child rows
- **Web Page Block** (`web_page_block`) — child rows
- **Web Template Field** (`web_template_field`) — child rows
- **Website Meta Tag** (`website_meta_tag`) — child rows
- **Website Route Redirect** (`website_route_redirect`) — child rows
- **Website Sidebar Item** (`website_sidebar_item`) — child rows
- **Website Slideshow Item** (`website_slideshow_item`) — child rows
- **Website Theme Ignore App** (`website_theme_ignore_app`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (1):

- Webpage Views

**Number Card** (1):

- Website Themes Available

**Report** (1):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Website Analytics | Script Report | Web Page View | .py script | System Manager, Website Manager | not ported |

**Sidebar** (1):

- Website

**Web Form** (2):

- Request Data
- Request for Account Deletion

**Web Template** (13):

- Cover Image
- Discussions
- Full Width Image
- Hero
- Markdown
- Primary Navbar
- Section with Cards
- Section with Collapsible Content
- Section with Features
- Section with Image
- Section with Testimonials
- Section with Videos
- Split Section with Image

**Website Theme** (1):

- Standard

**Workspace** (1):

- Website

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `website/dashboard_fixtures.py` | 3 | — |
| `website/path_resolver.py` | 7 | — |
| `website/router.py` | 14 | — |
| `website/serve.py` | 4 | — |
| `website/utils.py` | 32 | — |
