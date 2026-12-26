# W18: Integrations — Functional Requirements

> ERPNext-MERN · 24 DocTypes (18 standalone, 6 child) · 18 requirements

## Overview

External integration plumbing: integration request logs, webhooks, document follow, bulk transaction logs, code lists, Google services, OAuth provider settings, Plaid, LDAP, push/incoming-call/video/geolocation settings.

## Requirements

### IT-01: Connected App [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-01 |
| Requirement Name | Connected App |
| Module | Integrations / DocType Connected App |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `identity/doctypes/connected_app.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\connected_app\connected_app.py` — 10 class members, 3 module functions; whitelisted: has_token |
| Description | The system shall maintain Connected App records in the Integrations module. Required fields: `provider_name` (Provider Name). Child tables: `scopes` (OAuth Scope); `query_parameters` (Query Parameters). The system shall reject the record with `Provider Name is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new Connected App, WHEN required fields (provider_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Connected App violating the rule, WHEN it is saved, THEN the system blocks with "Provider Name is required" |
| System Impact | table `connected_app` in service `identity`; controller `services/identity/controllers/connected_app.js` |

### IT-02: Geolocation Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-02 |
| Requirement Name | Geolocation Settings |
| Module | Integrations / DocType Geolocation Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/geolocation_settings.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\geolocation_settings\geolocation_settings.py` — 1 class members, 1 module functions; whitelisted: autocomplete |
| Description | The system shall maintain Geolocation Settings records in the Integrations module. Flags: `enable_address_autocompletion`. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid Geolocation Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Geolocation Settings |
| System Impact | table `geolocation_settings` in service `integrations`; controller `services/integrations/controllers/geolocation_settings.js` |

