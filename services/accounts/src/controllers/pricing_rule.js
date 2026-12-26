// Port of pricing_rule.py core: applies discount/margin to item prices.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.price_or_product_discount = doc.price_or_product_discount || 'Price';
  doc.apply_on = doc.apply_on || 'Item Code';
  doc.min_qty = flt(doc.min_qty);
  doc.max_qty = flt(doc.max_qty);
  if (doc.max_qty && doc.min_qty > doc.max_qty) {
    frappe.throw('Min Qty cannot be greater than Max Qty');
  }
  if (doc.valid_from && doc.valid_upto &&
      new Date(doc.valid_upto) < new Date(doc.valid_from)) {
    frappe.throw('Valid Upto cannot be before Valid From');
  }
  doc.priority = doc.priority ?? 1;
  doc.disable = doc.disable ?? 0;
}

export const methods = {
  // resolve the best matching pricing rule for an item
  'accounts.apply_pricing_rule': async (frappe, body) => {
    const { item_code, qty = 0, price_list } = body;
    const rules = await frappe.db.getList('Pricing Rule', {
      filters: { disable: 0, price_or_product_discount: 'Price' },
    });
    const match = rules
      .filter((r) =>
        (r.apply_on === 'Item Code'
          ? (r.items || []).some((i) => i.item_code === item_code)
          : true) &&
        (!r.min_qty || qty >= r.min_qty) &&
        (!r.max_qty || qty <= r.max_qty) &&
        (!r.valid_from || new Date(r.valid_from) <= new Date()) &&
        (!r.valid_upto || new Date(r.valid_upto) >= new Date()) &&
        (!r.selling || price_list !== 'buying'))
      .sort((a, b) => flt(b.priority) - flt(a.priority))[0];
    return match
      ? { discount_percentage: match.discount_percentage, discount_amount: match.discount_amount, margin_type: match.margin_type, margin_rate_or_amount: match.margin_rate_or_amount }
      : null;
  },
};

export default { validate, methods };
