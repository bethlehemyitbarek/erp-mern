// Port of shift_assignment.py: employee + shift + date range.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.shift_type) frappe.throw('Employee + Shift Type required');
  if (!doc.start_date) frappe.throw('Start Date is required');
  if (doc.end_date && new Date(doc.end_date) < new Date(doc.start_date)) {
    frappe.throw('End Date cannot be before Start Date');
  }
  doc.status = doc.status || 'Active';
}
export default { validate };
