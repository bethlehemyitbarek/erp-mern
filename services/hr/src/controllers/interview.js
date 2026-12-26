// Port of interview.py: round + schedule + status.
async function validate(doc, frappe) {
  if (!doc.job_applicant) frappe.throw('Job Applicant is required');
  if (!doc.interview_round) frappe.throw('Interview Round is required');
  if (!doc.scheduled_on) frappe.throw('Scheduled On is required');
  doc.status = doc.status || 'Pending';
}
function onSubmit(doc) { doc.status = 'Under Review'; }
export default { validate, onSubmit };
