# SECTION 18: INTEGRATIONS — Data Model

> ERPNext-MERN · 24 tables (18 standalone + 6 child)

18.1 connected_app

Description: Connected App — Integrations module document. Served by the `identity` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\connected_app\connected_app.py` (+ test file)
- class members (10): get_openid_configuration [method (not ported)], validate [ported], get_oauth2_session [method (not ported)], initiate_web_application_flow [method (not ported)], get_user_token [method (not ported)], get_token_cache [method (not ported)], get_scopes [method (not ported)], get_query_params [method (not ported)], get_active_token [method (not ported)], get_backend_app_token [method (not ported)]
- whitelisted server methods (1): has_token
- module functions (2): callback, delete_token_cache

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/user/en/guides/app-development/connected-app · `editable_grid`=1 · `links`=[{"link_doctype":"Token Cache","link_fieldname":"connected_app"}] · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=provider_name · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| provider_name | VARCHAR(140) NOT NULL | Provider Name |
| openid_configuration | VARCHAR(140) | OpenID Configuration |
| client_id | VARCHAR(140) | Client Id {mandatory_depends_on=eval:doc.redirect_uri} |
| redirect_uri | VARCHAR(140) | Redirect URI {read_only=1} |
| client_secret | VARCHAR(255) | Client Secret |
| scopes | Table | Child rows → `oauth_scope` |
| authorization_uri | TEXT | Authorization URI {mandatory_depends_on=eval:doc.redirect_uri} |
| token_uri | VARCHAR(140) | Token URI {mandatory_depends_on=eval:doc.redirect_uri} |
| revocation_uri | VARCHAR(140) | Revocation URI |
| userinfo_uri | VARCHAR(140) | Userinfo URI |
| introspection_uri | VARCHAR(140) | Introspection URI |
| query_parameters | Table | Child rows → `query_parameters` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_00 | Column Break |  |
| sb_client_credentials_section | Section Break | Client Credentials |
| cb_01 | Column Break |  |
| sb_scope_section | Section Break | Scopes |
| sb_endpoints_section | Section Break | Endpoints |
| cb_02 | Column Break |  |
| section_break_18 | Section Break | Extra Parameters |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_connected_app_name (name)

---

18.2 geolocation_settings

Description: Geolocation Settings — Integrations module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\geolocation_settings\geolocation_settings.py` (+ test file)
- class members (1): validate [ported]
- whitelisted server methods (1): autocomplete

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/geolocation-field · `issingle`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| provider | VARCHAR(140) | one of: Geoapify, Nomatim, HERE {mandatory_depends_on=enable_address_autocompletion} |
| api_key | VARCHAR(255) | API Key {depends_on=eval: ["Geoapify", "HERE"].includes(doc.provider); mandatory_depends_on=eval: doc.enable_address_autocompletion && ["Geoapify", "HERE"].includes(doc.provider)} |
| enable_address_autocompletion | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| base_url | VARCHAR(140) | Base URL {depends_on=eval: doc.provider === "Nomatim"; mandatory_depends_on=eval: doc.provider === "Nomatim" && doc.enable_address_autocompletion} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_geolocation_settings_name (name)

---

18.3 google_calendar

Description: Google Calendar — Integrations module document. Served by the `integrations` microservice. Naming: field:calendar_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\google_calendar\google_calendar.py` (+ test file)
- class members (2): validate [ported], get_access_token [method (not ported)]
- whitelisted server methods (2): authorize_access, sync
- module functions (20): get_authentication_url, google_callback, get_google_calendar_object, check_google_calendar, sync_events_from_google_calendar, insert_event_to_calendar, update_participants_in_event, update_event_in_calendar, insert_event_in_google_calendar, update_event_in_google_calendar, delete_event_from_google_calendar, parse_google_calendar_date, google_calendar_to_repeat_on, format_date_according_to_google_calendar, parse_google_calendar_recurrence_rule, repeat_on_to_google_calendar_recurrence_rule, get_week_number, get_recurrence_parameters, get_conference_data, get_attendees

Doc meta: `actions`=[] · `autoname`=field:calendar_name · `documentation`=https://docs.frappe.io/framework/user/en/guides/integration/google_calendar · `editable_grid`=1 · `links`=[] · `naming_rule`=By fieldname · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| user | VARCHAR(140) NOT NULL | FK → user |
| calendar_name | VARCHAR(140) NOT NULL | The name that will appear in Google Calendar; unique |
| refresh_token | VARCHAR(255) | Refresh Token |
| authorization_code | VARCHAR(255) | Authorization Code |
| next_sync_token | VARCHAR(255) | Next Sync Token |
| google_calendar_id | VARCHAR(140) | Google Calendar ID {read_only=1} |
| pull_from_google_calendar | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| sync_as_public | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| push_to_google_calendar | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break | Google Calendar |
| section_break_3 | Section Break |  |
| authorize_google_calendar_access | Button | Authorize Google Calendar Access |
| sb_01 | Section Break | Sync |
| cb_01 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_google_calendar_name (name)
- INDEX ix_google_calendar_user (name, user)
- UNIQUE INDEX uq_google_calendar_calendar_name (calendar_name)

---

18.4 google_contacts

Description: Google Contacts — Integrations module document. Served by the `integrations` microservice. Naming: format:GC-{email_id}. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\google_contacts\google_contacts.py` (+ test file)
- class members (2): validate [ported], get_access_token [method (not ported)]
- whitelisted server methods (2): authorize_access, sync
- module functions (5): get_google_contacts_object, sync_contacts_from_google_contacts, insert_contacts_to_google_contacts, update_contacts_to_google_contacts, get_indexed_value

