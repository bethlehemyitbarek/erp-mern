async function validate(doc, frappe) {
  if (!doc.url) frappe.throw('URL is required');
}
export default { validate };
