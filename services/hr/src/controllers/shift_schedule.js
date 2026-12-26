async function validate(doc, frappe) {
  if (!(doc.shifts || []).length) frappe.throw('Shift Schedule needs shifts');
}
export default { validate };