Doc meta: `actions`=[] · `autoname`=format:GC-{email_id} · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/google_contacts · `links`=[] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | print | read | share | write | if_owner |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Desk User | 1 | 1 |  |  | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| authorization_code | VARCHAR(255) | Authorization Code |
| refresh_token | VARCHAR(255) | Refresh Token |
| last_sync_on | DATETIME(6) | Last Sync On {read_only=1} |
| email_id | VARCHAR(140) NOT NULL | Email Address whose Google Contacts are to be synced. |
| next_sync_token | VARCHAR(255) | Next Sync Token |
| pull_from_google_contacts | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| push_to_google_contacts | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break | Google Contacts |
| cb_00 | Column Break |  |
| authorize_google_contacts_access | Button | Authorize Google Contacts Access |
| sync | Section Break | Sync |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_google_contacts_name (name)

---

18.5 google_settings

Description: Google Settings — Integrations module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\google_settings\google_settings.py` (+ test file)
- class members (1): validate [ported]
- whitelisted server methods (1): get_file_picker_settings

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/google_settings · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| client_id | VARCHAR(140) | The Client ID obtained from the Google Cloud Console under <a href="https://console.cloud.google.com/apis/credentials"> "APIs &amp; Services" &gt; "Credentials" </a> {mandatory_depends_on=google_drive_picker_enabled} |
| client_secret | VARCHAR(255) | Client Secret |
| api_key | VARCHAR(140) | The browser API key obtained from the Google Cloud Console under <a href="https://console.cloud.google.com/apis/credentials"> "APIs &amp; Services" &gt; "Credentials" </a> |
| app_id | VARCHAR(140) | The project number obtained from Google Cloud Console under <a href="https://console.cloud.google.com/iam-admin/settings"> "IAM &amp; Admin" &gt; "Settings" </a> {depends_on=google_drive_picker_enabled; mandatory_depends_on=google_drive_picker_enabled} |
| google_drive_picker_enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_00 | Section Break | OAuth Client ID |
| sb_01 | Section Break | API Key |
| section_break_7 | Section Break | Google Drive Picker |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_google_settings_name (name)

---

18.6 integration_request

Description: Integration Request — Integrations module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\integration_request\integration_request.py` (+ test file)
- class members (5): autoname [pending], clear_old_logs [method (not ported)], update_status [method (not ported)], handle_success [method (not ported)], handle_failure [method (not ported)]
- module functions (1): on_doctype_update

Doc meta: `actions`=[] · `editable_grid`=1 · `in_create`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=integration_request_service · `track_changes`=1

Permissions (1 rows):

