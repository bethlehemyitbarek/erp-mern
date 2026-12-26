// Port of document_naming_settings.js: per-doctype naming overrides.
async function validate(doc, frappe) {
  for (const t of doc.transaction_type || []) {
    if (!t.document_type) frappe.throw('Naming rows need document_type');
  }
}
export default { validate };
