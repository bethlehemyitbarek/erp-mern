// SA VAT Settings single doc.
async function validate(doc, frappe) {
  doc.vat_rate = doc.vat_rate ?? 15;
}
export default { validate };
