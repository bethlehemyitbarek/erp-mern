// Port of customize_form.js: tool doc — tracks property setters.
async function validate(doc, frappe) {
  if (!doc.doc_type) frappe.throw('DocType is required');
}
export default { validate };
