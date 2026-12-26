// Port of invoice_discounting.py core: computes discount = invoice × rate ×
// days/365, posts receivable → short-term loan + charges GL.
import { makeGLEntries, cancelGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  const inv = doc.sales_invoice
    ? await frappe.services.getDoc('Sales Invoice', doc.sales_invoice).catch(() => null)
    : null;
  if (inv) {
    doc.customer = doc.customer || inv.customer;
    doc.company = doc.company || inv.company;
    doc.outstanding_amount = doc.outstanding_amount ?? flt(inv.outstanding_amount);
    doc.total_receivable = doc.total_receivable ?? flt(inv.grand_total);
  }
  doc.loan_period = flt(doc.loan_period);
  doc.discount_rate = flt(doc.discount_rate);
  doc.discount_amount = flt(
    flt(doc.total_receivable) * doc.discount_rate / 100 * doc.loan_period / 365);
  doc.grand_total = flt(flt(doc.total_receivable) - flt(doc.discount_amount));
  doc.status = doc.status || 'Draft';
}

async function onSubmit(doc, frappe) {
  const gl = [];
  if (doc.short_term_loan && flt(doc.total_receivable)) {
    gl.push({ account: doc.short_term_loan, debit: flt(doc.grand_total), credit: 0 });
    if (flt(doc.discount_amount) && doc.bank_charges_account) {
      gl.push({ account: doc.bank_charges_account, debit: flt(doc.discount_amount), credit: 0 });
    }
    gl.push({
      account: doc.accounts_receivable_credit || doc.debit_to || doc.accounts_receivable,
      party_type: 'Customer', party: doc.customer,
      debit: 0, credit: flt(doc.total_receivable),
    });
  }
  if (gl.length) {
    await makeGLEntries(frappe, gl.filter((e) => e.account), {
      doctype: 'Invoice Discounting', name: doc.name,
      posting_date: doc.posting_date, company: doc.company,
    });
  }
  doc.status = 'Disbursed';
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Invoice Discounting', name: doc.name });
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
