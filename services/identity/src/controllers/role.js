// Port of role.py: name = role name, no self-disable of admin roles.
function autoname(doc) { doc.name = doc.role_name; }
async function validate(doc, frappe) {
  if (!doc.role_name) frappe.throw('Role Name is required');
  if (['Administrator', 'Guest', 'All'].includes(doc.role_name) && doc.disabled) {
    frappe.throw(`Cannot disable ${doc.role_name}`);
  }
  doc.desk_access = doc.desk_access ?? 1;
}
export default { autoname, validate };
