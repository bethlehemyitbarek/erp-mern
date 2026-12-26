# Module 27: Core

**116 DocTypes** — 71 standalone, 45 child tables.

## Functional Requirements

Frappe framework data: DocTypes/fields/property setters/customization, users-visible framework tables (comments, versions, files, attachments, deleted docs), tags, notes, todos, events, addresses/contacts (see Contacts), errors + activity + access + audit logs, reports + prepared reports, dashboards + charts + number cards + kanban, workspaces + sidebars + desk icons/layouts, pages + modules + domains, packages, scheduling + RQ jobs, notifications, data import/export + bulk update, print formats, system + security + print + global-search + session settings, workflows (see Workflow module), translations, system console, submission queue, automation (see Automation module), naming rules + settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Access Log | doc | `hash` | identity | ✓ |
| Activity Log | doc | `auto` | identity | ✓ |
| Amended Document Naming Settings | child | `auto` | core | — |
| API Request Log | doc | `auto` | core | — |
| Attachment Queue | doc | `hash` | core | — |
| Audit Trail | single | `auto` | core | — |
| Background Task | doc | `field:task_id` | core | — |
| Block Module | child | `auto` | core | — |
| Comment | doc | `auto` | core | ✓ |
| Communication | doc | `auto` | core | ✓ |
| Communication Link | child | `auto` | core | — |
| Custom DocPerm | doc | `hash` | identity | ✓ |
| Custom Icon | doc | `field:icon_name` | core | — |
| Custom Role | doc | `hash` | core | — |
| Data Export | single | `auto` | core | ✓ |
| Data Import | doc | `{reference_doctype} Import-.#####` | core | ✓ |
| Data Import Log | doc | `auto` | core | — |
| Data Import Skipped Row | child | `auto` | core | — |
| Data Import Value Mapping | child | `auto` | core | — |
| DefaultValue | child | `hash` | core | — |
| Deleted Document | doc | `auto` | core | ✓ |
| DocField | child | `hash` | core | — |
| DocPerm | child | `hash` | identity | — |
| DocShare | doc | `hash` | core | ✓ |
| DocType | doc | `Prompt` | core | — |
| DocType Action | child | `auto` | core | — |
| DocType Layout | doc | `field:title` | core | — |
| DocType Layout Child Table | child | `auto` | core | — |
| DocType Layout Field | child | `auto` | core | — |
| DocType Link | child | `auto` | core | — |
| DocType Settings Map | doc | `auto` | core | — |
| DocType Settings Map Item | child | `auto` | core | — |
| DocType State | child | `auto` | core | — |
| Doctype To Sync | child | `auto` | core | — |
| Document Naming Rule | doc | `auto` | core | ✓ |
| Document Naming Rule Condition | child | `auto` | core | — |
| Document Naming Settings | single | `auto` | core | ✓ |
| Document Share Key | doc | `hash` | core | — |
| Domain | doc | `field:domain` | core | ✓ |
| Domain Settings | single | `auto` | core | ✓ |
| DuckDB Sync | submittable | `auto` | core | — |
| DuckDB Sync Item | child | `auto` | core | — |
| Dynamic Link | child | `auto` | core | — |
| Error Log | doc | `auto` | core | ✓ |
| File | doc | `auto` | core | ✓ |
| File Blob | doc | `hash` | core | — |
| Has Domain | child | `auto` | core | — |
| Has Role | child | `hash` | identity | — |
| Installed Application | child | `auto` | core | — |
| Installed Applications | single | `auto` | core | — |
| Language | doc | `field:language_code` | core | ✓ |
| Log Setting User | child | `field:user` | core | — |
| Log Settings | single | `auto` | core | — |
| Logs To Clear | child | `hash` | core | — |
| MapReduce Job | submittable | `autoincrement` | core | — |
| MapReduce Task | doc | `autoincrement` | core | — |
| MCP Access Role | child | `auto` | core | — |
| Module Def | doc | `field:module_name` | core | ✓ |
| Module Profile | doc | `field:module_profile_name` | identity | ✓ |
| Navbar Item | child | `auto` | core | — |
| Navbar Settings | single | `auto` | core | ✓ |
| Package | doc | `Prompt` | core | — |
| Package Import | doc | `format:Package Import at {creation}` | core | — |
| Package Release | doc | `auto` | core | — |
| Page | doc | `field:page_name` | core | ✓ |
| Patch Log | doc | `hash` | core | — |
| Permission Inspector | single | `auto` | core | ✓ |
| Permission Log | doc | `hash` | core | — |
| Permission Type | doc | `auto` | core | — |
| Prepared Report | doc | `hash` | core | ✓ |
| Recorder | doc | `auto` | core | — |
| Recorder Event | child | `auto` | core | — |
| Recorder Query | child | `auto` | core | — |
| Recorder Suggested Index | child | `auto` | core | — |
| Report | doc | `field:report_name` | core | ✓ |
| Report Column | child | `auto` | core | — |
| Report Filter | child | `auto` | core | — |
| Role | doc | `field:role_name` | identity | ✓ |
| Role Permission for Page and Report | single | `auto` | core | — |
| Role Profile | doc | `role_profile` | identity | ✓ |
| RQ Job | doc | `field:job_id` | core | — |
| RQ Worker | doc | `auto` | core | — |
| Scheduled Job Log | doc | `auto` | core | — |
| Scheduled Job Type | doc | `auto` | core | ✓ |
| Scheduler Event | doc | `auto` | core | ✓ |
| Security Settings | single | `auto` | core | ✓ |
| Security Settings Contact | child | `auto` | core | — |
| Security Settings Language | child | `auto` | core | — |
| Server Script | doc | `Prompt` | core | ✓ |
| Server Script Variable | child | `auto` | core | — |
| Session Default | child | `auto` | identity | — |
| Session Default Settings | single | `auto` | core | ✓ |
| SMS Log | doc | `SYS-SMS-.#####` | core | ✓ |
| SMS Parameter | child | `auto` | core | — |
| SMS Settings | single | `auto` | core | ✓ |
| Submission Queue | doc | `hash` | core | — |
| Success Action | doc | `field:ref_doctype` | core | ✓ |
| System Settings | single | `auto` | core | ✓ |
| Translation | doc | `hash` | core | ✓ |
| User | doc | `hash` | identity | ✓ |
| User Document Type | child | `auto` | core | — |
| User Email | child | `auto` | core | — |
| User Group | doc | `Prompt` | core | ✓ |
| User Group Member | child | `auto` | core | — |
| User Invitation | doc | `auto` | core | — |
| User Permission | doc | `auto` | identity | ✓ |
| User Role | child | `auto` | core | — |
| User Role Profile | child | `auto` | core | — |
| User Select Document Type | child | `auto` | core | — |
| User Session Display | child | `auto` | core | — |
| User Social Login | child | `auto` | identity | — |
| User Type | doc | `Prompt` | core | — |
| User Type Module | child | `auto` | core | — |
| User Workspaces | child | `auto` | core | — |
| Version | doc | `hash` | core | ✓ |
| View Log | doc | `auto` | core | ✓ |

---

### Access Log

*standalone · naming:Random — module Core, service `identity`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `export_from` | Export From | Data |  |  |  | ✓ |  |  |  |
| 2 | `user` | User | Link | User |  |  | ✓ |  |  |  |
| 3 | `timestamp` | Timestamp | Datetime |  |  | Now |  |  |  |  |
| 4 | `reference_document` | Reference Document | Data |  |  |  | ✓ |  |  |  |
| 5 | `file_type` | File Type | Data |  |  |  |  |  |  |  |
| 6 | `report_name` | Report Name | Data |  |  |  |  |  |  |  |
| 7 | `page` | HTML Page | HTML Editor |  |  |  |  |  |  |  |
| 8 | `log_data_section` | Log Data | Section Break |  |  |  |  |  |  |  |
| 9 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `private_file_section` | File Information | Section Break |  |  |  |  |  |  |  |
| 11 | `report_information_section` | Report Information | Section Break |  |  |  |  |  |  |  |
| 12 | `raw_information_log_section` | RAW Information Log | Section Break |  |  |  |  |  |  |  |
| 13 | `method` | Method | Data |  |  |  |  |  |  |  |
| 14 | `show_report` | Show Report | Button |  |  |  |  |  |  |  |
| 15 | `show_document` | Show Document | Button |  |  |  |  |  |  |  |
| 16 | `filters` | Filters | Code |  |  |  |  |  |  |  |
| 17 | `columns` | Columns / Fields | HTML Editor |  |  |  |  |  |  |  |

- **Ported logic** (`services/identity/controllers/access_log.js`): hooks [validate]

### Activity Log

*standalone — module Core, service `identity`*
- Keep track of all update feeds
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject` | Subject | Small Text |  | ✓ |  | ✓ |  |  |  |
| 2 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `content` | Message | Text Editor |  |  |  |  |  |  |  |
| 4 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `additional_info` | More Information | Section Break |  |  |  |  |  |  |  |
| 6 | `communication_date` | Date | Datetime |  |  | Now |  |  |  |  |
| 7 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `operation` | Operation | Select |  Login Logout Impersonate |  |  |  |  |  |  |
| 9 | `status` | Status | Select |  Success Failed Linked Closed |  |  | ✓ |  |  |  |
| 10 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 11 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 12 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 13 | `reference_owner` | Reference Owner | Read Only |  |  |  |  |  |  |  |
| 14 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `timeline_doctype` | Timeline DocType | Link | DocType |  |  |  |  |  |  |
| 16 | `timeline_name` | Timeline Name | Dynamic Link | timeline_doctype |  |  |  |  |  |  |
| 17 | `link_doctype` | Link DocType | Link | DocType |  |  |  |  |  |  |
| 18 | `link_name` | Link Name | Dynamic Link | link_doctype |  |  |  |  |  |  |
| 19 | `user` | User | Link | User |  | __user |  |  |  |  |
| 20 | `full_name` | Full Name | Data |  |  |  | ✓ |  |  |  |
| 21 | `ip_address` | IP Address | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/identity/controllers/activity_log.js`): hooks [validate]

### API Request Log

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `path` | Path | Data |  |  |  | ✓ |  |  |  |
| 2 | `user` | User | Link | User |  |  | ✓ |  |  |  |
| 3 | `method` | Method | Data |  |  |  | ✓ |  |  |  |

### Attachment Queue

*standalone · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `source_file` | Source File | Attach |  | ✓ |  | ✓ |  |  |  |
| 2 | `document_type` | Target Document Type | Link | DocType | ✓ |  | ✓ |  |  | The DocType this file is being written into. |
| 3 | `column_break_document` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `created_document` | Created Document | Dynamic Link | document_type |  |  | ✓ |  |  | The document this file was filed against. |

### Audit Trail

*standalone · single — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `doctype_name` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `document` | Document | Dynamic Link | doctype_name | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_peck` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_gppi` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `version_table` | version_table | HTML |  |  |  |  |  | ✓ |  |
| 6 | `rows_added` |  | HTML |  |  |  |  |  |  |  |
| 7 | `rows_removed` |  | HTML |  |  |  |  |  |  |  |
| 8 | `rows_added_section` | Rows Added | Section Break |  |  |  |  |  | ✓ |  |
| 9 | `rows_removed_section` | Rows Removed | Section Break |  |  |  |  |  | ✓ |  |
| 10 | `start_date` | Start Date | Date |  |  |  |  |  |  |  |
| 11 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 12 | `section_break_dfrx` | Date Range | Section Break |  |  |  |  |  |  |  |
| 13 | `column_break_ytzm` |  | Column Break |  |  |  |  |  |  |  |

### Background Task

*standalone · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:task_id`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `task_id` | Task ID | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `job_id` | Job ID | Data |  |  |  |  |  | ✓ |  |
| 3 | `task_name` | Task Name | Data |  | ✓ |  | ✓ |  |  |  |
| 4 | `status` | Status | Select | Queued Running Completed Failed Cancelled | ✓ |  | ✓ |  |  |  |
| 5 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 6 | `method` | Method | Data |  | ✓ |  |  |  |  |  |
| 7 | `arguments` | Arguments | JSON |  |  |  |  |  |  |  |
| 8 | `on_success_callback` | On Success Callback | Data |  |  |  |  |  | ✓ |  |
| 9 | `on_failure_callback` | On Failure Callback | Data |  |  |  |  |  | ✓ |  |
| 10 | `result` | Result | Long Text |  |  |  |  |  |  |  |
| 11 | `exception` | Exception | Long Text |  |  |  |  |  |  |  |
| 12 | `started_at` | Started At | Datetime |  |  |  |  |  |  |  |
| 13 | `ended_at` | Ended At | Datetime |  |  |  |  |  |  |  |
| 14 | `ref_doctype` | Reference DocType | Link | DocType |  |  |  |  |  |  |
| 15 | `ref_docname` | Reference DocName | Dynamic Link | ref_doctype |  |  |  |  |  |  |
| 16 | `queue` | Queue | Data |  |  |  |  |  |  |  |
| 17 | `progress` | Progress | Percent |  |  |  |  |  |  |  |
| 18 | `stage` | Stage | Data |  |  |  |  |  |  |  |
| 19 | `status_and_progress_section` | Status and Progress | Section Break |  |  |  |  |  |  |  |
| 20 | `allow_user_cancellation` | Allow User Cancellation | Check |  |  | 1 |  |  | ✓ |  |
| 21 | `allow_user_retry` | Allow User Retry | Check |  |  | 1 |  |  | ✓ |  |
| 22 | `column_break_ljxx` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `execution_details_section` | Execution Details | Section Break |  |  |  |  |  |  |  |
| 24 | `column_break_rnhf` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 26 | `column_break_him1` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `results__errors_section` | Results | Section Break |  |  |  |  |  |  |  |
| 28 | `arguments_section` | Arguments | Section Break |  |  |  |  |  |  |  |
| 29 | `show_progress_bar` | Show Progress Bar | Check |  |  | 1 |  |  | ✓ |  |
| 30 | `is_mapreduce` | Is MapReduce | Check |  |  | 0 |  |  |  |  |
| 31 | `timeout` | Timeout | Int |  |  |  |  |  |  |  |

### Comment

*standalone · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `comment_type` | Comment Type | Select | Comment Like Info Label Workflow Created Submitted Cancelled Updated Deleted Assigned Assignment Completed Attachment Attachment Removed Shared Unshared Bot Relinked Edit Tag Tag Removed | ✓ | Comment |  |  |  |  |
| 2 | `comment_email` | Comment Email | Data |  |  |  | ✓ |  |  |  |
| 3 | `subject` | Subject | Text |  |  |  |  |  |  |  |
| 4 | `comment_by` | Comment By | Data |  |  |  | ✓ |  |  |  |
| 5 | `published` | Published | Check |  |  | 0 |  |  |  |  |
| 6 | `seen` | Seen | Check |  |  | 0 |  |  |  |  |
| 7 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `reference_doctype` | Reference Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 9 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 10 | `reference_owner` | Reference Owner | Data |  |  |  |  |  |  |  |
| 11 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `content` | Content | HTML Editor |  |  |  | ✓ |  |  |  |
| 13 | `ip_address` | IP Address | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/core/controllers/comment.js`): hooks [validate]

### Communication

*standalone · tracked — module Core, service `core`*
- Keeps track of all communications
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Inbox User | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 |
| All | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject` | Subject | Small Text |  | ✓ |  |  |  |  |  |
| 2 | `section_break_10` | To and CC | Section Break |  |  |  |  |  |  |  |
| 3 | `communication_medium` | Type | Select |  Email Chat Phone SMS Event Meeting Visit Other |  |  | ✓ |  |  |  |
| 4 | `sender` | From | Data | Email |  |  |  |  |  |  |
| 5 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `recipients` | To | Code | Email |  |  |  |  |  |  |
| 7 | `cc` | CC | Code | Email |  |  |  |  |  |  |
| 8 | `bcc` | BCC | Code | Email |  |  |  |  |  |  |
| 9 | `phone_no` | Phone No. | Data |  |  |  |  |  |  |  |
| 10 | `delivery_status` | Delivery Status | Select |  Sent Bounced Opened Marked As Spam Rejected Delayed Soft-Bounced Clicked Recipient Unsubscribed Error Expired Sending Read Scheduled |  |  |  |  | ✓ | Integrations can use this field to set email delivery status |
| 11 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `content` | Message | Text Editor |  |  |  |  |  |  |  |
| 13 | `status_section` | Status | Section Break |  |  |  |  |  |  |  |
| 14 | `text_content` | Text Content | Code |  |  |  |  |  | ✓ |  |
| 15 | `communication_type` | Communication Type | Select | Communication Automated Message | ✓ | Communication | ✓ |  |  |  |
| 16 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `status` | Status | Select | Open Replied Closed Linked | ✓ |  | ✓ |  |  |  |
| 18 | `sent_or_received` | Sent or Received | Select | Sent Received | ✓ |  | ✓ |  |  |  |
| 19 | `additional_info` | More Information | Section Break |  |  |  |  |  |  |  |
| 20 | `communication_date` | Date | Datetime |  |  | Now |  |  |  |  |
| 21 | `read_receipt` | Sent Read Receipt | Check |  |  | 0 |  |  |  |  |
| 22 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `sender_full_name` | From Full Name | Data |  |  |  |  |  |  |  |
| 24 | `read_by_recipient` | Read by Recipient | Check |  |  | 0 |  |  |  |  |
| 25 | `read_by_recipient_on` | Read by Recipient On | Datetime |  |  |  |  |  |  |  |
| 26 | `reference_section` | Reference | Section Break |  |  |  |  |  |  |  |
| 27 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 28 | `reference_name` | Reference Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 29 | `reference_owner` | Reference Owner | Read Only |  |  |  |  |  |  |  |
| 30 | `email_account` | Email Account | Link | Email Account |  |  |  |  |  |  |
| 31 | `in_reply_to` | In Reply To | Link | Communication |  |  |  |  |  |  |
| 32 | `user` | User | Link | User |  | __user |  |  |  |  |
| 33 | `column_break_27` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `unread_notification_sent` | Unread Notification Sent | Check |  |  | 0 |  |  |  |  |
| 35 | `seen` | Seen | Check |  |  | 0 |  |  |  |  |
| 36 | `_user_tags` | User Tags | Data |  |  |  |  |  | ✓ |  |
| 37 | `email_inbox` | Email Inbox | Section Break |  |  |  |  |  |  |  |
| 38 | `message_id` | Message ID | Small Text |  |  |  |  |  |  |  |
| 39 | `uid` | UID | Int |  |  |  |  |  | ✓ |  |
| 40 | `email_status` | Email Status | Select | Open Spam Trash |  |  |  |  |  |  |
| 41 | `has_attachment` | Has  Attachment | Check |  |  | 0 |  |  | ✓ |  |
| 42 | `email_template` | Email Template | Link | Email Template |  |  |  |  |  |  |
| 43 | `timeline_links_sections` | Timeline Links | Section Break |  |  |  |  |  |  |  |
| 44 | `timeline_links` | Timeline Links | Table | Communication Link |  |  |  |  |  |  |
| 45 | `imap_folder` | IMAP Folder | Data |  |  |  |  |  | ✓ |  |
| 46 | `send_after` | Send After | Datetime |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/communication.js`): hooks [validate]

