# Module 11: CRM

**28 DocTypes** — 15 standalone, 13 child tables.

## Functional Requirements

Leads/opportunities pipeline: leads (qualification → conversion), opportunities (lost reasons, competition, quoting), prospects, campaigns + email campaigns, contracts + templates, appointments + booking settings, sales stages, market segments, competitors, opportunity types, CRM settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Appointment | doc | `format:APMT-{customer_name}-{####}` | crm | ✓ |
| Appointment Booking Settings | single | `auto` | crm | ✓ |
| Appointment Booking Slots | child | `auto` | crm | — |
| Availability Of Slots | child | `auto` | crm | — |
| Campaign | doc | `naming_series:` | crm | ✓ |
| Campaign Email Schedule | child | `auto` | crm | — |
| Competitor | doc | `field:competitor_name` | crm | ✓ |
| Competitor Detail | child | `auto` | crm | — |
| Contract | submittable | `CON-.YYYY.-.#####` | crm | ✓ |
| Contract Fulfilment Checklist | child | `auto` | crm | — |
| Contract Template | doc | `field:title` | crm | ✓ |
| Contract Template Fulfilment Terms | child | `auto` | crm | — |
| CRM Note | child | `autoincrement` | crm | — |
| CRM Settings | single | `auto` | crm | ✓ |
| Email Campaign | doc | `format:MAIL-CAMP-{YYYY}-{#####}` | crm | ✓ |
| Frappe CRM Allowed User | child | `auto` | crm | — |
| Lead | doc | `naming_series:` | crm | ✓ |
| Lost Reason Detail | child | `auto` | crm | — |
| Market Segment | doc | `field:market_segment` | crm | ✓ |
| Opportunity | doc | `naming_series:` | crm | ✓ |
| Opportunity Item | child | `auto` | crm | — |
| Opportunity Lost Reason | doc | `field:lost_reason` | crm | ✓ |
| Opportunity Lost Reason Detail | child | `auto` | crm | — |
| Opportunity Type | doc | `Prompt` | crm | ✓ |
| Prospect | doc | `field:company_name` | crm | ✓ |
| Prospect Lead | child | `auto` | crm | — |
| Prospect Opportunity | child | `autoincrement` | crm | — |
| Sales Stage | doc | `field:stage_name` | crm | ✓ |

---

### Appointment

*standalone · tracked · naming:Expression (old style) — module CRM, service `crm`*
- **Naming:** `format:APMT-{customer_name}-{####}`
- A meeting booked with a lead or customer.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_details_section` | Customer Details | Section Break |  |  |  |  |  |  |  |
| 2 | `customer_name` | Name | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `customer_phone_number` | Phone Number | Data |  |  |  |  |  |  |  |
| 4 | `customer_skype` | Skype ID | Data |  |  |  |  |  |  |  |
| 5 | `customer_details` | Details | Long Text |  |  |  |  |  |  |  |
| 6 | `scheduled_time` | Scheduled Time | Datetime |  | ✓ |  | ✓ |  |  |  |
| 7 | `status` | Status | Select | Open Unverified Closed | ✓ |  |  |  |  |  |
| 8 | `calendar_event` | Calendar Event | Link | Event |  |  |  |  |  |  |
| 9 | `col_br_2` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `customer_email` | Email | Data | Email | ✓ |  |  |  |  |  |
| 11 | `linked_docs_section` | Linked Documents | Section Break |  |  |  |  |  |  |  |
| 12 | `col_br_3` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `appointment_with` | Appointment With | Link | DocType |  |  |  |  |  |  |
| 14 | `party` | Party | Dynamic Link | appointment_with |  |  |  |  |  |  |
| 15 | `created_through_portal` | Created through Portal | Check |  |  | 0 |  |  |  |  |
| 16 | `column_break_xaox` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `email_verified` | Email Verified | Check |  |  | 0 |  |  |  |  |
| 18 | `verification_token` | Verification Token | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/crm/controllers/appointment.js`): hooks [validate]

### Appointment Booking Settings

