async function validate(doc, frappe) {
  if (!doc.template_name) frappe.throw('Template Name is required');
}
export default { validate };
