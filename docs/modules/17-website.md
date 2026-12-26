# Module 17: Website

**37 DocTypes** — 23 standalone, 14 child tables.

## Functional Requirements

Website CMS: web pages, templates, forms (+submissions), themes, sidebars, slideshows, website settings/scripts/route meta, help categories + articles (knowledge base), discussion topics/replies, page views, UTM tracking (campaigns/mediums/sources), colors, about/contact settings.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| About Us Settings | single | `auto` | portal | ✓ |
| About Us Team Member | child | `auto` | portal | — |
| Color | doc | `Prompt` | portal | ✓ |
| Company History | child | `auto` | portal | — |
| Contact Us Settings | single | `auto` | portal | ✓ |
| Discussion Reply | doc | `REPLY.####` | portal | ✓ |
| Discussion Topic | doc | `TOPIC.####` | portal | ✓ |
| Help Article | doc | `auto` | portal | ✓ |
| Help Category | doc | `auto` | portal | ✓ |
| Personal Data Deletion Request | doc | `auto` | portal | ✓ |
| Personal Data Deletion Step | child | `auto` | portal | — |
| Personal Data Download Request | doc | `auto` | portal | ✓ |
| Social Link Settings | child | `auto` | portal | — |
| Top Bar Item | child | `auto` | portal | — |
| UTM Campaign | doc | `prompt` | portal | ✓ |
| UTM Medium | doc | `prompt` | portal | ✓ |
| UTM Source | doc | `prompt` | portal | ✓ |
| Web Form | doc | `auto` | portal | ✓ |
| Web Form Field | child | `auto` | portal | — |
| Web Form List Column | child | `autoincrement` | portal | — |
| Web Form Request | doc | `hash` | portal | ✓ |
| Web Page | doc | `auto` | portal | ✓ |
| Web Page Block | child | `auto` | portal | — |
| Web Page View | doc | `auto` | portal | ✓ |
| Web Template | doc | `Prompt` | portal | ✓ |
| Web Template Field | child | `auto` | portal | — |
| Website Meta Tag | child | `auto` | portal | — |
| Website Route Meta | doc | `Prompt` | portal | ✓ |
| Website Route Redirect | child | `auto` | portal | — |
| Website Script | single | `auto` | portal | ✓ |
| Website Settings | single | `auto` | portal | ✓ |
| Website Sidebar | doc | `field:title` | portal | ✓ |
| Website Sidebar Item | child | `auto` | portal | — |
| Website Slideshow | doc | `field:slideshow_name` | portal | ✓ |
| Website Slideshow Item | child | `auto` | portal | — |
| Website Theme | doc | `field:theme` | portal | ✓ |
| Website Theme Ignore App | child | `auto` | portal | — |

---

### About Us Settings

*standalone · single · tracked — module Website, service `portal`*
- Settings for the About Us Page
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company_introduction` | Company Introduction | Text Editor |  |  |  | ✓ |  |  | Introduce your company to the website visitor. |
| 2 | `sb0` | Org History | Section Break |  |  |  |  |  |  |  |
| 3 | `company_history_heading` | Org History Heading | Data |  |  |  | ✓ |  |  | "Company History" |
| 4 | `company_history` | Org History | Table | Company History |  |  |  |  |  |  |
| 5 | `sb1` | Team Members | Section Break |  |  |  |  |  |  |  |
| 6 | `team_members_heading` | Team Members Heading | Data |  |  |  |  |  |  | "Team Members" or "Management" |
| 7 | `team_members` | Team Members | Table | About Us Team Member |  |  |  |  |  |  |
| 8 | `footer` | Footer | Text Editor |  |  |  |  |  |  | More content for the bottom of the page. |
| 9 | `page_title` | Page Title | Data |  |  |  |  |  |  |  |
| 10 | `team_members_subtitle` | Team Members Subtitle | Small Text |  |  |  |  |  |  |  |
| 11 | `is_disabled` | Disabled | Check |  |  | 1 |  |  |  |  |

- **Ported logic** (`services/portal/controllers/about_us_settings.js`): hooks [validate]

### Color

*standalone · tracked — module Website, service `portal`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `color` | Color | Color |  | ✓ |  | ✓ |  |  |  |

- **Ported logic** (`services/portal/controllers/color.js`): hooks [autoname, validate]

### Contact Us Settings

*standalone · single · tracked — module Website, service `portal`*
- Settings for Contact Us Page
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `introduction_section` | Introduction | Section Break |  |  |  |  |  |  |  |
| 2 | `forward_to_email` | Forward To Email Address | Data | Email |  |  |  |  |  | Send enquiries to this email address |
| 3 | `heading` | Heading | Data |  |  |  |  |  |  | Default: "Contact Us" |
| 4 | `introduction` | Introduction | Text Editor |  |  |  |  |  |  | Introductory information for the Contact Us Page |
| 5 | `query_options` | Query Options | Small Text |  |  |  |  |  |  | Contact options, like "Sales Query, Support Query" etc each on a new line or separated by commas. |
| 6 | `address` | Address | Section Break |  |  |  |  |  |  |  |
| 7 | `address_title` | Address Title | Data |  |  |  |  |  |  |  |
| 8 | `address_line1` | Address Line 1 | Data |  |  |  |  |  |  |  |
| 9 | `address_line2` | Address Line 2 | Data |  |  |  |  |  |  |  |
| 10 | `city` | City | Data |  |  |  |  |  |  |  |
| 11 | `state` | State/Province | Data |  |  |  |  |  |  |  |
| 12 | `pincode` | Pincode | Data |  |  |  |  |  |  |  |
| 13 | `country` | Country | Data |  |  |  |  |  |  |  |
| 14 | `column_break_14` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `phone` | Phone | Data | Phone |  |  |  |  |  |  |
| 16 | `email_id` | Email Id | Data | Email |  |  |  |  |  |  |
| 17 | `skype` | Skype | Data |  |  |  |  |  |  |  |
| 18 | `is_disabled` | Disabled | Check |  |  | 1 |  |  |  |  |
| 19 | `send_acknowledgement_email` | Send Acknowledgement Email | Check |  |  | 1 |  |  |  | Send an acknowledgement email to the email address entered in the contact form. |

- **Ported logic** (`services/portal/controllers/contact_us_settings.js`): hooks [validate]

### Discussion Reply

*standalone · tracked · naming:Expression (old style) — module Website, service `portal`*
- **Naming:** `REPLY.####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `reply` | Reply | Text Editor |  |  |  | ✓ |  |  |  |
| 2 | `topic` | Topic | Link | Discussion Topic |  |  | ✓ |  |  |  |

