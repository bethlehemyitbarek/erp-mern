// Port of subscription_settings.py core.
async function validate(doc, frappe) {
  doc.grace_period = doc.grace_period ?? 0;
  doc.cancel_after_grace = doc.cancel_after_grace ?? 0;
}
export default { validate };