*standalone · single · tracked — module CRM, service `crm`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `availability_of_slots` | Availability Of Slots | Table | Appointment Booking Slots |  |  |  |  |  |  |
| 2 | `number_of_agents` | Number of Concurrent Appointments | Int |  |  |  | ✓ |  |  |  |
| 3 | `holiday_list` | Holiday List | Link | Holiday List |  |  | ✓ |  |  |  |
| 4 | `appointment_duration` | Appointment Duration (In Minutes) | Int |  | ✓ | 60 |  |  |  |  |
| 5 | `email_reminders` | Notify Via Email | Check |  |  | 0 |  |  |  | Notify customer and agent via email on the day of the appointment. |
| 6 | `advance_booking_days` | Number of days appointments can be booked in advance | Int |  |  | 7 |  |  |  |  |
| 7 | `agent_list` | Agents | Table MultiSelect | Assignment Rule User |  |  |  |  |  |  |
| 8 | `enable_scheduling` | Enable Appointment Scheduling | Check |  |  | 0 |  |  |  |  |
| 9 | `agent_detail_section` | Appointment Scheduling | Section Break |  |  |  |  |  |  |  |
| 10 | `appointment_details_section` | Appointment Details | Section Break |  |  |  |  |  |  |  |
| 11 | `success_details` | Appointment Booking Portal Settings | Section Break |  |  |  |  |  |  |  |
| 12 | `success_redirect_url` | Success Redirect URL | Data |  |  |  |  |  |  | Leave blank for home. This is relative to site URL, for example "about" will redirect to "https://yoursitename.com/about" |
| 13 | `verification_link_expiry_duration` | Verification Link Expiry Duration | Int |  |  | 30 |  |  |  | In Minutes (min: 15 mins, max: 60 mins) |
| 14 | `column_break_ehiq` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `enable_appointment_portal` | Enable Appointment Booking Through Portal | Check |  |  | 0 |  |  |  |  |
| 16 | `column_break_fovk` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `action_for_expired_unverified_appointments` | Action for Expired Unverified Appointments | Select | Mark as Closed Delete Permanently |  | Mark as Closed |  |  |  |  |
| 18 | `section_break_bkln` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `column_break_alwa` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `column_break_bspp` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/crm/controllers/appointment_booking_settings.js`): hooks [validate]

### Campaign

*standalone — module CRM, service `crm`*
- **Naming:** `naming_series:`
- A marketing campaign, to see which leads and sales it brought in.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `campaign` | Campaign | Section Break |  |  |  |  |  |  |  |
| 2 | `campaign_name` | Campaign Name | Data |  | ✓ |  |  |  |  |  |
| 3 | `naming_series` | Naming Series | Select | SAL-CAM-.YYYY.- |  |  |  |  |  |  |
| 4 | `campaign_schedules_section` | Campaign Schedules | Section Break |  |  |  |  |  |  |  |
| 5 | `campaign_schedules` | Campaign Schedules | Table | Campaign Email Schedule |  |  |  |  |  |  |
| 6 | `description_section` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `description` | Description | Text |  |  |  | ✓ |  |  |  |

- **Ported logic** (`services/crm/controllers/campaign.js`): hooks [autoname]

### Competitor

*standalone · tracked · naming:By fieldname — module CRM, service `crm`*
- **Naming:** `field:competitor_name`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `competitor_name` | Competitor Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `website` | Website | Data | URL |  |  | ✓ |  |  |  |

- **Ported logic** (`services/crm/controllers/competitor.js`): hooks [autoname]

### Contract

*standalone · submittable · tracked · naming:Expression — module CRM, service `crm`*
- **Naming:** `CON-.YYYY.-.#####`
- An agreement with a customer, supplier or employee.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `party_type` | Party Type | Select | Customer Supplier Employee | ✓ | Customer |  |  |  |  |
| 2 | `is_signed` | Signed | Check |  |  | 0 |  |  |  |  |
| 3 | `cb_party` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `party_name` | Party Name | Dynamic Link | party_type | ✓ |  |  |  |  |  |
| 5 | `party_user` | Party User | Link | User |  |  |  |  |  |  |
| 6 | `status` | Status | Select | Unsigned Active Inactive Cancelled |  |  | ✓ |  | ✓ |  |
| 7 | `fulfilment_status` | Fulfilment Status | Select | N/A Unfulfilled Partially Fulfilled Fulfilled Lapsed |  |  | ✓ |  | ✓ |  |
| 8 | `sb_terms` | Contract Period | Section Break |  |  |  |  |  |  |  |
| 9 | `start_date` | Start Date | Date |  |  |  |  |  |  |  |
| 10 | `cb_date` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 12 | `sb_signee` | Signee Details | Section Break |  |  |  |  |  |  |  |
| 13 | `signee` | Signee | Data |  |  |  |  |  |  |  |
| 14 | `signed_on` | Signed On | Datetime |  |  |  | ✓ |  |  |  |
| 15 | `cb_user` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `ip_address` | IP Address | Data |  |  |  |  |  |  |  |
| 17 | `sb_contract` | Contract Details | Section Break |  |  |  |  |  |  |  |
| 18 | `contract_template` | Contract Template | Link | Contract Template |  |  |  |  |  |  |
| 19 | `contract_terms` | Contract Terms | Text Editor |  | ✓ |  | ✓ |  |  |  |
| 20 | `sb_fulfilment` | Fulfilment Details | Section Break |  |  |  |  |  |  |  |
| 21 | `requires_fulfilment` | Requires Fulfilment | Check |  |  | 0 |  |  |  |  |
| 22 | `fulfilment_deadline` | Fulfilment Deadline | Date |  |  |  |  |  |  |  |
| 23 | `fulfilment_terms` | Fulfilment Terms | Table | Contract Fulfilment Checklist |  |  |  |  |  |  |
| 24 | `sb_references` | References | Section Break |  |  |  |  |  |  |  |
| 25 | `document_type` | Document Type | Select |  Quotation Project Sales Order Purchase Order Sales Invoice Purchase Invoice |  |  |  |  |  |  |
| 26 | `cb_links` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `document_name` | Document Name | Dynamic Link | document_type |  |  | ✓ |  |  |  |
| 28 | `amended_from` | Amended From | Link | Contract |  |  |  |  |  |  |
| 29 | `signee_company` | Signee (Company) | Signature |  |  |  |  |  |  |  |
| 30 | `signed_by_company` | Signed By (Company) | Link | User |  |  |  |  |  |  |
| 31 | `authorised_by_section` | Authorised By | Section Break |  |  |  |  |  |  |  |
| 32 | `party_full_name` | Party Full Name | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/crm/controllers/contract.js`): hooks [validate, onSubmit]

### Contract Template

*standalone · tracked — module CRM, service `crm`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Purchase Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  | ✓ |  |  |
| 2 | `contract_terms` | Contract Terms and Conditions | Text Editor |  |  |  |  |  |  |  |
| 3 | `sb_fulfilment` |  | Section Break |  |  |  |  |  |  |  |
| 4 | `requires_fulfilment` | Requires Fulfilment | Check |  |  | 0 |  |  |  |  |
| 5 | `fulfilment_terms` | Fulfilment Terms and Conditions | Table | Contract Template Fulfilment Terms |  |  |  |  |  |  |
| 6 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 7 | `contract_template_help` | Contract Template Help | HTML | <h4>Contract Template Example</h4>  <pre>Contract for Customer {{ party_name }}  -Valid From : {{ start_date }}  -Valid To : {{ end_date }} </pre>  <h4>How to get fieldnames</h4>  <p>The field names you can use in your Contract Template are the fields in the Contract for which you are creating the template. You can find out the fields of any documents via Setup &gt; Customize Form View and selecting the document type (e.g. Contract)</p>  <h4>Templating</h4>  <p>Templates are compiled using the Jinja Templating Language. To learn more about Jinja, <a class="strong" href="http://jinja.pocoo.org/docs/dev/templates/">read this documentation.</a></p> |  |  |  |  |  |  |

- **Ported logic** (`services/crm/controllers/contract_template.js`): hooks [validate]

### CRM Settings

*standalone · single · tracked — module CRM, service `crm`*
- How leads, opportunities and appointments work.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `campaign_naming_by` | Campaign Naming By | Select | Campaign Name Naming Series |  |  | ✓ |  |  |  |
| 2 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `default_valid_till` | Default Quotation Validity Days | Data |  |  |  |  |  |  |  |
| 4 | `section_break_5` | Lead | Section Break |  |  |  |  |  |  |  |
| 5 | `allow_lead_duplication_based_on_emails` | Allow Lead Duplication based on Emails | Check |  |  | 0 |  |  |  |  |
| 6 | `auto_creation_of_contact` | Auto Creation of Contact | Check |  |  | 1 |  |  |  |  |
| 7 | `opportunity_section` | Opportunity | Section Break |  |  |  |  |  |  |  |
| 8 | `close_opportunity_after_days` | Close Replied Opportunity After Days | Int |  |  | 15 |  |  |  | Auto close Opportunity Replied after the no. of days mentioned above |
| 9 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `quotation_section` | Quotation | Section Break |  |  |  |  |  |  |  |
| 11 | `section_break_13` | Activity | Section Break |  |  |  |  |  |  |  |
| 12 | `carry_forward_communication_and_comments` | Carry Forward Communication and Comments | Check |  |  | 0 |  |  |  | All the Comments and Emails will be copied from one document to another newly created document(Lead -> Opportunity -> Quotation) throughout the CRM documents. |
| 13 | `column_break_junk` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `update_timestamp_on_new_communication` | Update timestamp on new communication | Check |  |  | 0 |  |  |  | Update the modified timestamp on new communications received in Lead & Opportunity. |
| 15 | `enable_opportunity_creation_from_contact_us` | Enable Opportunity Creation from Contact Us | Check |  |  | 0 |  |  |  |  |
| 16 | `frappe_crm_section` | Frappe CRM | Section Break |  |  |  |  |  |  |  |
| 17 | `column_break_jbzj` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `allowed_users` | Allowed Users | Table MultiSelect | Frappe CRM Allowed User |  |  |  |  | ✓ |  |
| 19 | `enable_frappe_crm_data_synchronization` | Enable Frappe CRM Data Synchronization | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/crm/controllers/crm_settings.js`): hooks [validate]

