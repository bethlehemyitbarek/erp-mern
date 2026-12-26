// Log of asset events.
async function validate(doc, frappe) {
  if (!doc.asset) frappe.throw('Asset is required');
  doc.activity_type = doc.activity_type || 'Create';
}
export default { validate };
