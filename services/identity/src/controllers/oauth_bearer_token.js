// Port of oauth_bearer_token.py: token gen + expiry.
import crypto from 'node:crypto';
async function validate(doc, frappe) {
  if (!doc.client) frappe.throw('Client is required');
  if (!doc.user) frappe.throw('User is required');
  doc.access_token = doc.access_token || crypto.randomBytes(30).toString('hex');
  doc.refresh_token = doc.refresh_token || crypto.randomBytes(30).toString('hex');
  doc.expires_in = doc.expires_in ?? 3600;
  doc.creation = doc.creation || new Date();
  doc.status = doc.status || 'Active';
}
export default { validate };
