// Port of landed_cost_voucher.py core: distributes purchase-invoice charges
// across receipt items by amount/qty, creates valuation-adjustment SLEs.
import { makeSLEntries, cancelSLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.distribute_charges_based_on = doc.distribute_charges_based_on || 'Amount';

  // total charges
  doc.total_taxes_and_charges = flt(
    (doc.taxes || []).reduce((s, t) => s + flt(t.amount), 0));

  // pull receipt documents and item rows
  const basis = doc.distribute_charges_based_on === 'Qty' ? 'qty' : 'amount';
  let totalBasis = 0;
  for (const item of doc.items || []) {
    const val = basis === 'qty' ? flt(item.qty) : flt(item.amount);
    totalBasis = flt(totalBasis + val);
  }
  for (const item of doc.items || []) {
    const share = totalBasis
      ? flt(flt(item[basis]) / totalBasis * flt(doc.total_taxes_and_charges))
      : 0;
    item.applicable_charges = share;
    item.landed_cost_per_unit = item.qty ? flt(share / flt(item.qty)) : 0;
  }
}

async function onSubmit(doc, frappe) {
  // repost valuation: push SLE adjustments (incoming_rate bump)
  const sleItems = (doc.items || [])
    .filter((i) => flt(i.applicable_charges))
    .map((i) => ({
      item_code: i.item_code,
      warehouse: i.warehouse,
      actual_qty: 0,
      incoming_rate: i.landed_cost_per_unit,
      voucher_detail_no: i.name,
      stock_value_difference: flt(i.applicable_charges),
    }));
  // zero-qty adjustments post stock_value_difference only
  for (const it of sleItems) {
    await frappe.insert('Stock Ledger Entry', {
      doctype: 'Stock Ledger Entry',
      item_code: it.item_code, warehouse: it.warehouse,
      posting_date: doc.posting_date,
      voucher_type: 'Landed Cost Voucher', voucher_no: doc.name,
      voucher_detail_no: it.voucher_detail_no,
      actual_qty: 0, stock_value_difference: it.stock_value_difference,
      incoming_rate: 0, company: doc.company, docstatus: 1,
      is_cancelled: 0,
    });
  }
  doc.status = 'Submitted';
}

async function onCancel(doc, frappe) {
  await cancelSLEntries(frappe, { doctype: 'Landed Cost Voucher', name: doc.name });
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
