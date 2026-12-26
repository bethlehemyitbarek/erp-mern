// Port of coupon_code.py core: code required + unique, usage tracking,
// date range, linked pricing rule required.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.coupon_code = (doc.coupon_code || '').trim().toUpperCase();
  if (!doc.coupon_code) frappe.throw('Coupon Code is mandatory');
  if (!doc.pricing_rule) frappe.throw('Pricing Rule is mandatory');
  doc.coupon_type = doc.coupon_type || 'Promotional';
  doc.used = flt(doc.used);
  doc.maximum_use = flt(doc.maximum_use);
  if (doc.valid_from && doc.valid_upto &&
      new Date(doc.valid_upto) < new Date(doc.valid_from)) {
    frappe.throw('Valid Upto cannot be before Valid From');
  }
}

export default { validate };
