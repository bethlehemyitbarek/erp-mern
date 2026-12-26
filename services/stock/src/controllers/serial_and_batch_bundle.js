// Port of serial_and_batch_bundle.py core: entry rows → totals, links
// serial/batch to voucher, type validation.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.type_of_transaction = doc.type_of_transaction || 'Inward';
  if (!(doc.entries || []).length) {
    frappe.throw('Bundle requires serial/batch entries');
  }
  doc.total_qty = flt((doc.entries || []).reduce((s, e) => s + flt(e.qty ?? 1), 0));
  if (doc.type_of_transaction === 'Outward') doc.total_qty = -Math.abs(doc.total_qty);
  doc.avg_rate = flt(doc.avg_rate);
  doc.total_amount = flt(doc.total_amount ?? Math.abs(doc.total_qty) * doc.avg_rate);
  const seen = new Set();
  for (const e of doc.entries || []) {
    const key = e.serial_no || e.batch_no;
    if (key && seen.has(key)) frappe.throw(`Duplicate entry ${key}`);
    seen.add(key);
  }
}

async function onSubmit(doc, frappe) {
  // mark serial nos delivered on outward bundles
  if (doc.type_of_transaction === 'Outward') {
    for (const e of doc.entries || []) {
      if (e.serial_no) {
        await frappe.db.setValue('Serial No', e.serial_no, {
          status: 'Delivered', delivery_document_no: doc.voucher_no,
        }).catch(() => {});
      }
    }
  } else {
    for (const e of doc.entries || []) {
      if (e.serial_no) {
        const exists = await frappe.db.exists('Serial No', e.serial_no);
        if (!exists) {
          await frappe.insert('Serial No', {
            serial_no: e.serial_no, item_code: doc.item_code,
            warehouse: doc.warehouse, status: 'Active',
            purchase_document_no: doc.voucher_no,
          }).catch(() => {});
        } else {
          await frappe.db.setValue('Serial No', e.serial_no, {
            warehouse: doc.warehouse, status: 'Active',
          }).catch(() => {});
        }
      }
    }
  }
}

export default { validate, onSubmit };
