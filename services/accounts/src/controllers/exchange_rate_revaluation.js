// Port of exchange_rate_revaluation.py core: computes gain/loss for each
// account at the new rate and posts a Journal-Entry-style GL.
import { makeGLEntries, cancelGLEntries, getAccountBalance, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  for (const acc of doc.accounts || []) {
    const bal = await getAccountBalance(frappe, acc.account, doc.company).catch(() => 0);
    const newBal = flt(bal * flt(acc.new_exchange_rate || 1));
    acc.current_balance = flt(acc.balance_in_account_currency ?? bal);
    acc.new_balance = newBal;
    acc.gain_loss = flt(newBal - flt(acc.current_balance));
  }
  doc.total_gain_loss = flt(
    (doc.accounts || []).reduce((s, a) => s + flt(a.gain_loss), 0));
}

async function onSubmit(doc, frappe) {
  const gl = [];
  for (const acc of doc.accounts || []) {
    const gainLoss = flt(acc.gain_loss);
    if (!gainLoss) continue;
    if (gainLoss > 0) {
      gl.push({ account: acc.account, debit: gainLoss, credit: 0, remarks: 'Revaluation gain' });
      gl.push({ account: acc.zero_balance || doc.closing_account_head || acc.account, debit: 0, credit: gainLoss });
    } else {
      gl.push({ account: acc.account, debit: 0, credit: -gainLoss, remarks: 'Revaluation loss' });
      gl.push({ account: acc.zero_balance || doc.closing_account_head || acc.account, debit: -gainLoss, credit: 0 });
    }
  }
  if (gl.length) {
    await makeGLEntries(frappe, gl, {
      doctype: 'Exchange Rate Revaluation', name: doc.name,
      posting_date: doc.posting_date, company: doc.company,
    });
  }
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Exchange Rate Revaluation', name: doc.name });
}

export default { validate, onSubmit, onCancel };
