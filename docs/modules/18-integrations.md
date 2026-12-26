# Module 18: Integrations

**24 DocTypes** — 18 standalone, 6 child tables.

## Functional Requirements

External integrations: integration request logs, webhooks + request logs, document follow, bulk transaction logs, code lists, common codes, Google services (calendar/contacts/settings), OAuth provider/authorization settings, Plaid, push notifications, LDAP, geolocation, video, EDI/telephony support doctypes.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Connected App | doc | `auto` | identity | ✓ |
| Geolocation Settings | single | `auto` | integrations | ✓ |
| Google Calendar | doc | `field:calendar_name` | integrations | ✓ |
| Google Contacts | doc | `format:GC-{email_id}` | integrations | ✓ |
| Google Settings | single | `auto` | integrations | ✓ |
| Integration Request | doc | `auto` | integrations | ✓ |
| LDAP Group Mapping | child | `auto` | integrations | — |
| LDAP Settings | single | `auto` | integrations | ✓ |
| Notification Webhook URL | doc | `field:webhook_name` | integrations | ✓ |
| OAuth Authorization Code | doc | `field:authorization_code` | integrations | ✓ |
| OAuth Bearer Token | doc | `hash` | identity | ✓ |
| OAuth Client | doc | `auto` | identity | ✓ |
| OAuth Client Role | child | `auto` | integrations | — |
| OAuth Provider Settings | single | `auto` | integrations | ✓ |
| OAuth Scope | child | `auto` | integrations | — |
| OAuth Settings | single | `auto` | integrations | ✓ |
| Push Notification Settings | single | `auto` | integrations | ✓ |
| Query Parameters | child | `auto` | integrations | — |
| Social Login Key | doc | `auto` | integrations | ✓ |
| Token Cache | doc | `format:{connected_app}-{user}` | identity | ✓ |
| Webhook | doc | `prompt` | integrations | ✓ |
| Webhook Data | child | `auto` | integrations | — |
| Webhook Header | child | `auto` | integrations | — |
| Webhook Request Log | doc | `hash` | integrations | ✓ |

---

### Connected App

*standalone · tracked — module Integrations, service `identity`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `provider_name` | Provider Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `openid_configuration` | OpenID Configuration | Data |  |  |  |  |  |  |  |
| 4 | `sb_client_credentials_section` | Client Credentials | Section Break |  |  |  |  |  |  |  |
| 5 | `client_id` | Client Id | Data |  |  |  | ✓ |  |  |  |
| 6 | `redirect_uri` | Redirect URI | Data |  |  |  |  |  |  |  |
| 7 | `cb_01` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `client_secret` | Client Secret | Password |  |  |  |  |  |  |  |
| 9 | `sb_scope_section` | Scopes | Section Break |  |  |  |  |  |  |  |
| 10 | `sb_endpoints_section` | Endpoints | Section Break |  |  |  |  |  |  |  |
| 11 | `cb_02` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `scopes` | Scopes | Table | OAuth Scope |  |  |  |  |  |  |
| 13 | `authorization_uri` | Authorization URI | Small Text |  |  |  |  |  |  |  |
| 14 | `token_uri` | Token URI | Data |  |  |  |  |  |  |  |
| 15 | `revocation_uri` | Revocation URI | Data |  |  |  |  |  |  |  |
| 16 | `userinfo_uri` | Userinfo URI | Data |  |  |  |  |  |  |  |
| 17 | `introspection_uri` | Introspection URI | Data |  |  |  |  |  |  |  |
| 18 | `section_break_18` | Extra Parameters | Section Break |  |  |  |  |  |  |  |
| 19 | `query_parameters` | Query Parameters | Table | Query Parameters |  |  |  |  |  |  |

- **Ported logic** (`services/identity/controllers/connected_app.js`): hooks [validate]

### Geolocation Settings

