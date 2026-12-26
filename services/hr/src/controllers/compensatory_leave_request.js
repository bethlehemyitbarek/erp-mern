// Port of compensatory_leave_request.py.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.leave_type) frappe.throw('Employee + Leave Type required');
  if (!doc.work_from_date || !doc.work_end_date) frappe.throw('Work dates required');
}
function onSubmit(doc) { doc.status = 'Approved'; }
export default { validate, onSubmit };
