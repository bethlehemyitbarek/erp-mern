// Port of attendance.py: employee + date + status, no dup, shift sanity.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.attendance_date) frappe.throw('Attendance Date is required');
  doc.status = doc.status || 'Present';
  if (!['Present','Absent','On Leave','Half Day','Work From Home'].includes(doc.status)) {
    frappe.throw('Invalid attendance status');
  }
  const dup = await frappe.db.getList('Attendance', {
    filters: { employee: doc.employee, attendance_date: doc.attendance_date,
      name: ['!=', doc.name], docstatus: 1 }, limit: 1 });
  if (dup.length) frappe.throw(`Attendance for ${doc.employee} on ${doc.attendance_date} already exists`);
  if (doc.status === 'Present' && !doc.shift && doc.working_hours == null) {
    frappe.msgprint('No shift assigned');
  }
}
function onSubmit(doc) { doc.docstatus = 1; }
function onCancel(doc) {}
export default { validate, onSubmit, onCancel };
