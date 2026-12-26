async function validate(doc, frappe) {
  if (doc.skip_authorization && !doc.skip_authorization_in_test_mode) {
    frappe.msgprint('Authorization skipped in all modes');
  }
}
export default { validate };
