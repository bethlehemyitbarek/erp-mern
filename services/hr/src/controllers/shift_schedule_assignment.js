async function validate(doc, frappe) {
  if (!doc.employee || !doc.shift_schedule) frappe.throw('Employee + Shift Schedule required');
}
export default { validate };
