// Port of purchase_invoice.py core: payable credit, expense debit per item,
// tax rows, stock GL on update_stock.
import { calculateTaxesAndTotals, makeGLEntries, cancelGLEntries, makeSLEntries, cancelSLEntries, getPartyDetails, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const companyDoc = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  const settings = await frappe.services
    .getDoc('Buying Settings', 'Buying Settings').catch(() => null);
  if (doc.supplier && !doc.credit_to) {
    const details = await getPartyDetails(frappe, {
      partyType: 'Supplier', party: doc.supplier, company: doc.company,
    });
    doc.credit_to = doc.credit_to || details.credit_to;
    doc.supplier_name = doc.supplier_name || details.supplier_name;
    doc.buying_price_list = doc.buying_price_list || details.price_list;
  }
  doc.naming_series = doc.naming_series || 'ACC-PINV-.YYYY.-';
  doc.buying_price_list =
    doc.buying_price_list || settings?.buying_price_list || 'Standard Buying';
  doc.currency = doc.currency || companyDoc?.default_currency || 'USD';
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  doc.price_list_currency = doc.price_list_currency || doc.currency;
  doc.plc_conversion_rate = flt(doc.plc_conversion_rate || doc.conversion_rate || 1);
  if (!doc.credit_to) {
    frappe.throw('Credit To account is mandatory for Purchase Invoice');
  }
  if (!(doc.items || []).length) {
    frappe.throw('Purchase Invoice requires at least one item row');
  }
  for (const item of doc.items || []) {
    if (!item.expense_account && doc.company) {
      const c = await frappe.services.getDoc('Company', doc.company).catch(() => null);
      item.expense_account = c?.default_expense_account;
      item.cost_center = item.cost_center || c?.cost_center;
    }
  }
  doc.posting_date = doc.posting_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  doc.outstanding_amount = flt(doc.grand_total);
}

function getGLEntryList(doc) {
  const gl = [];
  const sign = doc.is_return ? -1 : 1;

  // Credit — payable account, party-tagged
  gl.push({
    account: doc.credit_to,
    party_type: 'Supplier',
    party: doc.supplier,
    debit: 0,
    credit: flt(sign * doc.grand_total),
    against: expenseAccountString(doc),
    remarks: doc.remarks,
    cost_center: doc.cost_center,
  });

  // Debit — expense accounts grouped
  const expenses = {};
  for (const item of doc.items || []) {
    const acc = item.expense_account;
    expenses[acc] = flt((expenses[acc] || 0) + sign * flt(item.net_amount));
  }
  for (const [account, amount] of Object.entries(expenses)) {
    gl.push({
      account, debit: flt(amount), credit: 0,
      against: doc.supplier, cost_center: doc.cost_center,
    });
  }

  // Debit/Credit — tax accounts
  for (const tax of doc.taxes || []) {
    const amount = flt(sign * tax.tax_amount);
    if (!amount) continue;
    gl.push({
      account: tax.account_head,
      debit: amount > 0 ? flt(amount) : 0,
      credit: amount < 0 ? flt(-amount) : 0,
      against: doc.supplier,
      cost_center: tax.cost_center || doc.cost_center,
    });
  }
  return gl.filter((e) => e.account && (e.debit || e.credit));
}

function expenseAccountString(doc) {
  return [...new Set((doc.items || []).map((i) => i.expense_account).filter(Boolean))].join(', ');
}

async function onSubmit(doc, frappe) {
  const gl = getGLEntryList(doc);
  await makeGLEntries(frappe, gl, {
    doctype: 'Purchase Invoice', name: doc.name,
    posting_date: doc.posting_date, company: doc.company,
  });

  if (doc.update_stock) {
    const sleItems = (doc.items || [])
      .filter((i) => i.warehouse)
      .map((item) => ({
        item_code: item.item_code,
        warehouse: item.warehouse,
        actual_qty: flt(item.stock_qty || item.qty),
        incoming_rate: flt(item.rate),
        stock_uom: item.stock_uom || item.uom,
        voucher_detail_no: item.name,
      }));
    await makeSLEntries(frappe, doc, sleItems);
  }
  doc.status = doc.is_return ? 'Debit Note Issued' : 'Unpaid';
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Purchase Invoice', name: doc.name });
  if (doc.update_stock) {
    await cancelSLEntries(frappe, { doctype: 'Purchase Invoice', name: doc.name });
  }
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
