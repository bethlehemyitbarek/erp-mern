// Port of stock_reconciliation.py core: writes SLEs to force actual stock to
// scanned qty + valuation, per item/warehouse row.
import { makeSLEntries, cancelSLEntries, getStockBalance, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.purpose = doc.purpose || 'Stock Reconciliation';
  if (!(doc.items || []).length) frappe.throw('Reconciliation requires item rows');
  for (const row of doc.items || []) {
    if (!row.item_code || !row.warehouse) {
      frappe.throw('Each row needs Item Code and Warehouse');
    }
    row.qty = flt(row.qty);
    row.valuation_rate = flt(row.valuation_rate);
    const current = await getStockBalance(frappe, row.item_code, row.warehouse);
    row.current_qty = flt(current);
    row.quantity_difference = flt(row.qty - row.current_qty);
    row.difference_amount = flt(row.quantity_difference * row.valuation_rate);
  }
  doc.difference_amount = flt(
    (doc.items || []).reduce((s, r) => s + flt(r.difference_amount), 0));
}

async function onSubmit(doc, frappe) {
  const sleItems = (doc.items || [])
    .filter((r) => flt(r.quantity_difference) !== 0 || flt(r.valuation_rate) > 0)
    .map((r) => ({
      item_code: r.item_code,
      warehouse: r.warehouse,
      actual_qty: flt(r.quantity_difference),
      incoming_rate: flt(r.valuation_rate),
      voucher_detail_no: r.name,
      serial_no: r.serial_no,
      batch_no: r.batch_no,
    }));
  if (sleItems.length) {
    await makeSLEntries(frappe, {
      doctype: 'Stock Reconciliation', name: doc.name,
      posting_date: doc.posting_date, posting_time: doc.posting_time,
      company: doc.company,
    }, sleItems);
  }
}

async function onCancel(doc, frappe) {
  await cancelSLEntries(frappe, { doctype: 'Stock Reconciliation', name: doc.name });
}

export default { validate, onSubmit, onCancel };
