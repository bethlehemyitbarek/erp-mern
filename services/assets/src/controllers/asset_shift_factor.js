async function validate(doc, frappe) {
  if (!doc.shift_name) frappe.throw('Shift name is required');
}
export default { validate };
