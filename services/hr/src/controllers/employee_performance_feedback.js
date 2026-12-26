async function validate(doc, frappe) {
  if (!doc.employee || !doc.reviewer) frappe.throw('Employee + Reviewer required');
  if (doc.total_score != null && (doc.total_score < 0 || doc.total_score > 5)) {
    frappe.throw('Score must be 0-5');
  }
}
export default { validate };
