// Port of service_level_agreement.py: priorities + response/resolution.
async function validate(doc, frappe) {
  if (!doc.service_level) frappe.throw('Service Level is required');
  doc.document_type = doc.document_type || 'Issue';
  const prs = doc.priorities || [];
  if (!prs.length) frappe.throw('SLA needs at least one priority row');
  const def = prs.filter((p) => p.default_priority);
  if (def.length !== 1) frappe.throw('Exactly one default priority required');
  for (const p of prs) {
    if (!p.priority) frappe.throw('Priority row missing priority');
    if ((p.response_time ?? 0) <= 0) frappe.throw('Response time must be > 0');
  }
  doc.enabled = doc.enabled ?? 1;
}
export default { validate };
