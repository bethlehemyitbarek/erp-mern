# Module 19: Email

**17 DocTypes** — 13 standalone, 4 child tables.

## Functional Requirements

Email subsystem: accounts (SMTP/IMAP), domains, groups + members, queues + flag queues, rules, templates, unsubscribes, unhandled mail, auto email reports.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Auto Email Report | doc | `auto` | integrations | ✓ |
| Document Follow | doc | `auto` | integrations | ✓ |
| Email Account | doc | `field:email_account_name` | integrations | ✓ |
| Email Domain | doc | `field:domain_name` | integrations | ✓ |
| Email Flag Queue | doc | `auto` | integrations | ✓ |
| Email Group | doc | `field:title` | integrations | ✓ |
| Email Group Member | doc | `hash` | integrations | ✓ |
| Email Queue | doc | `hash` | integrations | ✓ |
| Email Queue Recipient | child | `auto` | integrations | — |
| Email Rule | doc | `field:email_id` | integrations | ✓ |
| Email Template | doc | `Prompt` | integrations | ✓ |
| Email Unsubscribe | doc | `auto` | integrations | ✓ |
| IMAP Folder | child | `auto` | integrations | — |
| Notification | doc | `Prompt` | integrations | ✓ |
| Notification Recipient | child | `auto` | integrations | — |
| Reply To Address | child | `auto` | integrations | — |
| Unhandled Email | doc | `auto` | integrations | ✓ |

---

### Auto Email Report

*standalone · tracked — module Email, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Report Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `report` | Report | Link | Report | ✓ |  |  |  |  |  |
| 2 | `user` | Based on Permissions For User | Link | User | ✓ | User |  |  |  |  |
| 3 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `report_type` | Report Type | Read Only |  |  |  |  |  |  |  |
| 6 | `filter_data` | Filter Data | Section Break |  |  |  |  |  |  |  |
| 7 | `send_if_data` | Send only if there is any data | Check |  |  | 1 |  |  |  |  |
| 8 | `data_modified_till` | Only Send Records Updated in Last X Hours | Int |  |  |  |  |  |  | Zero means send records updated at anytime |
| 9 | `no_of_rows` | No of Rows | Int |  |  | 100 |  |  |  |  |
| 10 | `report_filters` | Report Filters | Section Break |  |  |  |  |  |  |  |
| 11 | `filters_display` | Filters Display | HTML |  |  |  |  |  |  |  |
| 12 | `filters` | Filters | Text |  |  |  |  |  | ✓ |  |
| 13 | `filter_meta` | Filter Meta | Text |  |  |  |  |  | ✓ |  |
| 14 | `dynamic_report_filters_section` | Dynamic Report Filters | Section Break |  |  |  |  |  |  |  |
| 15 | `from_date_field` | From Date Field | Select |  |  |  |  |  |  |  |
| 16 | `to_date_field` | To Date Field | Select |  |  |  |  |  |  |  |
| 17 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `dynamic_date_period` | Period | Select |  Daily Weekly Monthly Quarterly Half Yearly Yearly |  |  |  |  |  |  |
| 19 | `email_settings` | Email Settings | Section Break |  |  |  |  |  |  |  |
| 20 | `email_to` | Email To | Small Text |  | ✓ |  |  |  |  | For multiple addresses, enter the address on different line. e.g. test@test.com ⏎ test1@test.com |
| 21 | `day_of_week` | Day of Week | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday |  | Monday |  |  |  |  |
| 22 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `frequency` | Frequency | Select | Daily Weekdays Weekly Monthly | ✓ |  | ✓ |  |  |  |
| 24 | `format` | Format | Select | HTML XLSX CSV PDF | ✓ |  |  |  |  |  |
| 25 | `section_break_15` | Message | Section Break |  |  |  |  |  |  |  |
| 26 | `description` | Message | Text Editor |  |  |  |  |  |  |  |
| 27 | `reference_report` | Reference Report | Data |  |  |  |  |  | ✓ |  |
| 28 | `sender` | Sender | Link | Email Account |  |  |  |  |  |  |
| 29 | `use_first_day_of_period` | Use First Day of Period | Check |  |  | 0 |  |  |  | To begin the date range at the start of the chosen period. For example, if 'Year' is selected as the period, the report will start from January 1st of the current year. |

