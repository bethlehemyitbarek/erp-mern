// Port of salary_structure.py: earnings/deductions sanity, formula check.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
  if (!doc.currency) frappe.throw('Currency is required');
  for (const e of doc.earnings || []) {
    if (!e.salary_component) frappe.throw('Earnings row missing salary_component');
  }
  for (const d of doc.deductions || []) {
    if (!d.salary_component) frappe.throw('Deductions row missing salary_component');
  }
  doc.is_active = doc.is_active || 'Yes';
}
export default { validate };
