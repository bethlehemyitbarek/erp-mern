// Port of proforma_invoice.py: quotation-like totals, no GL.
import { calculateTaxesAndTotals, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!(doc.items || []).length) frappe.throw('Proforma Invoice requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
export default { validate };
