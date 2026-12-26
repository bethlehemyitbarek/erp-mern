// Port of promotional_scheme.py core: generates/updates Pricing Rules per
// scheme row on save.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.selling && !doc.buying) doc.selling = 1;
  for (const row of doc.price_discount_slabs || []) {
    row.rule_description =
      row.rule_description || `${doc.name}: ${flt(row.discount_percentage)}% off`;
    if (flt(row.discount_percentage) && flt(row.discount_amount)) {
      frappe.throw('Specify either Discount Percentage or Discount Amount, not both');
    }
  }
}

async function onUpdate(doc, frappe) {
  // materialize Pricing Rules for each slab
  for (const slab of doc.price_discount_slabs || []) {
    const existing = await frappe.db.getList('Pricing Rule', {
      filters: { promotional_scheme: doc.name, title: slab.rule_description },
      limit: 1,
    }).catch(() => []);
    const ruleData = {
      title: slab.rule_description,
      promotional_scheme: doc.name,
      selling: doc.selling, buying: doc.buying,
      apply_on: doc.apply_on || 'Item Code',
      discount_percentage: flt(slab.discount_percentage),
      discount_amount: flt(slab.discount_amount),
      min_qty: flt(slab.min_qty), max_qty: flt(slab.max_qty),
      valid_from: doc.valid_from, valid_upto: doc.valid_upto,
      items: (doc.items || []).map((i) => ({ item_code: i.item_code })),
    };
    if (existing[0]) {
      await frappe.db.setValue('Pricing Rule', existing[0].name, ruleData);
    } else {
      await frappe.services.insert('Pricing Rule', ruleData).catch(() => null);
    }
  }
}

export default { validate, onUpdate };
