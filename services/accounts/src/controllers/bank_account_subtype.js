async function validate(doc, frappe) {
  if (!doc.name && !doc.bank_account_subtype) frappe.throw('Subtype name required');
}
export default { validate };
