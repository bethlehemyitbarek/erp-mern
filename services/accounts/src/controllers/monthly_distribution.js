// Port of monthly_distribution.py: percentages must total 100%.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const total = (doc.percentages || []).reduce(
    (s, p) => s + flt(p.percentage_allocation), 0);
  if (Math.abs(total - 100) > 0.001) {
    frappe.throw(`Percentage allocation must total 100% (got ${total}%)`);
  }
}

export default { validate };
