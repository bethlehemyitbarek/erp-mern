// Payroll Correction tool doc.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
  if (!doc.payroll_period) frappe.throw('Payroll Period is required');
}
export default { validate };
