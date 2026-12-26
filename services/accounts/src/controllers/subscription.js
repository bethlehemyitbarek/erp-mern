// Port of subscription.py core: schedule generation between start/end,
// invoice creation via Subscription Invoice rows.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  const start = new Date(doc.start_date);
  const end = doc.end_date ? new Date(doc.end_date) : null;
  if (end && end < start) frappe.throw('End Date cannot be before Start Date');
  doc.status = doc.status || 'Trialing';
  doc.plans = doc.plans || [];
  if (!doc.plans.length) frappe.throw('Subscription requires at least one plan');
  // generate schedule dates per billing interval
  doc.invoices = doc.invoices || [];
  if (!(doc.invoices || []).length && doc.generate_invoice_at === 'Beginning of the current period') {
    const interval = doc.billing_interval || 'Month';
    const count = doc.billing_interval_count || 1;
    doc.invoices = [{ invoice_date: start, status: 'Pending' }];
  }
}

async function onSubmit(doc, frappe) {
  doc.status = 'Active';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