### Email Campaign

*standalone · tracked — module CRM, service `crm`*
- **Naming:** `format:MAIL-CAMP-{YYYY}-{#####}`
- A series of emails sent to leads or contacts on a schedule.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `campaign_name` | Campaign | Link | Campaign | ✓ |  | ✓ |  |  |  |
| 2 | `status` | Status | Select |  Scheduled In Progress Completed Unsubscribed |  |  |  |  |  |  |
| 3 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `start_date` | Start Date | Date |  | ✓ |  |  |  |  |  |
| 5 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 6 | `email_campaign_for` | Email Campaign For  | Select |  Lead Contact Email Group | ✓ | Lead | ✓ |  |  |  |
| 7 | `recipient` | Recipient | Dynamic Link | email_campaign_for | ✓ |  |  |  |  |  |
| 8 | `sender` | Sender | Link | User |  | __user |  |  |  |  |

- **Ported logic** (`services/crm/controllers/email_campaign.js`): hooks [validate]

### Lead

*standalone · naming:By "Naming Series" field — module CRM, service `crm`*
- **Naming:** `naming_series:`
- Someone who might buy from you.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Desk User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Support Team | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | CRM-LEAD-.YYYY.- |  |  |  |  |  |  |
| 2 | `lead_name` | Full Name | Data |  |  |  |  |  |  |  |
| 3 | `company_name` | Organization Name | Data |  |  |  | ✓ |  |  |  |
| 4 | `email_id` | Email | Data | Email |  |  |  |  |  |  |
| 5 | `col_break123` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `lead_owner` | Lead Owner | Link | User |  | __user |  |  |  |  |
| 7 | `status` | Status | Select | Lead Open Replied Opportunity Quotation Lost Quotation Interested Converted Do Not Contact | ✓ | Lead | ✓ |  |  |  |
| 8 | `salutation` | Salutation | Link | Salutation |  |  |  |  |  |  |
| 9 | `gender` | Gender | Link | Gender |  |  |  |  |  |  |
| 10 | `customer` | From Customer | Link | Customer |  |  |  |  |  |  |
| 11 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 12 | `contact_info_tab` | Contact Info | Section Break |  |  |  |  |  |  |  |
| 13 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 14 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 16 | `phone` | Phone | Data | Phone |  |  |  |  |  |  |
| 17 | `mobile_no` | Mobile No | Data | Phone |  |  |  |  |  |  |
| 18 | `fax` | Fax | Data |  |  |  |  |  |  |  |
| 19 | `type` | Lead Type | Select |  Client Channel Partner Consultant |  |  |  |  |  |  |
| 20 | `market_segment` | Market Segment | Link | Market Segment |  |  |  |  |  |  |
| 21 | `industry` | Industry | Link | Industry Type |  |  |  |  |  |  |
| 22 | `request_type` | Request Type | Select |  Product Enquiry Request for Information Suggestions Other |  |  |  |  |  |  |
| 23 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 24 | `website` | Website | Data |  |  |  |  |  |  |  |
| 25 | `territory` | Territory | Link | Territory |  |  | ✓ |  |  |  |
| 26 | `unsubscribed` | Unsubscribed | Check |  |  | 0 |  |  |  |  |
| 27 | `blog_subscriber` | Blog Subscriber | Check |  |  | 0 |  |  |  |  |
| 28 | `title` | Title | Data |  |  |  |  |  | ✓ |  |
| 29 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 30 | `first_name` | First Name | Data |  |  |  |  |  |  |  |
| 31 | `middle_name` | Middle Name | Data |  |  |  |  |  |  |  |
| 32 | `last_name` | Last Name | Data |  |  |  |  |  |  |  |
| 33 | `no_of_employees` | No of Employees | Select | 1-10 11-50 51-200 201-500 501-1000 1000+ |  |  |  |  |  |  |
| 34 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `whatsapp_no` | WhatsApp | Data | Phone |  |  |  |  |  |  |
| 36 | `column_break_50` |  | Column Break |  |  |  |  |  |  |  |
| 37 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `phone_ext` | Phone Ext. | Data |  |  |  |  |  |  |  |
| 39 | `qualification_tab` | Qualification | Section Break |  |  |  |  |  |  |  |
| 40 | `notes_tab` | Notes | Tab Break |  |  |  |  |  |  |  |
| 41 | `other_info_tab` | Additional Information | Section Break |  |  |  |  |  |  |  |
| 42 | `column_break_1` |  | Column Break |  |  |  |  |  |  |  |
| 43 | `qualified_by` | Qualified By | Link | User |  |  |  |  |  |  |
| 44 | `qualified_on` | Qualified on | Date |  |  |  |  |  |  |  |
| 45 | `qualification_status` | Qualification Status | Select | Unqualified In Process Qualified |  |  |  |  |  |  |
| 46 | `address_section` | Address & Contacts | Section Break |  |  |  |  |  |  |  |
| 47 | `column_break_64` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 49 | `job_title` | Job Title | Data |  |  |  | ✓ |  |  |  |
| 50 | `annual_revenue` | Annual Revenue | Currency |  |  |  |  |  |  |  |
| 51 | `activities_tab` | Activities | Tab Break |  |  |  |  |  |  |  |
| 52 | `organization_section` | Organization | Section Break |  |  |  |  |  |  |  |
| 53 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `column_break_31` |  | Column Break |  |  |  |  |  |  |  |
| 55 | `notes_html` | Notes HTML | HTML |  |  |  |  |  |  |  |
| 56 | `open_activities_html` | Open Activities HTML | HTML |  |  |  |  |  |  |  |
| 57 | `all_activities_section` | All Activities | Section Break |  |  |  |  |  |  |  |
| 58 | `all_activities_html` | All Activities HTML | HTML |  |  |  |  |  |  |  |
| 59 | `notes` | Notes | Table | CRM Note |  |  |  |  | ✓ |  |
| 60 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 61 | `column_break_38` |  | Column Break |  |  |  |  |  |  |  |
| 62 | `city` | City | Data |  |  |  |  |  |  |  |
| 63 | `state` | State/Province | Data |  |  |  |  |  |  |  |
| 64 | `country` | Country | Link | Country |  |  |  |  |  |  |
| 65 | `dashboard_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 66 | `column_break_gkxo` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `utm_content` | Content | Data |  |  |  |  |  |  |  |
| 68 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 69 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 70 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 71 | `utm_analytics_section` | Analytics | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/crm/controllers/lead.js`): hooks [validate]

