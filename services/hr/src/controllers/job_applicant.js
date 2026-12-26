// Port of job_applicant.py: email + job title + status.
async function validate(doc, frappe) {
  if (!doc.email_id) frappe.throw('Email Id is required');
  if (!doc.applicant_name) doc.applicant_name = doc.email_id.split('@')[0];
  doc.status = doc.status || 'Open';
}
export default { validate };
