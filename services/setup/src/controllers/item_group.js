// Port of item_group.py: nested-set tree + defaults.
async function validate(doc, frappe) {
  doc.item_group_name = (doc.item_group_name || '').trim();
  if (!doc.item_group_name) frappe.throw('Item Group Name is required');
  if (doc.parent_item_group === doc.name) frappe.throw('Cannot be its own parent');
  doc.is_group = doc.is_group ?? 0;
  doc.lft = doc.lft ?? 0; doc.rgt = doc.rgt ?? 0;
}
export default { validate };
