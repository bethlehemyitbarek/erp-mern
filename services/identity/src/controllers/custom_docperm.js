// Port of custom_docperm.py: parent + role + permlevel sanity.
async function validate(doc, frappe) {
  if (!doc.parent) frappe.throw('Parent (doctype) is required');
  if (!doc.role) frappe.throw('Role is required');
  doc.permlevel = doc.permlevel ?? 0;
  if (doc.permlevel < 0 || doc.permlevel > 9) frappe.throw('Permlevel must be 0-9');
}
export default { validate };
