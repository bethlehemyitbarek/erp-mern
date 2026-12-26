async function validate(doc, frappe) {
  if (!doc.to_user) frappe.throw('To User is required');
}
export default { validate };
