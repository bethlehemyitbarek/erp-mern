// Port of error_log.py: capture error + traceback.
async function validate(doc, frappe) {
  if (doc.error && !doc.method) doc.method = 'Error';
  doc.seen = doc.seen ?? 0;
}
export default { validate };
