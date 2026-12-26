// Port of asset_repair.py: asset + costs rollup.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.asset) frappe.throw('Asset is required');
  doc.failure_date = doc.failure_date || new Date();
  let cost = flt(doc.repair_cost || 0);
  for (const s of doc.stock_items || []) cost += flt(s.total_value || 0);
  doc.total_repair_cost = flt(cost);
  doc.repair_status = doc.repair_status || 'Pending';
}
export default { validate };
