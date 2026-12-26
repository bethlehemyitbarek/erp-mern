# SECTION 33: CONTACTS — Data Model

> ERPNext-MERN · 7 tables (5 standalone + 2 child)

33.1 address

Description: Address — A postal address of a customer, supplier, company or contact.. Served by the `core` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\address\address.py` (+ test file)
- class members (8): __setup__ [method (not ported)], autoname [ported], validate [ported], link_address [method (not ported)], validate_preferred_address [method (not ported)], get_display [method (not ported)], has_link [method (not ported)], has_common_link [method (not ported)]
- whitelisted server methods (2): get_default_address, get_address_display
- module functions (15): get_preferred_address, render_address, get_territory_from_address, get_list_context, get_address_list, get_user_contacts, has_website_permission, get_address_templates, get_default_address_template, get_address_template_map, get_company_address, address_query, get_condensed_address, update_preferred_address, get_address_display_list

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `description`=A postal address of a customer, supplier, company or contact. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/address · `icon`=map-pin-house · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=country, state · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (6 rows):

| Role | create | email | print | read | report | share | write | delete | export | import | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Purchase User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Maintenance User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| Accounts User | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| All | 1 |  | 1 | 1 |  |  | 1 |  | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| address_title | VARCHAR(140) | Address Title {allow_in_quick_entry=1; in_import_template=1; mandatory_depends_on=eval:!doc.links?.length} |
| address_type | VARCHAR(140) NOT NULL | one of: Billing, Shipping, Office, Personal, Plant, Postal, Shop, Subsidiary, Warehouse, Current, Permanent, Other {in_standard_filter=1} |
| address_line1 | VARCHAR(140) NOT NULL | Address Line 1 {length=240} |
| address_line2 | VARCHAR(140) | Address Line 2 {in_import_template=1; length=240} |
| city | VARCHAR(140) NOT NULL | City/Town {in_global_search=1; search_index=1} |
| county | VARCHAR(140) | County |
| state | VARCHAR(140) | State/Province {allow_in_quick_entry=1; in_import_template=1} |
| country | VARCHAR(140) NOT NULL | FK → country {in_global_search=1; in_standard_filter=1; search_index=1} |
| pincode | VARCHAR(140) | Postal Code {allow_in_quick_entry=1; in_import_template=1; search_index=1} |
| email_id | VARCHAR(140) | Email Address {in_import_template=1} |
| phone | VARCHAR(140) | Phone {in_import_template=1} |
| fax | VARCHAR(140) | Fax |
| is_primary_address | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1} |
| is_shipping_address | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| links | Table | Child rows → `dynamic_link` {in_import_template=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| address_details | Section Break | fa fa-map-marker |
| column_break0 | Column Break |  |
| linked_with | Section Break | Reference |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_address_name (name)
- INDEX ix_address_city_search (city)
- INDEX ix_address_country (name, country)
- INDEX ix_address_country_search (country)
- INDEX ix_address_pincode_search (pincode)

---

33.2 address_template

Description: Address Template — Contacts module document. Served by the `core` microservice. Naming: field:country. Ported controller: validate.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\address_template\address_template.py` (+ test file)
- class members (4): validate [ported], on_update [pending], on_trash [pending], _get_previous_default [method (not ported)]
- whitelisted server methods (1): get_default_address_template

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:country · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/address-template · `icon`=fa fa-map-marker · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | create | delete | export | read | report | share | write |
|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| country | VARCHAR(140) NOT NULL | FK → country; unique {in_standard_filter=1} |
| is_default | TINYINT(1) NOT NULL DEFAULT 0 | This format is used if country specific format is not found; default 0 |
| template | TEXT | <h4>Default Template</h4> <p>Uses <a href="http://jinja.pocoo.org/docs/templates/">Jinja Templating</a> and all the fields of Address (including Custom Fields if any) will be available</p> <pre><code>{{ address_line1 }}&lt;br&gt; {% if address_line2 %}{{ address_line2 }}&lt;br&gt;{% endif -%} {{ city }}&lt;br&gt; {% if state %}{{ state }}&lt;br&gt;{% endif -%} {% if pincode %} PIN:  {{ pincode }}&lt;br&gt;{% endif -%} {{ country }}&lt;br&gt; {% if phone %}Phone: {{ phone }}&lt;br&gt;{% endif -%} {% if fax %}Fax: {{ fax }}&lt;br&gt;{% endif -%} {% if email_id %}Email: {{ email_id }}&lt;br&gt;{% endif -%} </code></pre> |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_address_template_name (name)
- INDEX ix_address_template_country (name, country)
- UNIQUE INDEX uq_address_template_country (country)

---

33.3 contact

