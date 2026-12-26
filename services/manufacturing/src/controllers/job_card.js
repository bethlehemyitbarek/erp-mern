// Port of job_card.py: times, qty, status flow.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.work_order) frappe.throw('Work Order is required');
  if (!doc.operation) frappe.throw('Operation is required');
  doc.for_quantity = flt(doc.for_quantity || 0);
  doc.status = doc.status || 'Open';
  doc.total_completed_qty = flt(doc.total_completed_qty || 0);
  let completed = 0;
  for (const t of doc.time_logs || []) {
    if (t.from_time && t.to_time) {
      t.time_in_mins = t.time_in_mins ||
        Math.max(0, (new Date(t.to_time) - new Date(t.from_time)) / 60000);
      if (t.completed_qty) completed += t.completed_qty;
    }
  }
  if (completed) doc.total_completed_qty = flt(completed);
}
async function onSubmit(doc) {
  doc.status = doc.total_completed_qty >= doc.for_quantity ? 'Completed' : 'Work In Progress';
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
