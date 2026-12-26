// Port of dunning.py core: pulls overdue invoice, computes dunning amounts,
// posts receivable GL on submit.
import { makeGLEntries, cancelGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  if (doc.sales_invoice) {
    const inv = await frappe.services.getDoc('Sales Invoice', doc.sales_invoice).catch(() => null);
    if (inv) {
      doc.customer = doc.customer || inv.customer;
      doc.company = doc.company || inv.company;
      doc.outstanding_amount = doc.outstanding_amount ?? flt(inv.outstanding_amount);
      doc.due_date = doc.due_date || inv.due_date;
    }
  }
  const dunningType = doc.dunning_type
    ? await frappe.db.getList('Dunning Type', {
        filters: { name: doc.dunning_type }, fields: ['dunning_fee', 'rate_of_interest'], limit: 1,
      }).then((r) => r[0]).catch(() => null)
    : null;
  doc.dunning_fee = doc.dunning_fee ?? flt(dunningType?.dunning_fee);
  doc.interest_rate = doc.interest_rate ?? flt(dunningType?.rate_of_interest);
  // interest = outstanding × rate × overdue days / 365
  const overdueDays = doc.due_date
    ? Math.max(0, Math.round((Date.now() - new Date(doc.due_date)) / 86400000)) : 0;
  doc.overdue_days = doc.overdue_days ?? overdueDays;
  doc.interest_amount = flt(
    flt(doc.outstanding_amount) * flt(doc.interest_rate) / 100 * doc.overdue_days / 365);
  doc.dunning_amount = flt(flt(doc.outstanding_amount) + flt(doc.dunning_fee) + flt(doc.interest_amount));
}

async function onSubmit(doc, frappe) {
  const gl = [];
  const receivable = doc.debit_to;
  if (flt(doc.dunning_fee) && doc.income_account) {
    gl.push({ account: receivable, party_type: 'Customer', party: doc.customer, debit: flt(doc.dunning_fee), credit: 0 });
    gl.push({ account: doc.income_account, debit: 0, credit: flt(doc.dunning_fee), against: doc.customer });
  }
  if (flt(doc.interest_amount) && doc.income_account) {
    gl.push({ account: receivable, party_type: 'Customer', party: doc.customer, debit: flt(doc.interest_amount), credit: 0 });
    gl.push({ account: doc.income_account, debit: 0, credit: flt(doc.interest_amount), against: doc.customer });
  }
  if (gl.length) {
    await makeGLEntries(frappe, gl, {
      doctype: 'Dunning', name: doc.name, posting_date: doc.posting_date, company: doc.company,
    });
  }
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Dunning', name: doc.name });
}

export default { validate, onSubmit, onCancel };
