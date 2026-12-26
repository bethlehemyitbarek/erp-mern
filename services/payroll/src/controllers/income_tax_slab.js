// Port of income_tax_slab.py: slab ranges ordered, rates 0-100.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
  doc.currency = doc.currency || 'USD';
  const slabs = doc.slabs || [];
  if (!slabs.length) frappe.throw('Income Tax Slab needs slabs');
  let prev = 0;
  for (const s of slabs) {
    if ((s.percent ?? 0) < 0 || (s.percent ?? 0) > 100) frappe.throw('Slab rate must be 0-100');
    if ((s.from_amount ?? 0) < prev) frappe.throw('Slab ranges must be ascending');
    prev = s.to_amount ?? Infinity;
  }
}
export default { validate };
