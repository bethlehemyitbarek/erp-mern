// Port of quality_feedback.py: template params + score.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.template) frappe.throw('Template is required');
  if (!doc.document_name && !doc.item_code) frappe.msgprint('No document or item linked');
  const params = doc.parameters || [];
  let score = 0, count = 0;
  for (const p of params) {
    if (p.rating != null) { score += Number(p.rating); count++; }
  }
  doc.score = count ? flt(score / count) : 0;
  doc.date = doc.date || new Date();
}
export default { validate };
