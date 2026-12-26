// Port of quick_stock_balance.py: returns balance for an item+warehouse.
import { getStockBalance, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.item || !doc.warehouse) {
    frappe.throw('Item and Warehouse are mandatory');
  }
  doc.value = flt(await getStockBalance(frappe, doc.item, doc.warehouse));
}
export default { validate };
