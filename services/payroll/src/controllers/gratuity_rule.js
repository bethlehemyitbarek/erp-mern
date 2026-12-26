// Port of gratuity_rule.py: slab computation rules.
async function validate(doc, frappe) {
  if (!doc.calculate_gratuity_amount_based_on) {
    doc.calculate_gratuity_amount_based_on = 'Current Slab';
  }
  for (const s of doc.gratuity_rule_slabs || []) {
    if ((s.from_year ?? 0) < 0) frappe.throw('Slab years cannot be negative');
  }
}
export default { validate };
