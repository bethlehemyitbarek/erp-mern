async function validate(doc, frappe) {
  if (!doc.asset) frappe.throw('Asset is required');
}
export default { validate };
