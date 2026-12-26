async function validate(doc, frappe) {
  if (!doc.message) frappe.throw('Message is required');
}
export default { validate };
