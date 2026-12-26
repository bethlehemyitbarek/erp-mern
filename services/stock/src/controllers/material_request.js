// Port of material_request.py core: type rules, totals, status, schedule.
import { flt } from '@erp/erp-lib';

const TYPES = ['Purchase', 'Material Transfer', 'Material Issue', 'Manufacture', 'Customer Provided'];

async function validate(doc, frappe) {
  doc.material_request_type = doc.material_request_type || 'Purchase';
  if (!TYPES.includes(doc.material_request_type)) {
    frappe.throw(`Invalid Material Request Type ${doc.material_request_type}`);
  }
  if (!(doc.items || []).length) frappe.throw('Material Request requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  for (const item of doc.items || []) {
    if (!item.item_code) frappe.throw('Each row needs an Item Code');
    item.qty = flt(item.qty);
    if (item.qty <= 0) frappe.throw(`Qty must be positive for ${item.item_code}`);
    item.stock_qty = flt(item.stock_qty ?? flt(item.qty) * flt(item.conversion_factor || 1));
    item.ordered_qty = item.ordered_qty ?? 0;
    item.received_qty = item.received_qty ?? 0;
    item.amount = flt(item.qty * flt(item.rate));
    if (doc.material_request_type === 'Material Transfer' && !item.from_warehouse) {
      frappe.throw(`From Warehouse required for ${item.item_code}`);
    }
    if (['Material Transfer', 'Material Issue'].includes(doc.material_request_type) && !item.warehouse && !item.from_warehouse) {
      frappe.throw(`Warehouse required for ${item.item_code}`);
    }
  }
  doc.status = 'Pending';
  doc.per_ordered = 0;
}

async function onSubmit(doc, frappe) {
  doc.status = 'Pending';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
