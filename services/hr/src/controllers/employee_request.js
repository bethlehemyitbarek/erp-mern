async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.request_type) frappe.throw('Request Type is required');
  doc.status = doc.status || 'Open';
}
export default { validate };
