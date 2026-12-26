// Port of payment_terms_template.py: portions must total 100%.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!(doc.terms || []).length) {
    frappe.throw('Payment Terms Template requires at least one term');
  }
  const total = (doc.terms || []).reduce(
    (s, t) => s + flt(t.invoice_portion), 0);
  if (Math.abs(total - 100) > 0.001) {
    frappe.throw(`Invoice portions must total 100% (got ${total}%)`);
  }
}

export default { validate };
