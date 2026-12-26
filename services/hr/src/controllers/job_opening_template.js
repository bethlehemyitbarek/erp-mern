async function validate(doc, frappe) {
  if (!doc.job_title) frappe.throw('Job Title is required');
}
export default { validate };
