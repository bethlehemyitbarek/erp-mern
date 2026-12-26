// Port of appraisal_cycle.py: period + employees.
async function validate(doc, frappe) {
  if (!doc.cycle_name) frappe.throw('Cycle Name is required');
  if (!doc.start_date || !doc.end_date) frappe.throw('Start/End Date required');
  if (new Date(doc.start_date) > new Date(doc.end_date)) frappe.throw('Invalid period');
  doc.status = doc.status || 'In Progress';
}
export default { validate };
