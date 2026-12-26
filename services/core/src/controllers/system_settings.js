// Port of system_settings.py: single doc, security/limit sanity.
async function validate(doc, frappe) {
  doc.session_expiry = doc.session_expiry || '06:00';
  doc.time_zone = doc.time_zone || 'Asia/Kolkata';
  doc.language = doc.language || 'en';
  if (doc.password_reset_limit != null && doc.password_reset_limit < 0) {
    frappe.throw('Password reset limit cannot be negative');
  }
  if (doc.max_file_size != null && doc.max_file_size < 0) {
    frappe.throw('Max file size cannot be negative');
  }
  doc.logout_on_password_reset = doc.logout_on_password_reset ?? 1;
}
export default { validate };
