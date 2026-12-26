// Port of leave_policy_assignment.py: creates leave allocations on submit.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.leave_policy) frappe.throw('Employee + Leave Policy required');
  if (!doc.assignment_based_on) doc.assignment_based_on = 'Leave Period';
  doc.assignment = doc.assignment || doc.leave_period;
}
async function onSubmit(doc, frappe) {
  const policy = await frappe.db.getDoc('Leave Policy', doc.leave_policy).catch(() => null);
  if (!policy) frappe.throw('Leave Policy not found');
  for (const d of policy.leave_policy_details || []) {
    await frappe.db.insert('Leave Allocation', {
      employee: doc.employee, leave_type: d.leave_type,
      from_date: doc.effective_from || new Date(), to_date: doc.effective_to || new Date(),
      new_leaves_allocated: d.annual_allocation, leave_policy: doc.leave_policy,
      leave_period: doc.leave_period, docstatus: 1,
    }).catch(() => null);
  }
}
export default { validate, onSubmit };
