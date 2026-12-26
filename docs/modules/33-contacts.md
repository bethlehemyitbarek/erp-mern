# Module 33: Contacts

**7 DocTypes** — 5 standalone, 2 child tables.

## Functional Requirements

Party links: Addresses (+templates), Contacts (emails/phones/links).

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Address | doc | `auto` | core | ✓ |
| Address Template | doc | `field:country` | core | ✓ |
| Contact | doc | `auto` | core | ✓ |
| Contact Email | child | `auto` | core | — |
| Contact Phone | child | `auto` | core | — |
| Gender | doc | `field:gender` | core | ✓ |
| Salutation | doc | `field:salutation` | core | ✓ |

---

### Address

*standalone — module Contacts, service `core`*
- A postal address of a customer, supplier, company or contact.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| All | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `address_details` |  | Section Break | fa fa-map-marker |  |  |  |  |  |  |
| 2 | `address_title` | Address Title | Data |  |  |  |  |  |  |  |
| 3 | `address_type` | Address Type | Select | Billing Shipping Office Personal Plant Postal Shop Subsidiary Warehouse Current Permanent Other | ✓ |  | ✓ |  |  |  |
| 4 | `address_line1` | Address Line 1 | Data |  | ✓ |  |  |  |  |  |
| 5 | `address_line2` | Address Line 2 | Data |  |  |  |  |  |  |  |
| 6 | `city` | City/Town | Data |  | ✓ |  | ✓ |  |  |  |
| 7 | `county` | County | Data |  |  |  |  |  |  |  |
| 8 | `state` | State/Province | Data |  |  |  |  |  |  |  |
| 9 | `country` | Country | Link | Country | ✓ |  |  |  |  |  |
| 10 | `pincode` | Postal Code | Data |  |  |  |  |  |  |  |
| 11 | `column_break0` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `email_id` | Email Address | Data | Email |  |  |  |  |  |  |
| 13 | `phone` | Phone | Data | Phone |  |  |  |  |  |  |
| 14 | `fax` | Fax | Data |  |  |  |  |  |  |  |
| 15 | `is_primary_address` | Preferred Billing Address | Check |  |  | 0 |  |  |  |  |
| 16 | `is_shipping_address` | Preferred Shipping Address | Check |  |  | 0 |  |  |  |  |
| 17 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 18 | `linked_with` | Reference | Section Break | fa fa-pushpin |  |  |  |  |  |  |
| 19 | `links` | Links | Table | Dynamic Link |  |  |  |  |  |  |

- **Ported logic** (`services/core/controllers/address.js`): hooks [autoname, validate]

### Address Template

*standalone — module Contacts, service `core`*
- **Naming:** `field:country`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `country` | Country | Link | Country | ✓ |  | ✓ | ✓ |  |  |
| 2 | `is_default` | Is Default | Check |  |  | 0 | ✓ |  |  | This format is used if country specific format is not found |
| 3 | `template` | Template | Code |  |  |  |  |  |  | <h4>Default Template</h4> <p>Uses <a href="http://jinja.pocoo.org/docs/templates/">Jinja Templating</a> and all the fields of Address (including Custom Fields if any) will be available</p> <pre><code>{{ address_line1 }}&lt;br&gt; {% if address_line2 %}{{ address_line2 }}&lt;br&gt;{% endif -%} {{ city }}&lt;br&gt; {% if state %}{{ state }}&lt;br&gt;{% endif -%} {% if pincode %} PIN:  {{ pincode }}&lt;br&gt;{% endif -%} {{ country }}&lt;br&gt; {% if phone %}Phone: {{ phone }}&lt;br&gt;{% endif -%} {% if fax %}Fax: {{ fax }}&lt;br&gt;{% endif -%} {% if email_id %}Email: {{ email_id }}&lt;br&gt;{% endif -%} </code></pre> |

- **Ported logic** (`services/core/controllers/address_template.js`): hooks [validate]

### Contact

