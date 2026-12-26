// Port of job_requisition.py: headcount + status flow.
async function validate(doc, frappe) {
  if (!doc.designation) frappe.throw('Designation is required');
  if ((doc.no_of_positions ?? 0) <= 0) frappe.throw('No of Positions must be > 0');
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) { doc.status = 'Open & Approved'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
