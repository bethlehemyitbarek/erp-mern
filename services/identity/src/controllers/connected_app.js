// Port of connected_app.py: OAuth2 provider config.
async function validate(doc, frappe) {
  if (!doc.provider_name) frappe.throw('Provider Name is required');
  if (doc.client_id && !doc.client_secret) frappe.msgprint('Client secret empty');
  doc.scopes = doc.scopes || [];
}
export default { validate };
