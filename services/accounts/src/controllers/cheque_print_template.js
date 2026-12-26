// Port of cheque_print_template.py core: positions in mm/px positive.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  for (const f of ['acc_pay_dist_from_left_edge', 'date_dist_from_left_edge',
    'acc_no_dist_from_left_edge']) {
    if (doc[f] != null && flt(doc[f]) < 0) {
      frappe.throw('Print positions cannot be negative');
    }
  }
}
export default { validate };