*standalone · single — module Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `provider` | Provider | Select | Geoapify Nomatim HERE |  |  |  |  |  |  |
| 2 | `api_key` | API Key | Password |  |  |  |  |  |  |  |
| 3 | `enable_address_autocompletion` | Enable Address Autocompletion | Check |  |  | 0 |  |  |  |  |
| 4 | `base_url` | Base URL | Data | URL |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/geolocation_settings.js`): hooks [validate]

### Google Calendar

*standalone · tracked · naming:By fieldname — module Integrations, service `integrations`*
- **Naming:** `field:calendar_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable` | Enable | Check |  |  | 1 |  |  |  |  |
| 2 | `sb_00` | Google Calendar | Section Break |  |  |  |  |  |  |  |
| 3 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 4 | `calendar_name` | Calendar Name | Data |  | ✓ |  | ✓ | ✓ |  | The name that will appear in Google Calendar |
| 5 | `section_break_3` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `refresh_token` | Refresh Token | Password |  |  |  |  |  | ✓ |  |
| 7 | `authorization_code` | Authorization Code | Password |  |  |  |  |  | ✓ |  |
| 8 | `next_sync_token` | Next Sync Token | Password |  |  |  |  |  | ✓ |  |
| 9 | `google_calendar_id` | Google Calendar ID | Data |  |  |  |  |  |  |  |
| 10 | `authorize_google_calendar_access` | Authorize Google Calendar Access | Button |  |  |  |  |  |  |  |
| 11 | `sb_01` | Sync | Section Break |  |  |  |  |  |  |  |
| 12 | `pull_from_google_calendar` | Pull from Google Calendar | Check |  |  | 1 |  |  |  |  |
| 13 | `sync_as_public` | Sync events from Google as public | Check |  |  | 0 |  |  |  |  |
| 14 | `cb_01` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `push_to_google_calendar` | Push to Google Calendar | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/google_calendar.js`): hooks [validate]

### Google Contacts

*standalone · tracked · naming:Expression — module Integrations, service `integrations`*
- **Naming:** `format:GC-{email_id}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable` | Enable | Check |  |  | 0 |  |  |  |  |
| 2 | `authorization_code` | Authorization Code | Password |  |  |  |  |  | ✓ |  |
| 3 | `refresh_token` | Refresh Token | Password |  |  |  |  |  | ✓ |  |
| 4 | `last_sync_on` | Last Sync On | Datetime |  |  |  |  |  |  |  |
| 5 | `email_id` | Email Address | Data | Email | ✓ |  | ✓ |  |  | Email Address whose Google Contacts are to be synced. |
| 6 | `sb_00` | Google Contacts | Section Break |  |  |  |  |  |  |  |
| 7 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `authorize_google_contacts_access` | Authorize Google Contacts Access | Button |  |  |  |  |  |  |  |
| 9 | `next_sync_token` | Next Sync Token | Password |  |  |  |  |  | ✓ |  |
| 10 | `sync` | Sync | Section Break |  |  |  |  |  |  |  |
| 11 | `pull_from_google_contacts` | Pull from Google Contacts | Check |  |  | 0 |  |  |  |  |
| 12 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `push_to_google_contacts` | Push to Google Contacts | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/google_contacts.js`): hooks [validate]

### Google Settings

*standalone · single · tracked — module Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable` | Enable | Check |  |  | 0 |  |  |  |  |
| 2 | `client_id` | Client ID | Data |  |  |  | ✓ |  |  | The Client ID obtained from the Google Cloud Console under <a href="https://console.cloud.google.com/apis/credentials"> "APIs &amp; Services" &gt; "Credentials" </a> |
| 3 | `client_secret` | Client Secret | Password |  |  |  | ✓ |  |  |  |
| 4 | `api_key` | API Key | Data |  |  |  |  |  |  | The browser API key obtained from the Google Cloud Console under <a href="https://console.cloud.google.com/apis/credentials"> "APIs &amp; Services" &gt; "Credentials" </a> |
| 5 | `sb_00` | OAuth Client ID | Section Break |  |  |  |  |  |  |  |
| 6 | `sb_01` | API Key | Section Break |  |  |  |  |  |  |  |
| 7 | `app_id` | App ID | Data |  |  |  |  |  |  | The project number obtained from Google Cloud Console under <a href="https://console.cloud.google.com/iam-admin/settings"> "IAM &amp; Admin" &gt; "Settings" </a> |
| 8 | `section_break_7` | Google Drive Picker | Section Break |  |  |  |  |  |  |  |
| 9 | `google_drive_picker_enabled` | Google Drive Picker Enabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/google_settings.js`): hooks [validate]

### Integration Request

*standalone · tracked — module Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `integration_request_service` | Service | Data |  |  |  |  |  |  |  |
| 2 | `status` | Status | Select |  Queued Authorized Completed Cancelled Failed |  | Queued | ✓ |  |  |  |
| 3 | `data` | Request Data | Code |  |  |  |  |  |  |  |
| 4 | `output` | Output | Code |  |  |  |  |  |  |  |
| 5 | `error` | Error | Code |  |  |  |  |  |  |  |
| 6 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 7 | `reference_docname` | Reference Document Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 8 | `is_remote_request` | Is Remote Request? | Check |  |  | 0 |  |  |  |  |
| 9 | `request_description` | Request Description | Data |  |  |  |  |  |  |  |
| 10 | `request_id` | Request ID | Data |  |  |  |  |  |  |  |
| 11 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `url` | URL | Small Text |  |  |  |  |  |  |  |
| 14 | `response_section` | Response | Section Break |  |  |  |  |  |  |  |
| 15 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 16 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `request_headers` | Request Headers | Code |  |  |  |  |  |  |  |
| 18 | `response_headers` | Response Headers | Code |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/integration_request.js`): hooks [validate]

