// Port of milestone.py: milestone target tracking.
async function validate(doc, frappe) {
  if (!doc.milestone) frappe.throw('Milestone is required');
  if (doc.milestone_value != null && doc.milestone_value < 0) {
    frappe.throw('Milestone value cannot be negative');
  }
}
export default { validate };