### Custom DocPerm

*standalone · naming:Random — module Core, service `identity`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role_and_level` | Role and Level | Section Break |  |  |  |  |  |  |  |
| 2 | `role` | Role | Link | Role | ✓ |  | ✓ |  |  |  |
| 3 | `if_owner` | If user is the owner | Check |  |  | 0 |  |  |  | Apply this rule if the User is the Owner |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `permlevel` | Level | Int |  |  | 0 | ✓ |  |  |  |
| 6 | `section_break_4` | Permissions | Section Break |  |  |  |  |  |  |  |
| 7 | `read` | Read | Check |  |  | 1 | ✓ |  |  |  |
| 8 | `write` | Write | Check |  |  | 0 | ✓ |  |  |  |
| 9 | `create` | Create | Check |  |  | 0 | ✓ |  |  |  |
| 10 | `delete` | Delete | Check |  |  | 0 | ✓ |  |  |  |
| 11 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `submit` | Submit | Check |  |  | 0 | ✓ |  |  |  |
| 13 | `cancel` | Cancel | Check |  |  | 0 | ✓ |  |  |  |
| 14 | `amend` | Amend | Check |  |  | 0 |  |  |  |  |
| 15 | `mask` | Mask | Check |  |  | 0 |  |  |  |  |
| 16 | `additional_permissions` | Additional Permissions | Section Break |  |  |  |  |  |  |  |
| 17 | `report` | Report | Check |  |  | 0 |  |  |  |  |
| 18 | `export` | Export | Check |  |  | 1 |  |  |  |  |
| 19 | `import` | Import | Check |  |  | 0 |  |  |  |  |
| 20 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 21 | `share` | Share | Check |  |  | 0 |  |  |  |  |
| 22 | `print` | Print | Check |  |  | 0 |  |  |  |  |
| 23 | `email` | Email | Check |  |  | 0 |  |  |  |  |
| 24 | `parent` | Reference Document Type | Data |  |  |  |  |  |  |  |
| 25 | `select` | Select | Check |  |  | 0 |  |  |  |  |
| 26 | `is_app_disabled` | Is App Disabled | Check |  |  | 0 |  |  |  | Set while owner app is disabled. |

- **Ported logic** (`services/identity/controllers/custom_docperm.js`): hooks [validate]

### Custom Icon

*standalone — module Core, service `core`*
- **Naming:** `field:icon_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `icon_name` | Icon Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `svg` | SVG | Code | HTML |  |  |  |  |  |  |

### Custom Role

*standalone — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `page` | Page | Link | Page |  |  |  |  |  |  |
| 2 | `report` | Report | Link | Report |  |  |  |  |  |  |
| 3 | `permission_rules` | Permission Rules | Section Break |  |  |  |  |  |  |  |
| 4 | `roles` | Role | Table | Has Role |  |  |  |  |  |  |
| 5 | `response` | response | HTML |  |  |  |  |  |  |  |
| 6 | `ref_doctype` | Reference Document Type | Data |  |  |  |  |  |  |  |

### Data Export

*standalone · single — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Select Doctype | Link | DocType | ✓ |  |  |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `file_type` | File Type | Select | Excel CSV | ✓ | CSV | ✓ |  |  |  |
| 4 | `section_break` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `filter_list` | Filter List | HTML |  |  |  |  |  |  |  |
| 6 | `fields_multicheck` | Fields Multicheck | HTML |  |  |  |  |  |  |  |
| 7 | `export_without_main_header` | Export without main header | Check |  |  | 0 |  |  |  | Export the data without any header notes and column descriptions |

- **Ported logic** (`services/core/controllers/data_export.js`): hooks [—]; whitelisted methods: exportData

### Data Import

*standalone · tracked · naming:Expression — module Core, service `core`*
- **Naming:** `{reference_doctype} Import-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `import_type` | Import Type | Select | Insert New Records Update Existing Records Insert or Update Records | ✓ | Insert New Records | ✓ |  |  |  |
| 3 | `import_file` | Import File | Attach |  |  |  | ✓ |  |  |  |
| 4 | `section_import_tree_preview` | Tree Preview | Section Break |  |  |  |  |  | ✓ |  |
| 5 | `import_tree_preview` | Tree Preview | HTML |  |  |  |  |  |  |  |
| 6 | `import_preview` | Import Preview | HTML |  |  |  |  |  |  |  |
| 7 | `section_import_preview` | Preview | Section Break |  |  |  |  |  |  |  |
| 8 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `template_options` | Template Options | Code | JSON |  |  |  |  | ✓ |  |
| 10 | `tree_parent_overrides` | Tree Parent Overrides | Code | JSON |  |  |  |  | ✓ | Per-row parent / is_group overrides for tree DocType imports, keyed by sheet row number. Applied at import time. |
| 11 | `value_mappings_section` | Value Mappings | Section Break |  |  |  |  |  |  |  |
| 12 | `value_mappings` |  | Table | Data Import Value Mapping |  |  |  |  |  |  |
| 13 | `skipped_rows_section` | Skipped Rows | Section Break |  |  |  |  |  | ✓ |  |
| 14 | `skipped_rows` |  | Table | Data Import Skipped Row |  |  |  |  | ✓ |  |
| 15 | `import_log_heading` | Import Log | HTML | <div class="section-head import-log-title">Import Log</div> |  |  |  |  |  |  |
| 16 | `import_log_preview` | Import Log Preview | HTML |  |  |  |  |  |  |  |
| 17 | `status` | Status | Select | Pending In Progress Success Partial Success Error Timed Out |  | Pending |  |  | ✓ |  |
| 18 | `template_warnings` | Template Warnings | Code | JSON |  |  |  |  | ✓ |  |
| 19 | `submit_after_import` | Submit After Import | Check |  |  | 0 |  |  |  |  |
| 20 | `import_warnings_section` | Import File Errors and Warnings | Section Break |  |  |  |  |  |  |  |
| 21 | `import_warnings` | Import Warnings | HTML |  |  |  |  |  |  |  |
| 22 | `download_template` | Download Template | Button |  |  |  |  |  |  |  |
| 23 | `mute_emails` | Don't Send Emails | Check |  |  | 1 |  |  |  |  |
| 24 | `google_sheets_url` | Import from Google Sheets | Data |  |  |  |  |  |  | Must be a publicly accessible Google Sheets URL |
| 25 | `refresh_google_sheet` | Refresh Google Sheet | Button |  |  |  |  |  |  |  |
| 26 | `payload_count` | Payload Count | Int |  |  |  |  |  | ✓ |  |
| 27 | `delimiter_options` | Delimiter Options | Data |  |  | ,;\t\| |  |  |  | If your CSV uses a different delimiter, add that character here, ensuring no spaces or additional characters are included. |
| 28 | `custom_delimiters` | Custom Delimiters | Check |  |  | 0 |  |  |  |  |
| 29 | `use_csv_sniffer` | Detect CSV type | Check |  |  | 0 |  |  |  | Use if the default settings don't seem to detect your data correctly |

- **Ported logic** (`services/core/controllers/data_import.js`): hooks [validate, onSubmit]; whitelisted methods: startImport

### Data Import Log

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `data_import` | Data Import | Link | Data Import |  |  | ✓ |  |  |  |
| 2 | `docname` | Reference Name | Data |  |  |  |  |  |  |  |
| 3 | `exception` | Exception | Text |  |  |  |  |  |  |  |
| 4 | `row_indexes` | Row Indexes | Code | JSON |  |  |  |  |  |  |
| 5 | `success` | Success | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `import_action` | Import Action | Select |  Insert Update |  |  |  |  |  |  |
| 7 | `log_index` | Log Index | Int |  |  |  | ✓ |  |  |  |
| 8 | `messages` | Messages | Code | JSON |  |  |  |  |  |  |

### Deleted Document

*standalone · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `deleted_name` | Deleted Name | Data |  |  |  | ✓ |  |  |  |
| 2 | `deleted_doctype` | Deleted DocType | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `restored` | Restored | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `new_name` | New Name | Read Only |  |  |  |  |  |  |  |
| 6 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `data` | Data | Code |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/deleted_document.js`): hooks [validate]; whitelisted methods: restore

### DocShare

*standalone · tracked · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- Internal record of document shares
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User |  |  | ✓ |  |  |  |
| 2 | `share_doctype` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `share_name` | Document Name | Dynamic Link | share_doctype | ✓ |  | ✓ |  |  |  |
| 4 | `read` | Read | Check |  |  | 0 |  |  |  |  |
| 5 | `write` | Write | Check |  |  | 0 |  |  |  |  |
| 6 | `share` | Share | Check |  |  | 0 |  |  |  |  |
| 7 | `everyone` | Everyone | Check |  |  | 0 |  |  |  |  |
| 8 | `notify_by_email` | Notify by email | Check |  |  | 1 |  |  |  |  |
| 9 | `submit` | Submit | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/core/controllers/docshare.js`): hooks [autoname, validate]

### DocType

*standalone · tracked · naming:Set by user — module Core, service `core`*
- **Naming:** `Prompt`
- DocType is a Table / Form in the application.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sb0` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `module` | Module | Link | Module Def | ✓ |  | ✓ |  |  |  |
| 3 | `is_submittable` | Is Submittable | Check |  |  | 0 |  |  |  | Once submitted, submittable documents cannot be changed. They can only be Cancelled and Amended. |
| 4 | `istable` | Is Child Table | Check |  |  | 0 |  |  |  | Child Tables are shown as a Grid in other DocTypes |
| 5 | `issingle` | Is Single | Check |  |  | 0 |  |  |  | Single Types have only one record no tables associated. Values are stored in tabSingles |
| 6 | `editable_grid` | Editable Grid | Check |  |  | 1 |  |  |  |  |
| 7 | `quick_entry` | Quick Entry | Check |  |  | 0 |  |  |  | Open a dialog with mandatory fields to create a new record quickly. There must be at least one mandatory field to show in dialog. |
| 8 | `cb01` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `track_changes` | Track Changes | Check |  |  | 0 |  |  |  | If enabled, changes to the document are tracked and shown in timeline |
| 10 | `track_seen` | Track Seen | Check |  |  | 0 |  |  |  | If enabled, the document is marked as seen, the first time a user opens it |
| 11 | `track_views` | Track Views | Check |  |  | 0 |  |  |  | If enabled, document views are tracked, this can happen multiple times |
| 12 | `custom` | Custom? | Check |  |  | 0 |  |  |  |  |
| 13 | `beta` | Beta | Check |  |  | 0 |  |  |  |  |
| 14 | `deprecated` | Deprecated | Check |  |  | 0 |  |  |  | Marks this DocType as deprecated. It will continue to work, but users will be warned against using it. |
| 15 | `fields` | Fields | Table | DocField |  |  |  |  |  |  |
| 16 | `sb1` | Naming | Tab Break |  |  |  |  |  |  |  |
| 17 | `autoname` | Auto Name | Data |  |  |  |  |  |  |  |
| 18 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 19 | `form_settings_section` | Form Settings | Section Break |  |  |  |  |  |  |  |
| 20 | `image_field` | Image Field | Data |  |  |  |  |  |  | Must be of type "Attach Image" |
| 21 | `timeline_field` | Timeline Field | Data |  |  |  |  |  |  | Comments and Communications will be associated with this linked document |
| 22 | `max_attachments` | Max Attachments | Int |  |  |  |  |  |  |  |
| 23 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `hide_toolbar` | Hide Sidebar, Menu, and Comments | Check |  |  | 0 |  |  |  |  |
| 25 | `allow_copy` | Hide Copy | Check |  |  | 0 |  |  |  |  |
| 26 | `allow_rename` | Allow Rename | Check |  |  | 1 |  |  |  |  |
| 27 | `allow_import` | Allow Import (via Data Import Tool) | Check |  |  | 0 |  |  |  |  |
| 28 | `allow_events_in_timeline` | Allow events in timeline | Check |  |  | 0 |  |  |  |  |
| 29 | `allow_auto_repeat` | Allow Auto Repeat | Check |  |  | 0 |  |  |  |  |
| 30 | `view_settings` | View Settings | Section Break |  |  |  |  |  |  |  |
| 31 | `title_field` | Title Field | Data |  |  |  |  |  |  |  |
| 32 | `search_fields` | Search Fields | Data |  |  |  |  |  |  |  |
| 33 | `default_print_format` | Default Print Format | Data |  |  |  |  |  |  |  |
| 34 | `sort_field` | Default Sort Field | Data |  |  | creation |  |  |  |  |
| 35 | `sort_order` | Default Sort Order | Select | ASC DESC |  | DESC |  |  |  |  |
| 36 | `column_break_29` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `document_type` | Show in Module Section | Select |  Document Setup System Other |  |  |  |  |  |  |
| 38 | `icon` | Icon | Icon |  |  |  |  |  |  |  |
| 39 | `color` | Color | Data |  |  |  |  |  |  |  |
| 40 | `show_preview_popup` | Show Preview Popup | Check |  |  | 0 |  |  |  |  |
| 41 | `show_name_in_global_search` | Make "name" searchable in Global Search | Check |  |  | 0 |  |  |  |  |
| 42 | `permissions` | Permissions | Table | DocPerm |  |  |  |  |  |  |
| 43 | `restrict_to_domain` | Restrict To Domain | Link | Domain |  |  |  |  |  |  |
| 44 | `read_only` | User Cannot Search | Check |  |  | 0 |  |  |  |  |
| 45 | `in_create` | User Cannot Create | Check |  |  | 0 |  |  |  |  |
| 46 | `web_view` | Web View | Tab Break |  |  |  |  |  |  |  |
| 47 | `has_web_view` | Has Web View | Check |  |  | 0 |  |  |  |  |
| 48 | `allow_guest_to_view` | Allow Guest to View | Check |  |  | 0 |  |  |  |  |
| 49 | `route` | Route | Data |  |  |  |  |  |  |  |
| 50 | `is_published_field` | Is Published Field | Data |  |  |  |  |  |  |  |
| 51 | `advanced` | Advanced | Section Break |  |  |  |  |  | ✓ |  |
| 52 | `engine` | Database Engine | Select | InnoDB MyISAM |  | InnoDB |  |  |  |  |
| 53 | `is_tree` | Is Tree | Check |  |  | 0 |  |  |  | Tree structures are implemented using Nested Set |
| 54 | `nsm_parent_field` | Parent Field (Tree) | Data |  |  |  |  |  |  |  |
| 55 | `documentation` | Documentation Link | Data |  |  |  |  |  |  | URL for documentation or help |
| 56 | `actions_section` | Actions | Tab Break |  |  |  |  |  |  |  |
| 57 | `actions` | Document Actions | Table | DocType Action |  |  |  |  |  |  |
| 58 | `links_section` | Links | Tab Break |  |  |  |  |  |  |  |
| 59 | `links` | Document Links | Table | DocType Link |  |  |  |  |  |  |
| 60 | `subject_field` | Subject Field | Data |  |  |  |  |  |  |  |
| 61 | `sender_field` | Sender Email Field | Data |  |  |  |  |  |  |  |
| 62 | `email_append_to` | Allow document creation via Email | Check |  |  | 0 |  |  |  |  |
| 63 | `email_settings_sb` | Email Settings | Section Break |  |  |  |  |  |  |  |
| 64 | `is_virtual` | Is Virtual | Check |  |  | 0 |  |  |  |  |
| 65 | `default_email_template` | Default Email Template | Link | Email Template |  |  |  |  |  |  |
| 66 | `column_break_51` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `naming_rule` | Naming Rule | Select |  Set by user Autoincrement By fieldname By "Naming Series" field Expression Expression (old style) Random UUID By script |  |  |  |  |  |  |
| 68 | `migration_hash` |  | Data |  |  |  |  |  | ✓ |  |
| 69 | `states` | Document States | Table | DocType State |  |  |  |  |  |  |
| 70 | `document_states_section` | States | Tab Break |  |  |  |  |  |  |  |
| 71 | `show_title_field_in_link` | Show Title in Link Fields | Check |  |  | 0 |  |  |  |  |
| 72 | `translated_doctype` | Translate Link Fields | Check |  |  | 0 |  |  |  |  |
| 73 | `link_display_mode` | Link Display Mode | Select | Search Select |  | Search |  |  |  | How Link fields to this DocType load their options. Search: fetch matches as the user types. Select: load the whole list once, without a search box (for short lists). Works only with Enable Combobox Fields (Beta) on in System Settings. |
| 74 | `show_image_in_link` | Show Image in Link Fields | Check |  |  | 0 |  |  |  | Show the Image Field as an avatar in Link field dropdowns. Works only with Enable Combobox Fields (Beta) on in System Settings. |
| 75 | `make_attachments_public` | Make Attachments Public by Default | Check |  |  | 0 |  |  |  |  |
| 76 | `enable_upload_first_workflow` | Allow documents to be created from an uploaded file | Check |  |  | 0 |  |  |  | Users can upload a file first and write a document of this DocType from it. |
| 77 | `force_private_attachments` | Force Private Attachments | Check |  |  | 0 |  |  |  | All files attached to this DocType must be private |
| 78 | `queue_in_background` | Queue in Background (BETA) | Check |  |  | 0 |  |  |  | Enabling this will submit documents in background |
| 79 | `default_view` | Default View | Select |  |  |  |  |  |  |  |
| 80 | `force_re_route_to_default_view` | Force Re-route to Default View | Check |  |  | 0 |  |  |  |  |
| 81 | `is_calendar_and_gantt` | Is Calendar and Gantt | Check |  |  | 0 |  |  |  | Enables Calendar and Gantt views. |
| 82 | `settings_tab` | Settings | Tab Break |  |  |  |  |  |  |  |
| 83 | `form_builder_tab` | Form | Tab Break |  |  |  |  |  |  |  |
| 84 | `form_builder` | Form Builder | HTML |  |  |  |  |  |  |  |
| 85 | `fields_section` | Fields | Section Break |  |  |  |  |  |  |  |
| 86 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 87 | `sender_name_field` | Sender Name Field | Data |  |  |  |  |  |  |  |
| 88 | `permissions_tab` | Permissions | Tab Break |  |  |  |  |  |  |  |
| 89 | `column_break_nexu` |  | Column Break |  |  |  |  |  |  |  |
| 90 | `fields_tab` | Fields | Tab Break |  |  |  |  |  |  |  |
| 91 | `row_format` | Row Format | Select | Dynamic Compressed |  | Dynamic |  |  | ✓ |  |
| 92 | `grid_page_length` | Grid Page Length | Int |  |  | 50 |  |  |  |  |
| 93 | `protect_attached_files` | Protect Attached Files | Check |  |  | 0 |  |  |  | Users are only able to delete attached files if the document is either in draft or if the document is canceled and they are also able to delete the document. |
| 94 | `rows_threshold_for_grid_search` | Rows Threshold for Grid Search | Int |  |  | 20 |  |  |  |  |
| 95 | `recipient_account_field` | Recipient Account Field | Data |  |  |  |  |  |  |  |
| 96 | `allow_bulk_edit` | Allow Bulk Edit | Check |  |  | 1 |  |  |  | Enable bulk update of this field across child table rows. |

