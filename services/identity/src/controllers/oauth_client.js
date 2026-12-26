// Port of oauth_client.py: client_id/secret generation, redirect URIs.
import crypto from 'node:crypto';
async function validate(doc, frappe) {
  if (!doc.app_name) frappe.throw('App Name is required');
  if (!doc.client_id) doc.client_id = crypto.randomBytes(16).toString('hex');
  if (!doc.client_secret) doc.client_secret = crypto.randomBytes(32).toString('hex');
  if (!(doc.redirect_uris || '').trim()) frappe.throw('Redirect URIs are required');
  const uris = doc.redirect_uris.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
  doc.default_redirect_uri = doc.default_redirect_uri || uris[0];
  if (!uris.includes(doc.default_redirect_uri)) {
    frappe.throw('Default Redirect URI must be one of the Redirect URIs');
  }
  doc.grant_type = doc.grant_type || 'Authorization Code';
  doc.response_type = doc.response_type || 'Code';
}
export default { validate };
