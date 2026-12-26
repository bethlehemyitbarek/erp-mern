// Port of reminder.py.
async function validate(doc, frappe) {
  if (!doc.remind_at) frappe.throw('remind_at is required');
  doc.notified = doc.notified ?? 0;
}
export default { validate };
