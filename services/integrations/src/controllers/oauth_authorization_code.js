// Port of oauth_authorization_code.py: code gen + expiry.
import crypto from 'node:crypto';
async function validate(doc, frappe) {
  if (!doc.client) frappe.throw('Client is required');
  if (!doc.user) frappe.throw('User is required');
  doc.authorization_code = doc.authorization_code || crypto.randomBytes(20).toString('hex');
  doc.expiration_time = doc.expiration_time || new Date(Date.now() + 10 * 60 * 1000);
  doc.validity = doc.validity || 'Valid';
}
export default { validate };
