// Port of task.py core: status/priority defaults, weight, dependency guard.
async function validate(doc, frappe) {
  doc.status = doc.status || 'Open';
  doc.priority = doc.priority || 'Medium';
  doc.progress = doc.progress ?? 0;
  if (doc.status === 'Completed') doc.progress = 100;
  if (doc.exp_end_date && doc.exp_start_date &&
      new Date(doc.exp_end_date) < new Date(doc.exp_start_date)) {
    frappe.throw('Expected End Date cannot be before Expected Start Date');
  }
  for (const dep of doc.depends_on || []) {
    if (dep.task === doc.name) frappe.throw('Task cannot depend on itself');
  }
}

export default { validate };
