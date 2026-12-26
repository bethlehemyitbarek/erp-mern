// Port of pick_list.py core: builds pick rows from sales orders / material
// requests, checks stock availability at warehouses.
import { getStockBalance, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.purpose = doc.purpose || 'Delivery';
  doc.posting_date = doc.posting_date || new Date();
  for (const loc of doc.locations || []) {
    loc.qty = flt(loc.qty);
    loc.stock_qty = flt(loc.stock_qty ?? loc.qty);
    loc.picked_qty = flt(loc.picked_qty ?? loc.qty);
  }
}

async function onSubmit(doc, frappe) {
  // soft-check: warn when picked exceeds available (Frappe throws when strict)
  for (const loc of doc.locations || []) {
    const avail = await getStockBalance(frappe, loc.item_code, loc.warehouse);
    if (flt(avail) < flt(loc.stock_qty)) {
      frappe.msgprint(`Insufficient stock for ${loc.item_code} in ${loc.warehouse}: have ${avail}, need ${loc.stock_qty}`);
    }
  }
  doc.status = 'Open';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export const methods = {
  'stock.create_pick_list': async (frappe, body) => {
    // mirror of pick_list.create_pick_list from a Sales Order
    const { sales_order } = body;
    const so = await frappe.services.getDoc('Sales Order', sales_order).catch(() => null);
    if (!so) frappe.throw('Sales Order not found');
    const locations = [];
    for (const item of so.items || []) {
      const pending = flt(item.qty) - flt(item.delivered_qty);
      if (pending <= 0 || !item.warehouse) continue;
      locations.push({
        item_code: item.item_code, item_name: item.item_name,
        warehouse: item.warehouse, qty: pending, stock_qty: pending,
        sales_order: so.name, sales_order_item: item.name,
        uom: item.uom, stock_uom: item.stock_uom,
      });
    }
    if (!locations.length) frappe.throw('Nothing left to pick');
    return frappe.services.insert('Pick List', {
      company: so.company, customer: so.customer,
      purpose: 'Delivery', locations, sales_order: so.name,
    });
  },
};

export default { validate, onSubmit, onCancel, methods };
