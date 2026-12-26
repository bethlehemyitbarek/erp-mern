// Port of timesheet.py core: hours rollup, billing amounts.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.total_hours = flt((doc.time_logs || []).reduce((s, l) => s + flt(l.hours), 0));
  doc.total_billable_hours = flt(
    (doc.time_logs || []).filter((l) => l.billable).reduce((s, l) => s + flt(l.hours), 0));
  doc.total_billed_hours = flt(doc.total_billed_hours || 0);
  for (const log of doc.time_logs || []) {
    if (log.from_time && log.to_time &&
        new Date(log.to_time) < new Date(log.from_time)) {
      frappe.throw('To Time cannot be before From Time in time logs');
    }
  }
  doc.status = 'Draft';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Submitted';
}

export default { validate, onSubmit };
