// Port of quality_goal.py: objectives + procedure.
async function validate(doc, frappe) {
  if (!doc.goal) frappe.throw('Goal is required');
  if (!doc.procedure) frappe.throw('Procedure is required');
  for (const o of doc.objectives || []) {
    if (!o.objective) frappe.throw('Objective rows need objective');
  }
}
export default { validate };
