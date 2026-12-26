// Port of accounting_dimension_filter.py core.
async function validate(doc, frappe) {
  if (!doc.accounting_dimension) frappe.throw('Accounting Dimension is mandatory');
  doc.disabled = doc.disabled ?? 0;
}
export default { validate };
