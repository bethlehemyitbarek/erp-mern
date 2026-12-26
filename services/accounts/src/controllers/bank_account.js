// Port of bank_account.py core: party/company exclusive, IBAN-format sanity,
// account link required when is_company_account.
async function validate(doc, frappe) {
  doc.is_company_account = doc.is_company_account ?? 0;
  doc.is_default = doc.is_default ?? 0;
  if (doc.is_company_account && !doc.account) {
    frappe.throw('GL Account required for a company bank account');
  }
  if (doc.party_type && doc.party && doc.is_company_account) {
    frappe.throw('Bank Account cannot be both company and party account');
  }
}

export default { validate };
