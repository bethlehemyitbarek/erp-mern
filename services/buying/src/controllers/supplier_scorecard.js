// Port of supplier_scorecard.py: supplier + criteria weights ≤ 100.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.supplier) frappe.throw('Supplier is required');
  if (!doc.evaluation_period) frappe.throw('Evaluation Period is required');
  if (!doc.period) frappe.throw('Period is required');
  let weightTotal = 0;
  for (const c of doc.criteria || []) {
    weightTotal += c.weight || 0;
    if (!c.criteria_name) frappe.throw('Criteria row missing criteria_name');
  }
  if ((doc.criteria || []).length && flt(weightTotal) !== 100) {
    frappe.throw(`Criteria weights must total 100, got ${weightTotal}`);
  }
  doc.standings = doc.standings || [];
}
function onSubmit(doc) { doc.status = doc.status || 'Active'; }
export default { validate, onSubmit };
