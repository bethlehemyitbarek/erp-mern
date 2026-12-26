// Port of module_profile.py.
function autoname(doc) { doc.name = doc.module_profile_name; }
async function validate(doc, frappe) {
  if (!doc.module_profile_name) frappe.throw('Module Profile name is required');
}
export default { autoname, validate };
