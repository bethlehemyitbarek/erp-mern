// Port of leave_allocation.py: employee + type + window + total days.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee || !doc.leave_type) frappe.throw('Employee + Leave Type required');
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date required');
  if (new Date(doc.from_date) > new Date(doc.to_date)) frappe.throw('Invalid window');
  const days = Math.floor((new Date(doc.to_date) - new Date(doc.from_date)) / 86400000) + 1;
  doc.total_leaves_allocated = flt(doc.total_leaves_allocated || doc.new_leaves_allocated || 0);
  if (doc.total_leaves_allocated <= 0) frappe.throw('Total leaves must be > 0');
}
function onSubmit(doc) {
  doc.docstatus = 1;
}
function onCancel(doc) {}
export default { validate, onSubmit, onCancel };
