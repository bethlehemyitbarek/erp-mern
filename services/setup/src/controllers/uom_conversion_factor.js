// Port of uom_conversion_factor.py: from != to, value > 0.
async function validate(doc, frappe) {
  if (doc.from_uom === doc.to_uom) frappe.throw('From UOM and To UOM cannot be same');
  if (!(doc.value > 0)) frappe.throw('Conversion value must be > 0');
}
export default { validate };
