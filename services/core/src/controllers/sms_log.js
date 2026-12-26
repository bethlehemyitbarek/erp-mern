// Port of sms_log.py.
async function validate(doc, frappe) {
  doc.sent_on = doc.sent_on || new Date();
}
export default { validate };