### Market Segment

*standalone · tracked · naming:By fieldname — module CRM, service `crm`*
- **Naming:** `field:market_segment`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `market_segment` | Market Segment | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/crm/controllers/market_segment.js`): hooks [autoname]

### Opportunity

*standalone · naming:By "Naming Series" field — module CRM, service `crm`*
- **Naming:** `naming_series:`
- A potential sale to a lead or customer.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | CRM-OPP-.YYYY.- | ✓ |  | ✓ |  |  |  |
| 2 | `opportunity_from` | Opportunity From | Link | DocType | ✓ |  | ✓ |  |  |  |
| 3 | `party_name` | Party | Dynamic Link | opportunity_from | ✓ |  |  |  |  |  |
| 4 | `customer_name` | Customer Name | Data |  |  |  |  |  | ✓ |  |
| 5 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `title` | Title | Data |  |  |  |  |  | ✓ |  |
| 7 | `opportunity_type` | Opportunity Type | Link | Opportunity Type |  |  | ✓ |  |  |  |
| 8 | `status` | Status | Select | Open Quotation Converted Lost Replied Closed | ✓ | Open | ✓ |  |  |  |
| 9 | `order_lost_reason` | Detailed Reason | Small Text |  |  |  |  |  |  |  |
| 10 | `lost_on` | Lost On | Date |  |  |  |  |  | ✓ |  |
| 11 | `expected_closing` | Expected Closing Date | Date |  |  |  |  |  |  |  |
| 12 | `section_break_14` | Opportunity Value | Section Break |  |  |  |  |  |  |  |
| 13 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 14 | `opportunity_amount` | Opportunity Amount | Currency | currency |  |  |  |  |  |  |
| 15 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `sales_stage` | Sales Stage | Link | Sales Stage |  | Prospecting |  |  |  |  |
| 17 | `probability` | Probability (%) | Percent |  |  | 100 |  |  |  |  |
| 18 | `items_section` | Items | Tab Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 19 | `items` | Items | Table | Opportunity Item |  |  |  |  |  |  |
| 20 | `contact_info` | Contacts | Tab Break | fa fa-bullhorn |  |  |  |  |  |  |
| 21 | `customer_address` | Customer / Lead Address | Link | Address |  |  |  |  | ✓ |  |
| 22 | `address_display` | Address | Text Editor |  |  |  |  |  | ✓ |  |
| 23 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 24 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 25 | `column_break3` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 27 | `contact_display` | Contact | Small Text |  |  |  |  |  |  |  |
| 28 | `contact_email` | Contact Email | Data | Email |  |  |  |  |  |  |
| 29 | `contact_mobile` | Contact Mobile | Data | Phone |  |  |  |  |  |  |
| 30 | `more_info` | More Information | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 31 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 32 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 33 | `transaction_date` | Opportunity Date | Date |  | ✓ | Today |  |  |  |  |
| 34 | `amended_from` | Amended From | Link | Opportunity |  |  |  |  |  |  |
| 35 | `lost_reasons` | Lost Reasons | Table MultiSelect | Opportunity Lost Reason Detail |  |  |  |  |  |  |
| 36 | `first_response_time` | First Response Time | Duration |  |  |  |  |  |  |  |
| 37 | `language` | Print Language | Link | Language |  |  |  |  |  |  |
| 38 | `base_opportunity_amount` | Opportunity Amount (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 39 | `section_break_32` |  | Section Break |  |  |  |  |  |  |  |
| 40 | `base_total` | Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 41 | `total` | Total | Currency | currency |  |  |  |  |  |  |
| 42 | `conversion_rate` | Exchange Rate | Float |  |  |  |  |  |  |  |
| 43 | `column_break_33` |  | Column Break |  |  |  |  |  |  |  |
| 44 | `lost_detail_section` | Lost Reasons | Section Break |  |  |  |  |  |  |  |
| 45 | `column_break_56` |  | Column Break |  |  |  |  |  |  |  |
| 46 | `competitors` | Competitors | Table MultiSelect | Competitor Detail |  |  |  |  |  |  |
| 47 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 48 | `organization_details_section` | Organization | Section Break |  |  |  |  |  |  |  |
| 49 | `no_of_employees` | No of Employees | Select | 1-10 11-50 51-200 201-500 501-1000 1000+ |  |  |  |  |  |  |
| 50 | `annual_revenue` | Annual Revenue | Currency |  |  |  |  |  |  |  |
| 51 | `industry` | Industry | Link | Industry Type |  |  |  |  |  |  |
| 52 | `market_segment` | Market Segment | Link | Market Segment |  |  |  |  |  |  |
| 53 | `column_break_23` |  | Column Break |  |  |  |  |  |  |  |
| 54 | `address_contact_section` | Address & Contact | Section Break |  |  |  |  |  |  |  |
| 55 | `column_break_36` |  | Column Break |  |  |  |  |  |  |  |
| 56 | `opportunity_owner` | Opportunity Owner | Link | User |  |  |  |  |  |  |
| 57 | `website` | Website | Data |  |  |  |  |  |  |  |
| 58 | `column_break_22` |  | Column Break |  |  |  |  |  |  |  |
| 59 | `whatsapp` | WhatsApp | Data | Phone |  |  |  |  |  |  |
| 60 | `phone` | Phone | Data | Phone |  |  |  |  |  |  |
| 61 | `phone_ext` | Phone Ext. | Data |  |  |  |  |  |  |  |
| 62 | `column_break_31` |  | Column Break |  |  |  |  |  |  |  |
| 63 | `primary_contact_section` | Primary Contact | Section Break |  |  |  |  |  |  |  |
| 64 | `column_break_54` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `dashboard_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 66 | `notes_tab` | Comments | Tab Break |  |  |  |  |  |  |  |
| 67 | `notes_html` | Notes HTML | HTML |  |  |  |  |  |  |  |
| 68 | `activities_tab` | Activities | Tab Break |  |  |  |  |  |  |  |
| 69 | `job_title` | Job Title | Data |  |  |  |  |  |  |  |
| 70 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 71 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 72 | `open_activities_html` | Open Activities HTML | HTML |  |  |  |  |  |  |  |
| 73 | `all_activities_section` | All Activities | Section Break |  |  |  |  |  |  |  |
| 74 | `all_activities_html` | All Activities HTML | HTML |  |  |  |  |  |  |  |
| 75 | `notes` | Notes | Table | CRM Note |  |  |  |  | ✓ |  |
| 76 | `city` | City | Data |  |  |  |  |  |  |  |
| 77 | `state` | State/Province | Data |  |  |  |  |  |  |  |
| 78 | `country` | Country | Link | Country |  |  |  |  |  |  |
| 79 | `column_break_emai` |  | Column Break |  |  |  |  |  |  |  |
| 80 | `utm_source` | Source | Link | UTM Source |  |  |  |  |  |  |
| 81 | `utm_campaign` | Campaign | Link | UTM Campaign |  |  |  |  |  |  |
| 82 | `utm_medium` | Medium | Link | UTM Medium |  |  |  |  |  |  |
| 83 | `utm_content` | Content | Data |  |  |  |  |  |  |  |
| 84 | `utm_analytics_section` | Analytics | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/crm/controllers/opportunity.js`): hooks [validate]

### Opportunity Lost Reason

*standalone — module CRM, service `crm`*
- **Naming:** `field:lost_reason`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `lost_reason` | Lost Reason | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/crm/controllers/opportunity_lost_reason.js`): hooks [autoname]

