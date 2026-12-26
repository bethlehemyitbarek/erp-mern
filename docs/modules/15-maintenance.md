# Module 15: Maintenance

**5 DocTypes** — 2 standalone, 3 child tables.

## Functional Requirements

After-sales maintenance: maintenance schedules (periodic per item) and visits (work done, completion status).

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Maintenance Schedule | submittable | `naming_series:` | maintenance | ✓ |
| Maintenance Schedule Detail | child | `hash` | maintenance | — |
| Maintenance Schedule Item | child | `hash` | maintenance | — |
| Maintenance Visit | submittable | `naming_series:` | maintenance | ✓ |
| Maintenance Visit Purpose | child | `hash` | maintenance | — |

---

### Maintenance Schedule

*standalone · submittable · naming:By "Naming Series" field — module Maintenance, service `maintenance`*
- **Naming:** `naming_series:`
- Planned visits to service what a customer bought.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Maintenance Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_details` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `naming_series` | Series | Select | MAT-MSH-.YYYY.- | ✓ |  |  |  |  |  |
| 3 | `customer` | Customer | Link | Customer |  |  |  |  |  |  |
| 4 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `status` | Status | Select |  Draft Submitted Cancelled | ✓ | Draft |  |  |  |  |
| 6 | `transaction_date` | Transaction Date | Date |  | ✓ |  |  |  |  |  |
| 7 | `items_section` |  | Section Break | fa fa-shopping-cart |  |  |  |  |  |  |
| 8 | `items` | Items | Table | Maintenance Schedule Item | ✓ |  |  |  |  |  |
| 9 | `schedule` | Schedule | Section Break | fa fa-time |  |  |  |  |  |  |
| 10 | `generate_schedule` | Generate Schedule | Button |  |  |  |  |  |  |  |
| 11 | `schedules` | Schedules | Table | Maintenance Schedule Detail |  |  |  |  |  |  |
| 12 | `contact_info` | Contact Info | Section Break |  |  |  |  |  |  |  |
| 13 | `customer_name` | Customer Name | Data |  |  |  | ✓ |  |  |  |
| 14 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 15 | `contact_mobile` | Mobile No | Data | Phone |  |  |  |  | ✓ |  |
| 16 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 17 | `contact_display` | Contact | Small Text |  |  |  |  |  | ✓ |  |
| 18 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 20 | `address_display` | Address | Text Editor |  |  |  |  |  | ✓ |  |
| 21 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 22 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 23 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 24 | `amended_from` | Amended From | Link | Maintenance Schedule |  |  |  |  |  |  |

- **Ported logic** (`services/maintenance/controllers/maintenance_schedule.js`): hooks [validate, onSubmit, onCancel]

### Maintenance Visit

*standalone · submittable · naming:By "Naming Series" field — module Maintenance, service `maintenance`*
- **Naming:** `naming_series:`
- A visit to service or repair what a customer bought.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance Manager | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `customer_details` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `naming_series` | Series | Select | MAT-MVS-.YYYY.- | ✓ |  |  |  |  |  |
| 4 | `customer` | Customer | Link | Customer | ✓ |  |  |  |  |  |
| 5 | `customer_name` | Customer Name | Data |  |  |  |  |  | ✓ |  |
| 6 | `address_display` | Address | Text Editor |  |  |  |  |  | ✓ |  |
| 7 | `contact_display` | Contact | Small Text |  |  |  |  |  | ✓ |  |
| 8 | `contact_mobile` | Mobile No | Data | Phone |  |  |  |  | ✓ |  |
| 9 | `contact_email` | Contact Email | Data | Email |  |  |  |  | ✓ |  |
| 10 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `mntc_date` | Maintenance Date | Date |  | ✓ | Today |  |  |  |  |
| 12 | `mntc_time` | Maintenance Time | Time |  |  |  |  |  |  |  |
| 13 | `maintenance_details` |  | Section Break | fa fa-wrench |  |  |  |  |  |  |
| 14 | `completion_status` | Completion Status | Select |  Partially Completed Fully Completed | ✓ |  | ✓ |  |  |  |
| 15 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `maintenance_type` | Maintenance Type | Select |  Scheduled Unscheduled Breakdown | ✓ | Unscheduled | ✓ |  |  |  |
| 17 | `section_break0` |  | Section Break | fa fa-wrench |  |  |  |  |  |  |
| 18 | `purposes` | Purposes | Table | Maintenance Visit Purpose |  |  |  |  |  |  |
| 19 | `more_info` | More Information | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 20 | `customer_feedback` | Customer Feedback | Small Text |  |  |  |  |  |  |  |
| 21 | `col_break3` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `status` | Status | Select |  Draft Cancelled Submitted | ✓ | Draft |  |  |  |  |
| 23 | `amended_from` | Amended From | Link | Maintenance Visit |  |  |  |  |  |  |
| 24 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 25 | `contact_info_section` | Contact Info | Section Break | fa fa-bullhorn |  |  |  |  |  |  |
| 26 | `customer_address` | Customer Address | Link | Address |  |  |  |  |  |  |
| 27 | `contact_person` | Contact Person | Link | Contact |  |  |  |  |  |  |
| 28 | `col_break4` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `territory` | Territory | Link | Territory |  |  |  |  |  |  |
| 30 | `customer_group` | Customer Group | Link | Customer Group |  |  |  |  |  |  |
| 31 | `maintenance_schedule` | Maintenance Schedule | Link | Maintenance Schedule |  |  |  |  |  |  |
| 32 | `maintenance_schedule_detail` | Maintenance Schedule Detail | Link | Maintenance Schedule Detail |  |  |  |  | ✓ |  |

- **Ported logic** (`services/maintenance/controllers/maintenance_visit.js`): hooks [validate, onSubmit, onCancel]

---

## Child Tables

### Maintenance Schedule Detail

*child table · tracked · naming:Random — module Maintenance, service `maintenance`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  |  |  |  |  |
| 3 | `scheduled_date` | Scheduled Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `actual_date` | Actual Date | Date |  |  |  | ✓ |  |  |  |
| 5 | `sales_person` | Sales Person | Link | Sales Person |  |  | ✓ |  |  |  |
| 6 | `serial_no` | Serial No | Small Text |  |  |  | ✓ |  |  |  |
| 7 | `completion_status` | Completion Status | Select | Pending Partially Completed Fully Completed |  | Pending | ✓ |  |  |  |
| 8 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `item_reference` | Item Reference | Link | Maintenance Schedule Item |  |  |  |  | ✓ |  |

### Maintenance Schedule Item

*child table · naming:Random — module Maintenance, service `maintenance`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item | ✓ |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `description` | Description | Text Editor |  |  |  |  |  |  |  |
| 4 | `schedule_details` |  | Section Break |  |  |  |  |  |  |  |
| 5 | `start_date` | Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 6 | `end_date` | End Date | Date |  | ✓ |  |  |  |  |  |
| 7 | `periodicity` | Periodicity | Select |  Weekly Monthly Quarterly Half Yearly Yearly Random |  |  | ✓ |  |  |  |
| 8 | `no_of_visits` | No of Visits | Int |  | ✓ |  | ✓ |  |  |  |
| 9 | `sales_person` | Sales Person | Link | Sales Person |  |  |  |  |  |  |
| 10 | `reference` | Reference | Section Break |  |  |  |  |  |  |  |
| 11 | `serial_no` | Serial No | Small Text |  |  |  |  |  |  |  |
| 12 | `sales_order` | Sales Order | Link | Sales Order |  |  |  |  |  |  |
| 13 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 14 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `column_break_ugqr` |  | Column Break |  |  |  |  |  |  |  |
| 16 | `serial_and_batch_bundle` | Serial and Batch Bundle | Link | Serial and Batch Bundle |  |  |  |  |  |  |

### Maintenance Visit Purpose

*child table · tracked · naming:Random — module Maintenance, service `maintenance`*
- **Naming:** `hash`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `item_code` | Item Code | Link | Item |  |  | ✓ |  |  |  |
| 2 | `item_name` | Item Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `serial_no` | Serial No | Link | Serial No |  |  |  |  |  |  |
| 4 | `description` | Description | Text Editor |  |  |  | ✓ |  |  |  |
| 5 | `work_details` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `service_person` | Sales Person | Link | Sales Person | ✓ |  | ✓ |  |  |  |
| 7 | `work_done` | Work Done | Small Text |  | ✓ |  | ✓ |  |  |  |
| 8 | `prevdoc_doctype` | Document Type | Link | DocType |  |  |  |  | ✓ |  |
| 9 | `prevdoc_docname` | Against Document No | Dynamic Link | prevdoc_doctype |  |  |  |  | ✓ |  |
| 10 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 11 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 12 | `maintenance_schedule_detail` | Maintenance Schedule Detail | Data | Maintenance Schedule Detail |  |  |  |  | ✓ |  |
