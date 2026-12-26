# Module 13: Payroll

**44 DocTypes** — 25 standalone, 19 child tables.

## Functional Requirements

Payroll processing: salary structures + components + assignments, salary slips (earnings/deductions, tax, loans), payroll entries (bulk slip generation), payroll periods + corrections + settings, additional salary, incentives, retention bonuses, arrears, withholdings, benefits (applications, claims, ledger), tax exemption (categories, declarations, proofs, other income), income tax slabs, gratuities + rules.

## DocTypes

| DocType | Type | Naming | Service | Controller |
|---|---|---|---|---|
| Additional Salary | submittable | `naming_series:` | payroll | ✓ |
| Arrear | submittable | `format:{Arrear}/{employee}/{#####}` | payroll | ✓ |
| Arrear Salary Slip Detail | child | `auto` | payroll | — |
| Bulk Salary Structure Assignment | single | `auto` | payroll | ✓ |
| Employee Benefit Application | submittable | `HR-BEN-APP-.YY.-.MM.-.#####` | payroll | ✓ |
| Employee Benefit Application Detail | child | `auto` | payroll | — |
| Employee Benefit Claim | submittable | `HR-BEN-CLM-.YY.-.MM.-.#####` | payroll | ✓ |
| Employee Benefit Detail | child | `auto` | payroll | — |
| Employee Benefit Ledger | doc | `auto` | payroll | ✓ |
| Employee Cost Center | child | `auto` | payroll | — |
| Employee Incentive | submittable | `HR-EINV-.YY.-.MM.-.#####` | payroll | ✓ |
| Employee Other Income | submittable | `HR-INCOME-.######` | payroll | ✓ |
| Employee Tax Exemption Category | doc | `Prompt` | payroll | ✓ |
| Employee Tax Exemption Declaration | submittable | `HR-TAX-DEC-.YYYY.-.#####` | payroll | ✓ |
| Employee Tax Exemption Declaration Category | child | `auto` | payroll | — |
| Employee Tax Exemption Proof Submission | submittable | `HR-TAX-PRF-.YYYY.-.#####` | payroll | ✓ |
| Employee Tax Exemption Proof Submission Detail | child | `auto` | payroll | — |
| Employee Tax Exemption Sub Category | doc | `Prompt` | payroll | ✓ |
| Gratuity | submittable | `HR-GRA-PAY-.#####` | payroll | ✓ |
| Gratuity Applicable Component | child | `auto` | payroll | — |
| Gratuity Rule | doc | `Prompt` | payroll | ✓ |
| Gratuity Rule Slab | child | `auto` | payroll | — |
| Income Tax Slab | submittable | `Prompt` | payroll | ✓ |
| Income Tax Slab Other Charges | child | `auto` | payroll | — |
| Payroll Correction | submittable | `format:PAYCORR-{payroll_period}-{#####}` | payroll | ✓ |
| Payroll Correction Child | child | `auto` | payroll | — |
| Payroll Employee Detail | child | `auto` | payroll | — |
| Payroll Entry | submittable | `HR-PRUN-.YYYY.-.#####` | payroll | ✓ |
| Payroll Period | doc | `Prompt` | payroll | ✓ |
| Payroll Period Date | child | `auto` | payroll | — |
| Payroll Settings | single | `auto` | payroll | ✓ |
| Retention Bonus | submittable | `HR-RTB-.YYYY.-.#####` | payroll | ✓ |
| Salary Component | doc | `field:salary_component` | payroll | ✓ |
| Salary Component Account | child | `auto` | payroll | — |
| Salary Detail | child | `auto` | payroll | — |
| Salary Slip | submittable | `auto` | payroll | ✓ |
| Salary Slip Leave | child | `auto` | payroll | — |
| Salary Slip Loan | child | `auto` | payroll | — |
| Salary Slip Timesheet | child | `auto` | payroll | — |
| Salary Structure | submittable | `Prompt` | payroll | ✓ |
| Salary Structure Assignment | submittable | `HR-SSA-.YY.-.MM.-.#####` | payroll | ✓ |
| Salary Withholding | submittable | `format:SAL-WTH-{#####}` | payroll | ✓ |
| Salary Withholding Cycle | child | `auto` | payroll | — |
| Taxable Salary Slab | child | `auto` | payroll | — |

---

### Additional Salary

*standalone · submittable · tracked · naming:By "Naming Series" field — module Payroll, service `payroll`*
- **Naming:** `naming_series:`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `naming_series` | Series | Select | HR-ADS-.YY.-.MM.- | ✓ |  |  |  |  |  |
| 2 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 3 | `salary_component` | Salary Component | Link | Salary Component | ✓ |  | ✓ |  |  |  |
| 4 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 5 | `overwrite_salary_structure_amount` | Overwrite Salary Structure Amount | Check |  |  | 1 |  |  |  |  |
| 6 | `deduct_full_tax_on_selected_payroll_date` | Deduct Full Tax on Selected Payroll Date | Check |  |  | 0 |  |  |  |  |
| 7 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 8 | `payroll_date` | Payroll Date | Date |  |  |  | ✓ |  |  | The date on which Salary Component with Amount will contribute for Earnings/Deduction in Salary Slip.  |
| 9 | `employee_name` | Employee Name | Data |  |  |  | ✓ |  |  |  |
| 10 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 11 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 12 | `type` | Salary Component Type | Data |  |  |  |  |  |  |  |
| 13 | `amended_from` | Amended From | Link | Additional Salary |  |  |  |  |  |  |
| 14 | `is_recurring` | Is Recurring | Check |  |  | 0 |  |  |  |  |
| 15 | `from_date` | From Date | Date |  |  |  |  |  |  |  |
| 16 | `to_date` | To Date | Date |  |  |  |  |  |  |  |
| 17 | `ref_doctype` | Reference Document Type | Link | DocType |  |  |  |  |  |  |
| 18 | `ref_docname` | Reference Document | Dynamic Link | ref_doctype |  |  |  |  |  |  |
| 19 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 20 | `salary_details_section` | Salary | Section Break |  |  |  |  |  |  |  |
| 21 | `properties_and_references_section` | References | Section Break |  |  |  |  |  |  |  |
| 22 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/additional_salary.js`): hooks [validate]

### Arrear

*standalone · submittable · naming:Expression — module Payroll, service `payroll`*
- **Naming:** `format:{Arrear}/{employee}/{#####}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_ubws` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `amended_from` | Amended From | Link | Arrear |  |  |  |  |  |  |
| 3 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 4 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 5 | `column_break_itzd` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 7 | `payroll_period` | Payroll Period | Link | Payroll Period | ✓ |  |  |  |  |  |
| 8 | `payroll_date` | Payroll Date | Date |  | ✓ |  |  |  |  |  |
| 9 | `arrear_start_date` | Arrear Start Date | Date |  | ✓ |  |  |  |  |  Salary slips starting on or after this date will be considered for arrear calculations |
| 10 | `salary_structure` | Salary Structure | Link | Salary Structure | ✓ |  |  |  |  |  |
| 11 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 12 | `section_break_zegb` |  | Section Break |  |  |  |  |  |  |  |
| 13 | `earning_arrears` | Earning Arrears | Table | Payroll Correction Child |  |  |  |  |  |  |
| 14 | `deduction_arrears` | Deduction Arrears | Table | Payroll Correction Child |  |  |  |  |  |  |
| 15 | `accrual_arrears` | Accrual Arrears | Table | Payroll Correction Child |  |  |  |  |  |  |
| 16 | `arrears_tab` | Arrears | Tab Break |  |  |  |  |  |  |  |
| 17 | `salary_slip_arrears_section` | Salary Slip Breakup | Section Break |  |  |  |  |  |  |  |
| 18 | `salary_slip_arrears` | Salary Slip Arrears | Table | Arrear Salary Slip Detail |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/arrear.js`): hooks [validate]

### Bulk Salary Structure Assignment

*standalone · single — module Payroll, service `payroll`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `set_assignment_details_section` | Set Assignment Details | Section Break |  |  |  |  |  |  |  |
| 2 | `salary_structure` | Salary Structure | Link | Salary Structure | ✓ |  | ✓ |  |  |  |
| 3 | `from_date` | From Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `income_tax_slab` | Income Tax Slab | Link | Income Tax Slab |  |  |  |  |  |  |
| 5 | `column_break_rsep` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `payroll_payable_account` | Payroll Payable Account | Link | Account |  |  |  |  |  |  |
| 7 | `branch` | Branch | Link | Branch |  |  |  |  |  |  |
| 8 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 9 | `column_break_jcpq` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `designation` | Designation | Link | Designation |  |  |  |  |  |  |
| 11 | `advanced_filters_section` | Advanced Filters | Section Break |  |  |  |  |  |  |  |
| 12 | `filter_list` | Filter List | HTML |  |  |  |  |  |  |  |
| 13 | `select_employees_section` | Select Employees | Section Break |  |  |  |  |  |  |  |
| 14 | `employees_html` | Employees HTML | HTML |  |  |  |  |  |  |  |
| 15 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 16 | `employment_type` | Employment Type | Link | Employment Type |  |  |  |  |  |  |
| 17 | `grade` | Employee Grade | Link | Employee Grade |  |  |  |  |  |  |
| 18 | `quick_filters_section` | Quick Filters | Section Break |  |  |  |  |  |  |  |
| 19 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/bulk_salary_structure_assignment.js`): hooks [validate, onSubmit]

