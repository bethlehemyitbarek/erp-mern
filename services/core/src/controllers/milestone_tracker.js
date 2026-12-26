// Port of milestone_tracker.py.
async function validate(doc, frappe) {
  if (!doc.document_type) frappe.throw('Document Type is required');
}
export default { validate };
