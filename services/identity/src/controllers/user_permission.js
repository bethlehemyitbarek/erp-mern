// Port of user_permission.py: user + allow + for_value triple.
async function validate(doc, frappe) {
  if (!doc.user) frappe.throw('User is required');
  if (!doc.allow) frappe.throw('Allow (doctype) is required');
  if (!doc.for_value) frappe.throw('For Value is required');
  doc.apply_to_all_doctypes = doc.apply_to_all_doctypes ?? 1;
  const dup = await frappe.db.getList('User Permission', {
    filters: { user: doc.user, allow: doc.allow, for_value: doc.for_value, name: ['!=', doc.name] }, limit: 1 });
  if (dup.length) frappe.throw('This User Permission already exists');
}
export default { validate };
