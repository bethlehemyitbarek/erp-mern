async function validate(doc, frappe) {
  if (!doc.bank_account_type) frappe.throw('Bank Account Type is mandatory');
}
export default { validate };
