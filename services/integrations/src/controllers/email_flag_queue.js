async function validate(doc, frappe) {
  if (!doc.communication) frappe.throw('Communication is required');
  doc.is_seen = doc.is_seen ?? 0;
}
export default { validate };
