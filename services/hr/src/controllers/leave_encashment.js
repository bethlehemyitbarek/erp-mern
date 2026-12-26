// Port of leave_encashment.py: encashable days + amount.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee || !doc.leave_type) frappe.throw('Employee + Leave Type required');
  if (!doc.leave_period) frappe.throw('Leave Period is required');
  doc.encashable_days = flt(doc.encashable_days || 0);
  if (doc.encashable_days <= 0) frappe.throw('Encashable days must be > 0');
  doc.encashment_amount = flt(doc.encashable_days * flt(doc.encashment_per_day || 0));
}
export default { validate };
