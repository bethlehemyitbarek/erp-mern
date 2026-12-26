// Port of vehicle_log.py: odometer + fuel rollup.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.license_plate) frappe.throw('License Plate is required');
  doc.date = doc.date || new Date();
  if (doc.odometer != null && doc.last_odometer != null && doc.odometer < doc.last_odometer) {
    frappe.throw('Odometer reading cannot be less than last reading');
  }
  let expense = 0;
  for (const s of doc.service_detail || []) expense += s.expense || 0;
  doc.expense = flt(expense + flt(doc.price || 0));
}
export default { validate };
