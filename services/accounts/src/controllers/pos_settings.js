// Port of pos_settings.py core.
async function validate(doc, frappe) {
  doc.enabled = doc.enabled ?? 1;
}
export default { validate };