### LDAP Settings

*standalone · single · tracked — module Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enabled` | Enabled | Check |  |  | 0 |  |  |  |  |
| 2 | `ldap_server_url` | LDAP Server Url | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `base_dn` | Base Distinguished Name (DN) | Data |  | ✓ |  | ✓ |  |  |  |
| 5 | `password` | Password for Base DN | Password |  | ✓ |  | ✓ |  |  |  |
| 6 | `default_role` | Default User Role | Link | Role |  |  |  |  |  |  |
| 7 | `ldap_search_string` | LDAP Search String | Data |  | ✓ |  |  |  |  | Must be enclosed in '()' and include '{0}', which is a placeholder for the user/login name. i.e. (&(objectclass=user)(uid={0})) |
| 8 | `ldap_email_field` | LDAP Email Field | Data |  | ✓ |  |  |  |  |  |
| 9 | `ldap_username_field` | LDAP Username Field | Data |  | ✓ |  |  |  |  |  |
| 10 | `ldap_first_name_field` | LDAP First Name Field | Data |  | ✓ |  |  |  |  |  |
| 11 | `ldap_middle_name_field` | LDAP Middle Name Field | Data |  |  |  |  |  |  |  |
| 12 | `ldap_last_name_field` | LDAP Last Name Field | Data |  |  |  |  |  |  |  |
| 13 | `ldap_phone_field` | LDAP Phone Field | Data |  |  |  |  |  |  |  |
| 14 | `ldap_mobile_field` | LDAP Mobile Field | Data |  |  |  |  |  |  |  |
| 15 | `ldap_security` | LDAP Security | Section Break |  |  |  |  |  |  |  |
| 16 | `ssl_tls_mode` | SSL/TLS Mode | Select | Off StartTLS |  | Off |  |  |  |  |
| 17 | `require_trusted_certificate` | Require Trusted Certificate | Select | No Yes | ✓ | No |  |  |  |  |
| 18 | `local_private_key_file` | Path to private Key File | Data |  |  |  |  |  |  |  |
| 19 | `local_server_certificate_file` | Path to Server Certificate | Data |  |  |  |  |  |  |  |
| 20 | `local_ca_certs_file` | Path to CA Certs File | Data |  |  |  |  |  |  |  |
| 21 | `ldap_group_mappings_section` | LDAP Group Mappings | Section Break |  |  |  |  |  |  |  |
| 22 | `ldap_group_field` | LDAP Group Field | Data |  |  |  |  |  |  | NOTE: This box is due for depreciation. Please re-setup LDAP to work with the newer settings |
| 23 | `ldap_groups` | LDAP Group Mappings | Table | LDAP Group Mapping |  |  |  |  |  |  |
| 24 | `ldap_server_settings_section` | LDAP Server Settings | Section Break |  |  |  |  |  |  |  |
| 25 | `ldap_auth_section` | LDAP Auth | Section Break |  |  |  |  |  |  |  |
| 26 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `ldap_search_and_paths_section` | LDAP Search and Paths | Section Break |  |  |  |  |  |  |  |
| 28 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `ldap_user_creation_and_mapping_section` | LDAP User Creation and Mapping | Section Break |  |  |  |  |  |  |  |
| 30 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `ldap_custom_settings_section` | LDAP Custom Settings | Section Break |  |  |  |  |  |  | These settings are required if 'Custom' LDAP Directory is used |
| 33 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `ldap_group_member_attribute` | LDAP Group Member attribute | Data |  |  |  |  |  |  | string value, i.e. member |
| 35 | `ldap_directory_server` | Directory Server | Select |  Active Directory OpenLDAP Custom | ✓ |  |  |  |  | Please select the LDAP Directory being used |
| 36 | `ldap_group_objectclass` | Group Object Class | Data |  |  |  |  |  |  | string value, i.e. group |
| 37 | `ldap_custom_group_search` | Custom Group Search | Data |  |  |  |  |  |  | string value, i.e. {0} or uid={0},ou=users,dc=example,dc=com |
| 38 | `ldap_search_path_user` | LDAP search path for Users | Data |  | ✓ |  | ✓ |  |  | Requires any valid fdn path. i.e. ou=users,dc=example,dc=com |
| 39 | `ldap_search_path_group` | LDAP search path for Groups | Data |  | ✓ |  |  |  |  | Requires any valid fdn path. i.e. ou=groups,dc=example,dc=com |
| 40 | `default_user_type` | Default User Type | Link | User Type | ✓ |  |  |  |  |  |
| 41 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `section_break_40` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `do_not_create_new_user` | Do Not Create New User | Check |  |  | 0 |  |  |  | Do not create new user if user with email does not exist in the system |

- **Ported logic** (`services/integrations/controllers/ldap_settings.js`): hooks [validate]

### Notification Webhook URL

*standalone · tracked · naming:By fieldname — module Integrations, service `integrations`*
- **Naming:** `field:webhook_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `webhook_name` | Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `webhook_url` | Webhook URL | Small Text |  | ✓ |  | ✓ |  |  |  |
| 3 | `service` | Service | Select | Google Chat Matrix (Hookshot) Mattermost Rocket.Chat Slack Teams Discord Ntfy Raven | ✓ | Slack | ✓ |  |  |  |
| 4 | `show_document_link` | Show link to document | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/notification_webhook_url.js`): hooks [validate]

### OAuth Authorization Code

*standalone — module Integrations, service `integrations`*
- **Naming:** `field:authorization_code`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `client` | OAuth Client | Link | OAuth Client |  |  | ✓ |  |  |  |
| 2 | `user` | User | Link | User |  |  |  |  |  |  |
| 3 | `scopes` | Scopes | Text |  |  |  |  |  |  |  |
| 4 | `authorization_code` | Authorization Code | Data |  |  |  | ✓ | ✓ |  |  |
| 5 | `expiration_time` | Expiration time | Datetime |  |  |  |  |  |  |  |
| 6 | `redirect_uri_bound_to_authorization_code` | Redirect URI Bound To Auth Code | Data |  |  |  |  |  |  |  |
| 7 | `validity` | Validity | Select | Valid Invalid |  |  | ✓ |  |  |  |
| 8 | `nonce` | nonce | Data |  |  |  |  |  |  |  |
| 9 | `code_challenge` | Code Challenge | Data |  |  |  |  |  |  |  |
| 10 | `code_challenge_method` | Code challenge method | Select |  s256 plain |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/oauth_authorization_code.js`): hooks [validate]

