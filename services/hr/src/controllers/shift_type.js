// Port of shift_type.py: start/end time, auto attendance flags.
async function validate(doc, frappe) {
  if (!doc.start_time) frappe.throw('Start Time is required');
  doc.enable_auto_attendance = doc.enable_auto_attendance ?? 0;
  doc.begin_check_in_before_shift_start_time = doc.begin_check_in_before_shift_start_time ?? 0;
}
export default { validate };