### Opportunity Type

*standalone · tracked · naming:Set by user — module CRM, service `crm`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |

- **Ported logic** (`services/crm/controllers/opportunity_type.js`): hooks [autoname]

### Prospect

*standalone · tracked · naming:By fieldname — module CRM, service `crm`*
- **Naming:** `field:company_name`
- A company you are trying to win as a customer, with its leads.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company_name` | Company Name | Data |  |  |  |  | ✓ |  |  |
| 2 | `industry` | Industry | Link | Industry Type |  |  | ✓ |  |  |  |
| 3 | `market_segment` | Market Segment | Link | Market Segment |  |  |  |  |  |  |
| 4 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 5 | `territory` | Territory | Link | Territory |  |  | ✓ |  |  |  |
| 6 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `no_of_employees` | No. of Employees | Select | 1-10 11-50 51-200 201-500 501-1000 1000+ |  |  |  |  |  |  |
| 8 | `annual_revenue` | Annual Revenue | Currency | currency |  |  | ✓ |  |  |  |
| 9 | `fax` | Fax | Data | Phone |  |  |  |  |  |  |
| 10 | `website` | Website | Data |  |  |  |  |  |  |  |
| 11 | `prospect_owner` | Prospect Owner | Link | User |  |  |  |  |  |  |
| 12 | `leads_section` | Leads | Tab Break |  |  |  |  |  |  |  |
| 13 | `address_html` | Address HTML | HTML |  |  |  |  |  |  |  |
| 14 | `contact_html` | Contact HTML | HTML |  |  |  |  |  |  |  |
| 15 | `notes_section` | Comments | Tab Break |  |  |  |  |  |  |  |
| 16 | `address_and_contact_section` | Address | Section Break |  |  |  |  |  |  |  |
| 17 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 18 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `opportunities_tab` | Opportunities | Tab Break |  |  |  |  |  |  |  |
| 20 | `activities_tab` | Activities | Tab Break |  |  |  |  |  |  |  |
| 21 | `notes_html` | Notes HTML | HTML |  |  |  |  |  |  |  |
| 22 | `opportunities` | Opportunities | Table | Prospect Opportunity |  |  |  |  |  |  |
| 23 | `contacts_tab` | Address & Contact | Tab Break |  |  |  |  |  |  |  |
| 24 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `leads` |  | Table | Prospect Lead |  |  |  |  |  |  |
| 26 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `overview_tab` | Overview | Tab Break |  |  |  |  |  |  |  |
| 28 | `open_activities_html` | Open Activities HTML | HTML |  |  |  |  |  |  |  |
| 29 | `all_activities_section` | All Activities | Section Break |  |  |  |  |  |  |  |
| 30 | `all_activities_html` | All Activities HTML | HTML |  |  |  |  |  |  |  |
| 31 | `notes` | Notes | Table | CRM Note |  |  |  |  | ✓ |  |

- **Ported logic** (`services/crm/controllers/prospect.js`): hooks [validate]

### Sales Stage

*standalone · tracked · naming:By fieldname — module CRM, service `crm`*
- **Naming:** `field:stage_name`
- A step in your sales process, like qualification or negotiation.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `stage_name` | Stage Name | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/crm/controllers/sales_stage.js`): hooks [autoname]

