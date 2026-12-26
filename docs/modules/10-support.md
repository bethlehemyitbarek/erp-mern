# Module 10: Support

**11 DocTypes** — 6 standalone, 5 child tables.

## Functional Requirements

Customer service: issues (SLA-tracked status/priority/resolution), warranty claims, service level agreements (priorities, response/resolution, holidays), issue types/priorities, support settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Issue | doc | `naming_series:` | support | ✓ |
| Issue Priority | doc | `Prompt` | support | ✓ |
| Issue Type | doc | `Prompt` | support | ✓ |
| Pause SLA On Status | child | `auto` | support | — |
| Service Day | child | `auto` | support | — |
| Service Level Agreement | doc | `format:SLA-{document_type}-{service_level}` | support | ✓ |
| Service Level Priority | child | `auto` | support | — |
| SLA Fulfilled On Status | child | `auto` | support | — |
| Support Search Source | child | `auto` | support | — |
| Support Settings | single | `auto` | support | ✓ |
| Warranty Claim | doc | `naming_series:` | support | ✓ |

---

### Issue

*standalone · tracked · naming:By "Naming Series" field — module Support, service `support`*
- **Naming:** `naming_series:`
- A problem or question raised by a customer.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Support Team | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Projects User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `subject_section` |  | Section Break | fa fa-flag |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | ISS-.YYYY.- |  |  |  |  |  |  |
| 3 | `subject` | Subject | Data |  | ✓ |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 5 | `raised_by` | Raised By (Email) | Data | Email |  |  | ✓ |  |  |  |
| 6 | `cb00` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `status` | Status | Select | Open Replied On Hold Resolved Closed |  | Open | ✓ |  |  |  |
| 8 | `priority` | Priority | Link | Issue Priority |  |  | ✓ |  |  |  |
| 9 | `issue_type` | Issue Type | Link | Issue Type |  |  |  |  |  |  |
| 10 | `sb_details` | Details | Section Break |  |  |  |  |  |  |  |
| 11 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 12 | `service_level_section` | Service Level Agreement Details | Section Break |  |  |  |  |  |  |  |
| 13 | `service_level_agreement` | Service Level Agreement | Link | Service Level Agreement |  |  |  |  |  |  |
| 14 | `response_by` | Response By | Datetime |  |  |  |  |  |  |  |
| 15 | `cb` |  | Column Break | fa fa-pushpin |  |  |  |  |  |  |
| 16 | `response` | Response Details | Section Break |  |  |  |  |  |  |  |
| 17 | `first_responded_on` | First Responded On | Datetime |  |  |  |  |  |  |  |
| 18 | `additional_info` | Reference | Section Break | fa fa-pushpin |  |  |  |  |  |  |
| 19 | `lead` | Lead | Link | Lead |  |  |  |  |  |  |
| 20 | `contact` | Contact | Link | Contact |  |  |  |  |  |  |
| 21 | `email_account` | Email Account | Link | Email Account |  |  |  |  |  |  |
| 22 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 24 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 25 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 26 | `section_break_19` | Resolution Details | Section Break |  |  |  |  |  |  |  |
| 27 | `resolution_details` | Resolution Details | Text Editor |  |  |  |  |  |  |  |
| 28 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `opening_date` | Opening Date | Date |  |  | Today |  |  |  |  |
| 30 | `opening_time` | Opening Time | Time |  |  |  |  |  |  |  |
| 31 | `content_type` | Content Type | Data |  |  |  |  |  | ✓ |  |
| 32 | `attachment` | Attachment | Attach |  |  |  |  |  | ✓ |  |
| 33 | `via_customer_portal` | Via Customer Portal | Check |  |  | 0 |  |  |  |  |
| 34 | `service_level_agreement_creation` | Service Level Agreement Creation | Datetime |  |  |  |  |  | ✓ |  |
| 35 | `reset_service_level_agreement` | Reset Service Level Agreement | Button |  |  |  |  |  |  |  |
| 36 | `issue_split_from` | Issue Split From | Link | Issue |  |  |  |  |  |  |
| 37 | `column_break_26` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `avg_response_time` | Average Response Time | Duration |  |  |  |  |  |  |  |
| 39 | `resolution_time` | Resolution Time | Duration |  |  |  |  |  |  |  |
| 40 | `user_resolution_time` | User Resolution Time | Duration |  |  |  |  |  |  |  |
| 41 | `on_hold_since` | On Hold Since | Datetime |  |  |  |  |  | ✓ |  |
| 42 | `total_hold_time` | Total Hold Time | Duration |  |  |  |  |  |  |  |
| 43 | `agreement_status` | Service Level Agreement Status | Select | First Response Due Resolution Due Fulfilled Failed |  | First Response Due |  |  |  |  |
| 44 | `first_response_time` | First Response Time | Duration |  |  |  |  |  |  |  |
| 45 | `sla_resolution_by` | Resolution By | Datetime |  |  |  |  |  |  |  |
| 46 | `sla_resolution_date` | Resolution Date | Datetime |  |  |  |  |  |  |  |

