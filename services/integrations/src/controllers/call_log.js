// Port of call_log.py.
async function validate(doc, frappe) {
  doc.from = doc.from || doc.from_number || '';
  doc.to = doc.to || doc.to_number || '';
  doc.status = doc.status || 'Ringing';
  doc.type = doc.type || 'Incoming';
}
export default { validate };
