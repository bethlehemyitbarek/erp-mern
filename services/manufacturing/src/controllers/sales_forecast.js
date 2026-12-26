// Port of sales_forecast.py: period schedule.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
  for (const i of doc.items || []) {
    if (!i.item_code) frappe.throw('Forecast rows need item_code');
    if ((i.forecast_qty ?? 0) < 0) frappe.throw('Forecast qty cannot be negative');
  }
}
export default { validate };
