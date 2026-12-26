async function validate(doc, frappe) {
  if (!doc.component) frappe.throw('Component is required');
}
export default { validate };