### Employee Benefit Application

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-BEN-APP-.YY.-.MM.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 3 | `max_benefits` | Max Benefits (Yearly) | Currency | currency |  |  |  |  |  |  |
| 4 | `remaining_benefit` | Remaining Benefits (Yearly) | Currency | currency |  |  |  |  |  |  |
| 5 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `date` | Date | Date |  | ✓ | Today |  |  |  |  |
| 7 | `payroll_period` | Payroll Period | Link | Payroll Period | ✓ |  | ✓ |  |  |  |
| 8 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 9 | `amended_from` | Amended From | Link | Employee Benefit Application |  |  |  |  |  |  |
| 10 | `section_break_4` | Benefits | Section Break |  |  |  |  |  |  |  |
| 11 | `employee_benefits` | Flexible Benefits | Table | Employee Benefit Application Detail | ✓ |  |  |  |  |  |
| 12 | `totals` | Totals | Section Break |  |  |  |  |  |  |  |
| 13 | `total_amount` | Total Amount | Currency | currency |  |  |  |  |  |  |
| 14 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 15 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 16 | `column_break` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 18 | `section_break_15` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_benefit_application.js`): hooks [—]

### Employee Benefit Claim

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-BEN-CLM-.YY.-.MM.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 3 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `benefit_type_and_amount` | Benefits | Section Break |  |  |  |  |  |  |  |
| 6 | `earning_component` | Claim Benefit For | Link | Salary Component | ✓ |  | ✓ |  |  |  |
| 7 | `max_amount_eligible` | Max Amount Eligible For Claim | Currency | currency |  |  |  |  |  |  |
| 8 | `claimed_amount` | Claimed Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 9 | `amended_from` | Amended From | Link | Employee Benefit Claim |  |  |  |  |  |  |
| 10 | `section_break_9` | Expense Proof | Section Break |  |  |  |  |  |  |  |
| 11 | `attachments` | Attachments | Attach |  |  |  |  |  |  |  |
| 12 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 13 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 14 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `payroll_date` | Payroll Date | Date |  | ✓ | Today |  |  |  |  |
| 16 | `yearly_benefit` | Yearly Amount | Currency |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_benefit_claim.js`): hooks [validate]

### Employee Benefit Ledger

*standalone — module Payroll, service `payroll`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Administrator | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee |  |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 3 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 4 | `transaction_type` | Transaction Type | Select | Accrual Payout |  |  | ✓ |  |  |  |
| 5 | `posting_date` | Posting Date | Date |  |  | Today |  |  |  |  |
| 6 | `column_break_llqa` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `employee_benefit_details_section` | Benefit Details | Section Break |  |  |  |  |  |  |  |
| 8 | `yearly_benefit` | Yearly Benefit | Currency |  |  |  |  |  |  |  |
| 9 | `payroll_period` | Payroll Period | Link | Payroll Period |  |  |  |  |  |  |
| 10 | `remarks` | Remarks | Data |  |  |  |  |  |  |  |
| 11 | `column_break_erll` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `amount` | Amount | Currency |  |  |  | ✓ |  |  |  |
| 13 | `salary_component` | Salary Component | Link | Salary Component |  |  | ✓ |  |  |  |
| 14 | `salary_slip` | Salary Slip | Link | Salary Slip |  |  |  |  |  |  |
| 15 | `flexible_benefit` | Flexible Benefit | Check |  |  | 0 |  |  |  | Enabled only for Employee Benefit components from Salary Structure Assignment |
| 16 | `reference_doctype` | Reference Doctype | Link | DocType |  |  |  |  |  |  |
| 17 | `reference_document` | Reference Document | Dynamic Link | reference_doctype |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_benefit_ledger.js`): hooks [validate]

### Employee Incentive

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-EINV-.YY.-.MM.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `incentive_amount` | Incentive Amount | Currency | currency | ✓ |  |  |  |  |  |
| 3 | `payroll_date` | Payroll Date | Date |  | ✓ |  |  |  |  |  |
| 4 | `amended_from` | Amended From | Link | Employee Incentive |  |  |  |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 7 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 8 | `salary_component` | Salary Component | Link | Salary Component | ✓ |  |  |  |  |  |
| 9 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 10 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 11 | `employee_section` | Employee | Section Break |  |  |  |  |  |  |  |
| 12 | `incentive_section` | Incentive | Section Break |  |  |  |  |  |  |  |
| 13 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_incentive.js`): hooks [validate]

### Employee Other Income

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-INCOME-.######`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `payroll_period` | Payroll Period | Link | Payroll Period | ✓ |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 5 | `source` | Source | Data |  |  |  |  |  |  |  |
| 6 | `amount` | Amount | Currency | Company:company:default_currency | ✓ |  | ✓ |  |  |  |
| 7 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 8 | `amended_from` | Amended From | Link | Employee Other Income |  |  |  |  |  |  |
| 9 | `employee_section` | Employee Details | Section Break |  |  |  |  |  |  |  |
| 10 | `income_source_details_section` | Income Source | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_10` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_other_income.js`): hooks [validate]

### Employee Tax Exemption Category

*standalone — module Payroll, service `payroll`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `max_amount` | Max Exemption Amount | Currency |  |  |  | ✓ |  |  |  |
| 2 | `is_active` | Is Active | Check |  |  | 1 |  |  |  |  |
| 3 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_tax_exemption_category.js`): hooks [autoname, validate]

### Employee Tax Exemption Declaration

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-TAX-DEC-.YYYY.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 3 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `payroll_period` | Payroll Period | Link | Payroll Period | ✓ |  | ✓ |  |  |  |
| 6 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 7 | `amended_from` | Amended From | Link | Employee Tax Exemption Declaration |  |  |  |  |  |  |
| 8 | `section_break_8` | Tax Exemption Declaration | Tab Break |  |  |  |  |  |  |  |
| 9 | `declarations` | Declarations | Table | Employee Tax Exemption Declaration Category |  |  |  |  |  |  |
| 10 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `total_declared_amount` | Total Declared Amount | Currency | currency |  |  |  |  |  |  |
| 12 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `total_exemption_amount` | Total Exemption Amount | Currency | currency |  |  |  |  |  |  |
| 14 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_tax_exemption_declaration.js`): hooks [validate]

### Employee Tax Exemption Proof Submission

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-TAX-PRF-.YYYY.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 3 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 4 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `submission_date` | Submission Date | Date |  | ✓ | Today |  |  |  |  |
| 6 | `payroll_period` | Payroll Period | Link | Payroll Period | ✓ |  | ✓ |  |  |  |
| 7 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 8 | `tax_exemption_proofs` | Tax Exemption Proofs | Table | Employee Tax Exemption Proof Submission Detail |  |  |  |  |  |  |
| 9 | `section_break_10` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `total_actual_amount` | Total Actual Amount | Currency | currency |  |  |  |  |  |  |
| 11 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `exemption_amount` | Total Exemption Amount | Currency | currency |  |  |  |  |  |  |
| 13 | `attachment_section` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `attachments` | Attachments | Attach |  |  |  |  |  |  |  |
| 15 | `amended_from` | Amended From | Link | Employee Tax Exemption Proof Submission |  |  |  |  |  |  |
| 16 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 17 | `employee_details_tab` | Employee | Tab Break |  |  |  |  |  |  |  |
| 18 | `exemption_proofs_details_tab` | Exemption Proofs | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_tax_exemption_proof_submission.js`): hooks [validate]

### Employee Tax Exemption Sub Category

*standalone — module Payroll, service `payroll`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `exemption_category` | Tax Exemption Category | Link | Employee Tax Exemption Category | ✓ |  | ✓ |  |  |  |
| 2 | `max_amount` | Max Exemption Amount | Currency |  |  |  | ✓ |  |  |  |
| 3 | `is_active` | Is Active | Check |  |  | 1 |  |  |  |  |
| 4 | `description` | Description | Small Text |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/employee_tax_exemption_sub_category.js`): hooks [validate]

### Gratuity