### DocType Layout

*standalone · tracked · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  | Display name shown in the layout switcher |
| 2 | `column_break_header` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 4 | `is_child_table` | Is Child Table | Check |  |  | 0 |  |  | ✓ |  |
| 5 | `fields` | Fields | Table | DocType Layout Field |  |  |  |  | ✓ |  |
| 6 | `child_tables` | Child Table Layouts | Table | DocType Layout Child Table |  |  |  |  |  |  |
| 7 | `form_builder` | Form Builder | HTML |  |  |  |  |  |  |  |
| 8 | `section_break_settings` | Settings | Section Break |  |  |  |  |  |  |  |
| 9 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  | Set for layouts shipped with apps or fixtures |
| 10 | `module` | Module | Link | Module Def |  |  |  |  |  | Module owning this standard layout |
| 11 | `based_on` | Based On | Link | DocType Layout |  |  |  |  |  | Inherit field order and properties from another layout of the same DocType |
| 12 | `column_break_settings` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `default_print_format` | Default Print Format | Link | Print Format |  |  |  |  |  |  |
| 14 | `default_email_template` | Default Email Template | Link | Email Template |  |  |  |  |  |  |
| 15 | `condition` | Condition | Code | JavaScript |  |  |  |  |  | JavaScript expression evaluated on every form refresh. When truthy, this layout is automatically applied and `doc.doctype_layout` is set. Example: doc.is_return == 1 |
| 16 | `tab_break_details` | Details | Tab Break |  |  |  |  |  |  |  |
| 17 | `tab_break_form` | Parent Layout | Tab Break |  |  |  |  |  |  |  |
| 18 | `tab_break_child_layouts` | Child Layouts | Tab Break |  |  |  |  |  |  |  |
| 19 | `fields_section` | Fields | Section Break |  |  |  |  |  |  |  |

### DocType Settings Map

*standalone · tracked — module Core, service `core`*
- Settings from Single doctypes applied to a doctype, with one standard and one custom record shown in DocType Settings → General.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `applies_to_doctype` | Applies to DocType | Link | DocType | ✓ |  | ✓ |  |  | The DocType these settings apply to. |
| 2 | `is_standard` | Is Standard | Check |  |  | 0 | ✓ |  |  | Standard maps are shipped with an app and can only be changed in Developer Mode. Leave unchecked for user-created (custom) maps. |
| 3 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 4 | `is_active` | Is Active | Check |  |  | 1 | ✓ |  |  | When active, this map is used for its doctype. An active custom map overrides the standard one. |
| 5 | `mappings` | Mappings | Table | DocType Settings Map Item |  |  |  |  |  | Each row maps a field on a Single (Settings) doctype to surface for this doctype. |

### Document Naming Rule

*standalone · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 3 | `prefix` | Prefix | Data |  | ✓ |  | ✓ |  |  |  |
| 4 | `counter` | Counter | Int |  |  | 0 |  |  | ✓ | Counters are tracked per resolved prefix in the Series doctype. This field is retained for reference only. |
| 5 | `prefix_digits` | Digits | Int |  | ✓ | 5 |  |  |  | Example: 00001 |
| 6 | `naming_section` | Naming | Section Break |  |  |  |  |  |  |  |
| 7 | `section_break_3` | Rule Conditions | Section Break |  |  |  |  |  |  |  |
| 8 | `conditions` | Conditions | Table | Document Naming Rule Condition |  |  |  |  |  |  |
| 9 | `priority` | Priority | Int |  |  |  |  |  |  | Rules with higher priority number will be applied first. |
| 10 | `column_break_xfqa` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/document_naming_rule.js`): hooks [validate]

### Document Naming Settings

*standalone · single — module Core, service `core`*
- Configure various aspects of how document naming works like naming series, current counter.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `setup_series` | Setup Series for transactions | Section Break |  |  |  |  |  |  | Set Naming Series options on your transactions. |
| 2 | `help_html` | Help HTML | HTML | <div class="well">     Edit list of Series in the box. Rules:     <ul>         <li>Each Series Prefix on a new line.</li>         <li>Allowed special characters are "/" and "-"</li>         <li>             Optionally, set the number of digits in the series using dot (.)             followed by hashes (#). For example, ".####" means that the series             will have four digits. Default is five digits.         </li>         <li>             You can also use variables in the series name by putting them             between (.) dots             <br>             Supported Variables:             <ul>                 <li><code>.YYYY.</code> - Year in 4 digits</li>                 <li><code>.YY.</code> - Year in 2 digits</li>                 <li><code>.MM.</code> - Month</li>                 <li><code>.DD.</code> - Day of month</li>                 <li><code>.WW.</code> - Week of the year</li>                 <li>                     <code>.{fieldname}.</code> - fieldname on the document e.g.                     <code>branch</code>                 </li>                 <li><code>.FY.</code> - Fiscal Year (requires ERPNext to be installed)</li>                 <li><code>.ABBR.</code> - Company Abbreviation (requires ERPNext to be installed)</li>             </ul>         </li>     </ul>     Examples:     <ul>         <li>INV-</li>         <li>INV-10-</li>         <li>INVK-</li>         <li>INV-.YYYY.-.{branch}.-.MM.-.####</li>     </ul> </div> <br>  |  |  |  |  |  |  |
| 3 | `user_must_always_select` | User must always select | Check |  |  | 0 |  |  |  | Check this if you want to force the user to select a series before saving. There will be no default if you check this. |
| 4 | `update` | Update | Button |  |  |  |  |  |  |  |
| 5 | `update_series` | Update Series Counter | Section Break |  |  |  |  |  |  | Change the starting / current sequence number of an existing series. <br>  Warning: Incorrectly updating counters can prevent documents from getting created. |
| 6 | `prefix` | Prefix | Autocomplete |  |  |  |  |  |  |  |
| 7 | `current_value` | Current Value | Int |  |  |  |  |  |  | This is the number of the last created transaction with this prefix |
| 8 | `update_series_start` | Update Series Number | Button | update_series_start |  |  |  |  |  |  |
| 9 | `naming_series_options` | Series List for this Transaction | Text |  |  |  |  |  |  |  |
| 10 | `try_naming_series` | Try a Naming Series | Data |  |  |  |  |  |  | Get a preview of generated names with a series. |
| 11 | `transaction_type` | Select Transaction | Autocomplete |  |  |  |  |  |  |  |
| 12 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `naming_series_tab` | Naming Series | Tab Break |  |  |  |  |  |  |  |
| 14 | `series_preview` | Preview of generated names | Text |  |  |  |  |  |  |  |
| 15 | `amended_documents_section` | Amended Documents | Section Break |  |  |  |  |  |  | Configure how amended documents will be named.<br>  Default behaviour is to follow an amend counter which adds a number to the end of the original name indicating the amended version. <br>  Default Naming will make the amended document to behave same as new documents. |
| 16 | `default_amend_naming` | Default Amendment Naming | Select | Amend Counter Default Naming | ✓ | Amend Counter | ✓ |  |  |  |
| 17 | `amend_naming_override` | Amendment Naming Override | Table | Amended Document Naming Settings |  |  |  |  |  |  |
| 18 | `update_amendment_naming` | Update Amendment Naming | Button | update_amendment_rule |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/document_naming_settings.js`): hooks [validate]

### Document Share Key

*standalone · naming:Expression — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 2 | `reference_docname` | Reference Document Name | Dynamic Link | reference_doctype |  |  |  |  |  |  |
| 3 | `key` | Key | Data |  |  |  |  |  |  |  |
| 4 | `expires_on` | Expires On | Date |  |  |  | ✓ |  |  |  |

### Domain

*standalone — module Core, service `core`*
- **Naming:** `field:domain`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Workspace Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `domain` | Domain | Data |  | ✓ |  | ✓ | ✓ |  |  |

- **Ported logic** (`services/core/controllers/domain.js`): hooks [autoname]

### Domain Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `active_domains_sb` | Active Domains | Section Break |  |  |  |  |  |  |  |
| 2 | `domains_html` | Domains HTML | HTML |  |  |  |  |  |  |  |
| 3 | `active_domains` | Active Domains | Table | Has Domain |  |  |  |  | ✓ |  |

- **Ported logic** (`services/core/controllers/domain_settings.js`): hooks [validate]

### DuckDB Sync

*standalone · submittable — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `db_tables` | DB Tables | Table | DuckDB Sync Item |  |  |  |  |  |  |
| 2 | `doc_type` | Doctype | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `amended_from` | Amended From | Link | DuckDB Sync |  |  |  |  |  |  |
| 4 | `column_break_mylv` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `filename` | Filename | Data |  |  |  | ✓ |  |  |  |
| 6 | `section_break_ohzq` |  | Section Break |  |  |  |  |  |  |  |

### Error Log

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `seen` | Seen | Check |  |  | 0 |  |  | ✓ |  |
| 2 | `fingerprint_stats` | Fingerprint Stats | HTML |  |  |  |  |  |  |  |
| 3 | `method` | Title | Data |  |  |  | ✓ |  |  |  |
| 4 | `error` | Error | Code |  |  |  |  |  |  |  |
| 5 | `reference_doctype` | Reference DocType | Link | DocType |  |  | ✓ |  |  |  |
| 6 | `reference_name` | Reference Name | Data |  |  |  | ✓ |  |  |  |
| 7 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `trace_id` | Trace ID | Data |  |  |  |  |  |  |  |
| 10 | `metadata` | Metadata | Code |  |  |  |  |  |  |  |
| 11 | `fingerprint` | Fingerprint | Data |  |  |  |  |  | ✓ |  |
| 12 | `section_break_ayos` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/error_log.js`): hooks [validate]

### File

*standalone · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `file_name` | File Name | Data |  |  |  |  |  |  |  |
| 2 | `is_private` | Is Private | Check |  |  | 0 |  |  |  |  |
| 3 | `preview` | Preview | Section Break |  |  |  |  |  |  |  |
| 4 | `preview_html` | Preview HTML | HTML |  |  |  |  |  |  |  |
| 5 | `section_break_5` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `is_home_folder` | Is Home Folder | Check |  |  | 0 |  |  | ✓ |  |
| 7 | `is_attachments_folder` | Is Attachments Folder | Check |  |  | 0 |  |  | ✓ |  |
| 8 | `file_size` | File Size | Int | File Size |  |  | ✓ |  |  |  |
| 9 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `file_url` | File URL | Code |  |  |  |  |  |  |  |
| 11 | `thumbnail_url` | Thumbnail URL | Small Text |  |  |  |  |  |  |  |
| 12 | `folder` | Folder | Link | File |  |  |  |  | ✓ |  |
| 13 | `is_folder` | Is Folder | Check |  |  | 0 |  |  |  |  |
| 14 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `attached_to_doctype` | Attached To DocType | Link | DocType |  |  |  |  |  |  |
| 16 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `attached_to_name` | Attached To Name | Data |  |  |  |  |  |  |  |
| 18 | `attached_to_field` | Attached To Field | Data |  |  |  |  |  |  |  |
| 19 | `old_parent` | old_parent | Data |  |  |  |  |  | ✓ |  |
| 20 | `content_hash` | Content Hash | Data |  |  |  |  |  |  |  |
| 21 | `blob` | Blob | Link | File Blob |  |  |  |  | ✓ |  |
| 22 | `uploaded_to_dropbox` | Uploaded To Dropbox | Check |  |  | 0 |  |  |  |  |
| 23 | `uploaded_to_google_drive` | Uploaded To Google Drive | Check |  |  | 0 |  |  |  |  |
| 24 | `column_break_7jmm` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `file_type` | File Type | Data |  |  |  | ✓ |  |  |  |

- **Ported logic** (`services/core/controllers/file.js`): hooks [autoname, validate]

### File Blob

*standalone · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `checksum` | Checksum (SHA-256) | Data |  | ✓ |  |  |  |  |  |
| 3 | `file_size` | File Size | Int |  |  |  |  |  |  |  |
| 4 | `column_break_blob` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `mime_type` | MIME Type | Data |  |  |  |  |  |  |  |
| 6 | `driver` | Driver | Data |  | ✓ |  | ✓ |  |  |  |
| 7 | `is_private` | Is Private | Check |  |  | 0 | ✓ |  |  |  |
| 8 | `status` | Status | Select | Pending Ready |  | Pending | ✓ |  |  |  |
| 9 | `is_on_disk` | Is On Disk | Check |  |  | 0 |  |  |  | The blob's bytes are on this site's disk: a local file, or a cached copy. |

### Installed Applications

*standalone · single — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `installed_applications` | Installed Applications | Table | Installed Application |  |  |  |  |  |  |

### Language

*standalone · tracked · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:language_code`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `language_code` | Language Code | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `language_name` | Language Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `flag` | Flag | Data |  |  |  | ✓ |  |  |  |
| 4 | `based_on` | Based On | Link | Language |  |  |  |  |  |  |
| 5 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 6 | `section_break_rtth` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `date_format` | Date Format | Select |  yyyy-mm-dd dd-mm-yyyy dd/mm/yyyy dd.mm.yyyy mm/dd/yyyy mm-dd-yyyy |  |  |  |  |  |  |
| 8 | `time_format` | Time Format | Select |  HH:mm:ss HH:mm |  |  |  |  |  |  |
| 9 | `number_format` | Number Format | Select |  #,###.## #.###,## # ###.## # ###,## #'###.## #, ###.## #,##,###.## #,###.### #.### #,### |  |  |  |  |  |  |
| 10 | `first_day_of_the_week` | First Day of the Week | Select |  Sunday Monday Tuesday Wednesday Thursday Friday Saturday |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/language.js`): hooks [autoname]

### Log Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `logs_to_clear` | Logs to Clear | Table | Logs To Clear |  |  |  |  |  |  |

### MapReduce Job

*standalone · submittable · naming:Autoincrement — module Core, service `core`*
- **Naming:** `autoincrement`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_ruuv` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `amended_from` | Amended From | Link | MapReduce Job |  |  |  |  |  |  |
| 3 | `map` | Map Function | Data |  | ✓ |  |  |  |  | Each element of data will be passed to this function |
| 4 | `reduce` | Reduce Function | Data |  | ✓ |  |  |  |  | Result from Map function will be passed to this function |
| 5 | `data` | Data | JSON |  | ✓ |  |  |  |  |  |
| 6 | `result` | Result | JSON |  |  |  |  |  |  |  |
| 7 | `document_type` | Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 8 | `document_name` | Document Name | Dynamic Link | document_type |  |  | ✓ |  |  |  |
| 9 | `callback` | Callback | Data |  |  |  |  |  |  | Executed only once all elements of data is processed.  |
| 10 | `column_break_gjhv` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_vjfs` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `callback_executed` | Callback Executed | Check |  |  | 0 |  |  |  |  |
| 13 | `job_name` | Job Name | Data |  | ✓ |  | ✓ |  |  |  |

### MapReduce Task

*standalone · naming:Autoincrement — module Core, service `core`*
- **Naming:** `autoincrement`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `master` | Master | Link | MapReduce Job |  |  |  |  |  |  |
| 2 | `status` | Status | Select | Queued Running Paused Completed Canceled |  |  | ✓ |  |  |  |
| 3 | `map` | Map | Data |  |  |  |  |  |  |  |
| 4 | `reduce` | Reduce | Data |  |  |  |  |  |  |  |
| 5 | `map_partial` | Partial result from map | JSON |  |  |  |  |  |  |  |
| 6 | `chunk` | Chunk | JSON |  |  |  | ✓ |  |  |  |
| 7 | `column_break_psfv` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `section_break_qxav` |  | Section Break |  |  |  |  |  |  |  |

### Module Def

*standalone · tracked · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:module_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `module_name` | Module Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `app_name` | App Name | Select |  |  |  | ✓ |  |  | The app whose dock lists this module. A custom module may leave it empty and stand on its own. |
| 3 | `restrict_to_domain` | Restrict To Domain | Link | Domain |  |  |  |  |  |  |
| 4 | `custom` | Custom | Check |  |  | 0 |  |  |  |  |
| 5 | `package` | Package | Link | Package |  |  |  |  |  |  |
| 6 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 7 | `details_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 8 | `column_break_giia` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_dnma` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/module_def.js`): hooks [autoname, validate]

