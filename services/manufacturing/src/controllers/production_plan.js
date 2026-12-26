// Port of production_plan.py: MR items from SOs/forecast, status flow.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
  doc.posting_date = doc.posting_date || new Date();
  const items = doc.po_items || [];
  for (const it of items) {
    it.planned_qty = flt(it.planned_qty || it.required_qty || 0);
    if (it.planned_qty < 0) frappe.throw('Planned qty cannot be negative');
  }
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) { doc.status = 'Submitted'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
