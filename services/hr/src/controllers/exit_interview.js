// Port of exit_interview.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.interview_date) doc.interview_date = new Date();
}
export default { validate };
