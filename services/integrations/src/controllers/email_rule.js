// Port of email_rule.py: matching rule.
async function validate(doc, frappe) {
  if (!doc.rule_id) frappe.throw('Rule Id is required');
  doc.field = doc.field || 'subject';
  doc.action = doc.action || 'Link to Document';
}
export default { validate };