| Role | delete | email | export | print | read | report | share |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| integration_request_service | VARCHAR(140) | Service {read_only=1} |
| status | VARCHAR(140) | one of: , Queued, Authorized, Completed, Cancelled, Failed; default Queued {in_standard_filter=1; read_only=1} |
| data | TEXT | Request Data {read_only=1} |
| output | TEXT | Output {read_only=1} |
| error | TEXT | Error {read_only=1} |
| reference_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| reference_docname | VARCHAR(140) | FK via reference_doctype {read_only=1} |
| is_remote_request | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| request_description | VARCHAR(140) | Request Description {read_only=1} |
| request_id | VARCHAR(140) | Request ID {read_only=1} |
| url | TEXT | URL {read_only=1} |
| request_headers | TEXT | Request Headers {read_only=1} |
| response_headers | TEXT | Response Headers {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| section_break_8 | Section Break |  |
| response_section | Section Break | Response |
| reference_section | Section Break | Reference |
| column_break_16 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_integration_request_name (name)
- INDEX ix_integration_request_reference_doctype (name, reference_doctype)

---

18.7 ldap_settings

Description: LDAP Settings — Integrations module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\ldap_settings\ldap_settings.py` (+ test file)
- class members (12): validate [ported], connect_to_ldap [method (not ported)], get_ldap_client_settings [method (not ported)], update_user_fields [method (not ported)], sync_roles [method (not ported)], create_or_update_user [method (not ported)], get_ldap_attributes [method (not ported)], fetch_ldap_groups [method (not ported)], authenticate [method (not ported)], reset_password [method (not ported)], email_change_breaks_login [method (not ported)], convert_ldap_entry_to_dict [method (not ported)]
- whitelisted server methods (1): reset_password
- module functions (1): login

Doc meta: `actions`=[] · `document_type`=System · `documentation`=https://docs.frappe.io/framework/user/en/integration/ldap-integration · `editable_grid`=1 · `in_create`=1 · `issingle`=1 · `links`=[] · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | share | write |
|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| ldap_server_url | VARCHAR(140) NOT NULL | LDAP Server Url |
| base_dn | VARCHAR(140) NOT NULL | Base Distinguished Name (DN) |
| password | VARCHAR(255) NOT NULL | Password for Base DN |
| default_role | VARCHAR(140) | FK → role {depends_on=eval: doc.default_user_type == "System User"; mandatory_depends_on=eval: doc.default_user_type == "System User"} |
| ldap_search_string | VARCHAR(140) NOT NULL | Must be enclosed in '()' and include '{0}', which is a placeholder for the user/login name. i.e. (&(objectclass=user)(uid={0})) |
| ldap_email_field | VARCHAR(140) NOT NULL | LDAP Email Field |
| ldap_username_field | VARCHAR(140) NOT NULL | LDAP Username Field |
| ldap_first_name_field | VARCHAR(140) NOT NULL | LDAP First Name Field |
| ldap_middle_name_field | VARCHAR(140) | LDAP Middle Name Field |
| ldap_last_name_field | VARCHAR(140) | LDAP Last Name Field |
| ldap_phone_field | VARCHAR(140) | LDAP Phone Field |
| ldap_mobile_field | VARCHAR(140) | LDAP Mobile Field |
| ssl_tls_mode | VARCHAR(140) | one of: Off, StartTLS; default Off |
| require_trusted_certificate | VARCHAR(140) NOT NULL | one of: No, Yes; default No |
| local_private_key_file | VARCHAR(140) | Path to private Key File |
| local_server_certificate_file | VARCHAR(140) | Path to Server Certificate |
| local_ca_certs_file | VARCHAR(140) | Path to CA Certs File |
| ldap_group_field | VARCHAR(140) | NOTE: This box is due for depreciation. Please re-setup LDAP to work with the newer settings |
| ldap_groups | Table | Child rows → `ldap_group_mapping` |
| ldap_group_member_attribute | VARCHAR(140) | string value, i.e. member |
| ldap_directory_server | VARCHAR(140) NOT NULL | one of: , Active Directory, OpenLDAP, Custom; Please select the LDAP Directory being used |
| ldap_group_objectclass | VARCHAR(140) | string value, i.e. group |
| ldap_custom_group_search | VARCHAR(140) | string value, i.e. {0} or uid={0},ou=users,dc=example,dc=com |
| ldap_search_path_user | VARCHAR(140) NOT NULL | Requires any valid fdn path. i.e. ou=users,dc=example,dc=com |
| ldap_search_path_group | VARCHAR(140) NOT NULL | Requires any valid fdn path. i.e. ou=groups,dc=example,dc=com |
| default_user_type | VARCHAR(140) NOT NULL | FK → user_type |
| do_not_create_new_user | TINYINT(1) NOT NULL DEFAULT 0 | Do not create new user if user with email does not exist in the system; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (15) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| ldap_security | Section Break | LDAP Security |
| ldap_group_mappings_section | Section Break | LDAP Group Mappings |
| ldap_server_settings_section | Section Break | LDAP Server Settings |
| ldap_auth_section | Section Break | LDAP Auth |
| column_break_8 | Column Break |  |
| ldap_search_and_paths_section | Section Break | LDAP Search and Paths |
| column_break_12 | Column Break |  |
| ldap_user_creation_and_mapping_section | Section Break | LDAP User Creation and Mapping |
| column_break_19 | Column Break |  |
| column_break_27 | Column Break |  |
| ldap_custom_settings_section | Section Break | LDAP Custom Settings |
| column_break_33 | Column Break |  |
| column_break_38 | Column Break |  |
| section_break_40 | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ldap_settings_name (name)
- INDEX ix_ldap_settings_default_role (name, default_role)
- INDEX ix_ldap_settings_default_user_type (name, default_user_type)

---

18.8 notification_webhook_url

Description: Notification Webhook URL — Integrations module document. Served by the `integrations` microservice. Naming: field:webhook_name. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\notification_webhook_url\notification_webhook_url.py` (+ test file)
- class members (7): __init__ [method (not ported)], doc_url [method (not ported)], build_data [method (not ported)], send [method (not ported)], get_error_messages [method (not ported)], validate [ported], send_test_message [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=field:webhook_name · `editable_grid`=1 · `icon`=webhook · `links`=[] · `naming_rule`=By fieldname · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| webhook_name | VARCHAR(140) NOT NULL | unique |
| webhook_url | TEXT NOT NULL | Webhook URL |
| service | VARCHAR(140) NOT NULL | one of: Google Chat, Matrix (Hookshot), Mattermost, Rocket.Chat, Slack, Teams, Discord, Ntfy, Raven; default Slack |
| show_document_link | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {allow_in_quick_entry=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_notification_webhook_url_name (name)
- UNIQUE INDEX uq_notification_webhook_url_webhook_name (webhook_name)

---

18.9 oauth_authorization_code

Description: OAuth Authorization Code — Integrations module document. Served by the `integrations` microservice. Naming: field:authorization_code. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_authorization_code\oauth_authorization_code.py` (+ test file)

Doc meta: `actions`=[] · `autoname`=field:authorization_code · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/oauth2 · `editable_grid`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | delete | email | export | print | read | report | share |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| client | VARCHAR(140) | FK → oauth_client {in_standard_filter=1; read_only=1} |
| user | VARCHAR(140) | FK → user {read_only=1} |
| scopes | TEXT | Scopes {read_only=1} |
| authorization_code | VARCHAR(140) | unique {read_only=1} |
| expiration_time | DATETIME(6) | Expiration time {read_only=1} |
| redirect_uri_bound_to_authorization_code | VARCHAR(140) | Redirect URI Bound To Auth Code {read_only=1} |
| validity | VARCHAR(140) | one of: Valid, Invalid {read_only=1} |
| nonce | VARCHAR(140) | nonce {read_only=1} |
| code_challenge | VARCHAR(140) | Code Challenge {read_only=1} |
| code_challenge_method | VARCHAR(140) | one of: , s256, plain {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_authorization_code_name (name)
- INDEX ix_oauth_authorization_code_client (name, client)
- INDEX ix_oauth_authorization_code_user (name, user)
- UNIQUE INDEX uq_oauth_authorization_code_authorization_code (authorization_code)

---

18.10 oauth_bearer_token

Description: OAuth Bearer Token — Integrations module document. Served by the `identity` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_bearer_token\oauth_bearer_token.py` (+ test file)
- class members (3): before_insert [pending], validate [ported], clear_old_logs [method (not ported)]
- module functions (1): get_oauth_token_hash

Doc meta: `actions`=[] · `autoname`=hash · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/oauth2 · `editable_grid`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | delete | email | export | print | read | report | share |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| client | VARCHAR(140) | FK → oauth_client {in_standard_filter=1; read_only=1} |
| user | VARCHAR(140) | FK → user {not_nullable=1; read_only=1; search_index=1} |
| scopes | TEXT | Scopes {read_only=1} |
| access_token | VARCHAR(140) | unique {read_only=1} |
| refresh_token | VARCHAR(140) | unique {read_only=1} |
| expiration_time | DATETIME(6) | Expiration time {read_only=1; search_index=1} |
| expires_in | INT | Expires In {read_only=1} |
| status | VARCHAR(140) | one of: Active, Revoked {in_standard_filter=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_bearer_token_name (name)
- INDEX ix_oauth_bearer_token_client (name, client)
- INDEX ix_oauth_bearer_token_user (name, user)
- INDEX ix_oauth_bearer_token_user_search (user)
- UNIQUE INDEX uq_oauth_bearer_token_access_token (access_token)
- UNIQUE INDEX uq_oauth_bearer_token_refresh_token (refresh_token)
- INDEX ix_oauth_bearer_token_expiration_time_search (expiration_time)

---

18.11 oauth_client

Description: OAuth Client — Integrations module document. Served by the `identity` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_client\oauth_client.py` (+ test file)
- class members (6): validate [ported], validate_grant_and_response [method (not ported)], add_default_role [method (not ported)], user_has_allowed_role [method (not ported)], is_public_client [method (not ported)], client_id_issued_at [method (not ported)]
- module functions (1): delete_unused_dynamic_clients

Doc meta: `actions`=[] · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/oauth2 · `editable_grid`=1 · `grid_page_length`=50 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=app_name · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| client_id | VARCHAR(140) | Client ID {read_only=1} |
| app_name | VARCHAR(140) NOT NULL | App Name (Client Name) |
| user | VARCHAR(140) | FK → user |
| client_secret | VARCHAR(140) | Client Secret {read_only=1} |
| skip_authorization | TINYINT(1) NOT NULL DEFAULT 0 | If checked, users will not see the Confirm Access dialog.; default 0 |
| is_dynamic_client | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1; search_index=1} |
| scopes | TEXT NOT NULL | A list of resources which the Client App will have access to after the user allows it.<br> e.g. project; default all openid |
| redirect_uris | TEXT | URIs for receiving authorization code once the user allows access, as well as failure responses. Typically a REST endpoint exposed by the Client App. <br>e.g. http://hostname/api/method/frappe.integrations.oauth2_logins.login_via_facebook |
| default_redirect_uri | VARCHAR(140) NOT NULL | Default Redirect URI |
| grant_type | VARCHAR(140) | one of: Authorization Code, Implicit {in_standard_filter=1} |
| response_type | VARCHAR(140) | one of: Code, Token; default Code {in_standard_filter=1} |
| allowed_roles | Table MultiSelect | Child rows → `oauth_client_role` |
| client_uri | VARCHAR(140) | URL of a web page providing information about the client. {depends_on=eval: doc.client_uri} |
| logo_uri | VARCHAR(140) | URL that references a logo for the client. {depends_on=eval: doc.client_uri} |
| software_id | VARCHAR(140) | Unique ID assigned by the client developer used to identify the client software to be dynamically registered. <br> <b>Should remain same</b> across multiple versions or updates of the software. {depends_on=eval: doc.software_id} |
| software_version | VARCHAR(140) | A version identifier string for the client software. <br> The value of the should change on any update of the client software with the same Software ID. {depends_on=eval: doc.software_version} |
| tos_uri | VARCHAR(140) | URL that points to a human-readable terms of service document for the client. Should be shown to end-user before authorizing. {depends_on=eval: doc.tos_uri} |
| policy_uri | VARCHAR(140) | URL that points to a human-readable policy document for the client. Should be shown to end-user before authorizing. {depends_on=eval: doc.policy_uri} |
| contacts | TEXT | New lines separated list of strings representing ways to contact people responsible for this client, typically email addresses. {depends_on=eval: doc.contacts} |
| token_endpoint_auth_method | VARCHAR(140) | one of: Client Secret Basic, Client Secret Post, None; Value of "None" implies a public client. In such a case Client Secret is not given to the client and token exchange makes use of PKCE.; default Client Secret Basic |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_1 | Column Break |  |
| sb_advanced | Section Break | Advanced Settings |
| cb_2 | Column Break |  |
| client_metadata_section | Section Break | Client Metadata |
| column_break_htfq | Column Break |  |
| section_break_ggiv | Section Break |  |
| column_break_ziii | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_client_name (name)
- INDEX ix_oauth_client_user (name, user)
- INDEX ix_oauth_client_is_dynamic_client_search (is_dynamic_client)

---

18.12 oauth_provider_settings

Description: OAuth Provider Settings — Integrations module document. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_provider_settings\oauth_provider_settings.py`

Doc meta: `actions`=[] · `document_type`=Setup · `documentation`=https://docs.frappe.io/framework/oauth2 · `editable_grid`=1 · `issingle`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| skip_authorization | VARCHAR(140) | one of: Force, Auto |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_provider_settings_name (name)

---

18.13 oauth_settings

Description: OAuth Settings — A Frappe Framework instance can function as an OAuth Client, Resource, or Authorization server. This DocType contains settings related to all three.. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_settings\oauth_settings.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `description`=A Frappe Framework instance can function as an OAuth Client, Resource, or Authorization server. This DocType contains settings related to all three. · `documentation`=https://docs.frappe.io/framework/oauth2 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| resource_name | VARCHAR(140) | Human-readable name intended for display to the end user.; default Frappe Framework Application |
| resource_documentation | VARCHAR(140) | URL of a human-readable page with info that developers might need.; default https://docs.frappe.io/framework |
| resource_policy_uri | VARCHAR(140) | URL of human-readable page with info on requirements about how the client can use the data. |
| resource_tos_uri | VARCHAR(140) | URL of human-readable page with info about the protected resource's terms of service. |
| show_auth_server_metadata | TINYINT(1) NOT NULL DEFAULT 0 | Allows clients to fetch metadata from the <code>/.well-known/oauth-authorization-server</code> endpoint. Reference: <a href="https://datatracker.ietf.org/doc/html/rfc8414">RFC8414</a>; default 1 |
| show_protected_resource_metadata | TINYINT(1) NOT NULL DEFAULT 0 | Allows clients to fetch metadata from the <code>/.well-known/oauth-protected-resource</code> endpoint. Reference: <a href="https://datatracker.ietf.org/doc/html/rfc9728#name-protected-resource-metadata">RFC9728</a>; default 1 |
| scopes_supported | TEXT | New line separated list of scope values. |
| enable_dynamic_client_registration | TINYINT(1) NOT NULL DEFAULT 0 | Allows clients to register themselves without manual intervention. Registration creates a <b>OAuth Client</b> entry. Reference: <a href="https://datatracker.ietf.org/doc/html/rfc7591">RFC7591</a>; default 1 |
| skip_authorization | TINYINT(1) NOT NULL DEFAULT 0 | Allows skipping authorization if a user has active tokens.; default 0 |
| show_social_login_key_as_authorization_server | TINYINT(1) NOT NULL DEFAULT 0 | Allows enabled Social Login Key Base URL to be shown as authorization server.; default 0 |
| allowed_public_client_origins | TEXT | New line separated list of allowed public client URLs (eg <code>https://frappe.io</code>), or <code>*</code> to accept all. <br> Public clients are restricted by default. |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| resource_server_section | Section Break | Metadata |
| column_break_zyte | Column Break |  |
| authorization_server_section | Section Break |  |
| column_break_ogmd | Column Break |  |
| authorization_tab | Tab Break | Authorization |
| resource_tab | Tab Break | Resource |
| config_section | Section Break | Config |
| column_break_wlfj | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_settings_name (name)

---

18.14 push_notification_settings

Description: Push Notification Settings — Enabling this will register your site on a central relay server to send push notifications for all installed apps through Firebase Cloud Messaging. This server only stores user tokens and error logs, and no messages are saved.. Served by the `integrations` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\push_notification_settings\push_notification_settings.py` (+ test file)
- class members (2): validate [ported], validate_relay_server_setup [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `allow_rename`=1 · `description`=Enabling this will register your site on a central relay server to send push notifications for all installed apps through Firebase Cloud Messaging. This server only stores user tokens and error logs, and no messages are saved. · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | print | read | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable_push_notification_relay | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| api_key | VARCHAR(140) | API Key |
| api_secret | VARCHAR(255) | API Secret |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| authentication_credential_section | Section Break | Authentication |
| section_break_qgjr | Section Break | Relay Settings |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_push_notification_settings_name (name)

---

18.15 social_login_key

Description: Social Login Key — Integrations module document. Served by the `integrations` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\social_login_key\social_login_key.py` (+ test file)
- class members (4): autoname [pending], validate [ported], set_icon [method (not ported)], get_social_login_provider [method (not ported)]
- module functions (1): provider_allows_signup

Doc meta: `actions`=[] · `allow_import`=1 · `document_type`=Document · `documentation`=https://docs.frappe.io/framework/user/en/guides/integration/social_login_key · `editable_grid`=1 · `grid_page_length`=50 · `icon`=key-round · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=provider_name · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| enable_social_login | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| social_login_provider | VARCHAR(140) | one of: Custom, Facebook, Frappe, GitHub, Google, Office 365, Salesforce, fairlogin, Keycloak; default Custom {depends_on=eval:doc.custom!=1; set_only_once=1} |
| client_id | VARCHAR(140) | Client ID |
| provider_name | VARCHAR(140) NOT NULL | Provider Name {set_only_once=1} |
| client_secret | VARCHAR(255) | Client Secret |
| icon | VARCHAR(140) | Icon {depends_on=eval:doc.social_login_provider=="Custom"} |
| base_url | VARCHAR(140) | Base URL |
| authorize_url | VARCHAR(140) | Authorize URL |
| access_token_url | VARCHAR(140) | Access Token URL |
| redirect_url | VARCHAR(140) | Redirect URL |
| api_endpoint | VARCHAR(140) | API Endpoint |
| custom_base_url | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| api_endpoint_args | TEXT | API Endpoint Args |
| auth_url_data | TEXT | Auth URL Data |
| user_id_property | VARCHAR(140) | User ID Property {depends_on=eval:doc.social_login_provider==="Custom"} |
| sign_ups | VARCHAR(140) | one of: , Allow, Deny; Controls whether new users can sign up using this Social Login Key. If unset, Website Settings is respected. |
| show_in_resource_metadata | TINYINT(1) NOT NULL DEFAULT 0 | Allows clients to view this as an Authorization Server when querying the <code>/.well-known/oauth-protected-resource</code> end point.; default 1 |
| trust_email_without_verified_claim | TINYINT(1) NOT NULL DEFAULT 0 | Only enable this if you trust this provider's user accounts to be legitimate even when it omits the <code>email_verified</code> claim entirely (e.g. a self-hosted identity provider where email verification isn't enforced). This does not override a provider that explicitly sends <code>email_verified: false</code> — that login is always rejected.; default 0 |
| tenant_id | VARCHAR(140) | Restrict Office 365 sign-in to this Entra tenant ID. Required unless "Trust Any Tenant" is checked. {depends_on=eval:doc.social_login_provider==="Office 365"} |
| trust_any_tenant | TINYINT(1) NOT NULL DEFAULT 0 | Allow sign-in from any Entra tenant, not just Tenant ID. Only enable this if you trust every Entra tenant to accurately identify its users.; default 0 {depends_on=eval:doc.social_login_provider==="Office 365"} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| client_credentials | Section Break | Client Credentials |
| column_break_0 | Column Break |  |
| sb_identity_details | Section Break | Identity Details |
| column_break_1 | Column Break |  |
| client_urls | Section Break | Client URLs |
| column_break_3 | Column Break |  |
| client_information | Section Break | Client Information |
| configuration_section | Section Break | Configuration |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_social_login_key_name (name)

---

18.16 token_cache

Description: Token Cache — Integrations module document. Served by the `identity` microservice. Naming: format:{connected_app}-{user}. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\token_cache\token_cache.py` (+ test file)
- class members (5): get_auth_header [method (not ported)], update_data [method (not ported)], get_expires_in [method (not ported)], is_expired [method (not ported)], get_json [method (not ported)]

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=format:{connected_app}-{user} · `document_type`=System · `editable_grid`=1 · `links`=[] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | delete | read | if_owner |
|---|---|---|---|
| System Manager | 1 | 1 |  |
| All | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| user | VARCHAR(140) | FK → user {read_only=1} |
| connected_app | VARCHAR(140) | FK → connected_app {read_only=1} |
| access_token | VARCHAR(255) | Access Token {read_only=1} |
| refresh_token | VARCHAR(255) | Refresh Token {read_only=1} |
| expires_in | INT | Expires In {read_only=1} |
| state | VARCHAR(140) | State {read_only=1} |
| scopes | Table | Child rows → `oauth_scope` {read_only=1} |
| success_uri | VARCHAR(140) | Success URI {read_only=1} |
| token_type | VARCHAR(140) | Token Type {read_only=1} |
| provider_name | VARCHAR(140) | Provider Name {fetch_from=connected_app.provider_name; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_token_cache_name (name)
- INDEX ix_token_cache_user (name, user)
- INDEX ix_token_cache_connected_app (name, connected_app)

---

18.17 webhook

Description: Webhook — Integrations module document. Served by the `integrations` microservice. Naming: prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\webhook\webhook.py` (+ test file)
- class members (12): validate [ported], on_update [pending], after_delete [method (not ported)], execute_for_doc [method (not ported)], validate_docevent [method (not ported)], validate_condition [method (not ported)], validate_request_url [method (not ported)], validate_request_body [method (not ported)], validate_repeating_fields [method (not ported)], validate_secret [method (not ported)], preview_meets_condition [method (not ported)], preview_request_body [method (not ported)]
- whitelisted server methods (1): get_all_queues
- module functions (11): get_condition_context, get_context, enqueue_webhook, send_webhook_request, get_next_retry, retry_failed_webhooks, enqueue_webhook_retry, retry_webhook_delivery, log_request, get_webhook_headers, get_webhook_data

Doc meta: `actions`=[] · `autoname`=prompt · `documentation`=https://docs.frappe.io/framework/user/en/guides/integration/webhooks · `editable_grid`=1 · `icon`=webhook · `links`=[{"link_doctype":"Webhook Request Log","link_fieldname":"webhook"}] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| webhook_doctype | VARCHAR(140) NOT NULL | FK → doctype {set_only_once=1} |
| webhook_docevent | VARCHAR(140) | one of: after_insert, on_update, on_submit, on_cancel, on_trash, on_update_after_submit, on_change, after_rename, workflow_transition {set_only_once=1} |
| condition | TEXT | The webhook will be triggered if this expression is true |
| request_url | TEXT NOT NULL | Request URL |
| webhook_headers | Table | Child rows → `webhook_header` |
| webhook_data | Table | Child rows → `webhook_data` {depends_on=eval: !doc.request_structure || doc.request_structure == "Form URL-Encoded"} |
| request_structure | VARCHAR(140) | one of: , Form URL-Encoded, JSON |
| webhook_json | TEXT | To add dynamic values from the document, use jinja tags like  <div> <pre><code>{ "id": "{{ doc.name }}" }</code> </pre> </div> {depends_on=eval: doc.request_structure == "JSON"} |
| enable_security | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| webhook_secret | VARCHAR(255) | Webhook Secret {depends_on=eval:doc.enable_security == 1} |
| enabled | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| request_method | VARCHAR(140) NOT NULL | one of: POST, PUT, DELETE; default POST |
| is_dynamic_url | TINYINT(1) NOT NULL DEFAULT 0 | On checking this option, URL will be treated like a jinja template string; default 0 |
| timeout | INT | The number of seconds until the request expires; default 5 |
| max_retries | INT | Number of retry attempts for failed requests. Set to 0 for no retries.; default 3 {non_negative=1} |
| background_jobs_queue | VARCHAR(140) | Background Jobs Queue |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| sb_doc_events | Section Break | Doc Events |
| cb_doc_events | Column Break |  |
| sb_condition | Section Break | Webhook Trigger |
| cb_condition | Column Break |  |
| html_condition | HTML | <p><strong>{{ __("Condition Examples") }}:</strong></p> <pre>doc.status=="Open"<br>doc.due_date==nowdate()<br>doc.total &gt; 40000 </pre> |
| sb_webhook | Section Break | Webhook Request |
| sb_webhook_headers | Section Break | Webhook Headers |
| sb_webhook_data | Section Break | Webhook Data |
| cb_webhook | Column Break |  |
| sb_security | Section Break | Webhook Security |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_webhook_name (name)
- INDEX ix_webhook_webhook_doctype (name, webhook_doctype)

---

18.18 webhook_request_log

Description: Webhook Request Log — Integrations module document. Served by the `integrations` microservice. Naming: hash. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\webhook_request_log\webhook_request_log.py` (+ test file)
- class members (2): retry [method (not ported)], clear_old_logs [method (not ported)]

Doc meta: `actions`=[] · `autoname`=hash · `documentation`=https://docs.frappe.io/framework/user/en/guides/integration/webhooks · `editable_grid`=1 · `in_create`=1 · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Random · `row_format`=Compressed · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| url | TEXT | URL {read_only=1} |
| headers | TEXT | Headers {read_only=1} |
| response | TEXT | Response {read_only=1} |
| data | TEXT | Data {read_only=1} |
| user | VARCHAR(140) | FK → user {read_only=1} |
| reference_document | VARCHAR(140) | Reference Document {in_standard_filter=1; read_only=1} |
| error | TEXT | Error {read_only=1} |
| webhook | VARCHAR(140) | FK → webhook {search_index=1} |
| reference_doctype | VARCHAR(140) | Reference Doctype {in_standard_filter=1; read_only=1} |
| status | VARCHAR(140) | one of: , Delivered, Failed, Exhausted {in_standard_filter=1; read_only=1} |
| attempt | INT | Attempt {read_only=1} |
| next_retry | DATETIME(6) | Next Retry {read_only=1; search_index=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_webhook_request_log_name (name)
- INDEX ix_webhook_request_log_user (name, user)
- INDEX ix_webhook_request_log_webhook (name, webhook)
- INDEX ix_webhook_request_log_webhook_search (webhook)
- INDEX ix_webhook_request_log_next_retry_search (next_retry)

---

## Child Tables

18.19 ldap_group_mapping

Description: LDAP Group Mapping — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\ldap_group_mapping\ldap_group_mapping.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| ldap_group | VARCHAR(140) NOT NULL | LDAP Group |
| erpnext_role | VARCHAR(140) NOT NULL | FK → role |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_ldap_group_mapping_name (name)
- INDEX ix_ldap_group_mapping_erpnext_role (name, erpnext_role)

---

18.20 oauth_client_role

Description: OAuth Client Role — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_client_role\oauth_client_role.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| role | VARCHAR(140) | FK → role |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_client_role_name (name)
- INDEX ix_oauth_client_role_role (name, role)

---

18.21 oauth_scope

Description: OAuth Scope — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\oauth_scope\oauth_scope.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| scope | VARCHAR(140) | Scope |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_oauth_scope_name (name)

---

18.22 query_parameters

Description: Query Parameters — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\query_parameters\query_parameters.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | VARCHAR(140) NOT NULL | Key |
| value | VARCHAR(140) NOT NULL | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_query_parameters_name (name)

---

18.23 webhook_data

Description: Webhook Data — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\webhook_data\webhook_data.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fieldname | VARCHAR(140) NOT NULL | Fieldname |
| key | VARCHAR(140) NOT NULL | Key |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| cb_doc_data | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_webhook_data_name (name)

---

18.24 webhook_header

Description: Webhook Header — child table rows embedded in parent documents. Served by the `integrations` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\integrations\doctype\webhook_header\webhook_header.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| key | TEXT | Key |
| value | TEXT | Value |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_webhook_header_name (name)

---