---

## Child Tables

### Appointment Booking Slots

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `day_of_week` | Day Of Week | Select | Sunday Monday Tuesday Wednesday Thursday Friday Saturday | ✓ |  | ✓ |  |  |  |
| 2 | `from_time` | From Time  | Time |  | ✓ |  | ✓ |  |  |  |
| 3 | `to_time` | To Time | Time |  | ✓ |  | ✓ |  |  |  |

### Availability Of Slots

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `day_of_week` | Day Of Week | Select | Sunday Monday Tuesday Wednesday Thursday Friday Saturday | ✓ |  | ✓ |  |  |  |
| 2 | `from_time` | From Time | Time |  | ✓ |  | ✓ |  |  |  |
| 3 | `to_time` | To Time | Time |  | ✓ |  | ✓ |  |  |  |

### Campaign Email Schedule

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `send_after_days` | Send After (days) | Int |  | ✓ |  | ✓ |  |  |  |
| 2 | `email_template` | Email Template | Link | Email Template | ✓ |  | ✓ |  |  |  |

### Competitor Detail

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `competitor` | Competitor | Link | Competitor | ✓ |  | ✓ |  |  |  |

### Contract Fulfilment Checklist

*child table · submittable · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fulfilled` | Fulfilled | Check |  |  | 0 | ✓ |  |  |  |
| 2 | `cb_notes` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `requirement` | Requirement | Data |  |  |  | ✓ |  |  |  |
| 4 | `sb_notes` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `notes` | Notes | Text |  |  |  | ✓ |  |  |  |
| 6 | `amended_from` | Amended From | Link | Contract Fulfilment Checklist |  |  |  |  |  |  |

### Contract Template Fulfilment Terms

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `requirement` | Requirement | Data |  |  |  | ✓ |  |  |  |

### CRM Note

*child table · naming:Autoincrement — module CRM, service `crm`*
- **Naming:** `autoincrement`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `note` | Note | Text Editor |  |  |  | ✓ |  |  |  |
| 2 | `added_by` | Added By | Link | User |  |  | ✓ |  |  |  |
| 3 | `added_on` | Added On | Datetime |  |  |  | ✓ |  |  |  |

### Frappe CRM Allowed User

*child table — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |

### Lost Reason Detail

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `lost_reason` | Opportunity Lost Reason | Link | Opportunity Lost Reason |  |  | ✓ |  |  |  |

### Opportunity Item

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `col_break1` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `qty` | Qty | Float |  |  | 1 | ✓ |  |  |  |
| 4 | `item_group` | Item Group | Link | Item Group |  |  |  |  | ✓ |  |
| 5 | `brand` | Brand | Link | Brand |  |  |  |  | ✓ |  |
| 6 | `section_break_6` | Description | Section Break |  |  |  |  |  |  |  |
| 7 | `uom` | UOM | Link | UOM |  |  |  |  |  |  |
| 8 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 9 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 10 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `image` | Image | Attach |  |  |  |  |  | ✓ |  |
| 12 | `image_view` | Image View | Image | image |  |  |  |  |  |  |
| 13 | `rate` | Rate | Currency | currency | ✓ |  | ✓ |  |  |  |
| 14 | `quantity_and_rate_section` | Quantity and Rate | Section Break |  |  |  |  |  |  |  |
| 15 | `base_amount` | Amount (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |
| 16 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 18 | `base_rate` | Rate (Company Currency) | Currency | Company:company:default_currency | ✓ |  |  |  |  |  |

### Opportunity Lost Reason Detail

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `lost_reason` | Opportunity Lost Reason | Link | Opportunity Lost Reason |  |  | ✓ |  |  |  |

### Prospect Lead

*child table · tracked — module CRM, service `crm`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `lead` | Lead | Link | Lead | ✓ |  | ✓ |  |  |  |
| 2 | `lead_name` | Lead Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `status` | Status | Data |  |  |  | ✓ |  |  |  |
| 4 | `email` | Email | Data | Email |  |  | ✓ |  |  |  |
| 5 | `mobile_no` | Mobile No | Data | Phone |  |  | ✓ |  |  |  |
| 6 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `lead_owner` | Lead Owner | Data |  |  |  | ✓ |  |  |  |

### Prospect Opportunity

*child table · naming:Autoincrement — module CRM, service `crm`*
- **Naming:** `autoincrement`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `opportunity` | Opportunity | Link | Opportunity |  |  | ✓ |  |  |  |
| 2 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 3 | `stage` | Stage | Data |  |  |  | ✓ |  |  |  |
| 4 | `probability` | Probability | Percent |  |  |  | ✓ |  |  |  |
| 5 | `expected_closing` | Closing | Date |  |  |  | ✓ |  |  |  |
| 6 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 7 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `deal_owner` | Deal Owner | Data |  |  |  | ✓ |  |  |  |
| 9 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
