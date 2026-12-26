// Port of bank_guarantee.py core: validity dates, amount, type.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.amount = flt(doc.amount);
  doc.bg_type = doc.bg_type || 'Providing';
  if (doc.start_date && doc.end_date &&
      new Date(doc.end_date) < new Date(doc.start_date)) {
    frappe.throw('End Date cannot be before Start Date');
  }
  if (doc.validity && flt(doc.validity) <= 0) {
    frappe.throw('Validity (days) must be positive');
  }
}

export default { validate };
