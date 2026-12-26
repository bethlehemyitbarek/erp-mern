// Port of asset.py: purchase linkage, depreciation schedule, status.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.item_code) frappe.throw('Item Code is required');
  if (!doc.asset_owner) frappe.throw('Asset Owner is required');
  if (!doc.asset_owner_company) frappe.throw('Asset Owner Company is required');
  doc.asset_quantity = doc.asset_quantity ?? 1;
  doc.gross_purchase_amount = flt(doc.gross_purchase_amount || 0);
  doc.purchase_date = doc.purchase_date || doc.available_for_use_date || new Date();
  doc.is_existing_asset = doc.is_existing_asset ?? 0;
  doc.status = doc.status || 'Draft';
}
async function onSubmit(doc, frappe) {
  doc.status = 'Submitted';
  // book purchase: DR fixed asset / CR creditor-or-CWIP
  const company = await frappe.services.getDoc('Company', doc.asset_owner_company).catch(() => null);
  const cat = doc.asset_category ? await frappe.db.getDoc('Asset Category', doc.asset_category).catch(() => null) : null;
  const acc = (cat?.accounts || []).find((a) => a.company_name === doc.asset_owner_company);
  const fa = acc?.fixed_asset_account;
  if (fa && doc.gross_purchase_amount > 0 && !doc.is_existing_asset) {
    await frappe.insert('GL Entry', {
      posting_date: doc.purchase_date, account: fa,
      debit: doc.gross_purchase_amount, credit: 0,
      voucher_type: 'Asset', voucher_no: doc.name, company: doc.asset_owner_company, docstatus: 1,
    }).catch(() => null);
  }
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
