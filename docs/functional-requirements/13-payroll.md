# W13: Payroll — Functional Requirements

> ERPNext-MERN · 44 DocTypes (25 standalone, 19 child) · 25 requirements

## Overview

Payroll: salary structures, components and assignments; salary slips with earnings/deductions; payroll entries and periods; additional salary, incentives, retention bonus and arrears; benefits and tax exemption handling; income tax slabs; gratuity.

## Requirements

### PY-01: Additional Salary [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-01 |
| Requirement Name | Additional Salary |
| Module | Payroll / DocType Additional Salary |
| Priority | P0 |
| Actor | System Manager, HR User, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/additional_salary.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\additional_salary\additional_salary.py` — 16 class members, 1 module functions; lifecycle hooks pending port: before_validate, on_submit, on_cancel, before_update_after_submit |
| Description | The system shall maintain Additional Salary records in the Payroll module. Each record shall be named per rule `naming_series:`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `naming_series` (Series), `employee` (Employee), `salary_component` (Salary Component), `amount` (Amount), `company` (Company), `currency` (Currency). References: `employee` → Employee; `salary_component` → Salary Component; `department` → Department; `company` → Company; `amended_from` → Additional Salary; `ref_doctype` → DocType; `currency` → Currency. Flags: `overwrite_salary_structure_amount`, `deduct_full_tax_on_selected_payroll_date`, `is_recurring`, `disabled`. The system shall reject the record with `Employee + Component required` when the rule fails. The system shall reject the record with `Payroll Date is required` when the rule fails. The system shall reject the record with `Amount cannot be zero` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 23 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Additional Salary, WHEN required fields (naming_series, employee, salary_component) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Additional Salary violating the rule, WHEN it is saved, THEN the system blocks with "Employee + Component required"<br>- GIVEN a Additional Salary violating the rule, WHEN it is saved, THEN the system blocks with "Payroll Date is required"<br>- GIVEN a Additional Salary violating the rule, WHEN it is saved, THEN the system blocks with "Amount cannot be zero"<br>- GIVEN a submitted Additional Salary, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `additional_salary` in service `payroll`; controller `services/payroll/controllers/additional_salary.js` |

### PY-02: Arrear [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-02 |
| Requirement Name | Arrear |
| Module | Payroll / DocType Arrear |
| Priority | P0 |
| Actor | System Manager, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/arrear.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\arrear\arrear.py` — 20 class members, 2 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Arrear records in the Payroll module. Each record shall be named per rule `format:{Arrear}/{employee}/{#####}`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `company` (Company), `payroll_period` (Payroll Period), `payroll_date` (Payroll Date), `arrear_start_date` (Arrear Start Date), `salary_structure` (Salary Structure), `currency` (Currency). References: `amended_from` → Arrear; `employee` → Employee; `company` → Company; `payroll_period` → Payroll Period; `salary_structure` → Salary Structure; `currency` → Currency. Child tables: `earning_arrears` (Payroll Correction Child); `deduction_arrears` (Payroll Correction Child); `accrual_arrears` (Payroll Correction Child); `salary_slip_arrears` (Arrear Salary Slip Detail). The system shall reject the record with `Employee is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Arrear, WHEN required fields (employee, company, payroll_period) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Arrear violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a submitted Arrear, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `arrear` in service `payroll`; controller `services/payroll/controllers/arrear.js` |

### PY-03: Bulk Salary Structure Assignment [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-03 |
| Requirement Name | Bulk Salary Structure Assignment |
| Module | Payroll / DocType Bulk Salary Structure Assignment |
| Priority | P2 |
| Actor | HR User, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/bulk_salary_structure_assignment.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\bulk_salary_structure_assignment\bulk_salary_structure_assignment.py` — 5 class members, 0 module functions |
| Description | The system shall maintain Bulk Salary Structure Assignment records in the Payroll module. Required fields: `salary_structure` (Salary Structure), `from_date` (From Date), `company` (Company). References: `salary_structure` → Salary Structure; `income_tax_slab` → Income Tax Slab; `payroll_payable_account` → Account; `branch` → Branch; `department` → Department; `designation` → Designation; `company` → Company; `employment_type` → Employment Type; `grade` → Employee Grade; `currency` → Currency. The system shall reject the record with `Salary Structure is required` when the rule fails. The system shall reject the record with `Select employees` when the rule fails. Reads/writes other doctypes: `Salary Structure Assignment`. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 19 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Bulk Salary Structure Assignment, WHEN required fields (salary_structure, from_date, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Bulk Salary Structure Assignment violating the rule, WHEN it is saved, THEN the system blocks with "Salary Structure is required"<br>- GIVEN a Bulk Salary Structure Assignment violating the rule, WHEN it is saved, THEN the system blocks with "Select employees" |
| System Impact | table `bulk_salary_structure_assignment` in service `payroll`; controller `services/payroll/controllers/bulk_salary_structure_assignment.js` |

### PY-04: Employee Benefit Application [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-04 |
| Requirement Name | Employee Benefit Application |
| Module | Payroll / DocType Employee Benefit Application |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User, Employee |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_benefit_application.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_benefit_application\employee_benefit_application.py` — 7 class members, 0 module functions; lifecycle hooks pending port: validate |
| Description | The system shall maintain Employee Benefit Application records in the Payroll module. Each record shall be named per rule `HR-BEN-APP-.YY.-.MM.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `date` (Date), `payroll_period` (Payroll Period), `employee_benefits` (Flexible Benefits), `currency` (Currency), `company` (Company). References: `employee` → Employee; `payroll_period` → Payroll Period; `department` → Department; `amended_from` → Employee Benefit Application; `currency` → Currency; `company` → Company. Child tables: `employee_benefits` (Employee Benefit Application Detail). Data model: 19 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Benefit Application, WHEN required fields (employee, date, payroll_period) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Employee Benefit Application, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `employee_benefit_application` in service `payroll`; controller `services/payroll/controllers/employee_benefit_application.js` |

### PY-05: Employee Benefit Claim [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-05 |
| Requirement Name | Employee Benefit Claim |
| Module | Payroll / DocType Employee Benefit Claim |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User, Employee |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_benefit_claim.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_benefit_claim\employee_benefit_claim.py` — 13 class members, 2 module functions; lifecycle hooks pending port: on_submit, on_cancel; whitelisted: get_benefit_components |
| Description | The system shall maintain Employee Benefit Claim records in the Payroll module. Each record shall be named per rule `HR-BEN-CLM-.YY.-.MM.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `earning_component` (Claim Benefit For), `claimed_amount` (Claimed Amount), `currency` (Currency), `company` (Company), `payroll_date` (Payroll Date). References: `employee` → Employee; `department` → Department; `earning_component` → Salary Component; `amended_from` → Employee Benefit Claim; `currency` → Currency; `company` → Company. The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Earning Component is required` when the rule fails. The system shall reject the record with `Claimed Amount must be > 0` when the rule fails. The system shall reject the record with `Claim Date after Payroll Date` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 16 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Benefit Claim, WHEN required fields (employee, earning_component, claimed_amount) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee Benefit Claim violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Employee Benefit Claim violating the rule, WHEN it is saved, THEN the system blocks with "Earning Component is required"<br>- GIVEN a Employee Benefit Claim violating the rule, WHEN it is saved, THEN the system blocks with "Claimed Amount must be > 0"<br>- GIVEN a Employee Benefit Claim violating the rule, WHEN it is saved, THEN the system blocks with "Claim Date after Payroll Date"<br>- GIVEN a submitted Employee Benefit Claim, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `employee_benefit_claim` in service `payroll`; controller `services/payroll/controllers/employee_benefit_claim.js` |

### PY-06: Employee Benefit Ledger [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-06 |
| Requirement Name | Employee Benefit Ledger |
| Module | Payroll / DocType Employee Benefit Ledger |
| Priority | P1 |
| Actor | System Administrator |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_benefit_ledger.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_benefit_ledger\employee_benefit_ledger.py` — 1 class members, 5 module functions |
| Description | The system shall maintain Employee Benefit Ledger records in the Payroll module. References: `employee` → Employee; `company` → Company; `payroll_period` → Payroll Period; `salary_component` → Salary Component; `salary_slip` → Salary Slip; `reference_doctype` → DocType. Flags: `flexible_benefit`. The system shall reject the record with `Employee + Component required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 17 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a Employee Benefit Ledger violating the rule, WHEN it is saved, THEN the system blocks with "Employee + Component required" |
| System Impact | table `employee_benefit_ledger` in service `payroll`; controller `services/payroll/controllers/employee_benefit_ledger.js` |

### PY-07: Employee Incentive [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-07 |
| Requirement Name | Employee Incentive |
| Module | Payroll / DocType Employee Incentive |
| Priority | P0 |
| Actor | HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_incentive.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_incentive\employee_incentive.py` — 5 class members, 0 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Employee Incentive records in the Payroll module. Each record shall be named per rule `HR-EINV-.YY.-.MM.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `incentive_amount` (Incentive Amount), `payroll_date` (Payroll Date), `salary_component` (Salary Component), `currency` (Currency), `company` (Company). References: `employee` → Employee; `amended_from` → Employee Incentive; `department` → Department; `salary_component` → Salary Component; `currency` → Currency; `company` → Company. The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Incentive Amount must be > 0` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 13 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Incentive, WHEN required fields (employee, incentive_amount, payroll_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee Incentive violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Employee Incentive violating the rule, WHEN it is saved, THEN the system blocks with "Incentive Amount must be > 0"<br>- GIVEN a submitted Employee Incentive, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `employee_incentive` in service `payroll`; controller `services/payroll/controllers/employee_incentive.js` |

### PY-08: Employee Other Income [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-08 |
| Requirement Name | Employee Other Income |
| Module | Payroll / DocType Employee Other Income |
| Priority | P0 |
| Actor | HR Manager, HR User, Employee |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_other_income.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_other_income\employee_other_income.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Employee Other Income records in the Payroll module. Each record shall be named per rule `HR-INCOME-.######`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `payroll_period` (Payroll Period), `company` (Company), `amount` (Amount). References: `employee` → Employee; `payroll_period` → Payroll Period; `company` → Company; `amended_from` → Employee Other Income. The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Payroll Period is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 11 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Other Income, WHEN required fields (employee, payroll_period, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee Other Income violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Employee Other Income violating the rule, WHEN it is saved, THEN the system blocks with "Payroll Period is required"<br>- GIVEN a submitted Employee Other Income, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `employee_other_income` in service `payroll`; controller `services/payroll/controllers/employee_other_income.js` |

### PY-09: Employee Tax Exemption Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-09 |
| Requirement Name | Employee Tax Exemption Category |
| Module | Payroll / DocType Employee Tax Exemption Category |
| Priority | P1 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_tax_exemption_category.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_tax_exemption_category\employee_tax_exemption_category.py` — 0 class members, 0 module functions |
| Description | The system shall maintain Employee Tax Exemption Category records in the Payroll module. Each record shall be named per rule `Prompt`. Flags: `is_active`. The system shall reject the record with `Max amount cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 3 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a Employee Tax Exemption Category violating the rule, WHEN it is saved, THEN the system blocks with "Max amount cannot be negative" |
| System Impact | table `employee_tax_exemption_category` in service `payroll`; controller `services/payroll/controllers/employee_tax_exemption_category.js` |

### PY-10: Employee Tax Exemption Declaration [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-10 |
| Requirement Name | Employee Tax Exemption Declaration |
| Module | Payroll / DocType Employee Tax Exemption Declaration |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User, Employee |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_tax_exemption_declaration.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_tax_exemption_declaration\employee_tax_exemption_declaration.py` — 4 class members, 1 module functions; whitelisted: make_proof_submission |
| Description | The system shall maintain Employee Tax Exemption Declaration records in the Payroll module. Each record shall be named per rule `HR-TAX-DEC-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `payroll_period` (Payroll Period), `currency` (Currency). References: `employee` → Employee; `department` → Department; `payroll_period` → Payroll Period; `company` → Company; `amended_from` → Employee Tax Exemption Declaration; `currency` → Currency. Child tables: `declarations` (Employee Tax Exemption Declaration Category). The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Payroll Period is required` when the rule fails. The system shall reject the record with `${d.exemption_sub_category} exceeds max ${d.max_amount}` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 14 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Tax Exemption Declaration, WHEN required fields (employee, payroll_period, currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee Tax Exemption Declaration violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Employee Tax Exemption Declaration violating the rule, WHEN it is saved, THEN the system blocks with "Payroll Period is required"<br>- GIVEN a Employee Tax Exemption Declaration violating the rule, WHEN it is saved, THEN the system blocks with "${d.exemption_sub_category} exceeds max ${d.max_amount}"<br>- GIVEN a submitted Employee Tax Exemption Declaration, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `employee_tax_exemption_declaration` in service `payroll`; controller `services/payroll/controllers/employee_tax_exemption_declaration.js` |

### PY-11: Employee Tax Exemption Proof Submission [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-11 |
| Requirement Name | Employee Tax Exemption Proof Submission |
| Module | Payroll / DocType Employee Tax Exemption Proof Submission |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User, Employee |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_tax_exemption_proof_submission.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_tax_exemption_proof_submission\employee_tax_exemption_proof_submission.py` — 4 class members, 0 module functions |
| Description | The system shall maintain Employee Tax Exemption Proof Submission records in the Payroll module. Each record shall be named per rule `HR-TAX-PRF-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `submission_date` (Submission Date), `payroll_period` (Payroll Period), `company` (Company), `currency` (Currency). References: `employee` → Employee; `department` → Department; `payroll_period` → Payroll Period; `company` → Company; `amended_from` → Employee Tax Exemption Proof Submission; `currency` → Currency. Child tables: `tax_exemption_proofs` (Employee Tax Exemption Proof Submission Detail). The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Payroll Period is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 18 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Tax Exemption Proof Submission, WHEN required fields (employee, submission_date, payroll_period) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee Tax Exemption Proof Submission violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Employee Tax Exemption Proof Submission violating the rule, WHEN it is saved, THEN the system blocks with "Payroll Period is required"<br>- GIVEN a submitted Employee Tax Exemption Proof Submission, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `employee_tax_exemption_proof_submission` in service `payroll`; controller `services/payroll/controllers/employee_tax_exemption_proof_submission.js` |

### PY-12: Employee Tax Exemption Sub Category [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-12 |
| Requirement Name | Employee Tax Exemption Sub Category |
| Module | Payroll / DocType Employee Tax Exemption Sub Category |
| Priority | P1 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/employee_tax_exemption_sub_category.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\employee_tax_exemption_sub_category\employee_tax_exemption_sub_category.py` — 1 class members, 0 module functions |
| Description | The system shall maintain Employee Tax Exemption Sub Category records in the Payroll module. Each record shall be named per rule `Prompt`. Required fields: `exemption_category` (Tax Exemption Category). References: `exemption_category` → Employee Tax Exemption Category. Flags: `is_active`. The system shall reject the record with `Max amount cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 4 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Employee Tax Exemption Sub Category, WHEN required fields (exemption_category) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Employee Tax Exemption Sub Category violating the rule, WHEN it is saved, THEN the system blocks with "Max amount cannot be negative" |
| System Impact | table `employee_tax_exemption_sub_category` in service `payroll`; controller `services/payroll/controllers/employee_tax_exemption_sub_category.js` |

### PY-13: Gratuity [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-13 |
| Requirement Name | Gratuity |
| Module | Payroll / DocType Gratuity |
| Priority | P0 |
| Actor | HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/gratuity.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\gratuity\gratuity.py` — 22 class members, 1 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Gratuity records in the Payroll module. Each record shall be named per rule `HR-GRA-PAY-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `company` (Company), `posting_date` (Posting date), `amount` (Total Amount), `gratuity_rule` (Gratuity Rule). References: `employee` → Employee; `company` → Company; `expense_account` → Account; `mode_of_payment` → Mode of Payment; `gratuity_rule` → Gratuity Rule; `department` → Department; `amended_from` → Gratuity; `payable_account` → Account; `cost_center` → Cost Center; `salary_component` → Salary Component. Flags: `pay_via_salary_slip`. The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Gratuity Rule is required` when the rule fails. The system shall reject the record with `Payable amount cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate, onSubmit. Data model: 23 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Gratuity, WHEN required fields (employee, company, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Gratuity violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Gratuity violating the rule, WHEN it is saved, THEN the system blocks with "Gratuity Rule is required"<br>- GIVEN a Gratuity violating the rule, WHEN it is saved, THEN the system blocks with "Payable amount cannot be negative"<br>- GIVEN a submitted Gratuity, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `gratuity` in service `payroll`; controller `services/payroll/controllers/gratuity.js` |

### PY-14: Gratuity Rule [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-14 |
| Requirement Name | Gratuity Rule |
| Module | Payroll / DocType Gratuity Rule |
| Priority | P1 |
| Actor | HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/gratuity_rule.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\gratuity_rule\gratuity_rule.py` — 1 class members, 1 module functions |
| Description | The system shall maintain Gratuity Rule records in the Payroll module. Each record shall be named per rule `Prompt`. Required fields: `calculate_gratuity_amount_based_on` (Calculate Gratuity Amount Based On), `applicable_earnings_component` (Applicable Earnings Component), `gratuity_rule_slabs` (Current Work Experience). Child tables: `gratuity_rule_slabs` (Gratuity Rule Slab). Flags: `disable`. The system shall reject the record with `Slab years cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 12 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Gratuity Rule, WHEN required fields (calculate_gratuity_amount_based_on, applicable_earnings_component, gratuity_rule_slabs) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Gratuity Rule violating the rule, WHEN it is saved, THEN the system blocks with "Slab years cannot be negative" |
| System Impact | table `gratuity_rule` in service `payroll`; controller `services/payroll/controllers/gratuity_rule.js` |

### PY-15: Income Tax Slab [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-15 |
| Requirement Name | Income Tax Slab |
| Module | Payroll / DocType Income Tax Slab |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/income_tax_slab.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\income_tax_slab\income_tax_slab.py` — 2 class members, 5 module functions |
| Description | The system shall maintain Income Tax Slab records in the Payroll module. Each record shall be named per rule `Prompt`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `effective_from` (Effective from), `slabs` (Taxable Salary Slabs), `currency` (Currency). References: `amended_from` → Income Tax Slab; `company` → Company; `currency` → Currency. Child tables: `slabs` (Taxable Salary Slab); `other_taxes_and_charges` (Income Tax Slab Other Charges). Flags: `allow_tax_exemption`, `disabled`. The system shall reject the record with `Company is required` when the rule fails. The system shall reject the record with `Income Tax Slab needs slabs` when the rule fails. The system shall reject the record with `Slab rate must be 0-100` when the rule fails. The system shall reject the record with `Slab ranges must be ascending` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 16 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Income Tax Slab, WHEN required fields (effective_from, slabs, currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Income Tax Slab violating the rule, WHEN it is saved, THEN the system blocks with "Company is required"<br>- GIVEN a Income Tax Slab violating the rule, WHEN it is saved, THEN the system blocks with "Income Tax Slab needs slabs"<br>- GIVEN a Income Tax Slab violating the rule, WHEN it is saved, THEN the system blocks with "Slab rate must be 0-100"<br>- GIVEN a Income Tax Slab violating the rule, WHEN it is saved, THEN the system blocks with "Slab ranges must be ascending"<br>- GIVEN a submitted Income Tax Slab, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `income_tax_slab` in service `payroll`; controller `services/payroll/controllers/income_tax_slab.js` |

### PY-16: Payroll Correction [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-16 |
| Requirement Name | Payroll Correction |
| Module | Payroll / DocType Payroll Correction |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/payroll_correction.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\payroll_correction\payroll_correction.py` — 10 class members, 0 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Payroll Correction records in the Payroll module. Each record shall be named per rule `format:PAYCORR-{payroll_period}-{#####}`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `company` (Company), `payroll_period` (Payroll Period), `month_for_lwp_reversal` (Select Month for LWP Reversal), `salary_slip_reference` (Salary Slip Reference), `days_to_reverse` (Days to Reverse), `payroll_date` (Payroll Date). References: `amended_from` → Payroll Correction; `employee` → Employee; `company` → Company; `currency` → Currency; `payroll_period` → Payroll Period; `salary_slip_reference` → Salary Slip. Child tables: `earning_arrears` (Payroll Correction Child); `deduction_arrears` (Payroll Correction Child); `accrual_arrears` (Payroll Correction Child). The system shall reject the record with `Company is required` when the rule fails. The system shall reject the record with `Payroll Period is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 21 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Payroll Correction, WHEN required fields (employee, company, payroll_period) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payroll Correction violating the rule, WHEN it is saved, THEN the system blocks with "Company is required"<br>- GIVEN a Payroll Correction violating the rule, WHEN it is saved, THEN the system blocks with "Payroll Period is required"<br>- GIVEN a submitted Payroll Correction, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `payroll_correction` in service `payroll`; controller `services/payroll/controllers/payroll_correction.js` |

### PY-17: Payroll Entry [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-17 |
| Requirement Name | Payroll Entry |
| Module | Payroll / DocType Payroll Entry |
| Priority | P0 |
| Actor | HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/payroll_entry.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\payroll_entry\payroll_entry.py` — 54 class members, 22 module functions; lifecycle hooks pending port: onload, on_submit, on_cancel; whitelisted: get_start_end_dates, get_end_date |
| Description | The system shall maintain Payroll Entry records in the Payroll module. Each record shall be named per rule `HR-PRUN-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `company` (Company), `start_date` (Start Date), `end_date` (End Date), `cost_center` (Cost Center), `currency` (Currency), `exchange_rate` (Exchange Rate), `payroll_payable_account` (Payroll Payable Account). References: `company` → Company; `branch` → Branch; `department` → Department; `designation` → Designation; `cost_center` → Cost Center; `project` → Project; `payment_account` → Account; `amended_from` → Payroll Entry; `bank_account` → Bank Account; `currency` → Currency; `payroll_payable_account` → Account; `grade` → Employee Grade. Child tables: `employees` (Payroll Employee Detail). Flags: `validate_attendance`, `salary_slip_based_on_timesheet`, `deduct_tax_for_unsubmitted_tax_exemption_proof`, `salary_slips_created`, `salary_slips_submitted`. The system shall reject the record with `Company is required` when the rule fails. The system shall reject the record with `Start/End Date required` when the rule fails. The system shall reject the record with `End before Start` when the rule fails. Reads/writes other doctypes: `Salary Slip`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 45 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Payroll Entry, WHEN required fields (posting_date, company, start_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payroll Entry violating the rule, WHEN it is saved, THEN the system blocks with "Company is required"<br>- GIVEN a Payroll Entry violating the rule, WHEN it is saved, THEN the system blocks with "Start/End Date required"<br>- GIVEN a Payroll Entry violating the rule, WHEN it is saved, THEN the system blocks with "End before Start"<br>- GIVEN a submitted Payroll Entry, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `payroll_entry` in service `payroll`; controller `services/payroll/controllers/payroll_entry.js` |

### PY-18: Payroll Period [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-18 |
| Requirement Name | Payroll Period |
| Module | Payroll / DocType Payroll Period |
| Priority | P1 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/payroll_period.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\payroll_period\payroll_period.py` — 3 class members, 3 module functions |
| Description | The system shall maintain Payroll Period records in the Payroll module. Each record shall be named per rule `Prompt`. Required fields: `company` (Company), `start_date` (Start Date), `end_date` (End Date). References: `company` → Company. Child tables: `periods` (Payroll Period Date). The system shall reject the record with `Start/End Date required` when the rule fails. The system shall reject the record with `Invalid period` when the rule fails. The system shall reject the record with `Company is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 6 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Payroll Period, WHEN required fields (company, start_date, end_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Payroll Period violating the rule, WHEN it is saved, THEN the system blocks with "Start/End Date required"<br>- GIVEN a Payroll Period violating the rule, WHEN it is saved, THEN the system blocks with "Invalid period"<br>- GIVEN a Payroll Period violating the rule, WHEN it is saved, THEN the system blocks with "Company is required" |
| System Impact | table `payroll_period` in service `payroll`; controller `services/payroll/controllers/payroll_period.js` |

### PY-19: Payroll Settings [P2]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-19 |
| Requirement Name | Payroll Settings |
| Module | Payroll / DocType Payroll Settings |
| Priority | P2 |
| Actor | System Manager, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/payroll_settings.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\payroll_settings\payroll_settings.py` — 4 class members, 0 module functions; lifecycle hooks pending port: on_update |
| Description | The system shall maintain Payroll Settings records in the Payroll module. References: `sender` → Email Account; `email_template` → Email Template; `sender_copy` → Email Account. Flags: `include_holidays_in_total_working_days`, `disable_rounded_total`, `email_salary_slip_to_employee`, `encrypt_salary_slips_in_emails`, `show_leave_balances_in_salary_slip`, `process_payroll_accounting_entry_based_on_employee`, `consider_marked_attendance_on_holidays`, `create_overtime_slip`, `mandatory_benefit_application`. The system shall reject the record with `Cannot be negative` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 26 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a Payroll Settings violating the rule, WHEN it is saved, THEN the system blocks with "Cannot be negative" |
| System Impact | table `payroll_settings` in service `payroll`; controller `services/payroll/controllers/payroll_settings.js` |

### PY-20: Retention Bonus [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-20 |
| Requirement Name | Retention Bonus |
| Module | Payroll / DocType Retention Bonus |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/retention_bonus.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\retention_bonus\retention_bonus.py` — 5 class members, 0 module functions; lifecycle hooks pending port: on_submit, on_cancel |
| Description | The system shall maintain Retention Bonus records in the Payroll module. Each record shall be named per rule `HR-RTB-.YYYY.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `employee` (Employee), `bonus_payment_date` (Bonus Payment Date), `bonus_amount` (Bonus Amount), `salary_component` (Salary Component), `currency` (Currency). References: `company` → Company; `employee` → Employee; `amended_from` → Retention Bonus; `department` → Department; `salary_component` → Salary Component; `currency` → Currency. The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Bonus Amount must be > 0` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 14 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Retention Bonus, WHEN required fields (company, employee, bonus_payment_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Retention Bonus violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Retention Bonus violating the rule, WHEN it is saved, THEN the system blocks with "Bonus Amount must be > 0"<br>- GIVEN a submitted Retention Bonus, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `retention_bonus` in service `payroll`; controller `services/payroll/controllers/retention_bonus.js` |

### PY-21: Salary Component [P1]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-21 |
| Requirement Name | Salary Component |
| Module | Payroll / DocType Salary Component |
| Priority | P1 |
| Actor | HR User, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/salary_component.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\salary_component\salary_component.py` — 10 class members, 0 module functions; lifecycle hooks pending port: before_validate, on_update |
| Description | The system shall maintain Salary Component records in the Payroll module. Each record shall be named per rule `field:salary_component`. Required fields: `salary_component` (Name), `salary_component_abbr` (Abbr), `type` (Type). Child tables: `accounts` (Salary Component Account). Flags: `is_tax_applicable`, `depends_on_payment_days`, `do_not_include_in_total`, `deduct_full_tax_on_selected_payroll_date`, `disabled`, `statistical_component`, `is_flexible_benefit`, `variable_based_on_taxable_salary`, `amount_based_on_formula`, `round_to_the_nearest_integer`, `exempted_from_income_tax`, `is_income_tax_component`, `remove_if_zero_valued`, `do_not_include_in_accounts`, `arrear_component`, `accrual_component`, `final_cycle_accrual_payout`. The system shall reject the record with `Salary Component name is required` when the rule fails. The system shall reject the record with `Type must be Earning or Deduction` when the rule fails. Business logic hooks executed on the document pipeline: autoname, validate. Data model: 36 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Salary Component, WHEN required fields (salary_component, salary_component_abbr, type) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Salary Component violating the rule, WHEN it is saved, THEN the system blocks with "Salary Component name is required"<br>- GIVEN a Salary Component violating the rule, WHEN it is saved, THEN the system blocks with "Type must be Earning or Deduction" |
| System Impact | table `salary_component` in service `payroll`; controller `services/payroll/controllers/salary_component.js` |

### PY-22: Salary Slip [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-22 |
| Requirement Name | Salary Slip |
| Module | Payroll / DocType Salary Slip |
| Priority | P0 |
| Actor | HR User, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/salary_slip.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\salary_slip\salary_slip.py` — 112 class members, 13 module functions; lifecycle hooks pending port: autoname, on_update, on_submit, on_cancel, on_trash; whitelisted: make_salary_slip_from_timesheet, enqueue_email_salary_slips |
| Description | The system shall maintain Salary Slip records in the Payroll module. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `posting_date` (Posting Date), `employee` (Employee), `company` (Company), `salary_structure` (Salary Structure), `total_working_days` (Working Days), `payment_days` (Payment Days), `currency` (Currency), `exchange_rate` (Exchange Rate). References: `employee` → Employee; `department` → Department; `designation` → Designation; `branch` → Branch; `journal_entry` → Journal Entry; `payroll_entry` → Payroll Entry; `company` → Company; `letter_head` → Letter Head; `salary_structure` → Salary Structure; `amended_from` → Salary Slip; `currency` → Currency; `salary_withholding` → Salary Withholding; `current_payroll_period` → Payroll Period. Child tables: `timesheets` (Salary Slip Timesheet); `earnings` (Salary Detail); `deductions` (Salary Detail); `leave_details` (Salary Slip Leave); `accrued_benefits` (Employee Benefit Detail); `employer_contributions` (Salary Detail). Flags: `salary_slip_based_on_timesheet`, `deduct_tax_for_unsubmitted_tax_exemption_proof`. Business logic hooks executed on the document pipeline: validate, onSubmit, onCancel. Data model: 99 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Salary Slip, WHEN required fields (posting_date, employee, company) are missing, THEN the system blocks save with a validation error<br>- GIVEN a submitted Salary Slip, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `salary_slip` in service `payroll`; controller `services/payroll/controllers/salary_slip.js` |

### PY-23: Salary Structure [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-23 |
| Requirement Name | Salary Structure |
| Module | Payroll / DocType Salary Structure |
| Priority | P0 |
| Actor | HR User, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/salary_structure.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\salary_structure\salary_structure.py` — 19 class members, 8 module functions; lifecycle hooks pending port: before_validate, before_update_after_submit, on_update, on_update_after_submit; whitelisted: make_salary_slip, get_employees |
| Description | The system shall maintain Salary Structure records in the Payroll module. Each record shall be named per rule `Prompt`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `company` (Company), `is_active` (Is Active), `currency` (Currency). References: `company` → Company; `letter_head` → Letter Head; `salary_component` → Salary Component; `mode_of_payment` → Mode of Payment; `payment_account` → Account; `amended_from` → Salary Structure; `currency` → Currency. Child tables: `earnings` (Salary Detail); `deductions` (Salary Detail); `employer_contributions` (Salary Detail); `employee_benefits` (Employee Benefit Detail). Flags: `salary_slip_based_on_timesheet`. The system shall reject the record with `Company is required` when the rule fails. The system shall reject the record with `Currency is required` when the rule fails. The system shall reject the record with `Earnings row missing salary_component` when the rule fails. The system shall reject the record with `Deductions row missing salary_component` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 31 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Salary Structure, WHEN required fields (company, is_active, currency) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Salary Structure violating the rule, WHEN it is saved, THEN the system blocks with "Company is required"<br>- GIVEN a Salary Structure violating the rule, WHEN it is saved, THEN the system blocks with "Currency is required"<br>- GIVEN a Salary Structure violating the rule, WHEN it is saved, THEN the system blocks with "Earnings row missing salary_component"<br>- GIVEN a Salary Structure violating the rule, WHEN it is saved, THEN the system blocks with "Deductions row missing salary_component"<br>- GIVEN a submitted Salary Structure, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `salary_structure` in service `payroll`; controller `services/payroll/controllers/salary_structure.js` |

### PY-24: Salary Structure Assignment [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-24 |
| Requirement Name | Salary Structure Assignment |
| Module | Payroll / DocType Salary Structure Assignment |
| Priority | P0 |
| Actor | System Manager, HR Manager, HR User |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/salary_structure_assignment.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\salary_structure_assignment\salary_structure_assignment.py` — 27 class members, 5 module functions; lifecycle hooks pending port: before_update_after_submit, on_update_after_submit; whitelisted: get_employee_currency, get_compensation |
| Description | The system shall maintain Salary Structure Assignment records in the Payroll module. Each record shall be named per rule `HR-SSA-.YY.-.MM.-.#####`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `salary_structure` (Salary Structure), `from_date` (From Date), `company` (Company), `currency` (Currency). References: `employee` → Employee; `department` → Department; `designation` → Designation; `salary_structure` → Salary Structure; `company` → Company; `amended_from` → Salary Structure Assignment; `income_tax_slab` → Income Tax Slab; `employee_promotion` → Employee Promotion; `currency` → Currency; `payroll_payable_account` → Account; `grade` → Employee Grade. Child tables: `payroll_cost_centers` (Employee Cost Center); `employee_benefits` (Employee Benefit Detail). The system shall reject the record with `Employee + Salary Structure required` when the rule fails. The system shall reject the record with `From Date is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 33 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Salary Structure Assignment, WHEN required fields (employee, salary_structure, from_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Salary Structure Assignment violating the rule, WHEN it is saved, THEN the system blocks with "Employee + Salary Structure required"<br>- GIVEN a Salary Structure Assignment violating the rule, WHEN it is saved, THEN the system blocks with "From Date is required"<br>- GIVEN a submitted Salary Structure Assignment, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `salary_structure_assignment` in service `payroll`; controller `services/payroll/controllers/salary_structure_assignment.js` |

### PY-25: Salary Withholding [P0]

| Field | Value |
|---|---|
| Functional Requirement ID | PY-25 |
| Requirement Name | Salary Withholding |
| Module | Payroll / DocType Salary Withholding |
| Priority | P0 |
| Actor | System Manager, HR Manager |
| Source | ERPNext Payroll module — doctype spec `payroll/doctypes/salary_withholding.json` + ported controller |
| Python Source | `hrms\hrms\payroll\doctype\salary_withholding\salary_withholding.py` — 7 class members, 5 module functions; whitelisted: get_payroll_frequency |
| Description | The system shall maintain Salary Withholding records in the Payroll module. Each record shall be named per rule `format:SAL-WTH-{#####}`. The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`. Required fields: `employee` (Employee), `number_of_withholding_cycles` (Number of Withholding Cycles), `posting_date` (Posting Date), `from_date` (From Date), `to_date` (To Date). References: `employee` → Employee; `company` → Company; `amended_from` → Salary Withholding. Child tables: `cycles` (Salary Withholding Cycle). The system shall reject the record with `Employee is required` when the rule fails. The system shall reject the record with `Salary Component is required` when the rule fails. The system shall reject the record with `Payroll Period is required` when the rule fails. Business logic hooks executed on the document pipeline: validate. Data model: 21 spec fields — see Data Model §Payroll. |
| Acceptance Criteria | - GIVEN a new Salary Withholding, WHEN required fields (employee, number_of_withholding_cycles, posting_date) are missing, THEN the system blocks save with a validation error<br>- GIVEN a Salary Withholding violating the rule, WHEN it is saved, THEN the system blocks with "Employee is required"<br>- GIVEN a Salary Withholding violating the rule, WHEN it is saved, THEN the system blocks with "Salary Component is required"<br>- GIVEN a Salary Withholding violating the rule, WHEN it is saved, THEN the system blocks with "Payroll Period is required"<br>- GIVEN a submitted Salary Withholding, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed |
| System Impact | table `salary_withholding` in service `payroll`; controller `services/payroll/controllers/salary_withholding.js` |

## Child-Table Coverage

The following child tables are governed by their parent requirements above:

- **Arrear Salary Slip Detail** (`arrear_salary_slip_detail`) — child rows
- **Employee Benefit Application Detail** (`employee_benefit_application_detail`) — child rows
- **Employee Benefit Detail** (`employee_benefit_detail`) — child rows
- **Employee Cost Center** (`employee_cost_center`) — child rows
- **Employee Tax Exemption Declaration Category** (`employee_tax_exemption_declaration_category`) — child rows
- **Employee Tax Exemption Proof Submission Detail** (`employee_tax_exemption_proof_submission_detail`) — child rows
- **Gratuity Applicable Component** (`gratuity_applicable_component`) — child rows
- **Gratuity Rule Slab** (`gratuity_rule_slab`) — child rows
- **Income Tax Slab Other Charges** (`income_tax_slab_other_charges`) — child rows
- **Payroll Correction Child** (`payroll_correction_child`) — child rows
- **Payroll Employee Detail** (`payroll_employee_detail`) — child rows
- **Payroll Period Date** (`payroll_period_date`) — child rows
- **Salary Component Account** (`salary_component_account`) — child rows
- **Salary Detail** (`salary_detail`) — child rows
- **Salary Slip Leave** (`salary_slip_leave`) — child rows
- **Salary Slip Loan** (`salary_slip_loan`) — child rows
- **Salary Slip Timesheet** (`salary_slip_timesheet`) — child rows
- **Salary Withholding Cycle** (`salary_withholding_cycle`) — child rows
- **Taxable Salary Slab** (`taxable_salary_slab`) — child rows

## ERPNext Source Surface (fixtures — porting status)

**Dashboard Chart** (4):

- Benefit Claims
- Department Wise Salary(Last Month)
- Designation Wise Salary(Last Month)
- Outgoing Salary

**Insights Workbook** (1):

- Payroll

**Module Onboarding** (1):

- Run your first payroll

**Notification** (1):

- Retention Bonus (Email)

**Number Card** (6):

- Benefit Claims (This Month)
- Tax Exemption Proofs (This Year)
- Total Declaration Submitted
- Total Incentive Given(Last month)
- Total Outgoing Salary(Last month)
- Total Salary Structure

**Print Format** (3):

- Salary Slip Classic
- Salary Slip Compact
- Salary Slip Detailed

**Report** (8):

| Report | Type | Ref DocType | Impl | Roles | Status |
|---|---|---|---|---|---|
| Accrued Earnings Report | Script Report | Employee Benefit Ledger | .py script | System Manager, HR Manager, HR User | not ported |
| Bank Remittance | Script Report | Payroll Entry | .py script | HR Manager | not ported |
| Employee CTC Break-up | Script Report | Employee | .py script | HR Manager, System Manager, HR User, Employee | not ported |
| Income Tax Computation | Script Report | Salary Slip | .py script | HR User, HR Manager | not ported |
| Income Tax Deductions | Script Report | Salary Slip | .py script | HR User, HR Manager | not ported |
| Salary Payments Based On Payment Mode | Script Report | Salary Slip | .py script | HR User, HR Manager | not ported |
| Salary Payments via ECS | Script Report | Salary Slip | .py script | HR Manager, HR User | not ported |
| Salary Register | Script Report | Salary Slip | .py script | HR User, HR Manager | not ported |

**Sidebar** (1):

- Payroll

**Workspace** (1):

- Payroll

## Module-Level Python Surface (not tied to a doctype)

| File | Functions | Whitelisted |
|---|---|---|
| `payroll/utils.py` | 16 | get_payroll_settings_for_payment_days, get_years |
