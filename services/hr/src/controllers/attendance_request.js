// Port of attendance_request.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date required');
  if (new Date(doc.to_date) < new Date(doc.from_date)) frappe.throw('Invalid window');
  doc.reason = doc.reason || 'Work From Home';
}
function onSubmit(doc) { doc.status = 'Approved'; }
export default { validate, onSubmit };
