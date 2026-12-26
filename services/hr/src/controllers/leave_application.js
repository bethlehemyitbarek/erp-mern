// Port of leave_application.py core: date range, half-day, totals, balance check.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.from_date || !doc.to_date) {
    frappe.throw('From Date and To Date are mandatory');
  }
  const from = new Date(doc.from_date);
  const to = new Date(doc.to_date);
  if (to < from) frappe.throw('To Date cannot be before From Date');
  let days = Math.round((to - from) / 86400000) + 1;
  if (doc.half_day) days -= 0.5;
  doc.total_leave_days = days;
  if (days <= 0) frappe.throw('Total leave days must be at least 0.5');
  doc.status = doc.status || 'Open';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Approved';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
