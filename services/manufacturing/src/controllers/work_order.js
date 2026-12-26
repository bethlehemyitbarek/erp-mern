// Port of work_order.py core: BOM linkage, required qty derivation,
// material transfer status, produced qty, status transitions.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.bom_no) frappe.throw('Work Order requires a BOM');
  if (!doc.production_item) frappe.throw('Work Order requires production item');
  doc.qty = flt(doc.qty);
  if (doc.qty <= 0) frappe.throw('Work Order qty must be positive');

  doc.produced_qty = doc.produced_qty ?? 0;
  doc.material_transferred_for_manufacturing =
    doc.material_transferred_for_manufacturing ?? 0;

  // derive required_items from BOM scaled to qty
  const bom = await frappe.services.getDoc('BOM', doc.bom_no).catch(() => null);
  if (bom && !(doc.required_items || []).length) {
    const factor = doc.qty / flt(bom.quantity || 1);
    doc.required_items = (bom.items || []).map((i) => ({
      item_code: i.item_code,
      item_name: i.item_name,
      required_qty: flt(i.qty * factor),
      transferred_qty: 0,
      consumed_qty: 0,
      source_warehouse: i.source_warehouse || doc.source_warehouse,
      stock_uom: i.stock_uom,
      rate: i.rate,
      amount: flt(i.qty * factor * flt(i.rate)),
    }));
  }
}

async function onSubmit(doc, frappe) {
  doc.status = 'Not Started';
  doc.skip_transfer = doc.skip_transfer ?? 0;
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