- **Ported logic** (`services/portal/controllers/discussion_reply.js`): hooks [validate]

### Discussion Topic

*standalone · tracked · naming:Expression (old style) — module Website, service `portal`*
- **Naming:** `TOPIC.####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  |  |  |  |  |  |  |
| 2 | `reference_doctype` | Reference Doctype | Link | DocType |  |  | ✓ |  |  |  |
| 3 | `reference_docname` | Reference Docname | Dynamic Link | reference_doctype |  |  | ✓ |  |  |  |

- **Ported logic** (`services/portal/controllers/discussion_topic.js`): hooks [validate]

### Help Article

*standalone · tracked — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Knowledge Base Editor | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| Knowledge Base Contributor | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 2 | `category` | Category | Link | Help Category | ✓ |  | ✓ |  |  |  |
| 3 | `published` | Published | Check |  |  | 0 |  |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `author` | Author | Data |  |  | user_fullname |  |  |  |  |
| 6 | `level` | Level | Select | Beginner Intermediate Expert |  |  |  |  |  |  |
| 7 | `section_break_7` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `content` | Content | Text Editor |  | ✓ |  |  |  |  |  |
| 9 | `likes` | Likes | Int |  |  |  |  |  |  |  |
| 10 | `route` | Route | Data |  |  |  |  |  |  |  |
| 11 | `helpful` | Helpful | Int |  |  | 0 | ✓ |  |  |  |
| 12 | `cb_00` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `not_helpful` | Not Helpful | Int |  |  | 0 | ✓ |  |  |  |
| 14 | `section_break_cww5` |  | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/help_article.js`): hooks [validate]

### Help Category

*standalone · tracked — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Knowledge Base Contributor | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Knowledge Base Editor | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `category_name` | Category Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `category_description` | Category Description | Text |  |  |  | ✓ |  |  |  |
| 3 | `published` | Published | Check |  |  | 0 |  |  |  |  |
| 4 | `help_articles` | Help Articles | Int |  |  |  | ✓ |  |  |  |
| 5 | `route` | Route | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/help_category.js`): hooks [validate]

### Personal Data Deletion Request

*standalone · tracked — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `email` | Email | Data | Email | ✓ |  | ✓ |  |  |  |
| 2 | `status` | Status | Select | Pending Verification Pending Approval On Hold Deleted |  | Pending Verification | ✓ |  |  |  |
| 3 | `anonymization_matrix` | Anonymization Matrix | Code | JSON |  |  |  |  |  |  |
| 4 | `deletion_steps` | Deletion Steps | Table | Personal Data Deletion Step |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/personal_data_deletion_request.js`): hooks [validate, onSubmit]

### Personal Data Download Request

*standalone · tracked — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `user` | User | Link | User | ✓ |  | ✓ |  |  |  |
| 2 | `user_name` | User Name | Data |  |  |  |  |  |  |  |
| 3 | `amended_from` | Amended From | Link | Personal Data Download Request |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/personal_data_download_request.js`): hooks [validate]

### UTM Campaign

*standalone · naming:Set by user — module Website, service `portal`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Newsletter Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Marketing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `campaign_description` | Campaign Description (Optional) | Small Text |  |  |  | ✓ |  |  |  |
| 2 | `slug` | Slug | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/portal/controllers/utm_campaign.js`): hooks [autoname, validate]

### UTM Medium

*standalone · naming:Set by user — module Website, service `portal`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Marketing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 2 | `slug` | Slug | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/portal/controllers/utm_medium.js`): hooks [autoname]

### UTM Source

*standalone · naming:Set by user — module Website, service `portal`*
- **Naming:** `prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Marketing Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Desk User | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Small Text |  |  |  |  |  |  |  |
| 2 | `slug` | Slug | Data |  |  |  |  | ✓ |  |  |

- **Ported logic** (`services/portal/controllers/utm_source.js`): hooks [autoname]

### Web Form

