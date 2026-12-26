// Port of employee_grievance.py.
async function validate(doc, frappe) {
  if (!doc.raised_by) frappe.throw('Raised By is required');
  if (!doc.grievance_type) frappe.throw('Grievance Type is required');
  doc.status = doc.status || 'Open';
}
export default { validate };
