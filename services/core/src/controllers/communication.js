// Port of communication.py: email fields + timeline link.
async function validate(doc, frappe) {
  doc.communication_medium = doc.communication_medium || 'Email';
  doc.sent_or_received = doc.sent_or_received || 'Received';
  if (doc.communication_medium === 'Email' && doc.sent_or_received === 'Sent' && !doc.recipients) {
    frappe.throw('Recipients are required');
  }
  doc.status = doc.status || 'Open';
}
export default { validate };
