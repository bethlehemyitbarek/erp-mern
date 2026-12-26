// Port of hr_settings.py: single doc defaults.
async function validate(doc, frappe) {
  doc.leave_approval_notification_template = doc.leave_approval_notification_template || '';
  if (doc.max_working_hours_against_timesheet != null && doc.max_working_hours_against_timesheet < 0) {
    frappe.throw('Max working hours cannot be negative');
  }
  doc.auto_leave_encashment = doc.auto_leave_encashment ?? 0;
}
export default { validate };
