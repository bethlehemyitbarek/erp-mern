// Port of email_campaign.py: recipient + schedule.
async function validate(doc, frappe) {
  if (!doc.campaign_name) frappe.throw('Campaign Name is required');
  if (!doc.email_campaign_for) frappe.throw('Email Campaign For (doctype) required');
  if (!doc.recipient) frappe.throw('Recipient is required');
  doc.status = doc.status || 'Scheduled';
  if (!doc.start_date) doc.start_date = new Date();
}
export default { validate };
