// Port of sms_center.py: receiver normalization + send stub (no SMS backend).
async function validate(doc, frappe) {
  if (!doc.message) frappe.throw('Message is required');
  if (doc.receiver_list) {
    doc.receiver_list = String(doc.receiver_list)
      .split(/[\n,]+/).map((s) => s.trim()).filter(Boolean).join(', ');
  }
  if (!doc.receiver_list) frappe.throw('Receiver List is required');
}
function onSubmit(doc, frappe) {
  // Real ERPNext calls an SMS Settings HTTP gateway; we record intent.
  doc.status = 'Sent';
  frappe.msgprint(`SMS queued to ${doc.receiver_list.split(',').length} receiver(s)`);
}
export default { validate, onSubmit };
