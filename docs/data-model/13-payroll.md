# SECTION 13: PAYROLL — Data Model

> ERPNext-MERN · 44 tables (25 standalone + 19 child)

13.1 additional_salary

Description: Additional Salary — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: naming_series:. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\additional_salary\additional_salary.py` (+ test file)
- class members (16): before_validate [pending], on_submit [pending], on_cancel [pending], validate [ported], validate_salary_structure [method (not ported)], validate_recurring_additional_salary_overlap [method (not ported)], validate_dates [method (not ported)], validate_employee_referral [method (not ported)], validate_duplicate_additional_salary [method (not ported)], get_payroll_period_dates [method (not ported)], validate_tax_component_overwrite [method (not ported)], validate_accrual_component [method (not ported)], validate_employee_advance_return [method (not ported)], update_employee_referral [method (not ported)], get_amount [method (not ported)], before_update_after_submit [pending]
- module functions (1): get_additional_salaries

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=naming_series: · `documentation`=https://docs.frappe.io/hr/additional-salary · `editable_grid`=1 · `icon`=circle-plus · `is_submittable`=1 · `links`=[] · `naming_rule`=By "Naming Series" field · `row_format`=Dynamic · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User |  |  | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager |  |  | 1 |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| naming_series | VARCHAR(140) NOT NULL | one of: HR-ADS-.YY.-.MM.- |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_standard_filter=1; search_index=1} |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component {in_standard_filter=1; search_index=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount |
| overwrite_salary_structure_amount | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| deduct_full_tax_on_selected_payroll_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| payroll_date | DATE | The date on which Salary Component with Amount will contribute for Earnings/Deduction in Salary Slip.  {depends_on=eval:(doc.is_recurring==0); mandatory_depends_on=eval:(doc.is_recurring==0); search_index=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| type | VARCHAR(140) | Salary Component Type {fetch_from=salary_component.type; read_only=1} |
| amended_from | VARCHAR(140) | FK → additional_salary {no_copy=1; print_hide=1; read_only=1} |
| is_recurring | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| from_date | DATE | From Date {depends_on=eval:(doc.is_recurring==1); mandatory_depends_on=eval:(doc.is_recurring==1)} |
| to_date | DATE | To Date {depends_on=eval:(doc.is_recurring==1); mandatory_depends_on=eval:(doc.is_recurring==1)} |
| ref_doctype | VARCHAR(140) | FK → doctype {read_only=1} |
| ref_docname | VARCHAR(140) | FK via ref_doctype {no_copy=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:(doc.docstatus==1 \|\| doc.employee); print_hide=1; read_only=1} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1; depends_on=eval:doc.is_recurring; no_copy=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| salary_details_section | Section Break | Salary |
| properties_and_references_section | Section Break | References |
| column_break_8 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_additional_salary_name (name)
- INDEX ix_additional_salary_employee (name, employee)
- INDEX ix_additional_salary_employee_search (employee)
- INDEX ix_additional_salary_salary_component (name, salary_component)
- INDEX ix_additional_salary_salary_component_search (salary_component)
- INDEX ix_additional_salary_payroll_date_search (payroll_date)
- INDEX ix_additional_salary_department (name, department)
- INDEX ix_additional_salary_company (name, company)
- INDEX ix_additional_salary_amended_from (name, amended_from)
- INDEX ix_additional_salary_ref_doctype (name, ref_doctype)
- INDEX ix_additional_salary_currency (name, currency)

---

13.2 arrear

Description: Arrear — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: format:{Arrear}/{employee}/{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\arrear\arrear.py` (+ test file)
- class members (20): payroll_period_details [method (not ported)], validate [ported], on_submit [pending], on_cancel [pending], validate_dates [method (not ported)], validate_salary_structure_assignment [method (not ported)], validate_duplicate_doc [method (not ported)], calculate_salary_structure_arrears [method (not ported)], get_existing_salary_slips [method (not ported)], fetch_existing_salary_components [method (not ported)], fetch_existing_accrual_components [method (not ported)], fetch_existing_payroll_corrections [method (not ported)], fetch_existing_arrears [method (not ported)], generate_preview_components [method (not ported)], compute_component_differences [method (not ported)], populate_arrear_tables [method (not ported)], populate_salary_slip_arrears [method (not ported)], validate_arrear_details [method (not ported)], create_additional_salary [method (not ported)], create_benefit_ledger_entry [method (not ported)]
- module functions (2): add_amount, sum_by_component

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=format:{Arrear}/{employee}/{#####} · `documentation`=https://docs.frappe.io/hr/arrears · `grid_page_length`=50 · `icon`=rotate-ccw-clock · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[{"link_doctype":"Additional Salary","link_fieldname":"ref_docname"}] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write | cancel |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amended_from | VARCHAR(140) | FK → arrear {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_standard_filter=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company; in_standard_filter=1} |
| payroll_period | VARCHAR(140) NOT NULL | FK → payroll_period {depends_on=eval:doc.employee;; in_standard_filter=1} |
| payroll_date | DATE NOT NULL | Payroll Date {depends_on=eval:doc.salary_structure} |
| arrear_start_date | DATE NOT NULL |  Salary slips starting on or after this date will be considered for arrear calculations {depends_on=eval:doc.salary_structure;} |
| salary_structure | VARCHAR(140) NOT NULL | FK → salary_structure {depends_on=eval:doc.payroll_period;} |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:doc.employee;; read_only=1} |
| earning_arrears | Table | Child rows → `payroll_correction_child` {depends_on=earning_arrears} |
| deduction_arrears | Table | Child rows → `payroll_correction_child` {depends_on=deduction_arrears} |
| accrual_arrears | Table | Child rows → `payroll_correction_child` {depends_on=accrual_arrears} |
| salary_slip_arrears | Table | Child rows → `arrear_salary_slip_detail` {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_ubws | Section Break |  |
| column_break_itzd | Column Break |  |
| section_break_zegb | Section Break |  |
| arrears_tab | Tab Break | Arrears |
| salary_slip_arrears_section | Section Break | Salary Slip Breakup |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_arrear_name (name)
- INDEX ix_arrear_amended_from (name, amended_from)
- INDEX ix_arrear_amended_from_search (amended_from)
- INDEX ix_arrear_employee (name, employee)
- INDEX ix_arrear_company (name, company)
- INDEX ix_arrear_payroll_period (name, payroll_period)
- INDEX ix_arrear_salary_structure (name, salary_structure)
- INDEX ix_arrear_currency (name, currency)

---

13.3 bulk_salary_structure_assignment

Description: Bulk Salary Structure Assignment — Payroll module document. Served by the `payroll` microservice. Single (one-row settings) document. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\bulk_salary_structure_assignment\bulk_salary_structure_assignment.py` (+ test file)
- class members (5): get_employees [method (not ported)], bulk_assign_structure [method (not ported)], validate_salary_structure [method (not ported)], validate_employees [method (not ported)], _bulk_assign_structure [method (not ported)]

Doc meta: `actions`=[] · `allow_copy`=1 · `documentation`=https://docs.frappe.io/hr/salary-structure-assignment-tool · `hide_toolbar`=1 · `icon`=users · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (2 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_structure | VARCHAR(140) NOT NULL | FK → salary_structure |
| from_date | DATE NOT NULL | From Date |
| income_tax_slab | VARCHAR(140) | FK → income_tax_slab {depends_on=salary_structure} |
| payroll_payable_account | VARCHAR(140) | FK → account {fetch_from=.default_payroll_payable_account} |
| branch | VARCHAR(140) | FK → branch |
| department | VARCHAR(140) | FK → department |
| designation | VARCHAR(140) | FK → designation |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=salary_structure.company; read_only=1} |
| employment_type | VARCHAR(140) | FK → employment_type |
| grade | VARCHAR(140) | FK → employee_grade |
| currency | VARCHAR(140) | FK → currency {depends_on=salary_structure; fetch_from=salary_structure.currency; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| set_assignment_details_section | Section Break | Set Assignment Details |
| column_break_rsep | Column Break |  |
| column_break_jcpq | Column Break |  |
| advanced_filters_section | Section Break | Advanced Filters |
| filter_list | HTML | Filter List |
| select_employees_section | Section Break | Select Employees |
| employees_html | HTML | Employees HTML |
| quick_filters_section | Section Break | Quick Filters |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_bulk_salary_structure_assignment_name (name)
- INDEX ix_bulk_salary_structure_assignment_salary_structure (name, salary_structure)
- INDEX ix_bulk_salary_structure_assignment_income_tax_slab (name, income_tax_slab)
- INDEX ix_bulk_salary_structure_assignment_payroll_payable_account (name, payroll_payable_account)
- INDEX ix_bulk_salary_structure_assignment_branch (name, branch)
- INDEX ix_bulk_salary_structure_assignment_department (name, department)
- INDEX ix_bulk_salary_structure_assignment_designation (name, designation)
- INDEX ix_bulk_salary_structure_assignment_company (name, company)
- INDEX ix_bulk_salary_structure_assignment_employment_type (name, employment_type)
- INDEX ix_bulk_salary_structure_assignment_grade (name, grade)
- INDEX ix_bulk_salary_structure_assignment_currency (name, currency)

---

13.4 employee_benefit_application

Description: Employee Benefit Application — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-BEN-APP-.YY.-.MM.-.#####. Ported controller: —.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_benefit_application\employee_benefit_application.py` (+ test file)
- class members (7): validate [pending], validate_payroll_period [method (not ported)], set_benefit_limits [method (not ported)], set_totals [method (not ported)], validate_max_benefit [method (not ported)], validate_duplicate_on_payroll_period [method (not ported)], set_benefit_components_and_currency [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=HR-BEN-APP-.YY.-.MM.-.##### · `documentation`=https://docs.frappe.io/hr/employee-benefit-application · `editable_grid`=1 · `icon`=gift · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `quick_entry`=1 · `row_format`=Dynamic · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| max_benefits | DECIMAL(18,6) | Max Benefits (Yearly) {read_only=1} |
| remaining_benefit | DECIMAL(18,6) | Remaining Benefits (Yearly) {read_only=1} |
| date | DATE NOT NULL | default Today |
| payroll_period | VARCHAR(140) NOT NULL | FK → payroll_period |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| amended_from | VARCHAR(140) | FK → employee_benefit_application {no_copy=1; print_hide=1; read_only=1} |
| employee_benefits | Table | Child rows → `employee_benefit_application_detail` |
| total_amount | DECIMAL(18,6) | Total Amount {read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:(doc.docstatus==1 \|\| doc.employee); read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_4 | Section Break | Benefits |
| totals | Section Break | Totals |
| column_break | Column Break |  |
| column_break_13 | Column Break |  |
| section_break_15 | Section Break |  |
| column_break_11 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_benefit_application_name (name)
- INDEX ix_employee_benefit_application_employee (name, employee)
- INDEX ix_employee_benefit_application_payroll_period (name, payroll_period)
- INDEX ix_employee_benefit_application_department (name, department)
- INDEX ix_employee_benefit_application_amended_from (name, amended_from)
- INDEX ix_employee_benefit_application_currency (name, currency)
- INDEX ix_employee_benefit_application_company (name, company)

---

13.5 employee_benefit_claim

Description: Employee Benefit Claim — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-BEN-CLM-.YY.-.MM.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_benefit_claim\employee_benefit_claim.py` (+ test file)
- class members (13): validate [ported], validate_benefit_component [method (not ported)], validate_date_and_benefit_claim_amount [method (not ported)], validate_duplicate_claim [method (not ported)], on_submit [pending], on_cancel [pending], get_existing_claim_for_month [method (not ported)], create_additional_salary [method (not ported)], get_benefit_details [method (not ported)], set_benefit_details [method (not ported)], get_component_details [method (not ported)], _get_current_month_benefit_amount [method (not ported)], preview_salary_slip_and_fetch_current_month_benefit_amount [method (not ported)]
- whitelisted server methods (1): get_benefit_components
- module functions (1): get_salary_structure_assignment

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=HR-BEN-CLM-.YY.-.MM.-.##### · `documentation`=https://docs.frappe.io/hr/employee-benefit-claim · `editable_grid`=1 · `icon`=receipt · `is_submittable`=1 · `links`=[{"link_doctype":"Additional Salary","link_fieldname":"ref_docname"}] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee {link_filters=[["Employee","status","=","Active"]]} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| earning_component | VARCHAR(140) NOT NULL | FK → salary_component |
| max_amount_eligible | DECIMAL(18,6) | Max Amount Eligible For Claim {read_only=1} |
| claimed_amount | DECIMAL(18,6) NOT NULL | Claimed Amount {non_negative=1} |
| amended_from | VARCHAR(140) | FK → employee_benefit_claim {no_copy=1; print_hide=1; read_only=1} |
| attachments | VARCHAR(500) | Attachments |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval: doc.employee; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company} |
| payroll_date | DATE NOT NULL | default Today |
| yearly_benefit | DECIMAL(18,6) | Yearly Amount {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| benefit_type_and_amount | Section Break | Benefits |
| section_break_9 | Section Break | Expense Proof |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_benefit_claim_name (name)
- INDEX ix_employee_benefit_claim_employee (name, employee)
- INDEX ix_employee_benefit_claim_department (name, department)
- INDEX ix_employee_benefit_claim_earning_component (name, earning_component)
- INDEX ix_employee_benefit_claim_amended_from (name, amended_from)
- INDEX ix_employee_benefit_claim_currency (name, currency)
- INDEX ix_employee_benefit_claim_company (name, company)

---

13.6 employee_benefit_ledger

Description: Employee Benefit Ledger — Payroll module document. Served by the `payroll` microservice. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_benefit_ledger\employee_benefit_ledger.py` (+ test file)
- class members (1): validate [ported]
- module functions (5): create_employee_benefit_ledger_entry, delete_employee_benefit_ledger_entry, get_max_claim_eligible, get_unpaid_claimed_amount, get_benefit_amount

Doc meta: `actions`=[] · `allow_rename`=1 · `grid_page_length`=50 · `icon`=book-open · `index_web_pages_for_search`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name

Permissions (5 rows):

| Role | email | export | print | read | report | share |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User |  |  |  | 1 | 1 |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) | FK → employee {in_standard_filter=1; search_index=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name} |
| company | VARCHAR(140) | FK → company {fetch_from=employee.company} |
| transaction_type | VARCHAR(140) | one of: Accrual, Payout {in_standard_filter=1} |
| posting_date | DATE | default Today |
| yearly_benefit | DECIMAL(18,6) | Yearly Benefit {non_negative=1} |
| payroll_period | VARCHAR(140) | FK → payroll_period {in_standard_filter=1; search_index=1} |
| remarks | VARCHAR(140) | Remarks |
| amount | DECIMAL(18,6) | Amount {non_negative=1} |
| salary_component | VARCHAR(140) | FK → salary_component {in_standard_filter=1; link_filters=[["Salary Component","accrual_component","=",1]]; search_index=1} |
| salary_slip | VARCHAR(140) | FK → salary_slip |
| flexible_benefit | TINYINT(1) NOT NULL DEFAULT 0 | Enabled only for Employee Benefit components from Salary Structure Assignment; default 0 |
| reference_doctype | VARCHAR(140) | FK → doctype {depends_on=eval:doc.flexible_benefit} |
| reference_document | VARCHAR(140) | FK via reference_doctype {depends_on=eval:doc.flexible_benefit} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_llqa | Column Break |  |
| employee_benefit_details_section | Section Break | Benefit Details |
| column_break_erll | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_benefit_ledger_name (name)
- INDEX ix_employee_benefit_ledger_employee (name, employee)
- INDEX ix_employee_benefit_ledger_employee_search (employee)
- INDEX ix_employee_benefit_ledger_company (name, company)
- INDEX ix_employee_benefit_ledger_payroll_period (name, payroll_period)
- INDEX ix_employee_benefit_ledger_payroll_period_search (payroll_period)
- INDEX ix_employee_benefit_ledger_salary_component (name, salary_component)
- INDEX ix_employee_benefit_ledger_salary_component_search (salary_component)
- INDEX ix_employee_benefit_ledger_salary_slip (name, salary_slip)
- INDEX ix_employee_benefit_ledger_reference_doctype (name, reference_doctype)

---

13.7 employee_incentive

Description: Employee Incentive — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-EINV-.YY.-.MM.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_incentive\employee_incentive.py` (+ test file)
- class members (5): validate [ported], validate_company [method (not ported)], validate_salary_structure [method (not ported)], on_submit [pending], on_cancel [pending]

Doc meta: `actions`=[] · `autoname`=HR-EINV-.YY.-.MM.-.##### · `documentation`=https://docs.frappe.io/hr/employee-incentive · `editable_grid`=1 · `icon`=badge-dollar-sign · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| HR User |  |  | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee |
| incentive_amount | DECIMAL(18,6) NOT NULL | Incentive Amount {non_negative=1} |
| payroll_date | DATE NOT NULL | Payroll Date |
| amended_from | VARCHAR(140) | FK → employee_incentive {no_copy=1; print_hide=1; read_only=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:(doc.docstatus==1 \|\| doc.employee); print_hide=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| employee_section | Section Break | Employee |
| incentive_section | Section Break | Incentive |
| column_break_11 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_incentive_name (name)
- INDEX ix_employee_incentive_employee (name, employee)
- INDEX ix_employee_incentive_amended_from (name, amended_from)
- INDEX ix_employee_incentive_department (name, department)
- INDEX ix_employee_incentive_salary_component (name, salary_component)
- INDEX ix_employee_incentive_currency (name, currency)
- INDEX ix_employee_incentive_company (name, company)

---

13.8 employee_other_income

Description: Employee Other Income — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-INCOME-.######. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_other_income\employee_other_income.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=HR-INCOME-.###### · `documentation`=https://docs.frappe.io/hr/employee-other-income · `editable_grid`=1 · `icon`=coins · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `quick_entry`=1 · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee {search_index=1} |
| payroll_period | VARCHAR(140) NOT NULL | FK → payroll_period {search_index=1} |
| company | VARCHAR(140) NOT NULL | FK → company {search_index=1} |
| source | VARCHAR(140) | Source |
| amount | DECIMAL(18,6) NOT NULL | Amount {non_negative=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| amended_from | VARCHAR(140) | FK → employee_other_income {no_copy=1; print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| employee_section | Section Break | Employee Details |
| income_source_details_section | Section Break | Income Source |
| column_break_10 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_other_income_name (name)
- INDEX ix_employee_other_income_employee (name, employee)
- INDEX ix_employee_other_income_employee_search (employee)
- INDEX ix_employee_other_income_payroll_period (name, payroll_period)
- INDEX ix_employee_other_income_payroll_period_search (payroll_period)
- INDEX ix_employee_other_income_company (name, company)
- INDEX ix_employee_other_income_company_search (company)
- INDEX ix_employee_other_income_amended_from (name, amended_from)

---

13.9 employee_tax_exemption_category

Description: Employee Tax Exemption Category — Payroll module document. Served by the `payroll` microservice. Naming: Prompt. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_tax_exemption_category\employee_tax_exemption_category.py` (+ test file)

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/hr/employee-tax-exemption-declaration · `editable_grid`=1 · `icon`=tag · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| max_amount | DECIMAL(18,6) | Max Exemption Amount {non_negative=1} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_tax_exemption_category_name (name)

---

13.10 employee_tax_exemption_declaration

Description: Employee Tax Exemption Declaration — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-TAX-DEC-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_tax_exemption_declaration\employee_tax_exemption_declaration.py` (+ test file)
- class members (4): validate [ported], set_total_declared_amount [method (not ported)], set_total_exemption_amount [method (not ported)], calculate_hra_exemption [method (not ported)]
- whitelisted server methods (1): make_proof_submission

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=HR-TAX-DEC-.YYYY.-.##### · `documentation`=https://docs.frappe.io/hr/employee-tax-exemption-declaration · `editable_grid`=1 · `icon`=file-pen-line · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| payroll_period | VARCHAR(140) NOT NULL | FK → payroll_period |
| company | VARCHAR(140) | FK → company {fetch_from=employee.company} |
| amended_from | VARCHAR(140) | FK → employee_tax_exemption_declaration {no_copy=1; print_hide=1; read_only=1} |
| declarations | Table | Child rows → `employee_tax_exemption_declaration_category` |
| total_declared_amount | DECIMAL(18,6) | Total Declared Amount {read_only=1} |
| total_exemption_amount | DECIMAL(18,6) | Total Exemption Amount {read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval: doc.employee; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_8 | Tab Break | Tax Exemption Declaration |
| section_break_10 | Section Break |  |
| column_break_12 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_tax_exemption_declaration_name (name)
- INDEX ix_employee_tax_exemption_declaration_employee (name, employee)
- INDEX ix_employee_tax_exemption_declaration_department (name, department)
- INDEX ix_employee_tax_exemption_declaration_payroll_period (name, payroll_period)
- INDEX ix_employee_tax_exemption_declaration_company (name, company)
- INDEX ix_employee_tax_exemption_declaration_amended_from (name, amended_from)
- INDEX ix_employee_tax_exemption_declaration_currency (name, currency)

---

13.11 employee_tax_exemption_proof_submission

Description: Employee Tax Exemption Proof Submission — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-TAX-PRF-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_tax_exemption_proof_submission\employee_tax_exemption_proof_submission.py` (+ test file)
- class members (4): validate [ported], set_total_actual_amount [method (not ported)], set_total_exemption_amount [method (not ported)], calculate_hra_exemption [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=HR-TAX-PRF-.YYYY.-.##### · `documentation`=https://docs.frappe.io/hr/employee-tax-exemption-proof-submission · `editable_grid`=1 · `icon`=file-check · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (4 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_standard_filter=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| submission_date | DATE NOT NULL | default Today |
| payroll_period | VARCHAR(140) NOT NULL | FK → payroll_period {in_standard_filter=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company; read_only=1} |
| tax_exemption_proofs | Table | Child rows → `employee_tax_exemption_proof_submission_detail` |
| total_actual_amount | DECIMAL(18,6) | Total Actual Amount {read_only=1} |
| exemption_amount | DECIMAL(18,6) | Total Exemption Amount {read_only=1} |
| attachments | VARCHAR(500) | Attachments |
| amended_from | VARCHAR(140) | FK → employee_tax_exemption_proof_submission {no_copy=1; print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval: doc.employee; print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_10 | Section Break |  |
| column_break_12 | Column Break |  |
| attachment_section | Section Break |  |
| employee_details_tab | Tab Break | Employee |
| exemption_proofs_details_tab | Tab Break | Exemption Proofs |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_tax_exemption_proof_submission_name (name)
- INDEX ix_employee_tax_exemption_proof_submission_employee (name, employee)
- INDEX ix_employee_tax_exemption_proof_submission_department (name, department)
- INDEX ix_employee_tax_exemption_proof_submission_payroll_period (name, payroll_period)
- INDEX ix_employee_tax_exemption_proof_submission_company (name, company)
- INDEX ix_employee_tax_exemption_proof_submission_amended_from (name, amended_from)
- INDEX ix_employee_tax_exemption_proof_submission_currency (name, currency)

---

13.12 employee_tax_exemption_sub_category

Description: Employee Tax Exemption Sub Category — Payroll module document. Served by the `payroll` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_tax_exemption_sub_category\employee_tax_exemption_sub_category.py` (+ test file)
- class members (1): validate [ported]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/hr/employee-tax-exemption-declaration · `editable_grid`=1 · `icon`=tags · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| exemption_category | VARCHAR(140) NOT NULL | FK → employee_tax_exemption_category {in_standard_filter=1} |
| max_amount | DECIMAL(18,6) | Max Exemption Amount {fetch_from=exemption_category.max_amount; fetch_if_empty=1; non_negative=1} |
| is_active | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| description | TEXT | Description |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_tax_exemption_sub_category_name (name)
- INDEX ix_employee_tax_exemption_sub_category_exemption_category (name, exemption_category)

---

13.13 gratuity

Description: Gratuity — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-GRA-PAY-.#####. Ported controller: validate, onSubmit.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\gratuity\gratuity.py` (+ test file)
- class members (22): validate [ported], validate_duplicate [method (not ported)], gratuity_settings [method (not ported)], set_status [method (not ported)], on_submit [pending], on_cancel [pending], cancel_additional_salary [method (not ported)], create_gl_entries [method (not ported)], get_gl_entries [method (not ported)], create_additional_salary [method (not ported)], set_total_advance_paid [method (not ported)], calculate_work_experience_and_amount [method (not ported)], get_work_experience [method (not ported)], get_total_working_days [method (not ported)], get_non_working_days [method (not ported)], get_gratuity_amount [method (not ported)], get_total_component_amount [method (not ported)], get_applicable_components [method (not ported)], get_gratuity_rule_slabs [method (not ported)], _is_experience_within_slab [method (not ported)], _is_experience_beyond_slab [method (not ported)], on_discard [method (not ported)]
- module functions (1): get_last_salary_slip

Doc meta: `actions`=[] · `autoname`=HR-GRA-PAY-.##### · `documentation`=https://docs.frappe.io/hr/gratuity · `editable_grid`=1 · `icon`=piggy-bank · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_global_search=1; search_index=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company; read_only=1} |
| posting_date | DATE NOT NULL | Posting date |
| current_work_experience | DECIMAL(18,6) | default 0 {non_negative=1} |
| amount | DECIMAL(18,6) NOT NULL | default 0 {read_only=1} |
| status | VARCHAR(140) | one of: Draft, Unpaid, Paid, Submitted, Cancelled; default Draft {read_only=1} |
| expense_account | VARCHAR(140) | FK → account {depends_on=eval: !doc.pay_via_salary_slip; mandatory_depends_on=eval: !doc.pay_via_salary_slip} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment {depends_on=eval: !doc.pay_via_salary_slip; mandatory_depends_on=eval: !doc.pay_via_salary_slip} |
| gratuity_rule | VARCHAR(140) NOT NULL | FK → gratuity_rule |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| designation | VARCHAR(140) | Designation {fetch_from=employee.designation; read_only=1} |
| amended_from | VARCHAR(140) | FK → gratuity {no_copy=1; print_hide=1; read_only=1} |
| paid_amount | DECIMAL(18,6) | default 0 {depends_on=eval:doc.pay_via_salary_slip == 0; no_copy=1; read_only=1} |
| payable_account | VARCHAR(140) | FK → account {depends_on=eval: !doc.pay_via_salary_slip; mandatory_depends_on=eval: !doc.pay_via_salary_slip} |
| cost_center | VARCHAR(140) | FK → cost_center |
| pay_via_salary_slip | TINYINT(1) NOT NULL DEFAULT 0 | default 1 |
| payroll_date | DATE | Payroll Date {depends_on=pay_via_salary_slip; mandatory_depends_on=pay_via_salary_slip} |
| salary_component | VARCHAR(140) | FK → salary_component {depends_on=pay_via_salary_slip; mandatory_depends_on=pay_via_salary_slip} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_5 | Tab Break | Payment and Accounting |
| column_break_3 | Column Break |  |
| column_break_13 | Column Break |  |
| details_tab | Tab Break | Gratuity |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_gratuity_name (name)
- INDEX ix_gratuity_employee (name, employee)
- INDEX ix_gratuity_employee_search (employee)
- INDEX ix_gratuity_company (name, company)
- INDEX ix_gratuity_expense_account (name, expense_account)
- INDEX ix_gratuity_mode_of_payment (name, mode_of_payment)
- INDEX ix_gratuity_gratuity_rule (name, gratuity_rule)
- INDEX ix_gratuity_department (name, department)
- INDEX ix_gratuity_amended_from (name, amended_from)
- INDEX ix_gratuity_payable_account (name, payable_account)
- INDEX ix_gratuity_cost_center (name, cost_center)
- INDEX ix_gratuity_salary_component (name, salary_component)

---

13.14 gratuity_rule

Description: Gratuity Rule — Payroll module document. Served by the `payroll` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\gratuity_rule\gratuity_rule.py` (+ test file)
- class members (1): validate [ported]
- module functions (1): get_gratuity_rule

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/hr/gratuity-rule · `editable_grid`=1 · `icon`=scale · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| disable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| calculate_gratuity_amount_based_on | VARCHAR(140) NOT NULL | one of: Current Slab, Sum of all previous slabs |
| applicable_earnings_component | Table MultiSelect | Child rows → `gratuity_applicable_component` |
| gratuity_rule_slabs | Table | Child rows → `gratuity_rule_slab` |
| work_experience_calculation_function | VARCHAR(140) | one of: Round off Work Experience, Take Exact Completed Years, Manual; default Round off Work Experience |
| total_working_days_per_year | DECIMAL(18,6) | default 365 {non_negative=1} |
| minimum_year_for_gratuity | INT | Minimum Year for Gratuity {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| gratuity_rules_section | Section Break | Rules |
| section_break_2 | Section Break |  |
| column_break_8 | Column Break |  |
| gratuity_details_tab | Section Break | Gratuity |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_gratuity_rule_name (name)

---

13.15 income_tax_slab

Description: Income Tax Slab — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\income_tax_slab\income_tax_slab.py` (+ test file)
- class members (2): validate [ported], validate_slabs [method (not ported)]
- module functions (5): calculate_tax_by_tax_slab, calculate_base_tax_from_tax_slabs, calculate_other_charges, eval_tax_slab_condition, apply_surcharge_with_marginal_relief

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/hr/income-tax-slab · `editable_grid`=1 · `icon`=badge-percent · `is_submittable`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | amend | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| effective_from | DATE NOT NULL | Effective from |
| allow_tax_exemption | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, Tax Exemption Declaration will be considered for income tax calculation.; default 0 |
| amended_from | VARCHAR(140) | FK → income_tax_slab {no_copy=1; print_hide=1; read_only=1} |
| slabs | Table | Child rows → `taxable_salary_slab` |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {allow_on_submit=1} |
| standard_tax_exemption_amount | DECIMAL(18,6) | Standard Tax Exemption Amount {non_negative=1} |
| company | VARCHAR(140) | FK → company |
| other_taxes_and_charges | Table | Child rows → `income_tax_slab_other_charges` |
| currency | VARCHAR(140) NOT NULL | FK → currency {fetch_from=company.default_currency; fetch_if_empty=1; print_hide=1} |
| tax_relief_limit | DECIMAL(18,6) | Maximum annual taxable income eligible for full tax relief. No tax is applied if income does not exceed this limit {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (6) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| taxable_salary_slabs_section | Section Break | Taxable Salary Slabs |
| taxes_and_charges_on_income_tax_section | Section Break | Taxes and Charges on Income Tax |
| section_break_2 | Section Break |  |
| section_break_cajo | Section Break |  |
| column_break_pdmy | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_income_tax_slab_name (name)
- INDEX ix_income_tax_slab_amended_from (name, amended_from)
- INDEX ix_income_tax_slab_company (name, company)
- INDEX ix_income_tax_slab_currency (name, currency)

---

13.16 payroll_correction

Description: Payroll Correction — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: format:PAYCORR-{payroll_period}-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_correction\payroll_correction.py` (+ test file)
- class members (10): validate [ported], on_submit [pending], validate_days [method (not ported)], validate_salary_slip [method (not ported)], on_cancel [pending], fetch_salary_slip_details [method (not ported)], populate_breakup_table [method (not ported)], validate_arrear_details [method (not ported)], create_additional_salary [method (not ported)], create_benefit_ledger_entry [method (not ported)]

Doc meta: `actions`=[] · `allow_rename`=1 · `autoname`=format:PAYCORR-{payroll_period}-{#####} · `documentation`=https://docs.frappe.io/hr/payroll-correction · `grid_page_length`=50 · `icon`=file-diff · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[{"link_doctype":"Additional Salary","link_fieldname":"ref_docname"}] · `naming_rule`=Expression · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `title_field`=employee_name

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write | select |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| amended_from | VARCHAR(140) | FK → payroll_correction {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_standard_filter=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; in_standard_filter=1; read_only=1} |
| company | VARCHAR(140) NOT NULL | FK → company |
| currency | VARCHAR(140) | FK → currency {depends_on=eval: doc.company && doc.employee; fetch_from=company.default_currency} |
| payroll_period | VARCHAR(140) NOT NULL | FK → payroll_period {in_standard_filter=1} |
| month_for_lwp_reversal | VARCHAR(140) NOT NULL | Select Month for LWP Reversal {depends_on=payroll_period} |
| salary_slip_reference | VARCHAR(140) NOT NULL | FK → salary_slip {depends_on=month_for_lwp_reversal; read_only=1} |
| working_days | DECIMAL(18,6) | Working Days {depends_on=salary_slip_reference; read_only=1} |
| lwp_days | DECIMAL(18,6) | Total Days Without Pay {depends_on=salary_slip_reference; read_only=1} |
| days_to_reverse | DECIMAL(18,6) NOT NULL | Enter the number of Leave Without Pay (LWP) days you want to reverse. This value cannot exceed the total LWP days recorded for the selected month {depends_on=salary_slip_reference} |
| earning_arrears | Table | Child rows → `payroll_correction_child` {depends_on=earning_arrears; read_only=1} |
| deduction_arrears | Table | Child rows → `payroll_correction_child` {depends_on=deduction_arrears; read_only=1} |
| payroll_date | DATE NOT NULL | Choose the date on which you want to create these components as arrears. |
| accrual_arrears | Table | Child rows → `payroll_correction_child` {depends_on=accrual_arrears; read_only=1} |
| payment_days | DECIMAL(18,6) | Payment Days {depends_on=salary_slip_reference; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (5) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_vvay | Section Break |  |
| column_break_uuzk | Column Break |  |
| section_break_xdag | Section Break |  |
| column_break_uyjn | Column Break |  |
| section_break_giud | Section Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_correction_name (name)
- INDEX ix_payroll_correction_amended_from (name, amended_from)
- INDEX ix_payroll_correction_amended_from_search (amended_from)
- INDEX ix_payroll_correction_employee (name, employee)
- INDEX ix_payroll_correction_company (name, company)
- INDEX ix_payroll_correction_currency (name, currency)
- INDEX ix_payroll_correction_payroll_period (name, payroll_period)
- INDEX ix_payroll_correction_salary_slip_reference (name, salary_slip_reference)

---

13.17 payroll_entry

Description: Payroll Entry — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-PRUN-.YYYY.-.#####. Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_entry\payroll_entry.py` (+ test file)
- class members (54): onload [pending], validate [ported], validate_exchange_rate [method (not ported)], set_status [method (not ported)], before_submit [method (not ported)], on_submit [pending], validate_existing_salary_slips [method (not ported)], validate_payroll_payable_account [method (not ported)], on_cancel [pending], on_discard [method (not ported)], cancel [method (not ported)], delete_linked_salary_slips [method (not ported)], cancel_linked_journal_entries [method (not ported)], cancel_linked_payment_ledger_entries [method (not ported)], get_linked_salary_slips [method (not ported)], make_filters [method (not ported)], fill_employee_details [method (not ported)], update_employees_with_withheld_salaries [method (not ported)], create_salary_slips [method (not ported)], get_sal_slip_list [method (not ported)], submit_salary_slips [method (not ported)], email_salary_slip [method (not ported)], get_salary_component_account [method (not ported)], get_salary_components [method (not ported)], get_salary_component_total [method (not ported)], get_advance_deductions [method (not ported)], add_advance_deduction_entry [method (not ported)], set_accounting_entries_for_advance_deductions [method (not ported)], set_employee_based_payroll_payable_entries [method (not ported)], get_payroll_cost_centers_for_employee [method (not ported)], get_account [method (not ported)], make_accrual_jv_entry [method (not ported)], make_employer_contribution_jv_entry [method (not ported)], get_employer_contribution_accounts [method (not ported)], make_journal_entry [method (not ported)], get_payable_amount_for_earnings_and_deductions [method (not ported)], set_payable_amount_against_payroll_payable_account [method (not ported)], get_accounting_entries_and_payable_amount [method (not ported)], update_accounting_dimensions [method (not ported)], get_amount_and_exchange_rate_for_journal_entry [method (not ported)], has_bank_entries [method (not ported)], make_bank_entry [method (not ported)], get_salary_slip_details [method (not ported)], process_loan_repayments_for_bank_entry [method (not ported)], set_accounting_entries_for_bank_entry [method (not ported)], set_journal_entry_in_salary_slips [method (not ported)], set_start_end_dates [method (not ported)], get_employees_with_unmarked_attendance [method (not ported)], get_employee_and_attendance_details [method (not ported)], get_payroll_dates_for_employee [method (not ported)], create_overtime_slips [method (not ported)], submit_overtime_slips [method (not ported)], get_unsubmitted_overtime_slips [method (not ported)], get_overtime_slip_details [method (not ported)]
- whitelisted server methods (2): get_start_end_dates, get_end_date
- module functions (20): split_amount_by_cost_center, get_salary_structure, get_filtered_employees, set_fields_to_select, set_searchfield, set_filter_conditions, set_match_conditions, get_employee_permission_fields, remove_payrolled_employees, get_frequency_kwargs, get_month_details, log_payroll_failure, create_salary_slips_for_employees, show_payroll_submission_status, get_existing_salary_slips, submit_salary_slips_for_employees, get_payroll_entries_for_jv, get_employee_list, employee_query, get_salary_withholdings

Doc meta: `actions`=[] · `allow_copy`=1 · `autoname`=HR-PRUN-.YYYY.-.##### · `documentation`=https://docs.frappe.io/hr/payroll-entry · `document_type`=Other · `icon`=wallet · `is_submittable`=1 · `links`=[{"link_doctype":"Overtime Slip","link_fieldname":"payroll_entry"}] · `naming_rule`=Expression (old style) · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

Permissions (1 rows):

| Role | cancel | create | delete | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE NOT NULL | default Today |
| payroll_frequency | VARCHAR(140) | one of: , Monthly, Fortnightly, Bimonthly, Weekly, Daily {mandatory_depends_on=eval:doc.salary_slip_based_on_timesheet == 0} |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1} |
| branch | VARCHAR(140) | FK → branch |
| department | VARCHAR(140) | FK → department |
| designation | VARCHAR(140) | FK → designation |
| number_of_employees | INT | Number Of Employees {read_only=1} |
| employees | Table | Child rows → `payroll_employee_detail` |
| validate_attendance | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| salary_slip_based_on_timesheet | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| start_date | DATE NOT NULL | Start Date |
| end_date | DATE NOT NULL | End Date |
| deduct_tax_for_unsubmitted_tax_exemption_proof | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| cost_center | VARCHAR(140) NOT NULL | FK → cost_center; default :Company |
| project | VARCHAR(140) | FK → project |
| payment_account | VARCHAR(140) | FK → account; Select Payment Account to make Bank Entry {allow_on_submit=1; fetch_from=bank_account.account} |
| amended_from | VARCHAR(140) | FK → payroll_entry {no_copy=1; print_hide=1; read_only=1} |
| salary_slips_created | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| salary_slips_submitted | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {no_copy=1; read_only=1} |
| bank_account | VARCHAR(140) | FK → bank_account |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=company} |
| exchange_rate | DECIMAL(18,6) NOT NULL | Exchange Rate {depends_on=company; precision=9} |
| payroll_payable_account | VARCHAR(140) NOT NULL | FK → account {depends_on=company} |
| error_message | TEXT | Error Message {depends_on=eval:doc.status=='Failed';; no_copy=1; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Cancelled, Queued, Failed {print_hide=1; read_only=1} |
| grade | VARCHAR(140) | FK → employee_grade |
| overtime_step | VARCHAR(140) | one of: , Create, Submit |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (18) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| attendance_detail_html | HTML |  |
| select_payroll_period | Tab Break | Overview |
| account | Section Break | Payment Entry |
| accounting_dimensions_section | Section Break | Accounting Dimensions |
| dimension_col_break | Column Break |  |
| failure_details_section | Tab Break | Failure Details |
| section_break_41 | Section Break |  |
| column_break_5 | Column Break |  |
| column_break_21 | Column Break |  |
| section_break_24 | Section Break | Employee Details |
| section_break_26 | Section Break |  |
| column_break_35 | Column Break |  |
| column_break_13 | Column Break |  |
| accounting_dimensions_tab | Tab Break | Accounting & Payment |
| section_break_17 | Section Break | Filter Employees |
| employees_tab | Tab Break | Employees |
| section_break_cypo | Section Break |  |
| connections_tab | Tab Break | Connections |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_entry_name (name)
- INDEX ix_payroll_entry_company (name, company)
- INDEX ix_payroll_entry_branch (name, branch)
- INDEX ix_payroll_entry_department (name, department)
- INDEX ix_payroll_entry_designation (name, designation)
- INDEX ix_payroll_entry_cost_center (name, cost_center)
- INDEX ix_payroll_entry_project (name, project)
- INDEX ix_payroll_entry_payment_account (name, payment_account)
- INDEX ix_payroll_entry_amended_from (name, amended_from)
- INDEX ix_payroll_entry_bank_account (name, bank_account)
- INDEX ix_payroll_entry_currency (name, currency)
- INDEX ix_payroll_entry_payroll_payable_account (name, payroll_payable_account)
- INDEX ix_payroll_entry_grade (name, grade)

---

13.18 payroll_period

Description: Payroll Period — Payroll module document. Served by the `payroll` microservice. Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_period\payroll_period.py` (+ test file)
- class members (3): validate [ported], clear_cache [method (not ported)], validate_overlap [method (not ported)]
- module functions (3): get_payroll_period_days, get_payroll_period, get_period_factor

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/hr/payroll-period · `editable_grid`=1 · `icon`=calendar-range · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write |
|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| start_date | DATE NOT NULL | Start Date |
| end_date | DATE NOT NULL | End Date |
| periods | Table | Child rows → `payroll_period_date` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| section_break_5 | Section Break | Payroll Periods |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_period_name (name)
- INDEX ix_payroll_period_company (name, company)

---

13.19 payroll_settings

Description: Payroll Settings — Payroll module document. Served by the `payroll` microservice. Single (one-row settings) document. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_settings\payroll_settings.py` (+ test file)
- class members (4): validate [ported], validate_password_policy [method (not ported)], on_update [pending], toggle_rounded_total [method (not ported)]

Doc meta: `actions`=[] · `documentation`=https://docs.frappe.io/hr/payroll-settings · `document_type`=Other · `editable_grid`=1 · `icon`=settings · `index_web_pages_for_search`=1 · `issingle`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=ASC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | create | email | print | read | share | write |
|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager |  |  |  | 1 |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| payroll_based_on | VARCHAR(140) | one of: Leave, Attendance; default Leave |
| max_working_hours_against_timesheet | DECIMAL(18,6) | Max working hours against Timesheet {non_negative=1} |
| include_holidays_in_total_working_days | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, total no. of working days will include holidays, and this will reduce the value of Salary Per Day; default 0 |
| disable_rounded_total | TINYINT(1) NOT NULL DEFAULT 0 | If checked, hides and disables Rounded Total field in Salary Slips; default 0 |
| daily_wages_fraction_for_half_day | DECIMAL(18,6) | The fraction of daily wages to be paid for half-day attendance; default 0.5 {non_negative=1} |
| email_salary_slip_to_employee | TINYINT(1) NOT NULL DEFAULT 0 | Emails salary slip to employee based on preferred email selected in Employee; default 1 |
| encrypt_salary_slips_in_emails | TINYINT(1) NOT NULL DEFAULT 0 | The salary slip emailed to the employee will be password protected, the password will be generated based on the password policy.; default 0 {depends_on=eval: doc.email_salary_slip_to_employee == 1;} |
| password_policy | VARCHAR(140) | <b>Example:</b> SAL-{first_name}-{date_of_birth.year} <br>This will generate a password like SAL-Jane-1972 {depends_on=eval: doc.encrypt_salary_slips_in_emails == 1} |
| consider_unmarked_attendance_as | VARCHAR(140) | one of: Present, Absent {depends_on=eval:doc.payroll_based_on == 'Attendance'} |
| show_leave_balances_in_salary_slip | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| process_payroll_accounting_entry_based_on_employee | TINYINT(1) NOT NULL DEFAULT 0 | If checked, Payroll Payable will be booked against each employee; default 0 |
| consider_marked_attendance_on_holidays | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, deducts payment days for absent attendance on holidays. By default, holidays are considered as paid; default 0 {depends_on=include_holidays_in_total_working_days} |
| sender | VARCHAR(140) | FK → email_account {depends_on=eval:doc.email_salary_slip_to_employee} |
| sender_email | VARCHAR(140) | Sender Email {depends_on=eval:doc.sender; fetch_from=sender.email_id; read_only=1} |
| email_template | VARCHAR(140) | FK → email_template {depends_on=eval:doc.email_salary_slip_to_employee} |
| create_overtime_slip | TINYINT(1) NOT NULL DEFAULT 0 | If checked, overtime slip creation can be handled as part of payroll processing; default 0 |
| sender_copy | VARCHAR(140) | FK → email_account {depends_on=eval:doc.email_salary_slip_to_employee} |
| mandatory_benefit_application | TINYINT(1) NOT NULL DEFAULT 0 | If checked, flexible benefits are considered only if benefit application exists; default 0 |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (8) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| column_break_rnoq | Section Break | Salary Slip |
| email_section | Section Break | Email |
| working_days_section | Section Break | Working Days and Hours |
| column_break_gzpl | Column Break |  |
| other_settings_section | Section Break | Other Settings |
| column_break_zi9y | Column Break |  |
| column_break_iewr | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_settings_name (name)
- INDEX ix_payroll_settings_sender (name, sender)
- INDEX ix_payroll_settings_email_template (name, email_template)
- INDEX ix_payroll_settings_sender_copy (name, sender_copy)

---

13.20 retention_bonus

Description: Retention Bonus — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-RTB-.YYYY.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\retention_bonus\retention_bonus.py` (+ test file)
- class members (5): validate [ported], validate_company [method (not ported)], on_submit [pending], on_cancel [pending], get_additional_salary [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=HR-RTB-.YYYY.-.##### · `documentation`=https://docs.frappe.io/hr/retention-bonus · `editable_grid`=1 · `icon`=gem · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression (old style) · `search_fields`=employee_name · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (4 rows):

| Role | cancel | create | delete | email | export | print | read | report | share | submit | write |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  |  | 1 | 1 | 1 | 1 | 1 | 1 |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company |
| employee | VARCHAR(140) NOT NULL | FK → employee |
| bonus_payment_date | DATE NOT NULL | Bonus Payment Date |
| bonus_amount | DECIMAL(18,6) NOT NULL | Bonus Amount {non_negative=1} |
| amended_from | VARCHAR(140) | FK → retention_bonus {no_copy=1; print_hide=1; read_only=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| date_of_joining | VARCHAR(140) | Date of Joining {fetch_from=employee.date_of_joining; read_only=1} |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:(doc.docstatus==1 \|\| doc.employee); print_hide=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (4) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| column_break_12 | Column Break |  |
| employee_section | Section Break | Employee |
| bonus_section | Section Break | Bonus |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_retention_bonus_name (name)
- INDEX ix_retention_bonus_company (name, company)
- INDEX ix_retention_bonus_employee (name, employee)
- INDEX ix_retention_bonus_amended_from (name, amended_from)
- INDEX ix_retention_bonus_department (name, department)
- INDEX ix_retention_bonus_salary_component (name, salary_component)
- INDEX ix_retention_bonus_currency (name, currency)

---

13.21 salary_component

Description: Salary Component — Payroll module document. Served by the `payroll` microservice. Naming: field:salary_component. Ported controller: autoname, validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_component\salary_component.py` (+ test file)
- class members (10): before_validate [pending], validate [ported], on_update [pending], clear_cache [method (not ported)], validate_abbr [method (not ported)], validate_accounts [method (not ported)], validate_accrual_component [method (not ported)], valide_arrear_component [method (not ported)], get_structures_to_be_updated [method (not ported)], update_salary_structures [method (not ported)]

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=field:salary_component · `documentation`=https://docs.frappe.io/hr/salary-component · `document_type`=Setup · `editable_grid`=1 · `icon`=puzzle · `index_web_pages_for_search`=1 · `links`=[] · `naming_rule`=By fieldname · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (3 rows):

| Role | create | email | export | print | read | report | share | write | delete |
|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| Employee |  |  |  |  | 1 |  |  |  |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_component | VARCHAR(140) NOT NULL | unique |
| salary_component_abbr | VARCHAR(140) NOT NULL | Abbr {print_width=120px; width=120px} |
| type | VARCHAR(140) NOT NULL | one of: Earning, Deduction, Employer Contribution {in_standard_filter=1} |
| is_tax_applicable | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {depends_on=eval:doc.type == "Earning"} |
| depends_on_payment_days | TINYINT(1) NOT NULL DEFAULT 0 | default 1 {print_hide=1; read_only_depends_on=eval:doc.arrear_component && !doc.amount_based_on_formula} |
| do_not_include_in_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.type != "Employer Contribution"} |
| deduct_full_tax_on_selected_payroll_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.is_tax_applicable && doc.type=='Earning'} |
| disabled | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| description | TEXT | Description |
| statistical_component | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the value specified or calculated in this component will not contribute to the earnings or deductions. However, it's value can be referenced by other components that can be added or deducted. ; default 0 {depends_on=eval:doc.type != "Employer Contribution"} |
| is_flexible_benefit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.type != "Employer Contribution"} |
| max_benefit_amount | DECIMAL(18,6) | If greater than zero, this sets the maximum benefit amount assignable to any employee {depends_on=is_flexible_benefit; non_negative=1} |
| variable_based_on_taxable_salary | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the component will be considered as a tax component and the amount will be auto-calculated as per the configured income tax slabs; default 0 {depends_on=eval:doc.type == "Deduction"; search_index=1} |
| accounts | Table | Child rows → `salary_component_account` |
| condition | TEXT | Condition |
| amount_based_on_formula | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| formula | TEXT | Formula {depends_on=amount_based_on_formula} |
| amount | DECIMAL(18,6) | Amount {depends_on=eval:doc.amount_based_on_formula!==1; non_negative=1} |
| round_to_the_nearest_integer | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| exempted_from_income_tax | TINYINT(1) NOT NULL DEFAULT 0 | If checked, the full amount will be deducted from taxable income before calculating income tax without any declaration or proof submission.; default 0 {depends_on=eval:doc.type == "Deduction" && !doc.variable_based_on_taxable_salary} |
| is_income_tax_component | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the component will be considered in the Income Tax Deductions report; default 0 {depends_on=eval:doc.type == "Deduction"} |
| remove_if_zero_valued | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the component will not be displayed in the salary slip if the amount is zero; default 1 {depends_on=eval:!doc.statistical_component && doc.type != "Employer Contribution"} |
| do_not_include_in_accounts | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the amount will be excluded from accounting entries during Journal Entry creation.; default 0 {depends_on=eval:doc.do_not_include_in_total} |
| arrear_component | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, this component will be included in arrear calculations; default 0 {depends_on=eval:doc.type != "Employer Contribution"; read_only_depends_on=variable_based_on_taxable_salary} |
| accrual_component | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, this component allows to accrue amounts without adding them to earnings. The accrued balance is tracked in the Employee Benefit Ledger and can be paid out later as needed.; default 0 {depends_on=eval:doc.type=="Earning"; read_only_depends_on=eval:doc.is_flexible_benefit==1;} |
| payout_method | VARCHAR(140) | one of: , Accrue and payout at end of payroll period, Accrue per cycle, pay only on claim, Allow claim for full benefit amount {depends_on=is_flexible_benefit; mandatory_depends_on=is_flexible_benefit} |
| final_cycle_accrual_payout | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:(doc.is_flexible_benefit && doc.payout_method=="Accrue per cycle, pay only on claim")} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |
| column_break_9 | Column Break |  |
| section_break_5 | Section Break | Accounts |
| condition_and_formula | Section Break |  |
| column_break_28 | Column Break |  |
| help | HTML | Help |
| configure_component_tab | Tab Break | Condition & Formula |
| overview_tab | Tab Break | Overview |
| flexible_benefits_tab | Tab Break | Flexible Benefits |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_component_name (name)
- UNIQUE INDEX uq_salary_component_salary_component (salary_component)
- INDEX ix_salary_component_variable_based_on_taxable_salary_search (variable_based_on_taxable_salary)

