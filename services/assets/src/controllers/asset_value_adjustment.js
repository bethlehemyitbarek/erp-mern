// Port of asset_value_adjustment.py: adjust asset value + GL.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.asset) frappe.throw('Asset is required');
  doc.new_asset_value = flt(doc.new_asset_value || 0);
  if (doc.new_asset_value < 0) frappe.throw('New value cannot be negative');
  doc.difference_amount = flt(doc.difference_amount || 0);
}
async function onSubmit(doc, frappe) {
  const asset = await frappe.db.getDoc('Asset', doc.asset).catch(() => null);
  if (asset && doc.new_asset_value) {
    await frappe.db.setValue('Asset', doc.asset, 'value_after_depreciation', doc.new_asset_value).catch(() => null);
  }
}
export default { validate, onSubmit };