### Module Profile

*standalone · tracked · naming:By fieldname — module Core, service `identity`*
- **Naming:** `field:module_profile_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `module_profile_name` | Module Profile Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `module_html` | Module HTML | HTML |  |  |  |  |  |  |  |
| 3 | `block_modules` | Block Modules | Table | Block Module |  |  |  |  | ✓ |  |

- **Ported logic** (`services/identity/controllers/module_profile.js`): hooks [autoname, validate]

### Navbar Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `app_logo` | Application Logo | Attach Image |  |  |  |  |  |  |  |
| 2 | `settings_dropdown` | Settings Dropdown | Table | Navbar Item |  |  |  |  |  |  |
| 3 | `help_dropdown` | Help Dropdown | Table | Navbar Item |  |  |  |  |  |  |
| 4 | `section_break_2` | Dropdowns | Section Break |  |  |  |  |  |  |  |
| 5 | `logo_section` | Application Logo | Section Break |  |  |  |  |  |  |  |
| 6 | `announcements_section` | Announcements | Section Break |  |  |  |  |  |  |  |
| 7 | `announcement_widget` | Announcement Widget | Text Editor |  |  |  |  |  |  | These announcements will appear inside an alert below the Navbar. |
| 8 | `announcement_widget_color` | Widget Color | Color |  |  |  |  |  |  |  |
| 9 | `dismissible_announcement_widget` | Is Dismissible | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/core/controllers/navbar_settings.js`): hooks [validate]

### Package

*standalone · tracked · naming:Set by user — module Core, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `readme` | Readme | Markdown Editor |  |  |  |  |  |  |  |
| 2 | `package_name` | Package Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `license_type` | License Type | Select |  MIT License GNU General Public License GNU Affero General Public License |  |  |  |  |  |  |
| 4 | `license` | License | Markdown Editor |  |  |  |  |  |  |  |

### Package Import

*standalone · tracked · naming:Expression — module Core, service `core`*
- **Naming:** `format:Package Import at {creation}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `attach_package` | Attach Package | Attach |  |  |  |  |  |  |  |
| 2 | `activate` | Activate | Check |  |  | 0 |  |  |  |  |
| 3 | `log` | Log | Code |  |  |  |  |  |  |  |
| 4 | `force` | Force | Check |  |  | 0 |  |  |  |  |

### Package Release

*standalone · tracked · naming:By script — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `package` | Package | Link | Package | ✓ |  | ✓ |  |  |  |
| 2 | `major` | Major | Int |  |  |  |  |  |  |  |
| 3 | `minor` | Minor | Int |  |  |  |  |  |  |  |
| 4 | `patch` | Patch | Int |  |  |  |  |  |  |  |
| 5 | `path` | Path | Small Text |  |  |  |  |  |  |  |
| 6 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `release_notes` | Release Notes | Markdown Editor |  |  |  |  |  |  |  |
| 9 | `publish` | Publish | Check |  |  | 0 |  |  |  |  |

### Page

*standalone · tracked · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:page_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `system_page` | System Page | Check |  |  | 0 |  |  |  |  |
| 2 | `page_html` | Page HTML | Section Break |  |  |  |  |  |  |  |
| 3 | `page_name` | Page Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 4 | `title` | Title | Data |  |  |  | ✓ |  |  |  |
| 5 | `type` | Type | Select |  Frappe UI |  |  |  |  |  |  |
| 6 | `island` | Island | Data |  |  |  |  |  |  | An island the app builds, by the name its build registers. Leave it empty and the island is built from this page's folder. |
| 7 | `icon` | icon | Data |  |  |  | ✓ |  |  |  |
| 8 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `module` | Module | Link | Module Def | ✓ |  |  |  |  |  |
| 10 | `restrict_to_domain` | Restrict To Domain | Link | Domain |  |  |  |  |  |  |
| 11 | `standard` | Standard | Select | Yes No | ✓ |  |  |  |  |  |
| 12 | `section_break0` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `roles` | Roles | Table | Has Role |  |  |  |  |  |  |
| 14 | `shared_page` | Shared Page | Check |  |  | 0 |  |  |  | Opens in whichever sidebar is on screen instead of switching to its module's. For pages that act on a document from anywhere, such as Print. |

- **Ported logic** (`services/core/controllers/page.js`): hooks [autoname, validate]

### Patch Log

*standalone · tracked · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- List of patches executed
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `patch` | Patch | Code |  |  |  |  |  |  |  |
| 2 | `skipped` | Skipped | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `traceback` | Traceback | Code |  |  |  |  |  |  |  |

### Permission Inspector

*standalone · single — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ref_doctype` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `docname` | Document | Dynamic Link | ref_doctype |  |  | ✓ |  |  |  |
| 3 | `column_break_mcqo` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `column_break_xbrd` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `user` | User | Link | User | ✓ |  |  |  |  |  |
| 6 | `section_break_hkjp` | Raw Log | Section Break |  |  |  |  |  |  |  |
| 7 | `output` | Output | Code |  |  |  |  |  |  |  |
| 8 | `column_break_nvaa` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `permission_type` | Permission Type | Select | read write create delete submit cancel select amend print email report import export share |  |  |  |  |  |  |
| 10 | `result_section` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `result` | Result | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/permission_inspector.js`): hooks [—]; whitelisted methods: read

### Permission Log

*standalone · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `changed_by` | Changed by | Link | User |  |  | ✓ |  |  |  |
| 2 | `changed_at` | Changed at | Datetime |  |  |  |  |  |  |  |
| 3 | `changes` |  | Text |  |  |  |  |  | ✓ |  |
| 4 | `changed_values` | Changes | HTML |  |  |  |  |  |  |  |
| 5 | `column_break_gvuy` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `section_break_ttv7` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `column_break_acow` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `section_break_mt9x` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `section_break_6gd5` | More Info | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_8nk0` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `for_doctype` | For DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 12 | `for_document` | For Document | Dynamic Link | for_doctype | ✓ |  | ✓ |  |  |  |
| 13 | `reference_type` | Reference Type | Link | DocType |  |  | ✓ |  |  |  |
| 14 | `reference` | Reference | Dynamic Link | reference_type |  |  | ✓ |  |  |  |
| 15 | `status` | Status | Select | Updated Removed Added Reset |  |  |  |  | ✓ |  |

### Permission Type

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `perm_type` | Permission Type | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `doc_type` | Applies To (DocType) | Link | DocType | ✓ |  | ✓ |  |  |  |

### Prepared Report

*standalone · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Prepared Report User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `report_name` | Report Name | Data |  | ✓ |  |  |  |  |  |
| 2 | `status` | Status | Select | Error Queued Completed Started Cancelled |  | Queued | ✓ |  | ✓ |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `report_end_time` | Finished At | Datetime |  |  |  |  |  |  |  |
| 5 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `error_message` | Error Message | Code |  |  |  |  |  |  |  |
| 7 | `filters_sb` | Filters | Section Break |  |  |  |  |  |  |  |
| 8 | `filters` | Filters | Small Text |  |  |  |  |  | ✓ |  |
| 9 | `filter_values` | Filter Values | HTML |  |  |  |  |  | ✓ |  |
| 10 | `job_id` | Job ID | Data |  |  |  |  |  |  |  |
| 11 | `queued_by` | Queued By | Data |  |  |  |  |  |  |  |
| 12 | `queued_at` | Queued At | Datetime |  |  |  |  |  |  |  |
| 13 | `peak_memory_usage` | Peak Memory Usage | Int |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/prepared_report.js`): hooks [validate, onUpdate]

### Recorder

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `path` | Path | Data |  |  |  | ✓ |  |  |  |
| 2 | `cmd` | CMD | Data |  |  |  |  |  |  |  |
| 3 | `duration` | Duration | Float |  |  |  | ✓ |  |  |  |
| 4 | `time` | Time | Datetime |  |  |  | ✓ |  |  |  |
| 5 | `number_of_queries` | Number of Queries | Int |  |  |  | ✓ |  |  |  |
| 6 | `time_in_queries` | Time in Queries | Float |  |  |  |  |  |  |  |
| 7 | `number_of_events` | Number of Events | Int |  |  |  | ✓ |  |  |  |
| 8 | `column_break_qo53` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_1skt` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `request_headers` | Request Headers | Code |  |  |  |  |  |  |  |
| 11 | `section_break_sgro` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `form_dict` | Form Dict | Code |  |  |  |  |  |  |  |
| 13 | `method` | Method | Select | GET POST PUT DELETE PATCH HEAD OPTIONS |  |  |  |  |  |  |
| 14 | `sql_queries` | SQL Queries | Table | Recorder Query |  |  |  |  |  |  |
| 15 | `section_break_9jhm` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `event_type` | Event Type | Data |  |  |  |  |  | ✓ |  |
| 17 | `apps_involved` | Apps Involved | Data |  |  |  | ✓ |  |  |  |
| 18 | `section_break_timeline` | Timeline | Section Break |  |  |  |  |  |  |  |
| 19 | `timeline` | Timeline | Table | Recorder Event |  |  |  |  |  | Ordered timeline of document lifecycle methods and doc_events handlers that ran during this request, attributed to the app(s) that hook them. |
| 20 | `section_break_optn` |  | Section Break |  |  |  |  |  |  |  |
| 21 | `profile` | cProfile Output | Code |  |  |  |  |  |  |  |
| 22 | `suggested_indexes` | Suggested Indexes | Table | Recorder Suggested Index |  |  |  |  |  | Disclaimer: These indexes are suggested based on data and queries performed during this recording. These suggestions may or may not help. |

### Report

*standalone · tracked · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:report_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Report Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `report_name` | Report Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `ref_doctype` | Ref DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `reference_report` | Reference Report | Data |  |  |  |  |  |  |  |
| 4 | `is_standard` | Is Standard | Select | No Yes | ✓ |  | ✓ |  |  |  |
| 5 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 6 | `documentation_url` | Documentation URL | Data | URL |  |  |  |  |  |  |
| 7 | `description` | Description | Small Text |  |  |  |  |  |  | What the report shows and which questions it answers |
| 8 | `add_total_row` | Add Total Row | Check |  |  | 0 |  |  |  |  |
| 9 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `report_type` | Report Type | Select | Report Builder Query Report Script Report Custom Report | ✓ |  |  |  |  |  |
| 11 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 12 | `section_break_6` | Query / Script | Section Break |  |  |  |  |  |  |  |
| 13 | `query` | Query | Code | SQL |  |  |  |  |  |  |
| 14 | `javascript` | Javascript | Code | Javascript |  |  |  |  |  | JavaScript Format: frappe.query_reports['REPORTNAME'] = {} |
| 15 | `json` | JSON | Code |  |  |  |  |  |  |  |
| 16 | `permission_rules` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `roles` | Roles | Table | Has Role |  |  |  |  |  |  |
| 18 | `prepared_report` | Prepared Report | Check |  |  | 0 |  |  |  |  |
| 19 | `generate_csv` | Generate CSV | Check |  |  | 0 |  |  |  |  |
| 20 | `report_script` | Script | Code | Python |  |  |  |  |  | Filters will be accessible via <code>filters</code>. <br><br>Send output as <code>result = [result]</code>, or for old style <code>data = [columns], [result]</code> |
| 21 | `filters_section` | Filters | Section Break |  |  |  |  |  |  |  |
| 22 | `filters` | Filters | Table | Report Filter |  |  |  |  |  |  |
| 23 | `columns_section` | Columns | Section Break |  |  |  |  |  |  |  |
| 24 | `columns` | Columns | Table | Report Column |  |  |  |  |  |  |
| 25 | `client_code_section` | Client Code | Section Break |  |  |  |  |  |  |  |
| 26 | `timeout` | Timeout (In Seconds) | Int |  |  |  |  |  |  | Specify a custom timeout, default timeout is 1500 seconds |
| 27 | `add_translate_data` | Add Translate Data | Check |  |  | 0 |  |  |  |  |
| 28 | `default_print_format` | Default Print Format | Link | Print Format |  |  |  |  |  |  |
| 29 | `site_print_defaults` | Site Print Defaults | Check |  |  | 0 |  |  | ✓ |  |
| 30 | `default_letter_head` | Default Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 31 | `disable_prepared_report_automation` | Disable Prepared Report Automation | Check |  |  | 0 |  |  |  | If checked, <i>Prepared Report</i> will not be enabled automatically on slow runs. |
| 32 | `section_break_tljw` |  | Section Break |  |  |  |  |  |  |  |
| 33 | `doctype_to_sync` | Doctype To Sync | Table | Doctype To Sync |  |  |  |  |  |  |
| 34 | `snapshot_report` | Snapshot Report | Check |  |  | 0 |  |  |  |  |
| 35 | `validate_filters` | Validate Filters | Check |  |  | 0 |  |  |  | Use only the filters in this table and check their values on the server before the report runs |

- **Ported logic** (`services/core/controllers/report.js`): hooks [validate]

### Role

*standalone · tracked · naming:By fieldname — module Core, service `identity`*
- **Naming:** `field:role_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role_name` | Role Name | Data |  | ✓ |  |  | ✓ |  |  |
| 2 | `home_page` | Home Page | Data |  |  |  |  |  |  | Route: Example "/desk" |
| 3 | `restrict_to_domain` | Restrict To Domain | Link | Domain |  |  |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `disabled` | Disabled | Check |  |  | 0 |  |  |  | If disabled, this role will be removed from all users. |
| 6 | `is_custom` | Is Custom | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `desk_access` | Desk Access | Check |  |  | 1 | ✓ |  |  |  |
| 8 | `two_factor_auth` | Two Factor Authentication | Check |  |  | 0 |  |  |  |  |
| 9 | `role_profiles_section` | Role Profiles | Section Break |  |  |  |  |  |  |  |
| 10 | `role_profiles_html` | Role Profiles | HTML |  |  |  |  |  |  |  |
| 11 | `users_tab` | Users | Tab Break |  |  |  |  |  |  |  |
| 12 | `users_html` | Users | HTML |  |  |  |  |  |  |  |
| 13 | `document_tab` | Documents | Tab Break |  |  |  |  |  |  |  |
| 14 | `document_permissions_html` | Document Permissions | HTML |  |  |  |  |  |  |  |
| 15 | `report_tab` | Reports | Tab Break |  |  |  |  |  |  |  |
| 16 | `report_roles_html` | Reports | HTML |  |  |  |  |  |  |  |
| 17 | `pages_tab` | Pages | Tab Break |  |  |  |  |  |  |  |
| 18 | `page_roles_html` | Pages | HTML |  |  |  |  |  |  |  |
| 19 | `workspace_tab` | Workspaces | Tab Break |  |  |  |  |  |  |  |
| 20 | `workspace_roles_html` | Workspaces | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/identity/controllers/role.js`): hooks [autoname, validate]

### Role Permission for Page and Report

*standalone · single — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `set_role_for` | Set Role For | Select |  Page Report | ✓ |  | ✓ |  |  |  |
| 2 | `page` | Page | Link | Page |  |  |  |  |  |  |
| 3 | `report` | Report | Link | Report |  |  |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `roles_permission` | Allow Roles | Section Break |  |  |  |  |  |  |  |
| 6 | `roles_html` | Roles Html | HTML |  |  |  |  |  |  |  |
| 7 | `roles` | Roles | Table | Has Role |  |  |  |  | ✓ |  |
| 8 | `enable_prepared_report` | Enable Prepared Report | Check |  |  | 0 |  |  |  |  |

### Role Profile

*standalone · tracked · naming:Expression (old style) — module Core, service `identity`*
- **Naming:** `role_profile`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role_profile` | Role Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `roles_html` | Roles HTML | HTML |  |  |  |  |  |  |  |
| 3 | `roles` | Roles Assigned | Table | Has Role |  |  |  |  | ✓ |  |

- **Ported logic** (`services/identity/controllers/role_profile.js`): hooks [autoname, validate]

### RQ Job

