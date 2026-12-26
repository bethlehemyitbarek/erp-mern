// Port of interview_feedback.py: rating + result.
async function validate(doc, frappe) {
  if (!doc.interview) frappe.throw('Interview is required');
  if (!doc.interviewer) frappe.throw('Interviewer is required');
  if (doc.result && !['Cleared','Rejected','Under Review'].includes(doc.result)) {
    frappe.throw('Invalid result');
  }
}
export default { validate };
