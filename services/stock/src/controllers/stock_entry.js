// Port of stock_entry.py core: SLEs per item based on purpose
// (Material Issue / Receipt / Transfer / Manufacture / Repack).
import { makeSLEntries, cancelSLEntries, flt } from '@erp/erp-lib';

const OUT_PURPOSES = ['Material Issue', 'Material Transfer', 'Material Consumption for Manufacture', 'Send to Subcontractor'];
const IN_PURPOSES = ['Material Receipt', 'Material Transfer', 'Manufacture', 'Repack', 'Disassemble'];

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  const purpose = doc.purpose || doc.stock_entry_type || 'Material Issue';
  for (const item of doc.items || []) {
    item.stock_uom = item.stock_uom || item.uom;
    item.transfer_qty = flt(item.transfer_qty ?? item.qty);
    if (OUT_PURPOSES.includes(purpose) && !item.s_warehouse && !IN_PURPOSES_ONLY(purpose)) {
      if (purpose !== 'Material Receipt') {
        frappe.throw(`Source warehouse required for ${item.item_code}`);
      }
    }
    if (IN_PURPOSES.includes(purpose) && !item.t_warehouse && purpose !== 'Material Issue') {
      frappe.throw(`Target warehouse required for ${item.item_code}`);
    }
  }
}

function IN_PURPOSES_ONLY(p) { return IN_PURPOSES.includes(p) && !OUT_PURPOSES.includes(p); }

async function onSubmit(doc, frappe) {
  const purpose = doc.purpose || doc.stock_entry_type || 'Material Issue';
  const sles = [];
  for (const item of doc.items || []) {
    const qty = flt(item.transfer_qty ?? item.qty);
    if (item.s_warehouse && OUT_PURPOSES.includes(purpose)) {
      sles.push({
        item_code: item.item_code, warehouse: item.s_warehouse,
        actual_qty: -qty, stock_uom: item.stock_uom,
        voucher_detail_no: item.name,
      });
    }
    if (item.t_warehouse && IN_PURPOSES.includes(purpose)) {
      sles.push({
        item_code: item.item_code, warehouse: item.t_warehouse,
        actual_qty: qty,
        incoming_rate: flt(item.basic_rate || item.valuation_rate),
        stock_uom: item.stock_uom,
        voucher_detail_no: item.name,
      });
    }
  }
  await makeSLEntries(frappe, doc, sles);
}

async function onCancel(doc, frappe) {
  await cancelSLEntries(frappe, { doctype: 'Stock Entry', name: doc.name });
}

export default { validate, onSubmit, onCancel };
