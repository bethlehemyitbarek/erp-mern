// Port of project_template.py.
function autoname(doc) { doc.name = doc.template_name || doc.project_template_name; }
async function validate(doc, frappe) {
  for (const t of doc.tasks || []) {
    if (!t.subject && !t.task) frappe.throw('Task rows need subject or task');
  }
}
export default { autoname, validate };
