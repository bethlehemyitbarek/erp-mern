async function validate(doc, frappe) {
  if (!doc.company || !doc.shift_type) frappe.throw('Company + Shift Type required');
  if (!(doc.employee || []).length) frappe.throw('Select employees');
}
export default { validate };
