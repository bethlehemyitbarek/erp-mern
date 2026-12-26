// Port of role_profile.py: role bundle dedup.
async function validate(doc, frappe) {
  if (!doc.role_profile) frappe.throw('Role Profile name is required');
  const seen = new Set();
  for (const r of doc.roles || []) {
    if (seen.has(r.role)) frappe.throw(`Duplicate role ${r.role}`);
    seen.add(r.role);
  }
}
function autoname(doc) { doc.name = doc.role_profile; }
export default { autoname, validate };