*standalone · naming:By script — module Contacts, service `core`*
- A person you deal with, at a customer, supplier or anywhere else.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| Sales Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase Master Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Sales User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Purchase User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Maintenance User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| Accounts User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| All | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `contact_section` |  | Section Break | fa fa-user |  |  |  |  |  |  |
| 2 | `first_name` | First Name | Data |  |  |  |  |  |  |  |
| 3 | `last_name` | Last Name | Data |  |  |  |  |  |  |  |
| 4 | `email_id` | Email Address | Data | Email |  |  | ✓ |  |  |  |
| 5 | `user` | User Id | Link | User |  |  |  |  |  |  |
| 6 | `cb00` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `status` | Status | Select | Passive Open Replied |  | Passive | ✓ |  |  |  |
| 8 | `salutation` | Salutation | Link | Salutation |  |  |  |  |  |  |
| 9 | `gender` | Gender | Link | Gender |  |  |  |  |  |  |
| 10 | `phone` | Phone | Data | Phone |  |  | ✓ |  |  |  |
| 11 | `image` | Image | Attach Image |  |  |  |  |  | ✓ |  |
| 12 | `contact_details` | Reference | Section Break | fa fa-pushpin |  |  |  |  |  |  |
| 13 | `is_primary_contact` | Is Primary Contact | Check |  |  | 0 |  |  |  |  |
| 14 | `links` | Links | Table | Dynamic Link |  |  |  |  |  |  |
| 15 | `more_info` | More Information | Section Break | fa fa-file-text |  |  |  |  |  |  |
| 16 | `department` | Department | Data |  |  |  |  |  |  |  |
| 17 | `designation` | Designation | Data |  |  |  |  |  |  |  |
| 18 | `unsubscribed` | Unsubscribed | Check |  |  | 0 |  |  |  |  |
| 19 | `middle_name` | Middle Name | Data |  |  |  |  |  |  |  |
| 20 | `sb_00` | Google Contacts | Section Break |  |  |  |  |  |  |  |
| 21 | `email_ids` | Email IDs | Table | Contact Email |  |  |  |  |  |  |
| 22 | `address` | Address | Link | Address |  |  |  |  |  |  |
| 23 | `phone_nos` | Contact Numbers | Table | Contact Phone |  |  |  |  |  |  |
| 24 | `mobile_no` | Mobile No | Data | Phone |  |  |  |  |  |  |
| 25 | `pulled_from_google_contacts` | Pulled from Google Contacts | Check |  |  | 0 |  |  |  |  |
| 26 | `sync_with_google_contacts` | Sync with Google Contacts | Check |  |  | 0 |  |  |  |  |
| 27 | `google_contacts` | Google Contacts | Link | Google Contacts |  |  |  |  |  |  |
| 28 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 29 | `sb_01` | Contact Details | Section Break |  |  |  |  |  |  |  |
| 30 | `google_contacts_id` | Google Contacts Id | Data |  |  |  |  |  |  |  |
| 31 | `company_name` | Company Name | Data |  |  |  |  |  |  |  |
| 32 | `full_name` | Full Name | Data |  |  |  |  |  | ✓ |  |

- **Ported logic** (`services/core/controllers/contact.js`): hooks [autoname, validate]

### Gender

*standalone · tracked · naming:By fieldname — module Contacts, service `core`*
- **Naming:** `field:gender`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `gender` | Gender | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/core/controllers/gender.js`): hooks [autoname]

### Salutation

*standalone · tracked — module Contacts, service `core`*
- **Naming:** `field:salutation`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salutation` | Salutation | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/core/controllers/salutation.js`): hooks [autoname]

---

## Child Tables

### Contact Email

*child table · tracked — module Contacts, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email_id` | Email ID | Data | Email | ✓ |  | ✓ |  |  |  |
| 2 | `is_primary` | Is Primary | Check |  |  | 0 | ✓ |  |  |  |

### Contact Phone

*child table · tracked — module Contacts, service `core`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `phone` | Number | Data | Phone | ✓ |  | ✓ |  |  |  |
| 2 | `is_primary_phone` | Is Primary Phone | Check |  |  | 0 | ✓ |  |  |  |
| 3 | `is_primary_mobile_no` | Is Primary Mobile | Check |  |  | 0 | ✓ |  |  |  |