*standalone · submittable · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-GRA-PAY-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 3 | `posting_date` | Posting date | Date |  | ✓ |  |  |  |  |  |
| 4 | `current_work_experience` | Current Work Experience | Float |  |  | 0 |  |  |  |  |
| 5 | `amount` | Total Amount | Currency |  | ✓ | 0 |  |  |  |  |
| 6 | `status` | Status | Select | Draft Unpaid Paid Submitted Cancelled |  | Draft | ✓ |  |  |  |
| 7 | `expense_account` | Expense Account | Link | Account |  |  |  |  |  |  |
| 8 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 9 | `gratuity_rule` | Gratuity Rule | Link | Gratuity Rule | ✓ |  |  |  |  |  |
| 10 | `section_break_5` | Payment and Accounting | Tab Break |  |  |  |  |  |  |  |
| 11 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 12 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 14 | `designation` | Designation | Data |  |  |  |  |  |  |  |
| 15 | `amended_from` | Amended From | Link | Gratuity |  |  |  |  |  |  |
| 16 | `paid_amount` | Paid Amount | Currency |  |  | 0 |  |  |  |  |
| 17 | `payable_account` | Payable Account | Link | Account |  |  |  |  |  |  |
| 18 | `cost_center` | Cost Center | Link | Cost Center |  |  |  |  |  |  |
| 19 | `pay_via_salary_slip` | Pay via Salary Slip | Check |  |  | 1 |  |  |  |  |
| 20 | `payroll_date` | Payroll Date | Date |  |  |  |  |  |  |  |
| 21 | `salary_component` | Salary Component | Link | Salary Component |  |  |  |  |  |  |
| 22 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 23 | `details_tab` | Gratuity | Tab Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/gratuity.js`): hooks [validate, onSubmit]

### Gratuity Rule

*standalone · tracked · naming:Set by user — module Payroll, service `payroll`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `disable` | Disable | Check |  |  | 0 |  |  |  |  |
| 2 | `calculate_gratuity_amount_based_on` | Calculate Gratuity Amount Based On | Select | Current Slab Sum of all previous slabs | ✓ |  | ✓ |  |  |  |
| 3 | `applicable_earnings_component` | Applicable Earnings Component | Table MultiSelect | Gratuity Applicable Component | ✓ |  |  |  |  | Salary components should be part of the Salary Structure. |
| 4 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `gratuity_rules_section` | Rules | Section Break |  |  |  |  |  |  |  |
| 6 | `gratuity_rule_slabs` | Current Work Experience | Table | Gratuity Rule Slab | ✓ |  |  |  |  | Set "From(Year)" and "To(Year)" to 0 for no upper and lower limit. |
| 7 | `work_experience_calculation_function` | Work Experience Calculation Method | Select | Round off Work Experience Take Exact Completed Years Manual |  | Round off Work Experience |  |  |  |  |
| 8 | `total_working_days_per_year` | Total working Days Per Year | Float |  |  | 365 |  |  |  |  |
| 9 | `minimum_year_for_gratuity` | Minimum Year for Gratuity | Int |  |  |  |  |  |  |  |
| 10 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 11 | `column_break_8` |  | Column Break |  |  |  |  |  |  |  |
| 12 | `gratuity_details_tab` | Gratuity | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/gratuity_rule.js`): hooks [validate]

### Income Tax Slab

*standalone · submittable · tracked · naming:Set by user — module Payroll, service `payroll`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `effective_from` | Effective from | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `allow_tax_exemption` | Allow Tax Exemption | Check |  |  | 0 |  |  |  | If enabled, Tax Exemption Declaration will be considered for income tax calculation. |
| 4 | `taxable_salary_slabs_section` | Taxable Salary Slabs | Section Break |  |  |  |  |  |  |  |
| 5 | `amended_from` | Amended From | Link | Income Tax Slab |  |  |  |  |  |  |
| 6 | `slabs` | Taxable Salary Slabs | Table | Taxable Salary Slab | ✓ |  |  |  |  |  |
| 7 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 8 | `standard_tax_exemption_amount` | Standard Tax Exemption Amount | Currency | currency |  |  |  |  |  |  |
| 9 | `company` | Company | Link | Company |  |  |  |  |  |  |
| 10 | `taxes_and_charges_on_income_tax_section` | Taxes and Charges on Income Tax | Section Break |  |  |  |  |  |  |  |
| 11 | `other_taxes_and_charges` | Other Taxes and Charges | Table | Income Tax Slab Other Charges |  |  |  |  |  |  |
| 12 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 13 | `section_break_2` |  | Section Break |  |  |  |  |  |  |  |
| 14 | `tax_relief_limit` | Taxable Income Relief Threshold Limit | Currency |  |  |  |  |  |  | Maximum annual taxable income eligible for full tax relief. No tax is applied if income does not exceed this limit |
| 15 | `section_break_cajo` |  | Section Break |  |  |  |  |  |  |  |
| 16 | `column_break_pdmy` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/income_tax_slab.js`): hooks [validate]

### Payroll Correction

*standalone · submittable · naming:Expression — module Payroll, service `payroll`*
- **Naming:** `format:PAYCORR-{payroll_period}-{#####}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_vvay` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `amended_from` | Amended From | Link | Payroll Correction |  |  |  |  |  |  |
| 3 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 4 | `employee_name` | Employee Name | Data |  |  |  | ✓ |  |  |  |
| 5 | `column_break_uuzk` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 7 | `currency` | Currency | Link | Currency |  |  |  |  |  |  |
| 8 | `payroll_period` | Payroll Period | Link | Payroll Period | ✓ |  | ✓ |  |  |  |
| 9 | `section_break_xdag` |  | Section Break |  |  |  |  |  |  |  |
| 10 | `month_for_lwp_reversal` | Select Month for LWP Reversal | Select |  | ✓ |  | ✓ |  |  |  |
| 11 | `salary_slip_reference` | Salary Slip Reference | Link | Salary Slip | ✓ |  |  |  |  |  |
| 12 | `working_days` | Working Days | Float |  |  |  |  |  |  |  |
| 13 | `lwp_days` | Total Days Without Pay | Float |  |  |  |  |  |  |  |
| 14 | `column_break_uyjn` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `days_to_reverse` | Days to Reverse | Float |  | ✓ |  | ✓ |  |  | Enter the number of Leave Without Pay (LWP) days you want to reverse. This value cannot exceed the total LWP days recorded for the selected month |
| 16 | `section_break_giud` |  | Section Break |  |  |  |  |  |  |  |
| 17 | `earning_arrears` | Earning Arrears | Table | Payroll Correction Child |  |  |  |  |  |  |
| 18 | `deduction_arrears` | Deduction Arrears | Table | Payroll Correction Child |  |  |  |  |  |  |
| 19 | `payroll_date` | Payroll Date | Date |  | ✓ |  |  |  |  | Choose the date on which you want to create these components as arrears. |
| 20 | `accrual_arrears` | Accrual Arrears | Table | Payroll Correction Child |  |  |  |  |  |  |
| 21 | `payment_days` | Payment Days | Float |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/payroll_correction.js`): hooks [validate]

### Payroll Entry

*standalone · submittable · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-PRUN-.YYYY.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  | ✓ | Today |  |  |  |  |
| 2 | `payroll_frequency` | Payroll Frequency | Select |  Monthly Fortnightly Bimonthly Weekly Daily |  |  |  |  |  |  |
| 3 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 4 | `branch` | Branch | Link | Branch |  |  | ✓ |  |  |  |
| 5 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 6 | `designation` | Designation | Link | Designation |  |  |  |  |  |  |
| 7 | `number_of_employees` | Number Of Employees | Int |  |  |  |  |  |  |  |
| 8 | `employees` |  | Table | Payroll Employee Detail |  |  |  |  |  |  |
| 9 | `validate_attendance` | Validate Attendance | Check |  |  | 0 |  |  |  |  |
| 10 | `attendance_detail_html` |  | HTML |  |  |  |  |  |  |  |
| 11 | `salary_slip_based_on_timesheet` | Salary Slip Based on Timesheet | Check |  |  | 0 |  |  |  |  |
| 12 | `select_payroll_period` | Overview | Tab Break |  |  |  |  |  |  |  |
| 13 | `start_date` | Start Date | Date |  | ✓ |  |  |  |  |  |
| 14 | `end_date` | End Date | Date |  | ✓ |  |  |  |  |  |
| 15 | `deduct_tax_for_unsubmitted_tax_exemption_proof` | Deduct Tax For Unsubmitted Tax Exemption Proof | Check |  |  | 0 |  |  |  |  |
| 16 | `cost_center` | Cost Center | Link | Cost Center | ✓ | :Company |  |  |  |  |
| 17 | `project` | Project | Link | Project |  |  |  |  |  |  |
| 18 | `account` | Payment Entry | Section Break |  |  |  |  |  |  |  |
| 19 | `payment_account` | Payment Account | Link | Account |  |  |  |  |  | Select Payment Account to make Bank Entry |
| 20 | `amended_from` | Amended From | Link | Payroll Entry |  |  |  |  |  |  |
| 21 | `salary_slips_created` | Salary Slips Created | Check |  |  | 0 |  |  | ✓ |  |
| 22 | `salary_slips_submitted` | Salary Slips Submitted | Check |  |  | 0 |  |  | ✓ |  |
| 23 | `accounting_dimensions_section` | Accounting Dimensions | Section Break |  |  |  |  |  |  |  |
| 24 | `dimension_col_break` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `bank_account` | Bank Account | Link | Bank Account |  |  |  |  |  |  |
| 26 | `currency` | Currency | Link | Currency | ✓ |  | ✓ |  |  |  |
| 27 | `exchange_rate` | Exchange Rate | Float |  | ✓ |  |  |  |  |  |
| 28 | `payroll_payable_account` | Payroll Payable Account | Link | Account | ✓ |  |  |  |  |  |
| 29 | `failure_details_section` | Failure Details | Tab Break |  |  |  |  |  |  |  |
| 30 | `error_message` | Error Message | Text Editor |  |  |  |  |  |  |  |
| 31 | `section_break_41` |  | Section Break |  |  |  |  |  |  |  |
| 32 | `status` | Status | Select | Draft Submitted Cancelled Queued Failed |  |  |  |  |  |  |
| 33 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 34 | `column_break_21` |  | Column Break |  |  |  |  |  |  |  |
| 35 | `section_break_24` | Employee Details | Section Break |  |  |  |  |  |  |  |
| 36 | `section_break_26` |  | Section Break |  |  |  |  |  |  |  |
| 37 | `column_break_35` |  | Column Break |  |  |  |  |  |  |  |
| 38 | `column_break_13` |  | Column Break |  |  |  |  |  |  |  |
| 39 | `accounting_dimensions_tab` | Accounting & Payment | Tab Break |  |  |  |  |  |  |  |
| 40 | `section_break_17` | Filter Employees | Section Break |  |  |  |  |  |  |  |
| 41 | `employees_tab` | Employees | Tab Break |  |  |  |  |  |  |  |
| 42 | `section_break_cypo` |  | Section Break |  |  |  |  |  |  |  |
| 43 | `connections_tab` | Connections | Tab Break |  |  |  |  |  |  |  |
| 44 | `grade` | Grade | Link | Employee Grade |  |  |  |  |  |  |
| 45 | `overtime_step` | Overtime Slip Step | Select |  Create Submit |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/payroll_entry.js`): hooks [validate, onSubmit, onCancel]