*standalone · naming:By fieldname — module Core, service `core`*
- **Naming:** `field:job_id`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `queue` | Queue | Select | default short long |  |  | ✓ |  |  |  |
| 2 | `status` | Status | Select | queued started finished failed deferred scheduled canceled |  |  | ✓ |  |  |  |
| 3 | `job_id` | Job ID | Data |  |  |  |  | ✓ |  |  |
| 4 | `exc_info` | Exception | Code |  |  |  |  |  |  |  |
| 5 | `job_name` | Job Name | Data |  |  |  |  |  |  |  |
| 6 | `arguments` | Arguments | Code |  |  |  |  |  |  |  |
| 7 | `timeout` | Timeout | Duration |  |  |  |  |  |  |  |
| 8 | `time_taken` | Time Taken | Duration |  |  |  |  |  |  |  |
| 9 | `started_at` | Started At | Datetime |  |  |  |  |  |  |  |
| 10 | `ended_at` | Ended At | Datetime |  |  |  |  |  |  |  |
| 11 | `job_info_section` | Job Info | Section Break |  |  |  |  |  |  |  |
| 12 | `job_status_section` | Job Status | Section Break |  |  |  |  |  |  |  |
| 13 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `exception_section` |  | Section Break |  |  |  |  |  |  |  |

### RQ Worker

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `worker_name` | Worker Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `status` | Status | Data |  |  |  | ✓ |  |  |  |
| 3 | `current_job_id` | Current Job ID | Link | RQ Job |  |  |  |  |  |  |
| 4 | `pid` | PID | Data |  |  |  |  |  |  |  |
| 5 | `last_heartbeat` | Last Heartbeat | Datetime |  |  |  |  |  |  |  |
| 6 | `birth_date` | Start Time | Datetime |  |  |  |  |  |  |  |
| 7 | `successful_job_count` | Successful Job Count | Int |  |  |  |  |  |  |  |
| 8 | `failed_job_count` | Failed Job Count | Int |  |  |  | ✓ |  |  |  |
| 9 | `total_working_time` | Total Working Time | Duration |  |  |  |  |  |  |  |
| 10 | `queue` | Queue(s) | Data |  |  |  |  |  |  |  |
| 11 | `queue_type` | Queue Type(s) | Select | default long short |  |  | ✓ |  |  |  |
| 12 | `worker_information_section` | Worker Information | Section Break |  |  |  |  |  |  |  |
| 13 | `statistics_section` | Statistics | Section Break |  |  |  |  |  |  |  |
| 14 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `utilization_percent` | Utilization % | Percent |  |  |  | ✓ |  |  |  |

### Scheduled Job Log

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select | Scheduled Complete Failed | ✓ |  | ✓ |  |  |  |
| 2 | `details` | Details | Code |  |  |  |  |  |  |  |
| 3 | `scheduled_job_type` | Scheduled Job | Link | Scheduled Job Type | ✓ |  | ✓ |  |  |  |
| 4 | `debug_log` | Debug Log | Code |  |  |  |  |  |  |  |

### Scheduled Job Type

*standalone · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `method` | Method | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `stopped` | Stopped | Check |  |  | 0 |  |  |  |  |
| 3 | `create_log` | Create Log | Check |  |  | 0 |  |  |  |  |
| 4 | `last_execution` | Last Execution | Datetime |  |  |  |  |  |  |  |
| 5 | `cron_format` | Cron Format | Data |  |  |  |  |  |  | <pre>*  *  *  *  * ┬  ┬  ┬  ┬  ┬ │  │  │  │  │ │  │  │  │  └ day of week (0 - 6) (0 is Sunday) │  │  │  └───── month (1 - 12) │  │  └────────── day of month (1 - 31) │  └─────────────── hour (0 - 23) └──────────────────── minute (0 - 59)  ---  * - Any value / - Step values </pre>  |
| 6 | `queue` | Queue | Select |  default short long |  |  |  |  |  | If unset, cron jobs run on the default queue. |
| 7 | `frequency` | Frequency | Select | All Hourly Hourly Long Hourly Maintenance Daily Daily Long Daily Maintenance Weekly Weekly Long Monthly Monthly Long Cron Yearly Annual | ✓ |  | ✓ |  |  |  |
| 8 | `server_script` | Server Script | Link | Server Script |  |  |  |  |  |  |
| 9 | `next_execution` | Next Execution | Datetime |  |  |  |  |  |  |  |
| 10 | `status_section` | Status | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `scheduler_event` | Scheduler Event | Link | Scheduler Event |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/scheduled_job_type.js`): hooks [validate]

### Scheduler Event

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `scheduled_against` | Scheduled Against | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `method` | Method | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/scheduler_event.js`): hooks [validate]

### Security Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `securitytxt_section` | Security.txt | Section Break |  |  |  |  |  |  |  |
| 2 | `public_expires` | Expires | Datetime |  |  |  |  |  |  | Date after which this security.txt should be considered stale. Expires timestamp is converted to UTC. |
| 3 | `public_contacts` | Contact | Table | Security Settings Contact |  |  |  |  |  | Website, email or phone where vulnerabilities can be reported. Defaults to `https://security.frappe.io` |
| 4 | `public_languages` | Preferred Language | Table MultiSelect | Security Settings Language |  |  |  |  |  | Defaults to `en` |
| 5 | `public_policy` | Policy | Data | URL |  |  |  |  |  | Guidelines and policies on vulnerability reporting. Defaults to `https://frappe.io/security` |
| 6 | `security_txt` | Preview | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/security_settings.js`): hooks [validate]

### Server Script

*standalone · tracked · naming:Set by user — module Core, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Script Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `script_type` | Script Type | Select | DocType Event Scheduler Event Permission Query API Workflow Task | ✓ |  | ✓ |  |  |  |
| 2 | `script` | Script | Code | Python | ✓ |  |  |  |  |  |
| 3 | `reference_doctype` | Reference Document Type | Link | DocType |  |  | ✓ |  |  |  |
| 4 | `doctype_event` | DocType Event | Select | Before Insert Before Validate Before Save After Insert After Save Before Rename After Rename Before Submit After Submit Before Cancel After Cancel Before Discard After Discard Before Delete After Delete Before Save (Submitted Document) After Save (Submitted Document) Before Print After Communication Relink On Payment Authorization On Payment Paid On Payment Failed On Payment Charge Processed On Payment Mandate Charge Processed On Payment Mandate Acquisition Processed |  |  |  |  |  |  |
| 5 | `api_method` | API Method | Data |  |  |  |  |  |  |  |
| 6 | `allow_guest` | Allow Guest | Check |  |  | 0 |  |  |  |  |
| 7 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 8 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `help_section` | Help | Section Break |  |  |  |  |  |  |  |
| 11 | `help_html` |  | HTML |  |  |  |  |  |  |  |
| 12 | `event_frequency` | Event Frequency | Select | All Hourly Daily Weekly Monthly Yearly Hourly Long Daily Long Weekly Long Monthly Long Cron |  |  |  |  |  |  |
| 13 | `module` | Module (for export) | Link | Module Def |  |  |  |  |  |  |
| 14 | `rate_limiting_section` | Rate Limiting | Section Break |  |  |  |  |  |  |  |
| 15 | `enable_rate_limit` | Enable Rate Limit | Check |  |  | 0 |  |  |  |  |
| 16 | `rate_limit_count` | Request Limit | Int |  |  | 5 |  |  |  |  |
| 17 | `rate_limit_seconds` | Time Window (Seconds) | Int |  |  | 86400 |  |  |  |  |
| 18 | `cron_format` | Cron Format | Data |  |  |  |  |  |  | <pre>*  *  *  *  * ┬  ┬  ┬  ┬  ┬ │  │  │  │  │ │  │  │  │  └ day of week (0 - 6) (0 is Sunday) │  │  │  └───── month (1 - 12) │  │  └────────── day of month (1 - 31) │  └─────────────── hour (0 - 23) └──────────────────── minute (0 - 59)  ---  * - Any value / - Step values </pre>  |
| 19 | `queue` | Queue | Select |  default short long |  |  |  |  |  | If unset, cron jobs run on the default queue. |
| 20 | `variables_section` | Environment Variables | Section Break |  |  |  |  |  |  |  |
| 21 | `variables` |  | Table | Server Script Variable |  |  |  |  |  |  |
| 22 | `allow_website_user` | Allow Website User | Check |  |  | 0 |  |  |  | Allow Website Users (portal users) to call this API. Implied by Allow Guest. |

- **Ported logic** (`services/core/controllers/server_script.js`): hooks [validate]

### Session Default Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `session_defaults` | Session Defaults | Table | Session Default |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/session_default_settings.js`): hooks [validate]

### SMS Log

*standalone · tracked — module Core, service `core`*
- **Naming:** `SYS-SMS-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sender_name` | Sender Name | Data |  |  |  |  |  |  |  |
| 2 | `sent_on` | Sent On | Date |  |  |  |  |  |  |  |
| 3 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `message` | Message | Small Text |  |  |  |  |  |  |  |
| 5 | `sec_break1` |  | Section Break | Simple |  |  |  |  |  |  |
| 6 | `no_of_requested_sms` | No of Requested SMS | Int |  |  |  |  |  |  |  |
| 7 | `requested_numbers` | Requested Numbers | Code |  |  |  |  |  |  |  |
| 8 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `no_of_sent_sms` | No of Sent SMS | Int |  |  |  |  |  |  |  |
| 10 | `sent_to` | Sent To | Code |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/sms_log.js`): hooks [validate]

### SMS Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sms_gateway_url` | SMS Gateway URL | Small Text |  | ✓ |  | ✓ |  |  | Eg. smsgateway.com/api/send_sms.cgi |
| 2 | `message_parameter` | Message Parameter | Data |  | ✓ |  | ✓ |  |  | Enter url parameter for message |
| 3 | `receiver_parameter` | Receiver Parameter | Data |  | ✓ |  | ✓ |  |  | Enter url parameter for receiver nos |
| 4 | `static_parameters_section` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `parameters` | Static Parameters | Table | SMS Parameter |  |  |  |  |  | Enter static url parameters here (Eg. sender=ERPNext, username=ERPNext, password=1234 etc.) |
| 6 | `use_post` | Use POST | Check |  |  | 0 |  |  |  |  |
| 7 | `allowed_roles_section` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `allowed_roles` | Allowed Roles | Table | Has Role |  |  |  |  |  | Only users with one of these roles can send SMS. Leave empty to allow only System Manager. |

- **Ported logic** (`services/core/controllers/sms_settings.js`): hooks [validate]

### Submission Queue

*standalone · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `job_id` | Job Id | Link | RQ Job |  |  |  |  |  |  |
| 2 | `ref_doctype` | Reference DocType | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `ref_docname` | Reference Docname | Dynamic Link | ref_doctype |  |  | ✓ |  |  |  |
| 4 | `status` | Status | Select | Queued Finished Failed |  |  | ✓ |  | ✓ |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `section_break_8` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `enqueued_by` | Enqueued By | Data |  |  |  |  |  |  |  |
| 8 | `ended_at` | Ended At | Datetime |  |  |  |  |  |  |  |
| 9 | `created_at` | Created At | Datetime |  |  |  |  |  |  |  |
| 10 | `exception` | Exception | Long Text |  |  |  |  |  |  |  |

### Success Action

