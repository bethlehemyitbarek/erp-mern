// Port of personal_data_download_request.py.
async function validate(doc, frappe) {
  if (!doc.user) frappe.throw('User is required');
  doc.status = doc.status || 'Pending';
}
export default { validate };
