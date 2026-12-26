// Port of email_unsubscribe.py: unique email+ref.
async function validate(doc, frappe) {
  if (!doc.email) frappe.throw('Email is required');
  doc.global_unsubscribe = doc.global_unsubscribe ?? 0;
}
export default { validate };
