// Port of appointment.py: scheduled slot + party.
async function validate(doc, frappe) {
  if (!doc.scheduled_time) frappe.throw('Scheduled Time is required');
  if (!doc.customer_name && !doc.customer_email && !doc.customer_phone_number) {
    frappe.throw('Customer details required');
  }
  doc.status = doc.status || 'Open';
}
export default { validate };
