// Port of goal.py: KRA + employee + progress.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee && !doc.appraisal_cycle) frappe.throw('Employee or Appraisal Cycle required');
  doc.progress = flt(doc.progress || 0);
  if (doc.progress < 0 || doc.progress > 100) frappe.throw('Progress must be 0-100');
}
export default { validate };
