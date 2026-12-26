// Stores web form submissions.
async function validate(doc, frappe) {
  if (!doc.web_form) frappe.throw('Web Form is required');
  doc.ip_address = doc.ip_address || '';
}
export default { validate };
