// Port of pos_invoice.py core — POS invoice behaves like Sales Invoice with
// mandatory payments and immediate stock update.
import { calculateTaxesAndTotals, makeGLEntries, cancelGLEntries, makeSLEntries, cancelSLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const companyDoc = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  doc.currency = doc.currency || companyDoc?.default_currency || 'USD';
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  doc.naming_series = doc.naming_series || 'ACC-PSINV-.YYYY.-';
  doc.debit_to = doc.debit_to || companyDoc?.default_receivable_account;
  calculateTaxesAndTotals(doc);

  // payments must cover grand total
  doc.paid_amount = flt((doc.payments || []).reduce((s, p) => s + flt(p.amount), 0));
  doc.change_amount = flt(Math.max(0, doc.paid_amount - flt(doc.grand_total)));
  doc.paid_amount = flt(Math.min(doc.paid_amount, flt(doc.grand_total)) + doc.change_amount);
  doc.outstanding_amount = flt(doc.grand_total - doc.paid_amount + doc.change_amount);
}

async function onSubmit(doc, frappe) {
  // same GL map as Sales Invoice + payment rows
  const gl = [];
  gl.push({
    account: doc.debit_to, party_type: 'Customer', party: doc.customer,
    debit: flt(doc.grand_total), credit: 0, remarks: 'POS sale',
  });
  const income = {};
  for (const item of doc.items || []) {
    income[item.income_account] = flt((income[item.income_account] || 0) + flt(item.net_amount));
  }
  for (const [account, amount] of Object.entries(income)) {
    gl.push({ account, debit: 0, credit: flt(amount), against: doc.customer });
  }
  for (const tax of doc.taxes || []) {
    if (flt(tax.tax_amount)) {
      gl.push({ account: tax.account_head, debit: 0, credit: flt(tax.tax_amount), against: doc.customer });
    }
  }
  for (const p of doc.payments || []) {
    if (flt(p.amount) && p.account) {
      gl.push({ account: p.account, debit: flt(p.amount), credit: 0, against: doc.debit_to });
      gl.push({ account: doc.debit_to, party_type: 'Customer', party: doc.customer, debit: 0, credit: flt(p.amount), against: p.account });
    }
  }
  await makeGLEntries(frappe, gl.filter((e) => e.account), {
    doctype: 'POS Invoice', name: doc.name,
    posting_date: doc.posting_date, company: doc.company,
  });

  // immediate stock out
  const sles = (doc.items || []).filter((i) => i.warehouse).map((item) => ({
    item_code: item.item_code, warehouse: item.warehouse,
    actual_qty: -flt(item.stock_qty || item.qty),
    stock_uom: item.stock_uom || item.uom, voucher_detail_no: item.name,
  }));
  if (sles.length) await makeSLEntries(frappe, doc, sles);
  doc.status = 'Paid';
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'POS Invoice', name: doc.name });
  await cancelSLEntries(frappe, { doctype: 'POS Invoice', name: doc.name });
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
