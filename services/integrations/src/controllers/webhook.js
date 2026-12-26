// Port of webhook.py: doctype + trigger + URL.
async function validate(doc, frappe) {
  if (!doc.webhook_doctype) frappe.throw('Webhook DocType is required');
  if (!doc.webhook_docevent) frappe.throw('Doc Event is required');
  if (!doc.request_url) frappe.throw('Request URL is required');
  doc.request_structure = doc.request_structure || 'Form URL-Encoded';
  doc.enabled = doc.enabled ?? 1;
  for (const h of doc.webhook_headers || []) {
    if (!h.key) frappe.throw('Header rows need key');
  }
}
export default { validate };
