// Port of asset_capitalization.py: consume source items → new asset.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.target_item_code) frappe.throw('Target Item Code is required');
  let total = 0;
  for (const s of doc.stock_items || []) total += flt(s.amount || 0);
  for (const s of doc.asset_items || []) total += flt(s.asset_value || 0);
  for (const s of doc.service_items || []) total += flt(s.amount || 0);
  doc.target_asset_value = flt(total);
  doc.posting_date = doc.posting_date || new Date();
}
function onSubmit(doc) { doc.status = 'Submitted'; }
export default { validate, onSubmit };