*standalone · tracked — module Core, service `core`*
- **Naming:** `field:ref_doctype`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ref_doctype` | Reference Document Type | Link | DocType | ✓ |  | ✓ | ✓ |  |  |
| 2 | `first_success_message` | First Success Message | Data |  | ✓ | Congratulations on first creations | ✓ |  |  |  |
| 3 | `message` | Message | Data |  | ✓ | Successfully created | ✓ |  |  |  |
| 4 | `next_actions_html` | Next Actions HTML | HTML |  |  |  |  |  |  |  |
| 5 | `next_actions` |  | Data |  |  |  |  |  | ✓ |  |
| 6 | `action_timeout` | Action Timeout (Seconds) | Int |  |  | 7 |  |  |  |  |

- **Ported logic** (`services/core/controllers/success_action.js`): hooks [validate]

### System Settings

*standalone · single · tracked — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `localization` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `country` | Country | Link | Country |  |  |  |  |  |  |
| 3 | `language` | Language | Link | Language | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `time_zone` | Time Zone | Select |  | ✓ |  |  |  |  |  |
| 6 | `setup_complete` | Setup Complete | Check |  |  | 0 |  |  | ✓ |  |
| 7 | `date_and_number_format` | Date and Number Format | Section Break |  |  |  |  |  |  |  |
| 8 | `date_format` | Date Format | Select | yyyy-mm-dd dd-mm-yyyy dd/mm/yyyy dd.mm.yyyy mm/dd/yyyy mm-dd-yyyy | ✓ |  |  |  |  |  |
| 9 | `time_format` | Time Format | Select | HH:mm:ss HH:mm | ✓ | HH:mm:ss |  |  |  |  |
| 10 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `number_format` | Number Format | Select | #,###.## #.###,## # ###.## # ###,## #'###.## #, ###.## #,##,###.## #,###.### #.### #,### | ✓ |  |  |  |  |  |
| 12 | `float_precision` | Float Precision | Select |  2 3 4 5 6 7 8 9 |  |  |  |  |  |  |
| 13 | `currency_precision` | Currency Precision | Select |  0 1 2 3 4 5 6 7 8 9 |  |  |  |  |  | If not set, the currency precision will depend on number format |
| 14 | `sec_backup_limit` |  | Section Break |  |  |  |  |  |  |  |
| 15 | `backup_limit` | Number of Backups | Int |  |  | 3 |  |  |  | Older backups will be automatically deleted |
| 16 | `background_workers` | Background Workers | Section Break |  |  |  |  |  |  |  |
| 17 | `enable_scheduler` | Enable Scheduled Jobs | Check |  |  | 0 |  |  | ✓ | Run scheduled jobs only if checked |
| 18 | `submission_queue_timeout` | Submission Queue Timeout | Int |  |  | 600 |  |  |  | Maximum time in seconds that a document queued for submission or cancellation can run in the background. Cannot be more than 3600 seconds (1 hour). |
| 19 | `permissions` | Permissions | Section Break |  |  |  |  |  |  |  |
| 20 | `apply_strict_user_permissions` | Apply Strict User Permissions | Check |  |  | 0 |  |  |  | If Apply Strict User Permission is checked and User Permission is defined for a DocType for a User, then all the documents where value of the link is blank, will not be shown to that User |
| 21 | `security` |  | Section Break |  |  |  |  |  |  |  |
| 22 | `session_expiry` | Session Expiry (idle timeout) | Data |  |  | 170:00 |  |  |  | Example: Setting this to 24:00 will log out a user if they are not active for 24:00 hours. |
| 23 | `deny_multiple_sessions` | Allow only one session per user | Check |  |  | 0 |  |  |  |  |
| 24 | `allow_login_using_mobile_number` | Allow Login using Mobile Number | Check |  |  | 0 |  |  |  | User can login using Email id or Mobile number |
| 25 | `allow_login_using_user_name` | Allow Login using User Name | Check |  |  | 0 |  |  |  | User can login using Email id or User Name |
| 26 | `allow_error_traceback` | Show Full Error and Allow Reporting of Issues to the Developer | Check |  |  | 1 |  |  |  |  |
| 27 | `password_settings` | Password | Section Break |  |  |  |  |  |  |  |
| 28 | `force_user_to_reset_password` | Force User to Reset Password | Int |  |  |  |  |  |  | In Days |
| 29 | `column_break_31` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `enable_password_policy` | Enable Password Policy | Check |  |  | 1 |  |  |  | If enabled, the password strength will be enforced based on the Minimum Password Score value. A value of 1 being very weak and 4 being very strong. |
| 31 | `minimum_password_score` | Minimum Password Score | Select | 1 2 3 4 |  | 2 |  |  |  | 0 - too guessable: risky password. <br> 1 - very guessable: protection from throttled online attacks.  <br> 2 - somewhat guessable: protection from unthrottled online attacks. <br> 3 - safely unguessable: moderate protection from offline slow-hash scenario. <br> 4 - very unguessable: strong protection from offline slow-hash scenario. |
| 32 | `brute_force_security` | Brute Force Security | Section Break |  |  |  |  |  |  |  |
| 33 | `allow_consecutive_login_attempts` | Allow Consecutive Login Attempts | Int |  |  | 10 |  |  |  |  |
| 34 | `column_break_34` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `allow_login_after_fail` | Allow Login After Fail | Int |  |  | 60 |  |  |  | In seconds |
| 36 | `two_factor_authentication` | Two Factor Authentication | Section Break |  |  |  |  |  |  |  |
| 37 | `enable_two_factor_auth` | Enable Two Factor Auth | Check |  |  | 0 |  |  |  |  |
| 38 | `bypass_2fa_for_retricted_ip_users` | Bypass Two Factor Auth for users who login from restricted IP Address | Check |  |  | 0 |  |  |  | If enabled, users who login from Restricted IP Address, won't be prompted for Two Factor Auth |
| 39 | `bypass_restrict_ip_check_if_2fa_enabled` | Bypass restricted IP Address check If Two Factor Auth Enabled | Check |  |  | 0 |  |  |  | If enabled, all users can login from any IP Address using Two Factor Auth. This can also be set only for specific user(s) in User Page |
| 40 | `two_factor_method` | Two Factor Authentication method | Select | OTP App SMS Email |  | OTP App |  |  |  | Choose authentication method to be used by all users |
| 41 | `otp_issuer_name` | OTP Issuer Name | Data |  |  | Frappe Framework |  |  |  |  |
| 42 | `email` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `email_footer_address` | Email Footer Address | Small Text |  |  |  |  |  |  | Your organization name and address for the email footer. |
| 44 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 45 | `disable_standard_email_footer` | Disable Standard Email Footer | Check |  |  | 0 |  |  |  |  |
| 46 | `hide_footer_in_auto_email_reports` | Hide footer in auto email reports | Check |  |  | 0 |  |  |  |  |
| 47 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `allow_guests_to_upload_files` | Allow Guests to Upload Files | Check |  |  | 0 |  |  |  | When enabled this will allow guests to upload files to your application, You can enable this if you wish to collect files from user without having them to log in, for example in job applications web form. |
| 49 | `dormant_days` | Run Jobs only Daily if Inactive For (Days) | Int |  |  | 4 |  |  |  | Will run scheduled jobs only once a day for inactive sites. Set it to 0 to avoid automatically disabling the scheduler. |
| 50 | `password_reset_limit` | Password Reset Link Generation Limit | Int |  |  | 3 |  |  |  | Hourly rate limit for generating password reset links |
| 51 | `logout_on_password_reset` | Logout All Sessions on Password Reset | Check |  |  | 1 |  |  |  |  |
| 52 | `enable_onboarding` | Enable Onboarding | Check |  |  | 0 |  |  |  |  |
| 53 | `attach_view_link` | Include Web View Link in Email | Check |  |  | 1 |  |  |  |  |
| 54 | `prepared_report_section` | Reports | Section Break |  |  |  |  |  |  |  |
| 55 | `app_name` | Application Name | Data |  |  | Frappe |  |  | ✓ | The application name will be used in the Login page. |
| 56 | `strip_exif_metadata_from_uploaded_images` | Strip EXIF tags from uploaded images | Check |  |  | 1 |  |  |  |  |
| 57 | `encrypt_backup` | Encrypt Backups | Check |  |  | 0 |  |  |  |  |
| 58 | `system_updates_section` |  | Section Break |  |  |  |  |  |  |  |
| 59 | `disable_system_update_notification` | Disable System Update Notification | Check |  |  | 0 |  |  |  |  |
| 60 | `first_day_of_the_week` | First Day of the Week | Select | Sunday Monday Tuesday Wednesday Thursday Friday Saturday |  | Sunday |  |  |  |  |
| 61 | `document_share_key_expiry` | Document Share Key Expiry (in Days) | Int |  |  | 30 |  |  |  | Number of days after which the document Web View link shared on email will be expired |
| 62 | `max_auto_email_report_per_user` | Max auto email report per user | Int |  |  | 20 |  |  |  |  |
| 63 | `disable_change_log_notification` | Disable Change Log Notification | Check |  |  | 0 |  |  |  |  |
| 64 | `reset_password_link_expiry_duration` | Reset Password Link Expiry Duration | Duration |  |  | 1200 |  |  |  |  |
| 65 | `email_retry_limit` | Email Retry Limit | Int |  |  | 3 |  |  |  |  |
| 66 | `disable_user_pass_login` | Disable Username/Password Login | Check |  |  | 0 |  |  |  | Make sure to configure a Social Login Key before disabling to prevent lockout |
| 67 | `login_with_email_link` | Login with email link | Check |  |  | 1 |  |  |  | Allow users to log in without a password, using a login link sent to their email |
| 68 | `login_with_email_link_expiry` | Login with email link expiry (in minutes) | Int |  |  | 10 |  |  |  |  |
| 69 | `rounding_method` | Rounding Method | Select | Banker's Rounding (legacy) Banker's Rounding Commercial Rounding |  | Banker's Rounding (legacy) |  |  |  |  |
| 70 | `disable_document_sharing` | Disable Document Sharing | Check |  |  | 0 |  |  |  |  |
| 71 | `telemetry_section` | Telemetry | Section Break |  |  |  |  |  |  |  |
| 72 | `enable_telemetry` | Allow Sending Usage Data for Improving Applications | Check |  |  | 0 |  |  |  |  |
| 73 | `welcome_email_template` | Welcome Email Template | Link | Email Template |  |  |  |  |  |  |
| 74 | `reset_password_template` | Reset Password Template | Link | Email Template |  |  |  |  |  |  |
| 75 | `force_web_capture_mode_for_uploads` | Force Web Capture Mode for Uploads | Check |  |  | 0 |  |  |  | When uploading files, force the use of the web-based image capture. If this is unchecked, the default behavior is to use the mobile native camera when use from a mobile is detected. |
| 76 | `files_section` |  | Section Break |  |  |  |  |  |  |  |
| 77 | `max_file_size` | Max File Size (MB) | Int |  |  |  |  |  |  |  |
| 78 | `column_break_uqma` |  | Column Break |  |  |  |  |  |  |  |
| 79 | `allowed_file_extensions` | Allowed File Extensions | Small Text |  |  |  |  |  |  | Provide a list of allowed file extensions for file uploads. Each line should contain one allowed file type. If unset, all file extensions are allowed. Example: <br>CSV<br>JPG<br>PNG |
| 80 | `security_tab` | Login | Tab Break |  |  |  |  |  |  |  |
| 81 | `email_tab` | Email | Tab Break |  |  |  |  |  |  |  |
| 82 | `files_tab` | Files | Tab Break |  |  |  |  |  |  |  |
| 83 | `updates_tab` | Display | Tab Break |  |  |  |  |  |  |  |
| 84 | `backups_tab` | Backups | Tab Break |  |  |  |  |  |  |  |
| 85 | `advanced_tab` | Advanced | Tab Break |  |  |  |  |  |  |  |
| 86 | `password_tab` | Password | Tab Break |  |  |  |  |  |  |  |
| 87 | `column_break_txqh` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `login_methods_section` | Login Methods | Section Break |  |  |  |  |  |  |  |
| 89 | `column_break_uhqk` |  | Column Break |  |  |  |  |  |  |  |
| 90 | `search_section` | Search | Section Break |  |  |  |  |  |  |  |
| 91 | `link_field_results_limit` | Link Field Results Limit | Int |  |  | 10 |  |  |  |  |
| 92 | `store_attached_pdf_document` | Store Attached PDF Document | Check |  |  | 1 |  |  |  | When sending document using email, store the PDF on Communication. Warning: This can increase your storage usage. |
| 93 | `app_tab` | App | Tab Break |  |  |  |  |  |  |  |
| 94 | `default_app` | Default App | Select |  |  |  |  |  |  | Redirect to the selected app after login |
| 95 | `rate_limit_email_link_login` | Rate limit for email link login | Int |  |  |  |  |  |  | You can set a high value here if multiple users will be logging in from the same network. |
| 96 | `use_number_format_from_currency` | Use Number Format from Currency | Check |  |  | 0 |  |  |  |  |
| 97 | `currency` | Currency | Link | Currency |  |  |  |  |  | Default display currency |
| 98 | `hide_empty_read_only_fields` | Hide Empty Read-Only Fields | Check |  |  | 1 |  |  |  |  |
| 99 | `max_report_rows` | Max Report Rows | Int |  |  | 100000 |  |  |  | This value specifies the max number of rows that can be rendered in report view. |
| 100 | `show_absolute_datetime_in_timeline` | Show Absolute Datetime in Timeline | Check |  |  | 0 |  |  |  |  |
| 101 | `api_logging_section` | API Logging | Section Break |  |  |  |  |  |  |  |
| 102 | `log_api_requests` | Log API Requests | Check |  |  | 0 |  |  |  |  |
| 103 | `delete_background_exported_reports_after` | Delete Background Exported Reports After (Hours) | Int |  |  | 48 |  |  |  | Defines how long exported reports sent via email are kept in the system. Older files will be automatically deleted. |
| 104 | `max_signups_allowed_per_hour` | Max signups allowed per hour | Int |  |  | 300 |  |  |  |  |
| 105 | `show_external_link_warning` | Show External Link Warning | Select | Never Ask Always |  | Never |  |  |  |  |
| 106 | `column_break_odhl` |  | Column Break |  |  |  |  |  |  |  |
| 107 | `otp_sms_template` | OTP SMS Template | Small Text |  |  |  |  |  |  | OTP placeholder should be defined as <code>{{ otp }}</code>  |
| 108 | `column_break_bzfr` |  | Column Break |  |  |  |  |  |  |  |
| 109 | `disable_product_suggestion` | Disable Product Suggestion | Check |  |  | 0 |  |  |  |  |
| 110 | `column_break_ewhs` |  | Column Break |  |  |  |  |  |  |  |
| 111 | `only_allow_system_managers_to_upload_public_files` | Only allow System Managers to upload public files | Check |  |  | 0 |  |  |  | If enabled, only System Managers can upload public files. Other users can't see the checkbox <i>Is Private</i> in the upload dialog. |
| 112 | `column_break_nebx` |  | Column Break |  |  |  |  |  |  |  |
| 113 | `allow_clearing_link_fields` | Allow Clearing Link Fields | Check |  |  | 0 |  |  |  | Adds a clear (×) button to Link fields, and to Autocomplete fields when Combobox fields are on. Link fields in Select mode always have it. |
| 114 | `enable_combobox_link_field` | Enable Combobox Fields (Beta) | Check |  |  | 0 |  |  |  | Use the new Combobox for Link, Autocomplete and MultiSelect fields. |
| 115 | `allowed_doctypes_for_guest_uploads` | Allowed Doctypes for Guest Uploads | Small Text |  |  |  |  |  |  | Provide a list of allowed Doctypes for file uploads. Each line should contain one allowed Doctype. If unset, uploads to all doctypes are allowed. Example: <br>User<br>Item<br>Quotation |
| 116 | `frequency` | Frequency | Select | Daily Weekly |  | Weekly |  |  |  |  |
| 117 | `sync_timeout` | Sync Timeout (Seconds) | Int |  |  |  |  |  |  |  |
| 118 | `snapshot_reports_section` | Snapshot Reports | Section Break |  |  |  |  |  |  |  |
| 119 | `enable_snapshot_reports` | Enable Snapshot Reports | Check |  |  | 0 |  |  |  |  |
| 120 | `sync_in_batch` | Sync In Batches | Check |  |  | 1 |  |  |  |  |
| 121 | `max_zip_extract_size` | Max Zip Extract Size (MB) | Int |  |  |  |  |  |  | Maximum total size a ZIP archive is allowed to expand to when extracted. |
| 122 | `use_classic_charts` | Use Classic Charts | Check |  |  | 0 |  |  |  | Draw charts the way earlier versions did. Sites updated from an earlier version start with this on. |
| 123 | `ai_agents_tab` | AI Agents | Tab Break |  |  |  |  |  |  |  |
| 124 | `mcp_section` | MCP Settings | Section Break |  |  |  |  |  |  |  |
| 125 | `enable_mcp` | Enable MCP | Check |  |  | 1 |  |  |  |  |
| 126 | `server_name` | Server Name | Data |  |  |  |  |  |  | Name shown to AI clients. Defaults to the site's host name. |
| 127 | `agent_instructions` | Agent Instructions | Long Text |  |  |  |  |  |  | Tell AI agents what this site is for and how your team uses it. Agents receive this text when they connect. |
| 128 | `additional_mcp_roles` | Additional Allowed MCP Roles | Table MultiSelect | MCP Access Role |  |  |  |  |  | These roles can connect to MCP in addition to Desk User. |
| 129 | `frappectl_section` | frappectl | Section Break |  |  |  |  |  |  |  |
| 130 | `frappectl_help` |  | HTML |  |  |  |  |  |  |  |
| 131 | `disallow_email_change` | Disallow users from changing their email | Check |  |  | 0 |  |  |  | System Managers can still change any user's email. |
| 132 | `allow_multiple_accounts` | Allow signing in to several accounts in one browser | Check |  |  | 0 |  |  |  | Users can add accounts from the user menu and switch between them without signing in again. |
| 133 | `max_accounts_per_browser` | Max accounts per browser | Int |  |  | 5 |  |  |  |  |

- **Ported logic** (`services/core/controllers/system_settings.js`): hooks [validate]

### Translation

*standalone · tracked · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Translator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `language` | Language | Link | Language | ✓ |  |  |  |  |  |
| 2 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `context` | Context | Data |  |  |  |  |  |  |  |
| 6 | `contributed` | Contributed | Check |  |  | 0 |  |  | ✓ |  |
| 7 | `contribution_status` | Contribution Status | Select |  Pending Verified Rejected |  |  |  |  |  |  |
| 8 | `contribution_docname` | Contribution Document Name | Data |  |  |  |  |  | ✓ |  |
| 9 | `source_text` | Source Text | Code |  | ✓ |  |  |  |  | If your data is in HTML, please copy paste the exact HTML code with the tags. |
| 10 | `translated_text` | Translated Text | Code |  | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/core/controllers/translation.js`): hooks [validate]

### User

