// Port of user_type.py: module restrictions.
function autoname(doc) { doc.name = doc.name || undefined; }
async function validate(doc, frappe) {
  doc.is_standard = doc.is_standard ?? 0;
}
export default { autoname, validate };
