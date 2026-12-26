// UAE VAT Settings single doc.
async function validate(doc, frappe) {
  for (const acc of doc.uae_vat_accounts || []) {
    if (!acc.company || !acc.account) frappe.throw('UAE VAT rows need company + account');
  }
}
export default { validate };
