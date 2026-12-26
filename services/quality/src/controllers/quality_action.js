// Port of quality_action.py.
async function validate(doc, frappe) {
  if (!doc.action) frappe.throw('Action is required');
  if (!doc.document_type) frappe.throw('Document Type is required');
  doc.status = doc.status || 'Open';
}
export default { validate };