- **Ported logic** (`services/support/controllers/issue.js`): hooks [validate]

### Issue Priority

*standalone · tracked — module Support, service `support`*
- **Naming:** `Prompt`
- How urgent an issue is.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Support Team | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/support/controllers/issue_priority.js`): hooks [autoname]

### Issue Type

*standalone · tracked — module Support, service `support`*
- **Naming:** `Prompt`
- A grouping of issues, like billing or technical.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Support Team | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/support/controllers/issue_type.js`): hooks [autoname]

### Service Level Agreement

*standalone · tracked · naming:Expression — module Support, service `support`*
- **Naming:** `format:SLA-{document_type}-{service_level}`
- How fast issues must be answered and resolved.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `service_level` | Service Level Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `holiday_list` | Holiday List | Link | Holiday List | ✓ |  |  |  |  |  |
| 3 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `agreement_details_section` | Valid From | Section Break |  |  |  |  |  |  |  |
| 5 | `start_date` | Start Date | Date |  |  |  |  |  |  |  |
| 6 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 8 | `response_and_resolution_time_section` | Response and Resolution | Section Break |  |  |  |  |  |  |  |
| 9 | `support_and_resolution_section_break` | Working Hours | Section Break |  |  |  |  |  |  |  |
| 10 | `support_and_resolution` | Working Hours | Table | Service Day | ✓ |  |  |  |  |  |
| 11 | `priorities` | Priorities | Table | Service Level Priority | ✓ |  |  |  |  |  |
| 12 | `entity` | Entity | Dynamic Link | entity_type |  |  | ✓ |  |  |  |
| 13 | `entity_type` | Entity Type | Select |  Customer Customer Group Territory |  |  |  |  |  |  |
| 14 | `default_service_level_agreement` | Default Service Level Agreement | Check |  |  | 0 |  |  |  |  |
| 15 | `default_priority` | Default Priority | Link | Issue Priority |  |  |  |  |  |  |
| 16 | `pause_sla_on` | SLA Paused On | Table | Pause SLA On Status |  |  |  |  |  |  |
| 17 | `document_type` | Apply On | Link | DocType | ✓ |  |  |  |  |  |
| 18 | `enabled` | Enabled | Check |  |  | 1 |  |  |  |  |
| 19 | `status_details` | Status Details | Section Break |  |  |  |  |  |  |  |
| 20 | `sla_fulfilled_on` | SLA Fulfilled On | Table | SLA Fulfilled On Status | ✓ |  |  |  |  |  |
| 21 | `apply_sla_for_resolution` | Apply SLA for Resolution Time | Check |  |  | 1 |  |  |  |  |
| 22 | `filters_section` | Assignment Conditions | Section Break |  |  |  |  |  |  |  |
| 23 | `column_break_15` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `condition` | Condition | Code | PythonExpression |  |  |  |  |  | Simple Python Expression, Example: doc.status == 'Open' and doc.issue_type == 'Bug' |
| 25 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/support/controllers/service_level_agreement.js`): hooks [validate]

### Support Settings

*standalone · single · tracked — module Support, service `support`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `issues_sb` | Issues | Section Break |  |  |  |  |  |  |  |
| 2 | `close_issue_after_days` | Close Issue After Days | Int |  |  | 7 |  |  |  | Set this value to 0 to disable the feature. |
| 3 | `portal_sb` | Support Portal | Section Break |  |  |  |  |  |  |  |
| 4 | `get_started_sections` | Get Started Sections | Code |  |  |  |  |  |  |  |
| 5 | `show_latest_forum_posts` | Show Latest Forum Posts | Check |  |  | 0 |  |  |  |  |
| 6 | `forum_sb` | Forum Posts | Section Break |  |  |  |  |  |  |  |
| 7 | `forum_url` | Forum URL | Data |  |  |  |  |  |  |  |
| 8 | `get_latest_query` | Get Latest Query | Data |  |  |  |  |  |  |  |
| 9 | `response_key_list` | Response Key List | Data |  |  |  |  |  |  |  |
| 10 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `post_title_key` | Post Title Key | Data |  |  |  |  |  |  |  |
| 12 | `post_description_key` | Post Description Key | Data |  |  |  |  |  |  |  |
| 13 | `post_route_key` | Post Route Key | Data |  |  |  |  |  |  |  |
| 14 | `post_route_string` | Post Route String | Data |  |  |  |  |  |  |  |
| 15 | `search_apis_sb` | Search APIs | Section Break |  |  |  |  |  |  |  |
| 16 | `search_apis` | Search APIs | Table | Support Search Source |  |  |  |  |  |  |
| 17 | `sb_00` | Service Level Agreements | Section Break |  |  |  |  |  |  |  |
| 18 | `track_service_level_agreement` | Track Service Level Agreement | Check |  |  | 0 |  |  |  |  |
| 19 | `allow_resetting_service_level_agreement` | Allow Resetting Service Level Agreement | Check |  |  | 0 |  |  |  |  |
| 20 | `greeting_title` | Greeting Title | Data |  |  | We're here to help |  |  |  |  |
| 21 | `column_break_19` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `greeting_subtitle` | Greeting Subtitle | Data |  |  | Browse help topics |  |  |  |  |
| 23 | `greetings_section_section` | Greetings Section | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/support/controllers/support_settings.js`): hooks [validate]

