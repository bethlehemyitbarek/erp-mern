// Port of stock_reposting_settings.py core.
async function validate(doc, frappe) {
  doc.notify_reposting_error_to_role = doc.notify_reposting_error_to_role || 'System Manager';
}
export default { validate };