---

13.22 salary_slip

Description: Salary Slip — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Ported controller: validate, onSubmit, onCancel.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_slip\salary_slip.py` (+ test file)
- class members (112): __init__ [method (not ported)], default_series [method (not ported)], autoname [pending], has_custom_naming_series [method (not ported)], joining_date [method (not ported)], relieving_date [method (not ported)], payroll_period [method (not ported)], actual_start_date [method (not ported)], actual_end_date [method (not ported)], validate [ported], check_salary_withholding [method (not ported)], set_net_total_in_words [method (not ported)], on_update [pending], on_submit [pending], update_payment_status_for_gratuity_and_leave_encashment [method (not ported)], create_benefits_ledger_entry [method (not ported)], on_cancel [pending], delete_unsent_emails [method (not ported)], publish_update [method (not ported)], on_trash [pending], get_status [method (not ported)], validate_dates [method (not ported)], is_rounding_total_disabled [method (not ported)], check_existing [method (not ported)], get_date_details [method (not ported)], get_emp_and_working_day_details [method (not ported)], set_time_sheet [method (not ported)], check_sal_struct [method (not ported)], add_timesheet_earning_component [method (not ported)], add_earning_for_hourly_wages [method (not ported)], get_working_days_details [method (not ported)], get_unmarked_days [method (not ported)], get_half_absent_days [method (not ported)], _get_days_outside_period [method (not ported)], _get_number_of_holidays [method (not ported)], _get_marked_attendance_days [method (not ported)], get_payment_days [method (not ported)], get_holidays_for_employee [method (not ported)], get_half_day_holidays_for_employee [method (not ported)], calculate_lwp_or_ppl_based_on_leave_application [method (not ported)], get_leave_type_map [method (not ported)], get_employee_attendance [method (not ported)], calculate_lwp_ppl_and_absent_days_based_on_attendance [method (not ported)], set_salary_structure_assignment [method (not ported)], calculate_net_pay [method (not ported)], apply_regional_deductions [method (not ported)], apply_regional_employer_contributions [method (not ported)], set_net_pay [method (not ported)], compute_taxable_earnings_for_year [method (not ported)], compute_current_and_future_taxable_earnings [method (not ported)], compute_income_tax_breakup [method (not ported)], compute_ctc [method (not ported)], compute_non_taxable_earnings [method (not ported)], get_future_period_non_taxable_earnings [method (not ported)], get_non_taxable_earnings_for_current_period [method (not ported)], compute_annual_deductions_before_tax_calculation [method (not ported)], get_amount_from_formula [method (not ported)], get_income_tax_deducted_till_date [method (not ported)], calculate_component_amounts [method (not ported)], _set_evaluated_components [method (not ported)], _get_ssa_doc [method (not ported)], add_structure_components [method (not ported)], add_structure_component [method (not ported)], get_full_cycle_amount [method (not ported)], get_data_for_eval [method (not ported)], eval_condition_and_formula [method (not ported)], add_employee_benefits [method (not ported)], add_current_period_employee_benefits [method (not ported)], get_current_period_employee_benefit_amounts [method (not ported)], _get_benefit_ledger_entries [method (not ported)], _get_benefit_amount_and_transaction_type [method (not ported)], _get_final_period_benefit_payout [method (not ported)], _get_claim_based_benefit_payout [method (not ported)], add_additional_salary_components [method (not ported)], add_tax_components [method (not ported)], get_tax_components [method (not ported)], _fetch_tax_components_by_company [method (not ported)], handle_additional_salary_tax_component [method (not ported)], update_component_row [method (not ported)], update_component_amount_based_on_payment_days [method (not ported)], set_precision_for_component_amounts [method (not ported)], calculate_variable_based_on_taxable_salary [method (not ported)], calculate_variable_tax [method (not ported)], get_income_tax_slabs [method (not ported)], get_taxable_earnings_for_prev_period [method (not ported)], get_opening_for [method (not ported)], get_salary_slip_details [method (not ported)], get_tax_paid_in_period [method (not ported)], get_taxable_earnings [method (not ported)], get_future_recurring_period [method (not ported)], get_future_recurring_additional_amount [method (not ported)], skip_payment_days_adjustment [method (not ported)], get_amount_based_on_payment_days [method (not ported)], get_total_exemption_amount [method (not ported)], get_income_form_other_sources [method (not ported)], get_component_totals [method (not ported)], email_salary_slip [method (not ported)], update_status [method (not ported)], set_status [method (not ported)], process_salary_structure [method (not ported)], pull_emp_details [method (not ported)], process_salary_based_on_working_days [method (not ported)], set_totals [method (not ported)], set_base_totals [method (not ported)], calculate_total_for_salary_slip_based_on_timesheet [method (not ported)], compute_year_to_date [method (not ported)], compute_month_to_date [method (not ported)], compute_component_wise_year_to_date [method (not ported)], get_year_to_date_period [method (not ported)], add_leave_balances [method (not ported)], on_discard [method (not ported)], __str__ [method (not ported)]
- whitelisted server methods (2): make_salary_slip_from_timesheet, enqueue_email_salary_slips
- module functions (11): get_benefits_details_parent, unlink_ref_doc_from_salary_slip, format_dates_in_system_format, generate_password_for_pdf, get_salary_component_data, get_payroll_payable_account, get_lwp_or_ppl_for_date_range, set_missing_values, verify_lwp_days_corrected, on_doctype_update, email_salary_slips

Doc meta: `actions`=[] · `allow_import`=1 · `documentation`=https://docs.frappe.io/hr/salary-slip · `document_type`=Setup · `icon`=receipt-text · `is_submittable`=1 · `links`=[] · `row_format`=Dynamic · `search_fields`=employee_name · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Red","title":"Draft"},{"color":"Blue","title":"Submitted"},{"color":"Gray","title":"Cancelled"},{"color":"Yellow","title":"Withheld"}] · `timeline_field`=employee · `title_field`=employee_name

Permissions (3 rows):

| Role | create | email | print | read | report | share | submit | write | amend | cancel | delete |
|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  | 1 | 1 |  |  |  |  |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| posting_date | DATE NOT NULL | default Today |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_global_search=1; in_standard_filter=1; oldfieldname=employee; oldfieldtype=Link; search_index=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; in_standard_filter=1; oldfieldname=department; oldfieldtype=Link; read_only=1} |
| designation | VARCHAR(140) | FK → designation {depends_on=eval:doc.designation; fetch_from=employee.designation; oldfieldname=designation; oldfieldtype=Link; read_only=1} |
| branch | VARCHAR(140) | FK → branch {fetch_from=employee.branch; in_standard_filter=1; oldfieldname=branch; oldfieldtype=Link; read_only=1} |
| status | VARCHAR(140) | one of: Draft, Submitted, Cancelled, Withheld {read_only=1} |
| journal_entry | VARCHAR(140) | FK → journal_entry |
| payroll_entry | VARCHAR(140) | FK → payroll_entry {read_only=1; search_index=1} |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company; in_standard_filter=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; ignore_user_permissions=1; print_hide=1} |
| salary_slip_based_on_timesheet | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {read_only=1} |
| start_date | DATE | Start Date {search_index=1} |
| end_date | DATE | End Date {search_index=1} |
| salary_structure | VARCHAR(140) NOT NULL | FK → salary_structure {in_standard_filter=1; read_only=1; search_index=1} |
| payroll_frequency | VARCHAR(140) | one of: , Monthly, Fortnightly, Bimonthly, Weekly, Daily |
| total_working_days | DECIMAL(18,6) NOT NULL | Working Days {oldfieldname=total_days_in_month; oldfieldtype=Int; read_only=1} |
| leave_without_pay | DECIMAL(18,6) | Leave Without Pay {oldfieldname=leave_without_pay; oldfieldtype=Currency} |
| payment_days | DECIMAL(18,6) NOT NULL | Payment Days {oldfieldname=payment_days; oldfieldtype=Float; read_only=1} |
| timesheets | Table | Child rows → `salary_slip_timesheet` |
| total_working_hours | DECIMAL(18,6) | Total Working Hours {print_hide_if_no_value=1} |
| hour_rate | DECIMAL(18,6) | Hour Rate {print_hide_if_no_value=1} |
| bank_name | VARCHAR(140) | Bank Name |
| bank_account_no | VARCHAR(140) | Bank Account No |
| deduct_tax_for_unsubmitted_tax_exemption_proof | TINYINT(1) NOT NULL DEFAULT 0 | default 0 |
| earnings | Table | Child rows → `salary_detail` {oldfieldname=earning_details; oldfieldtype=Table} |
| deductions | Table | Child rows → `salary_detail` {oldfieldname=deduction_details; oldfieldtype=Table} |
| gross_pay | DECIMAL(18,6) | Gross Pay {read_only=1} |
| net_pay | DECIMAL(18,6) | Net Pay {read_only=1} |
| rounded_total | DECIMAL(18,6) | Rounded Total {bold=1; read_only=1} |
| amended_from | VARCHAR(140) | FK → salary_slip {ignore_user_permissions=1; no_copy=1; oldfieldname=amended_from; oldfieldtype=Data; print_hide=1; read_only=1} |
| mode_of_payment | VARCHAR(140) | Mode Of Payment {read_only=1} |
| absent_days | DECIMAL(18,6) | Absent Days {read_only=1} |
| unmarked_days | DECIMAL(18,6) | Unmarked days |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:(doc.docstatus==1 \|\| doc.salary_structure); fetch_from=salary_structure.currency; print_hide=1; read_only=1} |
| total_deduction | DECIMAL(18,6) | Total Deduction {read_only=1} |
| total_in_words | VARCHAR(140) | Total in words {length=240; read_only=1} |
| base_hour_rate | DECIMAL(18,6) | Hour Rate (Company Currency) {print_hide_if_no_value=1} |
| base_gross_pay | DECIMAL(18,6) | Gross Pay (Company Currency) {read_only=1} |
| exchange_rate | DECIMAL(18,6) NOT NULL | default 1.0 {print_hide=1} |
| base_total_deduction | DECIMAL(18,6) | Total Deduction (Company Currency) {read_only=1} |
| base_net_pay | DECIMAL(18,6) | Net Pay (Company Currency) {read_only=1} |
| base_rounded_total | DECIMAL(18,6) | Rounded Total (Company Currency) {bold=1; read_only=1} |
| base_total_in_words | VARCHAR(140) | Total in words (Company Currency) {length=240; read_only=1} |
| year_to_date | DECIMAL(18,6) | Total salary booked for this employee from the beginning of the year (payroll period or fiscal year) up to the current salary slip's end date. {read_only=1} |
| month_to_date | DECIMAL(18,6) | Total salary booked for this employee from the beginning of the month up to the current salary slip's end date. {read_only=1} |
| base_year_to_date | DECIMAL(18,6) | Year To Date(Company Currency) {read_only=1} |
| base_month_to_date | DECIMAL(18,6) | Month To Date(Company Currency) {read_only=1} |
| leave_details | Table | Child rows → `salary_slip_leave` {read_only=1} |
| gross_year_to_date | DECIMAL(18,6) | Gross Year To Date {read_only=1} |
| base_gross_year_to_date | DECIMAL(18,6) | Gross Year To Date(Company Currency) {read_only=1} |
| ctc | DECIMAL(18,6) | CTC {read_only=1} |
| income_from_other_sources | DECIMAL(18,6) | Income from Other Sources {read_only=1} |
| total_earnings | DECIMAL(18,6) | Total Earnings {read_only=1} |
| non_taxable_earnings | DECIMAL(18,6) | Non Taxable Earnings {read_only=1} |
| deductions_before_tax_calculation | DECIMAL(18,6) | Deductions before tax calculation {read_only=1} |
| tax_exemption_declaration | DECIMAL(18,6) | Tax Exemption Declaration {read_only=1} |
| standard_tax_exemption_amount | DECIMAL(18,6) | Standard Tax Exemption Amount {read_only=1} |
| annual_taxable_amount | DECIMAL(18,6) | Annual Taxable Amount {read_only=1} |
| income_tax_deducted_till_date | DECIMAL(18,6) | Income Tax Deducted Till Date {read_only=1} |
| future_income_tax_deductions | DECIMAL(18,6) | Future Income Tax {read_only=1} |
| current_month_income_tax | DECIMAL(18,6) | Current Month Income Tax {read_only=1} |
| total_income_tax | DECIMAL(18,6) | Total Income Tax {read_only=1} |
| salary_withholding | VARCHAR(140) | FK → salary_withholding {no_copy=1; print_hide=1; read_only=1} |
| salary_withholding_cycle | VARCHAR(140) | Salary Withholding Cycle {no_copy=1; print_hide=1; read_only=1} |
| current_payroll_period | VARCHAR(140) | FK → payroll_period {read_only=1; search_index=1} |
| accrued_benefits | Table | Child rows → `employee_benefit_detail` {print_hide=1; read_only=1} |
| employer_contributions | Table | Child rows → `salary_detail` {print_hide=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (32) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| employee_name | Read Only | Employee Name |
| totals | Section Break | Totals |
| column_break_25 | Column Break |  |
| net_pay_info | Tab Break | Net Pay Info |
| section_break_55 | Section Break |  |
| column_break_18 | Column Break |  |
| section_break_75 | Tab Break | Bank Details |
| column_break_69 | Column Break |  |
| leave_details_section | Tab Break | Leaves |
| section_break_6 | Section Break | Employee Info |
| section_break_gsts | Section Break | Payroll Info |
| column_break_obdl | Column Break |  |
| column_break_ptcc | Column Break |  |
| section_break_gerh | Section Break |  |
| column_break_geio | Column Break |  |
| column_break_dqnd | Column Break |  |
| column_break_ieob | Column Break |  |
| column_break_ghjr | Column Break |  |
| income_tax_calculation_breakup_section | Tab Break | Income Tax Breakup |
| column_break_0rsw | Column Break |  |
| employee_and_payroll_tab | Tab Break | Details |
| column_break_35wb | Column Break |  |
| earnings_and_deductions_tab | Tab Break | Earnings & Deductions |
| payment_days_tab | Tab Break | Payment Days |
| column_break_k1jz | Column Break |  |
| column_break_wyhp | Column Break |  |
| timesheets_section | Section Break | Timesheet Details |
| help_section | Section Break |  |
| payment_days_calculation_help | HTML | Payment Days Calculation Help |
| earning_deduction_sb | Section Break |  |
| section_break_jgfy | Section Break |  |
| employer_contributions_section | Section Break | Employer Contributions |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_slip_name (name)
- INDEX ix_salary_slip_employee (name, employee)
- INDEX ix_salary_slip_employee_search (employee)
- INDEX ix_salary_slip_department (name, department)
- INDEX ix_salary_slip_designation (name, designation)
- INDEX ix_salary_slip_branch (name, branch)
- INDEX ix_salary_slip_journal_entry (name, journal_entry)
- INDEX ix_salary_slip_payroll_entry (name, payroll_entry)
- INDEX ix_salary_slip_payroll_entry_search (payroll_entry)
- INDEX ix_salary_slip_company (name, company)
- INDEX ix_salary_slip_letter_head (name, letter_head)
- INDEX ix_salary_slip_start_date_search (start_date)
- INDEX ix_salary_slip_end_date_search (end_date)
- INDEX ix_salary_slip_salary_structure (name, salary_structure)
- INDEX ix_salary_slip_salary_structure_search (salary_structure)
- INDEX ix_salary_slip_amended_from (name, amended_from)
- INDEX ix_salary_slip_currency (name, currency)
- INDEX ix_salary_slip_salary_withholding (name, salary_withholding)
- INDEX ix_salary_slip_current_payroll_period (name, current_payroll_period)
- INDEX ix_salary_slip_current_payroll_period_search (current_payroll_period)

---

13.23 salary_structure

Description: Salary Structure — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: Prompt. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_structure\salary_structure.py` (+ test file)
- class members (19): before_validate [pending], before_update_after_submit [pending], validate [ported], on_update [pending], on_update_after_submit [pending], validate_formula_setup [method (not ported)], set_missing_values [method (not ported)], validate_repeated_components [method (not ported)], validate_component_based_on_tax_slab [method (not ported)], calculate_totals [method (not ported)], validate_amount [method (not ported)], validate_payment_days_based_dependent_component [method (not ported)], get_component_abbreviations [method (not ported)], validate_timesheet_component [method (not ported)], sanitize_condition_and_formula_fields [method (not ported)], reset_condition_and_formula_fields [method (not ported)], get_employees [method (not ported)], assign_salary_structure [method (not ported)], postprocess [method (not ported)]
- whitelisted server methods (2): make_salary_slip, get_employees
- module functions (6): assign_salary_structure_for_employees, create_salary_structure_assignment, get_existing_assignments, _make_salary_slip, get_salary_component, validate_max_benefit_for_flexible_benefit