### Warranty Claim

*standalone · naming:By "Naming Series" field — module Support, service `support`*
- **Naming:** `naming_series:`
- A customer's claim to repair or replace an item under warranty.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Maintenance User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | SER-WRN-.YYYY.- | ✓ |  |  |  |  |  |
| 2 | `status` | Status | Select |  Open Closed Work In Progress Cancelled | ✓ | Open | ✓ |  |  |  |
| 3 | `complaint_date` | Issue Date | Date |  | ✓ | Today |  |  |  |  |
| 4 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `serial_no` | Serial No | Link | Serial No |  |  |  |  |  |  |
| 6 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 7 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `complaint` | Issue | Text Editor |  | ✓ |  |  |  |  |  |
| 9 | `issue_details` | Item and Warranty Details | Section Break | fa fa-ticket |  |  |  |  |  |  |
| 10 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 11 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 12 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 13 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `warranty_amc_status` | Warranty / AMC Status | Select |  Under Warranty Out of Warranty Under AMC Out of AMC |  |  |  |  |  |  |
| 15 | `warranty_expiry_date` | Warranty Expiry Date | Date |  |  |  |  |  |  |  |
| 16 | `amc_expiry_date` | AMC Expiry Date | Date |  |  |  |  |  |  |  |
| 17 | `resolution_section` | Resolution | Section Break | fa fa-thumbs-up |  |  |  |  |  |  |
| 18 | `resolution_date` | Resolution Date | Datetime |  |  |  |  |  |  |  |
| 19 | `resolved_by` | Resolved By | Link | User |  |  |  |  |  |  |
| 20 | `resolution_details` | Resolution Details | Text |  |  |  |  |  |  |  |
| 21 | `contact_info` | Customer Details | Section Break | fa fa-bullhorn |  |  |  |  |  |  |
| 22 | `customer_name` | Customer Name | Data |  |  |  |  |  |  |  |
| 23 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 24 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 25 | `contact_mobile` | Mobile No | Data | Phone |  |  |  |  |  |  |
| 26 | `contact_email` | Contact Email | Data | Email |  |  |  |  |  |  |
| 27 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 28 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 29 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 30 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 31 | `address_display` | Address | Text Editor |  |  |  |  |  |  |  |
| 32 | `service_address` | Service Address | Small Text |  |  |  |  |  |  | If different than customer address |
| 33 | `more_info` | More Information | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 34 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 35 | `col_break6` |  | Column Break |  |  |  |  |  |  |  |
| 36 | `complaint_raised_by` | Raised By | Data |  |  |  |  |  |  |  |
| 37 | `from_company` | From Company | Data |  |  |  |  |  |  |  |
| 38 | `amended_from` | Amended From | Link | Warranty Claim |  |  |  |  | ✓ |  |

