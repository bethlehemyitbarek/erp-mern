import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  doc.lead_time_days = flt(doc.lead_time_days);
  if (doc.lead_time_days < 0) frappe.throw('Lead time cannot be negative');
}
export default { validate };
