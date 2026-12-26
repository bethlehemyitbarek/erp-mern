async function validate(doc, frappe) {
  if (!doc.route) frappe.throw('route is required');
}
export default { validate };
