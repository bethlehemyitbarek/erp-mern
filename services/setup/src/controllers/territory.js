// Port of territory.py: nested-set tree.
async function validate(doc, frappe) {
  doc.territory_name = (doc.territory_name || '').trim();
  if (!doc.territory_name) frappe.throw('Territory Name is required');
  if (doc.parent_territory === doc.name) frappe.throw('Cannot be its own parent');
  doc.is_group = doc.is_group ?? 0;
}
export default { validate };
