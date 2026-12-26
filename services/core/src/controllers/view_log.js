// Port of view_log.py.
async function validate(doc, frappe) {
  if (!doc.reference_doctype || !doc.reference_name) {
    frappe.throw('reference_doctype + reference_name required');
  }
  doc.viewed_by = doc.viewed_by || 'Administrator';
}
export default { validate };