Description: Contact — A person you deal with, at a customer, supplier or anywhere else.. Served by the `core` microservice. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\contact\contact.py` (+ test file)
- class members (16): autoname [ported], validate [ported], validate_primary_contact [method (not ported)], _lock_linked_documents [method (not ported)], _get_linked_primary_contacts [method (not ported)], validate_user [method (not ported)], set_user [method (not ported)], get_link_for [method (not ported)], has_link [method (not ported)], has_common_link [method (not ported)], add_email [method (not ported)], add_phone [method (not ported)], set_primary_email [method (not ported)], set_primary [method (not ported)], _get_full_name [method (not ported)], get_vcard [method (not ported)]
- whitelisted server methods (5): download_vcard, download_vcards, invite_user, get_contact_details, address_query
- module functions (11): reads_contacts_only_as_owner, get_default_contact, update_contact, contact_query, get_linked_contacts_query, get_contact_with_phone_number, get_contact_name, get_contacts_linking_to, get_contacts_linked_from, get_full_name, get_contact_display_list

Doc meta: `actions`=[] · `allow_events_in_timeline`=1 · `allow_import`=1 · `allow_rename`=1 · `description`=A person you deal with, at a customer, supplier or anywhere else. · `document_type`=Setup · `documentation`=https://docs.frappe.io/erpnext/user/manual/en/contact · `icon`=contact · `image_field`=image · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By script · `quick_entry`=1 · `row_format`=Dynamic · `show_title_field_in_link`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=full_name

Permissions (12 rows):

| Role | create | delete | email | export | import | print | read | report | share | write | if_owner |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Sales Master Manager | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Master Manager | 1 | 1 | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Sales Manager | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Purchase Manager | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Maintenance Manager | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Accounts Manager | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Sales User | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Purchase User | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Maintenance User | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| Accounts User | 1 |  | 1 |  |  | 1 | 1 | 1 | 1 | 1 |  |
| All | 1 | 1 |  |  |  |  | 1 | 1 |  | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| first_name | VARCHAR(140) | First Name {allow_in_quick_entry=1; in_global_search=1; in_import_template=1; oldfieldname=first_name; oldfieldtype=Data} |
| last_name | VARCHAR(140) | Last Name {allow_in_quick_entry=1; bold=1; in_import_template=1; oldfieldname=last_name; oldfieldtype=Data} |
| email_id | VARCHAR(140) | Email Address {bold=1; in_global_search=1; oldfieldname=email_id; oldfieldtype=Data; read_only=1; search_index=1} |
| user | VARCHAR(140) | FK → user {in_global_search=1; read_only_depends_on=eval:!frappe.model.can_write("User"); search_index=1} |
| status | VARCHAR(140) | one of: Passive, Open, Replied; default Passive {in_standard_filter=1} |
| salutation | VARCHAR(140) | FK → salutation |
| gender | VARCHAR(140) | FK → gender |
| phone | VARCHAR(140) | Phone {bold=1; oldfieldname=contact_no; oldfieldtype=Data; read_only=1} |
| image | VARCHAR(500) | Image {print_hide=1} |
| is_primary_contact | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {in_import_template=1; oldfieldname=is_primary_contact; oldfieldtype=Select} |
| links | Table | Child rows → `dynamic_link` {in_import_template=1} |
| department | VARCHAR(140) | Department |
| designation | VARCHAR(140) | Designation {allow_in_quick_entry=1; in_import_template=1} |
| unsubscribed | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| middle_name | VARCHAR(140) | Middle Name |
| email_ids | Table | Child rows → `contact_email` {in_import_template=1} |
| address | VARCHAR(140) | FK → address |
| phone_nos | Table | Child rows → `contact_phone` {in_import_template=1} |
| mobile_no | VARCHAR(140) | Mobile No {read_only=1} |
| pulled_from_google_contacts | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| sync_with_google_contacts | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| google_contacts | VARCHAR(140) | FK → google_contacts |
| google_contacts_id | VARCHAR(140) | Google Contacts Id {read_only=1} |
| company_name | VARCHAR(140) | Company Name {allow_in_quick_entry=1; in_import_template=1} |
| full_name | VARCHAR(140) | Full Name {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| contact_section | Section Break | fa fa-user |
| cb00 | Column Break |  |
| contact_details | Section Break | Reference |
| more_info | Section Break | More Information |
| sb_00 | Section Break | Google Contacts |
| cb_00 | Column Break |  |
| sb_01 | Section Break | Contact Details |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contact_name (name)
- INDEX ix_contact_email_id_search (email_id)
- INDEX ix_contact_user (name, user)
- INDEX ix_contact_user_search (user)
- INDEX ix_contact_salutation (name, salutation)
- INDEX ix_contact_gender (name, gender)
- INDEX ix_contact_address (name, address)
- INDEX ix_contact_google_contacts (name, google_contacts)

---

33.4 gender

Description: Gender — Contacts module document. Served by the `core` microservice. Naming: field:gender. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\gender\gender.py` (+ test file)

Doc meta: `actions`=[] · `allow_bulk_edit`=1 · `autoname`=field:gender · `editable_grid`=1 · `icon`=venus-and-mars · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All |  |  |  |  |  | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| gender | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_gender_name (name)
- UNIQUE INDEX uq_gender_gender (gender)

---

33.5 salutation

Description: Salutation — Contacts module document. Served by the `core` microservice. Naming: field:salutation. Ported controller: autoname.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\salutation\salutation.py` (+ test file)

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=field:salutation · `editable_grid`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1 · `translated_doctype`=1

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All |  |  |  |  |  | 1 |  |  |  |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salutation | VARCHAR(140) | unique |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salutation_name (name)
- UNIQUE INDEX uq_salutation_salutation (salutation)

---

## Child Tables

33.6 contact_email

Description: Contact Email — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\contact_email\contact_email.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `link_display_mode`=Search · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| email_id | VARCHAR(140) NOT NULL | Email ID {search_index=1} |
| is_primary | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contact_email_name (name)
- INDEX ix_contact_email_email_id_search (email_id)

---

33.7 contact_phone

Description: Contact Phone — child table rows embedded in parent documents. Served by the `core` microservice.

Sensitivity: Internal

Python source: `frappe\frappe\contacts\doctype\contact_phone\contact_phone.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| phone | VARCHAR(140) NOT NULL | Number |
| is_primary_phone | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| is_primary_mobile_no | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_contact_phone_name (name)

---