- **Ported logic** (`services/integrations/controllers/auto_email_report.js`): hooks [validate]

### Document Follow

*standalone — module Email, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ref_doctype` | Doctype | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `ref_docname` | Document Name | Dynamic Link | ref_doctype | ✓ |  | ✓ |  |  |  |
| 3 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/integrations/controllers/document_follow.js`): hooks [validate]

### Email Account

*standalone · tracked · naming:By fieldname — module Email, service `integrations`*
- **Naming:** `field:email_account_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Inbox User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Report Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_id` | Email Address | Data | Email | ✓ |  | ✓ |  |  |  |
| 2 | `login_id_is_different` | Use different Email ID | Check |  |  | 0 |  |  |  |  |
| 3 | `login_id` | Alternative Email ID | Data |  |  |  |  |  |  |  |
| 4 | `password` | Password | Password |  |  |  |  |  |  |  |
| 5 | `awaiting_password` | Awaiting password | Check |  |  | 0 |  |  |  |  |
| 6 | `ascii_encode_password` | Use ASCII encoding for password | Check |  |  | 0 |  |  |  |  |
| 7 | `email_account_name` | Email Account Name | Data |  |  |  |  | ✓ |  | e.g. "Support", "Sales", "Jerry Yang" |
| 8 | `domain` | Domain | Link | Email Domain |  |  | ✓ |  |  |  |
| 9 | `service` | Service | Select |  Frappe Mail GMail Sendgrid SparkPost Yahoo Mail Outlook.com Yandex.Mail |  |  |  |  |  |  |
| 10 | `mailbox_settings` | Incoming (POP/IMAP) Settings | Section Break |  |  |  |  |  |  |  |
| 11 | `enable_incoming` | Enable Incoming | Check |  |  | 0 |  |  |  |  |
| 12 | `use_imap` | Use IMAP | Check |  |  | 0 |  |  |  |  |
| 13 | `email_server` | Incoming Server | Data |  |  |  |  |  |  | e.g. pop.gmail.com / imap.gmail.com |
| 14 | `use_ssl` | Use SSL | Check |  |  | 0 |  |  |  |  |
| 15 | `attachment_limit` | Attachment Limit (MB) | Int |  |  |  |  |  |  | Ignore attachments over this size |
| 16 | `append_to` | Append To | Link | DocType |  |  |  |  |  | Append as communication against this DocType (must have fields: "Sender" and "Subject"). These fields can be defined in the email settings section of the appended doctype. |
| 17 | `default_incoming` | Default Incoming | Check |  |  | 0 |  |  |  | e.g. replies@yourcomany.com. All replies will come to this inbox. |
| 18 | `email_sync_option` | Email Sync Option | Select | ALL UNSEEN |  | UNSEEN |  |  |  |  |
| 19 | `initial_sync_count` | Initial Sync Count | Select | 100 250 500 |  | 250 |  |  |  | Total number of emails to sync in initial sync process |
| 20 | `section_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `notify_if_unreplied` | Notify if unreplied | Check |  |  | 0 |  |  |  |  |
| 22 | `unreplied_for_mins` | Notify if unreplied for (in mins) | Int |  |  | 30 |  |  |  |  |
| 23 | `send_notification_to` | Send Notification to | Small Text |  |  |  |  |  |  | List of email addresses, separated by comma or new line. |
| 24 | `outgoing_mail_settings` | Outgoing (SMTP) Settings | Section Break |  |  |  |  |  |  |  |
| 25 | `enable_outgoing` | Enable Outgoing | Check |  |  | 0 |  |  |  |  |
| 26 | `smtp_server` | Outgoing Server | Data |  |  |  |  |  |  | e.g. smtp.gmail.com |
| 27 | `use_tls` | Use TLS | Check |  |  | 0 |  |  |  |  |
| 28 | `smtp_port` | Port | Data |  |  |  |  |  |  | If non standard port (e.g. 587). If on Google Cloud, try port 2525. |
| 29 | `default_outgoing` | Default Outgoing | Check |  |  | 0 |  |  |  | Notifications and bulk mails will be sent from this outgoing server. |
| 30 | `always_use_account_email_id_as_sender` | Always use this email address as sender address | Check |  |  | 0 |  |  |  |  |
| 31 | `always_use_account_name_as_sender_name` | Always use this name as sender name | Check |  |  | 0 |  |  |  |  |
| 32 | `send_unsubscribe_message` | Send unsubscribe message in email | Check |  |  | 1 |  |  |  |  |
| 33 | `track_email_status` | Track Email Status | Check |  |  | 1 |  |  |  | Track if your email has been opened by the recipient. <br> Note: If you're sending to multiple recipients, even if 1 recipient reads the email, it'll be considered "Opened" |
| 34 | `no_smtp_authentication` | Disable SMTP server authentication | Check |  |  | 0 |  |  |  |  |
| 35 | `signature_section` | Signature | Section Break |  |  |  |  |  |  |  |
| 36 | `add_signature` | Add Signature | Check |  |  | 0 |  |  |  |  |
| 37 | `signature` | Signature | Text Editor |  |  |  |  |  |  |  |
| 38 | `auto_reply` | Auto Reply | Section Break |  |  |  |  |  |  |  |
| 39 | `enable_auto_reply` | Enable Auto Reply | Check |  |  | 0 |  |  |  |  |
| 40 | `auto_reply_message` | Auto Reply Message | Text Editor |  |  |  |  |  |  | ProTip: Add <code>Reference: {{ reference_doctype }} {{ reference_name }}</code> to send document reference |
| 41 | `set_footer` | Footer | Section Break |  |  |  |  |  |  |  |
| 42 | `footer` | Footer Content | Text Editor |  |  |  |  |  |  |  |
| 43 | `uidvalidity` | UIDVALIDITY | Data |  |  |  |  |  | ✓ |  |
| 44 | `uidnext` | UIDNEXT | Int |  |  |  |  |  | ✓ |  |
| 45 | `section_break_12` | Document Linking | Section Break |  |  |  |  |  |  |  |
| 46 | `enable_automatic_linking` | Enable Automatic Linking in Documents | Check |  |  | 0 |  |  |  |  |
| 47 | `incoming_port` | Port | Data |  |  |  |  |  |  | If non-standard port (e.g. POP3: 995/110, IMAP: 993/143) |
| 48 | `append_emails_to_sent_folder` | Append Emails to Sent Folder | Check |  |  | 0 |  |  |  |  |
| 49 | `use_ssl_for_outgoing` | Use SSL | Check |  |  | 0 |  |  |  |  |
| 50 | `create_contact` | Create Contacts from Incoming Emails | Check |  |  | 1 |  |  |  |  |
| 51 | `brand_logo` | Brand Logo | Attach Image |  |  |  |  |  |  |  |
| 52 | `authentication_column` | Authentication | Section Break |  |  |  |  |  |  |  |
| 53 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 55 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 56 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 57 | `account_section` | Account | Section Break |  |  |  |  |  |  |  |
| 58 | `imap_folder` | IMAP Folder | Table | IMAP Folder |  |  |  |  |  |  |
| 59 | `section_break_25` | IMAP Details | Section Break |  |  |  |  |  |  |  |
| 60 | `authorize_api_access` | Authorize API Access | Button |  |  |  |  |  |  |  |
| 61 | `auth_method` | Method | Select | Basic OAuth |  | Basic |  |  |  |  |
| 62 | `use_starttls` | Use STARTTLS | Check |  |  | 0 |  |  |  |  |
| 63 | `connected_app` | Connected App | Link | Connected App |  |  |  |  |  |  |
| 64 | `connected_user` | Connected User | Link | User |  |  |  |  |  |  |
| 65 | `validate_ssl_certificate` | Validate SSL Certificate | Check |  |  | 1 |  |  |  |  |
| 66 | `incoming_popimap_tab` | Incoming | Tab Break |  |  |  |  |  |  |  |
| 67 | `frappe_mail_site` | Frappe Mail Site | Data |  |  | https://frappemail.com |  |  |  |  |
| 68 | `outgoing_tab` | Outgoing | Tab Break |  |  |  |  |  |  |  |
| 69 | `column_break_h5pd` |  | Column Break |  |  |  |  |  |  |  |
| 70 | `section_break_uc6h` |  | Section Break |  |  |  |  |  |  |  |
| 71 | `column_break_uynb` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `validate_frappe_mail_settings` | Validate Frappe Mail Settings | Button |  |  |  |  |  |  |  |
| 73 | `api_key` | API Key | Data |  |  |  |  |  |  |  |
| 74 | `api_secret` | API Secret | Password |  |  |  |  |  |  |  |
| 75 | `backend_app_flow` | Authenticate as Service Principal | Check |  |  | 0 |  |  |  |  |
| 76 | `sent_folder_name` | Sent Folder Name | Data |  |  |  |  |  |  |  |
| 77 | `always_bcc` | Always BCC Address | Data | Email |  |  |  |  |  | Use this, for example, if all sent emails should also be send to an archive. |
| 78 | `last_received_at` | Last Received At | Datetime |  |  |  |  |  |  |  |
| 79 | `add_x_original_from` | Add X-Original-From header | Check |  |  | 1 |  |  |  |  |
| 80 | `add_reply_to_header` | Add Reply-To header | Check |  |  | 1 |  |  |  |  |
| 81 | `headers_section` | Headers | Section Break |  |  |  |  |  |  |  |
| 82 | `section_break_jdoz` |  | Section Break |  |  |  |  |  |  |  |
| 83 | `column_break_wojv` |  | Column Break |  |  |  |  |  |  |  |
| 84 | `column_break_mcbu` |  | Column Break |  |  |  |  |  |  |  |
| 85 | `reply_to_addresses` | Reply-To Addresses | Table | Reply To Address |  |  |  |  |  | Addresses added here will be used as the Reply-To header for outgoing emails sent from this account. |
| 86 | `dsn_notify_type` | Delivery Status Notification Type | Select |  SUCCESS FAILURE DELAY SUCCESS,FAILURE SUCCESS,FAILURE,DELAY NEVER |  |  |  |  |  | Select which delivery events should trigger a delivery status notification (DSN) from the SMTP server. |

- **Ported logic** (`services/integrations/controllers/email_account.js`): hooks [autoname, validate]

### Email Domain

*standalone · tracked · naming:By fieldname — module Email, service `integrations`*
- **Naming:** `field:domain_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_settings` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `domain_name` | Domain Name | Data |  | ✓ |  |  | ✓ |  |  |
| 3 | `mailbox_settings` | Incoming Settings | Section Break |  |  |  |  |  |  |  |
| 4 | `email_server` | Incoming Server | Data |  | ✓ |  | ✓ |  |  | e.g. pop.gmail.com / imap.gmail.com |
| 5 | `use_imap` | Use IMAP | Check |  |  | 0 |  |  |  |  |
| 6 | `use_ssl` | Use SSL | Check |  |  | 0 |  |  |  |  |
| 7 | `use_starttls` | Use STARTTLS | Check |  |  | 0 |  |  |  |  |
| 8 | `attachment_limit` | Attachment Limit (MB) | Int |  |  |  |  |  |  | Ignore attachments over this size |
| 9 | `outgoing_mail_settings` | Outgoing Settings | Section Break |  |  |  |  |  |  |  |
| 10 | `smtp_server` | Outgoing Server | Data |  | ✓ |  | ✓ |  |  | e.g. smtp.gmail.com |
| 11 | `use_tls` | Use TLS | Check |  |  | 0 |  |  |  |  |
| 12 | `smtp_port` | Port | Data |  |  |  |  |  |  | If non standard port (e.g. 587) |
| 13 | `incoming_port` | Port | Data |  |  |  |  |  |  | If non-standard port (e.g. POP3: 995/110, IMAP: 993/143) |
| 14 | `append_emails_to_sent_folder` | Append Emails to Sent Folder | Check |  |  | 0 |  |  |  |  |
| 15 | `use_ssl_for_outgoing` | Use SSL | Check |  |  | 0 |  |  |  |  |
| 16 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `validate_ssl_certificate` | Validate SSL Certificate | Check |  |  | 1 |  |  |  |  |
| 19 | `validate_ssl_certificate_for_outgoing` | Validate SSL Certificate | Check |  |  | 1 |  |  |  |  |
| 20 | `sent_folder_name` | Sent Folder Name | Data |  |  | Sent |  |  |  | Some mailboxes require a different Sent Folder Name e.g. "INBOX.Sent" |

- **Ported logic** (`services/integrations/controllers/email_domain.js`): hooks [autoname, validate]

### Email Flag Queue

*standalone — module Email, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `is_completed` | Is Completed | Check |  |  | 0 |  |  |  |  |
| 2 | `communication` | Communication | Data |  |  |  |  |  |  |  |
| 3 | `action` | Action | Select | Read Unread |  |  |  |  |  |  |
| 4 | `email_account` | Email Account | Data |  |  |  |  |  | ✓ |  |
| 5 | `uid` | UID | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/integrations/controllers/email_flag_queue.js`): hooks [validate]

