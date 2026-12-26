// Port of item_standard_cost.py core: sets Item.valuation_rate/standard rate.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.valuation_rate = flt(doc.valuation_rate);
  if (doc.valuation_rate < 0) frappe.throw('Standard cost cannot be negative');
}

async function onSubmit(doc, frappe) {
  await frappe.services.setValue('Item', doc.item_code, {
    valuation_rate: doc.valuation_rate,
    standard_rate: doc.valuation_rate,
  }).catch(() => {});
}

export default { validate, onSubmit };
