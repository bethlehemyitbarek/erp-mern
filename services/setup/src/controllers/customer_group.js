// Port of customer_group.py: nested-set tree, root rules.
async function validate(doc, frappe) {
  doc.customer_group_name = (doc.customer_group_name || '').trim();
  if (!doc.customer_group_name) frappe.throw('Customer Group Name is required');
  if (doc.parent_customer_group === doc.name) frappe.throw('Cannot be its own parent');
  doc.is_group = doc.is_group ?? 0;
}
export default { validate };
