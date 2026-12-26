// Port of email_queue.py: queued email row.
async function validate(doc, frappe) {
  if (!doc.message_id && !doc.sender && !doc.recipients) {
    frappe.throw('Queue needs sender + recipients');
  }
  doc.status = doc.status || 'Not Sent';
  doc.priority = doc.priority ?? 0;
}
export default { validate };
