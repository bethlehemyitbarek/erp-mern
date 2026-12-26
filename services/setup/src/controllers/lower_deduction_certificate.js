// Port of lower_deduction_certificate.py: rate + validity window.
async function validate(doc, frappe) {
  if (!doc.supplier) frappe.throw('Supplier is required');
  if (!doc.fiscal_year) frappe.throw('Fiscal Year is required');
  if (doc.rate != null && (doc.rate < 0 || doc.rate > 100)) frappe.throw('Rate must be 0-100');
  if (doc.valid_from && doc.valid_upto && new Date(doc.valid_from) > new Date(doc.valid_upto)) {
    frappe.throw('Valid From cannot be after Valid Upto');
  }
}
export default { validate };