*standalone · tracked — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  |  |  |  |  |
| 2 | `route` | Route | Data |  |  |  |  | ✓ |  |  |
| 3 | `is_standard` | Is standard | Check |  |  | 0 |  |  |  | Ship as files in the selected module. |
| 4 | `published` | Published | Check |  |  | 0 |  |  | ✓ |  |
| 5 | `doc_type` | Select DocType | Link | DocType |  |  | ✓ |  |  |  |
| 6 | `module` | Module | Link | Module Def |  |  |  |  |  |  |
| 7 | `created_new_doctype` | Created New DocType | Check |  |  | 0 |  |  | ✓ | Set automatically when this Web Form creates its DocType. Only such Web Forms may keep adding fields to the DocType later. |
| 8 | `login_required` | Login required | Check |  |  | 0 |  |  |  | Shows respondent permissions and list settings. |
| 9 | `allow_edit` | Allow editing after submit | Check |  |  | 0 |  |  |  |  |
| 10 | `allow_multiple` | Allow multiple responses | Check |  |  | 0 |  |  |  |  |
| 11 | `allow_delete` | Allow delete | Check |  |  | 0 |  |  |  |  |
| 12 | `allow_print` | Allow print | Check |  |  | 0 |  |  |  |  |
| 13 | `print_format` | Print Format | Link | Print Format |  |  |  |  |  |  |
| 14 | `allow_comments` | Allow comments | Check |  |  | 0 |  |  |  |  |
| 15 | `show_attachments` | Show attachments | Check |  |  | 0 |  |  |  |  |
| 16 | `allow_incomplete` | Allow incomplete forms | Check |  |  | 0 |  |  |  | Allow saving if mandatory fields are not filled |
| 17 | `introduction_text` | Description | Text Editor |  |  |  |  |  |  |  |
| 18 | `web_form_fields_section` | Fields | Section Break |  |  |  |  |  |  |  |
| 19 | `web_form_fields` | Web Form Fields | Table | Web Form Field |  |  |  |  |  |  |
| 20 | `form_builder_tab` | Form | Tab Break |  |  |  |  |  |  |  |
| 21 | `form_builder` | Form Builder | HTML |  |  |  |  |  |  |  |
| 22 | `max_attachment_size` | Max attachment size | Int |  |  |  |  |  |  | Set size in MB |
| 23 | `client_script` | Client script | Code | Javascript |  |  |  |  |  | For help see <a href="https://frappeframework.com/docs/user/en/guides/portal-development/web-forms" target="_blank" rel="noopener noreferrer">Client Script API and Examples</a> |
| 24 | `button_label` | Submit button label | Data |  |  | Save |  |  |  |  |
| 25 | `success_message` | Success message | Text |  |  |  |  |  |  | Message to be displayed on successful completion |
| 26 | `success_url` | Success URL | Data |  |  |  |  |  |  | Go to this URL after completing the form |
| 27 | `show_sidebar` | Show sidebar | Check |  |  | 0 |  |  |  |  |
| 28 | `breadcrumbs` | Breadcrumbs | Code |  |  |  |  |  |  | List as [{"label": _("Jobs"), "route":"jobs"}] |
| 29 | `custom_css` | Custom CSS | Code | CSS |  |  |  |  |  | For help see <a href="https://docs.frappe.io/framework/user/en/web-form/customization#custom-css" target="_blank" rel="noopener noreferrer">Web Form Custom CSS</a> |
| 30 | `apply_document_permissions` | Apply document permissions | Check |  |  | 0 |  |  |  |  |
| 31 | `show_list` | Show list | Check |  |  | 0 |  |  |  |  |
| 32 | `list_title` | List title | Data |  |  |  |  |  |  |  |
| 33 | `list_columns` | List Columns | Table | Web Form List Column |  |  |  |  |  |  |
| 34 | `website_sidebar` | Website Sidebar | Link | Website Sidebar |  |  |  |  |  |  |
| 35 | `customization_tab` | Customization | Tab Break |  |  |  |  |  |  |  |
| 36 | `success_title` | Success title | Data |  |  |  |  |  |  |  |
| 37 | `banner_image` | Banner Image | Attach Image |  |  |  |  |  |  |  |
| 38 | `form_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 39 | `section_break_1` |  | Section Break |  |  |  |  |  |  |  |
| 40 | `settings_tab` | Settings | Tab Break |  |  |  |  |  |  |  |
| 41 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 42 | `section_break_3` | List Settings | Section Break |  |  |  |  |  |  | Show respondents a list of their responses. |
| 43 | `section_break_4` | Page Display | Section Break |  |  |  |  |  |  |  |
| 44 | `section_break_5` | Respondent Permissions | Section Break |  |  |  |  |  |  |  |
| 45 | `section_break_6` | Scripting / Style | Section Break |  |  |  |  |  |  |  |
| 46 | `meta_section` | Meta | Section Break |  |  |  |  |  |  | Control how this form looks in search results and shared links. |
| 47 | `meta_title` | Meta title | Data |  |  |  |  |  |  | Defaults to the form title. |
| 48 | `meta_description` | Meta description | Small Text |  |  |  |  |  |  | Defaults to the first 140 characters of the introduction. |
| 49 | `column_break_khxs` |  | Column Break |  |  |  |  |  |  |  |
| 50 | `meta_image` | Meta image | Attach Image |  |  |  |  |  |  |  |
| 51 | `column_break_vdhm` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `anonymous` | Anonymous responses | Check |  |  | 0 |  |  |  | If enabled, all responses on the web form will be submitted anonymously |
| 53 | `condition_description` | Condition description | HTML | <label class="control-label">Filters</label><p>Filter the records this web form shows (e.g., <b>year = 2023</b> for a yearly feedback form).</p> |  |  |  |  |  |  |
| 54 | `condition_json` | Condition JSON | JSON |  |  |  |  |  |  |  |
| 55 | `hide_navbar` | Hide navbar | Check |  |  | 0 |  |  |  |  |
| 56 | `hide_footer` | Hide footer | Check |  |  | 0 |  |  |  |  |
| 57 | `allowed_embedding_domains` | Allowed embedding domains | Small Text |  |  |  |  |  |  | Specify the domains or origins that are permitted to embed this form. Enter one domain per line (e.g., https://example.com). If no domains are specified, the form can only be embedded on the same origin. |
| 58 | `access_control_section` | Access Control | Section Break |  |  |  |  |  |  |  |
| 59 | `form_settings_section` | Submission | Section Break |  |  |  |  |  |  |  |
| 60 | `column_break_hhec` |  | Column Break |  |  |  |  |  |  |  |
| 61 | `dynamic_filters_json` | Dynamic Filters JSON | JSON |  |  |  |  |  |  |  |
| 62 | `dynamic_filters_label` | Dynamic Filters label | HTML | <label class="control-label">Dynamic Filters</label> |  |  |  |  |  |  |
| 63 | `key_required` | Key required | Check |  |  | 0 |  |  |  | If enabled, the web form can only be used with a Key from a corresponding <b>Web Form Request</b>. |
| 64 | `column_break_responses` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `column_break_page` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `embedding_section` | Embedding | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/web_form.js`): hooks [validate]

