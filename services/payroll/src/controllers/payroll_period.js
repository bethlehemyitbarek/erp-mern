// Port of payroll_period.py.
async function validate(doc, frappe) {
  if (!doc.start_date || !doc.end_date) frappe.throw('Start/End Date required');
  if (new Date(doc.end_date) <= new Date(doc.start_date)) frappe.throw('Invalid period');
  if (!doc.company) frappe.throw('Company is required');
}
export default { validate };
