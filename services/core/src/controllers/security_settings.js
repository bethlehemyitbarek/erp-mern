// Session/security policy.
async function validate(doc, frappe) {
  if (doc.session_expiry_in_seconds != null && doc.session_expiry_in_seconds < 60) {
    frappe.throw('Session expiry must be >= 60 seconds');
  }
}
export default { validate };
