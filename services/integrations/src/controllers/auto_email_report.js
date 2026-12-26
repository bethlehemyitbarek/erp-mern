// Port of auto_email_report.py: report + frequency + recipients.
async function validate(doc, frappe) {
  if (!doc.report) frappe.throw('Report is required');
  doc.format = doc.format || 'HTML';
  doc.frequency = doc.frequency || 'Daily';
  doc.enabled = doc.enabled ?? 1;
  if (!(doc.email_to || '').trim()) frappe.throw('Email To is required');
}
export default { validate };
