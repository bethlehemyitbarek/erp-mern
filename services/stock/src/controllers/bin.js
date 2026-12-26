// Port of bin.py core: qty rollups + projected qty.
import { flt } from '@erp/erp-lib';

async function autoname(doc, frappe) {
  doc.name = `${doc.item_code}@${doc.warehouse}`;
}

async function validate(doc, frappe) {
  if (!doc.item_code || !doc.warehouse) {
    frappe.throw('Bin requires Item Code and Warehouse');
  }
  for (const f of ['actual_qty', 'reserved_qty', 'ordered_qty', 'indented_qty',
    'planned_qty', 'projected_qty', 'reserved_qty_for_production',
    'reserved_qty_for_sub_contract', 'valuation_rate', 'stock_value',
    'reserved_stock', 'reserved_qty_for_production_plan']) {
    doc[f] = flt(doc[f]);
  }
  doc.projected_qty = flt(
    doc.actual_qty + doc.ordered_qty + doc.indented_qty + doc.planned_qty -
    doc.reserved_qty - doc.reserved_qty_for_production -
    doc.reserved_qty_for_sub_contract - doc.reserved_stock);
}

export default { autoname, validate };