### Email Group

*standalone · tracked · naming:By fieldname — module Email, service `integrations`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Newsletter Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `total_subscribers` | Total Subscribers | Int |  |  | 0 | ✓ |  |  |  |
| 3 | `confirmation_email_template` | Confirmation Email Template | Link | Email Template |  |  |  |  |  |  |
| 4 | `welcome_email_template` | Welcome Email Template | Link | Email Template |  |  |  |  |  |  |
| 5 | `sign_up_and_confirmation_section` | Sign Up and Confirmation | Section Break |  |  |  |  |  |  |  |
| 6 | `welcome_url` | Welcome URL | Data | URL |  |  |  |  |  | Redirect to this URL after successful confirmation. |
| 7 | `add_query_parameters` | Add Query Parameters | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/email_group.js`): hooks [autoname, validate]

### Email Group Member

*standalone · tracked · naming:Random — module Email, service `integrations`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Newsletter Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_group` | Email Group | Link | Email Group | ✓ |  | ✓ |  |  |  |
| 2 | `email` | Email | Data | Email | ✓ |  | ✓ |  |  |  |
| 3 | `unsubscribed` | Unsubscribed | Check |  |  | 0 | ✓ |  |  |  |

- **Ported logic** (`services/integrations/controllers/email_group_member.js`): hooks [validate]