### Web Form Request

*standalone · naming:Random — module Website, service `portal`*
- **Naming:** `hash`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `web_form` | Web Form | Link | Web Form | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_zjyx` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `key` | Key | Data |  |  |  |  | ✓ |  |  |
| 4 | `expires_on` | Expires On | Datetime |  |  |  |  |  |  |  |
| 5 | `section_break_muzz` |  | Section Break |  |  |  |  |  |  |  |
| 6 | `web_form_values` | Web Form Values | Code | JSON |  |  |  |  |  | JSON object of values prefilled in the form, keyed by fieldname. The respondent can edit them. Example: <code>{"first_name": "Jane"}</code> |
| 7 | `section_break_wlsa` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `doc_values` | Doc Values | Code | JSON |  |  |  |  |  | JSON object of values set on the document on submission, keyed by fieldname. Not prefilled in the form. Returned with the saved document. Example: <code>{"status": "Open"}</code> |
| 9 | `section_break_vjqn` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `references` | References | Table | Dynamic Link |  |  |  |  |  |  |
| 11 | `first_used_on` | First Used On | Datetime |  |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/web_form_request.js`): hooks [validate]

### Web Page

*standalone · tracked — module Website, service `portal`*
- Page to show on the website

- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_title` | Content | Tab Break |  |  |  |  |  |  |  |
| 2 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `route` | Route | Data |  |  |  | ✓ | ✓ |  |  |
| 4 | `slideshow` | Slideshow | Link | Website Slideshow |  |  |  |  |  |  |
| 5 | `cb1` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `published` | Published | Check |  |  | 1 |  |  |  |  |
| 7 | `show_title` | Show Title | Check |  |  | 0 |  |  |  |  |
| 8 | `start_date` | Start Date | Datetime |  |  |  |  |  |  |  |
| 9 | `end_date` | End Date | Datetime |  |  |  |  |  |  |  |
| 10 | `sb1` | Content | Section Break |  |  |  |  |  |  |  |
| 11 | `content_type` | Content Type | Select | Rich Text Markdown HTML Page Builder Slideshow |  | Page Builder |  |  |  |  |
| 12 | `main_section` | Main Section | Text Editor |  |  |  |  |  |  |  |
| 13 | `main_section_md` | Main Section (Markdown) | Markdown Editor |  |  |  |  |  |  |  |
| 14 | `main_section_html` | Main Section (HTML) | HTML Editor |  |  |  |  |  |  |  |
| 15 | `custom_javascript` | Script | Section Break |  |  |  |  |  |  |  |
| 16 | `javascript` | Javascript | Code | Javascript |  |  |  |  |  |  |
| 17 | `custom_css` | Style | Tab Break |  |  |  |  |  |  |  |
| 18 | `insert_style` | Insert Style | Check |  |  | 0 |  |  |  |  |
| 19 | `text_align` | Text Align | Select | Left Center Right |  |  |  |  |  |  |
| 20 | `css` | CSS | Code | CSS |  |  |  |  |  |  |
| 21 | `settings` | Settings | Tab Break |  |  |  |  |  |  |  |
| 22 | `section_break_17` | Sidebar and Comments | Section Break |  |  |  |  |  |  |  |
| 23 | `show_sidebar` | Show Sidebar | Check |  |  | 0 |  |  |  |  |
| 24 | `website_sidebar` | Website Sidebar | Link | Website Sidebar |  |  |  |  |  |  |
| 25 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `enable_comments` | Enable Comments | Check |  |  | 0 |  |  |  |  |
| 27 | `idx` | Priority | Int |  |  |  |  |  |  | 0 is highest |
| 28 | `sb2` | Header and Breadcrumbs | Section Break |  |  |  |  |  |  |  |
| 29 | `header` | Header | HTML Editor |  |  |  |  |  |  | HTML for header section. Optional |
| 30 | `breadcrumbs` | Breadcrumbs | Code | JSON |  |  |  |  |  | List as [{"label": _("Jobs"), "route":"jobs"}] |
| 31 | `set_meta_tags` | Add Custom Tags | Button |  |  |  |  |  |  |  |
| 32 | `dynamic_template` | Dynamic Template | Check |  |  | 0 |  |  |  |  |
| 33 | `page_blocks` | Page Building Blocks | Table | Web Page Block |  |  |  |  |  |  |
| 34 | `full_width` | Full Width | Check |  |  | 1 |  |  |  |  |
| 35 | `metatags_section` | Meta Tags | Section Break |  |  |  |  |  |  |  |
| 36 | `meta_title` | Title | Data |  |  |  |  |  |  |  |
| 37 | `meta_description` | Description | Small Text |  |  |  |  |  |  |  |
| 38 | `meta_image` | Image | Attach Image |  |  |  |  |  |  |  |
| 39 | `dynamic_route` | Dynamic Route | Check |  |  | 0 |  |  |  | Map route parameters into form variables. Example <code>/project/&lt;name&gt;</code> |
| 40 | `context_section` | Context | Section Break |  |  |  |  |  |  |  |
| 41 | `context_script` | Context Script | Code | Python |  |  |  |  |  | <p>Set context before rendering a template. Example:</p><p> </p><div><pre><code> context.project = frappe.get_doc("Project", frappe.form_dict.name) </code></pre></div> |
| 42 | `module` | Module (for export) | Link | Module Def |  |  |  |  |  |  |
| 43 | `scripting_tab` | Scripting | Tab Break |  |  |  |  |  |  |  |
| 44 | `publishing_dates_section` | Publishing Dates | Section Break |  |  |  |  |  |  |  |
| 45 | `column_break_30` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/web_page.js`): hooks [validate]

