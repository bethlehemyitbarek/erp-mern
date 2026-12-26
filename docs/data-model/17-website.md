# SECTION 17: WEBSITE — Data Model

> ERPNext-MERN · 37 tables (23 standalone + 14 child)

17.1 about_us_settings

Description: About Us Settings — Settings for the About Us Page. Served by the `portal` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\about_us_settings\about_us_settings.py` (+ test file)
- class members (1): on_update [pending]
- module functions (1): get_args

Doc meta: `actions`=[] · `description`=Settings for the About Us Page · `document_type`=Other · `icon`=fa fa-group · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company_introduction | TEXT | Introduce your company to the website visitor. |
| company_history_heading | VARCHAR(140) | "Company History" |
| company_history | Table | Child rows → `company_history` |
| team_members_heading | VARCHAR(140) | "Team Members" or "Management" |
| team_members | Table | Child rows → `about_us_team_member` |
| footer | TEXT | More content for the bottom of the page. |
| page_title | VARCHAR(140) | Page Title |
| team_members_subtitle | TEXT | Team Members Subtitle |
| is_disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb0 | Section Break | Org History |
| sb1 | Section Break | Team Members |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_about_us_settings_name (name)

---

17.2 color

Description: Color — Website module document. Served by the `portal` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\color\color.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=Prompt · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| color | VARCHAR(20) NOT NULL | Color |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_color_name (name)

---

17.3 contact_us_settings

Description: Contact Us Settings — Settings for Contact Us Page. Served by the `portal` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\contact_us_settings\contact_us_settings.py` (+ test file)
- class members (1): on_update [pending]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `description`=Settings for Contact Us Page · `icon`=fa fa-cog · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `track_seen`=1

