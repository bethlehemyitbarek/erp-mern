// Port of leave_ledger_entry.py: ledger rows only.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.leave_type) frappe.throw('Employee + Leave Type required');
  if (doc.leaves == null) frappe.throw('Leaves value required');
  doc.transaction_type = doc.transaction_type || 'Leave Allocation';
}
export default { validate };