*standalone · tracked · naming:Random — module Core, service `identity`*
- **Naming:** `hash`
- Someone who can log in to your site.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 2 | `section_break_3` | Basic Info | Section Break |  |  |  |  |  |  |  |
| 3 | `email` | Email | Data | Email | ✓ |  | ✓ | ✓ |  |  |
| 4 | `first_name` | First Name | Data |  | ✓ |  |  |  |  |  |
| 5 | `middle_name` | Middle Name | Data |  |  |  |  |  |  |  |
| 6 | `last_name` | Last Name | Data |  |  |  |  |  |  |  |
| 7 | `full_name` | Full Name | Data |  |  |  |  |  |  |  |
| 8 | `send_welcome_email` | Send Welcome Email | Check |  |  | 1 |  |  |  |  |
| 9 | `unsubscribed` | Unsubscribed | Check |  |  | 0 |  |  | ✓ |  |
| 10 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `username` | Username | Data |  |  |  |  | ✓ |  |  |
| 12 | `language` | Language | Link | Language |  |  |  |  |  |  |
| 13 | `time_zone` | Time Zone | Autocomplete |  |  |  |  |  |  |  |
| 14 | `user_image` | User Image | Attach Image |  |  |  |  |  | ✓ | Get your globally recognized avatar from Gravatar.com |
| 15 | `sb1` | Roles | Section Break |  |  |  |  |  |  |  |
| 16 | `role_profile_name` | Role Profile | Link | Role Profile |  |  |  |  | ✓ |  |
| 17 | `roles_html` | Roles HTML | HTML |  |  |  |  |  |  |  |
| 18 | `roles` | Roles Assigned | Table | Has Role |  |  |  |  | ✓ |  |
| 19 | `short_bio` | More Information | Tab Break |  |  |  |  |  |  |  |
| 20 | `gender` | Gender | Link | Gender |  |  |  |  |  |  |
| 21 | `phone` | Phone | Data | Phone |  |  |  |  |  |  |
| 22 | `mobile_no` | Mobile No | Data | Phone |  |  |  | ✓ |  |  |
| 23 | `birth_date` | Birth Date | Date |  |  |  |  |  |  |  |
| 24 | `location` | Location | Data |  |  |  |  |  |  |  |
| 25 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `interest` | Interests | Small Text |  |  |  |  |  |  |  |
| 27 | `bio` | Bio | Small Text |  |  |  |  |  |  |  |
| 28 | `mute_sounds` | Mute Sounds | Check |  |  | 0 |  |  |  |  |
| 29 | `change_password` | Change Password | Section Break |  |  |  |  |  | ✓ |  |
| 30 | `new_password` | Set New Password | Password |  |  |  |  |  | ✓ |  |
| 31 | `logout_all_sessions` | Logout From All Devices After Changing Password | Check |  |  | 1 |  |  | ✓ |  |
| 32 | `reset_password_key` | Reset Password Key | Data |  |  |  |  |  | ✓ |  |
| 33 | `last_password_reset_date` | Last Password Reset Date | Date |  |  |  |  |  | ✓ |  |
| 34 | `redirect_url` | Redirect URL | Small Text |  |  |  |  |  | ✓ |  |
| 35 | `document_follow_notifications_section` | Document Follow | Section Break |  |  |  |  |  |  |  |
| 36 | `document_follow_notify` | Send Notifications For Documents Followed By Me | Check |  |  | 0 |  |  |  |  |
| 37 | `document_follow_frequency` | Frequency | Select | Hourly Daily Weekly |  | Daily |  |  |  |  |
| 38 | `email_settings` | Email | Section Break |  |  |  |  |  |  |  |
| 39 | `thread_notify` | Send Notifications For Email Threads | Check |  |  | 1 |  |  |  |  |
| 40 | `send_me_a_copy` | Send Me A Copy of Outgoing Emails | Check |  |  | 0 |  |  |  |  |
| 41 | `send_read_receipt` | Send Read Receipt | Check |  |  | 0 |  |  |  |  |
| 42 | `allowed_in_mentions` | Allowed In Mentions | Check |  |  | 1 |  |  |  |  |
| 43 | `email_signature` | Email Signature | Text Editor |  |  |  |  |  |  |  |
| 44 | `user_emails` | User Emails | Table | User Email |  |  |  |  |  |  |
| 45 | `sb_allow_modules` | Allow Modules | Section Break |  |  |  |  |  |  |  |
| 46 | `modules_html` | Modules HTML | HTML |  |  |  |  |  |  |  |
| 47 | `block_modules` | Block Modules | Table | Block Module |  |  |  |  | ✓ |  |
| 48 | `home_settings` | Home Settings | Code |  |  |  |  |  | ✓ |  |
| 49 | `sb2` | Defaults | Section Break |  |  |  |  |  | ✓ | These values will be automatically updated in transactions and also will be useful to restrict permissions for this user on transactions containing these values. |
| 50 | `defaults` | User Defaults | Table | DefaultValue |  |  |  |  | ✓ | Enter default value fields (keys) and values. If you add multiple values for a field, the first one will be picked. These defaults are also used to set "match" permission rules. To see list of fields, go to "Customize Form". |
| 51 | `sb3` | Security Settings | Section Break |  |  |  |  |  |  |  |
| 52 | `simultaneous_sessions` | Simultaneous Sessions | Int |  |  | 2 |  |  |  |  |
| 53 | `user_type` | User Type | Link | User Type |  | System User | ✓ |  |  | If the user has any role checked, then the user becomes a "System User". "System User" has access to the desktop |
| 54 | `login_after` | Login After | Int |  |  |  |  |  |  | Allow user to login only after this hour (0-24) |
| 55 | `login_before` | Login Before | Int |  |  |  |  |  |  | Allow user to login only before this hour (0-24) |
| 56 | `restrict_ip` | Restrict IP | Small Text |  |  |  |  |  |  | Allow this user to log in only from these networks, in CIDR notation. Separate multiple networks with commas, e.g. 10.0.0.0/24, 203.0.113.7/32, 2001:db8::/32. A single address is saved as /32 (IPv4) or /128 (IPv6). |
| 57 | `bypass_restrict_ip_check_if_2fa_enabled` | Bypass Restricted IP Address Check If Two Factor Auth Enabled | Check |  |  | 0 |  |  |  | If enabled,  user can login from any IP Address using Two Factor Auth, this can also be set for all users in System Settings |
| 58 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 59 | `last_login` | Last Login | Read Only |  |  |  |  |  |  |  |
| 60 | `last_ip` | Last IP | Read Only |  |  |  |  |  |  |  |
| 61 | `last_active` | Last Active | Datetime |  |  |  |  |  |  |  |
| 62 | `last_known_versions` | Last Known Versions | Text |  |  |  |  |  | ✓ | Stores the JSON of last known versions of various installed apps. It is used to show release notes. |
| 63 | `third_party_authentication` | Third Party Authentication | Section Break |  |  |  |  |  |  |  |
| 64 | `social_logins` | Social Logins | Table | User Social Login |  |  |  |  |  |  |
| 65 | `api_access` | API Access | Section Break |  |  |  |  |  |  |  |
| 66 | `api_key` | API Key | Data |  |  |  |  | ✓ |  | API Key cannot be regenerated |
| 67 | `generate_keys` | Generate Keys | Button |  |  |  |  |  |  | <a href="https://docs.frappe.io/framework/user/en/api/rest#1-token-based-authentication" target="_blank" rel="noopener noreferrer">   Click here to learn about token-based authentication </a> |
| 68 | `column_break_65` |  | Column Break |  |  |  |  |  |  |  |
| 69 | `api_secret` | API Secret | Password |  |  |  |  |  |  |  |
| 70 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 71 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 72 | `section_break_63` |  | Column Break |  |  |  |  |  |  |  |
| 73 | `desk_theme` | Desk Theme | Select | Light Dark Automatic |  |  |  |  |  |  |
| 74 | `module_profile` | Module Profile | Link | Module Profile |  |  |  |  |  |  |
| 75 | `last_reset_password_key_generated_on` | Last Reset Password Key Generated On | Datetime |  |  |  |  |  | ✓ | Stores the datetime when the last reset password key was generated. |
| 76 | `column_break_75` |  | Column Break |  |  |  |  |  |  |  |
| 77 | `follow_created_documents` | Auto follow documents that you create | Check |  |  | 0 |  |  |  |  |
| 78 | `follow_commented_documents` | Auto follow documents that you comment on | Check |  |  | 0 |  |  |  |  |
| 79 | `follow_liked_documents` | Auto follow documents that you Like | Check |  |  | 0 |  |  |  |  |
| 80 | `follow_shared_documents` | Auto follow documents that are shared with you | Check |  |  | 0 |  |  |  |  |
| 81 | `follow_assigned_documents` | Auto follow documents that are assigned to you | Check |  |  | 0 |  |  |  |  |
| 82 | `user_details_tab` | User Details | Tab Break |  |  |  |  |  |  |  |
| 83 | `roles_permissions_tab` | Roles & Permissions | Tab Break |  |  |  |  |  |  |  |
| 84 | `settings_tab` | Settings | Tab Break |  |  |  |  |  |  |  |
| 85 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 86 | `desk_settings_section` | Desk Settings | Section Break |  |  |  |  |  |  |  |
| 87 | `onboarding_status` | Onboarding Status | Small Text |  |  | {} |  |  | ✓ |  |
| 88 | `role_profiles` | Role Profiles | Table MultiSelect | User Role Profile |  |  |  |  |  |  |
| 89 | `default_workspace` | Default Workspace | Link | Workspace |  |  |  |  |  | If left empty, the default workspace will be the last visited workspace |
| 90 | `workspace_section` | Workspace | Section Break |  |  |  |  |  |  |  |
| 91 | `code_editor_type` | Code Editor Type | Select | vscode vim emacs |  | vscode |  |  |  |  |
| 92 | `app_section` | App | Section Break |  |  |  |  |  |  |  |
| 93 | `default_app` | Default App | Select |  |  |  |  |  |  | Redirect to the selected app after login |
| 94 | `navigation_settings_section` | Navigation Settings | Section Break |  |  |  |  |  |  |  |
| 95 | `search_bar` | Show search bar | Check |  |  | 1 |  |  |  |  |
| 96 | `notifications` | Allow notifications | Check |  |  | 1 |  |  |  |  |
| 97 | `show_my_space` | Show My Space | Check |  |  | 0 |  |  |  | Add a link to your own private workspaces in the user menu. |
| 98 | `dock_mode` | Dock | Select | Floating Pinned |  | Pinned |  |  |  | Pinned sits beside the sidebar. Floating slides in from the left edge. |
| 99 | `list_settings_section` | List Settings | Section Break |  |  |  |  |  |  |  |
| 100 | `bulk_actions` | Allow bulk actions | Check |  |  | 1 |  |  |  |  |
| 101 | `view_switcher` | Show view switcher | Check |  |  | 1 |  |  |  |  |
| 102 | `form_settings_section` | Form Settings | Section Break |  |  |  |  |  |  |  |
| 103 | `form_sidebar` | Show sidebar | Check |  |  | 1 |  |  |  |  |
| 104 | `timeline` | Show timeline | Check |  |  | 1 |  |  |  |  |
| 105 | `dashboard` | Show dashboard | Check |  |  | 1 |  |  |  |  |
| 106 | `show_absolute_datetime_in_timeline` | Show absolute datetime in timeline | Check |  |  | 0 |  |  |  |  |
| 107 | `report_settings_section` | Report Settings | Section Break |  |  |  |  |  |  |  |
| 108 | `report_split_view` | Split view in reports | Check |  |  | 1 |  |  |  | Open linked documents in a side panel instead of navigating away from the report. |
| 109 | `sessions_tab` | Sessions | Tab Break |  |  |  |  |  |  |  |
| 110 | `active_sessions` | Active Sessions | Table | User Session Display |  |  |  |  |  |  |
| 111 | `form_navigation_buttons` | Show navigation buttons | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/identity/controllers/user.js`): hooks [validate, onUpdate]

### User Group

*standalone · tracked · naming:Set by user — module Core, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user_group_members` | User Group Members | Table MultiSelect | User Group Member | ✓ |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/user_group.js`): hooks [validate]

### User Invitation

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email` | Email | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `invited_by` | Invited By | Link | User |  |  | ✓ |  | ✓ |  |
| 3 | `status` | Status | Select | Pending Accepted Expired Cancelled |  | Pending | ✓ |  | ✓ |  |
| 4 | `email_sent_at` | Email Sent At | Datetime |  |  |  |  |  | ✓ |  |
| 5 | `accepted_at` | Accepted At | Datetime |  |  |  |  |  | ✓ |  |
| 6 | `user` | User | Link | User |  |  |  |  | ✓ |  |
| 7 | `app_name` | App Name | Select |  | ✓ |  | ✓ |  |  |  |
| 8 | `redirect_to_path` | Redirect To Path | Data |  | ✓ |  |  |  |  |  |
| 9 | `key` | Key | Data |  |  |  |  |  | ✓ |  |
| 10 | `roles` | Roles | Table MultiSelect | User Role | ✓ |  |  |  |  |  |

### User Permission

*standalone · tracked — module Core, service `identity`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 2 | `allow` | Allow | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `for_value` | For Value | Dynamic Link | allow | ✓ |  | ✓ |  |  |  |
| 4 | `is_default` | Is Default | Check |  |  | 0 |  |  |  |  |
| 5 | `advanced_control_section` | Advanced Control | Section Break |  |  |  |  |  |  |  |
| 6 | `apply_to_all_doctypes` | Apply To All Document Types | Check |  |  | 1 |  |  |  |  |
| 7 | `applicable_for` | Applicable For | Link | DocType |  |  | ✓ |  |  |  |
| 8 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `hide_descendants` | Hide Descendants | Check |  |  | 0 |  |  | ✓ | Hide descendant records of <b>For Value</b>. |
| 10 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/identity/controllers/user_permission.js`): hooks [validate]

### User Type

*standalone · tracked · naming:Set by user — module Core, service `core`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrator | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 2 | `section_break_2` | Document Types and Permissions | Section Break |  |  |  |  |  |  |  |
| 3 | `user_doctypes` | Document Types | Table | User Document Type |  |  |  |  |  |  |
| 4 | `role` | Role | Link | Role |  |  | ✓ |  |  |  |
| 5 | `select_doctypes` | Document Types (Select Permissions Only) | Table | User Select Document Type |  |  |  |  | ✓ |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `apply_user_permission_on` | Apply User Permission On | Link | DocType |  |  |  |  |  | Can only list down the document types which has been linked to the User document type. |
| 8 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 9 | `user_id_field` | User Id Field | Select |  |  |  |  |  |  |  |
| 10 | `allowed_modules_section` | Allowed Modules | Section Break |  |  |  |  |  |  |  |
| 11 | `user_type_modules` | User Type Module | Table | User Type Module |  |  |  |  |  |  |
| 12 | `custom_select_doctypes` | Custom Document Types (Select Permission) | Table | User Select Document Type |  |  |  |  |  |  |

### Version

*standalone · tracked · naming:Random — module Core, service `core`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| Administrator | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ref_doctype` | DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `docname` | Document Name | Data |  | ✓ |  | ✓ |  |  |  |
| 4 | `data` | Data | Code |  |  |  |  |  | ✓ |  |
| 5 | `section_break_4` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `table_html` | Table HTML | HTML |  |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/version.js`): hooks [validate]

### View Log

*standalone — module Core, service `core`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `viewed_by` | Viewed By | Data |  |  |  |  |  |  |  |
| 2 | `reference_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 3 | `reference_name` | Reference name | Dynamic Link | reference_doctype |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/view_log.js`): hooks [validate]

---

## Child Tables

### Amended Document Naming Settings

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `action` | Action | Select | Amend Counter Default Naming | ✓ | Amend Counter | ✓ |  |  |  |
| 2 | `document_type` | DocType | Link | DocType | ✓ |  | ✓ | ✓ |  |  |

### Block Module

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `module` | Module | Data |  | ✓ |  | ✓ |  |  |  |

### Communication Link

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `link_doctype` | Link DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `link_name` | Link Name | Dynamic Link | link_doctype | ✓ |  | ✓ |  |  |  |
| 3 | `link_title` | Link Title | Read Only |  |  |  | ✓ |  |  |  |
| 4 | `communication_date` | Communication Date | Datetime |  |  |  |  |  |  |  |

### Data Import Skipped Row

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `row_number` | Row Number | Int |  | ✓ |  | ✓ |  |  |  |
| 2 | `row_data` | Row Data | Code | JSON | ✓ |  |  |  |  |  |

### Data Import Value Mapping

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `column_label` | Column | Data |  |  |  | ✓ |  |  |  |
| 2 | `source_value` | Value in File | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `no_of_rows` | No. of Rows | Data |  |  |  | ✓ |  |  |  |
| 4 | `row_numbers` | Row Numbers | Code | JSON |  |  |  |  |  |  |
| 5 | `target_value` | Map To | Data |  |  |  | ✓ |  |  |  |
| 6 | `create_new` | Create New | Check |  |  | 0 |  |  | ✓ | Create a record named after the file's value when the import runs. |
| 7 | `can_create` | Can Create | Check |  |  | 0 |  |  | ✓ |  |
| 8 | `column` | Column | Int |  | ✓ |  |  |  | ✓ |  |
| 9 | `fieldname` | Fieldname | Data |  | ✓ |  |  |  | ✓ |  |
| 10 | `parent_field` | Parent Field | Data |  |  |  |  |  | ✓ |  |
| 11 | `fieldtype` | Fieldtype | Select | Select Link | ✓ |  |  |  | ✓ |  |
| 12 | `link_doctype` | Link DocType | Link | DocType |  |  |  |  |  |  |
| 13 | `select_options` | Select Options | Small Text |  |  |  |  |  | ✓ |  |

### DefaultValue

*child table — module Core, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `defkey` | Key | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `defvalue` | Value | Text |  |  |  | ✓ |  |  |  |

### DocField

*child table · naming:Random — module Core, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label_and_type` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 3 | `fieldtype` | Type | Select | Autocomplete Attach Attach Image Attachment Gallery Barcode Button Check Code Color Column Break Currency Data Date Datetime Duration Dynamic Link Float Fold Geolocation Heading HTML HTML Editor Icon Image Int JSON Link Long Text Markdown Editor Password Percent Phone Read Only Rating Section Break Select Signature Small Text Tab Break Table Table MultiSelect Text Text Editor Time Vue Component | ✓ | Data | ✓ |  |  |  |
| 4 | `fieldname` | Name | Data |  |  |  | ✓ |  |  |  |
| 5 | `reqd` | Mandatory | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `precision` | Precision | Select |  0 1 2 3 4 5 6 7 8 9 |  |  |  |  |  | Set non-standard precision for a Float, Currency or Percent field |
| 7 | `length` | Length | Int |  |  |  |  |  |  |  |
| 8 | `search_index` | Index | Check |  |  | 0 |  |  |  |  |
| 9 | `in_list_view` | In List View | Check |  |  | 0 |  |  |  |  |
| 10 | `in_standard_filter` | In Standard Filter | Check |  |  | 0 |  |  |  |  |
| 11 | `in_global_search` | In Global Search | Check |  |  | 0 |  |  |  |  |
| 12 | `in_preview` | In Preview | Check |  |  | 0 |  |  |  |  |
| 13 | `allow_in_quick_entry` | Allow in Quick Entry | Check |  |  | 0 |  |  |  |  |
| 14 | `bold` | Bold | Check |  |  | 0 |  |  |  |  |
| 15 | `translatable` | Translatable | Check |  |  | 0 |  |  |  |  |
| 16 | `collapsible` | Collapsible | Check |  |  | 0 |  |  |  |  |
| 17 | `collapsible_depends_on` | Collapsible Depends On (JS) | Code | JS |  |  |  |  |  |  |
| 18 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `options` | Options | Small Text |  |  |  | ✓ |  |  |  |
| 20 | `default` | Default | Small Text |  |  |  |  |  |  |  |
| 21 | `fetch_from` | Fetch From | Small Text |  |  |  |  |  |  |  |
| 22 | `fetch_if_empty` | Fetch on Save if Empty | Check |  |  | 0 |  |  |  | If unchecked, the value will always be re-fetched on save. |
| 23 | `permissions` | Permissions | Section Break |  |  |  |  |  |  |  |
| 24 | `depends_on` | Display Depends On (JS) | Code | JS |  |  |  |  |  |  |
| 25 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 26 | `read_only` | Read Only | Check |  |  | 0 |  |  |  |  |
| 27 | `unique` | Unique | Check |  |  | 0 |  |  |  |  |
| 28 | `set_only_once` | Set only once | Check |  |  | 0 |  |  |  |  |
| 29 | `allow_bulk_edit` | Allow Bulk Edit | Check |  |  | 0 |  |  |  |  |
| 30 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `permlevel` | Perm Level | Int |  |  | 0 |  |  |  |  |
| 32 | `ignore_user_permissions` | Ignore User Permissions | Check |  |  | 0 |  |  |  |  |
| 33 | `allow_on_submit` | Allow on Submit | Check |  |  | 0 |  |  |  |  |
| 34 | `report_hide` | Report Hide | Check |  |  | 0 |  |  |  |  |
| 35 | `remember_last_selected_value` | Remember Last Selected Value | Check |  |  | 0 |  |  |  |  |
| 36 | `ignore_xss_filter` | Ignore XSS Filter | Check |  |  | 0 |  |  |  | Don't encode HTML tags like &lt;script&gt; or just characters like &lt; or &gt;, as they could be intentionally used in this field |
| 37 | `display` | Display | Section Break |  |  |  |  |  |  |  |
| 38 | `in_filter` | In Filter | Check |  |  | 0 |  |  |  |  |
| 39 | `no_copy` | No Copy | Check |  |  | 0 |  |  |  |  |
| 40 | `ignore_versioning` | Ignore Versioning | Check |  |  | 0 |  |  |  |  |
| 41 | `print_hide` | Print Hide | Check |  |  | 0 |  |  |  |  |
| 42 | `print_hide_if_no_value` | Print Hide If No Value | Check |  |  | 0 |  |  |  |  |
| 43 | `print_width` | Print Width | Data |  |  |  |  |  |  |  |
| 44 | `width` | Width | Data |  |  |  |  |  |  |  |
| 45 | `columns` | Columns | Int |  |  |  |  |  |  | Number of columns for a field in a List View or a Grid (Total Columns should be less than 11) |
| 46 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 47 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 48 | `oldfieldname` |  | Data |  |  |  |  |  | ✓ |  |
| 49 | `oldfieldtype` |  | Data |  |  |  |  |  | ✓ |  |
| 50 | `mandatory_depends_on` | Mandatory Depends On (JS) | Code | JS |  |  |  |  |  |  |
| 51 | `read_only_depends_on` | Read Only Depends On (JS) | Code | JS |  |  |  |  |  |  |
| 52 | `alignment` | Alignment | Select |  Left Center Right |  |  |  |  |  |  |
| 53 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `hide_days` | Hide Days | Check |  |  | 0 |  |  |  |  |
| 55 | `hide_seconds` | Hide Seconds | Check |  |  | 0 |  |  |  |  |
| 56 | `hide_border` | Hide Border | Check |  |  | 0 |  |  |  |  |
| 57 | `non_negative` | Non Negative | Check |  |  | 0 |  |  |  |  |
| 58 | `min_value` | Min Value | Float |  |  |  |  |  |  |  |
| 59 | `max_value` | Max Value | Float |  |  |  |  |  |  |  |
| 60 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `defaults_section` | Defaults | Section Break |  |  |  |  |  |  |  |
| 62 | `visibility_section` | Visibility | Section Break |  |  |  |  |  |  |  |
| 63 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 64 | `constraints_section` | Constraints | Section Break |  |  |  |  |  |  |  |
| 65 | `max_height` | Max Height | Data |  |  |  |  |  |  |  |
| 66 | `list__search_settings_section` | List / Search Settings | Section Break |  |  |  |  |  |  |  |
| 67 | `column_break_35` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `show_dashboard` | Show Dashboard | Check |  |  | 0 |  |  |  |  |
| 69 | `is_virtual` | Virtual | Check |  |  | 0 |  |  |  |  |
| 70 | `documentation_url` | Documentation URL | Data | URL |  |  |  |  |  |  |
| 71 | `sort_options` | Sort Options | Check |  |  | 0 |  |  |  |  |
| 72 | `link_filters` | Filters | JSON |  |  |  |  |  |  | Filters applied to Link queries and Attachment Gallery files. |
| 73 | `not_nullable` | Not Nullable | Check |  |  | 0 |  |  |  |  |
| 74 | `show_on_timeline` | Show on Timeline | Check |  |  | 0 |  |  |  |  |
| 75 | `placeholder` | Placeholder | Data |  |  |  |  |  |  |  |
| 76 | `make_attachment_public` | Make Attachment Public (by default) | Check |  |  | 0 |  |  |  |  |
| 77 | `sticky` | Sticky | Check |  |  | 0 |  |  |  |  |
| 78 | `mask` | Mask | Check |  |  | 0 |  |  |  |  |
| 79 | `button_color` | Button Color | Select |  Default Primary Info Success Warning Danger |  |  |  |  |  |  |
| 80 | `show_description_on_click` | Show Description on Click | Check |  |  | 0 |  |  |  |  |
| 81 | `in_import_template` | Include in Import Template | Check |  |  | 0 |  |  |  | Enable this option to include the field in the data import template |