### Web Page View

*standalone — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `path` | Path | Data |  |  |  |  |  |  |  |
| 2 | `referrer` | Referrer | Data |  |  |  |  |  |  |  |
| 3 | `browser` | Browser | Data |  |  |  |  |  |  |  |
| 4 | `browser_version` | Browser Version | Data |  |  |  |  |  |  |  |
| 5 | `is_unique` | Is Unique | Data |  |  |  |  |  |  |  |
| 6 | `time_zone` | Time Zone | Data |  |  |  |  |  |  |  |
| 7 | `user_agent` | User Agent | Data |  |  |  |  |  |  |  |
| 8 | `visitor_id` | Visitor ID | Data |  |  |  |  |  |  |  |
| 9 | `source` | Source | Data |  |  |  |  |  |  |  |
| 10 | `campaign` | Campaign | Data |  |  |  |  |  |  |  |
| 11 | `medium` | Medium | Data |  |  |  |  |  |  |  |
| 12 | `content` | Content | Data |  |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/web_page_view.js`): hooks [validate]

### Web Template

*standalone · tracked · naming:Set by user — module Website, service `portal`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Website Manager | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `template` | Template | Code | Jinja |  |  |  |  |  |  |
| 2 | `fields` | Fields | Table | Web Template Field |  |  |  |  |  |  |
| 3 | `standard` | Standard | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `type` | Type | Select | Component Section Navbar Footer |  | Section | ✓ |  |  |  |
| 5 | `module` | Module | Link | Module Def |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/web_template.js`): hooks [validate]

### Website Route Meta

*standalone · tracked — module Website, service `portal`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `meta_tags` | Meta Tags | Table | Website Meta Tag | ✓ |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/website_route_meta.js`): hooks [validate]

### Website Script

*standalone · single · tracked — module Website, service `portal`*
- Script to attach to all web pages.
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `javascript` | Javascript | Code | Javascript |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/website_script.js`): hooks [validate]

### Website Settings

