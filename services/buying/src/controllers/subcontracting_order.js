// Port of subcontracting_order.py: items + rm supply, status, SLE transfer.
import { calculateTaxesAndTotals, makeSLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const items = doc.items || [];
  if (!items.length) frappe.throw('Subcontracting Order requires items');
  if (!doc.supplier) frappe.throw('Supplier is required');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  for (const it of items) it.received_qty = it.received_qty ?? 0;
  calculateTaxesAndTotals(doc);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}

async function onSubmit(doc, frappe) {
  doc.status = 'Open';
  doc.per_received = 0;
  // Transfer raw materials to supplier warehouse (outgoing SLE).
  const supplied = doc.supplied_items || [];
  const company = await frappe.services.getDoc('Company', doc.company).catch(() => null);
  for (const rm of supplied) {
    if (!rm.rm_item_code || !rm.required_qty) continue;
    await makeSLEntries(frappe, doc, [{
      item_code: rm.rm_item_code,
      warehouse: rm.reserve_warehouse || company?.default_warehouse || 'Stores - ' + (company?.abbr || ''),
      actual_qty: -Math.abs(rm.consumed_qty || rm.required_qty),
      incoming_rate: rm.rate || 0,
      voucher_detail_no: rm.name,
    }]);
  }
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
