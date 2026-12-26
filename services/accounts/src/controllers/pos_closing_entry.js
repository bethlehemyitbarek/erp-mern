// Port of pos_closing_entry.py core: aggregates POS invoices in period,
// payment reconciliation per mode of payment, closing amount checks.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.company = doc.company;
  // aggregate linked POS invoices
  const invoiceNames = (doc.pos_transactions || []).map((t) => t.pos_invoice);
  let grandTotal = 0, netTotal = 0, totalQty = 0;
  doc.pos_invoices = doc.pos_invoices || [];
  for (const row of doc.pos_transactions || []) {
    const inv = await frappe.services.getDoc('POS Invoice', row.pos_invoice).catch(() => null);
    if (inv) {
      grandTotal = flt(grandTotal + flt(inv.grand_total));
      netTotal = flt(netTotal + flt(inv.net_total));
      totalQty = flt(totalQty + flt(inv.total_qty));
      row.grand_total = inv.grand_total;
      row.posting_date = inv.posting_date;
      row.customer = inv.customer;
    }
  }
  doc.grand_total = grandTotal;
  doc.net_total = netTotal;
  doc.total_quantity = totalQty;

  // payment reconciliation: expected vs closing per mode of payment
  const mopTotals = {};
  for (const row of doc.pos_transactions || []) {
    const inv = await frappe.services.getDoc('POS Invoice', row.pos_invoice).catch(() => null);
    for (const p of inv?.payments || []) {
      mopTotals[p.mode_of_payment] = flt((mopTotals[p.mode_of_payment] || 0) + flt(p.amount));
    }
  }
  for (const pay of doc.payment_reconciliation || []) {
    pay.expected_amount = mopTotals[pay.mode_of_payment] ?? pay.expected_amount;
    pay.difference = flt(flt(pay.closing_amount) - flt(pay.expected_amount));
  }
  doc.status = 'Draft';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Submitted';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