### IT-03: Google Calendar [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-03 |
| Requirement Name | Google Calendar |
| Module | Integrations / DocType Google Calendar |
| Priority | P1 |
| Actor | System Manager, Desk User |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/google_calendar.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\google_calendar\google_calendar.py` — 2 class members, 22 module functions; whitelisted: authorize_access, sync |
| Description | The system shall maintain Google Calendar records in the Integrations module. Each record shall be named per rule `field:calendar_name`. Required fields: `user` (User), `calendar_name` (Calendar Name). References: `user` → User. Flags: `enable`, `pull_from_google_calendar`, `sync_as_public`, `push_to_google_calendar`. The system shall reject the record with `User is required` when the rule fails. The system shall reject the record with `Google Calendar Id is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 15 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new Google Calendar, WHEN required fields (user, calendar_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Google Calendar violating the rule, WHEN it is saved, THEN the system blocks with "User is required"<br>- GIVEN a Google Calendar violating the rule, WHEN it is saved, THEN the system blocks with "Google Calendar Id is required" |
| System Impact | table `google_calendar` in service `integrations`; controller `services/integrations/controllers/google_calendar.js` |

### IT-04: Google Contacts [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-04 |
| Requirement Name | Google Contacts |
| Module | Integrations / DocType Google Contacts |
| Priority | P1 |
| Actor | System Manager, Desk User |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/google_contacts.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\google_contacts\google_contacts.py` — 2 class members, 7 module functions; whitelisted: authorize_access, sync |
| Description | The system shall maintain Google Contacts records in the Integrations module. Each record shall be named per rule `format:GC-{email_id}`. Required fields: `email_id` (Email Address). Flags: `enable`, `pull_from_google_contacts`, `push_to_google_contacts`. The system shall reject the record with `Email Id is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new Google Contacts, WHEN required fields (email_id) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Google Contacts violating the rule, WHEN it is saved, THEN the system blocks with "Email Id is required" |
| System Impact | table `google_contacts` in service `integrations`; controller `services/integrations/controllers/google_contacts.js` |

### IT-05: Google Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-05 |
| Requirement Name | Google Settings |
| Module | Integrations / DocType Google Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/google_settings.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\google_settings\google_settings.py` — 1 class members, 1 module functions; whitelisted: get_file_picker_settings |
| Description | The system shall maintain Google Settings records in the Integrations module. Flags: `enable`, `google_drive_picker_enabled`. Business logic hooks executed on the document pipeline: validate. Data model: 9 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid Google Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Google Settings |
| System Impact | table `google_settings` in service `integrations`; controller `services/integrations/controllers/google_settings.js` |

### IT-06: Integration Request [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-06 |
| Requirement Name | Integration Request |
| Module | Integrations / DocType Integration Request |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/integration_request.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\integration_request\integration_request.py` — 5 class members, 1 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Integration Request records in the Integrations module. References: `reference_doctype` → DocType. Flags: `is_remote_request`. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid Integration Request, WHEN saved, THEN it is persisted and readable via /api/resource/Integration Request |
| System Impact | table `integration_request` in service `integrations`; controller `services/integrations/controllers/integration_request.js` |

### IT-07: LDAP Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-07 |
| Requirement Name | LDAP Settings |
| Module | Integrations / DocType LDAP Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/ldap_settings.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\ldap_settings\ldap_settings.py` — 12 class members, 2 module functions; whitelisted: reset_password |
| Description | The system shall maintain LDAP Settings records in the Integrations module. Required fields: `ldap_server_url` (LDAP Server Url), `base_dn` (Base Distinguished Name (DN)), `password` (Password for Base DN), `ldap_search_string` (LDAP Search String), `ldap_email_field` (LDAP Email Field), `ldap_username_field` (LDAP Username Field), `ldap_first_name_field` (LDAP First Name Field), `require_trusted_certificate` (Require Trusted Certificate), `ldap_directory_server` (Directory Server), `ldap_search_path_user` (LDAP search path for Users), `ldap_search_path_group` (LDAP search path for Groups), `default_user_type` (Default User Type). References: `default_role` → Role; `default_user_type` → User Type. Child tables: `ldap_groups` (LDAP Group Mapping). Flags: `enabled`, `do_not_create_new_user`. The system shall reject the record with `LDAP Server URL is required` when the rule fails. The system shall reject the record with `Base DN is required` when the rule fails. The system shall reject the record with `Password or anonymous bind required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 43 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new LDAP Settings, WHEN required fields (ldap_server_url, base_dn, password) are missing, THEN the system blocks save with a validation error<br>- GIVEN a LDAP Settings violating the rule, WHEN it is saved, THEN the system blocks with "LDAP Server URL is required"<br>- GIVEN a LDAP Settings violating the rule, WHEN it is saved, THEN the system blocks with "Base DN is required"<br>- GIVEN a LDAP Settings violating the rule, WHEN it is saved, THEN the system blocks with "Password or anonymous bind required" |
| System Impact | table `ldap_settings` in service `integrations`; controller `services/integrations/controllers/ldap_settings.js` |

### IT-08: Notification Webhook URL [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-08 |
| Requirement Name | Notification Webhook URL |
| Module | Integrations / DocType Notification Webhook URL |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/notification_webhook_url.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\notification_webhook_url\notification_webhook_url.py` — 7 class members, 0 module functions |
| Description | The system shall maintain Notification Webhook URL records in the Integrations module. Each record shall be named per rule `field:webhook_name`. Required fields: `webhook_name` (Name), `webhook_url` (Webhook URL), `service` (Service). Flags: `show_document_link`. The system shall reject the record with `User + webhook URL required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new Notification Webhook URL, WHEN required fields (webhook_name, webhook_url, service) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Notification Webhook URL violating the rule, WHEN it is saved, THEN the system blocks with "User + webhook URL required" |
| System Impact | table `notification_webhook_url` in service `integrations`; controller `services/integrations/controllers/notification_webhook_url.js` |

### IT-09: OAuth Authorization Code [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-09 |
| Requirement Name | OAuth Authorization Code |
| Module | Integrations / DocType OAuth Authorization Code |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/oauth_authorization_code.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\oauth_authorization_code\oauth_authorization_code.py` — 0 class members, 0 module functions |
| Description | The system shall maintain OAuth Authorization Code records in the Integrations module. Each record shall be named per rule `field:authorization_code`. References: `client` → OAuth Client; `user` → User. The system shall reject the record with `Client is required` when the rule fails. The system shall reject the record with `User is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a OAuth Authorization Code violating the rule, WHEN it is saved, THEN the system blocks with "Client is required"<br>- GIVEN a OAuth Authorization Code violating the rule, WHEN it is saved, THEN the system blocks with "User is required" |
| System Impact | table `oauth_authorization_code` in service `integrations`; controller `services/integrations/controllers/oauth_authorization_code.js` |

### IT-10: OAuth Bearer Token [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-10 |
| Requirement Name | OAuth Bearer Token |
| Module | Integrations / DocType OAuth Bearer Token |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Integrations module — doctype spec `identity/doctypes/oauth_bearer_token.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\oauth_bearer_token\oauth_bearer_token.py` — 3 class members, 1 module functions; lifecycle hooks pending port: before_insert |
| Description | The system shall maintain OAuth Bearer Token records in the Integrations module. References: `client` → OAuth Client; `user` → User. The system shall reject the record with `Client is required` when the rule fails. The system shall reject the record with `User is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 8 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a OAuth Bearer Token violating the rule, WHEN it is saved, THEN the system blocks with "Client is required"<br>- GIVEN a OAuth Bearer Token violating the rule, WHEN it is saved, THEN the system blocks with "User is required" |
| System Impact | table `oauth_bearer_token` in service `identity`; controller `services/identity/controllers/oauth_bearer_token.js` |

### IT-11: OAuth Client [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-11 |
| Requirement Name | OAuth Client |
| Module | Integrations / DocType OAuth Client |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `identity/doctypes/oauth_client.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\oauth_client\oauth_client.py` — 6 class members, 1 module functions |
| Description | The system shall maintain OAuth Client records in the Integrations module. Required fields: `app_name` (App Name (Client Name)), `scopes` (Scopes), `default_redirect_uri` (Default Redirect URI). References: `user` → User. Flags: `skip_authorization`, `is_dynamic_client`. The system shall reject the record with `App Name is required` when the rule fails. The system shall reject the record with `Redirect URIs are required` when the rule fails. The system shall reject the record with `Default Redirect URI must be one of the Redirect URIs` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 27 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new OAuth Client, WHEN required fields (app_name, scopes, default_redirect_uri) are missing, THEN the system blocks save with a validation error<br>- GIVEN a OAuth Client violating the rule, WHEN it is saved, THEN the system blocks with "App Name is required"<br>- GIVEN a OAuth Client violating the rule, WHEN it is saved, THEN the system blocks with "Redirect URIs are required"<br>- GIVEN a OAuth Client violating the rule, WHEN it is saved, THEN the system blocks with "Default Redirect URI must be one of the Redirect URIs" |
| System Impact | table `oauth_client` in service `identity`; controller `services/identity/controllers/oauth_client.js` |

### IT-12: OAuth Provider Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-12 |
| Requirement Name | OAuth Provider Settings |
| Module | Integrations / DocType OAuth Provider Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/oauth_provider_settings.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\oauth_provider_settings\oauth_provider_settings.py` — 0 class members, 0 module functions |
| Description | The system shall maintain OAuth Provider Settings records in the Integrations module. Business logic hooks executed on the document pipeline: validate. Data model: 1 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid OAuth Provider Settings, WHEN saved, THEN it is persisted and readable via /api/resource/OAuth Provider Settings |
| System Impact | table `oauth_provider_settings` in service `integrations`; controller `services/integrations/controllers/oauth_provider_settings.js` |

### IT-13: OAuth Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-13 |
| Requirement Name | OAuth Settings |
| Module | Integrations / DocType OAuth Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/oauth_settings.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\oauth_settings\oauth_settings.py` — 0 class members, 0 module functions |
| Description | The system shall maintain OAuth Settings records in the Integrations module. Flags: `show_auth_server_metadata`, `show_protected_resource_metadata`, `enable_dynamic_client_registration`, `skip_authorization`, `show_social_login_key_as_authorization_server`. Business logic hooks executed on the document pipeline: validate. Data model: 19 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid OAuth Settings, WHEN saved, THEN it is persisted and readable via /api/resource/OAuth Settings |
| System Impact | table `oauth_settings` in service `integrations`; controller `services/integrations/controllers/oauth_settings.js` |

### IT-14: Push Notification Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-14 |
| Requirement Name | Push Notification Settings |
| Module | Integrations / DocType Push Notification Settings |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/push_notification_settings.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\push_notification_settings\push_notification_settings.py` — 2 class members, 0 module functions |
| Description | The system shall maintain Push Notification Settings records in the Integrations module. Flags: `enable_push_notification_relay`. Business logic hooks executed on the document pipeline: validate. Data model: 5 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid Push Notification Settings, WHEN saved, THEN it is persisted and readable via /api/resource/Push Notification Settings |
| System Impact | table `push_notification_settings` in service `integrations`; controller `services/integrations/controllers/push_notification_settings.js` |

### IT-15: Social Login Key [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-15 |
| Requirement Name | Social Login Key |
| Module | Integrations / DocType Social Login Key |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/social_login_key.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\social_login_key\social_login_key.py` — 4 class members, 1 module functions; lifecycle hooks pending port: autoname |
| Description | The system shall maintain Social Login Key records in the Integrations module. Required fields: `provider_name` (Provider Name). Flags: `enable_social_login`, `custom_base_url`, `show_in_resource_metadata`, `trust_email_without_verified_claim`, `trust_any_tenant`. The system shall reject the record with `Provider Name is required` when the rule fails. The system shall reject the record with `Client ID + Secret required when enabled` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 28 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new Social Login Key, WHEN required fields (provider_name) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Social Login Key violating the rule, WHEN it is saved, THEN the system blocks with "Provider Name is required"<br>- GIVEN a Social Login Key violating the rule, WHEN it is saved, THEN the system blocks with "Client ID + Secret required when enabled" |
| System Impact | table `social_login_key` in service `integrations`; controller `services/integrations/controllers/social_login_key.js` |

### IT-16: Token Cache [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-16 |
| Requirement Name | Token Cache |
| Module | Integrations / DocType Token Cache |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Integrations module — doctype spec `identity/doctypes/token_cache.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\token_cache\token_cache.py` — 5 class members, 0 module functions |
| Description | The system shall maintain Token Cache records in the Integrations module. Each record shall be named per rule `format:{connected_app}-{user}`. References: `user` → User; `connected_app` → Connected App. Child tables: `scopes` (OAuth Scope). Business logic hooks executed on the document pipeline: validate. Data model: 10 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a valid Token Cache, WHEN saved, THEN it is persisted and readable via /api/resource/Token Cache |
| System Impact | table `token_cache` in service `identity`; controller `services/identity/controllers/token_cache.js` |

### IT-17: Webhook [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-17 |
| Requirement Name | Webhook |
| Module | Integrations / DocType Webhook |
| Priority | P1 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/webhook.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\webhook\webhook.py` — 12 class members, 12 module functions; lifecycle hooks pending port: on_update; whitelisted: get_all_queues |
| Description | The system shall maintain Webhook records in the Integrations module. Each record shall be named per rule `prompt`. Required fields: `webhook_doctype` (DocType), `request_url` (Request URL), `request_method` (Request Method). References: `webhook_doctype` → DocType. Child tables: `webhook_headers` (Webhook Header); `webhook_data` (Webhook Data). Flags: `enable_security`, `enabled`, `is_dynamic_url`. The system shall reject the record with `Webhook DocType is required` when the rule fails. The system shall reject the record with `Doc Event is required` when the rule fails. The system shall reject the record with `Request URL is required` when the rule fails. The system shall reject the record with `Header rows need key` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 26 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a new Webhook, WHEN required fields (webhook_doctype, request_url, request_method) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Webhook violating the rule, WHEN it is saved, THEN the system blocks with "Webhook DocType is required"<br>- GIVEN a Webhook violating the rule, WHEN it is saved, THEN the system blocks with "Doc Event is required"<br>- GIVEN a Webhook violating the rule, WHEN it is saved, THEN the system blocks with "Request URL is required"<br>- GIVEN a Webhook violating the rule, WHEN it is saved, THEN the system blocks with "Header rows need key" |
| System Impact | table `webhook` in service `integrations`; controller `services/integrations/controllers/webhook.js` |

### IT-18: Webhook Request Log [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | IT-18 |
| Requirement Name | Webhook Request Log |
| Module | Integrations / DocType Webhook Request Log |
| Priority | P2 |
| Actor | System Manager |
| Source | ERPNext Integrations module — doctype spec `integrations/doctypes/webhook_request_log.json` + ported controller |
| Python Source | `frappe\frappe\integrations\doctype\webhook_request_log\webhook_request_log.py` — 2 class members, 0 module functions |
| Description | The system shall maintain Webhook Request Log records in the Integrations module. References: `user` → User; `webhook` → Webhook. The system shall reject the record with `URL is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Integrations. |
| Acceptance Criteria | - GIVEN a Webhook Request Log violating the rule, WHEN it is saved, THEN the system blocks with "URL is required" |
| System Impact | table `webhook_request_log` in service `integrations`; controller `services/integrations/controllers/webhook_request_log.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **LDAP Group Mapping** (`ldap_group_mapping`) — child rows
- **OAuth Client Role** (`oauth_client_role`) — child rows
- **OAuth Scope** (`oauth_scope`) — child rows
- **Query Parameters** (`query_parameters`) — child rows
- **Webhook Data** (`webhook_data`) — child rows
- **Webhook Header** (`webhook_header`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Sidebar** (1):

- Integrations

**Workspace** (1):

- Integrations

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `integrations/google_oauth.py` | 5 | callback |
| `integrations/oauth2_logins.py` | 10 | — |
| `integrations/oauth2.py` | 23 | approve |
| `integrations/test_frappecloud_billing.py` | 1 | — |
| `integrations/test_google_oauth.py` | 1 | — |
| `integrations/utils.py` | 13 | — |