*standalone · single · tracked — module Website, service `portal`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| All | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sb0` | Landing Page | Section Break |  |  |  |  |  |  |  |
| 2 | `home_page` | Home Page | Data |  |  |  | ✓ |  |  | Link that is the website home page. Standard Links (home, login, products, blog, about, contact) |
| 3 | `cb4` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `title_prefix` | Title Prefix | Data |  |  |  | ✓ |  |  | Show title in browser window as "Prefix - title" |
| 5 | `section_break_6` | Theme | Section Break |  |  |  |  |  |  |  |
| 6 | `website_theme` | Website Theme | Link | Website Theme |  | Standard |  |  |  |  |
| 7 | `website_theme_image` | Website Theme Image | Image | website_theme_image_link |  |  |  |  | ✓ |  |
| 8 | `website_theme_image_link` | Website Theme image link | Code |  |  |  |  |  | ✓ |  |
| 9 | `brand` | Brand | Section Break |  |  |  |  |  |  |  |
| 10 | `banner_image` | Brand Image | Attach Image |  |  |  |  |  |  | Select an image of approx width 150px with a transparent background for best results. |
| 11 | `brand_html` | Brand HTML | Code | HTML |  |  |  |  |  | Brand is what appears on the top-left of the toolbar. If it is an image, make sure it has a transparent background and use the &lt;img /&gt; tag. Keep size as 200px x 30px |
| 12 | `set_banner_from_image` | Set Banner from Image | Button |  |  |  |  |  |  |  |
| 13 | `top_bar` | Navbar | Section Break |  |  |  |  |  |  |  |
| 14 | `top_bar_items` | Top Bar Items | Table | Top Bar Item |  |  |  |  |  |  |
| 15 | `banner` | Banner | Section Break |  |  |  |  |  |  |  |
| 16 | `banner_html` | Banner HTML | Code | HTML |  |  |  |  |  | Banner is above the Top Menu Bar. |
| 17 | `footer` | Footer Items | Section Break |  |  |  |  |  |  |  |
| 18 | `copyright` | Copyright | Data |  |  |  |  |  |  |  |
| 19 | `address` | Address | Small Text |  |  |  |  |  |  | Address and other legal information you may want to put in the footer. |
| 20 | `footer_items` | Footer Items | Table | Top Bar Item |  |  |  |  |  |  |
| 21 | `hide_footer_signup` | Hide footer signup | Check |  |  | 0 |  |  |  |  |
| 22 | `integrations` | Integrations | Tab Break |  |  |  |  |  |  |  |
| 23 | `google_analytics_id` | Google Analytics ID | Data |  |  |  |  |  |  |  |
| 24 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `misc_section` | Login Page | Section Break |  |  |  |  |  |  |  |
| 26 | `favicon` | FavIcon | Attach |  |  |  |  |  |  | An icon file with .ico extension. Should be 16 x 16 px. Generated using a favicon generator. [favicon-generator.org] |
| 27 | `subdomain` | Subdomain | Small Text |  |  |  |  |  |  | Sub-domain provided by erpnext.com |
| 28 | `disable_signup` | Disable signups | Check |  |  | 1 |  |  |  | New users will have to be manually registered by system managers. |
| 29 | `signup_roles` | Signup Roles | Table | Has Role |  |  |  |  |  | Every user who signs up from the website or with a social login gets these roles. Apps add their own when they are installed. |
| 30 | `section_break_38` | Header, Robots | Tab Break |  |  |  |  |  |  |  |
| 31 | `head_html` | &lt;head&gt; HTML | Code | HTML |  |  |  |  |  | Added HTML in the &lt;head&gt; section of the web page, primarily used for website verification and SEO |
| 32 | `robots_txt` | Robots.txt | Code |  |  |  |  |  |  |  |
| 33 | `route_redirects` | Route Redirects | Table | Website Route Redirect |  |  |  |  |  |  |
| 34 | `enable_google_indexing` | Enable Google indexing | Check |  |  | 0 |  |  |  | To use Google Indexing, enable <a href="/desk/google-settings" rel="noopener noreferrer">Google Settings</a>. |
| 35 | `indexing_refresh_token` | Indexing refresh token | Data |  |  |  |  |  | ✓ | This is now deprecated, please use the `indexing_refresh_token_secret` field instead. |
| 36 | `indexing_refresh_token_secret` | Indexing refresh token | Password |  |  |  |  |  | ✓ |  |
| 37 | `indexing_authorization_code` | Indexing authorization code | Data |  |  |  |  |  | ✓ |  |
| 38 | `authorize_api_indexing_access` | Authorize API Indexing  Access | Button |  |  |  |  |  |  |  |
| 39 | `enable_view_tracking` | Enable in-app website tracking | Check |  |  | 0 |  |  |  |  |
| 40 | `footer_logo` | Footer Logo | Attach Image |  |  |  |  |  |  |  |
| 41 | `call_to_action` | Call To Action | Data |  |  |  |  |  |  |  |
| 42 | `call_to_action_url` | Call To Action URL | Data |  |  |  |  |  |  |  |
| 43 | `hide_login` | Hide Login | Check |  |  | 0 |  |  |  |  |
| 44 | `navbar_template` | Navbar Template | Link | Web Template |  |  |  |  |  |  |
| 45 | `navbar_template_values` | Navbar Template Values | Code | JSON |  |  |  |  | ✓ |  |
| 46 | `edit_navbar_template_values` | Edit Values | Button |  |  |  |  |  |  |  |
| 47 | `footer_template` | Footer Template | Link | Web Template |  |  |  |  |  |  |
| 48 | `footer_template_values` | Footer Template Values | Code | JSON |  |  |  |  | ✓ |  |
| 49 | `edit_footer_template_values` | Edit Values | Button |  |  |  |  |  |  |  |
| 50 | `google_analytics_anonymize_ip` | Google Analytics anonymise IP | Check |  |  | 1 |  |  |  |  |
| 51 | `show_language_picker` | Show Language Picker | Check |  |  | 0 |  |  |  |  |
| 52 | `navbar_template_section` | Navbar Template | Section Break |  |  |  |  |  |  |  |
| 53 | `app_name` | App Name | Data |  |  | Frappe |  |  |  |  |
| 54 | `app_logo` | App Logo | Attach Image |  |  |  |  |  |  |  |
| 55 | `account_deletion_settings_section` | Account Deletion Settings | Section Break |  |  |  |  |  |  |  |
| 56 | `show_account_deletion_link` | Show account deletion link in My Account page | Check |  |  | 0 |  |  |  |  |
| 57 | `auto_account_deletion` | Automatically delete account within (hours) | Int |  |  | 72 |  |  |  |  |
| 58 | `footer_powered` | Footer "Powered By" | Small Text |  |  |  |  |  |  |  |
| 59 | `splash_image` | Splash Image | Attach Image |  |  |  |  |  |  |  |
| 60 | `home_tab` | Home | Tab Break |  |  |  |  |  |  |  |
| 61 | `navbar_tab` | Navbar | Tab Break |  |  |  |  |  |  |  |
| 62 | `footer_tab` | Footer | Tab Break |  |  |  |  |  |  |  |
| 63 | `footer_details_section` | Footer Details | Section Break |  |  |  |  |  |  |  |
| 64 | `column_break_37` |  | Column Break |  |  |  |  |  |  |  |
| 65 | `custom_footer_section` | Custom Footer | Section Break |  |  |  |  |  |  |  |
| 66 | `redirects_tab` | Redirects | Tab Break |  |  |  |  |  |  |  |
| 67 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `analytics_section` | Analytics | Section Break |  |  |  |  |  |  |  |
| 69 | `show_footer_on_login` | Show footer on login | Check |  |  | 0 |  |  |  |  |
| 70 | `max_signups_per_minute` | Max signups per minute | Int |  |  | 500 |  |  |  |  |

- **Ported logic** (`services/portal/controllers/website_settings.js`): hooks [validate]

### Website Sidebar

*standalone · tracked — module Website, service `portal`*
- **Naming:** `field:title`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `sidebar_items` | Sidebar Items | Table | Website Sidebar Item | ✓ |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/website_sidebar.js`): hooks [validate]

### Website Slideshow

