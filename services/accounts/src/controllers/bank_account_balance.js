import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  doc.balance = flt(doc.balance);
}
export default { validate };
