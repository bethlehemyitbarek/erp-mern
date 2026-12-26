// Port of journal_entry.py core: accounts table balancing, GL posting.
import { makeGLEntries, cancelGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.total_debit = flt(
    (doc.accounts || []).reduce((s, a) => s + flt(a.debit), 0));
  doc.total_credit = flt(
    (doc.accounts || []).reduce((s, a) => s + flt(a.credit), 0));
  doc.difference = flt(doc.total_debit - doc.total_credit);
  if (doc.difference !== 0) {
    frappe.throw(
      `Total Debit ${doc.total_debit} must equal Total Credit ${doc.total_credit}`
    );
  }
}

async function onSubmit(doc, frappe) {
  const gl = (doc.accounts || [])
    .filter((a) => a.account && (flt(a.debit) || flt(a.credit)))
    .map((a) => ({
      account: a.account,
      debit: flt(a.debit),
      credit: flt(a.credit),
      party_type: a.party_type,
      party: a.party,
      against: a.against_account,
      cost_center: a.cost_center || doc.cost_center,
      project: a.project,
      remarks: a.user_remark || doc.user_remark,
      is_advance: a.is_advance,
    }));
  await makeGLEntries(frappe, gl, {
    doctype: 'Journal Entry', name: doc.name,
    posting_date: doc.posting_date, company: doc.company,
  });
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Journal Entry', name: doc.name });
}

export default { validate, onSubmit, onCancel };