### Payroll Period

*standalone · tracked — module Payroll, service `payroll`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `start_date` | Start Date | Date |  | ✓ |  |  |  |  |  |
| 4 | `end_date` | End Date | Date |  | ✓ |  |  |  |  |  |
| 5 | `section_break_5` | Payroll Periods | Section Break |  |  |  |  |  | ✓ |  |
| 6 | `periods` | Payroll Periods | Table | Payroll Period Date |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/payroll_period.js`): hooks [validate]

### Payroll Settings

*standalone · single · tracked — module Payroll, service `payroll`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `payroll_based_on` | Calculate Payroll Working Days Based On | Select | Leave Attendance |  | Leave |  |  |  |  |
| 2 | `max_working_hours_against_timesheet` | Max working hours against Timesheet | Float |  |  |  |  |  |  |  |
| 3 | `include_holidays_in_total_working_days` | Include holidays in Total no. of Working Days | Check |  |  | 0 |  |  |  | If enabled, total no. of working days will include holidays, and this will reduce the value of Salary Per Day |
| 4 | `disable_rounded_total` | Disable Rounded Total | Check |  |  | 0 |  |  |  | If checked, hides and disables Rounded Total field in Salary Slips |
| 5 | `daily_wages_fraction_for_half_day` | Fraction of Daily Salary for Half Day | Float |  |  | 0.5 |  |  |  | The fraction of daily wages to be paid for half-day attendance |
| 6 | `email_salary_slip_to_employee` | Email Salary Slip to Employee | Check |  |  | 1 |  |  |  | Emails salary slip to employee based on preferred email selected in Employee |
| 7 | `encrypt_salary_slips_in_emails` | Encrypt Salary Slips in Emails | Check |  |  | 0 |  |  |  | The salary slip emailed to the employee will be password protected, the password will be generated based on the password policy. |
| 8 | `password_policy` | Password Policy | Data |  |  |  | ✓ |  |  | <b>Example:</b> SAL-{first_name}-{date_of_birth.year} <br>This will generate a password like SAL-Jane-1972 |
| 9 | `consider_unmarked_attendance_as` | Consider Unmarked Attendance As | Select | Present Absent |  |  |  |  |  |  |
| 10 | `show_leave_balances_in_salary_slip` | Show Leave Balances in Salary Slip | Check |  |  | 0 |  |  |  |  |
| 11 | `process_payroll_accounting_entry_based_on_employee` | Process Payroll Accounting Entry based on Employee | Check |  |  | 0 |  |  |  | If checked, Payroll Payable will be booked against each employee |
| 12 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `column_break_rnoq` | Salary Slip | Section Break |  |  |  |  |  |  |  |
| 14 | `email_section` | Email | Section Break |  |  |  |  |  |  |  |
| 15 | `working_days_section` | Working Days and Hours | Section Break |  |  |  |  |  |  |  |
| 16 | `column_break_gzpl` |  | Column Break |  |  |  |  |  |  |  |
| 17 | `other_settings_section` | Other Settings | Section Break |  |  |  |  |  |  |  |
| 18 | `column_break_zi9y` |  | Column Break |  |  |  |  |  |  |  |
| 19 | `column_break_iewr` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `consider_marked_attendance_on_holidays` | Consider Marked Attendance on Holidays | Check |  |  | 0 |  |  |  | If enabled, deducts payment days for absent attendance on holidays. By default, holidays are considered as paid |
| 21 | `sender` | Sender | Link | Email Account |  |  |  |  |  |  |
| 22 | `sender_email` | Sender Email | Data |  |  |  |  |  |  |  |
| 23 | `email_template` | Email Template | Link | Email Template |  |  |  |  |  |  |
| 24 | `create_overtime_slip` | Create Overtime Slip For Eligible Employee(s) | Check |  |  | 0 |  |  |  | If checked, overtime slip creation can be handled as part of payroll processing |
| 25 | `sender_copy` | Sender Copy | Link | Email Account |  |  |  |  |  |  |
| 26 | `mandatory_benefit_application` | Mandatory Benefit Application | Check |  |  | 0 |  |  |  | If checked, flexible benefits are considered only if benefit application exists |

- **Ported logic** (`services/payroll/controllers/payroll_settings.js`): hooks [validate]

### Retention Bonus

*standalone · submittable · tracked · naming:Expression (old style) — module Payroll, service `payroll`*
- **Naming:** `HR-RTB-.YYYY.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 2 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 3 | `bonus_payment_date` | Bonus Payment Date | Date |  | ✓ |  | ✓ |  |  |  |
| 4 | `bonus_amount` | Bonus Amount | Currency | currency | ✓ |  |  |  |  |  |
| 5 | `amended_from` | Amended From | Link | Retention Bonus |  |  |  |  |  |  |
| 6 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 8 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 9 | `date_of_joining` | Date of Joining | Data |  |  |  |  |  |  |  |
| 10 | `salary_component` | Salary Component | Link | Salary Component | ✓ |  |  |  |  |  |
| 11 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 12 | `column_break_12` |  | Column Break |  |  |  |  |  |  |  |
| 13 | `employee_section` | Employee | Section Break |  |  |  |  |  |  |  |
| 14 | `bonus_section` | Bonus | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/retention_bonus.js`): hooks [validate]

### Salary Component

*standalone · tracked · naming:By fieldname — module Payroll, service `payroll`*
- **Naming:** `field:salary_component`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| HR Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salary_component` | Name | Data |  | ✓ |  | ✓ | ✓ |  |  |
| 2 | `salary_component_abbr` | Abbr | Data |  | ✓ |  | ✓ |  |  |  |
| 3 | `type` | Type | Select | Earning Deduction Employer Contribution | ✓ |  |  |  |  |  |
| 4 | `is_tax_applicable` | Is Tax Applicable | Check |  |  | 1 |  |  |  |  |
| 5 | `depends_on_payment_days` | Depends on Payment Days | Check |  |  | 1 |  |  |  |  |
| 6 | `do_not_include_in_total` | Do Not Include in Total | Check |  |  | 0 |  |  |  |  |
| 7 | `deduct_full_tax_on_selected_payroll_date` | Deduct Full Tax on Selected Payroll Date | Check |  |  | 0 |  |  |  |  |
| 8 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `disabled` | Disabled | Check |  |  | 0 |  |  |  |  |
| 10 | `description` | Description | Small Text |  |  |  | ✓ |  |  |  |
| 11 | `statistical_component` | Statistical Component | Check |  |  | 0 |  |  |  | If enabled, the value specified or calculated in this component will not contribute to the earnings or deductions. However, it's value can be referenced by other components that can be added or deducted.  |
| 12 | `is_flexible_benefit` | Is Flexible Benefit | Check |  |  | 0 |  |  |  |  |
| 13 | `max_benefit_amount` | Max Benefit Amount (Yearly) | Currency |  |  |  |  |  |  | If greater than zero, this sets the maximum benefit amount assignable to any employee |
| 14 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `variable_based_on_taxable_salary` | Variable Based On Taxable Salary | Check |  |  | 0 |  |  |  | If enabled, the component will be considered as a tax component and the amount will be auto-calculated as per the configured income tax slabs |
| 16 | `section_break_5` | Accounts | Section Break |  |  |  |  |  |  |  |
| 17 | `accounts` | Accounts | Table | Salary Component Account |  |  |  |  |  |  |
| 18 | `condition_and_formula` |  | Section Break |  |  |  |  |  |  |  |
| 19 | `condition` | Condition | Code | PythonExpression |  |  |  |  |  |  |
| 20 | `amount_based_on_formula` | Amount based on formula | Check |  |  | 0 |  |  |  |  |
| 21 | `formula` | Formula | Code | PythonExpression |  |  |  |  |  |  |
| 22 | `amount` | Amount | Currency |  |  |  |  |  |  |  |
| 23 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `help` | Help | HTML | <h3>Help</h3>  <p>Notes:</p>  <ol> <li>Use field <code>base</code> for using base salary of the Employee</li> <li>Use Salary Component abbreviations in conditions and formulas. <code>BS = Basic Salary</code></li> <li>Use field name for employee details in conditions and formulas. <code>Employment Type = employment_type</code><code>Branch = branch</code></li> <li>Use field name from Salary Slip in conditions and formulas. <code>Payment Days = payment_days</code><code>Leave without pay = leave_without_pay</code></li> <li>Direct Amount can also be entered based on Condition. See example 3</li></ol>  <h4>Examples</h4> <ol> <li>Calculating Basic Salary based on <code>base</code> <pre><code>Condition: base &lt; 10000</code></pre> <pre><code>Formula: base * .2</code></pre></li> <li>Calculating HRA based on Basic Salary<code>BS</code>  <pre><code>Condition: BS &gt; 2000</code></pre> <pre><code>Formula: BS * .1</code></pre></li> <li>Calculating TDS based on Employment Type<code>employment_type</code>  <pre><code>Condition: employment_type=="Intern"</code></pre> <pre><code>Amount: 1000</code></pre></li> </ol> |  |  |  |  |  |  |
| 25 | `round_to_the_nearest_integer` | Round to the Nearest Integer | Check |  |  | 0 |  |  |  |  |
| 26 | `exempted_from_income_tax` | Exempted from Income Tax | Check |  |  | 0 |  |  |  | If checked, the full amount will be deducted from taxable income before calculating income tax without any declaration or proof submission. |
| 27 | `is_income_tax_component` | Is Income Tax Component | Check |  |  | 0 |  |  |  | If enabled, the component will be considered in the Income Tax Deductions report |
| 28 | `configure_component_tab` | Condition & Formula | Tab Break |  |  |  |  |  |  |  |
| 29 | `overview_tab` | Overview | Tab Break |  |  |  |  |  |  |  |
| 30 | `flexible_benefits_tab` | Flexible Benefits | Tab Break |  |  |  |  |  |  |  |
| 31 | `remove_if_zero_valued` | Remove if Zero Valued | Check |  |  | 1 |  |  |  | If enabled, the component will not be displayed in the salary slip if the amount is zero |
| 32 | `do_not_include_in_accounts` | Do Not Include in Accounting Entries | Check |  |  | 0 |  |  |  | If enabled, the amount will be excluded from accounting entries during Journal Entry creation. |
| 33 | `arrear_component` | Arrear Component | Check |  |  | 0 |  |  |  | If enabled, this component will be included in arrear calculations |
| 34 | `accrual_component` | Accrual Component | Check |  |  | 0 |  |  |  | If enabled, this component allows to accrue amounts without adding them to earnings. The accrued balance is tracked in the Employee Benefit Ledger and can be paid out later as needed. |
| 35 | `payout_method` | Payout Method | Select |  Accrue and payout at end of payroll period Accrue per cycle, pay only on claim Allow claim for full benefit amount |  |  |  |  |  |  |
| 36 | `final_cycle_accrual_payout` | Payout Unclaimed Amount in Final Payroll Cycle | Check |  |  | 0 |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/salary_component.js`): hooks [autoname, validate]

### Salary Slip

*standalone · submittable — module Payroll, service `payroll`*
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `posting_date` | Posting Date | Date |  | ✓ | Today | ✓ |  |  |  |
| 2 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 3 | `employee_name` | Employee Name | Read Only |  | ✓ |  | ✓ |  |  |  |
| 4 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 5 | `designation` | Designation | Link | Designation |  |  |  |  |  |  |
| 6 | `branch` | Branch | Link | Branch |  |  |  |  |  |  |
| 7 | `status` | Status | Select | Draft Submitted Cancelled Withheld |  |  |  |  |  |  |
| 8 | `journal_entry` | Journal Entry | Link | Journal Entry |  |  |  |  |  |  |
| 9 | `payroll_entry` | Payroll Entry | Link | Payroll Entry |  |  |  |  |  |  |
| 10 | `company` | Company | Link | Company | ✓ |  | ✓ |  |  |  |
| 11 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 12 | `salary_slip_based_on_timesheet` | Salary Slip Based on Timesheet | Check |  |  | 0 |  |  |  |  |
| 13 | `start_date` | Start Date | Date |  |  |  |  |  |  |  |
| 14 | `end_date` | End Date | Date |  |  |  |  |  |  |  |
| 15 | `salary_structure` | Salary Structure | Link | Salary Structure | ✓ |  | ✓ |  |  |  |
| 16 | `payroll_frequency` | Payroll Frequency | Select |  Monthly Fortnightly Bimonthly Weekly Daily |  |  |  |  |  |  |
| 17 | `total_working_days` | Working Days | Float |  | ✓ |  |  |  |  |  |
| 18 | `leave_without_pay` | Leave Without Pay | Float |  |  |  |  |  |  |  |
| 19 | `payment_days` | Payment Days | Float |  | ✓ |  |  |  |  |  |
| 20 | `timesheets` | Salary Slip Timesheet | Table | Salary Slip Timesheet |  |  |  |  |  |  |
| 21 | `total_working_hours` | Total Working Hours | Float |  |  |  |  |  |  |  |
| 22 | `hour_rate` | Hour Rate | Currency | currency |  |  |  |  |  |  |
| 23 | `bank_name` | Bank Name | Data |  |  |  |  |  |  |  |
| 24 | `bank_account_no` | Bank Account No | Data |  |  |  |  |  |  |  |
| 25 | `deduct_tax_for_unsubmitted_tax_exemption_proof` | Deduct Tax For Unsubmitted Tax Exemption Proof | Check |  |  | 0 |  |  |  |  |
| 26 | `earnings` | Earnings | Table | Salary Detail |  |  |  |  |  |  |
| 27 | `deductions` | Deductions | Table | Salary Detail |  |  |  |  |  |  |
| 28 | `totals` | Totals | Section Break |  |  |  |  |  |  |  |
| 29 | `gross_pay` | Gross Pay | Currency | currency |  |  |  |  |  |  |
| 30 | `column_break_25` |  | Column Break |  |  |  |  |  |  |  |
| 31 | `net_pay_info` | Net Pay Info | Tab Break |  |  |  |  |  |  |  |
| 32 | `net_pay` | Net Pay | Currency | currency |  |  |  |  |  |  |
| 33 | `rounded_total` | Rounded Total | Currency | currency |  |  |  |  |  |  |
| 34 | `section_break_55` |  | Section Break |  |  |  |  |  |  |  |
| 35 | `amended_from` | Amended From | Link | Salary Slip |  |  |  |  |  |  |
| 36 | `mode_of_payment` | Mode Of Payment | Select |  |  |  |  |  |  |  |
| 37 | `absent_days` | Absent Days | Float |  |  |  |  |  |  |  |
| 38 | `unmarked_days` | Unmarked days | Float |  |  |  |  |  | ✓ |  |
| 39 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 40 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 41 | `total_deduction` | Total Deduction | Currency | currency |  |  |  |  |  |  |
| 42 | `total_in_words` | Total in words | Data |  |  |  |  |  |  |  |
| 43 | `section_break_75` | Bank Details | Tab Break |  |  |  |  |  |  |  |
| 44 | `base_hour_rate` | Hour Rate (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 45 | `base_gross_pay` | Gross Pay (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 46 | `exchange_rate` | Exchange Rate | Float |  | ✓ | 1.0 |  |  | ✓ |  |
| 47 | `base_total_deduction` | Total Deduction (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 48 | `base_net_pay` | Net Pay (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 49 | `base_rounded_total` | Rounded Total (Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 50 | `base_total_in_words` | Total in words (Company Currency) | Data |  |  |  |  |  |  |  |
| 51 | `column_break_69` |  | Column Break |  |  |  |  |  |  |  |
| 52 | `year_to_date` | Year To Date | Currency | currency |  |  |  |  |  | Total salary booked for this employee from the beginning of the year (payroll period or fiscal year) up to the current salary slip's end date. |
| 53 | `month_to_date` | Month To Date | Currency | currency |  |  |  |  |  | Total salary booked for this employee from the beginning of the month up to the current salary slip's end date. |
| 54 | `base_year_to_date` | Year To Date(Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 55 | `base_month_to_date` | Month To Date(Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 56 | `leave_details_section` | Leaves | Tab Break |  |  |  |  |  |  |  |
| 57 | `leave_details` | Leave Details | Table | Salary Slip Leave |  |  |  |  |  |  |
| 58 | `gross_year_to_date` | Gross Year To Date | Currency | currency |  |  |  |  |  |  |
| 59 | `base_gross_year_to_date` | Gross Year To Date(Company Currency) | Currency | Company:company:default_currency |  |  |  |  |  |  |
| 60 | `section_break_6` | Employee Info | Section Break |  |  |  |  |  |  |  |
| 61 | `section_break_gsts` | Payroll Info | Section Break |  |  |  |  |  |  |  |
| 62 | `column_break_obdl` |  | Column Break |  |  |  |  |  |  |  |
| 63 | `column_break_ptcc` |  | Column Break |  |  |  |  |  |  |  |
| 64 | `section_break_gerh` |  | Section Break |  |  |  |  |  |  |  |
| 65 | `column_break_geio` |  | Column Break |  |  |  |  |  |  |  |
| 66 | `column_break_dqnd` |  | Column Break |  |  |  |  |  |  |  |
| 67 | `column_break_ieob` |  | Column Break |  |  |  |  |  |  |  |
| 68 | `column_break_ghjr` |  | Column Break |  |  |  |  |  |  |  |
| 69 | `income_tax_calculation_breakup_section` | Income Tax Breakup | Tab Break |  |  |  |  |  |  |  |
| 70 | `ctc` | CTC | Currency | currency |  |  |  |  |  |  |
| 71 | `income_from_other_sources` | Income from Other Sources | Currency | currency |  |  |  |  |  |  |
| 72 | `total_earnings` | Total Earnings | Currency | currency |  |  |  |  |  |  |
| 73 | `non_taxable_earnings` | Non Taxable Earnings | Currency | currency |  |  |  |  |  |  |
| 74 | `column_break_0rsw` |  | Column Break |  |  |  |  |  |  |  |
| 75 | `deductions_before_tax_calculation` | Deductions before tax calculation | Currency | currency |  |  |  |  |  |  |
| 76 | `tax_exemption_declaration` | Tax Exemption Declaration | Currency | currency |  |  |  |  |  |  |
| 77 | `standard_tax_exemption_amount` | Standard Tax Exemption Amount | Currency | currency |  |  |  |  |  |  |
| 78 | `annual_taxable_amount` | Annual Taxable Amount | Currency | currency |  |  |  |  |  |  |
| 79 | `income_tax_deducted_till_date` | Income Tax Deducted Till Date | Currency | currency |  |  |  |  |  |  |
| 80 | `employee_and_payroll_tab` | Details | Tab Break |  |  |  |  |  |  |  |
| 81 | `column_break_35wb` |  | Column Break |  |  |  |  |  |  |  |
| 82 | `future_income_tax_deductions` | Future Income Tax | Currency | currency |  |  |  |  |  |  |
| 83 | `earnings_and_deductions_tab` | Earnings & Deductions | Tab Break |  |  |  |  |  |  |  |
| 84 | `current_month_income_tax` | Current Month Income Tax | Currency | currency |  |  |  |  |  |  |
| 85 | `total_income_tax` | Total Income Tax | Currency | currency |  |  |  |  |  |  |
| 86 | `payment_days_tab` | Payment Days | Tab Break |  |  |  |  |  |  |  |
| 87 | `column_break_k1jz` |  | Column Break |  |  |  |  |  |  |  |
| 88 | `column_break_wyhp` |  | Column Break |  |  |  |  |  |  |  |
| 89 | `timesheets_section` | Timesheet Details | Section Break |  |  |  |  |  |  |  |
| 90 | `help_section` |  | Section Break |  |  |  |  |  |  |  |
| 91 | `payment_days_calculation_help` | Payment Days Calculation Help | HTML |  |  |  |  |  |  |  |
| 92 | `earning_deduction_sb` |  | Section Break |  |  |  |  |  |  |  |
| 93 | `salary_withholding` | Salary Withholding | Link | Salary Withholding |  |  |  |  |  |  |
| 94 | `salary_withholding_cycle` | Salary Withholding Cycle | Data |  |  |  |  |  | ✓ |  |
| 95 | `current_payroll_period` | Current Payroll Period | Link | Payroll Period |  |  |  |  | ✓ |  |
| 96 | `section_break_jgfy` |  | Section Break |  |  |  |  |  |  |  |
| 97 | `accrued_benefits` | Accrued Benefits | Table | Employee Benefit Detail |  |  |  |  |  |  |
| 98 | `employer_contributions_section` | Employer Contributions | Section Break |  |  |  |  |  |  |  |
| 99 | `employer_contributions` |  | Table | Salary Detail |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/salary_slip.js`): hooks [validate, onSubmit, onCancel]

