// Port of notification_log.py.
async function validate(doc, frappe) {
  doc.read = doc.read ?? 0;
  doc.for_user = doc.for_user || doc.owner;
}
export default { validate };
