import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  doc.weight = flt(doc.weight);
  doc.length = flt(doc.length);
  doc.width = flt(doc.width);
  doc.height = flt(doc.height);
}
export default { validate };
