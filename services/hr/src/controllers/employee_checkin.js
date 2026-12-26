// Port of employee_checkin.py: log type + time.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  doc.time = doc.time || new Date();
  doc.log_type = doc.log_type || 'IN';
  if (!['IN','OUT'].includes(doc.log_type)) frappe.throw('Log Type must be IN or OUT');
}
export default { validate };
