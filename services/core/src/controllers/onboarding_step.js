async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  doc.is_complete = doc.is_complete ?? 0;
}
export default { validate };
