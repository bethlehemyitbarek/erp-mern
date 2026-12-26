async function validate(doc, frappe) {
  if (!doc.user || !doc.webhook_url) frappe.throw('User + webhook URL required');
}
export default { validate };
