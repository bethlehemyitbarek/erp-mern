// Legacy notification doc (integrations) — same rules as core one.
async function validate(doc, frappe) {
  if (!doc.document_type) frappe.throw('Document Type is required');
  doc.enabled = doc.enabled ?? 1;
}
export default { validate };
