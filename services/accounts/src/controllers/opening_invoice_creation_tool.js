// Port of opening_invoice_creation_tool.py core: bulk-creates Sales/Purchase
// Invoices from rows with `is_opening = 'Yes'`.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.invoice_type = doc.invoice_type || 'Sales';
  for (const row of doc.invoices || []) {
    if (!row.party || !row.outstanding_amount) {
      frappe.throw('Each invoice row needs a Party and Outstanding Amount');
    }
    row.outstanding_amount = flt(row.outstanding_amount);
  }
}

export const methods = {
  'accounts.create_invoices': async (frappe, body) => {
    const { tool } = body;
    const doc = await frappe.services.getDoc('Opening Invoice Creation Tool', tool).catch(() => null);
    if (!doc) frappe.throw('Tool doc not found');
    const created = [];
    const dt = doc.invoice_type === 'Sales' ? 'Sales Invoice' : 'Purchase Invoice';
    for (const row of doc.invoices || []) {
      const inv = await frappe.services.insert(dt, {
        customer: doc.invoice_type === 'Sales' ? row.party : undefined,
        supplier: doc.invoice_type === 'Purchase' ? row.party : undefined,
        company: doc.company,
        is_opening: 'Yes',
        posting_date: row.posting_date || doc.posting_date,
        due_date: row.due_date,
        items: [{
          item_name: 'Opening Balance',
          qty: 1, rate: row.outstanding_amount,
          income_account: doc.invoice_type === 'Sales' ? doc.income_account : undefined,
          expense_account: doc.invoice_type === 'Purchase' ? doc.expense_account : undefined,
        }],
      });
      created.push(inv.name);
      await frappe.db.setValue('Opening Invoice Creation Tool Item', row.name, { invoice: inv.name }).catch(() => {});
    }
    return { created };
  },
};

export default { validate, methods };
