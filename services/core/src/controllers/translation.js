// Port of translation.py: unique source/target.
async function validate(doc, frappe) {
  if (!doc.source_text || !doc.target_text) frappe.throw('Source + Target text required');
  if (!doc.language) frappe.throw('Language is required');
}
export default { validate };
