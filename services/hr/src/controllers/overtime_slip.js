// Port of overtime_slip.py.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.overtime_type) frappe.throw('Overtime Type is required');
  const details = doc.overtime_details || [];
  let totalHours = 0;
  for (const d of details) {
    if (!d.start_time || !d.end_time) frappe.throw('Overtime rows need times');
    d.overtime_hours = Math.max(0, (new Date(d.end_time) - new Date(d.start_time)) / 3600000);
    totalHours += d.overtime_hours;
  }
  doc.overtime_hours = flt(totalHours);
}
function onSubmit(doc) { doc.status = 'Approved'; }
export default { validate, onSubmit };
