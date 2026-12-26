// Port of putaway_rule.py core: capacity + priority per item/warehouse.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.item_code) frappe.throw('Item Code is mandatory');
  if (!doc.warehouse) frappe.throw('Warehouse is mandatory');
  doc.capacity = flt(doc.capacity);
  doc.priority = flt(doc.priority || 1);
  if (doc.capacity < 0) frappe.throw('Capacity cannot be negative');
  doc.disable = doc.disable ?? 0;
}

export const methods = {
  // mirror of get_putaway_rule: pick warehouse with most free capacity
  'stock.get_putaway_warehouse': async (frappe, body) => {
    const { item_code, qty = 0 } = body;
    const rules = await frappe.db.getList('Putaway Rule', {
      filters: { item_code, disable: 0 },
      orderBy: '-priority',
    });
    for (const rule of rules) {
      const bins = await frappe.db.getList('Bin', {
        filters: { item_code, warehouse: rule.warehouse }, limit: 1 });
      const occupied = bins[0] ? bins[0].actual_qty : 0;
      if (occupied + qty <= rule.capacity || !rule.capacity) {
        return { warehouse: rule.warehouse };
      }
    }
    return { warehouse: null };
  },
};

export default { validate, methods };
