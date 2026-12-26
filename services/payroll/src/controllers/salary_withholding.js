// Port of salary_withholding.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.salary_component) frappe.throw('Salary Component is required');
  if (!doc.payroll_period) frappe.throw('Payroll Period is required');
}
export default { validate };
