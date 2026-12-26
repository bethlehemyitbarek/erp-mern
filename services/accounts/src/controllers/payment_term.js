// Port of payment_term.py core: invoice portion or days, not both conflicting.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.invoice_portion = flt(doc.invoice_portion);
  doc.credit_days = flt(doc.credit_days);
  doc.credit_months = flt(doc.credit_months);
  doc.credit_weeks = flt(doc.credit_weeks);
  if (doc.invoice_portion < 0 || doc.invoice_portion > 100) {
    frappe.throw('Invoice Portion must be between 0 and 100');
  }
}

export default { validate };
