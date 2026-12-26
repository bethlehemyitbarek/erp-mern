// Benefit ledger rows.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.salary_component) frappe.throw('Employee + Component required');
  doc.transaction_type = doc.transaction_type || 'Accrual';
}
export default { validate };
