import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  doc.qty = flt(doc.qty);
  doc.valuation_rate = flt(doc.valuation_rate);
  doc.stock_value = flt(doc.stock_value);
}
export default { validate };
