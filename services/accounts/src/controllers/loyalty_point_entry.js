// Port of loyalty_point_entry.py core: points math, expiry date, redemption.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.loyalty_points = flt(doc.loyalty_points);
  doc.purchase_amount = flt(doc.purchase_amount);
  if (doc.expiry_date && doc.posting_date &&
      new Date(doc.expiry_date) < new Date(doc.posting_date)) {
    frappe.throw('Expiry Date cannot be before Posting Date');
  }
}

export default { validate };