### Email Queue

*standalone · tracked · naming:Random — module Email, service `integrations`*
- **Naming:** `hash`
- Email Queue records.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sender` | Sender | Data | Email |  |  |  |  |  |  |
| 2 | `recipients` | Recipient | Table | Email Queue Recipient |  |  |  |  |  |  |
| 3 | `show_as_cc` | Show as cc | Small Text |  |  |  |  |  |  |  |
| 4 | `message` | Message | Code |  |  |  |  |  |  |  |
| 5 | `status` | Status | Select | Not Sent Sending Sent Partially Sent Error |  | Not Sent | ✓ |  | ✓ |  |
| 6 | `error` | Error | Code |  |  |  |  |  |  |  |
| 7 | `message_id` | Message ID | Small Text |  |  |  |  |  |  |  |
| 8 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 9 | `reference_name` | Reference DocName | Data |  |  |  |  |  |  |  |
| 10 | `communication` | Communication | Link | Communication |  |  |  |  |  |  |
| 11 | `send_after` | Send After | Datetime |  |  |  |  |  |  |  |
| 12 | `priority` | Priority | Int |  |  | 1 |  |  |  |  |
| 13 | `add_unsubscribe_link` | Add Unsubscribe Link | Check |  |  | 1 |  |  |  |  |
| 14 | `unsubscribe_method` | Unsubscribe Method | Data |  |  |  |  |  |  |  |
| 15 | `email_read_tracker_url` | Email Read Tracker URL | Small Text |  |  |  |  |  |  |  |
| 16 | `expose_recipients` | Expose Recipients | Data |  |  |  |  |  |  |  |
| 17 | `attachments` | Attachments | Code |  |  |  |  |  |  |  |
| 18 | `retry` | Retry | Int |  |  | 0 |  |  |  |  |
| 19 | `email_account` | Email Account | Link | Email Account |  |  |  |  |  |  |
| 20 | `unsubscribe_params` | Unsubscribe Params | Code |  |  |  |  |  |  |  |
| 21 | `raw_html` | Send As Raw HTML | Check |  |  | 0 |  |  |  | Raw HTML emails are rendered as complete Jinja templates. Otherwise, emails are wrapped in the standard.html email template, which inserts brand_logo, header and footer. |
| 22 | `redact_message_after_send` | Redact Message After Send | Check |  |  | 0 |  |  |  | Replace the message body with a placeholder once the email has been sent, so that sensitive content like password reset links is not retained in the queue. |

- **Ported logic** (`services/integrations/controllers/email_queue.js`): hooks [validate]

### Email Rule

*standalone — module Email, service `integrations`*
- **Naming:** `field:email_id`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_id` | Email ID | Data | Email |  |  |  | ✓ |  |  |
| 2 | `is_spam` | Is Spam | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/email_rule.js`): hooks [validate]

### Email Template

*standalone · tracked · naming:Set by user — module Email, service `integrations`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject` | Subject | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `reference_doctype` | Reference DocType | Link | DocType |  |  |  |  |  |  |
| 3 | `response` | Response | Text Editor |  |  |  | ✓ |  |  |  |
| 4 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `email_reply_help` | Email Reply Help | HTML | <h4>Email Reply Example</h4>  <pre>Order Overdue  Transaction {{ name }} has exceeded Due Date. Please take necessary action.  Details  - Customer: {{ customer }} - Amount: {{ grand_total }} </pre>  <h4>How to get fieldnames</h4>  <p>The fieldnames you can use in your email template are the fields in the document from which you are sending the email. You can find out the fields of any documents via Setup &gt; Customize Form View and selecting the document type (e.g. Sales Invoice)</p>  <h4>Templating</h4>  <p>Templates are compiled using the Jinja Templating Language. To learn more about Jinja, <a class="strong" href="http://jinja.pocoo.org/docs/dev/templates/">read this documentation.</a></p>  |  |  |  |  |  |  |
| 6 | `use_html` | Use HTML | Check |  |  | 0 |  |  |  |  |
| 7 | `response_html` | Response | Code | Jinja |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/email_template.js`): hooks [validate]

### Email Unsubscribe

*standalone · tracked — module Email, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email` | Email | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `reference_doctype` | Reference Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  | ✓ |  |  |  |
| 4 | `global_unsubscribe` | Global Unsubscribe | Check |  |  | 0 | ✓ |  |  |  |

