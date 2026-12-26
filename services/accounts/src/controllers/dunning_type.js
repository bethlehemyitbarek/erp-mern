// Port of dunning_type.py: name from dunning_type, fee + rate fields.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.dunning_type) frappe.throw('Dunning Type is mandatory');
  doc.dunning_fee = flt(doc.dunning_fee);
  doc.rate_of_interest = flt(doc.rate_of_interest);
}

export default { validate };