- **Ported logic** (`services/support/controllers/warranty_claim.js`): hooks [validate]

---

## Child Tables

### Pause SLA On Status

*child table · tracked — module Support, service `support`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select |  | ✓ |  | ✓ |  |  |  |

### Service Day

*child table · tracked — module Support, service `support`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `workday` | Workday | Select | Monday Tuesday Wednesday Thursday Friday Saturday Sunday | ✓ |  | ✓ |  |  |  |
| 2 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `start_time` | Start Time | Time |  | ✓ |  | ✓ |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `end_time` | End Time | Time |  | ✓ |  | ✓ |  |  |  |

### Service Level Priority

*child table · tracked — module Support, service `support`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `priority` | Priority | Link | Issue Priority | ✓ |  | ✓ |  |  |  |
| 2 | `sb_00` |  | Section Break |  |  |  |  |  |  |  |
| 3 | `resolution_time` | Resolution Time | Duration |  |  |  |  |  |  |  |
| 4 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `cb_01` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `default_priority` | Default Priority | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `response_time` | First Response Time | Duration |  | ✓ |  | ✓ |  |  |  |

### SLA Fulfilled On Status

*child table · tracked — module Support, service `support`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `status` | Status | Select |  | ✓ |  | ✓ |  |  |  |

### Support Search Source

*child table · tracked — module Support, service `support`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `source_name` | Source Name | Data |  |  |  | ✓ |  |  |  |
| 2 | `source_type` | Source Type | Select | API Link | ✓ |  | ✓ |  |  |  |
| 3 | `api_sb` | API | Section Break |  |  |  |  |  |  |  |
| 4 | `base_url` | Base URL | Data |  |  |  |  |  |  |  |
| 5 | `query_options_sb` | Query Options | Section Break |  |  |  |  |  |  |  |
| 6 | `query_route` | Query Route String | Data |  |  |  |  |  |  |  |
| 7 | `cb_1` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `search_term_param_name` | Search Term Param Name | Data |  |  |  |  |  |  |  |
| 9 | `response_options_sb` | Response Options | Section Break |  |  |  |  |  |  |  |
| 10 | `response_result_key_path` | Response Result Key Path | Data |  |  |  |  |  |  |  |
| 11 | `post_route` | Post Route String | Data |  |  |  |  |  |  |  |
| 12 | `post_route_key_list` | Post Route Key List | Data |  |  |  |  |  |  |  |
| 13 | `response_post_cb` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `post_title_key` | Post Title Key | Data |  |  |  |  |  |  |  |
| 15 | `post_description_key` | Post Description Key | Data |  |  |  |  |  |  |  |
| 16 | `link_options_sb` | Link Options | Section Break |  |  |  |  |  |  |  |
| 17 | `source_doctype` | Source DocType | Link | DocType |  |  |  |  |  |  |
| 18 | `result_title_field` | Result Title Field | Data |  |  |  |  |  |  |  |
| 19 | `result_preview_field` | Result Preview Field | Data |  |  |  |  |  |  |  |
| 20 | `result_route_field` | Result Route Field | Data |  |  |  |  |  |  |  |
