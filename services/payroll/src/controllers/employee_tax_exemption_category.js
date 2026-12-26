function autoname(doc) { doc.name = doc.name || undefined; }
async function validate(doc, frappe) {
  if (doc.max_amount != null && doc.max_amount < 0) frappe.throw('Max amount cannot be negative');
}
export default { autoname, validate };
