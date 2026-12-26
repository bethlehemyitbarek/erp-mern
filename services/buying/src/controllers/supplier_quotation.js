// Port of supplier_quotation.py: totals, supplier defaults, status.
import { calculateTaxesAndTotals, getPartyDetails, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (doc.supplier && !doc.supplier_name) {
    const d = await getPartyDetails(frappe, {
      partyType: 'Supplier', party: doc.supplier, company: doc.company }).catch(() => ({}));
    doc.supplier_name = d.supplier_name;
    doc.currency = doc.currency || d.currency;
  }
  if (!(doc.items || []).length) frappe.throw('Supplier Quotation requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) { doc.status = 'Submitted'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
