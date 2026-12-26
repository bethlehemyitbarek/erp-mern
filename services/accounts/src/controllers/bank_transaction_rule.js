// Port of bank_transaction_rule.py: rule conditions for auto-allocation.
async function validate(doc, frappe) {
  if (!doc.rule_name) frappe.throw('Rule Name is mandatory');
  doc.disabled = doc.disabled ?? 0;
}
export default { validate };
