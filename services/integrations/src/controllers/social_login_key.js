// Port of social_login_key.py: provider config.
async function validate(doc, frappe) {
  if (!doc.provider_name) frappe.throw('Provider Name is required');
  if (doc.enable_social_login === 0 && !doc.client_id) {
    frappe.msgprint('Social login disabled');
  }
  if (doc.enable_social_login && (!doc.client_id || !doc.client_secret)) {
    frappe.throw('Client ID + Secret required when enabled');
  }
}
export default { validate };
