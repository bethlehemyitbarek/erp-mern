async function validate(doc, frappe) {
  if (!doc.group_name) frappe.throw('Group Name is mandatory');
  if (!(doc.parameters || []).length) frappe.throw('Add at least one parameter');
}
export default { validate };