Permissions (1 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| forward_to_email | VARCHAR(140) | Send enquiries to this email address |
| heading | VARCHAR(140) | Default: "Contact Us" |
| introduction | TEXT | Introductory information for the Contact Us Page |
| query_options | TEXT | Contact options, like "Sales Query, Support Query" etc each on a new line or separated by commas. |
| address_title | VARCHAR(140) | Address Title {bold=1} |
| address_line1 | VARCHAR(140) | Address Line 1 |
| address_line2 | VARCHAR(140) | Address Line 2 |
| city | VARCHAR(140) | City |
| state | VARCHAR(140) | State/Province |
| pincode | VARCHAR(140) | Pincode |
| country | VARCHAR(140) | Country |
| phone | VARCHAR(140) | Phone |
| email_id | VARCHAR(140) | Email Id |
| skype | VARCHAR(140) | Skype |
| is_disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| send_acknowledgement_email | TINYINT(1) NOT NULL DEFAULT 0 | Send an acknowledgement email to the email address entered in the contact form.; default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| introduction_section | Section Break | Introduction |
| address | Section Break | Address |
| column_break_14 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contact_us_settings_name (name)

---

17.4 discussion_reply

Description: Discussion Reply — Website module document. Served by the `portal` microservice. Naming: REPLY.####. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\discussion_reply\discussion_reply.py` (+ test file)
- class members (4): validate [ported], on_update [pending], after_insert [pending], after_delete [method (not ported)]
- whitelisted server methods (1): delete_message

Doc meta: `actions`=[] · `autoname`=REPLY.#### · `documentation`=https://docs.frappe.io/framework/user/en/discussions · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression (old style) · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| reply | TEXT | Reply |
| topic | VARCHAR(140) | FK → discussion_topic {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_discussion_reply_name (name)
- INDEX ix_discussion_reply_topic (name, topic)

---

17.5 discussion_topic

Description: Discussion Topic — Website module document. Served by the `portal` microservice. Naming: TOPIC.####. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\discussion_topic\discussion_topic.py` (+ test file)
- whitelisted server methods (1): submit_discussion
- module functions (1): save_message

Doc meta: `actions`=[] · `autoname`=TOPIC.#### · `documentation`=https://docs.frappe.io/framework/user/en/discussions · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=title · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) | Title |
| reference_doctype | VARCHAR(140) | FK → doctype {in_standard_filter=1} |
| reference_docname | VARCHAR(140) | FK via reference_doctype {in_standard_filter=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_discussion_topic_name (name)
- INDEX ix_discussion_topic_reference_doctype (name, reference_doctype)

---

17.6 help_article

Description: Help Article — Website module document. Served by the `portal` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\help_article\help_article.py` (+ test file)
- class members (8): validate [ported], set_route [method (not ported)], on_update [pending], clear_cache [method (not ported)], update_category [method (not ported)], get_context [method (not ported)], get_parents [method (not ported)], _get [method (not ported)]
- module functions (4): get_level_class, get_sidebar_items, clear_knowledge_base_cache, add_feedback

Doc meta: `actions`=[] · `allow_guest_to_view`=1 · `allow_import`=1 · `has_web_view`=1 · `icon`=file-text · `index_web_pages_for_search`=1 · `is_published_field`=published · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | import | print | read | report | write |
|---|---|---|---|---|---|---|---|---|---|
| Knowledge Base Editor | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Knowledge Base Contributor | 1 |  |  |  |  |  | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {in_global_search=1} |
| category | VARCHAR(140) NOT NULL | FK → help_category {in_standard_filter=1} |
| published | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| author | VARCHAR(140) | default user_fullname |
| level | VARCHAR(140) | one of: Beginner, Intermediate, Expert |
| content | TEXT NOT NULL | Content {in_global_search=1} |
| likes | INT | Likes {read_only=1} |
| route | VARCHAR(140) | Route {in_global_search=1} |
| helpful | INT | default 0 {read_only=1} |
| not_helpful | INT | default 0 {read_only=1} |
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
| cb_00 | Column Break |  |
| section_break_cww5 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_help_article_name (name)
- INDEX ix_help_article_category (name, category)

---

17.7 help_category

Description: Help Category — Website module document. Served by the `portal` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\help_category\help_category.py` (+ test file)
- class members (5): before_insert [pending], autoname [pending], validate [ported], set_route [method (not ported)], clear_cache [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `icon`=list · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Knowledge Base Contributor |  |  |  |  |  |  |  |  |  | 1 |
| Knowledge Base Editor |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| category_name | VARCHAR(140) NOT NULL | Category Name |
| category_description | TEXT | Category Description |
| published | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| help_articles | INT | Help Articles {read_only=1} |
| route | VARCHAR(140) | Route |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_help_category_name (name)

---

17.8 personal_data_deletion_request

Description: Personal Data Deletion Request — Website module document. Served by the `portal` microservice. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\personal_data_deletion_request\personal_data_deletion_request.py` (+ test file)
- class members (24): __init__ [method (not ported)], autoname [pending], before_validate [pending], after_insert [pending], generate_url_for_confirmation [method (not ported)], disable_user [method (not ported)], send_verification_mail [method (not ported)], notify_system_managers [method (not ported)], validate_data_anonymization [method (not ported)], trigger_data_deletion [method (not ported)], anonymize_data [method (not ported)], notify_user_after_deletion [method (not ported)], add_deletion_steps [method (not ported)], delete_log_data [method (not ported)], redact_partial_match_data [method (not ported)], rename_documents [method (not ported)], redact_full_match_data [method (not ported)], generate_anonymization_dict [method (not ported)], redact_doc [method (not ported)], _anonymize_data [method (not ported)], set_step_status [method (not ported)], __set_anonymization_data [method (not ported)], __redact_partial_match_data [method (not ported)], put_on_hold [method (not ported)]
- module functions (6): process_data_deletion_request, remove_unverified_record, confirm_deletion, get_user_with_email, get_user_values, get_pattern

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/personal-data-deletion · `editable_grid`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email | VARCHAR(140) NOT NULL | Email {in_standard_filter=1} |
| status | VARCHAR(140) | one of: Pending Verification, Pending Approval, On Hold, Deleted; default Pending Verification {in_standard_filter=1; read_only=1} |
| anonymization_matrix | TEXT | Anonymization Matrix {read_only=1} |
| deletion_steps | Table | Child rows → `personal_data_deletion_step` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_personal_data_deletion_request_name (name)

---

17.9 personal_data_download_request

Description: Personal Data Download Request — Website module document. Served by the `portal` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\personal_data_download_request\personal_data_download_request.py` (+ test file)
- class members (4): as_dict [method (not ported)], insert [method (not ported)], after_insert [pending], generate_file_and_send_mail [method (not ported)]
- module functions (1): get_user_data

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/personal-data-download · `editable_grid`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| All |  |  |  |  |  | 1 |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) NOT NULL | FK → user {read_only=1} |
| user_name | VARCHAR(140) | User Name {fetch_from=user.full_name; read_only=1} |
| amended_from | VARCHAR(140) | FK → personal_data_download_request {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_personal_data_download_request_name (name)
- INDEX ix_personal_data_download_request_user (name, user)
- INDEX ix_personal_data_download_request_amended_from (name, amended_from)

---

17.10 utm_campaign

Description: UTM Campaign — Website module document. Served by the `portal` microservice. Naming: prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\utm_campaign\utm_campaign.py` (+ test file)
- class members (1): before_save [pending]

Doc meta: `actions`=[] · `autoname`=prompt · `default_view`=List · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Newsletter Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  |  |  |  |  |  |  |  | 1 |
| Marketing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| campaign_description | TEXT | Campaign Description (Optional) {allow_in_quick_entry=1; in_filter=1} |
| slug | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_utm_campaign_name (name)
- UNIQUE INDEX uq_utm_campaign_slug (slug)

---

17.11 utm_medium

Description: UTM Medium — Website module document. Served by the `portal` microservice. Naming: prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\utm_medium\utm_medium.py` (+ test file)
- class members (1): before_save [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=prompt · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `sort_field`=modified · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Marketing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  | 1 | 1 | 1 |  | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT | Description |
| slug | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_utm_medium_name (name)
- UNIQUE INDEX uq_utm_medium_slug (slug)

---

17.12 utm_source

Description: UTM Source — Website module document. Served by the `portal` microservice. Naming: prompt. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\utm_source\utm_source.py` (+ test file)
- class members (1): before_save [pending]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=prompt · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `quick_entry`=1 · `sort_field`=modified · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Marketing Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User |  |  | 1 | 1 | 1 |  | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | TEXT | Description |
| slug | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_utm_source_name (name)
- UNIQUE INDEX uq_utm_source_slug (slug)

---

17.13 web_form

Description: Web Form — Website module document. Served by the `portal` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_form\web_form.py` (+ test file)
- class members (36): validate [ported], after_insert [pending], onload [pending], get_invalid_links [method (not ported)], recreate_doctype [method (not ported)], set_access_flags [method (not ported)], clear_empty_introduction_text [method (not ported)], validate_guest_key_link_fields [method (not ported)], validate_fields [method (not ported)], warn_about_empty_pages [method (not ported)], get_empty_pages [method (not ported)], validate_hidden_and_mandatory [method (not ported)], raise_if_unpublished [method (not ported)], reset_field_parent [method (not ported)], on_update [pending], clear_cache [method (not ported)], get_context [method (not ported)], add_metatags [method (not ported)], load_translations [method (not ported)], load_list_data [method (not ported)], redirect_to [method (not ported)], get_user_response [method (not ported)], get_web_form_request [method (not ported)], load_form_data [method (not ported)], add_custom_context_and_script [method (not ported)], get_parents [method (not ported)], validate_submission [method (not ported)], validate_fields_on_doctype [method (not ported)], validate_user_permitted_links [method (not ported)], check_permitted_link [method (not ported)], validate_mandatory [method (not ported)], validate_data_field_options [method (not ported)], has_web_form_permission [method (not ported)], get_webform_attachments [method (not ported)], update_context_from_module [method (not ported)], get_field_df [method (not ported)]
- whitelisted server methods (1): get_list_data
- module functions (24): get_context, process_link_field, get_web_form_module, accept, delete, delete_multiple, check_webform_perm, get_web_form_filters, get_web_form_list, prepare_filters, get_list_context, get_list, get_dynamic_filters, get_form_data, get_web_form_list_fields, get_in_list_view_fields, get_table_multiselect_fields, is_guest_key_web_form, ensure_guest_key_link_doctype_allowed, has_link_option, get_link_options, get_permitted_link_values, is_empty_html, get_published_web_forms

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/user/en/web-form · `icon`=pencil · `is_published_field`=published · `links`=[{"link_doctype":"Web Form Request","link_fieldname":"web_form"}] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | read | report | share | write |
|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {no_copy=1} |
| route | VARCHAR(140) | unique |
| is_standard | TINYINT(1) NOT NULL DEFAULT 0 | Ship as files in the selected module.; default 0 {depends_on=eval:frappe.boot.developer_mode; no_copy=1} |
| published | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| doc_type | VARCHAR(140) | FK → doctype {in_standard_filter=1} |
| module | VARCHAR(140) | FK → module_def {mandatory_depends_on=eval:doc.is_standard && !doc.doc_type} |
| created_new_doctype | TINYINT(1) NOT NULL DEFAULT 0 | Set automatically when this Web Form creates its DocType. Only such Web Forms may keep adding fields to the DocType later.; default 0 {no_copy=1; read_only=1} |
| login_required | TINYINT(1) NOT NULL DEFAULT 0 | Shows respondent permissions and list settings.; default 0 {depends_on=eval:!doc.anonymous} |
| allow_edit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.login_required \|\| doc.key_required} |
| allow_multiple | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.login_required \|\| doc.key_required} |
| allow_delete | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.allow_multiple && (doc.login_required \|\| doc.key_required)} |
| allow_print | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=login_required} |
| print_format | VARCHAR(140) | FK → print_format {depends_on=allow_print} |
| allow_comments | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=login_required} |
| show_attachments | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=login_required} |
| allow_incomplete | TINYINT(1) NOT NULL DEFAULT 0 | Allow saving if mandatory fields are not filled; default 0 |
| introduction_text | TEXT | Description {ignore_xss_filter=1; placeholder=Add a short description to tell users what this form is for...} |
| web_form_fields | Table | Child rows → `web_form_field` |
| max_attachment_size | INT | Set size in MB |
| client_script | TEXT | For help see <a href="https://frappeframework.com/docs/user/en/guides/portal-development/web-forms" target="_blank" rel="noopener noreferrer">Client Script API and Examples</a> |
| button_label | VARCHAR(140) | default Save |
| success_message | TEXT | Message to be displayed on successful completion |
| success_url | VARCHAR(140) | Go to this URL after completing the form |
| show_sidebar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:!doc.anonymous} |
| breadcrumbs | TEXT | List as [{"label": _("Jobs"), "route":"jobs"}] {depends_on=eval: doc.show_list && (doc.login_required \|\| doc.key_required); max_height=140px} |
| custom_css | TEXT | For help see <a href="https://docs.frappe.io/framework/user/en/web-form/customization#custom-css" target="_blank" rel="noopener noreferrer">Web Form Custom CSS</a> |
| apply_document_permissions | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_list | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval: doc.login_required \|\| doc.key_required} |
| list_title | VARCHAR(140) | List title {depends_on=show_list} |
| list_columns | Table | Child rows → `web_form_list_column` {depends_on=show_list} |
| website_sidebar | VARCHAR(140) | FK → website_sidebar {depends_on=eval:doc.show_sidebar && !doc.anonymous} |
| success_title | VARCHAR(140) | Success title |
| banner_image | VARCHAR(500) | Banner Image |
| meta_title | VARCHAR(140) | Defaults to the form title. |
| meta_description | TEXT | Defaults to the first 140 characters of the introduction. |
| meta_image | VARCHAR(500) | Meta image |
| anonymous | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, all responses on the web form will be submitted anonymously; default 0 |
| condition_json | JSON | Condition JSON |
| hide_navbar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| hide_footer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| allowed_embedding_domains | TEXT | Specify the domains or origins that are permitted to embed this form. Enter one domain per line (e.g., https://example.com). If no domains are specified, the form can only be embedded on the same origin. |
| dynamic_filters_json | JSON | Dynamic Filters JSON {depends_on=show_list} |
| key_required | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the web form can only be used with a Key from a corresponding <b>Web Form Request</b>.; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (23) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| web_form_fields_section | Section Break | Fields |
| form_builder_tab | Tab Break | Form |
| form_builder | HTML | Form Builder |
| customization_tab | Tab Break | Customization |
| form_tab | Tab Break | Details |
| section_break_1 | Section Break |  |
| settings_tab | Tab Break | Settings |
| column_break_2 | Column Break |  |
| section_break_3 | Section Break | List Settings |
| section_break_4 | Section Break | Page Display |
| section_break_5 | Section Break | Respondent Permissions |
| section_break_6 | Section Break | Scripting / Style |
| meta_section | Section Break | Meta |
| column_break_khxs | Column Break |  |
| column_break_vdhm | Column Break |  |
| condition_description | HTML | Condition description |
| access_control_section | Section Break | Access Control |
| form_settings_section | Section Break | Submission |
| column_break_hhec | Column Break |  |
| dynamic_filters_label | HTML | Dynamic Filters label |
| column_break_responses | Column Break |  |
| column_break_page | Column Break |  |
| embedding_section | Section Break | Embedding |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_form_name (name)
- UNIQUE INDEX uq_web_form_route (route)
- INDEX ix_web_form_doc_type (name, doc_type)
- INDEX ix_web_form_module (name, module)
- INDEX ix_web_form_print_format (name, print_format)
- INDEX ix_web_form_website_sidebar (name, website_sidebar)

---

17.14 web_form_request

Description: Web Form Request — Website module document. Served by the `portal` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_form_request\web_form_request.py` (+ test file)
- class members (8): __init__ [method (not ported)], before_insert [pending], validate [ported], validate_key [method (not ported)], get_web_form_values [method (not ported)], get_doc_values [method (not ported)], has_reference [method (not ported)], find_reference [method (not ported)]
- whitelisted server methods (2): create_for_document, get_requests_for_document
- module functions (12): get_request_web_forms, get_request_forms_by_doctype, get_edit_url, is_expired, get_status, parse_json_object, validate_json_object, validate_web_form_values, validate_doc_values, validate_value_fields, get_web_form_request_query, get_web_form_request

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=hash · `documentation`=https://docs.frappe.io/framework/portal-web-form/web-form-request · `grid_page_length`=50 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `rows_threshold_for_grid_search`=20 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| web_form | VARCHAR(140) NOT NULL | FK → web_form {in_standard_filter=1; search_index=1} |
| key | VARCHAR(140) | unique {no_copy=1; read_only=1} |
| expires_on | DATETIME(6) | Expires On |
| web_form_values | TEXT | JSON object of values prefilled in the form, keyed by fieldname. The respondent can edit them. Example: <code>{"first_name": "Jane"}</code> |
| doc_values | TEXT | JSON object of values set on the document on submission, keyed by fieldname. Not prefilled in the form. Returned with the saved document. Example: <code>{"status": "Open"}</code> |
| references | Table | Child rows → `dynamic_link` {read_only=1} |
| first_used_on | DATETIME(6) | First Used On {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_zjyx | Column Break |  |
| section_break_muzz | Section Break |  |
| section_break_wlsa | Section Break |  |
| section_break_vjqn | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_form_request_name (name)
- INDEX ix_web_form_request_web_form (name, web_form)
- INDEX ix_web_form_request_web_form_search (web_form)
- UNIQUE INDEX uq_web_form_request_key (key)

---

17.15 web_page

Description: Web Page — Page to show on the website
. Served by the `portal` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_page\web_page.py` (+ test file)
- class members (10): validate [ported], get_context [method (not ported)], render_dynamic [method (not ported)], set_breadcrumbs [method (not ported)], set_title_and_header [method (not ported)], set_page_blocks [method (not ported)], add_hero [method (not ported)], check_for_redirect [method (not ported)], set_metatags [method (not ported)], validate_dates [method (not ported)]
- module functions (4): check_publish_status, get_web_blocks_html, extract_script_and_style_tags, get_dynamic_web_pages

Doc meta: `actions`=[] · `allow_guest_to_view`=1 · `allow_import`=1 · `description`=Page to show on the website
 · `document_type`=Document · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/web-page · `has_web_view`=1 · `icon`=fa fa-file-alt · `index_web_pages_for_search`=1 · `is_published_field`=published · `links`=[] · `make_attachments_public`=1 · `search_fields`=title · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=title · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | import | read | share | write |
|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title {in_global_search=1; no_copy=1} |
| route | VARCHAR(140) | unique {ignore_xss_filter=1; in_standard_filter=1} |
| slideshow | VARCHAR(140) | FK → website_slideshow {depends_on=eval:doc.content_type=='Slideshow'} |
| published | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {in_standard_filter=1} |
| show_title | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| start_date | DATETIME(6) | Start Date |
| end_date | DATETIME(6) | End Date |
| content_type | VARCHAR(140) | one of: Rich Text, Markdown, HTML, Page Builder, Slideshow; default Page Builder |
| main_section | TEXT | Main Section {depends_on=eval:doc.content_type==='Rich Text'; ignore_xss_filter=1; in_global_search=1} |
| main_section_md | TEXT | Main Section (Markdown) {depends_on=eval:doc.content_type==='Markdown'; ignore_xss_filter=1} |
| main_section_html | TEXT | Main Section (HTML) {depends_on=eval:doc.content_type==='HTML'; ignore_xss_filter=1} |
| javascript | TEXT | Javascript |
| insert_style | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| text_align | VARCHAR(140) | one of: Left, Center, Right |
| css | TEXT | CSS {depends_on=insert_style} |
| show_sidebar | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| website_sidebar | VARCHAR(140) | FK → website_sidebar |
| enable_comments | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| idx | INT | 0 is highest |
| header | TEXT | HTML for header section. Optional |
| breadcrumbs | TEXT | List as [{"label": _("Jobs"), "route":"jobs"}] |
| dynamic_template | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| page_blocks | Table | Child rows → `web_page_block` {depends_on=eval:doc.content_type=='Page Builder'} |
| full_width | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| meta_title | VARCHAR(140) | Title |
| meta_description | TEXT | Description |
| meta_image | VARCHAR(500) | Image |
| dynamic_route | TINYINT(1) NOT NULL DEFAULT 0 | Map route parameters into form variables. Example <code>/project/&lt;name&gt;</code>; default 0 |
| context_script | TEXT | <p>Set context before rendering a template. Example:</p><p> </p><div><pre><code> context.project = frappe.get_doc("Project", frappe.form_dict.name) </code></pre></div> |
| module | VARCHAR(140) | FK → module_def |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (15) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_title | Tab Break | Content |
| cb1 | Column Break |  |
| sb1 | Section Break | Content |
| custom_javascript | Section Break | Script |
| custom_css | Tab Break | Style |
| settings | Tab Break | Settings |
| section_break_17 | Section Break | Sidebar and Comments |
| column_break_20 | Column Break |  |
| sb2 | Section Break | Header and Breadcrumbs |
| set_meta_tags | Button | Add Custom Tags |
| metatags_section | Section Break | Meta Tags |
| context_section | Section Break | Context |
| scripting_tab | Tab Break | Scripting |
| publishing_dates_section | Section Break | Publishing Dates |
| column_break_30 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_page_name (name)
- UNIQUE INDEX uq_web_page_route (route)
- INDEX ix_web_page_slideshow (name, slideshow)
- INDEX ix_web_page_website_sidebar (name, website_sidebar)
- INDEX ix_web_page_module (name, module)

---

17.16 web_page_view

Description: Web Page View — Website module document. Served by the `portal` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_page_view\web_page_view.py` (+ test file)
- class members (1): clear_old_logs [method (not ported)]
- module functions (4): _log_db, make_view_log, get_page_view_count, is_tracking_enabled

Doc meta: `actions`=[] · `allow_import`=1 · `editable_grid`=1 · `in_create`=1 · `is_virtual`=1 · `links`=[] · `quick_entry`=1 · `read_only`=1 · `row_format`=Compressed · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=path

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| path | VARCHAR(140) | Path {search_index=1; set_only_once=1} |
| referrer | VARCHAR(140) | Referrer {set_only_once=1} |
| browser | VARCHAR(140) | Browser {set_only_once=1} |
| browser_version | VARCHAR(140) | Browser Version {set_only_once=1} |
| is_unique | VARCHAR(140) | Is Unique |
| time_zone | VARCHAR(140) | Time Zone |
| user_agent | VARCHAR(140) | User Agent |
| visitor_id | VARCHAR(140) | Visitor ID {read_only=1; search_index=1} |
| source | VARCHAR(140) | Source {read_only=1} |
| campaign | VARCHAR(140) | Campaign {read_only=1} |
| medium | VARCHAR(140) | Medium {read_only=1} |
| content | VARCHAR(140) | Content {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_page_view_name (name)
- INDEX ix_web_page_view_path_search (path)
- INDEX ix_web_page_view_visitor_id_search (visitor_id)

---

17.17 web_template

Description: Web Template — Website module document. Served by the `portal` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_template\web_template.py` (+ test file)
- class members (11): validate [ported], before_save [pending], on_update [pending], on_trash [pending], export_to_files [method (not ported)], import_from_files [method (not ported)], create_template_file [method (not ported)], get_template_folder [method (not ported)], get_template_path [method (not ported)], get_template [method (not ported)], render [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `editable_grid`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | select |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Website Manager |  |  |  |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| template | TEXT | Template {depends_on=eval:!doc.standard} |
| fields | Table | Child rows → `web_template_field` |
| standard | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_standard_filter=1} |
| type | VARCHAR(140) | one of: Component, Section, Navbar, Footer; default Section {in_standard_filter=1} |
| module | VARCHAR(140) | FK → module_def {mandatory_depends_on=standard} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_template_name (name)
- INDEX ix_web_template_module (name, module)

---

17.18 website_route_meta

Description: Website Route Meta — Website module document. Served by the `portal` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_route_meta\website_route_meta.py` (+ test file)
- class members (2): autoname [pending], clear_cache [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/website-route-meta · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| meta_tags | Table | Child rows → `website_meta_tag` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_route_meta_name (name)

---

17.19 website_script

Description: Website Script — Script to attach to all web pages.. Served by the `portal` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_script\website_script.py`
- class members (1): on_update [pending]

Doc meta: `actions`=[] · `description`=Script to attach to all web pages. · `document_type`=Other · `icon`=fa fa-code · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| javascript | TEXT | Javascript |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_script_name (name)

---

17.20 website_settings

Description: Website Settings — Website module document. Served by the `portal` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_settings\website_settings.py` (+ test file)
- class members (9): validate [ported], validate_home_page [method (not ported)], validate_top_bar_items [method (not ported)], validate_footer_items [method (not ported)], validate_google_settings [method (not ported)], validate_redirects [method (not ported)], on_update [pending], clear_cache [method (not ported)], get_access_token [method (not ported)]
- module functions (7): get_website_settings, get_items, modify_header_footer_items, get_auto_account_deletion, get_signup_roles, add_signup_role, remove_signup_role

Doc meta: `actions`=[{"action":"frappe.sessions.clear","action_type":"Server Action","label":"Clear Cache"}] · `allow_bulk_edit`=1 · `document_type`=Other · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/website-settings · `icon`=fa fa-cog · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | email | print | read | share | write | permlevel |
|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 |  |
| All |  |  |  | 1 |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| home_page | VARCHAR(140) | Link that is the website home page. Standard Links (home, login, products, blog, about, contact) |
| title_prefix | VARCHAR(140) | Show title in browser window as "Prefix - title" |
| website_theme | VARCHAR(140) | FK → website_theme; default Standard |
| website_theme_image | VARCHAR(500) | Website Theme Image |
| website_theme_image_link | TEXT | Website Theme image link |
| banner_image | VARCHAR(500) | Select an image of approx width 150px with a transparent background for best results. |
| brand_html | TEXT | Brand is what appears on the top-left of the toolbar. If it is an image, make sure it has a transparent background and use the &lt;img /&gt; tag. Keep size as 200px x 30px |
| top_bar_items | Table | Child rows → `top_bar_item` |
| banner_html | TEXT | Banner is above the Top Menu Bar. |
| copyright | VARCHAR(140) | Copyright |
| address | TEXT | Address and other legal information you may want to put in the footer. {max_height=8rem} |
| footer_items | Table | Child rows → `top_bar_item` |
| hide_footer_signup | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| google_analytics_id | VARCHAR(140) | Google Analytics ID |
| favicon | VARCHAR(500) | An icon file with .ico extension. Should be 16 x 16 px. Generated using a favicon generator. [favicon-generator.org] |
| subdomain | TEXT | Sub-domain provided by erpnext.com {read_only=1} |
| disable_signup | TINYINT(1) NOT NULL DEFAULT 0 | New users will have to be manually registered by system managers.; default 1 |
| signup_roles | Table | Child rows → `has_role` |
| head_html | TEXT | Added HTML in the &lt;head&gt; section of the web page, primarily used for website verification and SEO |
| robots_txt | TEXT | Robots.txt |
| route_redirects | Table | Child rows → `website_route_redirect` {allow_bulk_edit=1} |
| enable_google_indexing | TINYINT(1) NOT NULL DEFAULT 0 | To use Google Indexing, enable <a href="/desk/google-settings" rel="noopener noreferrer">Google Settings</a>.; default 0 |
| indexing_refresh_token | VARCHAR(140) | This is now deprecated, please use the `indexing_refresh_token_secret` field instead. {read_only=1} |
| indexing_refresh_token_secret | VARCHAR(255) | Indexing refresh token {read_only=1} |
| indexing_authorization_code | VARCHAR(140) | Indexing authorization code {read_only=1} |
| enable_view_tracking | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| footer_logo | VARCHAR(500) | Footer Logo |
| call_to_action | VARCHAR(140) | Call To Action |
| call_to_action_url | VARCHAR(140) | Call To Action URL |
| hide_login | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| navbar_template | VARCHAR(140) | FK → web_template |
| navbar_template_values | TEXT | Navbar Template Values |
| footer_template | VARCHAR(140) | FK → web_template |
| footer_template_values | TEXT | Footer Template Values |
| google_analytics_anonymize_ip | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| show_language_picker | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| app_name | VARCHAR(140) | default Frappe |
| app_logo | VARCHAR(500) | App Logo |
| show_account_deletion_link | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| auto_account_deletion | INT | default 72 |
| footer_powered | TEXT | Footer "Powered By" {max_height=2rem} |
| splash_image | VARCHAR(500) | Splash Image |
| show_footer_on_login | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| max_signups_per_minute | INT | default 500 {depends_on=eval: !doc.disable_signup} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (26) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb0 | Section Break | Landing Page |
| cb4 | Column Break |  |
| section_break_6 | Section Break | Theme |
| brand | Section Break | Brand |
| set_banner_from_image | Button | Set Banner from Image |
| top_bar | Section Break | Navbar |
| banner | Section Break | Banner |
| footer | Section Break | Footer Items |
| integrations | Tab Break | Integrations |
| column_break_17 | Column Break |  |
| misc_section | Section Break | Login Page |
| section_break_38 | Tab Break | Header, Robots |
| authorize_api_indexing_access | Button | Authorize API Indexing  Access |
| edit_navbar_template_values | Button | Edit Values |
| edit_footer_template_values | Button | Edit Values |
| navbar_template_section | Section Break | Navbar Template |
| account_deletion_settings_section | Section Break | Account Deletion Settings |
| home_tab | Tab Break | Home |
| navbar_tab | Tab Break | Navbar |
| footer_tab | Tab Break | Footer |
| footer_details_section | Section Break | Footer Details |
| column_break_37 | Column Break |  |
| custom_footer_section | Section Break | Custom Footer |
| redirects_tab | Tab Break | Redirects |
| column_break_9 | Column Break |  |
| analytics_section | Section Break | Analytics |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_settings_name (name)
- INDEX ix_website_settings_website_theme (name, website_theme)
- INDEX ix_website_settings_navbar_template (name, navbar_template)
- INDEX ix_website_settings_footer_template (name, footer_template)

---

17.21 website_sidebar

Description: Website Sidebar — Website module document. Served by the `portal` microservice. Naming: field:title. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_sidebar\website_sidebar.py` (+ test file)
- class members (1): get_items [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:title · `document_type`=Document · `editable_grid`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | unique |
| sidebar_items | Table | Child rows → `website_sidebar_item` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_sidebar_name (name)
- UNIQUE INDEX uq_website_sidebar_title (title)

---

17.22 website_slideshow

Description: Website Slideshow — Slideshow like display for the website. Served by the `portal` microservice. Naming: field:slideshow_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_slideshow\website_slideshow.py` (+ test file)
- class members (3): validate [ported], on_update [pending], validate_images [method (not ported)]
- module functions (1): get_slideshow

Doc meta: `actions`=[] · `autoname`=field:slideshow_name · `description`=Slideshow like display for the website · `document_type`=Document · `icon`=fa fa-play · `links`=[] · `max_attachments`=10 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| slideshow_name | VARCHAR(140) NOT NULL | unique |
| slideshow_items | Table | Child rows → `website_slideshow_item` {depends_on=eval:!doc.__islocal} |
| header | TEXT | This goes above the slideshow. {depends_on=eval:!doc.__islocal} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb0 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_slideshow_name (name)
- UNIQUE INDEX uq_website_slideshow_slideshow_name (slideshow_name)

---

17.23 website_theme

Description: Website Theme — Website module document. Served by the `portal` microservice. Naming: field:theme. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_theme\website_theme.py` (+ test file)
- class members (11): validate [ported], on_update [pending], is_standard_and_not_valid_user [method (not ported)], on_trash [pending], validate_if_customizable [method (not ported)], export_doc [method (not ported)], clear_cache_if_current_theme [method (not ported)], generate_bootstrap_theme [method (not ported)], delete_old_theme_files [method (not ported)], set_as_default [method (not ported)], get_apps [method (not ported)]
- module functions (4): get_active_theme, get_scss, get_scss_paths, after_migrate

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=field:theme · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/website-theme · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | read | write | export | import |
|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 |  |  |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| theme | VARCHAR(140) NOT NULL | unique |
| module | VARCHAR(140) NOT NULL | FK → module_def; default Website |
| custom | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| theme_scss | TEXT | Theme {read_only=1} |
| theme_url | VARCHAR(140) | Theme URL {read_only=1} |
| js | TEXT | JavaScript |
| google_font | VARCHAR(140) | Google Font |
| font_size | VARCHAR(140) | Font Size |
| primary_color | VARCHAR(140) | FK → color |
| text_color | VARCHAR(140) | FK → color |
| dark_color | VARCHAR(140) | FK → color |
| background_color | VARCHAR(140) | FK → color |
| custom_scss | TEXT | Custom SCSS |
| light_color | VARCHAR(140) | FK → color |
| font_properties | VARCHAR(140) | default wght@300;400;500;600;700;800 |
| button_rounded_corners | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| button_shadows | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| button_gradients | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| custom_overrides | TEXT | Custom Overrides |
| ignored_apps | Table | Child rows → `website_theme_ignore_app` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| custom_js_section | Tab Break | Script |
| bootstrap_theme_section | Tab Break | Theme Configuration |
| stylesheet_section | Tab Break | Stylesheet |
| column_break_11 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_theme_name (name)
- UNIQUE INDEX uq_website_theme_theme (theme)
- INDEX ix_website_theme_module (name, module)
- INDEX ix_website_theme_primary_color (name, primary_color)
- INDEX ix_website_theme_text_color (name, text_color)
- INDEX ix_website_theme_dark_color (name, dark_color)
- INDEX ix_website_theme_background_color (name, background_color)
- INDEX ix_website_theme_light_color (name, light_color)

---

## Child Tables

17.24 about_us_team_member

Description: About Us Team Member — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\about_us_team_member\about_us_team_member.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| full_name | VARCHAR(140) NOT NULL | Full Name {width=150px} |
| image_link | VARCHAR(500) | Image Link {width=150px} |
| bio | TEXT NOT NULL | Bio {width=200px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_about_us_team_member_name (name)

---

17.25 company_history

Description: Company History — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\company_history\company_history.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| year | VARCHAR(140) | Year |
| highlight | TEXT | Highlight {print_width=300px; width=300px} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_company_history_name (name)

---

17.26 personal_data_deletion_step

Description: Personal Data Deletion Step — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\personal_data_deletion_step\personal_data_deletion_step.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| document_type | VARCHAR(140) NOT NULL | Document Type {allow_in_quick_entry=1; read_only=1} |
| status | VARCHAR(140) | one of: Pending, Deleted {in_preview=1; read_only=1} |
| partial | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_preview=1; read_only=1} |
| fields | TEXT | Fields {read_only=1} |
| filtered_by | VARCHAR(140) | Filtered By {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_personal_data_deletion_step_name (name)

---

17.27 social_link_settings

Description: Social Link Settings — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\social_link_settings\social_link_settings.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| social_link_type | VARCHAR(140) | one of: , facebook, linkedin, twitter, email |
| color | VARCHAR(20) | Color |
| background_color | VARCHAR(20) | Background Color |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_social_link_settings_name (name)

---

17.28 top_bar_item

Description: Top Bar Item — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\top_bar_item\top_bar_item.py`

Doc meta: `actions`=[] · `document_type`=Other · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) NOT NULL | Label {print_width=120px; width=120px} |
| parent_label | VARCHAR(140) | If you set this, this Item will come in a drop-down under the selected parent. |
| url | VARCHAR(140) | Link to the page you want to open. Leave blank if you want to make it a group parent. {print_width=200px; width=200px} |
| right | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| open_in_new_tab | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.url} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_top_bar_item_name (name)

---

17.29 web_form_field

Description: Web Form Field — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_form_field\web_form_field.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) | Field |
| fieldtype | VARCHAR(140) | one of: Autocomplete, Attach, Attach Image, Barcode, Check, Code, Color, Column Break, Currency, Data, Date, Datetime, Duration, Dynamic Link, Float, Geolocation, Heading, HTML, HTML Editor, Icon, Image, Int, JSON, Link, Long Text, Markdown Editor, Page Break, Password, Percent, Phone, Read Only, Rating, Section Break, Select, Signature, Small Text, Table, Table MultiSelect, Text, Text Editor, Time |
| label | VARCHAR(140) | Custom Label |
| allow_read_on_all_link_options | TINYINT(1) NOT NULL DEFAULT 0 | Show all records, not only the ones the user created.; default 0 {depends_on=eval:['Link', 'Table', 'Table MultiSelect'].includes(doc.fieldtype) && parent.login_required} |
| apply_user_permissions | TINYINT(1) NOT NULL DEFAULT 0 | Only show and accept records allowed by the user's User Permissions.; default 0 {depends_on=eval:['Link', 'Table', 'Table MultiSelect'].includes(doc.fieldtype) && parent.login_required} |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| depends_on | TEXT | Display Depends On |
| read_only | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| show_in_filter | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| hidden | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| options | TEXT | Options |
| max_length | INT | Max Length |
| max_value | INT | Max Value {depends_on=eval:doc.fieldtype=='Int'} |
| description | TEXT | Description |
| default | VARCHAR(140) | Default |
| mandatory_depends_on | TEXT | Mandatory Depends On |
| read_only_depends_on | TEXT | Read Only Depends On |
| precision | VARCHAR(140) | one of: , 0, 1, 2, 3, 4, 5, 6, 7, 8, 9; Set non-standard precision for a Float or Currency field {depends_on=eval:in_list(["Float", "Currency", "Percent"], doc.fieldtype)} |
| placeholder | VARCHAR(140) | Placeholder |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| section_break_6 | Section Break |  |
| column_break_8 | Column Break |  |
| property_depends_on_section | Section Break | Property Depends On |
| column_break_16 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_form_field_name (name)

---

17.30 web_form_list_column

Description: Web Form List Column — child table rows embedded in parent documents. Served by the `portal` microservice. Naming: autoincrement.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_form_list_column\web_form_list_column.py`

Doc meta: `actions`=[] · `autoname`=autoincrement · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `naming_rule`=Autoincrement · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Field |
| label | VARCHAR(140) | Custom Label |
| fieldtype | VARCHAR(140) | Fieldtype {read_only=1} |
| options | TEXT | Options |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_form_list_column_name (name)

---

17.31 web_page_block

Description: Web Page Block — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_page_block\web_page_block.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| web_template | VARCHAR(140) | FK → web_template |
| web_template_values | TEXT | Web Template Values |
| css_class | TEXT | CSS Class |
| add_shade | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| add_container | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| hide_block | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| add_top_padding | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| add_bottom_padding | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| add_border_at_top | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| add_border_at_bottom | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| add_background_image | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| background_image | VARCHAR(500) | Background Image {depends_on=add_background_image} |
| section_id | VARCHAR(140) | IDs must contain only alphanumeric characters, not contain spaces, and should be unique. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| edit_values | Button | Edit Values |
| column_break_5 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_page_block_name (name)
- INDEX ix_web_page_block_web_template (name, web_template)

---

17.32 web_template_field

Description: Web Template Field — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\web_template_field\web_template_field.py` (+ test file)

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| label | VARCHAR(140) NOT NULL | Label |
| fieldname | VARCHAR(140) | Fieldname |
| fieldtype | VARCHAR(140) NOT NULL | one of: Attach Image, Check, Data, Int, Link, Select, Small Text, Text, Markdown Editor, Section Break, Column Break, Table Break; default Data |
| reqd | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| options | TEXT | Options |
| default | TEXT | Default |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_web_template_field_name (name)

---

17.33 website_meta_tag

Description: Website Meta Tag — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_meta_tag\website_meta_tag.py`
- class members (3): get_content [method (not ported)], get_meta_dict [method (not ported)], set_in_context [method (not ported)]

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | VARCHAR(140) NOT NULL | Key |
| value | TEXT NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_meta_tag_name (name)

---

17.34 website_route_redirect

Description: Website Route Redirect — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_route_redirect\website_route_redirect.py`

Doc meta: `actions`=[] · `grid_page_length`=50 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| source | TEXT NOT NULL | Source |
| target | TEXT NOT NULL | Target |
| redirect_http_status | VARCHAR(140) | one of: 301, 302, 307, 308; default 301 |
| forward_query_parameters | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_mzuh | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_route_redirect_name (name)

---

17.35 website_sidebar_item

Description: Website Sidebar Item — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_sidebar_item\website_sidebar_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| title | VARCHAR(140) NOT NULL | Title |
| route | VARCHAR(140) | Route |
| group | VARCHAR(140) | Group |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_sidebar_item_name (name)

---

17.36 website_slideshow_item

Description: Website Slideshow Item — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_slideshow_item\website_slideshow_item.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `max_attachments`=10 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| image | VARCHAR(500) | Image |
| heading | VARCHAR(140) | Heading {print_width=200px; width=200px} |
| description | TEXT | Description {print_width=200px; width=200px} |
| url | VARCHAR(140) | URL to go to on clicking the slideshow image |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_slideshow_item_name (name)

---

17.37 website_theme_ignore_app

Description: Website Theme Ignore App — child table rows embedded in parent documents. Served by the `portal` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\website\doctype\website_theme_ignore_app\website_theme_ignore_app.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| app | VARCHAR(140) NOT NULL | App |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_website_theme_ignore_app_name (name)

---
