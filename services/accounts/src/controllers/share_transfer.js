// Port of share_transfer.py core: qty positive, accounts for issue/purchase
// GL, shareholder balance update.
import { makeGLEntries, cancelGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.no_of_shares = flt(doc.no_of_shares);
  if (doc.no_of_shares <= 0) frappe.throw('No. of Shares must be positive');
  doc.rate = flt(doc.rate);
  doc.amount = flt(doc.no_of_shares * doc.rate);
  doc.transfer_type = doc.transfer_type || 'Purchase';
}

async function onSubmit(doc, frappe) {
  const gl = [];
  if (doc.transfer_type === 'Purchase') {
    if (doc.equity_or_liability_account && doc.asset_account) {
      gl.push({ account: doc.equity_or_liability_account, debit: 0, credit: flt(doc.amount) });
      gl.push({ account: doc.asset_account, debit: flt(doc.amount), credit: 0 });
    }
  } else if (doc.transfer_type === 'Issue') {
    if (doc.equity_or_liability_account && doc.asset_account) {
      gl.push({ account: doc.asset_account, debit: flt(doc.amount), credit: 0 });
      gl.push({ account: doc.equity_or_liability_account, debit: 0, credit: flt(doc.amount) });
    }
  }
  if (gl.length) {
    await makeGLEntries(frappe, gl, {
      doctype: 'Share Transfer', name: doc.name,
      posting_date: doc.date || doc.posting_date, company: doc.company,
    });
  }
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Share Transfer', name: doc.name });
}

export default { validate, onSubmit, onCancel };
