// Port of stock_reservation_entry.py core: reserves Bin qty for a sales
// order; releases on cancel.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.reserved_qty = flt(doc.reserved_qty);
  if (doc.reserved_qty <= 0) frappe.throw('Reserved Qty must be positive');
  doc.status = doc.status || 'Active';
}

async function onSubmit(doc, frappe) {
  // bump Bin reserved_qty
  const bins = await frappe.db.getList('Bin', {
    filters: { item_code: doc.item_code, warehouse: doc.warehouse }, limit: 1 });
  if (bins[0]) {
    const b = bins[0];
    await frappe.db.setValue('Bin', b.name, {
      reserved_qty: flt(b.reserved_qty) + flt(doc.reserved_qty),
      projected_qty: flt(b.projected_qty) - flt(doc.reserved_qty),
    });
  }
  doc.status = 'Active';
}

async function onCancel(doc, frappe) {
  const bins = await frappe.db.getList('Bin', {
    filters: { item_code: doc.item_code, warehouse: doc.warehouse }, limit: 1 });
  if (bins[0]) {
    const b = bins[0];
    await frappe.db.setValue('Bin', b.name, {
      reserved_qty: flt(b.reserved_qty) - flt(doc.reserved_qty),
      projected_qty: flt(b.projected_qty) + flt(doc.reserved_qty),
    });
  }
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
