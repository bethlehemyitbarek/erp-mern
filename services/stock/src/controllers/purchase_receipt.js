// Port of purchase_receipt.py core: SLE in, stock GL (stock in hand vs
// stock received but not billed), PO received_qty + status.
import { makeSLEntries, cancelSLEntries, makeGLEntries, cancelGLEntries, updateOrderProgress, calculateTaxesAndTotals, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const companyDoc = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  doc.posting_date = doc.posting_date || new Date();
  doc.naming_series = doc.naming_series || 'MAT-PRE-.YYYY.-';
  doc.currency = doc.currency || companyDoc?.default_currency || 'USD';
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  for (const item of doc.items || []) {
    if (!item.warehouse) {
      frappe.throw(`Warehouse required for item ${item.item_code}`);
    }
    item.stock_qty = flt(item.stock_qty ?? (flt(item.qty) * flt(item.conversion_factor || 1)));
  }
  calculateTaxesAndTotals(doc);
  doc.status = 'Draft';
}

async function onSubmit(doc, frappe) {
  const sleItems = (doc.items || []).map((item) => ({
    item_code: item.item_code,
    warehouse: item.warehouse,
    actual_qty: flt(item.stock_qty || item.qty),
    incoming_rate: flt(item.valuation_rate || item.rate),
    stock_uom: item.stock_uom || item.uom,
    voucher_detail_no: item.name,
    serial_no: item.serial_no,
    batch_no: item.batch_no,
  }));
  const sles = await makeSLEntries(frappe, doc, sleItems);

  const companyDoc = await frappe.services.getDoc('Company', doc.company).catch(() => null);
  const stockAcc = companyDoc?.default_inventory_account;
  const srbnb = companyDoc?.stock_received_but_not_billed;
  const total = sles.reduce((s, e) => s + flt(e.stock_value_difference), 0);
  if (total && stockAcc && srbnb) {
    const sign = doc.is_return ? -1 : 1;
    await makeGLEntries(frappe, [
      { account: stockAcc, debit: flt(sign * total), credit: 0, against: srbnb, remarks: 'Stock received' },
      { account: srbnb, debit: 0, credit: flt(sign * total), against: stockAcc, remarks: 'Pending billing' },
    ], { doctype: 'Purchase Receipt', name: doc.name, posting_date: doc.posting_date, company: doc.company });
  }

  const poSet = new Set((doc.items || []).map((i) => i.purchase_order).filter(Boolean));
  for (const item of doc.items || []) {
    if (item.purchase_order && item.purchase_order_item) {
      const po = await frappe.services.getDoc('Purchase Order', item.purchase_order).catch(() => null);
      const updated = (po?.items || []).map((r) =>
        r.name === item.purchase_order_item
          ? { ...r, received_qty: flt(r.received_qty) + flt(item.qty) } : r);
      await frappe.services.setValue('Purchase Order', item.purchase_order, { items: updated });
    }
  }
  for (const po of poSet) {
    await updateOrderProgress(frappe, 'Purchase Order', po, 'received_qty');
  }
  doc.status = 'To Bill';
}

async function onCancel(doc, frappe) {
  await cancelSLEntries(frappe, { doctype: 'Purchase Receipt', name: doc.name });
  await cancelGLEntries(frappe, { doctype: 'Purchase Receipt', name: doc.name });
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
