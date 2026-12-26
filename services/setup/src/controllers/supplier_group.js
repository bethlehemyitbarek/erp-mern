// Port of supplier_group.py: nested-set tree, root rules.
async function validate(doc, frappe) {
  doc.supplier_group_name = (doc.supplier_group_name || '').trim();
  if (!doc.supplier_group_name) frappe.throw('Supplier Group Name is required');
  if (doc.parent_supplier_group === doc.name) frappe.throw('Cannot be its own parent');
  doc.is_group = doc.is_group ?? 0;
}
export default { validate };
