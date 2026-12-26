// Port of routing.py: operations required, total time rollup.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  const ops = doc.operations || [];
  if (!ops.length) frappe.throw('Routing requires at least one operation');
  let total = 0;
  for (const op of ops) {
    if (!op.operation) frappe.throw('Operation row missing operation');
    op.time_in_mins = op.time_in_mins ?? 0;
    total += op.time_in_mins;
  }
  doc.total_operation_time = flt(total);
}
export default { validate };
