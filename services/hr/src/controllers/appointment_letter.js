// Port of appointment_letter.py.
async function validate(doc, frappe) {
  if (!doc.job_applicant) frappe.throw('Job Applicant is required');
  if (!doc.appointment_date) doc.appointment_date = new Date();
}
export default { validate };
