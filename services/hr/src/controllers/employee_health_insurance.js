async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
}
export default { validate };
