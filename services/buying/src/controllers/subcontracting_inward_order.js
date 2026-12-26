// Port of subcontracting_inward_order.py: items, totals, status flow.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const items = doc.items || [];
  if (!items.length) frappe.throw('Subcontracting Inward Order requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  let total = 0, totalQty = 0;
  for (const it of items) {
    it.amount = flt((it.qty || 0) * (it.rate || 0));
    it.received_qty = it.received_qty ?? 0;
    it.delivered_qty = it.delivered_qty ?? 0;
    total += it.amount; totalQty += it.qty || 0;
  }
  doc.total_qty = flt(totalQty);
  doc.total = flt(total);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) {
  doc.per_received = 0;
  doc.status = 'Pending';
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
