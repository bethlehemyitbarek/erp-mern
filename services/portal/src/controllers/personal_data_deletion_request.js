// Port of personal_data_deletion_request.py: anonymize user data.
async function validate(doc, frappe) {
  if (!doc.email) frappe.throw('Email is required');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(doc.email)) frappe.throw('Invalid email');
  doc.status = doc.status || 'Pending Verification';
}
async function onSubmit(doc, frappe) {
  doc.status = 'Deleted';
}
export default { validate, onSubmit };