### OAuth Bearer Token

*standalone · naming:Random — module Integrations, service `identity`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `client` | OAuth Client | Link | OAuth Client |  |  | ✓ |  |  |  |
| 2 | `user` | User | Link | User |  |  |  |  |  |  |
| 3 | `scopes` | Scopes | Text |  |  |  |  |  |  |  |
| 4 | `access_token` | Access Token | Data |  |  |  |  | ✓ |  |  |
| 5 | `refresh_token` | Refresh Token | Data |  |  |  |  | ✓ |  |  |
| 6 | `expiration_time` | Expiration time | Datetime |  |  |  |  |  |  |  |
| 7 | `expires_in` | Expires In | Int |  |  |  |  |  |  |  |
| 8 | `status` | Status | Select | Active Revoked |  |  | ✓ |  |  |  |

- **Ported logic** (`services/identity/controllers/oauth_bearer_token.js`): hooks [validate]

### OAuth Client

*standalone · tracked — module Integrations, service `identity`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `client_id` | Client ID | Data |  |  |  |  |  |  |  |
| 2 | `app_name` | App Name (Client Name) | Data |  | ✓ |  |  |  |  |  |
| 3 | `user` | User | Link | User |  |  |  |  | ✓ |  |
| 4 | `cb_1` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `client_secret` | Client Secret | Data |  |  |  |  |  |  |  |
| 6 | `skip_authorization` | Skip Authorization | Check |  |  | 0 |  |  |  | If checked, users will not see the Confirm Access dialog. |
| 7 | `is_dynamic_client` | Is Dynamic Client | Check |  |  | 0 |  |  | ✓ |  |
| 8 | `scopes` | Scopes | Text |  | ✓ | all openid |  |  |  | A list of resources which the Client App will have access to after the user allows it.<br> e.g. project |
| 9 | `redirect_uris` | Redirect URIs | Text |  |  |  |  |  |  | URIs for receiving authorization code once the user allows access, as well as failure responses. Typically a REST endpoint exposed by the Client App. <br>e.g. http://hostname/api/method/frappe.integrations.oauth2_logins.login_via_facebook |
| 10 | `default_redirect_uri` | Default Redirect URI | Data |  | ✓ |  |  |  |  |  |
| 11 | `sb_advanced` | Advanced Settings | Section Break |  |  |  |  |  |  |  |
| 12 | `grant_type` | Grant Type | Select | Authorization Code Implicit |  |  | ✓ |  |  |  |
| 13 | `cb_2` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `response_type` | Response Type | Select | Code Token |  | Code | ✓ |  |  |  |
| 15 | `allowed_roles` | Allowed Roles | Table MultiSelect | OAuth Client Role |  |  |  |  |  |  |
| 16 | `client_metadata_section` | Client Metadata | Section Break |  |  |  |  |  |  |  |
| 17 | `client_uri` | Client URI | Data |  |  |  |  |  |  | URL of a web page providing information about the client. |
| 18 | `column_break_htfq` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `logo_uri` | Logo URI | Data |  |  |  |  |  |  | URL that references a logo for the client. |
| 20 | `section_break_ggiv` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `software_id` | Software ID | Data |  |  |  |  |  |  | Unique ID assigned by the client developer used to identify the client software to be dynamically registered. <br> <b>Should remain same</b> across multiple versions or updates of the software. |
| 22 | `column_break_ziii` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `software_version` | Software Version | Data |  |  |  |  |  |  | A version identifier string for the client software. <br> The value of the should change on any update of the client software with the same Software ID. |
| 24 | `tos_uri` | TOS URI | Data |  |  |  |  |  |  | URL that points to a human-readable terms of service document for the client. Should be shown to end-user before authorizing. |
| 25 | `policy_uri` | Policy URI | Data |  |  |  |  |  |  | URL that points to a human-readable policy document for the client. Should be shown to end-user before authorizing. |
| 26 | `contacts` | Contacts | Small Text |  |  |  |  |  |  | New lines separated list of strings representing ways to contact people responsible for this client, typically email addresses. |
| 27 | `token_endpoint_auth_method` | Token Endpoint Auth Method | Select | Client Secret Basic Client Secret Post None |  | Client Secret Basic |  |  |  | Value of "None" implies a public client. In such a case Client Secret is not given to the client and token exchange makes use of PKCE. |

