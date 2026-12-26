// Port of leave_policy.py: leave type rows.
async function validate(doc, frappe) {
  const details = doc.leave_policy_details || [];
  if (!details.length) frappe.throw('Leave Policy needs at least one leave type');
  for (const d of details) {
    if (!d.leave_type) frappe.throw('Row missing leave_type');
    if ((d.annual_allocation ?? 0) < 0) frappe.throw('Annual allocation cannot be negative');
  }
}
export default { validate };
