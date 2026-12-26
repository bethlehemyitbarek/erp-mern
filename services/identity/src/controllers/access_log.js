// Port of access_log.py.
async function validate(doc, frappe) {
  doc.timestamp = doc.timestamp || new Date();
}
export default { validate };
