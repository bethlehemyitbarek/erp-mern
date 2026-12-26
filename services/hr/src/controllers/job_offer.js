// Port of job_offer.py: terms + dates + status.
async function validate(doc, frappe) {
  if (!doc.job_applicant) frappe.throw('Job Applicant is required');
  if (!doc.offer_date) doc.offer_date = new Date();
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) { doc.status = 'Awaiting Response'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
