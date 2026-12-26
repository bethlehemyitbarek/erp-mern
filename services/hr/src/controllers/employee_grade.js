function autoname(doc) { doc.name = doc.name || undefined; }
async function validate(doc, frappe) {
  if (doc.default_leave_policy && !(doc.default_leave_policy || '').length) {
    frappe.throw('Invalid leave policy');
  }
}
export default { autoname, validate };
