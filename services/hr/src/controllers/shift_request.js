// Port of shift_request.py: approver + dates.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date required');
  if (new Date(doc.to_date) < new Date(doc.from_date)) frappe.throw('To Date before From Date');
  doc.status = doc.status || 'Draft';
}
function onSubmit(doc) { doc.status = 'Pending'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