### Salary Structure

*standalone · submittable · tracked · naming:Set by user — module Payroll, service `payroll`*
- **Naming:** `Prompt`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HR User | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 2 | `letter_head` | Letter Head | Link | Letter Head |  |  |  |  |  |  |
| 3 | `column_break1` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `is_active` | Is Active | Select |  Yes No | ✓ | Yes | ✓ |  |  |  |
| 5 | `payroll_frequency` | Payroll Frequency | Select |  Monthly Fortnightly Bimonthly Weekly Daily |  | Monthly |  |  |  |  |
| 6 | `is_default` | Is Default | Select | Yes No |  | No |  |  | ✓ |  |
| 7 | `time_sheet_earning_detail` |  | Section Break |  |  |  |  |  |  |  |
| 8 | `salary_slip_based_on_timesheet` | Salary Slip Based on Timesheet | Check |  |  | 0 |  |  |  |  |
| 9 | `column_break_17` |  | Column Break |  |  |  |  |  |  |  |
| 10 | `salary_component` | Salary Component | Link | Salary Component |  |  |  |  |  | Salary Component for timesheet based payroll. |
| 11 | `hour_rate` | Hour Rate | Currency | currency |  |  |  |  |  |  |
| 12 | `leave_encashment_amount_per_day` | Leave Encashment Amount Per Day | Currency | currency |  |  |  |  |  |  |
| 13 | `max_benefits` | Max Benefits (Amount) | Currency | currency |  |  |  |  |  |  |
| 14 | `earning_deduction` | Earnings & Deductions | Tab Break |  |  |  |  |  |  | Salary breakup based on Earning and Deduction. |
| 15 | `earnings` | Earnings | Table | Salary Detail |  |  |  |  |  |  |
| 16 | `deductions` | Deductions | Table | Salary Detail |  |  |  |  |  |  |
| 17 | `employer_contributions` | Employer Contributions | Table | Salary Detail |  |  |  |  |  |  |
| 18 | `net_pay_detail` |  | Section Break | Simple |  |  |  |  |  |  |
| 19 | `column_break2` |  | Column Break |  |  |  |  |  |  |  |
| 20 | `total_earning` | Total Earning | Currency | currency |  |  |  |  | ✓ |  |
| 21 | `total_deduction` | Total Deduction | Currency | currency |  |  |  |  | ✓ |  |
| 22 | `net_pay` | Net Pay | Currency | currency |  |  |  |  | ✓ |  |
| 23 | `account` | Account | Tab Break |  |  |  |  |  |  |  |
| 24 | `mode_of_payment` | Mode of Payment | Link | Mode of Payment |  |  |  |  |  |  |
| 25 | `column_break_28` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `payment_account` | Payment Account | Link | Account |  |  |  |  |  |  |
| 27 | `amended_from` | Amended From | Link | Salary Structure |  |  |  |  |  |  |
| 28 | `conditions_and_formula_variable_and_example` | Conditions and Formula variable and example | HTML |  |  |  |  |  |  |  |
| 29 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 30 | `employee_benefits` | Flexible Benefits | Table | Employee Benefit Detail |  |  |  |  |  | Enter yearly benefit amounts |
| 31 | `column_break_besp` |  | Column Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/salary_structure.js`): hooks [validate]

### Salary Structure Assignment

*standalone · submittable · tracked · naming:Expression — module Payroll, service `payroll`*
- **Naming:** `HR-SSA-.YY.-.MM.-.#####`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR User | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee | ✓ |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  |  |  |  |  |
| 3 | `department` | Department | Link | Department |  |  |  |  |  |  |
| 4 | `designation` | Designation | Link | Designation |  |  |  |  |  |  |
| 5 | `column_break_6` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `salary_structure` | Salary Structure | Link | Salary Structure | ✓ |  | ✓ |  |  |  |
| 7 | `from_date` | From Date | Date |  | ✓ |  |  |  |  |  |
| 8 | `company` | Company | Link | Company | ✓ |  |  |  |  |  |
| 9 | `section_break_7` | Base, Variable & Leave Encashment | Section Break |  |  |  |  |  |  |  |
| 10 | `calculate_component_amount_from` | Calculate Component Amount From | Select | Base and Variable CTC |  | Base and Variable |  |  |  |  |
| 11 | `base` | Base | Currency | currency |  |  |  |  |  |  |
| 12 | `annual_gross_earning` | Annual Gross Earning | Currency | currency |  |  |  |  |  |  |
| 13 | `ctc` | Total Cost To Company (CTC) | Currency | currency |  |  |  |  |  |  |
| 14 | `column_break_9` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `variable` | Variable | Currency | currency |  |  |  |  |  |  |
| 16 | `amended_from` | Amended From | Link | Salary Structure Assignment |  |  |  |  |  |  |
| 17 | `income_tax_slab` | Income Tax Slab | Link | Income Tax Slab |  |  |  |  |  |  |
| 18 | `employee_promotion` | Employee Promotion | Link | Employee Promotion |  |  |  |  |  |  |
| 19 | `currency` | Currency | Link | Currency | ✓ |  |  |  |  |  |
| 20 | `payroll_payable_account` | Payroll Payable Account | Link | Account |  |  |  |  |  |  |
| 21 | `section_break_17` | Payroll Cost Centers | Section Break |  |  |  |  |  |  |  |
| 22 | `payroll_cost_centers` | Cost Centers | Table | Employee Cost Center |  |  |  |  |  |  |
| 23 | `grade` | Grade | Link | Employee Grade |  |  |  |  |  |  |
| 24 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 25 | `tax_deducted_till_date` | Tax Deducted Till Date | Currency | currency |  |  |  |  |  |  |
| 26 | `column_break_20` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `taxable_earnings_till_date` | Taxable Earnings Till Date | Currency | currency |  |  |  |  |  |  |
| 28 | `opening_balances_section` | Opening Balances | Section Break |  |  |  |  |  | ✓ | Set opening balances for earnings and taxes from the previous employer |
| 29 | `employee_benefits_section` | Employee Benefits | Section Break |  |  |  |  |  |  |  |
| 30 | `employee_benefits` | Flexible Benefits | Table | Employee Benefit Detail |  |  |  |  |  |  |
| 31 | `max_benefits` | Maximum Benefit Amount | Currency | currency |  |  |  |  |  |  |
| 32 | `column_break_kjvm` |  | Column Break |  |  |  |  |  |  |  |
| 33 | `leave_encashment_amount_per_day` | Leave Encashment Amount Per Day | Currency | currency |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/salary_structure_assignment.js`): hooks [validate]

### Salary Withholding

*standalone · submittable · naming:Expression — module Payroll, service `payroll`*
- **Naming:** `format:SAL-WTH-{#####}`
- **Permissions:**

| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| System Manager | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| HR Manager | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| Employee | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 0 |

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `section_break_fwuv` |  | Section Break |  |  |  |  |  |  |  |
| 2 | `employee` | Employee | Link | Employee | ✓ |  |  |  |  |  |
| 3 | `employee_name` | Employee Name | Data |  |  |  | ✓ |  |  |  |
| 4 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 5 | `column_break_hbju` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `payroll_frequency` | Payroll Frequency | Select |  Monthly Fortnightly Bimonthly Weekly Daily |  |  |  |  |  |  |
| 7 | `number_of_withholding_cycles` | Number of Withholding Cycles | Int |  | ✓ |  |  |  |  |  |
| 8 | `column_break_rhlv` |  | Column Break |  |  |  |  |  |  |  |
| 9 | `posting_date` | Posting Date | Date |  | ✓ | Today |  |  |  |  |
| 10 | `from_date` | From Date | Date |  | ✓ |  |  |  |  |  |
| 11 | `to_date` | To Date | Date |  | ✓ |  |  |  |  |  |
| 12 | `exit_details_section` | Exit Details | Section Break |  |  |  |  |  |  |  |
| 13 | `date_of_joining` | Date of Joining | Date |  |  |  |  |  |  |  |
| 14 | `column_break_qlwx` |  | Column Break |  |  |  |  |  |  |  |
| 15 | `relieving_date` | Relieving Date | Date |  |  |  | ✓ |  |  |  |
| 16 | `reason_for_withholding_salary` | Reason for Withholding Salary | Small Text |  |  |  |  |  |  |  |
| 17 | `section_break_xeyl` |  | Section Break |  |  |  |  |  |  |  |
| 18 | `cycles` | Cycles | Table | Salary Withholding Cycle |  |  |  |  |  |  |
| 19 | `amended_from` | Amended From | Link | Salary Withholding |  |  |  |  |  |  |
| 20 | `status` | Status | Select |  Draft Withheld Released Cancelled |  | Draft | ✓ |  |  |  |
| 21 | `reason_section` | Reason | Section Break |  |  |  |  |  |  |  |

- **Ported logic** (`services/payroll/controllers/salary_withholding.js`): hooks [validate]

---

## Child Tables

### Arrear Salary Slip Detail

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salary_slip` | Salary Slip | Link | Salary Slip | ✓ |  | ✓ |  |  |  |
| 2 | `arrear_type` | Type | Select | Earning Deduction Accrual | ✓ |  | ✓ |  |  |  |
| 3 | `salary_component` | Salary Component | Link | Salary Component | ✓ |  | ✓ |  |  |  |
| 4 | `amount` | Amount | Float |  |  |  | ✓ |  |  |  |

### Employee Benefit Application Detail

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `max_benefit_amount` | Max Benefit Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 2 | `amount` | Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 3 | `salary_component` | Earning Component | Link | Salary Component | ✓ |  | ✓ |  |  |  |

### Employee Benefit Detail

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salary_component` | Earning Component | Link | Salary Component | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_wdrt` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `amount` | Benefit Amount | Currency |  | ✓ |  | ✓ |  |  |  |

### Employee Cost Center

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `cost_center` | Cost Center | Link | Cost Center | ✓ |  | ✓ |  |  |  |
| 2 | `percentage` | Percentage (%) | Int |  | ✓ |  | ✓ |  |  |  |

### Employee Tax Exemption Declaration Category

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `exemption_sub_category` | Exemption Sub Category | Link | Employee Tax Exemption Sub Category | ✓ |  | ✓ |  |  |  |
| 2 | `exemption_category` | Exemption Category | Link | Employee Tax Exemption Category | ✓ |  | ✓ |  |  |  |
| 3 | `max_amount` | Maximum Exempted Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 4 | `amount` | Declared Amount | Currency | currency | ✓ |  | ✓ |  |  |  |

### Employee Tax Exemption Proof Submission Detail

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `exemption_sub_category` | Exemption Sub Category | Link | Employee Tax Exemption Sub Category | ✓ |  | ✓ |  |  |  |
| 2 | `exemption_category` | Exemption Category | Read Only |  | ✓ |  | ✓ |  |  |  |
| 3 | `max_amount` | Maximum Exemption Amount | Currency | currency | ✓ |  | ✓ |  |  |  |
| 4 | `type_of_proof` | Type of Proof | Data |  | ✓ |  | ✓ |  |  |  |
| 5 | `amount` | Actual Amount | Currency | currency |  |  | ✓ |  |  |  |
| 6 | `attach_proof` | Attach Proof | Attach |  |  |  | ✓ |  |  |  |

### Gratuity Applicable Component

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salary_component` | Salary Component  | Link | Salary Component | ✓ |  | ✓ |  |  |  |

### Gratuity Rule Slab

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `fraction_of_applicable_earnings` | Fraction of Applicable Earnings  | Float |  | ✓ |  | ✓ |  |  |  |
| 2 | `from_year` | From(Year) | Int |  | ✓ | 0 | ✓ |  |  |  |
| 3 | `to_year` | To(Year) | Int |  | ✓ | 0 | ✓ |  |  |  |

### Income Tax Slab Other Charges

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `description` | Description | Data |  | ✓ |  | ✓ |  |  |  |
| 2 | `column_break_2` |  | Column Break |  |  |  |  |  |  |  |
| 3 | `percent` | Percent | Percent |  | ✓ |  | ✓ |  |  |  |
| 4 | `conditions_section` | Conditions | Section Break |  |  |  |  |  |  |  |
| 5 | `min_taxable_income` | Min Taxable Income | Currency | currency |  |  | ✓ |  |  |  |
| 6 | `column_break_7` |  | Column Break |  |  |  |  |  |  |  |
| 7 | `max_taxable_income` | Max Taxable Income | Currency | currency |  |  | ✓ |  |  |  |

### Payroll Correction Child

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salary_component` | Salary Component | Link | Salary Component | ✓ |  | ✓ |  |  |  |
| 2 | `amount` | Amount | Float |  | ✓ |  | ✓ |  |  |  |

### Payroll Employee Detail

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `employee` | Employee | Link | Employee |  |  | ✓ |  |  |  |
| 2 | `employee_name` | Employee Name | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `department` | Department | Link | Department |  |  | ✓ |  |  |  |
| 5 | `designation` | Designation | Data |  |  |  | ✓ |  |  |  |
| 6 | `is_salary_withheld` | Is Salary Withheld | Check |  |  | 0 | ✓ |  |  |  |

### Payroll Period Date

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `start_date` | Start Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `end_date` | End Date | Date |  | ✓ |  | ✓ |  |  |  |

### Salary Component Account

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `company` | Company | Link | Company |  |  | ✓ |  |  |  |
| 2 | `account` | Account | Link | Account |  |  | ✓ |  |  | Default Bank / Cash account will be automatically updated in Salary Journal Entry when this mode is selected. |
| 3 | `liability_account` | Liability Account | Link | Account |  |  | ✓ |  |  | Liability account credited for employer contributions. Applicable only for Employer Contribution components, where Account is debited as the expense. |

### Salary Detail

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `salary_component` | Component | Link | Salary Component | ✓ |  | ✓ |  |  |  |
| 2 | `abbr` | Abbr | Data |  |  |  | ✓ |  |  |  |
| 3 | `column_break_3` |  | Column Break |  |  |  |  |  |  |  |
| 4 | `statistical_component` | Statistical Component | Check |  |  | 0 |  |  |  | If selected, the value specified or calculated in this component will not contribute to the earnings or deductions. However, it's value can be referenced by other components that can be added or deducted.  |
| 5 | `is_tax_applicable` | Is Tax Applicable | Check |  |  | 0 | ✓ |  |  |  |
| 6 | `is_flexible_benefit` | Is Flexible Benefit | Check |  |  | 0 |  |  |  |  |
| 7 | `variable_based_on_taxable_salary` | Variable Based On Taxable Salary | Check |  |  | 0 |  |  |  |  |
| 8 | `depends_on_payment_days` | Depends on Payment Days | Check |  |  | 0 | ✓ |  |  |  |
| 9 | `deduct_full_tax_on_selected_payroll_date` | Deduct Full Tax on Selected Payroll Date | Check |  |  | 0 |  |  |  |  |
| 10 | `section_break_2` | Condition and formula | Section Break |  |  |  |  |  |  |  |
| 11 | `condition` | Condition | Code | PythonExpression |  |  |  |  |  |  |
| 12 | `amount_based_on_formula` | Amount based on formula | Check |  |  | 0 |  |  |  |  |
| 13 | `formula` | Formula | Code | PythonExpression |  |  |  |  |  |  |
| 14 | `amount` | Amount | Currency | currency |  |  | ✓ |  |  |  |
| 15 | `do_not_include_in_total` | Do not include in total | Check |  |  | 0 |  |  |  |  |
| 16 | `default_amount` | Default Amount | Currency | currency |  |  |  |  |  |  |
| 17 | `additional_amount` | Additional Amount | Currency | currency |  |  |  |  | ✓ |  |
| 18 | `tax_on_flexible_benefit` | Tax on flexible benefit | Currency | currency |  |  |  |  |  |  |
| 19 | `tax_on_additional_salary` | Tax on additional salary | Currency | currency |  |  |  |  |  |  |
| 20 | `additional_salary` | Additional Salary  | Link | Additional Salary |  |  |  |  |  |  |
| 21 | `exempted_from_income_tax` | Exempted from Income Tax | Check |  |  | 0 |  |  |  |  |
| 22 | `section_break_5` | Component properties and references  | Section Break |  |  |  |  |  |  |  |
| 23 | `column_break_11` |  | Column Break |  |  |  |  |  |  |  |
| 24 | `section_break_19` |  | Section Break |  |  |  |  |  |  |  |
| 25 | `column_break_18` |  | Column Break |  |  |  |  |  |  |  |
| 26 | `column_break_24` |  | Column Break |  |  |  |  |  |  |  |
| 27 | `year_to_date` | Year To Date | Currency | currency |  |  |  |  |  | Total salary booked against this component for this employee from the beginning of the year (payroll period or fiscal year) up to the current salary slip's end date. |
| 28 | `is_recurring_additional_salary` | Is Recurring Additional Salary | Check |  |  | 0 |  |  |  |  |
| 29 | `do_not_include_in_accounts` | Do Not Include in Accounting Entries | Check |  |  | 0 |  |  |  | If enabled, the amount will be excluded from accounting entries during Journal Entry creation. |
| 30 | `accrual_component` | Accrual Component | Check |  |  | 0 | ✓ |  |  |  |

### Salary Slip Leave

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `leave_type` | Leave Type | Link | Leave Type |  |  | ✓ |  |  |  |
| 2 | `total_allocated_leaves` | Total Allocated Leave(s) | Float |  |  |  | ✓ |  |  |  |
| 3 | `expired_leaves` | Expired Leave(s) | Float |  |  |  | ✓ |  |  |  |
| 4 | `used_leaves` | Used Leave(s) | Float |  |  |  | ✓ |  |  |  |
| 5 | `pending_leaves` | Leave(s) Pending Approval | Float |  |  |  | ✓ |  |  |  |
| 6 | `available_leaves` | Available Leave(s) | Float |  |  |  | ✓ |  |  |  |

### Salary Slip Loan

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `loan` | Loan | Link | Loan | ✓ |  | ✓ |  |  |  |
| 2 | `loan_account` | Loan Account | Link | Account |  |  |  |  |  |  |
| 3 | `interest_income_account` | Interest Income Account | Link | Account |  |  | ✓ |  |  |  |
| 4 | `column_break_4` |  | Column Break |  |  |  |  |  |  |  |
| 5 | `principal_amount` | Principal Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 6 | `interest_amount` | Interest Amount | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 7 | `total_payment` | Total Payment | Currency | Company:company:default_currency |  |  | ✓ |  |  |  |
| 8 | `loan_repayment_entry` | Loan Repayment Entry | Link | Loan Repayment |  |  |  |  |  |  |
| 9 | `loan_product` | Loan Product | Link | Loan Product |  |  |  |  |  |  |

### Salary Slip Timesheet

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `time_sheet` | Time Sheet | Link | Timesheet | ✓ |  | ✓ |  |  |  |
| 2 | `working_hours` | Working Hours | Float |  |  |  | ✓ |  |  |  |

### Salary Withholding Cycle

*child table — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `from_date` | From Date | Date |  | ✓ |  | ✓ |  |  |  |
| 2 | `to_date` | To Date | Date |  | ✓ |  | ✓ |  |  |  |
| 3 | `is_salary_released` | Is Salary Released | Check |  |  | 0 | ✓ |  |  |  |
| 4 | `journal_entry` | Journal Entry | Link | Journal Entry |  |  | ✓ |  |  |  |

### Taxable Salary Slab

*child table · tracked — module Payroll, service `payroll`*

| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `from_amount` | From Amount | Currency | currency | ✓ | 0 | ✓ |  |  |  |
| 2 | `to_amount` | To Amount | Currency | currency |  |  | ✓ |  |  |  |
| 3 | `percent_deduction` | Percent Deduction | Percent |  | ✓ | 0 | ✓ |  |  |  |
| 4 | `condition` | Condition | Code |  |  |  | ✓ |  |  |  |
| 5 | `column_break_5` |  | Column Break |  |  |  |  |  |  |  |
| 6 | `html_6` |  | HTML | <h4>Condition Examples</h4> <ol> <li>Applying tax if employee born between 31-12-1937 and 01-01-1958 (Employees aged 60 to 80)<br> <code>Condition: date_of_birth&gt;date(1937, 12, 31) and date_of_birth&lt;date(1958, 01, 01)</code></li><br><li>Applying tax by employee gender<br> <code>Condition: gender=="Male"</code></li><br> <li>Applying tax by Salary Component<br> <code>Condition: base &gt; 10000</code></li></ol> |  |  |  |  |  |  |
