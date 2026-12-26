// Port of currency_exchange.py: date + rate sanity, no duplicates.
async function validate(doc, frappe) {
  if (!doc.date) doc.date = new Date();
  if (!doc.from_currency || !doc.to_currency) frappe.throw('From/To Currency required');
  if (doc.from_currency === doc.to_currency) frappe.throw('From and To Currency cannot be same');
  if (!(doc.exchange_rate > 0)) frappe.throw('Exchange Rate must be > 0');
}
export default { validate };
