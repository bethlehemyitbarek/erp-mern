// Port of leave_type.py: name, encashment/allocation flags.
function autoname(doc) { doc.name = doc.leave_type_name; }
async function validate(doc, frappe) {
  if (!doc.leave_type_name) frappe.throw('Leave Type Name is required');
  if (doc.is_carry_forward && doc.maximum_carry_forwarded_leaves == null) {
    doc.maximum_carry_forwarded_leaves = 0;
  }
  doc.max_continuous_days_allowed = doc.max_continuous_days_allowed ?? 0;
}
export default { autoname, validate };
