// Port of workflow.py: states/transitions sanity.
async function validate(doc, frappe) {
  if (!doc.document_type) frappe.throw('Document Type is required');
  const states = doc.states || [];
  const transitions = doc.transitions || [];
  if (!states.length) frappe.throw('Workflow needs at least one state');
  const names = new Set(states.map((s) => s.state));
  if (names.size !== states.length) frappe.throw('Duplicate workflow states');
  for (const t of transitions) {
    if (!names.has(t.state)) frappe.throw(`Transition state ${t.state} not in states`);
    if (!names.has(t.next_state)) frappe.throw(`Transition next_state ${t.next_state} not in states`);
    if (!t.action) frappe.throw('Transition missing action');
  }
  doc.is_active = doc.is_active ?? 1;
}
export default { validate };
