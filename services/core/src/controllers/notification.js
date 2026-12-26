// Port of notification.py: event/condition/channel sanity.
async function validate(doc, frappe) {
  if (!doc.document_type) frappe.throw('Document Type is required');
  if (!doc.event && !doc.condition) {
    frappe.throw('Event or Condition is required');
  }
  doc.channel = doc.channel || 'Email';
  if (doc.channel === 'Email' && !(doc.recipients || []).length) {
    frappe.throw('Email notifications need recipients');
  }
  doc.enabled = doc.enabled ?? 1;
}
export default { validate };
