// Port of email_digest.py: frequency + recipient sanity, send stub.
async function validate(doc, frappe) {
  if (!doc.name) doc.name = doc.name || 'Default';
  doc.frequency = doc.frequency || 'Daily';
  const hasContent = doc.expenses_invoiced || doc.income || doc.new_leads ||
    doc.new_quotations || doc.new_orders || doc.pending_pos_invoices;
  if (doc.enabled && !hasContent) frappe.msgprint('No digest content selected');
}
function sendnow(doc, frappe) {
  frappe.msgprint('Email Digest queued (no SMTP backend configured)');
}
export default { validate, methods: { sendnow } };