*standalone · tracked — module Website, service `portal`*
- **Naming:** `field:slideshow_name`
- Slideshow like display for the website
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `slideshow_name` | Slideshow Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `sb0` |  | Section Break |  |  |  |  |  |  | Note: For best results,  images must be of the same size and width must be greater than height. |
| 3 | `slideshow_items` | Slideshow Items | Table | Website Slideshow Item |  |  |  |  |  |  |
| 4 | `header` | Header | HTML Editor |  |  |  |  |  |  | This goes above the slideshow. |

- **Ported logic** (`services/portal/controllers/website_slideshow.js`): hooks [validate]

### Website Theme

*standalone · tracked · naming:By fieldname — module Website, service `portal`*
- **Naming:** `field:theme`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Website Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Administrator | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `theme` | Theme | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `module` | Module | Link | Module Def | ✓ | Website | ✓ |  |  |  |
| 3 | `custom` | Custom? | Check |  |  | 1 |  |  |  |  |
| 4 | `theme_scss` | Theme | Code | SCSS |  |  |  |  |  |  |
| 5 | `theme_url` | Theme URL | Data |  |  |  |  |  | ✓ |  |
| 6 | `custom_js_section` | Script | Tab Break |  |  |  |  |  |  |  |
| 7 | `js` | JavaScript | Code | JS |  |  |  |  |  |  |
| 8 | `bootstrap_theme_section` | Theme Configuration | Tab Break |  |  |  |  |  |  |  |
| 9 | `google_font` | Google Font | Data |  |  |  |  |  |  |  |
| 10 | `font_size` | Font Size | Data |  |  |  |  |  |  |  |
| 11 | `primary_color` | Primary Color | Link | Color |  |  |  |  |  |  |
| 12 | `text_color` | Text Color | Link | Color |  |  |  |  |  |  |
| 13 | `dark_color` | Dark Color | Link | Color |  |  |  |  |  |  |
| 14 | `background_color` | Background Color | Link | Color |  |  |  |  |  |  |
| 15 | `stylesheet_section` | Stylesheet | Tab Break |  |  |  |  |  |  |  |
| 16 | `custom_scss` | Custom SCSS | Code | SCSS |  |  |  |  |  |  |
| 17 | `light_color` | Light Color | Link | Color |  |  |  |  |  |  |
| 18 | `font_properties` | Font Properties | Data |  |  | wght@300;400;500;600;700;800 |  |  |  |  |
| 19 | `button_rounded_corners` | Button Rounded Corners | Check |  |  | 1 |  |  |  |  |
| 20 | `button_shadows` | Button Shadows | Check |  |  | 0 |  |  |  |  |
| 21 | `button_gradients` | Button Gradients | Check |  |  | 0 |  |  |  |  |
| 22 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `custom_overrides` | Custom Overrides | Code | SCSS |  |  |  |  |  |  |
| 24 | `ignored_apps` | Ignored Apps | Table | Website Theme Ignore App |  |  |  |  |  |  |

- **Ported logic** (`services/portal/controllers/website_theme.js`): hooks [validate]

---

## Child Tables

### About Us Team Member

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `full_name` | Full Name | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `image_link` | Image Link | Attach |  |  |  | ✓ |  |  |  |
| 3 | `bio` | Bio | Small Text |  | ✓ |  | ✓ |  |  |  |

### Company History

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `year` | Year | Data |  |  |  | ✓ |  |  |  |
| 2 | `highlight` | Highlight | Text |  |  |  | ✓ |  |  |  |

### Personal Data Deletion Step

*child table · tracked — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `document_type` | Document Type | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `status` | Status | Select | Pending Deleted |  |  | ✓ |  |  |  |
| 3 | `partial` | Partial | Check |  |  | 0 |  |  |  |  |
| 4 | `fields` | Fields | Small Text |  |  |  |  |  |  |  |
| 5 | `filtered_by` | Filtered By | Data |  |  |  |  |  |  |  |

### Social Link Settings

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `social_link_type` | Social Link Type | Select |  facebook linkedin twitter email |  |  | ✓ |  |  |  |
| 2 | `color` | Color | Color |  |  |  | ✓ |  |  |  |
| 3 | `background_color` | Background Color | Color |  |  |  | ✓ |  |  |  |

### Top Bar Item

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `parent_label` | Parent Label | Select |  |  |  | ✓ |  |  | If you set this, this Item will come in a drop-down under the selected parent. |
| 3 | `url` | URL | Data |  |  |  | ✓ |  |  | Link to the page you want to open. Leave blank if you want to make it a group parent. |
| 4 | `right` | Align Right | Check |  |  | 1 |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `open_in_new_tab` | Open URL in a New Tab | Check |  |  | 0 |  |  |  |  |