Doc meta: `actions`=[] · `allow_import`=1 · `allow_rename`=1 · `autoname`=Prompt · `documentation`=https://docs.frappe.io/hr/salary-structure · `document_type`=Document · `icon`=layout-list · `is_submittable`=1 · `links`=[] · `naming_rule`=Set by user · `row_format`=Dynamic · `show_name_in_global_search`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

Permissions (2 rows):

| Role | amend | cancel | create | delete | email | print | read | report | share | submit | write | export | import |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) NOT NULL | FK → company {remember_last_selected_value=1; search_index=1} |
| letter_head | VARCHAR(140) | FK → letter_head {allow_on_submit=1; fetch_from=company.default_letter_head; fetch_if_empty=1} |
| is_active | VARCHAR(140) NOT NULL | one of: , Yes, No; default Yes {allow_on_submit=1; in_standard_filter=1; oldfieldname=is_active; oldfieldtype=Select} |
| payroll_frequency | VARCHAR(140) | one of: , Monthly, Fortnightly, Bimonthly, Weekly, Daily; default Monthly {depends_on=eval:doc.salary_slip_based_on_timesheet == 0; search_index=1} |
| is_default | VARCHAR(140) | one of: Yes, No; default No {no_copy=1; print_hide=1; read_only=1} |
| salary_slip_based_on_timesheet | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {search_index=1} |
| salary_component | VARCHAR(140) | FK → salary_component; Salary Component for timesheet based payroll. |
| hour_rate | DECIMAL(18,6) | Hour Rate {non_negative=1} |
| leave_encashment_amount_per_day | DECIMAL(18,6) | Leave Encashment Amount Per Day {allow_on_submit=1; non_negative=1} |
| max_benefits | DECIMAL(18,6) | Max Benefits (Amount) {non_negative=1} |
| earnings | Table | Child rows → `salary_detail` {oldfieldname=earning_details; oldfieldtype=Table} |
| deductions | Table | Child rows → `salary_detail` {oldfieldname=deduction_details; oldfieldtype=Table} |
| employer_contributions | Table | Child rows → `salary_detail` |
| total_earning | DECIMAL(18,6) | Total Earning {read_only=1} |
| total_deduction | DECIMAL(18,6) | Total Deduction {read_only=1} |
| net_pay | DECIMAL(18,6) | Net Pay {read_only=1} |
| mode_of_payment | VARCHAR(140) | FK → mode_of_payment |
| payment_account | VARCHAR(140) | FK → account |
| amended_from | VARCHAR(140) | FK → salary_structure {no_copy=1; print_hide=1; read_only=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {search_index=1} |
| employee_benefits | Table | Child rows → `employee_benefit_detail` |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (10) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break1 | Column Break |  |
| time_sheet_earning_detail | Section Break |  |
| column_break_17 | Column Break |  |
| earning_deduction | Tab Break | Earnings & Deductions |
| net_pay_detail | Section Break | Simple |
| column_break2 | Column Break |  |
| account | Tab Break | Account |
| column_break_28 | Column Break |  |
| conditions_and_formula_variable_and_example | HTML | Conditions and Formula variable and example |
| column_break_besp | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_structure_name (name)
- INDEX ix_salary_structure_company (name, company)
- INDEX ix_salary_structure_company_search (company)
- INDEX ix_salary_structure_letter_head (name, letter_head)
- INDEX ix_salary_structure_payroll_frequency_search (payroll_frequency)
- INDEX ix_salary_structure_salary_slip_based_on_timesheet_search (salary_slip_based_on_timesheet)
- INDEX ix_salary_structure_salary_component (name, salary_component)
- INDEX ix_salary_structure_mode_of_payment (name, mode_of_payment)
- INDEX ix_salary_structure_payment_account (name, payment_account)
- INDEX ix_salary_structure_amended_from (name, amended_from)
- INDEX ix_salary_structure_currency (name, currency)
- INDEX ix_salary_structure_currency_search (currency)

---

13.24 salary_structure_assignment

Description: Salary Structure Assignment — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: HR-SSA-.YY.-.MM.-.#####. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_structure_assignment\salary_structure_assignment.py` (+ test file)
- class members (27): validate [ported], before_update_after_submit [pending], on_update_after_submit [pending], validate_ctc_unchanged [method (not ported)], validate_dates [method (not ported)], validate_employee_promotion [method (not ported)], validate_company [method (not ported)], validate_income_tax_slab [method (not ported)], set_payroll_payable_account [method (not ported)], validate_payroll_payable_account [method (not ported)], set_payroll_cost_centers [method (not ported)], get_payroll_cost_center [method (not ported)], validate_cost_centers [method (not ported)], validate_opening_entries [method (not ported)], warn_about_missing_opening_entries [method (not ported)], get_evaluated_components [method (not ported)], get_timesheet_config [method (not ported)], set_compensation [method (not ported)], set_base_from_ctc [method (not ported)], calculate_ctc_and_gross [method (not ported)], _evaluate_all_components [method (not ported)], apply_regional_ctc_components [method (not ported)], upsert_employer_contribution [method (not ported)], _get_component_eval_context [method (not ported)], _get_full_cycle_dates [method (not ported)], _evaluate_component_table [method (not ported)], are_opening_entries_required [method (not ported)]
- whitelisted server methods (2): get_employee_currency, get_compensation
- module functions (3): get_assigned_salary_structure, get_promotion_assignments, get_tax_component

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=HR-SSA-.YY.-.MM.-.##### · `documentation`=https://docs.frappe.io/hr/salary-structure-assignment · `editable_grid`=1 · `icon`=user-check · `is_submittable`=1 · `links`=[] · `naming_rule`=Expression · `row_format`=Dynamic · `search_fields`=employee_name, salary_structure · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `title_field`=employee_name · `track_changes`=1

Permissions (4 rows):

| Role | create | delete | email | export | print | read | report | share | write | amend | cancel | submit | select |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  |  |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR User | 1 |  | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |  | 1 |  |
| Employee |  |  |  |  |  | 1 |  |  |  |  |  |  | 1 |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_standard_filter=1; search_index=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; in_standard_filter=1; read_only=1} |
| designation | VARCHAR(140) | FK → designation {fetch_from=employee.designation; in_standard_filter=1; read_only=1} |
| salary_structure | VARCHAR(140) NOT NULL | FK → salary_structure {fetch_from=grade.default_salary_structure; fetch_if_empty=1; in_standard_filter=1; search_index=1} |
| from_date | DATE NOT NULL | From Date |
| company | VARCHAR(140) NOT NULL | FK → company {fetch_from=employee.company} |
| calculate_component_amount_from | VARCHAR(140) | one of: Base and Variable, CTC; default Base and Variable {depends_on=salary_structure} |
| base | DECIMAL(18,6) | Base {fetch_from=grade.default_base_pay; fetch_if_empty=1; non_negative=1; read_only_depends_on=eval:doc.calculate_component_amount_from=='CTC'} |
| annual_gross_earning | DECIMAL(18,6) | Annual Gross Earning {read_only=1} |
| ctc | DECIMAL(18,6) | Total Cost To Company (CTC) {allow_on_submit=1; mandatory_depends_on=eval:doc.calculate_component_amount_from=='CTC'; read_only_depends_on=eval:doc.docstatus!=0 \|\| doc.calculate_component_amount_from!='CTC'} |
| variable | DECIMAL(18,6) | Variable {non_negative=1} |
| amended_from | VARCHAR(140) | FK → salary_structure_assignment {no_copy=1; print_hide=1; read_only=1} |
| income_tax_slab | VARCHAR(140) | FK → income_tax_slab {depends_on=salary_structure} |
| employee_promotion | VARCHAR(140) | FK → employee_promotion {depends_on=employee_promotion; no_copy=1; read_only=1; search_index=1} |
| currency | VARCHAR(140) NOT NULL | FK → currency {depends_on=eval:(doc.docstatus==1 \|\| doc.salary_structure); fetch_from=salary_structure.currency; print_hide=1; read_only=1} |
| payroll_payable_account | VARCHAR(140) | FK → account {depends_on=employee} |
| payroll_cost_centers | Table | Child rows → `employee_cost_center` {allow_on_submit=1} |
| grade | VARCHAR(140) | FK → employee_grade {fetch_from=employee.grade; read_only=1} |
| tax_deducted_till_date | DECIMAL(18,6) | Tax Deducted Till Date {allow_on_submit=1; non_negative=1} |
| taxable_earnings_till_date | DECIMAL(18,6) | Taxable Earnings Till Date {allow_on_submit=1; non_negative=1} |
| employee_benefits | Table | Child rows → `employee_benefit_detail` |
| max_benefits | DECIMAL(18,6) | Maximum Benefit Amount {fetch_from=salary_structure.max_benefits; fetch_if_empty=1; non_negative=1} |
| leave_encashment_amount_per_day | DECIMAL(18,6) | Leave Encashment Amount Per Day {fetch_from=salary_structure.leave_encashment_amount_per_day; fetch_if_empty=1; non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (9) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_6 | Column Break |  |
| section_break_7 | Section Break | Base, Variable & Leave Encashment |
| column_break_9 | Column Break |  |
| section_break_17 | Section Break | Payroll Cost Centers |
| column_break_11 | Column Break |  |
| column_break_20 | Column Break |  |
| opening_balances_section | Section Break | Opening Balances |
| employee_benefits_section | Section Break | Employee Benefits |
| column_break_kjvm | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_structure_assignment_name (name)
- INDEX ix_salary_structure_assignment_employee (name, employee)
- INDEX ix_salary_structure_assignment_employee_search (employee)
- INDEX ix_salary_structure_assignment_department (name, department)
- INDEX ix_salary_structure_assignment_designation (name, designation)
- INDEX ix_salary_structure_assignment_salary_structure (name, salary_structure)
- INDEX ix_salary_structure_assignment_salary_structure_search (salary_structure)
- INDEX ix_salary_structure_assignment_company (name, company)
- INDEX ix_salary_structure_assignment_amended_from (name, amended_from)
- INDEX ix_salary_structure_assignment_income_tax_slab (name, income_tax_slab)
- INDEX ix_salary_structure_assignment_employee_promotion (name, employee_promotion)
- INDEX ix_salary_structure_assignment_employee_promotion_search (employee_promotion)
- INDEX ix_salary_structure_assignment_currency (name, currency)
- INDEX ix_salary_structure_assignment_payroll_payable_account (name, payroll_payable_account)
- INDEX ix_salary_structure_assignment_grade (name, grade)

---

13.25 salary_withholding

Description: Salary Withholding — Payroll module document. Served by the `payroll` microservice. Submittable document — draft (0) → submitted (1) → cancelled (2). Naming: format:SAL-WTH-{#####}. Ported controller: validate.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_withholding\salary_withholding.py` (+ test file)
- class members (7): validate [ported], validate_duplicate_record [method (not ported)], set_status [method (not ported)], set_withholding_cycles_and_to_date [method (not ported)], get_cycle_end_date [method (not ported)], get_frequency_kwargs [method (not ported)], on_discard [method (not ported)]
- whitelisted server methods (1): get_payroll_frequency
- module functions (4): link_bank_entry_in_salary_withholdings, update_salary_withholding_payment_status, _update_payment_status_in_payroll, _update_salary_withholdings

Doc meta: `actions`=[] · `allow_import`=1 · `autoname`=format:SAL-WTH-{#####} · `icon`=hand · `index_web_pages_for_search`=1 · `is_submittable`=1 · `links`=[{"link_doctype":"Salary Slip","link_fieldname":"salary_withholding"}] · `naming_rule`=Expression · `sort_field`=creation · `sort_order`=DESC · `states`=[{"color":"Red","title":"Draft"},{"color":"Yellow","title":"Withheld"},{"color":"Green","title":"Released"},{"color":"Red","title":"Cancelled"}] · `title_field`=employee_name

Permissions (3 rows):

| Role | create | delete | email | export | print | read | report | share | submit | write | cancel |
|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |  |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Employee |  |  |  | 1 | 1 | 1 | 1 | 1 |  |  |  |

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) NOT NULL | FK → employee {in_standard_filter=1; search_index=1} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| company | VARCHAR(140) | FK → company {fetch_from=employee.company; read_only=1} |
| payroll_frequency | VARCHAR(140) | one of: , Monthly, Fortnightly, Bimonthly, Weekly, Daily {in_standard_filter=1; read_only=1} |
| number_of_withholding_cycles | INT NOT NULL | Number of Withholding Cycles {non_negative=1} |
| posting_date | DATE NOT NULL | default Today |
| from_date | DATE NOT NULL | From Date |
| to_date | DATE NOT NULL | To Date {read_only=1} |
| date_of_joining | DATE | Date of Joining {fetch_from=employee.date_of_joining; read_only=1} |
| relieving_date | DATE | Relieving Date {fetch_from=employee.relieving_date; read_only=1} |
| reason_for_withholding_salary | TEXT | Reason for Withholding Salary |
| cycles | Table | Child rows → `salary_withholding_cycle` {read_only=1} |
| amended_from | VARCHAR(140) | FK → salary_withholding {no_copy=1; print_hide=1; read_only=1; search_index=1} |
| status | VARCHAR(140) | one of: , Draft, Withheld, Released, Cancelled; default Draft {in_standard_filter=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| section_break_fwuv | Section Break |  |
| column_break_hbju | Column Break |  |
| column_break_rhlv | Column Break |  |
| exit_details_section | Section Break | Exit Details |
| column_break_qlwx | Column Break |  |
| section_break_xeyl | Section Break |  |
| reason_section | Section Break | Reason |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_withholding_name (name)
- INDEX ix_salary_withholding_employee (name, employee)
- INDEX ix_salary_withholding_employee_search (employee)
- INDEX ix_salary_withholding_company (name, company)
- INDEX ix_salary_withholding_amended_from (name, amended_from)
- INDEX ix_salary_withholding_amended_from_search (amended_from)

---

## Child Tables

13.26 arrear_salary_slip_detail

Description: Arrear Salary Slip Detail — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\arrear_salary_slip_detail\arrear_salary_slip_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_slip | VARCHAR(140) NOT NULL | FK → salary_slip {read_only=1; search_index=1} |
| arrear_type | VARCHAR(140) NOT NULL | one of: Earning, Deduction, Accrual {read_only=1} |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component {read_only=1} |
| amount | DECIMAL(18,6) | Amount {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_arrear_salary_slip_detail_name (name)
- INDEX ix_arrear_salary_slip_detail_salary_slip (name, salary_slip)
- INDEX ix_arrear_salary_slip_detail_salary_slip_search (salary_slip)
- INDEX ix_arrear_salary_slip_detail_salary_component (name, salary_component)

---

13.27 employee_benefit_application_detail

Description: Employee Benefit Application Detail — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_benefit_application_detail\employee_benefit_application_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| max_benefit_amount | DECIMAL(18,6) NOT NULL | Max Benefit Amount {read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Amount {non_negative=1} |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_benefit_application_detail_name (name)
- INDEX ix_employee_benefit_application_detail_salary_component (name, salary_component)

---

13.28 employee_benefit_detail

Description: Employee Benefit Detail — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_benefit_detail\employee_benefit_detail.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component {link_filters=[["Salary Component","type","=","Earning"],["Salary Component","is_flexible_benefit","=",1]]} |
| amount | DECIMAL(18,6) NOT NULL | Benefit Amount {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_wdrt | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_benefit_detail_name (name)
- INDEX ix_employee_benefit_detail_salary_component (name, salary_component)

---

13.29 employee_cost_center

Description: Employee Cost Center — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_cost_center\employee_cost_center.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| cost_center | VARCHAR(140) NOT NULL | FK → cost_center {allow_on_submit=1} |
| percentage | INT NOT NULL | Percentage (%) {allow_on_submit=1; non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_cost_center_name (name)
- INDEX ix_employee_cost_center_cost_center (name, cost_center)

---

13.30 employee_tax_exemption_declaration_category

Description: Employee Tax Exemption Declaration Category — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_tax_exemption_declaration_category\employee_tax_exemption_declaration_category.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| exemption_sub_category | VARCHAR(140) NOT NULL | FK → employee_tax_exemption_sub_category |
| exemption_category | VARCHAR(140) NOT NULL | FK → employee_tax_exemption_category {fetch_from=exemption_sub_category.exemption_category; read_only=1} |
| max_amount | DECIMAL(18,6) NOT NULL | Maximum Exempted Amount {fetch_from=exemption_sub_category.max_amount; read_only=1} |
| amount | DECIMAL(18,6) NOT NULL | Declared Amount {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_tax_exemption_declaration_category_name (name)
- INDEX ix_employee_tax_exemption_declaration_category_exemption_sub_category (name, exemption_sub_category)
- INDEX ix_employee_tax_exemption_declaration_category_exemption_category (name, exemption_category)

---

13.31 employee_tax_exemption_proof_submission_detail

Description: Employee Tax Exemption Proof Submission Detail — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\employee_tax_exemption_proof_submission_detail\employee_tax_exemption_proof_submission_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| exemption_sub_category | VARCHAR(140) NOT NULL | FK → employee_tax_exemption_sub_category {columns=2} |
| max_amount | DECIMAL(18,6) NOT NULL | Maximum Exemption Amount {columns=2; fetch_from=exemption_sub_category.max_amount; read_only=1} |
| type_of_proof | VARCHAR(140) NOT NULL | Type of Proof {columns=1} |
| amount | DECIMAL(18,6) | Actual Amount {columns=2; non_negative=1} |
| attach_proof | VARCHAR(500) | Attach Proof {columns=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| exemption_category | Read Only | Exemption Category |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_employee_tax_exemption_proof_submission_detail_name (name)
- INDEX ix_employee_tax_exemption_proof_submission_detail_exemption_sub_category (name, exemption_sub_category)

---

13.32 gratuity_applicable_component

Description: Gratuity Applicable Component — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\gratuity_applicable_component\gratuity_applicable_component.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_gratuity_applicable_component_name (name)
- INDEX ix_gratuity_applicable_component_salary_component (name, salary_component)

---

13.33 gratuity_rule_slab

Description: Gratuity Rule Slab — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\gratuity_rule_slab\gratuity_rule_slab.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| fraction_of_applicable_earnings | DECIMAL(18,6) NOT NULL | Fraction of Applicable Earnings  {non_negative=1} |
| from_year | INT NOT NULL | default 0 {read_only=1} |
| to_year | INT NOT NULL | default 0 {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_gratuity_rule_slab_name (name)

---

13.34 income_tax_slab_other_charges

Description: Income Tax Slab Other Charges — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\income_tax_slab_other_charges\income_tax_slab_other_charges.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| description | VARCHAR(140) NOT NULL | Description {columns=4} |
| percent | DECIMAL(18,6) NOT NULL | Percent {columns=2; non_negative=1} |
| min_taxable_income | DECIMAL(18,6) | Min Taxable Income {columns=2; non_negative=1} |
| max_taxable_income | DECIMAL(18,6) | Max Taxable Income {columns=2; non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (3) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_2 | Column Break |  |
| conditions_section | Section Break | Conditions |
| column_break_7 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_income_tax_slab_other_charges_name (name)

---

13.35 payroll_correction_child

Description: Payroll Correction Child — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_correction_child\payroll_correction_child.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `grid_page_length`=50 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `row_format`=Dynamic · `sort_field`=modified · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component |
| amount | DECIMAL(18,6) NOT NULL | Amount {non_negative=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_correction_child_name (name)
- INDEX ix_payroll_correction_child_salary_component (name, salary_component)

---

13.36 payroll_employee_detail

Description: Payroll Employee Detail — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_employee_detail\payroll_employee_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `read_only`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| employee | VARCHAR(140) | FK → employee {columns=2} |
| employee_name | VARCHAR(140) | Employee Name {fetch_from=employee.employee_name; read_only=1} |
| department | VARCHAR(140) | FK → department {fetch_from=employee.department; read_only=1} |
| designation | VARCHAR(140) | Designation {fetch_from=employee.designation; read_only=1} |
| is_salary_withheld | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_employee_detail_name (name)
- INDEX ix_payroll_employee_detail_employee (name, employee)
- INDEX ix_payroll_employee_detail_department (name, department)

---

13.37 payroll_period_date

Description: Payroll Period Date — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\payroll_period_date\payroll_period_date.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| start_date | DATE NOT NULL | Start Date |
| end_date | DATE NOT NULL | End Date |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_payroll_period_date_name (name)

---

13.38 salary_component_account

Description: Salary Component Account — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_component_account\salary_component_account.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| company | VARCHAR(140) | FK → company |
| account | VARCHAR(140) | FK → account; Default Bank / Cash account will be automatically updated in Salary Journal Entry when this mode is selected. |
| liability_account | VARCHAR(140) | FK → account; Liability account credited for employer contributions. Applicable only for Employer Contribution components, where Account is debited as the expense. {depends_on=eval:parent.type == "Employer Contribution"} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_component_account_name (name)
- INDEX ix_salary_component_account_company (name, company)
- INDEX ix_salary_component_account_account (name, account)
- INDEX ix_salary_component_account_liability_account (name, liability_account)

---

13.39 salary_detail

Description: Salary Detail — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_detail\salary_detail.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `row_format`=Dynamic · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| salary_component | VARCHAR(140) NOT NULL | FK → salary_component {columns=2; search_index=1} |
| abbr | VARCHAR(140) | Abbr {columns=1; depends_on=eval:doc.parenttype=='Salary Structure'; fetch_from=salary_component.salary_component_abbr; print_hide=1; read_only=1} |
| statistical_component | TINYINT(1) NOT NULL DEFAULT 0 | If selected, the value specified or calculated in this component will not contribute to the earnings or deductions. However, it's value can be referenced by other components that can be added or deducted. ; default 0 {fetch_from=salary_component.statistical_component} |
| is_tax_applicable | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parentfield=='earnings'; fetch_from=salary_component.is_tax_applicable; print_hide=1; read_only=1; search_index=1} |
| is_flexible_benefit | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parentfield=='earnings'; fetch_from=salary_component.is_flexible_benefit; print_hide=1; read_only=1} |
| variable_based_on_taxable_salary | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parentfield=='deductions'; fetch_from=salary_component.variable_based_on_taxable_salary; print_hide=1; read_only=1; search_index=1} |
| depends_on_payment_days | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=salary_component.depends_on_payment_days; print_hide=1; read_only=1} |
| deduct_full_tax_on_selected_payroll_date | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {print_hide=1; read_only=1} |
| condition | TEXT | Condition {allow_on_submit=1; depends_on=eval:doc.parenttype=='Salary Structure'} |
| amount_based_on_formula | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parenttype=='Salary Structure'} |
| formula | TEXT | Formula {allow_on_submit=1; depends_on=eval:doc.amount_based_on_formula!==0 && doc.parenttype==='Salary Structure'} |
| amount | DECIMAL(18,6) | Amount {depends_on=eval:doc.amount_based_on_formula!==1 \|\| doc.parenttype==='Salary Slip'} |
| do_not_include_in_total | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=salary_component.do_not_include_in_total} |
| default_amount | DECIMAL(18,6) | Default Amount {depends_on=eval:doc.parenttype=='Salary Structure'; print_hide=1} |
| additional_amount | DECIMAL(18,6) | Additional Amount {no_copy=1; print_hide=1; read_only=1} |
| tax_on_flexible_benefit | DECIMAL(18,6) | Tax on flexible benefit {depends_on=eval:doc.parenttype=='Salary Slip' && doc.parentfield=='deductions' && doc.variable_based_on_taxable_salary == 1; read_only=1} |
| tax_on_additional_salary | DECIMAL(18,6) | Tax on additional salary {depends_on=eval:doc.parenttype=='Salary Slip' && doc.parentfield=='deductions' && doc.variable_based_on_taxable_salary == 1; read_only=1} |
| additional_salary | VARCHAR(140) | FK → additional_salary {read_only=1} |
| exempted_from_income_tax | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parentfield=='deductions'; fetch_from=salary_component.exempted_from_income_tax; read_only=1; search_index=1} |
| year_to_date | DECIMAL(18,6) | Total salary booked against this component for this employee from the beginning of the year (payroll period or fiscal year) up to the current salary slip's end date. {read_only=1} |
| is_recurring_additional_salary | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {depends_on=eval:doc.parenttype=='Salary Slip' && doc.additional_salary; read_only=1} |
| do_not_include_in_accounts | TINYINT(1) NOT NULL DEFAULT 0 | If enabled, the amount will be excluded from accounting entries during Journal Entry creation.; default 0 {depends_on=eval:doc.do_not_include_in_total; fetch_from=salary_component.do_not_include_in_accounts} |
| accrual_component | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {fetch_from=salary_component.accrual_component; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (7) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_3 | Column Break |  |
| section_break_2 | Section Break | Condition and formula |
| section_break_5 | Section Break | Component properties and references  |
| column_break_11 | Column Break |  |
| section_break_19 | Section Break |  |
| column_break_18 | Column Break |  |
| column_break_24 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_detail_name (name)
- INDEX ix_salary_detail_salary_component (name, salary_component)
- INDEX ix_salary_detail_salary_component_search (salary_component)
- INDEX ix_salary_detail_is_tax_applicable_search (is_tax_applicable)
- INDEX ix_salary_detail_variable_based_on_taxable_salary_search (variable_based_on_taxable_salary)
- INDEX ix_salary_detail_additional_salary (name, additional_salary)
- INDEX ix_salary_detail_exempted_from_income_tax_search (exempted_from_income_tax)

---

13.40 salary_slip_leave

Description: Salary Slip Leave — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_slip_leave\salary_slip_leave.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| leave_type | VARCHAR(140) | FK → leave_type {no_copy=1; read_only=1} |
| total_allocated_leaves | DECIMAL(18,6) | Total Allocated Leave(s) {no_copy=1; read_only=1} |
| expired_leaves | DECIMAL(18,6) | Expired Leave(s) {no_copy=1; read_only=1} |
| used_leaves | DECIMAL(18,6) | Used Leave(s) {no_copy=1; read_only=1} |
| pending_leaves | DECIMAL(18,6) | Leave(s) Pending Approval {no_copy=1; read_only=1} |
| available_leaves | DECIMAL(18,6) | Available Leave(s) {no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_slip_leave_name (name)
- INDEX ix_salary_slip_leave_leave_type (name, leave_type)

---

13.41 salary_slip_loan

Description: Salary Slip Loan — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_slip_loan\salary_slip_loan.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=modified · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| loan | VARCHAR(140) NOT NULL | FK → loan {read_only=1} |
| loan_account | VARCHAR(140) | FK → account {read_only=1} |
| interest_income_account | VARCHAR(140) | FK → account {read_only=1} |
| principal_amount | DECIMAL(18,6) | Principal Amount {read_only=1} |
| interest_amount | DECIMAL(18,6) | Interest Amount {read_only=1} |
| total_payment | DECIMAL(18,6) | Total Payment |
| loan_repayment_entry | VARCHAR(140) | FK → loan_repayment {no_copy=1; read_only=1} |
| loan_product | VARCHAR(140) | FK → loan_product {fetch_from=loan.loan_product; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (1) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_4 | Column Break |  |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_slip_loan_name (name)
- INDEX ix_salary_slip_loan_loan (name, loan)
- INDEX ix_salary_slip_loan_loan_account (name, loan_account)
- INDEX ix_salary_slip_loan_interest_income_account (name, interest_income_account)
- INDEX ix_salary_slip_loan_loan_repayment_entry (name, loan_repayment_entry)
- INDEX ix_salary_slip_loan_loan_product (name, loan_product)

---

13.42 salary_slip_timesheet

Description: Salary Slip Timesheet — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_slip_timesheet\salary_slip_timesheet.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| time_sheet | VARCHAR(140) NOT NULL | FK → timesheet |
| working_hours | DECIMAL(18,6) | Working Hours {fetch_from=time_sheet.total_hours; no_copy=1; read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_slip_timesheet_name (name)
- INDEX ix_salary_slip_timesheet_time_sheet (name, time_sheet)

---

13.43 salary_withholding_cycle

Description: Salary Withholding Cycle — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\salary_withholding_cycle\salary_withholding_cycle.py`

Doc meta: `actions`=[] · `allow_rename`=1 · `editable_grid`=1 · `index_web_pages_for_search`=1 · `istable`=1 · `links`=[] · `sort_field`=creation · `sort_order`=DESC · `states`=[]

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| from_date | DATE NOT NULL | From Date {columns=2} |
| to_date | DATE NOT NULL | To Date {columns=2} |
| is_salary_released | TINYINT(1) NOT NULL DEFAULT 0 | default 0 {columns=2; no_copy=1; read_only=1} |
| journal_entry | VARCHAR(140) | FK → journal_entry {read_only=1} |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_salary_withholding_cycle_name (name)
- INDEX ix_salary_withholding_cycle_journal_entry (name, journal_entry)

---

13.44 taxable_salary_slab

Description: Taxable Salary Slab — child table rows embedded in parent documents. Served by the `payroll` microservice.

Sensitivity: Internal

Python source: `hrms\hrms\payroll\doctype\taxable_salary_slab\taxable_salary_slab.py`

Doc meta: `actions`=[] · `editable_grid`=1 · `istable`=1 · `links`=[] · `quick_entry`=1 · `sort_field`=creation · `sort_order`=DESC · `states`=[] · `track_changes`=1

| Field | Type | Description |
|---|---|---|
| row_id | CHAR(36) NOT NULL | Surrogate key |
| name | VARCHAR(140) NOT NULL | Business key — all references point here |
| from_amount | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1} |
| to_amount | DECIMAL(18,6) | To Amount {non_negative=1} |
| percent_deduction | DECIMAL(18,6) NOT NULL | default 0 {non_negative=1} |
| condition | TEXT | Condition |
| owner | VARCHAR(140) | User who created the record |
| creation | DATETIME(6) | Creation timestamp |
| modified | DATETIME(6) | Last update timestamp |
| modified_by | VARCHAR(140) | User who last updated the record |
| idx | INT NOT NULL DEFAULT 0 | Row ordering index |

Layout elements (2) — UI structure, not stored columns:

| Field | Type | Label / Options |
|---|---|---|
| column_break_5 | Column Break |  |
| html_6 | HTML | <h4>Condition Examples</h4> <ol> <li>Applying tax if employee born between 31-12-1937 and 01-01-1958 (Employees aged 60 to 80)<br> <code>Condition: date_of_birth&gt;date(1937, 12, 31) and date_of_birth&lt;date(1958, 01, 01)</code></li><br><li>Applying tax by employee gender<br> <code>Condition: gender=="Male"</code></li><br> <li>Applying tax by Salary Component<br> <code>Condition: base &gt; 10000</code></li></ol> |

Indexes:
- PRIMARY KEY (row_id)
- UNIQUE INDEX uk_taxable_salary_slab_name (name)

---