### DocPerm

*child table · naming:Random — module Core, service `identity`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role_and_level` | Role and Level | Section Break |  |  |  |  |  |  |  |
| 2 | `role` | Role | Link | Role | ✓ |  | ✓ |  |  |  |
| 3 | `if_owner` | If user is the owner | Check |  |  | 0 |  |  |  | Apply this rule if the User is the Owner |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `permlevel` | Level | Int |  |  | 0 | ✓ |  |  |  |
| 6 | `section_break_4` | Permissions | Section Break |  |  |  |  |  |  |  |
| 7 | `read` | Read | Check |  |  | 1 | ✓ |  |  |  |
| 8 | `write` | Write | Check |  |  | 1 | ✓ |  |  |  |
| 9 | `create` | Create | Check |  |  | 1 | ✓ |  |  |  |
| 10 | `delete` | Delete | Check |  |  | 1 | ✓ |  |  |  |
| 11 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `submit` | Submit | Check |  |  | 0 | ✓ |  |  |  |
| 13 | `cancel` | Cancel | Check |  |  | 0 | ✓ |  |  |  |
| 14 | `amend` | Amend | Check |  |  | 0 |  |  |  |  |
| 15 | `additional_permissions` | Additional Permissions | Section Break |  |  |  |  |  |  |  |
| 16 | `report` | Report | Check |  |  | 1 |  |  |  |  |
| 17 | `export` | Export | Check |  |  | 1 |  |  |  |  |
| 18 | `import` | Import | Check |  |  | 0 |  |  |  |  |
| 19 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `share` | Share | Check |  |  | 1 |  |  |  |  |
| 21 | `print` | Print | Check |  |  | 1 |  |  |  |  |
| 22 | `email` | Email | Check |  |  | 1 |  |  |  |  |
| 23 | `select` | Select | Check |  |  | 0 | ✓ |  |  |  |
| 24 | `mask` | Mask | Check |  |  | 0 |  |  |  |  |
| 25 | `sync_section` | Sync | Section Break |  |  |  |  |  |  |  |
| 26 | `sync_to_custom_permissions` | Sync on Migrate | Check |  |  | 0 |  |  |  | Changes to this rule also reach sites that have customized this DocType's permissions. |
| 27 | `deleted` | Deleted | Check |  |  | 0 |  |  |  | Removes this rule from sites that customized it. The rule is kept only in the JSON file. |

### DocType Action

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `group` | Group | Data |  |  |  | ✓ |  |  |  |
| 3 | `action_type` | Action Type | Select | Server Action Route | ✓ |  | ✓ |  |  |  |
| 4 | `action` | Action / Route | Small Text |  | ✓ |  | ✓ |  |  |  |
| 5 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 6 | `custom` | Custom | Check |  |  | 0 |  |  | ✓ |  |

### DocType Layout Child Table

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `table_fieldname` | Table Field | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `child_layout` | Child Layout | Link | DocType Layout | ✓ |  | ✓ |  |  |  |

### DocType Layout Field

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  |  |  | ✓ |  |  |  |
| 3 | `hidden` | Hidden | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `reqd` | Required | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `read_only` | Read Only | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `column_break_overrides` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `default` | Default Value | Small Text |  |  |  |  |  |  |  |
| 8 | `description` | Description Override | Small Text |  |  |  |  |  |  |  |
| 9 | `bold` | Bold | Check |  |  | 0 |  |  |  |  |
| 10 | `allow_in_quick_entry` | Allow in Quick Entry | Check |  |  | 0 |  |  |  |  |
| 11 | `in_list_view` | In List View | Check |  |  | 0 |  |  |  |  |
| 12 | `in_standard_filter` | In Standard Filter | Check |  |  | 0 |  |  |  |  |
| 13 | `section_break_conditions` | Conditions | Section Break |  |  |  |  |  |  |  |
| 14 | `depends_on` | Depends On | Code |  |  |  |  |  |  |  |
| 15 | `mandatory_depends_on` | Mandatory Depends On | Code |  |  |  |  |  |  |  |
| 16 | `read_only_depends_on` | Read Only Depends On | Code |  |  |  |  |  |  |  |

### DocType Link

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `link_doctype` | Link DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `link_fieldname` | Link Fieldname | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `group` | Group | Data |  |  |  | ✓ |  |  |  |
| 4 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 5 | `custom` | Custom | Check |  |  | 0 |  |  | ✓ |  |
| 6 | `parent_doctype` | Parent DocType | Link | DocType |  |  |  |  |  |  |
| 7 | `is_child_table` | Is Child Table | Check |  |  | 0 |  |  |  |  |
| 8 | `table_fieldname` | Table Fieldname | Data |  |  |  |  |  |  |  |

### DocType Settings Map Item

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `settings_doctype` | Settings DocType | Link | DocType | ✓ |  | ✓ |  |  | A Single (Settings) doctype. |
| 2 | `setting_field` | Setting Field | Autocomplete |  | ✓ |  | ✓ |  |  | Fieldname on the Settings DocType to surface for this doctype. |

### DocType State

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `color` | Color | Select | Blue Cyan Gray Green Light Blue Orange Pink Purple Red Yellow | ✓ | Blue | ✓ |  |  |  |
| 3 | `custom` | Custom | Check |  |  | 0 |  |  | ✓ |  |

### Doctype To Sync

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `doc_type` | DocType | Link | DocType |  |  | ✓ |  |  |  |

### Document Naming Rule Condition

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `field` | Field | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `condition` | Condition | Select | = != > < >= <= | ✓ |  | ✓ |  |  |  |
| 3 | `value` | Value | Data |  | ✓ |  | ✓ |  |  |  |

### DuckDB Sync Item

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `table` | Table | Data |  |  |  | ✓ |  |  |  |
| 2 | `column_break_kodk` |  | Column Break |  |  |  |  |  | ✓ |  |
| 3 | `synced` | Synced | Check |  |  | 0 | ✓ |  |  |  |

### Dynamic Link

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `link_doctype` | Link Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `link_name` | Link Name | Dynamic Link | link_doctype | ✓ |  | ✓ |  |  |  |
| 3 | `link_title` | Link Title | Read Only |  |  |  | ✓ |  |  |  |

### Has Domain

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `domain` | Domain | Link | Domain |  |  | ✓ |  |  |  |

### Has Role

*child table — module Core, service `identity`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Link | Role |  |  | ✓ |  |  |  |

### Installed Application

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `git_branch` | Git Branch | Data |  |  |  | ✓ |  |  |  |
| 2 | `app_name` | Application Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `app_version` | Application Version | Data |  |  |  | ✓ |  |  |  |
| 4 | `has_setup_wizard` | Has Setup Wizard | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `is_setup_complete` | Is Setup Complete? | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `disabled` | Disabled | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `column_break_gfzc` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `disable_application` | Disable Application | Button |  |  |  |  |  |  |  |
| 9 | `enable_application` | Enable Application | Button |  |  |  |  |  |  |  |

### Log Setting User

*child table · tracked — module Core, service `core`*
- **Naming:** `field:user`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ | ✓ |  |  |

### Logs To Clear

*child table — module Core, service `core`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ref_doctype` | Log DocType | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `days` | Clear Logs After (days) | Int |  | ✓ | 30 | ✓ |  |  |  |

### MCP Access Role

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Link | Role | ✓ |  | ✓ |  |  |  |

### Navbar Item

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_label` | Item Label | Data |  |  |  | ✓ |  |  |  |
| 2 | `item_type` | Item Type | Select | Route Action Separator |  |  | ✓ |  |  |  |
| 3 | `hidden` | Hidden | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `is_standard` | Is Standard | Check |  |  | 0 |  |  |  |  |
| 5 | `route` | Route | Data |  |  |  | ✓ |  |  |  |
| 6 | `action` | Action | Data |  |  |  |  |  |  |  |
| 7 | `condition` | Condition | Code | Javascript |  |  |  |  |  |  |
| 8 | `column_break_dtwu` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `icon` | Icon | Icon |  |  |  |  |  |  |  |

### Recorder Event

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Method | Data |  |  |  | ✓ |  |  |  |
| 2 | `ref_doctype` | DocType | Data |  |  |  | ✓ |  |  |  |
| 3 | `ref_name` | Document | Data |  |  |  |  |  |  |  |
| 4 | `apps` | Apps | Data |  |  |  | ✓ |  |  |  |
| 5 | `queries` | Queries | Int |  |  |  | ✓ |  |  |  |
| 6 | `duration` | Duration (ms) | Float |  |  |  | ✓ |  |  |  |
| 7 | `method` | Raw Method | Data |  |  |  |  |  |  |  |
| 8 | `depth` | Depth | Int |  |  |  |  |  |  |  |
| 9 | `seq` | Sequence | Int |  |  |  |  |  |  |  |
| 10 | `handlers` | Handlers | Small Text |  |  |  |  |  |  |  |

### Recorder Query

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `query` | Query | Data |  |  |  | ✓ |  |  |  |
| 2 | `normalized_query` | Normalized Query | Data |  |  |  |  |  |  |  |
| 3 | `duration` | Duration | Float |  |  |  | ✓ |  |  |  |
| 4 | `exact_copies` | Exact Copies | Int |  |  |  | ✓ |  |  |  |
| 5 | `normalized_copies` | Normalized Copies | Int |  |  |  | ✓ |  |  |  |
| 6 | `column_break_qmju` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `section_break_dygy` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `stack` |  | Text |  |  |  |  |  | ✓ |  |
| 9 | `stack_html` | Stack Trace | HTML |  |  |  |  |  |  |  |
| 10 | `section_break_kvkb` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `explain_result` |  | Text |  |  |  |  |  | ✓ |  |
| 12 | `sql_explain_html` | SQL Explain | HTML |  |  |  |  |  |  |  |
| 13 | `index` | Index | Int |  |  |  | ✓ |  |  |  |

### Recorder Suggested Index

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `table` | Table | Data |  |  |  | ✓ |  |  |  |
| 2 | `column` | Column | Data |  |  |  | ✓ |  |  |  |

### Report Column

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `fieldtype` | Fieldtype | Select | Check Currency Data Date Datetime Duration Dynamic Link Float Fold Int Link Select Time | ✓ |  | ✓ |  |  |  |
| 4 | `options` | Options | Data |  |  |  |  |  |  |  |
| 5 | `width` | Width | Int |  |  |  |  |  |  |  |

### Report Filter

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Fieldname | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `fieldtype` | Fieldtype | Select | Autocomplete Check Currency Data Date DateRange Datetime Dynamic Link Float Fold Int Link MultiSelectList Select Time | ✓ |  | ✓ |  |  |  |
| 4 | `mandatory` | Mandatory | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `options` | Options | Small Text |  |  |  | ✓ |  |  |  |
| 6 | `wildcard_filter` | Wildcard Filter | Check |  |  | 0 |  |  |  | Will add "%" before and after the query |
| 7 | `default` | Default | Small Text |  |  |  |  |  |  |  |
| 8 | `column_break_urrx` |  | Column Break |  |  |  |  |  |  |  |

### Security Settings Contact

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `type` | Type | Select | Website Email Phone | ✓ |  | ✓ |  |  |  |
| 2 | `contact` | Contact | Data |  | ✓ |  | ✓ |  |  |  |

### Security Settings Language

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `language` | Language | Link | Language | ✓ |  | ✓ |  |  |  |

### Server Script Variable

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Value | Password |  | ✓ |  | ✓ |  |  |  |

### Session Default

*child table · tracked — module Core, service `identity`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ref_doctype` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |

### SMS Parameter

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `parameter` | Parameter | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Value | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `header` | Header | Check |  |  | 0 | ✓ |  |  |  |

### User Document Type

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |
| 2 | `permissions_section` | Role Permissions | Section Break |  |  |  |  |  |  |  |
| 3 | `read` | Read | Check |  |  | 1 | ✓ |  |  |  |
| 4 | `write` | Write | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `create` | Create | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `is_custom` | Is Custom | Check |  |  | 0 |  |  |  |  |
| 8 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `submit` | Submit | Check |  |  | 0 |  |  |  |  |
| 10 | `cancel` | Cancel | Check |  |  | 0 |  |  |  |  |
| 11 | `amend` | Amend | Check |  |  | 0 |  |  |  |  |
| 12 | `delete` | Delete | Check |  |  | 0 |  |  |  |  |
| 13 | `additional_permissions_section` | Additional Permissions | Section Break |  |  |  |  |  |  |  |
| 14 | `email` | Email | Check |  |  | 1 |  |  |  |  |
| 15 | `column_break_fjuk` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `share` | Share | Check |  |  | 1 |  |  |  |  |
| 17 | `print` | Print | Check |  |  | 1 |  |  |  |  |

### User Email

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_account` | Email Account | Link | Email Account | ✓ |  | ✓ |  |  |  |
| 2 | `email_id` | Email ID | Data | Email |  |  |  |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `awaiting_password` | Awaiting Password | Check |  |  | 0 | ✓ |  |  |  |
| 5 | `enable_outgoing` | Enable Outgoing | Check |  |  | 0 |  |  |  |  |
| 6 | `used_oauth` | Used OAuth | Check |  |  | 0 | ✓ |  |  |  |

### User Group Member

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |

### User Role

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role` | Role | Link | Role | ✓ |  | ✓ |  |  |  |

### User Role Profile

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `role_profile` | Role Profile | Link | Role Profile |  |  | ✓ |  |  |  |

### User Select Document Type

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Link | DocType | ✓ |  | ✓ |  |  |  |

### User Session Display

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `id` | ID | Data |  |  |  | ✓ |  |  |  |
| 2 | `ip_address` | IP Address | Data |  |  |  | ✓ |  |  |  |
| 3 | `session_created` | Session Created | Datetime |  |  |  | ✓ |  |  |  |
| 4 | `last_updated` | Last Updated | Datetime |  |  |  | ✓ |  |  |  |
| 5 | `sign_out` | Sign Out | Button |  |  |  |  |  |  |  |
| 6 | `column_break_cjgl` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `actions_section` | Actions | Section Break |  |  |  |  |  |  |  |
| 8 | `user_agent` | User Agent | Small Text |  |  |  |  |  |  |  |
| 9 | `is_current` | Is Current | Check |  |  | 0 | ✓ |  |  |  |

### User Social Login

*child table · tracked — module Core, service `identity`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `provider` | Provider | Data |  |  |  | ✓ |  |  |  |
| 2 | `section_break_0` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `username` | Username | Data |  |  |  | ✓ |  |  |  |
| 4 | `column_break_0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `userid` | User ID | Data |  |  |  | ✓ |  |  |  |

### User Type Module

*child table · tracked — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `module` | Module | Link | Module Def | ✓ |  | ✓ |  |  |  |

### User Workspaces

*child table — module Core, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workspace` | Workspace | Link | Workspace |  |  | ✓ |  |  |  |
