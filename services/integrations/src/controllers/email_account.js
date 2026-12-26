// Port of email_account.py: SMTP/IMAP config sanity.
async function validate(doc, frappe) {
  if (!doc.email_id) frappe.throw('Email Id is required');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(doc.email_id)) frappe.throw('Invalid email');
  if (doc.enable_incoming && !doc.email_server && !doc.use_imap && !doc.service) {
    frappe.throw('Incoming needs an email server or service');
  }
  if (doc.enable_outgoing && !doc.smtp_server && !doc.service) {
    frappe.throw('Outgoing needs an SMTP server or service');
  }
  doc.default_incoming = doc.default_incoming ?? 0;
  doc.default_outgoing = doc.default_outgoing ?? 0;
  doc.enable_automatic_linking = doc.enable_automatic_linking ?? 0;
}
function autoname(doc) { doc.name = doc.name || doc.email_id; }
export default { autoname, validate };
