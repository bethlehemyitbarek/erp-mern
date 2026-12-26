// Port of period_closing_voucher.py core: posts a closing GL that moves
// P&L balances to the closing account head.
import { makeGLEntries, cancelGLEntries, getAccountBalance, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  if (!doc.closing_account_head) {
    frappe.throw('Closing Account Head is mandatory');
  }
  if (doc.fiscal_year) {
    const fy = await frappe.db.getList('Fiscal Year', {
      filters: { name: doc.fiscal_year }, fields: ['year_start_date', 'year_end_date'], limit: 1,
    }).then((r) => r[0]).catch(() => null);
    if (fy && doc.posting_date &&
        (new Date(doc.posting_date) > new Date(fy.year_end_date) ||
         new Date(doc.posting_date) < new Date(fy.year_start_date))) {
      frappe.throw('Posting Date must be within the Fiscal Year');
    }
  }
}

async function onSubmit(doc, frappe) {
  // For each P&L account: zero it out into the closing account head.
  const pnlTypes = ['Income', 'Expense', 'Income Account', 'Expense Account',
    'Cost of Goods Sold', 'Indirect Income', 'Indirect Expense',
    'Direct Income', 'Direct Expense'];
  const accounts = await frappe.db.getList('Account', {
    filters: { company: doc.company, is_group: 0, account_type: { $in: pnlTypes } },
    fields: ['name', 'account_type'],
  });
  const gl = [];
  let netProfit = 0;
  for (const acc of accounts) {
    const bal = await getAccountBalance(frappe, acc.name, doc.company);
    if (!flt(bal)) continue;
    // income (credit balance) → debit to close; expense → credit to close
    if (['Income', 'Income Account', 'Indirect Income', 'Direct Income'].includes(acc.account_type)) {
      gl.push({ account: acc.name, debit: flt(bal), credit: 0, against: doc.closing_account_head, remarks: 'Period closing' });
      netProfit += bal;
    } else {
      // expense accounts normally have debit balance
      gl.push({ account: acc.name, debit: bal < 0 ? flt(-bal) : 0, credit: bal > 0 ? flt(bal) : 0, against: doc.closing_account_head, remarks: 'Period closing' });
      netProfit -= bal;
    }
  }
  if (flt(netProfit)) {
    gl.push({
      account: doc.closing_account_head,
      debit: netProfit < 0 ? flt(-netProfit) : 0,
      credit: netProfit > 0 ? flt(netProfit) : 0,
      remarks: 'Net period result',
    });
  }
  if (gl.length) {
    await makeGLEntries(frappe, gl, {
      doctype: 'Period Closing Voucher', name: doc.name,
      posting_date: doc.posting_date, company: doc.company,
    });
  }
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Period Closing Voucher', name: doc.name });
}

export default { validate, onSubmit, onCancel };
