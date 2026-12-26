// Port of employee_skill_map.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  for (const s of doc.employee_skills || []) {
    if (!s.skill) frappe.throw('Skill rows need skill');
  }
}
export default { validate };
