// Port of payroll_settings.py.
async function validate(doc, frappe) {
  doc.include_holidays_in_total_working_days = doc.include_holidays_in_total_working_days ?? 0;
  doc.max_working_days_against_timesheet = doc.max_working_days_against_timesheet ?? 30;
  if (doc.max_working_days_against_timesheet < 0) frappe.throw('Cannot be negative');
}
export default { validate };
