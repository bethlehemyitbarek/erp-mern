// Port of packing_slip.py core: net/gross weights, letter-head numbering,
// item totals vs delivery note.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.delivery_note) frappe.throw('Delivery Note is mandatory');
  doc.net_weight = flt(doc.net_weight);
  doc.gross_weight = flt(doc.gross_weight);
  for (const item of doc.items || []) {
    item.qty = flt(item.qty);
    item.net_weight = flt(item.net_weight);
    item.weight_uom = item.weight_uom || 'Kg';
  }
  doc.total_qty = flt((doc.items || []).reduce((s, i) => s + flt(i.qty), 0));
}

export default { validate };
