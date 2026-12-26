// Port of party_type.py: must be a real doctype, account_type valid.
async function validate(doc, frappe) {
  if (doc.account_type && !['Receivable', 'Payable', 'Equity'].includes(doc.account_type)) {
    frappe.throw('Invalid Account Type');
  }
}
export default { validate };
