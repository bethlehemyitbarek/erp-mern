// Reusable doc template (snippets for quick insert).
async function validate(doc, frappe) {
  if (!doc.template_name) frappe.throw('Template Name is required');
  if (!doc.document_type) frappe.throw('Document Type is required');
}
export default { validate };
