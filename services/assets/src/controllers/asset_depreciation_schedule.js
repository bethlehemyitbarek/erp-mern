// Port of asset_depreciation_schedule.py: generates depreciation rows.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.asset) frappe.throw('Asset is required');
  if (!doc.finance_book) frappe.msgprint('No finance book');
  doc.status = doc.status || 'Draft';
}
async function onSubmit(doc, frappe) {
  const asset = await frappe.db.getDoc('Asset', doc.asset).catch(() => null);
  if (!asset) return;
  const cat = await frappe.db.getDoc('Asset Category', asset.asset_category).catch(() => null);
  const fb = (cat?.finance_books || []).find((f) => f.finance_book === doc.finance_book) || (cat?.finance_books || [])[0];
  if (!fb) return;
  const n = fb.total_number_of_depreciations || 1;
  const freq = fb.frequency_of_depreciation || 12;
  const amount = flt((asset.gross_purchase_amount || 0) / n);
  const rows = [];
  const start = new Date(asset.available_for_use_date || asset.purchase_date || Date.now());
  for (let i = 0; i < n; i++) {
    const d = new Date(start);
    d.setMonth(d.getMonth() + freq * (i + 1));
    rows.push({ schedule_date: d, depreciation_amount: amount, accumulated_depreciation_amount: flt(amount * (i + 1)) });
  }
  doc.depreciation_schedule = rows;
  doc.status = 'Active';
}
export default { validate, onSubmit };
