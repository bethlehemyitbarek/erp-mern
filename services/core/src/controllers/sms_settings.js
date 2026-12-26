// Port of sms_settings.py: gateway params.
async function validate(doc, frappe) {
  if (!doc.sms_gateway_url) frappe.throw('SMS Gateway URL is required');
  doc.use_post = doc.use_post ?? 0;
}
export default { validate };
