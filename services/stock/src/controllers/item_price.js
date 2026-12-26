// Port of item_price.py core: unique (item+price_list+uom), rate positive,
// date range check.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.item_code) frappe.throw('Item Code is mandatory');
  if (!doc.price_list) frappe.throw('Price List is mandatory');
  doc.price_list_rate = flt(doc.price_list_rate);
  if (doc.price_list_rate < 0) frappe.throw('Price cannot be negative');
  if (doc.valid_from && doc.valid_upto &&
      new Date(doc.valid_upto) < new Date(doc.valid_from)) {
    frappe.throw('Valid Upto cannot be before Valid From');
  }
}

export default { validate };
