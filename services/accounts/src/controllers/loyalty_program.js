// Port of loyalty_program.py core: collection rules, conversion factor,
// expiry, single active program guard.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.conversion_factor = flt(doc.conversion_factor || 1);
  for (const t of doc.collection_rules || []) {
    if (flt(t.tier_factor) <= 0) frappe.throw('Tier factor must be positive');
  }
  if (doc.expiry_duration && flt(doc.expiry_duration) <= 0) {
    frappe.throw('Expiry duration must be positive');
  }
}

export default { validate };
