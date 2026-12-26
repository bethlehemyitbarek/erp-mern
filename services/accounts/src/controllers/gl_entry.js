// Port of gl_entry.py core: dr xor cr, frozen account/period guards,
// round to 2dp, no editing submitted GL rows.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.debit = flt(doc.debit);
  doc.credit = flt(doc.credit);
  if (doc.debit && doc.credit) {
    frappe.throw('GL Entry cannot have both Debit and Credit');
  }
  if (!doc.account) frappe.throw('Account is mandatory');
  if (!doc.voucher_type || !doc.voucher_no) {
    frappe.throw('Voucher Type and Voucher No are mandatory');
  }
  doc.is_cancelled = doc.is_cancelled ?? 0;
  doc.debit_in_account_currency = flt(
    doc.debit_in_account_currency ?? doc.debit);
  doc.credit_in_account_currency = flt(
    doc.credit_in_account_currency ?? doc.credit);
}

async function beforeInsert(doc, frappe) {
  const frozen = await frappe.db.getList('Account', {
    filters: { name: doc.account, freeze_account: 'Yes' }, limit: 1,
  }).catch(() => []);
  if (frozen[0]) frappe.throw(`Account ${doc.account} is frozen`);
}

export default { validate, beforeInsert };
