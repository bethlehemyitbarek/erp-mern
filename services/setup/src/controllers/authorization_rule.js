// Port of authorization_rule.py: rule sanity — user or role, limits.
async function validate(doc, frappe) {
  if (!doc.transaction) frappe.throw('Transaction (doctype) is required');
  if (!doc.based_on) frappe.throw('Based On is required');
  if (!doc.approving_user && !doc.approving_role && !doc.system_user && !doc.system_role) {
    frappe.throw('Approving User or Role is required');
  }
  if (doc.value != null && doc.value < 0) frappe.throw('Value cannot be negative');
}
export default { validate };
