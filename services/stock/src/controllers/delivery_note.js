// Port of delivery_note.py core: SLE out per item on submit, stock GL,
// sales-order delivered_qty + status updates.
import { makeSLEntries, cancelSLEntries, makeGLEntries, cancelGLEntries, updateOrderProgress, calculateTaxesAndTotals, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const companyDoc = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  doc.posting_date = doc.posting_date || new Date();
  doc.naming_series = doc.naming_series || 'MAT-DN-.YYYY.-';
  doc.currency = doc.currency || companyDoc?.default_currency || 'USD';
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  for (const item of doc.items || []) {
    if (!item.warehouse) {
      frappe.throw(`Warehouse required for item ${item.item_code}`);
    }
    item.stock_uom = item.stock_uom || item.uom;
    item.stock_qty = flt(item.stock_qty ?? (flt(item.qty) * flt(item.conversion_factor || 1)));
  }
  calculateTaxesAndTotals(doc);
  doc.status = 'Draft';
}

async function onSubmit(doc, frappe) {
  const sleItems = (doc.items || []).map((item) => ({
    item_code: item.item_code,
    warehouse: item.warehouse,
    actual_qty: -flt(item.stock_qty || item.qty),
    stock_uom: item.stock_uom,
    voucher_detail_no: item.name,
    serial_no: item.serial_no,
    batch_no: item.batch_no,
  }));
  const sles = await makeSLEntries(frappe, doc, sleItems);

  // stock GL: DR COGS / CR stock in hand
  const companyDoc = await frappe.services.getDoc('Company', doc.company).catch(() => null);
  const cogs = companyDoc?.default_expense_account;
  const stockAcc = companyDoc?.default_inventory_account;
  const total = sles.reduce((s, e) => s + Math.abs(flt(e.stock_value_difference)), 0);
  if (total && cogs && stockAcc) {
    const sign = doc.is_return ? -1 : 1;
    await makeGLEntries(frappe, [
      { account: cogs, debit: flt(sign * total), credit: 0, against: stockAcc, remarks: 'COGS' },
      { account: stockAcc, debit: 0, credit: flt(sign * total), against: cogs, remarks: 'Stock delivered' },
    ], { doctype: 'Delivery Note', name: doc.name, posting_date: doc.posting_date, company: doc.company });
  }

  // update linked Sales Orders
  const soSet = new Set((doc.items || []).map((i) => i.sales_order).filter(Boolean));
  for (const item of doc.items || []) {
    if (item.sales_order && item.so_detail) {
      const so = await frappe.services.getDoc('Sales Order', item.sales_order).catch(() => null);
      const row = so?.items?.find((r) => r.name === item.so_detail);
      if (row) {
        const updated = (so.items || []).map((r) =>
          r.name === item.so_detail ? { ...r, delivered_qty: flt(r.delivered_qty) + flt(item.qty) } : r);
        await frappe.services.setValue('Sales Order', item.sales_order, { items: updated });
      }
    }
  }
  for (const so of soSet) {
    await updateOrderProgress(frappe, 'Sales Order', so, 'delivered_qty');
  }
  doc.status = 'To Bill';
}

async function onCancel(doc, frappe) {
  await cancelSLEntries(frappe, { doctype: 'Delivery Note', name: doc.name });
  await cancelGLEntries(frappe, { doctype: 'Delivery Note', name: doc.name });
  const soSet = new Set((doc.items || []).map((i) => i.sales_order).filter(Boolean));
  for (const item of doc.items || []) {
    if (item.sales_order && item.so_detail) {
      const so = await frappe.services.getDoc('Sales Order', item.sales_order).catch(() => null);
      const row = so?.items?.find((r) => r.name === item.so_detail);
      if (row) {
        const updated = (so.items || []).map((r) =>
          r.name === item.so_detail ? { ...r, delivered_qty: Math.max(0, flt(r.delivered_qty) - flt(item.qty)) } : r);
        await frappe.services.setValue('Sales Order', item.sales_order, { items: updated });
      }
    }
  }
  for (const so of soSet) {
    await updateOrderProgress(frappe, 'Sales Order', so, 'delivered_qty');
  }
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