- **Ported logic** (`services/identity/controllers/oauth_client.js`): hooks [validate]

### OAuth Provider Settings

*standalone · single · tracked — module Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `skip_authorization` | Skip Authorization | Select | Force Auto |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/oauth_provider_settings.js`): hooks [validate]

### OAuth Settings

*standalone · single — module Integrations, service `integrations`*
- A Frappe Framework instance can function as an OAuth Client, Resource, or Authorization server. This DocType contains settings related to all three.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `resource_server_section` | Metadata | Section Break |  |  |  |  |  |  | These fields are used to provide resource server metadata to clients querying the "well known protected resource" end point. |
| 2 | `resource_name` | Resource Name | Data |  |  | Frappe Framework Application |  |  |  | Human-readable name intended for display to the end user. |
| 3 | `column_break_zyte` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `resource_documentation` | Resource Documentation | Data |  |  | https://docs.frappe.io/framework |  |  |  | URL of a human-readable page with info that developers might need. |
| 5 | `resource_policy_uri` | Resource Policy URI | Data |  |  |  |  |  |  | URL of human-readable page with info on requirements about how the client can use the data. |
| 6 | `resource_tos_uri` | Resource TOS URI | Data |  |  |  |  |  |  | URL of human-readable page with info about the protected resource's terms of service. |
| 7 | `authorization_server_section` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `show_auth_server_metadata` | Show Auth Server Metadata | Check |  |  | 1 |  |  |  | Allows clients to fetch metadata from the <code>/.well-known/oauth-authorization-server</code> endpoint. Reference: <a href="https://datatracker.ietf.org/doc/html/rfc8414">RFC8414</a> |
| 9 | `show_protected_resource_metadata` | Show Protected Resource Metadata | Check |  |  | 1 |  |  |  | Allows clients to fetch metadata from the <code>/.well-known/oauth-protected-resource</code> endpoint. Reference: <a href="https://datatracker.ietf.org/doc/html/rfc9728#name-protected-resource-metadata">RFC9728</a> |
| 10 | `scopes_supported` | Scopes Supported | Small Text |  |  |  |  |  |  | New line separated list of scope values. |
| 11 | `enable_dynamic_client_registration` | Enable Dynamic Client Registration | Check |  |  | 1 |  |  |  | Allows clients to register themselves without manual intervention. Registration creates a <b>OAuth Client</b> entry. Reference: <a href="https://datatracker.ietf.org/doc/html/rfc7591">RFC7591</a> |
| 12 | `skip_authorization` | Skip Authorization | Check |  |  | 0 |  |  |  | Allows skipping authorization if a user has active tokens. |
| 13 | `show_social_login_key_as_authorization_server` | Show Social Login Key as Authorization Server | Check |  |  | 0 |  |  |  | Allows enabled Social Login Key Base URL to be shown as authorization server. |
| 14 | `column_break_ogmd` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `authorization_tab` | Authorization | Tab Break |  |  |  |  |  |  |  |
| 16 | `resource_tab` | Resource | Tab Break |  |  |  |  |  |  |  |
| 17 | `config_section` | Config | Section Break |  |  |  |  |  |  |  |
| 18 | `column_break_wlfj` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `allowed_public_client_origins` | Allowed Public Client Origins | Small Text |  |  |  |  |  |  | New line separated list of allowed public client URLs (eg <code>https://frappe.io</code>), or <code>*</code> to accept all. <br> Public clients are restricted by default. |

- **Ported logic** (`services/integrations/controllers/oauth_settings.js`): hooks [validate]

### Push Notification Settings

*standalone · single — module Integrations, service `integrations`*
- Enabling this will register your site on a central relay server to send push notifications for all installed apps through Firebase Cloud Messaging. This server only stores user tokens and error logs, and no messages are saved.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable_push_notification_relay` | Enable Push Notification Relay | Check |  |  | 0 |  |  |  |  |
| 2 | `authentication_credential_section` | Authentication | Section Break |  |  |  |  |  |  | API Key and Secret to interact with the relay server. These will be auto-generated when the first push notification is sent from any of the apps installed on this site. |
| 3 | `api_key` | API Key | Data |  |  |  |  |  |  |  |
| 4 | `api_secret` | API Secret | Password |  |  |  |  |  |  |  |
| 5 | `section_break_qgjr` | Relay Settings | Section Break |  |  |  |  |  |  | Enabling this will register your site on a central relay server to send push notifications for all installed apps through Firebase Cloud Messaging. This server only stores user tokens and error logs, and no messages are saved. |

