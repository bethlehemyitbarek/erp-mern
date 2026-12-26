// Port of stock_ledger_entry.py core: SLEs are system-created — block direct
// edits, require item+warehouse, normalized numeric fields.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.item_code) frappe.throw('Item Code is mandatory');
  if (!doc.warehouse) frappe.throw('Warehouse is mandatory');
  doc.actual_qty = flt(doc.actual_qty);
  doc.qty_after_transaction = flt(doc.qty_after_transaction);
  doc.incoming_rate = flt(doc.incoming_rate);
  doc.outgoing_rate = flt(doc.outgoing_rate);
  doc.valuation_rate = flt(doc.valuation_rate);
  doc.stock_value = flt(doc.stock_value);
  doc.stock_value_difference = flt(doc.stock_value_difference);
  doc.is_cancelled = doc.is_cancelled ?? 0;
}

async function beforeInsert(doc, frappe) {
  if (!doc.voucher_type || !doc.voucher_no) {
    frappe.throw('Stock Ledger Entry requires a voucher link');
  }
}

export default { validate, beforeInsert };
