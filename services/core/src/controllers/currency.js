// Port of currency.py: name = currency_name, symbol + fraction.
function autoname(doc) { doc.name = doc.currency_name; }
async function validate(doc, frappe) {
  if (!doc.currency_name) frappe.throw('Currency Name is required');
  doc.smallest_currency_fraction_value = doc.smallest_currency_fraction_value ?? 0.01;
  doc.enabled = doc.enabled ?? 1;
}
export default { autoname, validate };