- **Ported logic** (`services/integrations/controllers/email_unsubscribe.js`): hooks [validate]

### Notification

*standalone · tracked · naming:Set by user — module Email, service `integrations`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `channel` | Channel | Select | Email Webhook System Notification SMS | ✓ | Email |  |  |  |  |
| 4 | `notification_webhook_url` | Notification Webhook URL | Link | Notification Webhook URL |  |  |  |  |  | Add a <a href="/desk/notification-webhook-url">Notification Webhook URL</a> provided by your notification service. |
| 5 | `filters` | Filters | Code | JSON |  |  |  |  | ✓ |  |
| 6 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 7 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 8 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 9 | `col_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `event` | Send Alert On | Select |  New Save Submit Cancel Days After Days Before Minutes After Minutes Before Value Change Method | ✓ |  | ✓ |  |  |  |
| 11 | `method` | Trigger Method | Data |  |  |  |  |  |  | Trigger on valid methods like "before_insert", "after_update", etc (will depend on the DocType selected) |
| 12 | `date_changed` | Reference Date | Select |  |  |  |  |  |  | Send alert if date matches this field's value |
| 13 | `days_in_advance` | Days Before or After | Int |  |  | 0 |  |  |  | Send days before or after the reference date |
| 14 | `value_changed` | Value Changed | Select |  |  |  |  |  |  | Send alert if this field's value changes |
| 15 | `sender` | Sender | Link | Email Account |  |  |  |  |  |  |
| 16 | `sender_email` | Sender Email | Data | Email |  |  |  |  |  |  |
| 17 | `section_break_9` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `condition` | Condition | Code |  |  |  | ✓ |  |  | Optional: The alert will be sent if this expression is true |
| 19 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `html_7` |  | HTML | <p><strong>{{ __("Condition Examples") }}:</strong></p> <pre><code class="language-python">doc.status=="Open"<br>doc.due_date==nowdate()<br>doc.total &gt; 40000 </code></pre>  |  |  |  |  |  |  |
| 21 | `property_section` | Set Property After Alert | Section Break |  |  |  |  |  |  |  |
| 22 | `set_property_after_alert` | Set Property After Alert | Select |  |  |  |  |  |  |  |
| 23 | `property_value` | Value To Be Set | Data |  |  |  |  |  |  |  |
| 24 | `column_break_5` | Recipients | Section Break |  |  |  |  |  |  |  |
| 25 | `recipients` | Recipients | Table | Notification Recipient |  |  |  |  |  |  |
| 26 | `message_sb` | Content | Section Break |  |  |  |  |  |  |  |
| 27 | `email_template` | Email Template | Link | Email Template |  |  |  |  |  | Send this notification's content from an Email Template instead of Subject/Message. |
| 28 | `subject` | Subject | Data |  |  |  | ✓ |  |  | For a dynamic subject, use Jinja tags like this: <code>{{ doc.name }} Delivered</code> |
| 29 | `message` | Message | Code | Jinja |  | Add your message here |  |  |  |  |
| 30 | `message_examples` | Message Examples | HTML | <h5>Message Example</h5>  <pre>&lt;h3&gt;Order Overdue&lt;/h3&gt;  &lt;p&gt;Transaction {{ doc.name }} has exceeded Due Date. Please take necessary action.&lt;/p&gt;  &lt;!-- show last comment --&gt; {% if comments %} Last comment: {{ comments[-1].comment }} by {{ comments[-1].by }} {% endif %}  &lt;h4&gt;Details&lt;/h4&gt;  &lt;ul&gt; &lt;li&gt;Customer: {{ doc.customer }} &lt;li&gt;Amount: {{ doc.grand_total }} &lt;/ul&gt; </pre> |  |  |  |  |  |  |
| 31 | `view_properties` | View Properties (via Customize Form) | Button |  |  |  |  |  |  |  |
| 32 | `column_break_25` | Attachment Settings | Section Break |  |  |  |  |  |  |  |
| 33 | `attach_print` | Attach Print | Check |  |  | 0 |  |  |  |  |
| 34 | `print_format` | Print Format | Link | Print Format |  |  |  |  |  |  |
| 35 | `send_system_notification` | Send System Notification | Check |  |  | 0 |  |  |  | If enabled, the notification will show up in the notifications dropdown on the top right corner of the navigation bar. |
| 36 | `notification_type` | Notification Type | Link | Notification Type |  | Alert |  |  |  | Category for the in-app notification. Used for filtering and per-user email preferences. |
| 37 | `send_to_all_assignees` | Send To All Assignees | Check |  |  | 0 |  |  |  |  |
| 38 | `message_type` | Message Type | Select | Markdown HTML Plain Text |  | Markdown |  |  |  |  |
| 39 | `datetime_changed` | Reference Datetime | Select |  |  |  |  |  |  | Send alert if datetime matches this field's value |
| 40 | `minutes_offset` | Minutes Offset | Int |  |  | 0 |  |  |  | Send <b>at the earliest</b> this number of minutes before or after the reference datetime. The actual sending may be delayed by up to 5 minutes due to the scheduler's trigger cadence. |
| 41 | `datetime_last_run` | Last Run | Datetime |  |  |  |  |  |  |  |
| 42 | `condition_type` | Condition Type | Select | Python Filters |  | Python |  |  |  |  |
| 43 | `filters_editor` | Filters Editor | HTML |  |  |  |  |  |  |  |
| 44 | `filters_section` | Filters | Section Break |  |  |  |  |  |  |  |
| 45 | `column_break_llcs` |  | Column Break |  |  |  |  |  |  |  |
| 46 | `attach_files` | Attach Files | Select |  From Field All |  |  |  |  |  |  |
| 47 | `from_attach_field` | From Attach Field | Select |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/notification.js`): hooks [validate]

