// Port of subcontracting_receipt.py: receive FG, consume RM, update order.
import { makeSLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const items = doc.items || [];
  if (!items.length) frappe.throw('Subcontracting Receipt requires items');
  if (!doc.supplier) frappe.throw('Supplier is required');
  doc.posting_date = doc.posting_date || new Date();
  let total = 0, totalQty = 0;
  for (const it of items) {
    it.amount = flt((it.qty || 0) * (it.rate || 0));
    it.rejected_qty = it.rejected_qty ?? 0;
    total += it.amount; totalQty += it.qty || 0;
  }
  doc.total_qty = flt(totalQty);
  doc.total = flt(total);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}

async function onSubmit(doc, frappe) {
  doc.status = 'Completed';
  // Received FG into accepted warehouse; consume supplied RM.
  for (const it of doc.items || []) {
    if (it.item_code && it.warehouse && it.qty) {
      await makeSLEntries(frappe, doc, [{
        item_code: it.item_code, warehouse: it.warehouse,
        actual_qty: it.qty, incoming_rate: it.rate || 0,
        voucher_detail_no: it.name,
      }]);
    }
  }
  for (const rm of doc.supplied_items || []) {
    if (rm.rm_item_code && rm.consumed_qty) {
      await makeSLEntries(frappe, doc, [{
        item_code: rm.rm_item_code,
        warehouse: rm.warehouse || doc.supplier_warehouse,
        actual_qty: -Math.abs(rm.consumed_qty), incoming_rate: rm.rate || 0,
        voucher_detail_no: rm.name,
      }]);
    }
  }
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
