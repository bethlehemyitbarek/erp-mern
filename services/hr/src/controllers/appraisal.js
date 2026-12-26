// Port of appraisal.py: goals + score rollup.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  const goals = doc.goals || [];
  let weightSum = 0, scoreSum = 0;
  for (const g of goals) {
    weightSum += g.per_weightage || 0;
    scoreSum += (g.per_weightage || 0) * (g.score || 0);
  }
  if (goals.length && flt(weightSum) !== 100) {
    frappe.throw(`Goal weights must total 100, got ${weightSum}`);
  }
  doc.final_score = flt(scoreSum / 100);
  doc.total_score = flt(goals.reduce((s, g) => s + (g.score || 0), 0));
}
export default { validate };
