async function validate(doc, frappe) {
  if (!doc.employee || !doc.leave_type) frappe.throw('Employee + Leave Type required');
  if (doc.leaves == null) frappe.throw('Leaves value required');
}
export default { validate };
