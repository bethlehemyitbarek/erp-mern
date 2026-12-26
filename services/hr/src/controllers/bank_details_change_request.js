async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  doc.status = doc.status || 'Pending';
}
export default { validate };
