// Port of supplier_scorecard_standing.py: name + weight rules.
async function validate(doc, frappe) {
  if (!doc.standing_name) frappe.throw('Standing Name is required');
  if (doc.max_grade == null || doc.min_grade == null) {
    frappe.throw('Grade range is required');
  }
  if (doc.max_grade < doc.min_grade) {
    frappe.throw('Max Grade cannot be less than Min Grade');
  }
}
export default { validate };
