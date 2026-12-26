// Port of document_naming_rule.py: prefix/counter rules.
async function validate(doc, frappe) {
  if (!doc.document_type) frappe.throw('Document Type is required');
  if (!doc.prefix) frappe.throw('Prefix is required');
  doc.counter = doc.counter ?? 0;
  doc.digits = doc.digits ?? 5;
  if (doc.digits < 1 || doc.digits > 10) frappe.throw('Digits must be 1-10');
}
export default { validate };
