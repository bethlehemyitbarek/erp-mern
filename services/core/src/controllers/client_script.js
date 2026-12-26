// Port of client_script.py: dt + script required.
async function validate(doc, frappe) {
  if (!doc.dt) frappe.throw('DocType (dt) is required');
  if (!doc.script) frappe.throw('Script is required');
  doc.enabled = doc.enabled ?? 1;
}
export default { validate };
