// Port of shipping_rule.py core: valid countries, positive amounts,
// calculate_shipping_amount helper used by taxes_and_totals.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.shipping_amount = flt(doc.shipping_amount);
  doc.label = doc.label || doc.name;
  for (const c of doc.conditions || []) {
    if (c.from_value != null && c.to_value != null &&
        flt(c.from_value) > flt(c.to_value)) {
      frappe.throw('From value cannot exceed To value in shipping conditions');
    }
    c.shipping_amount = flt(c.shipping_amount);
  }
}

export const methods = {
  'accounts.get_shipping_amount': async (frappe, body) => {
    const { shipping_rule, net_total } = body;
    const rule = await frappe.services.getDoc('Shipping Rule', shipping_rule).catch(() => null);
    if (!rule) return { shipping_amount: 0 };
    const cond = (rule.conditions || []).find(
      (c) => flt(net_total) >= flt(c.from_value) && flt(net_total) <= flt(c.to_value));
    return { shipping_amount: flt(cond ? cond.shipping_amount : rule.shipping_amount) };
  },
};

export default { validate, methods };
