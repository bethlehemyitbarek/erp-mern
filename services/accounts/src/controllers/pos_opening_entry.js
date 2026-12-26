// Port of pos_opening_entry.py core: opening cash amounts, user linkage.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.user = doc.user || frappe.user;
  doc.status = 'Draft';
  for (const b of doc.balance_details || []) {
    b.opening_amount = flt(b.opening_amount);
  }
}

async function onSubmit(doc, frappe) {
  doc.status = 'Open';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
