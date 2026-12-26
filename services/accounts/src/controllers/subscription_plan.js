// Port of subscription_plan.py core: price, currency, interval.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.price = flt(doc.price);
  doc.cost = flt(doc.cost);
  doc.billing_interval = doc.billing_interval || 'Month';
  doc.billing_interval_count = doc.billing_interval_count || 1;
  if (!doc.item) frappe.throw('Subscription Plan requires an Item');
}

export default { validate };