- **Ported logic** (`services/integrations/controllers/push_notification_settings.js`): hooks [validate]

### Social Login Key

*standalone · tracked — module Integrations, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enable_social_login` | Enable Social Login | Check |  |  | 0 |  |  |  |  |
| 2 | `client_credentials` | Client Credentials | Section Break |  |  |  |  |  |  |  |
| 3 | `social_login_provider` | Social Login Provider | Select | Custom Facebook Frappe GitHub Google Office 365 Salesforce fairlogin Keycloak |  | Custom |  |  |  |  |
| 4 | `client_id` | Client ID | Data |  |  |  |  |  |  |  |
| 5 | `column_break_0` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `provider_name` | Provider Name | Data |  | ✓ |  | ✓ |  |  |  |
| 7 | `client_secret` | Client Secret | Password |  |  |  |  |  |  |  |
| 8 | `sb_identity_details` | Identity Details | Section Break |  |  |  |  |  |  |  |
| 9 | `icon` | Icon | Data |  |  |  |  |  |  |  |
| 10 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `base_url` | Base URL | Data |  |  |  |  |  |  |  |
| 12 | `client_urls` | Client URLs | Section Break |  |  |  |  |  |  |  |
| 13 | `authorize_url` | Authorize URL | Data |  |  |  |  |  |  |  |
| 14 | `access_token_url` | Access Token URL | Data |  |  |  |  |  |  |  |
| 15 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `redirect_url` | Redirect URL | Data |  |  |  |  |  |  |  |
| 17 | `api_endpoint` | API Endpoint | Data |  |  |  |  |  |  |  |
| 18 | `custom_base_url` | Custom Base URL | Check |  |  | 0 |  |  | ✓ |  |
| 19 | `client_information` | Client Information | Section Break |  |  |  |  |  |  |  |
| 20 | `api_endpoint_args` | API Endpoint Args | Code |  |  |  |  |  |  |  |
| 21 | `auth_url_data` | Auth URL Data | Code |  |  |  |  |  |  |  |
| 22 | `user_id_property` | User ID Property | Data |  |  |  |  |  |  |  |
| 23 | `configuration_section` | Configuration | Section Break |  |  |  |  |  |  |  |
| 24 | `sign_ups` | Sign ups | Select |  Allow Deny |  |  |  |  |  | Controls whether new users can sign up using this Social Login Key. If unset, Website Settings is respected. |
| 25 | `show_in_resource_metadata` | Show in Resource Metadata | Check |  |  | 1 |  |  |  | Allows clients to view this as an Authorization Server when querying the <code>/.well-known/oauth-protected-resource</code> end point. |
| 26 | `trust_email_without_verified_claim` | Trust Email Without Verified Claim | Check |  |  | 0 |  |  |  | Only enable this if you trust this provider's user accounts to be legitimate even when it omits the <code>email_verified</code> claim entirely (e.g. a self-hosted identity provider where email verification isn't enforced). This does not override a provider that explicitly sends <code>email_verified: false</code> — that login is always rejected. |
| 27 | `tenant_id` | Tenant ID | Data |  |  |  |  |  |  | Restrict Office 365 sign-in to this Entra tenant ID. Required unless "Trust Any Tenant" is checked. |
| 28 | `trust_any_tenant` | Trust Any Tenant (Insecure) | Check |  |  | 0 |  |  |  | Allow sign-in from any Entra tenant, not just Tenant ID. Only enable this if you trust every Entra tenant to accurately identify its users. |

- **Ported logic** (`services/integrations/controllers/social_login_key.js`): hooks [validate]

### Token Cache

*standalone · naming:Expression (old style) — module Integrations, service `identity`*
- **Naming:** `format:{connected_app}-{user}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| All | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User |  |  |  |  |  |  |
| 2 | `connected_app` | Connected App | Link | Connected App |  |  |  |  |  |  |
| 3 | `access_token` | Access Token | Password |  |  |  |  |  |  |  |
| 4 | `refresh_token` | Refresh Token | Password |  |  |  |  |  |  |  |
| 5 | `expires_in` | Expires In | Int |  |  |  |  |  |  |  |
| 6 | `state` | State | Data |  |  |  |  |  |  |  |
| 7 | `scopes` | Scopes | Table | OAuth Scope |  |  |  |  |  |  |
| 8 | `success_uri` | Success URI | Data |  |  |  |  |  |  |  |
| 9 | `token_type` | Token Type | Data |  |  |  |  |  |  |  |
| 10 | `provider_name` | Provider Name | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/identity/controllers/token_cache.js`): hooks [validate]

### Webhook

*standalone · tracked · naming:Set by user — module Integrations, service `integrations`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sb_doc_events` | Doc Events | Section Break |  |  |  |  |  |  |  |
| 2 | `webhook_doctype` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `cb_doc_events` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `webhook_docevent` | Doc Event | Select | after_insert on_update on_submit on_cancel on_trash on_update_after_submit on_change after_rename workflow_transition |  |  | ✓ |  |  |  |
| 5 | `sb_condition` | Webhook Trigger | Section Break |  |  |  |  |  |  |  |
| 6 | `condition` | Condition | Small Text |  |  |  |  |  |  | The webhook will be triggered if this expression is true |
| 7 | `cb_condition` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `html_condition` |  | HTML | <p><strong>{{ __("Condition Examples") }}:</strong></p> <pre>doc.status=="Open"<br>doc.due_date==nowdate()<br>doc.total &gt; 40000 </pre> |  |  |  |  |  |  |
| 9 | `sb_webhook` | Webhook Request | Section Break |  |  |  |  |  |  |  |
| 10 | `request_url` | Request URL | Small Text |  | ✓ |  | ✓ |  |  |  |
| 11 | `sb_webhook_headers` | Webhook Headers | Section Break |  |  |  |  |  |  |  |
| 12 | `webhook_headers` | Headers | Table | Webhook Header |  |  |  |  |  |  |
| 13 | `sb_webhook_data` | Webhook Data | Section Break |  |  |  |  |  |  |  |
| 14 | `webhook_data` | Data | Table | Webhook Data |  |  |  |  |  |  |
| 15 | `cb_webhook` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `request_structure` | Request Structure | Select |  Form URL-Encoded JSON |  |  |  |  |  |  |
| 17 | `webhook_json` | JSON Request Body | Code | Jinja |  |  |  |  |  | To add dynamic values from the document, use jinja tags like  <div> <pre><code>{ "id": "{{ doc.name }}" }</code> </pre> </div> |
| 18 | `sb_security` | Webhook Security | Section Break |  |  |  |  |  |  |  |
| 19 | `enable_security` | Enable Security | Check |  |  | 0 |  |  |  |  |
| 20 | `webhook_secret` | Webhook Secret | Password |  |  |  |  |  |  |  |
| 21 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 22 | `request_method` | Request Method | Select | POST PUT DELETE | ✓ | POST |  |  |  |  |
| 23 | `is_dynamic_url` | Is Dynamic URL? | Check |  |  | 0 |  |  |  | On checking this option, URL will be treated like a jinja template string |
| 24 | `timeout` | Request Timeout | Int |  |  | 5 |  |  |  | The number of seconds until the request expires |
| 25 | `max_retries` | Max Retries | Int |  |  | 3 |  |  |  | Number of retry attempts for failed requests. Set to 0 for no retries. |
| 26 | `background_jobs_queue` | Background Jobs Queue | Autocomplete |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/webhook.js`): hooks [validate]

### Webhook Request Log

*standalone · naming:Random — module Integrations, service `integrations`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `url` | URL | Text |  |  |  |  |  |  |  |
| 2 | `headers` | Headers | Code | JSON |  |  |  |  |  |  |
| 3 | `response` | Response | Code | JSON |  |  |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `data` | Data | Code | JSON |  |  |  |  |  |  |
| 6 | `user` | User | Link | User |  |  |  |  |  |  |
| 7 | `reference_document` | Reference Document | Data |  |  |  | ✓ |  |  |  |
| 8 | `error` | Error | Text |  |  |  |  |  |  |  |
| 9 | `webhook` | Webhook | Link | Webhook |  |  |  |  |  |  |
| 10 | `reference_doctype` | Reference Doctype | Data |  |  |  | ✓ |  |  |  |
| 11 | `status` | Status | Select |  Delivered Failed Exhausted |  |  | ✓ |  |  |  |
| 12 | `attempt` | Attempt | Int |  |  |  |  |  |  |  |
| 13 | `next_retry` | Next Retry | Datetime |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/webhook_request_log.js`): hooks [validate]

---

## Child Tables

### LDAP Group Mapping

*child table · tracked — module Integrations, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ldap_group` | LDAP Group | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `erpnext_role` | User Role | Link | Role | ✓ |  | ✓ |  |  |  |

### OAuth Client Role

*child table — module Integrations, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Link | Role |  |  | ✓ |  |  |  |

### OAuth Scope

*child table · tracked — module Integrations, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `scope` | Scope | Data |  |  |  | ✓ |  |  |  |

### Query Parameters

*child table — module Integrations, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Value | Data |  | ✓ |  | ✓ |  |  |  |

### Webhook Data

*child table — module Integrations, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `cb_doc_data` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |

### Webhook Header

*child table · tracked — module Integrations, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Small Text |  |  |  | ✓ |  |  |  |
| 2 | `value` | Value | Small Text |  |  |  | ✓ |  |  |  |
