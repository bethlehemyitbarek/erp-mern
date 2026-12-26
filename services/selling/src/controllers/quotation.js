// Port of quotation.py core: party details, totals, status.
import { calculateTaxesAndTotals, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!(doc.items || []).length) frappe.throw('Quotation requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}

async function onSubmit(doc, frappe) {
  doc.status = 'Open';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