### Unhandled Email

*standalone — module Email, service `integrations`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_account` | Email Account | Link | Email Account |  |  | ✓ |  |  |  |
| 2 | `uid` | UID | Data |  |  |  |  |  |  |  |
| 3 | `reason` | Reason | Long Text |  |  |  | ✓ |  |  |  |
| 4 | `message_id` | Message-id | Code |  |  |  |  |  |  |  |
| 5 | `raw` | Raw Email | Code |  |  |  |  |  |  |  |

- **Ported logic** (`services/integrations/controllers/unhandled_email.js`): hooks [validate]

---

## Child Tables

### Email Queue Recipient

*child table — module Email, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `recipient` | Recipient | Data | Email |  |  | ✓ |  |  |  |
| 2 | `status` | Status | Select |  Not Sent Sent |  | Not Sent | ✓ |  |  |  |
| 3 | `error` | Error | Code |  |  |  |  |  |  |  |

### IMAP Folder

*child table · tracked — module Email, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `folder_name` | Folder Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `append_to` | Append To | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `uidvalidity` | UIDVALIDITY | Data |  |  |  |  |  | ✓ |  |
| 4 | `uidnext` | UIDNEXT | Data |  |  |  |  |  | ✓ |  |
| 5 | `sync_from_uid` | Sync From UID | Int |  |  |  |  |  | ✓ |  |

### Notification Recipient

*child table — module Email, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cc` | CC | Code |  |  |  |  |  |  | Optional: Always send to these ids. Each Email Address on a new row |
| 2 | `bcc` | BCC | Code |  |  |  |  |  |  |  |
| 3 | `condition` | Condition | Data |  |  |  | ✓ |  |  | Expression, Optional |
| 4 | `receiver_by_document_field` | Receiver By Document Field | Select |  |  |  | ✓ |  |  |  |
| 5 | `receiver_by_role` | Receiver By Role | Link | Role |  |  | ✓ |  |  |  |

### Reply To Address

*child table — module Email, service `integrations`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `_name` | Name | Data |  |  |  | ✓ |  |  |  |
| 2 | `column_break_xtxq` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `email` | Email | Data |  | ✓ |  | ✓ |  |  |  |
