// Port of bom.py core: raw material cost rollup, operating cost, totals.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.item) frappe.throw('BOM requires an item');
  if (!(doc.items || []).length) frappe.throw('BOM requires raw material rows');
  const companyDoc = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  doc.currency = doc.currency || companyDoc?.default_currency || 'USD';
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  doc.is_active = doc.is_active ?? 1;
  doc.is_default = doc.is_default ?? 0;

  let rmCost = 0;
  for (const row of doc.items || []) {
    row.qty = flt(row.qty);
    row.rate = flt(row.rate);
    row.amount = flt(row.qty * row.rate);
    rmCost = flt(rmCost + row.amount);
  }
  doc.raw_material_cost = rmCost;

  let opCost = 0;
  for (const op of doc.operations || []) {
    op.time_in_mins = flt(op.time_in_mins);
    op.operating_cost = flt(op.operating_cost ?? (flt(op.hour_rate) * op.time_in_mins / 60));
    opCost = flt(opCost + op.operating_cost);
  }
  doc.operating_cost = opCost;
  doc.base_operating_cost = opCost;

  const scrap = flt(
    (doc.scrap_items || []).reduce((s, r) => s + flt(r.amount ?? flt(r.rate) * flt(r.stock_qty || r.qty || 0)), 0));
  doc.scrap_material_cost = scrap;
  doc.total_cost = flt(rmCost + opCost + flt(doc.fg_based_operating_cost ? 0 : 0) - scrap);
  doc.base_total_cost = doc.total_cost;

  // ensure default flag is unique per item
  if (doc.is_default) {
    const existing = await frappe.db.getList('BOM', {
      filters: { item: doc.item, is_default: 1 },
      fields: ['name'], limit: 5,
    });
    for (const other of existing) {
      if (other.name !== doc.name && other._id !== doc._id) {
        await frappe.db.setValue('BOM', other.name, { is_default: 0 });
      }
    }
  }
}

async function onSubmit(doc, frappe) {
  doc.is_active = 1;
}

export default { validate, onSubmit };