### Web Form Field

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Field | Select |  |  |  | ✓ |  |  |  |
| 2 | `fieldtype` | Fieldtype | Select | Autocomplete Attach Attach Image Barcode Check Code Color Column Break Currency Data Date Datetime Duration Dynamic Link Float Geolocation Heading HTML HTML Editor Icon Image Int JSON Link Long Text Markdown Editor Page Break Password Percent Phone Read Only Rating Section Break Select Signature Small Text Table Table MultiSelect Text Text Editor Time |  |  | ✓ |  |  |  |
| 3 | `label` | Custom Label | Data |  |  |  | ✓ |  |  |  |
| 4 | `allow_read_on_all_link_options` | Allow Read On All Link Options | Check |  |  | 0 |  |  |  | Show all records, not only the ones the user created. |
| 5 | `apply_user_permissions` | Apply User Permissions | Check |  |  | 0 |  |  |  | Only show and accept records allowed by the user's User Permissions. |
| 6 | `reqd` | Mandatory | Check |  |  | 0 | ✓ |  |  |  |
| 7 | `depends_on` | Display Depends On | Code |  |  |  |  |  |  |  |
| 8 | `read_only` | Read Only | Check |  |  | 0 |  |  |  |  |
| 9 | `show_in_filter` | Show in filter | Check |  |  | 0 |  |  |  |  |
| 10 | `hidden` | Hidden | Check |  |  | 0 |  |  |  |  |
| 11 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `options` | Options | Text |  |  |  | ✓ |  |  |  |
| 13 | `max_length` | Max Length | Int |  |  |  |  |  |  |  |
| 14 | `max_value` | Max Value | Int |  |  |  |  |  |  |  |
| 15 | `section_break_6` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `description` | Description | Text |  |  |  |  |  |  |  |
| 17 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `default` | Default | Data |  |  |  |  |  |  |  |
| 19 | `property_depends_on_section` | Property Depends On | Section Break |  |  |  |  |  |  |  |
| 20 | `mandatory_depends_on` | Mandatory Depends On | Code | JS |  |  |  |  |  |  |
| 21 | `column_break_16` |  | Column Break |  |  |  |  |  |  |  |
| 22 | `read_only_depends_on` | Read Only Depends On | Code | JS |  |  |  |  |  |  |
| 23 | `precision` | Precision | Select |  0 1 2 3 4 5 6 7 8 9 |  |  |  |  |  | Set non-standard precision for a Float or Currency field |
| 24 | `placeholder` | Placeholder | Data |  |  |  |  |  |  |  |

### Web Form List Column

*child table · naming:Autoincrement — module Website, service `portal`*
- **Naming:** `autoincrement`

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fieldname` | Field | Select |  | ✓ |  | ✓ |  |  |  |
| 2 | `label` | Custom Label | Data |  |  |  | ✓ |  |  |  |
| 3 | `fieldtype` | Fieldtype | Data |  |  |  | ✓ |  |  |  |
| 4 | `options` | Options | Text |  |  |  | ✓ |  |  |  |

### Web Page Block

*child table · tracked — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `web_template` | Web Template | Link | Web Template |  |  | ✓ |  |  |  |
| 2 | `edit_values` | Edit Values | Button |  |  |  | ✓ |  |  |  |
| 3 | `web_template_values` | Web Template Values | Code | JSON |  |  |  |  | ✓ |  |
| 4 | `css_class` | CSS Class | Small Text |  |  |  |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `add_shade` | Add Gray Background | Check |  |  | 0 |  |  |  |  |
| 7 | `add_container` | Add Container | Check |  |  | 1 |  |  |  |  |
| 8 | `hide_block` | Hide Block | Check |  |  | 0 |  |  |  |  |
| 9 | `add_top_padding` | Add Space at Top | Check |  |  | 1 |  |  |  |  |
| 10 | `add_bottom_padding` | Add Space at Bottom | Check |  |  | 1 |  |  |  |  |
| 11 | `add_border_at_top` | Add Border at Top | Check |  |  | 0 |  |  |  |  |
| 12 | `add_border_at_bottom` | Add Border at Bottom | Check |  |  | 0 |  |  |  |  |
| 13 | `add_background_image` | Add Background Image | Check |  |  | 0 |  |  |  |  |
| 14 | `background_image` | Background Image | Attach Image |  |  |  |  |  |  |  |
| 15 | `section_id` | Section ID | Data |  |  |  |  |  |  | IDs must contain only alphanumeric characters, not contain spaces, and should be unique. |

### Web Template Field

*child table · tracked — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `label` | Label | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `fieldname` | Fieldname | Data |  |  |  | ✓ |  |  |  |
| 3 | `fieldtype` | Fieldtype | Select | Attach Image Check Data Int Link Select Small Text Text Markdown Editor Section Break Column Break Table Break | ✓ | Data | ✓ |  |  |  |
| 4 | `reqd` | Mandatory | Check |  |  | 0 |  |  |  |  |
| 5 | `options` | Options | Small Text |  |  |  |  |  |  |  |
| 6 | `default` | Default | Small Text |  |  |  |  |  |  |  |

### Website Meta Tag

*child table · tracked — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `key` | Key | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `value` | Value | Text |  | ✓ |  | ✓ |  |  |  |

### Website Route Redirect

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `source` | Source | Small Text |  | ✓ |  | ✓ |  |  |  |
| 2 | `target` | Target | Small Text |  | ✓ |  | ✓ |  |  |  |
| 3 | `redirect_http_status` | Redirect HTTP Status | Select | 301 302 307 308 |  | 301 |  |  |  |  |
| 4 | `column_break_mzuh` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `forward_query_parameters` | Forward Query Parameters | Check |  |  | 0 |  |  |  |  |

### Website Sidebar Item

*child table · tracked — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `title` | Title | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `route` | Route | Data |  |  |  | ✓ |  |  |  |
| 3 | `group` | Group | Data |  |  |  | ✓ |  |  |  |

### Website Slideshow Item

*child table — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `image` | Image | Attach |  |  |  | ✓ |  |  |  |
| 2 | `heading` | Heading | Data |  |  |  | ✓ |  |  |  |
| 3 | `description` | Description | Text |  |  |  | ✓ |  |  |  |
| 4 | `url` | URL | Data |  |  |  |  |  |  | URL to go to on clicking the slideshow image |

### Website Theme Ignore App

*child table · tracked — module Website, service `portal`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `app` | App | Data |  | ✓ |  | ✓ |  |  |  |
