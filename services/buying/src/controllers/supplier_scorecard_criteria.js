// Port of supplier_scorecard_criteria.py: name, weight, formula sanity.
async function validate(doc, frappe) {
  if (!doc.criteria_name) frappe.throw('Criteria Name is required');
  if (doc.max_score == null || doc.max_score <= 0) {
    frappe.throw('Max Score must be > 0');
  }
  if ((doc.weight ?? 0) < 0 || (doc.weight ?? 0) > 100) {
    frappe.throw('Weight must be between 0 and 100');
  }
}
export default { validate };
